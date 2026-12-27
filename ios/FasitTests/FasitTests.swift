import CryptoKit
import Network
import WebKit
import XCTest
@testable import Fasit

/// Kjører den ekte appen i simulatoren og styrer spillet gjennom nettsiden.
@MainActor
final class FasitTests: XCTestCase {
    private var mobil: MobilSkjerm {
        let vinduer = UIApplication.shared.connectedScenes.compactMap { ($0 as? UIWindowScene)?.windows }.flatMap { $0 }
        return vinduer.compactMap { $0.rootViewController as? MobilSkjerm }.first!
    }

    private func js(_ web: WKWebView, _ kode: String) async throws -> String {
        let svar = try await web.callAsyncJavaScript("return String(await (async () => { \(kode) })())", arguments: [:], in: nil, contentWorld: .page)
        return svar as? String ?? ""
    }

    private func vent(_ hva: String, _ web: WKWebView, _ kode: String, sek: Double = 15) async throws {
        let slutt = Date().addingTimeInterval(sek)
        while Date() < slutt {
            if (try? await js(web, "return " + kode)) == "true" { return }
            try await Task.sleep(nanoseconds: 200_000_000)
        }
        XCTFail("Ventet for lenge på: \(hva). Skjermen viser: \((try? await js(web, "return document.body.innerText.slice(0, 300)")) ?? "ingenting")")
    }

    /// Første lasting kan ta lang tid på en kald maskin. Kommer forsiden aldri, stopper testen her, så feilen ikke ser ut som noe annet.
    private func forsiden(_ web: WKWebView) async throws {
        let start = Date()
        while Date().timeIntervalSince(start) < 90 {
            if (try? await js(web, "return !!document.querySelector('[data-a]')")) == "true" { print("Forsiden var klar etter \(Int(Date().timeIntervalSince(start))) s"); try await paaSprak("nb", web); return }
            try await Task.sleep(nanoseconds: 200_000_000)
        }
        throw NSError(domain: "Forsiden kom ikke på 90 sekunder", code: 1)
    }

    /// Simulatoren står på engelsk, så de andre testene ber om norsk først.
    private func paaSprak(_ s: String, _ web: WKWebView) async throws {
        let sjekk = "document.documentElement.lang.slice(0, 2) === '\(s)' && !!document.querySelector('[data-a]')"
        if (try? await js(web, "return " + sjekk)) == "true" { return }
        _ = try? await js(web, "window.FASIT_SPRAK('\(s)'); return 1") // siden byttes ut, så svaret kan utebli
        try await vent("språket \(s)", web, sjekk, sek: 60)
    }

    private func bilde(_ web: WKWebView, _ navn: String) async throws {
        let b = try await web.takeSnapshot(configuration: nil)
        let v = XCTAttachment(image: b); v.name = navn; v.lifetime = .keepAlways; add(v)
        if let m = ProcessInfo.processInfo.environment["FASIT_BILDER"] { try? b.pngData()?.write(to: URL(fileURLWithPath: m).appendingPathComponent(navn + ".png")) }
    }

    func test1ForsidenOgFilene() async throws {
        let web = mobil.web!
        try await forsiden(web)
        let skrift = try await js(web, "await document.fonts.load('20px Gloock'); await document.fonts.ready; return document.fonts.check('20px Gloock') && [...document.fonts].some(f => f.family.includes('Gloock') && f.status === 'loaded')")
        XCTAssertEqual(skrift, "true", "skriftene skal ligge i appen")
        // Bilder må kunne leses tilbake fra et lerret, ellers virker ikke bilderundene
        let lerret = try await js(web, "const i = new Image(); i.src = 'bilder/q/00.webp'; await i.decode(); const c = document.createElement('canvas'); c.width = c.height = 8; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 8, 8); x.getImageData(0, 0, 8, 8); return c.toDataURL('image/jpeg').startsWith('data:image/jpeg')")
        XCTAssertEqual(lerret, "true")
        try await bilde(web, "1-forsiden")
    }

