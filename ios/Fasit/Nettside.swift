import UIKit
import WebKit

/// Spillfilene ligger i appen, i mappa Web. De får en egen adresse, fasit://spill/,
/// slik at lagring og bilder virker som på et vanlig nettsted.
enum Nettside {
    static func adresse(tv: String? = nil) -> URL {
        URL(string: "fasit://spill/" + (Sprak.engelsk ? "en.html" : "index.html") + (tv.map { "?tv=" + $0 } ?? ""))!
    }

    static func lag(tv: Bool, mottaker: WKScriptMessageHandler) -> WKWebView {
        let o = WKWebViewConfiguration()
        o.setURLSchemeHandler(Filer(), forURLScheme: "fasit")
        o.mediaTypesRequiringUserActionForPlayback = []
        o.allowsInlineMediaPlayback = true
        // TV-en skal aldri skrive over valgene på mobilen
        if tv { o.websiteDataStore = .nonPersistent() }
        o.userContentController.add(Svak(mottaker), name: "fasit")
        let web = WKWebView(frame: .zero, configuration: o)
        if !tv { fornyKopi(web) }
        web.isOpaque = false
        web.backgroundColor = UIColor(named: "Bakgrunn")
        web.scrollView.backgroundColor = web.backgroundColor
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        web.allowsLinkPreview = false
        #if DEBUG
        if #available(iOS 16.4, *) { web.isInspectable = true }
        #endif
        return web
    }

    static func fyll(_ web: WKWebView, i flate: UIView) {
        web.frame = flate.bounds
        web.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        flate.addSubview(web)
    }

    /// Legger den siste kopien av lagringen klar for siden.
    static func fornyKopi(_ web: WKWebView) {
        let c = web.configuration.userContentController
        c.removeAllUserScripts()
        if let v = Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String {
            c.addUserScript(WKUserScript(source: "window.FASIT_VERSJON = '\(v)';", injectionTime: .atDocumentStart, forMainFrameOnly: true))
        }
        guard let data = try? JSONSerialization.data(withJSONObject: Lager.alt()), let json = String(data: data, encoding: .utf8) else { return }
        c.addUserScript(WKUserScript(source: "window.FASIT_KOPI = \(json);", injectionTime: .atDocumentStart, forMainFrameOnly: true))
    }
}

/// WKUserContentController holder fast på mottakeren sin. Denne gjør at skjermen likevel kan slippes.
private final class Svak: NSObject, WKScriptMessageHandler {
    weak var til: WKScriptMessageHandler?
    init(_ til: WKScriptMessageHandler) { self.til = til }
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) { til?.userContentController(c, didReceive: m) }
}

/// Leverer filene i mappa Web.
final class Filer: NSObject, WKURLSchemeHandler {
    private static let typer = ["html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8", "css": "text/css; charset=utf-8",
                                "webp": "image/webp", "svg": "image/svg+xml", "woff2": "font/woff2"]
    private let mappe = Bundle.main.resourceURL!.appendingPathComponent("Web").standardizedFileURL

    func webView(_ webView: WKWebView, start oppgave: WKURLSchemeTask) {
        let url = oppgave.request.url!
        let fil = mappe.appendingPathComponent(url.path).standardizedFileURL
        guard fil.path.hasPrefix(mappe.path + "/"), let type = Self.typer[fil.pathExtension], let data = try? Data(contentsOf: fil) else {
            oppgave.didFailWithError(URLError(.fileDoesNotExist))
            return
        }
        oppgave.didReceive(HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: [
            "Content-Type": type, "Content-Length": String(data.count), "Cache-Control": "no-cache", "Access-Control-Allow-Origin": "*",
        ])!)
        oppgave.didReceive(data)
        oppgave.didFinish()
    }

    func webView(_ webView: WKWebView, stop oppgave: WKURLSchemeTask) {}
}

/// Språket spillet vises på. Valget gjøres i Innstillinger i spillet, og huskes av appen.
enum Sprak {
    static var engelsk: Bool { (Lager.les("fasit.sprak") ?? forvalg(Locale.preferredLanguages, omrade)) == "en" }

    /// Norsk for dem som har norsk på telefonen eller bor i Norge, ellers engelsk.
    static func forvalg(_ sprak: [String], _ omrade: String?) -> String {
        let forste = sprak.first?.prefix(2).lowercased() ?? ""
        return ["nb", "nn", "no"].contains(forste) || omrade == "NO" ? "nb" : "en"
    }

    /// Tekst appen viser selv, utenfor nettsiden.
    static func tekst(_ norsk: String, _ english: String) -> String { engelsk ? english : norsk }

    private static var omrade: String? { Locale.current.region?.identifier }
}

/// En kopi av nettlagringen i appens egen mappe.
enum Lager {
    private static let mappe: URL = {
        let m = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0].appendingPathComponent("lager")
        try? FileManager.default.createDirectory(at: m, withIntermediateDirectories: true)
        return m
    }()

    static func lagre(_ k: String, _ v: String) {
        guard k.hasPrefix("fasit."), !k.contains("/") else { return }
        try? Data(v.utf8).write(to: mappe.appendingPathComponent(k), options: .atomic)
    }

    static func les(_ k: String) -> String? { try? String(contentsOf: mappe.appendingPathComponent(k), encoding: .utf8) }

    static func alt() -> [String: String] {
        var ut: [String: String] = [:]
        for f in (try? FileManager.default.contentsOfDirectory(at: mappe, includingPropertiesForKeys: nil)) ?? [] {
            ut[f.lastPathComponent] = try? String(contentsOf: f, encoding: .utf8)
        }
        return ut
    }
}
