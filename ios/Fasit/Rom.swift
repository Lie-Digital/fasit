import CryptoKit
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

/// Låser meldingene mellom to telefoner. Hver forbindelse lager nye nøkler (Curve25519), som bare finnes i minnet,
/// så den som lytter på nettet, ikke kan lese noe, heller ikke senere. Romkoden er ikke nøkkelen: den er kort og synlig på nettet.
/// Dette beviser ikke hvem den andre er. En som selv blir med i rommet, eller utgir seg for å være verten, stoppes ikke her.
struct Las {
    static let lengde = 33
    private static let utgave: UInt8 = 1

    private let ut: SymmetricKey, inn: SymmetricKey
    private var sendt: UInt64 = 0, mottatt: UInt64 = 0

    static func hilsen(_ min: Curve25519.KeyAgreement.PrivateKey) -> Data { Data([utgave]) + min.publicKey.rawRepresentation }

    init?(min: Curve25519.KeyAgreement.PrivateKey, hilsen: Data, vert: Bool, kanal: String) {
        guard hilsen.count == Self.lengde, hilsen.first == Self.utgave,
              let andre = try? Curve25519.KeyAgreement.PublicKey(rawRepresentation: hilsen.dropFirst()),
              let felles = try? min.sharedSecretFromKeyAgreement(with: andre) else { return nil }
        let m = min.publicKey.rawRepresentation, a = andre.rawRepresentation
        func lag(_ vei: String) -> SymmetricKey {
            felles.hkdfDerivedSymmetricKey(using: SHA256.self, salt: vert ? m + a : a + m, sharedInfo: Data("fasit-rom-1 \(vei) \(kanal)".utf8), outputByteCount: 32)
        }
        let fraVert = lag("fra vert"), tilVert = lag("til vert")
        ut = vert ? fraVert : tilVert
        inn = vert ? tilVert : fraVert
    }

    // Hver melding har sitt eget nummer, så ingen kan spilles av på nytt, byttes om eller fjernes uten at det merkes
    private static func nonce(_ n: UInt64) throws -> ChaChaPoly.Nonce {
        try ChaChaPoly.Nonce(data: Data(count: 4) + withUnsafeBytes(of: n.bigEndian) { Data($0) })
    }

    mutating func lukk(_ d: Data) throws -> Data {
        let b = try ChaChaPoly.seal(d, using: ut, nonce: Self.nonce(sendt))
        sendt += 1
        return Data(b.combined.dropFirst(12)) // uten nummeret, som begge sider teller selv
    }

    mutating func aapne(_ d: Data) throws -> Data {
        guard d.count >= 16 else { throw CryptoKitError.incorrectParameterSize }
        let b = try ChaChaPoly.SealedBox(nonce: Self.nonce(mottatt), ciphertext: d.dropLast(16), tag: d.suffix(16))
        let ut = try ChaChaPoly.open(b, using: inn)
        mottatt += 1
        return ut
    }
}

/// Lokalt nett uten tjener. Verten annonserer rommet med Bonjour, de andre kobler seg til verten,
/// og svarene går bare til verten. De andre får det verten viser. Virker også uten ruter, rett mellom telefonene.
final class Nett {
    static let type = "_fasit._tcp"
    var motta: ((String) -> Void)?
    var nektet: (() -> Void)?

    private final class Kobling {
        let k: NWConnection
        let min = Curve25519.KeyAgreement.PrivateKey()
        var las: Las?
        var tv = false
        init(_ k: NWConnection) { self.k = k }
    }

    private let kanal: String
    private let vert: Bool
    private var lytter: NWListener?
    private var leter: NWBrowser?
    private var koblinger: [ObjectIdentifier: Kobling] = [:]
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
        koblinger.values.forEach { $0.k.cancel() }
        koblinger = [:]
    }

    func send(_ tekst: String) { koblinger.values.forEach { send(tekst, til: $0) } }

    private func send(_ tekst: String, til x: Kobling) {
        guard x.k.state == .ready, let data = try? x.las?.lukk(Data(tekst.utf8)) else { return }
        raa(data, x.k)
    }

    private func raa(_ data: Data, _ k: NWConnection) {
        let c = NWConnection.ContentContext(identifier: "m", metadata: [NWProtocolWebSocket.Metadata(opcode: .binary)])
        k.send(content: data, contentContext: c, isComplete: true, completion: .idempotent)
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
        let x = Kobling(k)
        koblinger[ObjectIdentifier(k)] = x
        k.stateUpdateHandler = { [weak self, weak x] s in
            guard let self, let x else { return }
            let k = x.k
            switch s {
            case .ready: self.raa(Las.hilsen(x.min), k); self.les(x)
            case .waiting, .failed: self.mist(k)
            default: break
            }
        }
        k.start(queue: .main)
        DispatchQueue.main.asyncAfter(deadline: .now() + 10) { [weak self, weak x] in
            if let x, x.las == nil { self?.mist(x.k) }
        }
    }

    private func les(_ x: Kobling) {
        x.k.receiveMessage { [weak self, weak x] data, _, _, feil in
            guard let self, let x, !self.stoppet else { return }
            guard feil == nil, let data, !data.isEmpty else { self.mist(x.k); return }
            if x.las == nil {
                // Første melding er nøkkelen. Alt annet, også fra en eldre utgave uten lås, blir avvist.
                x.las = Las(min: x.min, hilsen: data, vert: self.vert, kanal: self.kanal)
                guard x.las != nil else { self.mist(x.k); return }
            } else {
                guard let klar = try? x.las?.aapne(data) else { self.mist(x.k); return }
                if let tekst = String(data: klar, encoding: .utf8) { self.fikk(tekst, fra: x) }
            }
            self.les(x)
        }
    }

    /// Svar, stemmer og bilder fra en spiller blir hos verten. Bare tilrop sendes videre, og bare til TV-skjermer.
    private func fikk(_ tekst: String, fra x: Kobling) {
        guard vert else { motta?(tekst); return }
        guard let d = try? JSONSerialization.jsonObject(with: Data(tekst.utf8)) as? [String: Any] else { return }
        let p = d["p"] as? [String: Any], rolle = p?["r"] as? String
        if rolle == "vert" { return } // det er bare én vert, og det er denne telefonen
        if rolle == "tv" { x.tv = true }
        motta?(tekst)
        guard rolle == "sp", let fra = d["fra"], let navn = p?["navn"], let rop = p?["rop"],
              let data = try? JSONSerialization.data(withJSONObject: ["fra": fra, "p": ["r": "sp", "navn": navn, "rop": rop] as [String: Any]] as [String: Any]),
              let ut = String(data: data, encoding: .utf8) else { return }
        for y in koblinger.values where y.tv && y !== x { send(ut, til: y) }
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
