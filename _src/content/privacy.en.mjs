// privacy.html is the privacy-policy URL in the App Store and Google Play
// listings. The source of truth is privacy_policy.md in the app repo; this page
// is a hand-kept copy of it, so change both together and keep the same
// "Last updated" date. The text below is the page as it was published on
// 2026-09-29, unchanged.

export default () => ({
  title: 'Privacy Policy — Vorbi',
  description: 'How the Vorbi app handles your data: progress stays on your device, no account, no ads, anonymous usage statistics processed in the EU.',
  lastmod: '2026-09-29',
  body: `
  <section class="page-header">
    <div class="container">
      <h1>Privacy Policy</h1>
      <p>Last updated: September 29, 2026</p>
    </div>
  </section>

  <div class="page-content prose">

    <h2>Overview</h2>
    <p>Vorbi ("we", "our", or "the app") is a Romanian language-learning app. We respect your privacy. This policy explains how the app handles your data.</p>

    <h2>Data Stored on Your Device</h2>
    <p>The app saves your learning progress, selected language, theme preference, and settings <strong>locally on your device</strong> using standard on-device storage. This data is not sent to us, and we have no server that could receive it. Deleting the app removes this data.</p>
    <p>If you use your device's backup (iCloud backup on iPhone, Google's Android backup on Android), the platform may back up this local data as part of your device backup. This is governed by Apple's or Google's privacy policy.</p>

    <h2>iCloud Sync (Optional, Vorbi Pro, iPhone and iPad Only)</h2>
    <p>If you own Vorbi Pro on an iPhone or iPad, you can turn on sync so your progress follows you between your own devices. When it is on, a copy of the same learning data — lessons and their results, streak and day history, review schedules, words and phrases in progress, and your settings — is written to <strong>your own private iCloud account</strong>, using Apple's iCloud key-value storage. It is readable only by Vorbi on devices signed in to that Apple Account.</p>
    <p>We never see this data: it does not pass through any server of ours, and no account is created inside the app. Sync is off unless you turn it on, and it is per-device — a device with the switch off keeps everything local. Turning it off stops the syncing; removing the data already in iCloud is done from the device's iCloud settings, the same way as for any other app.</p>
    <p>The Android app has no sync: everything stays on the device.</p>

    <h2>Microphone and Speech Recognition</h2>
    <p>Where the app offers to listen to you — phrases, dictionary examples, dialogue lines — the audio is not recorded, not stored and not sent to us. The microphone is only requested the first time you tap to speak, and the feature can simply be left alone. What you said is shown on the screen and then discarded.</p>
    <p>On <strong>iPhone and iPad</strong>, recognition runs <strong>on your device</strong>, and the app asks the system to keep it there.</p>
    <p>On <strong>Android</strong>, the app uses the speech recognition service built into the phone — on most phones that is Google's. The service may send the audio to its servers to recognise it and return the text. This happens under the service provider's own privacy policy (for Google, see <a href="https://policies.google.com/privacy" rel="noopener">Google's privacy policy</a>); we receive neither the audio nor the text.</p>

    <h2>Information We Do NOT Collect</h2>
    <ul>
      <li>We do not collect your name, email address, phone number, or any personal identifiers.</li>
      <li>We do not require account creation.</li>
      <li>We do not track your location.</li>
      <li>We do not use advertising SDKs, and we do not track you across other companies' apps or websites.</li>
      <li>We do not build advertising profiles or sell your data.</li>
    </ul>

    <h2>Usage Statistics and Crash Reports</h2>
    <p>So that we can tell which parts of the app people actually use and get told when it breaks, Vorbi sends anonymous usage statistics and crash reports to <strong>PostHog</strong>, our analytics provider. This covers events such as opening the app, starting or finishing a lesson, viewing the purchase screen, and any crash or error the app hits, together with basic technical details like the app version, device model and operating system.</p>
    <p>There is no account and we never send an identifier that could point back to you: no name, email, phone number, contacts, precise location or advertising identifier, and nothing you type or say. Your learning content stays on your device. The data is processed on servers <strong>in the European Union</strong> and is used only to improve the app. See <a href="https://posthog.com/privacy" rel="noopener">PostHog's privacy policy</a>.</p>

    <h2>Purchases</h2>
    <p>Vorbi offers an optional in-app purchase to unlock additional content. Purchases are processed by <strong>Apple</strong> (App Store) or <strong>Google</strong> (Google Play), depending on your device, and by our purchase-management provider, <strong>RevenueCat</strong>. To manage your purchase and restore it across your devices, RevenueCat processes a randomly generated <strong>anonymous identifier</strong> and your <strong>purchase/transaction history</strong>. This information is not linked to your identity. See <a href="https://www.revenuecat.com/privacy/" rel="noopener">RevenueCat's privacy policy</a>.</p>
    <p>Apple or Google processes your purchase in accordance with its own privacy policy.</p>

    <h2>Children's Privacy</h2>
    <p>Vorbi is suitable for all ages and does not knowingly collect any personal data from anyone, including children.</p>

    <h2>Changes to This Policy</h2>
    <p>We may update this privacy policy from time to time. The "Last updated" date at the top of this page reflects the latest version.</p>

    <h2>Contact</h2>
    <p>If you have questions about this privacy policy, please contact us at <a href="mailto:alex.d.code@icloud.com">alex.d.code@icloud.com</a>.</p>

  </div>
`,
});