    /// Alle bildene skal kunne vises på iOS, og ikke bare bli en ensfarget flate.
    func test1bAlleBilder() async throws {
        let web = mobil.web!
        try await forsiden(web)
        let rot = Bundle.main.resourceURL!.appendingPathComponent("Web")
        let filer = FileManager.default.enumerator(atPath: rot.path)!.compactMap { $0 as? String }.filter { $0.hasSuffix(".webp") }
        XCTAssertGreaterThan(filer.count, 150)
        let liste = String(data: try JSONSerialization.data(withJSONObject: filer), encoding: .utf8)!
        let feil = try await js(web, """
        const ut = []; for (const f of \(liste)) { try { const i = new Image(); i.src = f; await i.decode(); const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 16, 16);
        const d = x.getImageData(0, 0, 16, 16).data; if (new Set(Array.from({ length: 256 }, (_, n) => d.slice(n * 4, n * 4 + 4).join())).size < 5) ut.push(f + ' er tom'); } catch (e) { ut.push(f + ' ' + e.name); } } return ut.join(', ');
        """)
        XCTAssertEqual(feil, "")
    }

    /// Merket nederst i Innstillinger: logoen ligger i appen, versjonen er appens, og lenken åpnes utenfor appen.
    func test1cLagetAv() async throws {
        let web = mobil.web!
        var ute: [URL] = []
        mobil.aapneUte = { ute.append($0); return $0.scheme != "mailto" }
        defer { mobil.aapneUte = { await UIApplication.shared.open($0) } }
        try await forsiden(web)
        _ = try await js(web, "const b = document.createElement('button'); b.dataset.a = 'ga'; b.dataset.v = 'innst'; document.getElementById('app').append(b); b.click(); return 1")
        try await vent("logoen", web, "document.querySelector('.lagetav img')?.naturalWidth > 0")
        let versjon = Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as! String
        let tekst = try await js(web, "document.querySelector('.lagetav').scrollIntoView(); return document.querySelector('.lagetav').innerText")
        XCTAssertTrue(tekst.contains("Version " + versjon), tekst)
        try await bilde(web, "1c-innstillinger")
        _ = try await js(web, "document.querySelector('.lagetav a').click(); return 1")
        for _ in 0..<50 where ute.isEmpty { try await Task.sleep(nanoseconds: 100_000_000) }
        XCTAssertEqual(ute.map(\.host), ["liedigital.com"])
        let fortsatt = try await js(web, "return location.protocol")
        XCTAssertEqual(fortsatt, "fasit:")
        _ = try await js(web, "document.querySelector('.personvern').click(); return 1")
        for _ in 0..<50 where ute.count < 2 { try await Task.sleep(nanoseconds: 100_000_000) }
        XCTAssertEqual(ute.last?.absoluteString, "https://liedigital.com/fasit/personvern")
        // Kontaktlenken, på en telefon uten e-postapp
        _ = try await js(web, "document.querySelector('.kontakt').click(); return 1")
        for _ in 0..<50 where mobil.presentedViewController == nil { try await Task.sleep(nanoseconds: 100_000_000) }
        XCTAssertEqual(ute.last?.absoluteString, "mailto:fasit@liedigital.com")
        XCTAssertEqual((mobil.presentedViewController as? UIAlertController)?.message, "Skriv til fasit@liedigital.com")
        mobil.dismiss(animated: false)
    }

    /// Språket byttes i Innstillinger, og huskes av appen. TV-en får samme språk.
    func test1dEngelsk() async throws {
        XCTAssertEqual(Sprak.forvalg(["nb-NO"], "US"), "nb")
        XCTAssertEqual(Sprak.forvalg(["en-GB"], "NO"), "nb")
        XCTAssertEqual(Sprak.forvalg(["en-US"], "US"), "en")
        XCTAssertEqual(Sprak.forvalg(["de-DE", "nb-NO"], "DE"), "de")
        let web = mobil.web!
        try await forsiden(web)
        XCTAssertEqual(Nettside.adresse().absoluteString, "fasit://spill/index.html")
        let innst = "const b = document.createElement('button'); b.dataset.a = 'ga'; b.dataset.v = 'innst'; document.getElementById('app').append(b); b.click(); "
        _ = try await js(web, innst + "return 1")
        _ = try? await js(web, "document.querySelector('[data-v=sprak]').click(); setTimeout(() => document.querySelector('[data-a=sprak][data-v=en]').click(), 600); return 1")
        try await vent("den engelske siden", web, "document.documentElement.lang === 'en-GB' && document.body.innerText.includes('Join a room')", sek: 60)
        XCTAssertEqual(Lager.les("fasit.sprak"), "en")
        XCTAssertEqual(Nettside.adresse(tv: "ABCD").absoluteString, "fasit://spill/en.html?tv=ABCD")
        try await bilde(web, "1d-engelsk")
        _ = try await js(web, innst + "return 1")
        let tekst = try await js(web, "return document.body.innerText + document.querySelector('.personvern').href")
        XCTAssertTrue(tekst.contains("Settings") && tekst.contains("liedigital.com/fasit/privacy"), tekst)
        try await bilde(web, "1d-settings")
        _ = try? await js(web, "document.querySelector('[data-v=sprak]').click(); setTimeout(() => document.querySelector('[data-a=sprak][data-v=nb]').click(), 600); return 1")
        try await vent("tilbake til norsk", web, "document.documentElement.lang === 'nb' && !!document.querySelector('[data-a]')", sek: 60)
        XCTAssertEqual(Lager.les("fasit.sprak"), "nb")
    }

