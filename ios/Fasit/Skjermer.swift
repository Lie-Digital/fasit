import UIKit
import WebKit

/// Nettsiden på mobilen, med det spillet trenger av telefonen.
final class MobilSkjerm: UIViewController, WKScriptMessageHandler, WKNavigationDelegate {
    private(set) var web: WKWebView!
    /// Åpner lenker ut av appen. Testene bytter den ut.
    var aapneUte: @MainActor (URL) async -> Bool = { await UIApplication.shared.open($0) }
    private let slag = UIImpactFeedbackGenerator(style: .heavy)
    private let tikk = UIImpactFeedbackGenerator(style: .light)

    override var prefersStatusBarHidden: Bool { true }

    override func viewDidLoad() {
        super.viewDidLoad()
        web = Nettside.lag(tv: false, mottaker: self)
        web.navigationDelegate = self
        Nettside.fyll(web, i: view)
        Rom.felles.mobil = web
        Rom.felles.varsle = { [weak self] in self?.manglerNett() }
        web.load(URLRequest(url: Nettside.adresse()))

        // Fra iOS 27 må appen selv si at den har et TV-bilde. Eldre versjoner leser det i Info.plist.
        #if compiler(>=6.4)
        if #available(iOS 27.0, *) {
            let oppsett = UISceneConfiguration(name: "TV", sessionRole: .windowExternalDisplayNonInteractive)
            oppsett.delegateClass = TVScene.self
            _ = registerSceneAccessory(.externalNonInteractive(sceneConfiguration: oppsett))
        }
        #endif
    }

    func userContentController(_ c: WKUserContentController, didReceive melding: WKScriptMessage) {
        guard let d = melding.body as? [String: Any], let type = d["t"] as? String else { return }
        switch type {
        case "lagre":
            if let k = d["k"] as? String, let v = d["v"] as? String { Lager.lagre(k, v) }
        case "rist":
            (d["ms"] as? Double ?? 0) < 50 ? tikk.impactOccurred() : slag.impactOccurred()
        case "del":
            if let navn = d["navn"] as? String, let b = d["data"] as? String, let data = Data(base64Encoded: b) { del(data, navn) }
        default:
            Rom.felles.ta(type, d, fra: web)
        }
    }

    private func del(_ data: Data, _ navn: String) {
        let fil = FileManager.default.temporaryDirectory.appendingPathComponent((navn as NSString).lastPathComponent)
        guard (try? data.write(to: fil)) != nil else { return }
        let ark = UIActivityViewController(activityItems: [fil], applicationActivities: nil)
        ark.popoverPresentationController?.sourceView = view
        ark.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.maxY - 40, width: 1, height: 1)
        present(ark, animated: true)
    }

    private func manglerNett() {
        guard presentedViewController == nil else { return }
        let boks = UIAlertController(title: Sprak.tekst("Fasit når ikke de andre mobilene", "Fasit can’t reach the other phones"), message: Sprak.tekst("Slå på Lokalt nettverk for Fasit i Innstillinger, så virker rommet.", "Turn on Local Network for Fasit in Settings, and the room will work."), preferredStyle: .alert)
        boks.addAction(UIAlertAction(title: Sprak.tekst("Åpne Innstillinger", "Open Settings"), style: .default) { _ in UIApplication.shared.open(URL(string: UIApplication.openSettingsURLString)!) })
        boks.addAction(UIAlertAction(title: Sprak.tekst("Ikke nå", "Not now"), style: .cancel))
        present(boks, animated: true)
    }

    // Spillet ligger på fasit://. Lenker ut åpnes i nettleseren eller e-postappen.
    func webView(_ webView: WKWebView, decidePolicyFor handling: WKNavigationAction) async -> WKNavigationActionPolicy {
        guard let url = handling.request.url, ["https", "mailto"].contains(url.scheme) else { return .allow }
        if handling.targetFrame?.isMainFrame ?? true {
            Task { if !(await aapneUte(url)), url.scheme == "mailto" { manglerPost(url) } }
        }
        return .cancel
    }

    // Uten e-postapp får spilleren adressen, og kan kopiere den.
    private func manglerPost(_ url: URL) {
        guard presentedViewController == nil else { return }
        let adresse = String(url.absoluteString.dropFirst("mailto:".count))
        let boks = UIAlertController(title: Sprak.tekst("Fant ingen e-postapp", "No email app found"), message: Sprak.tekst("Skriv til \(adresse)", "Write to \(adresse)"), preferredStyle: .alert)
        boks.addAction(UIAlertAction(title: Sprak.tekst("Kopier adressen", "Copy the address"), style: .default) { _ in UIPasteboard.general.string = adresse })
        boks.addAction(UIAlertAction(title: Sprak.tekst("Lukk", "Close"), style: .cancel))
        present(boks, animated: true)
    }

    // Går websiden ned for minne, lastes den på nytt. Spillet som pågår, er lagret.
    func webViewWebContentProcessDidTerminate(_ web: WKWebView) {
        Rom.felles.stopp()
        Nettside.fornyKopi(web)
        web.load(URLRequest(url: Nettside.adresse()))
    }
}

/// TV-bildet. Venter til mobilen har laget en kode, og viser så samme TV-visning som på nettet.
final class TVSkjerm: UIViewController, WKScriptMessageHandler, WKNavigationDelegate {
    private(set) var web: WKWebView!
    private let vent = UILabel()
    private var kode: String?

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(named: "Bakgrunn")
        vent.numberOfLines = 0
        vent.textAlignment = .center
        vent.textColor = UIColor(red: 0.94, green: 0.84, blue: 0.61, alpha: 1)
        vent.font = UIFont(name: "Georgia", size: 48)
        vent.frame = view.bounds
        vent.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        view.addSubview(vent)
        web = Nettside.lag(tv: true, mottaker: self)
        web.navigationDelegate = self
        Nettside.fyll(web, i: view)
        web.isHidden = true
        visVent()
        Rom.felles.koble(tv: self)
    }

    private func visVent() {
        vent.text = Sprak.tekst("Fasit\n\nTrykk «Vis på TV» på mobilen", "Fasit\n\nTap “Show on TV” on your phone")
    }

    /// Koden er nil når rommet er stengt.
    func vis(kode ny: String?) {
        guard ny != kode else { return }
        kode = ny
        web.isHidden = ny == nil
        visVent()
        if let ny { web.load(URLRequest(url: Nettside.adresse(tv: ny))) } else { web.loadHTMLString("", baseURL: nil) }
    }

    func steng() {
        web.stopLoading()
        web.configuration.userContentController.removeAllScriptMessageHandlers()
        Rom.felles.kobleFra(tv: self)
    }

    func userContentController(_ c: WKUserContentController, didReceive melding: WKScriptMessage) {
        guard let d = melding.body as? [String: Any], d["t"] as? String == "ut" else { return }
        Rom.felles.ta("ut", d, fra: web)
    }

    func webViewWebContentProcessDidTerminate(_ web: WKWebView) {
        if let kode { web.load(URLRequest(url: Nettside.adresse(tv: kode))) }
    }
}
