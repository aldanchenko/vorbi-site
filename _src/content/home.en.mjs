// Numbers are the app's own (docs/app_store_metadata.md in the app repo,
// checked against lib/data): 26 lessons + a trial lesson, 520 lesson exercises,
// 25 practice sets / 1000 exercises, 25 dialogues, 1500 words (972 with an
// example), 304 verbs, 271 phrases in 11 categories. No Cyrillic transcription
// here: the English interface does not show it.

const faq = [
  ['Is Vorbi free?',
    'You can start for free: today’s session, the trial lesson and lessons 1–5, 3 dialogues with their roleplay, 4 practice sets, a listening set, 3 phrase categories, 100 dictionary words and six fully conjugated verbs. Vorbi Pro opens the rest with one payment.'],
  ['Is there a subscription?',
    'No. Vorbi Pro is a single in-app purchase that opens every lesson, dialogue, word, verb and phrase category — once, for good. Nothing renews.'],
  ['What level will it take me to?',
    'From your first word to about A2: the alphabet and pronunciation, articles and gender, plurals and agreement, the past, the future and the subjunctive, reflexive verbs and the genitive-dative.'],
  ['Does it work for Moldova?',
    'Yes. Romanian is the official language of Moldova as well as Romania, so what you learn works the same in Chișinău as in Bucharest.'],
  ['Do I need an account or an internet connection?',
    'Neither. There is no account, and lessons, exercises, the dictionary and phrases all work offline. Only buying or restoring Vorbi Pro needs a connection — and, on Android, answering aloud, because the phone’s speech recognition usually works over the internet.'],
  ['Which devices does it run on?',
    'iPhone and iPad (App Store) and Android (Google Play). iCloud sync between devices works on iPhone and iPad only.'],
];