    func test2LagringenKopieres() async throws {
        let web = mobil.web!
        _ = try await js(web, "localStorage.setItem('fasit.test', 'hei æøå'); return 1")
        try await Task.sleep(nanoseconds: 2_500_000_000)
        XCTAssertEqual(Lager.alt()["fasit.test"], "hei æøå")
        _ = try await js(web, "localStorage.removeItem('fasit.test'); return 1")
        Nettside.fornyKopi(web)
        web.reload()
        try await vent("kopien skal legges tilbake", web, "localStorage.getItem('fasit.test') === 'hei æøå'", sek: 60) // en ny lasting kan henge når maskinen er treg
    }

    func test3TVBildetFolgerMobilen() async throws {
        let web = mobil.web!
        try await forsiden(web)
        let tv = TVSkjerm()
        let vindu = UIWindow(windowScene: mobil.view.window!.windowScene!)
        vindu.rootViewController = tv
        vindu.isHidden = false
        // Samme trykk som «Lag en kode»
        _ = try await js(web, "const b = document.createElement('button'); b.dataset.a = 'tvPa'; document.getElementById('app').append(b); b.click(); return 1")
        try await vent("koden på mobilen", web, "/^[A-Z]{4}$/.test(document.querySelector('.kode')?.textContent || '')")
        let kode = try await js(web, "return document.querySelector('.kode').textContent")
        try await vent("TV-en i rommet", tv.web, "document.body.classList.contains('storskjerm') && document.body.innerText.includes('\(kode)')")
        try await vent("mobilen ser TV-en", web, "document.body.innerText.includes('Skjermen er koblet til.')")
        try await bilde(web, "2-mobil-med-kode")
        try await bilde(tv.web, "3-tv")

        // To ekte spillere og en TV over nettet, slik andre iPhoner og en iPad gjør det
        var fikk: [String: [String]] = [:]
        func deltaker(_ navn: String) -> Nett {
            let n = Nett(kanal: "fasit-" + kode, vert: false)
            n.motta = { fikk[navn, default: []].append($0) }
            n.start()
            return n
        }
        let spiller = deltaker("spiller"), nabo = deltaker("nabo"), skjerm = deltaker("skjerm")
        defer { [spiller, nabo, skjerm].forEach { $0.stopp() } }
        for i in 0..<60 {
            skjerm.send(#"{"fra":"tv2","p":{"r":"tv"}}"#)
            nabo.send(#"{"fra":"nabo","hei":true,"p":{"r":"sp","navn":"Nabo"}}"#)
            spiller.send(#"{"fra":"test","hei":true,"p":{"r":"sp","navn":"Testine","sv":{"id":"x","v":"hemmelig-svar","n":"Testine"},"rop":{"id":1,"k":"haha"}}}"#)
            try await Task.sleep(nanoseconds: 250_000_000)
            if ["spiller", "nabo", "skjerm"].allSatisfy({ (fikk[$0] ?? []).contains { $0.contains("\"r\":\"vert\"") } }), fikk["skjerm"]!.contains(where: { $0.contains("haha") }) { break }
            if i == 59 { XCTFail("ikke alle fikk det de skulle fra verten: \(fikk.mapValues(\.count))") }
        }
        try await vent("mobilen ser spillerne", web, "document.body.innerText.includes('Testine') && document.body.innerText.includes('Nabo')")
        let svar = "{\"fra\":\"test\",\"bilde\":{\"n\":\"x:testine\",\"d\":\"hemmelig-bilde\"}}"
        spiller.send(svar)
        spiller.send(#"{"fra":"falsk","p":{"r":"vert","t":{"o":"hemmelig-vert"}}}"#)
        try await Task.sleep(nanoseconds: 1_500_000_000)
        // Det en spiller svarer, skal ikke nå noen andre enn verten. TV-en får bare tilropet.
        for (navn, alt) in fikk { XCTAssertFalse(alt.contains { $0.contains("hemmelig-") }, "\(navn) fikk noe den ikke skulle ha") }
        XCTAssertFalse(fikk["nabo"]!.contains { $0.contains("haha") })

        try await ukryptert(kode)
        vindu.isHidden = true
        tv.steng()
    }

    /// En telefon som ikke låser meldingene, skal bare se vertens nøkkel og så bli koblet fra.
    private func ukryptert(_ kode: String) async throws {
        let p = NWParameters.tcp
        p.includePeerToPeer = true
        p.defaultProtocolStack.applicationProtocols.insert(NWProtocolWebSocket.Options(), at: 0)
        let k = NWConnection(to: .service(name: "fasit-" + kode, type: Nett.type, domain: "local.", interface: nil), using: p)
        let o = Ore(k)
        k.start(queue: .main); o.les()
        for _ in 0..<40 where o.fikk.isEmpty { try await Task.sleep(nanoseconds: 250_000_000) }
        XCTAssertEqual(o.fikk.map(\.count), [Las.lengde], "det første verten sender, er bare nøkkelen")
        let c = NWConnection.ContentContext(identifier: "m", metadata: [NWProtocolWebSocket.Metadata(opcode: .text)])
        k.send(content: Data(#"{"fra":"gammel","hei":true,"p":{"r":"sp","navn":"Gammel"}}"#.utf8), contentContext: c, isComplete: true, completion: .idempotent)
        for _ in 0..<20 where !o.slutt { try await Task.sleep(nanoseconds: 250_000_000) }
        XCTAssertTrue(o.slutt, "verten skal koble fra")
        XCTAssertEqual(o.fikk.count, 1)
        k.cancel()
    }

    func test4Lasen() throws {
        let a = Curve25519.KeyAgreement.PrivateKey(), b = Curve25519.KeyAgreement.PrivateKey()
        var vert = try XCTUnwrap(Las(min: a, hilsen: Las.hilsen(b), vert: true, kanal: "fasit-ABCD"))
        var sp = try XCTUnwrap(Las(min: b, hilsen: Las.hilsen(a), vert: false, kanal: "fasit-ABCD"))
        let hei = Data("Skyldig æøå".utf8), en = try vert.lukk(hei), to = try vert.lukk(hei)
        XCTAssertNil(en.range(of: Data("Skyldig".utf8)))
        XCTAssertNotEqual(en, to, "like meldinger skal ikke se like ut")
        XCTAssertThrowsError(try sp.aapne(to), "feil rekkefølge")
        XCTAssertEqual(try sp.aapne(en), hei)
        XCTAssertThrowsError(try sp.aapne(en), "avspilling på nytt")
        var endret = to; endret[0] ^= 1
        XCTAssertThrowsError(try sp.aapne(endret))
        XCTAssertEqual(try sp.aapne(to), hei)
        XCTAssertThrowsError(try vert.aapne(vert.lukk(hei)), "egen melding sendt tilbake")
        XCTAssertEqual(try vert.aapne(sp.lukk(hei)), hei)
        var tyv = try XCTUnwrap(Las(min: Curve25519.KeyAgreement.PrivateKey(), hilsen: Las.hilsen(a), vert: false, kanal: "fasit-ABCD"))
        XCTAssertThrowsError(try tyv.aapne(Las(min: a, hilsen: Las.hilsen(b), vert: true, kanal: "fasit-ABCD")!.lukketForst(hei)))
        XCTAssertNil(Las(min: a, hilsen: Data("{\"fra\":\"gammel\"}".utf8), vert: true, kanal: "fasit-ABCD"))
        XCTAssertNil(Las(min: a, hilsen: Data([1]) + Data(count: 32), vert: true, kanal: "fasit-ABCD"), "ugyldig nøkkel")
    }
}

/// Tar imot det som kommer på en rå forbindelse, uten nøkler.
private final class Ore {
    let k: NWConnection
    var fikk: [Data] = [], slutt = false
    init(_ k: NWConnection) { self.k = k }
    func les() { k.receiveMessage { d, _, _, _ in if let d, !d.isEmpty { self.fikk.append(d); self.les() } else { self.slutt = true } } }
}

private extension Las {
    func lukketForst(_ d: Data) throws -> Data { var l = self; return try l.lukk(d) }
}
