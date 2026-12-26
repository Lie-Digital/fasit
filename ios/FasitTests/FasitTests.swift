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
            if (try? await js(web, "return !!document.querySelector('[data-a]')")) == "true" { print("Forsiden var klar etter \(Int(Date().timeIntervalSince(start))) s"); return }
            try await Task.sleep(nanoseconds: 200_000_000)
        }
        throw NSError(domain: "Forsiden kom ikke på 90 sekunder", code: 1)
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

    func test2LagringenKopieres() async throws {
        let web = mobil.web!
        _ = try await js(web, "localStorage.setItem('fasit.test', 'hei æøå'); return 1")
        try await Task.sleep(nanoseconds: 2_500_000_000)
        XCTAssertEqual(Lager.alt()["fasit.test"], "hei æøå")
        _ = try await js(web, "localStorage.removeItem('fasit.test'); return 1")
        Nettside.fornyKopi(web)
        web.reload()
        try await vent("kopien skal legges tilbake", web, "localStorage.getItem('fasit.test') === 'hei æøå'")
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

        // En ekte spiller over nettet, slik en annen iPhone gjør det
        let spiller = Nett(kanal: "fasit-" + kode, vert: false)
        var fikk = false
        spiller.motta = { if $0.contains("\"r\":\"vert\"") { fikk = true } }
        spiller.start()
        for i in 0..<60 where !fikk {
            spiller.send("{\"fra\":\"test\",\"hei\":true,\"p\":{\"r\":\"sp\",\"navn\":\"Testine\"}}")
            try await Task.sleep(nanoseconds: 250_000_000)
            if i == 59 { XCTFail("spilleren fikk aldri svar fra verten") }
        }
        try await vent("mobilen ser spilleren", web, "document.body.innerText.includes('Testine')")
        spiller.stopp()
        vindu.isHidden = true
        tv.steng()
    }
}
