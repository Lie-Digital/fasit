import AVFoundation
import UIKit

@main
final class App: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication, didFinishLaunchingWithOptions options: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // Lyd selv om ringebryteren står på stille, og uten å stoppe musikken til noen andre
        try? AVAudioSession.sharedInstance().setCategory(.playback, options: .mixWithOthers)
        // Skjermen skal ikke slukke mens noen leser høyt
        application.isIdleTimerDisabled = true
        return true
    }
}

/// Spillet på selve mobilen.
final class MobilScene: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
        guard let scene = scene as? UIWindowScene else { return }
        let vindu = UIWindow(windowScene: scene)
        vindu.rootViewController = MobilSkjerm()
        vindu.makeKeyAndVisible()
        window = vindu
    }

    func sceneDidEnterBackground(_ scene: UIScene) { Rom.felles.pause() }
    func sceneWillEnterForeground(_ scene: UIScene) { Rom.felles.gjenoppta() }
}

/// TV-bildet, når mobilen speiles med AirPlay eller er koblet til med kabel.
final class TVScene: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
        guard let scene = scene as? UIWindowScene else { return }
        let vindu = UIWindow(windowScene: scene)
        vindu.rootViewController = TVSkjerm()
        vindu.isHidden = false
        window = vindu
    }

    func sceneDidDisconnect(_ scene: UIScene) {
        (window?.rootViewController as? TVSkjerm)?.steng()
        window = nil
    }
}
