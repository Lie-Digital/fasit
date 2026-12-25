import Network
import WebKit

/// Bærer meldingene i et rom mellom mobilen, TV-bildet og de andre iPhonene.
/// Meldingene er de samme som spillet sender over BroadcastChannel på nettet.
final class Rom {
    static let felles = Rom()

    weak var mobil: WKWebView?
    var varsle: (() -> Void)?
    private weak var tv: TVSkjerm?
    private var kanal: String?
    private var rolle: String?
    private var nett: Nett?

    private var kode: String? { kanal?.replacingOccurrences(of: "fasit-", with: "") }

    func koble(tv: TVSkjerm) { self.tv = tv; tv.vis(kode: kode) }
    func kobleFra(tv: TVSkjerm) { if self.tv === tv { self.tv = nil } }

    func ta(_ type: String, _ d: [String: Any], fra web: WKWebView) {
        guard let k = d["kanal"] as? String else { return }
        switch type {
        case "aapne":
            kanal = k
            tv?.vis(kode: kode)
        case "nett":
            guard k == kanal else { return }
            rolle = d["rolle"] as? String
            startNett()
        case "ut":
            guard k == kanal, let data = d["data"] as? String else { return }
            if web === mobil { inn(data, tv?.web) } else { inn(data, mobil) }
            nett?.send(data)
        case "lukk":
            if k == kanal { stopp() }
        default: break
        }
    }

    func stopp() {
        nett?.stopp(); nett = nil
        kanal = nil; rolle = nil
        tv?.vis(kode: nil)
    }

    // iOS stenger forbindelsene når appen ligger i bakgrunnen
    func pause() { nett?.stopp(); nett = nil }
    func gjenoppta() { if nett == nil { startNett() } }

    private func startNett() {
        guard let kanal, let rolle else { return }
        nett?.stopp()
        let n = Nett(kanal: kanal, vert: rolle == "vert")
        n.motta = { [weak self] data in self?.inn(data, self?.mobil); self?.inn(data, self?.tv?.web) }
        n.nektet = { [weak self] in self?.varsle?() }
        n.start()
        nett = n
    }

    private func inn(_ data: String, _ web: WKWebView?) {
        guard let web, let kanal else { return }
        web.callAsyncJavaScript("window.FASIT_INN?.(k, d)", arguments: ["k": kanal, "d": data], in: nil, in: .page, completionHandler: nil)
    }
}

/// Lokalt nett uten tjener. Verten annonserer rommet med Bonjour, de andre kobler seg til verten,
/// og verten sender videre slik at alle hører alle. Virker også uten ruter, rett mellom telefonene.
final class Nett {
    static let type = "_fasit._tcp"
    var motta: ((String) -> Void)?
    var nektet: (() -> Void)?

    private let kanal: String
    private let vert: Bool
    private var lytter: NWListener?
    private var leter: NWBrowser?
    private var koblinger: [ObjectIdentifier: NWConnection] = [:]
    private var stoppet = false
    private var sagtFra = false

    init(kanal: String, vert: Bool) { self.kanal = kanal; self.vert = vert }

    private static func oppsett() -> NWParameters {
        let p = NWParameters.tcp
        p.includePeerToPeer = true
        let ws = NWProtocolWebSocket.Options()
        ws.autoReplyPing = true
        ws.maximumMessageSize = 512 * 1024
        p.defaultProtocolStack.applicationProtocols.insert(ws, at: 0)
        return p
    }

    func start() { vert ? lytt() : finn() }

    func stopp() {
        stoppet = true
        lytter?.cancel(); lytter = nil
        leter?.cancel(); leter = nil
        koblinger.values.forEach { $0.cancel() }
        koblinger = [:]
    }

    func send(_ tekst: String) { send(tekst, unntatt: nil) }

    private func send(_ tekst: String, unntatt: NWConnection?) {
        let c = NWConnection.ContentContext(identifier: "m", metadata: [NWProtocolWebSocket.Metadata(opcode: .text)])
        for k in koblinger.values where k !== unntatt && k.state == .ready {
            k.send(content: Data(tekst.utf8), contentContext: c, isComplete: true, completion: .idempotent)
        }
    }

    private func lytt() {
        guard !stoppet else { return }
        guard let l = try? NWListener(using: Self.oppsett()) else { igjen { $0.lytt() }; return }
        l.service = NWListener.Service(name: kanal, type: Self.type)
        l.newConnectionHandler = { [weak self] k in self?.ta(k) }
        l.stateUpdateHandler = { [weak self, weak l] s in
            guard let self else { return }
            switch s {
            case .waiting(let f): self.sjekk(f)
            case .failed(let f): self.sjekk(f); l?.cancel(); self.igjen { $0.lytt() }
            default: break
            }
        }
        l.start(queue: .main)
        lytter = l
    }

    private func finn() {
        guard !stoppet else { return }
        let p = NWParameters()
        p.includePeerToPeer = true
        let b = NWBrowser(for: .bonjour(type: Self.type, domain: nil), using: p)
        b.browseResultsChangedHandler = { [weak self] _, _ in self?.kobleTil() }
        b.stateUpdateHandler = { [weak self, weak b] s in
            guard let self else { return }
            switch s {
            case .waiting(let f): self.sjekk(f)
            case .failed(let f): self.sjekk(f); b?.cancel(); self.igjen { $0.finn() }
            default: break
            }
        }
        b.start(queue: .main)
        leter = b
    }

    private func kobleTil() {
        guard !stoppet, koblinger.isEmpty, let treff = leter?.browseResults.first(where: {
            // Bonjour kan legge til « (2)» hvis verten nettopp har startet på nytt
            if case .service(let navn, _, _, _) = $0.endpoint { return navn.hasPrefix(kanal) }
            return false
        }) else { return }
        ta(NWConnection(to: treff.endpoint, using: Self.oppsett()))
    }

    private func ta(_ k: NWConnection) {
        guard !stoppet, koblinger.count < 40 else { k.cancel(); return }
        koblinger[ObjectIdentifier(k)] = k
        k.stateUpdateHandler = { [weak self, weak k] s in
            guard let self, let k else { return }
            switch s {
            case .ready: self.les(k)
            case .waiting, .failed: self.mist(k)
            default: break
            }
        }
        k.start(queue: .main)
    }

    private func les(_ k: NWConnection) {
        k.receiveMessage { [weak self, weak k] data, _, _, feil in
            guard let self, let k, !self.stoppet else { return }
            guard feil == nil, let data, !data.isEmpty else { self.mist(k); return }
            if let tekst = String(data: data, encoding: .utf8) {
                self.motta?(tekst)
                if self.vert { self.send(tekst, unntatt: k) }
            }
            self.les(k)
        }
    }

    private func mist(_ k: NWConnection) {
        guard koblinger.removeValue(forKey: ObjectIdentifier(k)) != nil else { return }
        k.cancel()
        if !vert { igjen { $0.kobleTil() } }
    }

    private func igjen(_ gjor: @escaping (Nett) -> Void) {
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) { [weak self] in
            if let self, !self.stoppet { gjor(self) }
        }
    }

    // -65570 er kDNSServiceErr_PolicyDenied: brukeren har sagt nei til lokalt nettverk
    private func sjekk(_ f: NWError) {
        if case .dns(let kode) = f, kode == -65570, !sagtFra { sagtFra = true; nektet?() }
    }
}