export default c => ({
  appName: 'Vorbi: Learn Romanian',
  title: 'Vorbi — Learn Romanian: grammar, verbs & phrases',
  description: 'Learn Romanian with clear grammar lessons, 25 dialogues you speak, a 1500-word dictionary and 304 conjugated verbs. Offline, no ads, no subscription.',
  lastmod: '2026-12-17',
  faq,
  body: `
<section class="hero">
  <div class="container hero__inner">
    <div class="hero__text">
      <p class="hero__badge">iPhone, iPad &amp; Android</p>
      <h1 class="hero__title">Learn Romanian, <span class="accent">with the grammar explained</span></h1>
      <p class="hero__subtitle">
        Clear lessons, dialogues where you say half the lines, a 1500-word dictionary and 304 verbs conjugated in full.
        Built for expats and newcomers in Romania and Moldova.
      </p>
      <div class="hero__cta">${c.store('btn-store--large')}</div>
      <p class="hero__note">Free to start · No account · No ads · No subscription</p>
    </div>
    <div class="hero__media">
      <img class="shot shot--hero" src="${c.root}assets/img/shots/en/01.webp" width="540" height="960" alt="Vorbi’s Learn screen: today’s session, the streak and the lesson roadmap" fetchpriority="high">
    </div>
  </div>
</section>

<section class="section section--alt" id="today">
  <div class="container split">
    <div>
      <h2 class="section-title section-title--left">A few minutes a day</h2>
      <p class="lead">
        One button on Learn starts today’s session: the review that is due from grammar, words and phrases,
        plus the next few questions of your lesson — fifteen questions in all.
        ${c.voice ? 'Short on time? The quick session is ten questions, mostly picking an answer.' : ''}
      </p>
      <p class="lead">
        When the session reaches a new lesson, it starts with a short paragraph rather than a page of theory.
        The reminder opens the session straight away, and it tells you what you have done, not what you stand to lose.
      </p>
    </div>
    <ul class="checks">
      <li>Review from all three schedules: grammar, words, phrases</li>
      <li>New material in small steps, in course order</li>
      <li>Words asked the way speaking needs them: seen, then heard, then built</li>
      <li>Done for the day? Another session from what is left</li>
    </ul>
  </div>
</section>
${c.voice ? `
<section class="section" id="voice">
  <div class="container split">
    <div>
      <h2 class="section-title section-title--left">One natural voice, offline</h2>
      <p class="lead">
        Every dictionary word and example, every phrase and dialogue line, the answers of lessons and practice,
        and all 6,280 verb forms — over 10,000 recordings in one natural neural voice, shipped inside the app.
      </p>
    </div>
    <ul class="checks">
      <li>A word speaks as you open it; the right answer once you check</li>
      <li>Automatic audio can be switched off in Profile</li>
      <li>Hold the speaker for the slow version</li>
      <li>Lessons 1–5 can also be listened to: audio lessons with pauses to answer aloud</li>
    </ul>
  </div>
</section>` : ''}
<section class="section" id="features">
  <div class="container">
    <h2 class="section-title">Everything you need to speak Romanian</h2>
    <p class="section-subtitle">From the alphabet to the subjunctive — one course, in order, with practice after every rule.</p>
    <div class="features__grid">
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📚</div>
        <h3>26 lessons of real grammar</h3>
        <p>Plus a one-minute trial lesson. From the alphabet and noun gender to the parts nobody explains properly: the article at the end of the word, perfect compus and the imperfect, the subjunctive, the genitive-dative with al / a / ai / ale.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">✍️</div>
        <h3>1,520 exercises</h3>
        <p>Twenty in every lesson — multiple choice, sentences from word tiles, blanks, matching pairs — and 25 practice sets with 1,000 sentences to build yourself.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🎭</div>
        <h3>25 dialogues you speak</h3>
        <p>A café, the market, the doctor, a 112 call, a job interview. The other person talks; your line arrives in your own language, and the Romanian has to come from you — by tiles, keyboard or out loud.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📖</div>
        <h3>A 1,500-word dictionary</h3>
        <p>Three levels of 500 — core, everyday, confident — chosen by how often the words are really spoken. 972 come with an example sentence you can hear.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🧩</div>
        <h3>304 verbs, fully conjugated</h3>
        <p>Present, past, future and subjunctive, with a trainer. The stem changes you cannot guess from the infinitive are marked; reflexives keep their pronoun: mă duc, m-am dus.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔁</div>
        <h3>Spaced repetition</h3>
        <p>Grammar, words and phrases come back just before you would forget them. A word is built from its letters inside a real sentence, not merely recognised.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">💬</div>
        <h3>271 phrases, 11 situations</h3>
        <p>Meeting people, cafés, shops, the doctor and the pharmacy, transport, renting a flat, the market, the car. Hold the speaker to hear it slowly.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">👂</div>
        <h3>Train your ear</h3>
        <p>casă or casa, nas or naș, ban or bani — pick which one you heard. These endings carry the article, the gender and the plural. Then dictation, with missing diacritics forgiven.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🎯</div>
        <h3>Your mistakes, kept aside</h3>
        <p>Everything you got wrong is collected in one place to practise again — exactly those questions, not a random repeat.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🌍</div>
        <h3>Three interface languages</h3>
        <p>Every explanation in English, Russian or Ukrainian. Switch any time in Profile → Settings.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">🔒</div>
        <h3>Private and offline</h3>
        <p>No account, no ads, no tracking across apps. Your progress lives on your device; with Vorbi Pro it follows you between iPhone and iPad through your own iCloud.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card__icon" aria-hidden="true">📱</div>
        <h3>Widgets and dark mode</h3>
        <p>A phrase of the day on the home screen that changes at midnight on its own, a reminder at the time your Romanian happens, and a full dark theme.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt screenshots" id="screenshots">
  <div class="container">
    <h2 class="section-title">See it in action</h2>
    <p class="section-subtitle">A calm, distraction-free place to learn.</p>
  </div>
  <div class="screenshots__scroll" tabindex="0" aria-label="Screenshots">
    <div class="screenshots__track">
      ${c.shot('01', 'Learn: today’s session and the lesson roadmap')}
      ${c.shot('02', 'A grammar explanation with examples')}
      ${c.shot('03', 'An exercise with instant feedback')}
      ${c.shot('04', 'Phrases for real-life situations')}
      ${c.shot('05', 'Dictionary and verb conjugation tables')}
      ${c.shot('06', 'Review of your mistakes')}
      ${c.shot('07', 'Vorbi in dark mode')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container two-col">
    <div class="panel">
      <h2>Who it’s for</h2>
      <p>Expats in Romania, newcomers in Moldova learning the state language, mixed families — anyone who needs Romanian for everyday life rather than for a holiday.</p>
      <p>Romanian is the official language of both countries, so Vorbi works the same in Bucharest or Chișinău.</p>
    </div>
    <div class="panel">
      <h2>What’s not here</h2>
      <p>No mascots, no XP grinding, no AI tutor pretending to know your language, and no subscription.</p>
      <p>Built by one independent developer, not a venture-funded edtech company.</p>
    </div>
  </div>
</section>

<section class="section section--alt" id="pricing">
  <div class="container">
    <h2 class="section-title">Start free, unlock once</h2>
    <p class="section-subtitle">The free part is a real course start, not a demo.</p>
    <div class="plans">
      <div class="plan">
        <h3>Free</h3>
        <ul class="checks checks--small">
          <li>Today’s session</li>
          <li>The trial lesson and lessons 1–5</li>
          <li>3 dialogues with their roleplay</li>
          <li>4 practice sets and a listening set</li>
          <li>3 phrase categories</li>
          <li>100 dictionary words and 6 conjugated verbs</li>
        </ul>
      </div>
      <div class="plan plan--pro">
        <h3>Vorbi Pro <span class="plan__tag">one payment</span></h3>
        <ul class="checks checks--small">
          <li>Lessons 6–26</li>
          <li>All 25 dialogues</li>
          <li>All 1,500 words and 304 verbs</li>
          <li>All 11 phrase categories and 25 practice sets</li>
          <li>iCloud sync between iPhone and iPad</li>
          <li>No subscription — yours for good</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section" id="faq">
  <div class="container container--text">
    <h2 class="section-title">Questions</h2>
    <div class="faq">
${faq.map(([q, a]) => `      <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>

<section class="section section--alt" id="articles">
  <div class="container">
    <h2 class="section-title">Learning Romanian: articles</h2>
    <p class="section-subtitle">Where to start, the grammar that trips everyone up, and the phrases you need first.</p>
    ${c.articleCards()}
  </div>
</section>

<section class="cta-section">
  <div class="container cta-section__inner">
    <img src="${c.root}assets/img/icon-128.png" width="72" height="72" alt="" class="cta-section__icon">
    <h2>Start speaking Romanian today</h2>
    <p>The first lessons are free. No account needed.</p>
    ${c.store('btn-store--light btn-store--large')}
  </div>
</section>
`,
});
