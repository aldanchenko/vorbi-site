// support.html is the Support URL in the App Store listing — keep the path.
// Menu names are the app's own (lib/l10n/app_en.arb).

const EMAIL = '<a href="mailto:alex.d.code@icloud.com">alex.d.code@icloud.com</a>';

export default c => {
  const faq = [
    ['How do I unlock all lessons?',
      'Tap any locked lesson, dialogue or phrase category, or open <strong>Profile → Unlock full course</strong>. Vorbi Pro is a one-time purchase that opens all the content, including what is added later. There is no subscription.'],
    ['I bought Vorbi Pro, but the content is still locked',
      `Open <strong>Profile → Restore purchase</strong>, signed in with the same Apple Account (or Google account on Android) you bought it with. If it still stays locked, email ${EMAIL} with the order number from your Apple or Google receipt.`],
    ['Can I use the app offline?',
      'Yes. Lessons, exercises, the dictionary and phrases are all stored on your device. A connection is only needed to buy or restore Vorbi Pro, for iCloud sync and, on Android, to answer aloud: the phone’s speech recognition usually works over the internet.'],
    ['How do I change the app language?',
      'Go to <strong>Profile → Settings → App language</strong> and choose English, Russian or Ukrainian. Every explanation in the course switches with it.'],
    ['How do I switch between light and dark mode?',
      'Go to <strong>Profile → Settings → Appearance</strong> and choose Auto (follows your device), Light or Dark.'],
    ['How does sync between my devices work?',
      'On iPhone and iPad with Vorbi Pro, turn on <strong>iCloud sync</strong> in Profile. Your progress then travels through your own iCloud — there is no account in the app and no server of ours. The Android version has no sync: everything stays on the phone.'],
    ['My progress was reset. What happened?',
      'It depends on whether sync was on. If it was, reinstall the app, sign in to the same Apple Account and turn sync back on — your lessons, streak and reviews come back from your own iCloud. Without sync, progress lives only on the device, and deleting the app removes it. We cannot restore it for you: we have no server, and none of your data has ever reached us.'],
    ...(c.voice ? [['How do I stop words from playing on their own?',
      'Go to <strong>Profile → Settings → Play audio automatically</strong> and switch it off. A tap on the speaker still plays the recording.']] : []),
    ['I found an error in a lesson or translation',
      `Thank you — please email ${EMAIL} with the lesson or phrase, what looks wrong, and what you think it should be.`],
    ['Can I suggest new content or features?',
      `Absolutely. Send your ideas to ${EMAIL} — every message is read.`],
  ];
  return {
    title: 'Support — Vorbi',
    description: 'Help with Vorbi: restoring Vorbi Pro, changing the app language, sync between devices, offline use, and how to reach the developer.',
    lastmod: '2026-12-17',
    faq,
    body: `
<section class="page-header">
  <div class="container">
    <h1>Support</h1>
    <p>Questions, bug reports and ideas are all welcome.</p>
  </div>
</section>
<section class="section section--tight">
  <div class="container container--text">
    <div class="support-grid">
      <div class="support-card">
        <div class="support-card__icon" aria-hidden="true">✉️</div>
        <h2>Email the developer</h2>
        <p>A question, a bug or an idea — write and you will get an answer, usually within one or two working days.</p>
        <a href="mailto:alex.d.code@icloud.com">alex.d.code@icloud.com</a>
      </div>
      <div class="support-card">
        <div class="support-card__icon" aria-hidden="true">🔄</div>
        <h2>Restore Vorbi Pro</h2>
        <p>New phone or reinstalled the app? Open <strong>Profile</strong> (the person icon at the top right) and tap <strong>Restore purchase</strong>.</p>
      </div>
    </div>
    <h2 class="faq-title">Frequently asked questions</h2>
    <div class="faq">
${faq.map(([q, a]) => `      <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>
`,
  };
};
