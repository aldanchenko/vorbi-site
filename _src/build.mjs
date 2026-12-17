// Builds the whole site from _src/ into the repository root:
//
//   node _src/build.mjs
//
// No dependencies. GitHub Pages still runs Jekyll over the repo, but the
// generated pages carry no front matter, so Jekyll copies them as they are, and
// it never publishes _src/ (folders starting with "_" are skipped).
//
// English lives at the root and is the x-default; Russian under ru/, Ukrainian
// under uk/. The root page sends a first-time visitor whose browser asks for
// Russian or Ukrainian to that version; a language picked in the switcher is
// remembered and wins over the browser.
//
// privacy.html is the URL in the App Store listing and support.html the support
// URL: both must keep their paths.

import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '..');

export const SITE = 'https://aldanchenko.github.io/vorbi-site/';
export const APP_STORE = 'https://apps.apple.com/app/id6777660039';
export const APP_ID = '6777660039';
export const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=ua.danchenko.vorbi';

// The developer's own site, in the page's language (footer "Made by" line).
const MAKER_SITE = { en: 'https://alex-d-code.github.io/', ru: 'https://alex-d-code.github.io/ru/', uk: 'https://alex-d-code.github.io/uk/' };

// What 1.1.21 brings (the voice, automatic audio, the quick session, "I don't
// know"). It was off until 1.1.21 was in the store, so the site would not
// promise what the version people download did not have. 1.1.21 came out on
// 27 October 2026; on 17 December the App Store had 1.1.27 and Google Play 1.1.28.
export const RELEASE_1_1_21 = true;

const LANGS = ['en', 'ru', 'uk'];
const PREFIX = { en: '', ru: 'ru/', uk: 'uk/' };
const OG_LOCALE = { en: 'en_US', ru: 'ru_RU', uk: 'uk_UA' };

const UI = {
  en: {
    name: 'English', short: 'EN',
    features: 'Features', articles: 'Articles', support: 'Support',
    privacy: 'Privacy Policy', terms: 'Terms of Use',
    storeSmall: 'Download on the', playSmall: 'Get it on', home: 'Home',
    langLabel: 'Language', navLabel: 'Main',
    rights: 'All rights reserved.', madeBy: 'Made by',
    articlesTitle: 'Articles about learning Romanian',
    articlesDescription: 'Practical guides for learning Romanian: where to start, the grammar that trips everyone up, and the phrases you need first.',
    articlesLead: 'Practical guides for anyone learning Romanian — where to start, the grammar that trips everyone up, and the phrases you need first.',
    minRead: 'min read', published: 'Published', allArticles: 'All articles',
    ctaTitle: 'Practise it in Vorbi',
    ctaText: 'Lessons, dialogues you speak and spaced review — free to start, no account, no ads.',
    notFound: 'Page not found', notFoundText: 'This page does not exist. Try the home page or the articles.',
    date: d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
  },
  ru: {
    name: 'Русский', short: 'RU',
    features: 'Возможности', articles: 'Статьи', support: 'Поддержка',
    privacy: 'Политика конфиденциальности', terms: 'Условия использования',
    storeSmall: 'Загрузите в', playSmall: 'Доступно в', home: 'Главная',
    langLabel: 'Язык', navLabel: 'Меню',
    rights: 'Все права защищены.', madeBy: 'Разработчик:',
    articlesTitle: 'Статьи об изучении румынского языка',
    articlesDescription: 'Практические статьи для тех, кто учит румынский: с чего начать, грамматика, о которую спотыкаются все, и фразы, которые нужны первыми.',
    articlesLead: 'Практические статьи для тех, кто учит румынский: с чего начать, грамматика, о которую спотыкаются все, и фразы, которые нужны первыми.',
    minRead: 'мин чтения', published: 'Опубликовано', allArticles: 'Все статьи',
    ctaTitle: 'Отработайте это в Vorbi',
    ctaText: 'Уроки, диалоги, в которых говорите вы, и интервальное повторение. Начать можно бесплатно, без аккаунта и рекламы.',
    notFound: 'Страница не найдена', notFoundText: 'Такой страницы нет. Попробуйте главную или статьи.',
    date: d => new Date(d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }),
  },
  uk: {
    name: 'Українська', short: 'UK',
    features: 'Можливості', articles: 'Статті', support: 'Підтримка',
    privacy: 'Політика конфіденційності', terms: 'Умови використання',
    storeSmall: 'Завантажте в', playSmall: 'Доступно в', home: 'Головна',
    langLabel: 'Мова', navLabel: 'Меню',
    rights: 'Усі права захищені.', madeBy: 'Розробник:',
    articlesTitle: 'Статті про вивчення румунської мови',
    articlesDescription: 'Практичні статті для тих, хто вчить румунську: з чого почати, граматика, об яку спотикаються всі, і фрази, які потрібні першими.',
    articlesLead: 'Практичні статті для тих, хто вчить румунську: з чого почати, граматика, об яку спотикаються всі, і фрази, які потрібні першими.',
    minRead: 'хв читання', published: 'Опубліковано', allArticles: 'Усі статті',
    ctaTitle: 'Відпрацюйте це у Vorbi',
    ctaText: 'Уроки, діалоги, у яких говорите ви, та інтервальне повторення. Почати можна безкоштовно, без акаунта й реклами.',
    notFound: 'Сторінку не знайдено', notFoundText: 'Такої сторінки немає. Спробуйте головну або статті.',
    date: d => new Date(d).toLocaleDateString('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' }),
  },
};

export const esc = s => String(s)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const css = readFileSync(path.join(out, 'assets/css/style.css'));
const cssVersion = createHash('sha1').update(css).digest('hex').slice(0, 8);

// Output path → public URL ("ru/index.html" → ".../ru/").
const urlOf = p => SITE + p.replace(/(^|\/)index\.html$/, '$1');
const rootOf = p => '../'.repeat(p.split('/').length - 1);

const APPLE_LOGO = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>';

const PLAY_LOGO = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"/></svg>';

// Runs in <head> of the root page only, before anything paints.
const LANG_REDIRECT = `<script>(function(){var s;try{s=localStorage.getItem('vorbi-lang')}catch(e){}
if(s){if(s==='ru'||s==='uk')location.replace(s+'/');return}
var l=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];
for(var i=0;i<l.length;i++){var c=String(l[i]).toLowerCase().slice(0,2);
if(c==='en')return;if(c==='ru'||c==='uk'){location.replace(c+'/');return}}})();</script>`;

const REMEMBER_LANG = `<script>document.querySelectorAll('[data-lang]').forEach(function(a){a.addEventListener('click',function(){try{localStorage.setItem('vorbi-lang',a.dataset.lang)}catch(e){}})});</script>`;

function ctxFor(lang, file, { absolute = false } = {}) {
  const root = absolute ? SITE : rootOf(file);
  const home = root + PREFIX[lang];
  const ui = UI[lang];
  return {
    lang, ui, root, home,
    voice: RELEASE_1_1_21,
    articles: home + 'articles/',
    support: home + 'support.html',
    privacy: root + 'privacy.html',
    terms: root + 'terms.html',
    article: slug => home + `articles/${slug}/`,
    // Both store buttons, side by side.
    store: (extra = '') => {
      const cls = `btn-store${extra ? ' ' + extra : ''}`;
      return `<div class="stores"><a class="${cls}" href="${APP_STORE}">${APPLE_LOGO}<span><small>${ui.storeSmall}</small><strong>App Store</strong></span></a>` +
        `<a class="${cls}" href="${GOOGLE_PLAY}">${PLAY_LOGO}<span><small>${ui.playSmall}</small><strong>Google Play</strong></span></a></div>`;
    },
    shot: (n, alt, cls = '') => `<img class="shot${cls ? ' ' + cls : ''}" src="${root}assets/img/shots/${lang}/${n}.webp" width="540" height="960" alt="${esc(alt)}" loading="lazy" decoding="async">`,
  };
}

function layout(c, { file, title, description, body, alternates = {}, jsonld = [], ogType = 'website', redirect = false, noindex = false }) {
  const url = urlOf(file);
  const { lang, ui, root, home } = c;
  const alts = Object.entries(alternates);
  const hreflang = alts.length > 1
    ? alts.map(([l, f]) => `<link rel="alternate" hreflang="${l}" href="${urlOf(f)}">`).join('\n') +
      (alternates.en ? `\n<link rel="alternate" hreflang="x-default" href="${urlOf(alternates.en)}">` : '')
    : '';
  const switcher = LANGS.map(l => {
    const target = alternates[l] ? root + alternates[l].replace(/index\.html$/, '') : root + PREFIX[l];
    const current = l === lang ? ' aria-current="page"' : '';
    return `<a href="${target || './'}" hreflang="${l}" lang="${l}" data-lang="${l}" title="${UI[l].name}"${current}>${UI[l].short}</a>`;
  }).join('');
  const ld = jsonld.map(o => `<script type="application/ld+json">${JSON.stringify(o).replaceAll('</', '<\\/')}</script>`).join('\n');
  const ogAlt = LANGS.filter(l => l !== lang && alternates[l]).map(l => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}">`).join('\n');

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
${hreflang}
<meta name="apple-itunes-app" content="app-id=${APP_ID}">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0f1413" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Vorbi">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}assets/img/og-${lang}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${OG_LOCALE[lang]}">
${ogAlt}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}favicon.ico" sizes="any">
<link rel="icon" type="image/png" href="${root}favicon.png">
<link rel="apple-touch-icon" href="${root}assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${root}assets/css/style.css?v=${cssVersion}">
${redirect ? LANG_REDIRECT : ''}
${ld}
</head>
<body>

<header class="nav">
  <div class="container nav__inner">
    <a href="${home}" class="nav__logo"><img src="${root}assets/img/icon-128.png" width="32" height="32" alt=""><span>Vorbi</span></a>
    <nav class="nav__links" aria-label="${ui.navLabel}">
      <a href="${home}#features">${ui.features}</a>
      <a href="${c.articles}">${ui.articles}</a>
      <a href="${c.support}">${ui.support}</a>
    </nav>
    <div class="lang-switch" role="group" aria-label="${ui.langLabel}">${switcher}</div>
  </div>
</header>

<main>
${body.trim()}
</main>

<footer class="footer">
  <div class="container footer__inner">
    <a href="${home}" class="footer__brand"><img src="${root}assets/img/icon-128.png" width="28" height="28" alt=""><span>Vorbi</span></a>
    <nav class="footer__links">
      <a href="${c.articles}">${ui.articles}</a>
      <a href="${c.support}">${ui.support}</a>
      <a href="${c.privacy}">${ui.privacy}</a>
      <a href="${c.terms}">${ui.terms}</a>
    </nav>
    <p class="footer__langs">${LANGS.map(l => `<a href="${root}${PREFIX[l]}" hreflang="${l}" lang="${l}" data-lang="${l}">${UI[l].name}</a>`).join(' · ')}</p>
    <p class="footer__copy"><a href="mailto:alex.d.code@icloud.com">alex.d.code@icloud.com</a> · &copy; 2026 Vorbi. ${ui.rights}</p>
    <p class="footer__copy">${ui.madeBy} <a href="${MAKER_SITE[lang]}">alex.d.code</a></p>
  </div>
</footer>
${REMEMBER_LANG}
</body>
</html>
`;
}

const pages = []; // { file, lang, html }
const sitemap = []; // { file, alternates, lastmod }

function emit(file, html) {
  const dest = path.join(out, file);
  mkdirSync(path.dirname(dest), { recursive: true });
  writeFileSync(dest, html);
  pages.push(file);
}

const load = async p => (await import(pathToFileURL(path.join(here, p)).href)).default;

function warnLengths(file, title, description) {
  if (title.length > 65) console.warn(`  ! ${file}: title ${title.length} chars`);
  if (description.length > 165) console.warn(`  ! ${file}: description ${description.length} chars`);
}

// ── Articles ────────────────────────────────────────────────────────────────
// _src/content/articles/<key>.<lang>.mjs — one file per article per language,
// default-exporting { slug, title, description, published, updated?, body(c) }.

const articleFiles = readdirSync(path.join(here, 'content/articles')).filter(f => /^[\w-]+\.(en|ru|uk)\.mjs$/.test(f));
const articles = {}; // key → lang → meta
for (const f of articleFiles) {
  const [key, lang] = f.split('.');
  (articles[key] ??= {})[lang] = { ...(await load(`content/articles/${f}`)), key, lang };
}
// Newest first; articles published the same day keep their `order`.
const articleKeys = Object.keys(articles).sort((a, b) =>
  (articles[b].en?.published ?? '').localeCompare(articles[a].en?.published ?? '') ||
  (articles[a].en?.order ?? 99) - (articles[b].en?.order ?? 99));
const articleFile = a => `${PREFIX[a.lang]}articles/${a.slug}/index.html`;

const words = html => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

const articleCards = c => `<div class="article-cards">
${articleKeys.filter(k => articles[k][c.lang]).map(k => {
  const a = articles[k][c.lang];
  return `  <a class="article-card" href="${c.article(a.slug)}">
    <h3>${a.title}</h3>
    <p>${a.description}</p>
    <span class="article-card__more">${a.minutes} ${c.ui.minRead} →</span>
  </a>`;
}).join('\n')}
</div>`;

for (const key of articleKeys) {
  const alternates = Object.fromEntries(LANGS.filter(l => articles[key][l]).map(l => [l, articleFile(articles[key][l])]));
  for (const lang of LANGS) {
    const a = articles[key][lang];
    if (!a) continue;
    const file = articleFile(a);
    const c = ctxFor(lang, file);
    // An ending such as "-ea" in a table cell must not break after its hyphen.
    const inner = a.body(c).replace(/<td>(.*?)<\/td>/g, (_, cell) =>
      `<td>${cell.replace(/(^|[\s(])(-[a-zăâîșț]+)/g, '$1<span class="nw">$2</span>')}</td>`);
    a.minutes = Math.max(1, Math.round(words(inner) / 200));
    a.html = inner;
    a.file = file;
    a.alternates = alternates;
  }
}

for (const key of articleKeys) {
  for (const lang of LANGS) {
    const a = articles[key][lang];
    if (!a) continue;
    const c = ctxFor(lang, a.file);
    const others = articleKeys.filter(k => k !== key && articles[k][lang]).map(k => articles[k][lang]);
    const body = `
<article class="article">
  <div class="container container--text">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${c.home}">Vorbi</a> › <a href="${c.articles}">${c.ui.articles}</a></nav>
    <h1>${a.title}</h1>
    <p class="article__meta">${c.ui.published} <time datetime="${a.published}">${c.ui.date(a.published)}</time> · ${a.minutes} ${c.ui.minRead}</p>
    <div class="prose">
${a.html.trim()}
    </div>
    <aside class="app-cta">
      <img src="${c.root}assets/img/icon-128.png" width="64" height="64" alt="">
      <div>
        <h2>${c.ui.ctaTitle}</h2>
        <p>${c.ui.ctaText}</p>
        ${c.store()}
      </div>
    </aside>
    ${others.length ? `<section class="more-articles">
      <h2>${c.ui.allArticles}</h2>
      <ul>${others.map(o => `<li><a href="${c.article(o.slug)}">${o.title}</a></li>`).join('')}</ul>
    </section>` : ''}
  </div>
</article>`;
    const jsonld = [
      {
        '@context': 'https://schema.org', '@type': 'Article',
        headline: a.title, description: a.description, inLanguage: lang,
        datePublished: a.published, dateModified: a.updated ?? a.published,
        image: `${SITE}assets/img/og-${lang}.png`,
        mainEntityOfPage: urlOf(a.file),
        author: { '@type': 'Organization', name: 'Vorbi', url: SITE },
        publisher: { '@type': 'Organization', name: 'Vorbi', logo: { '@type': 'ImageObject', url: `${SITE}assets/img/icon-128.png` } },
      },
      {
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Vorbi', item: urlOf(`${PREFIX[lang]}index.html`) },
          { '@type': 'ListItem', position: 2, name: c.ui.articles, item: urlOf(`${PREFIX[lang]}articles/index.html`) },
          { '@type': 'ListItem', position: 3, name: a.title, item: urlOf(a.file) },
        ],
      },
    ];
    const title = a.seoTitle ?? a.title;
    warnLengths(a.file, title, a.description);
    emit(a.file, layout(c, { file: a.file, title, description: a.description, body, alternates: a.alternates, jsonld, ogType: 'article' }));
    sitemap.push({ file: a.file, alternates: a.alternates, lastmod: a.updated ?? a.published });
  }
}

// Articles index, one per language.
{
  const alternates = Object.fromEntries(LANGS.map(l => [l, `${PREFIX[l]}articles/index.html`]));
  for (const lang of LANGS) {
    const file = alternates[lang];
    const c = ctxFor(lang, file);
    const body = `
<section class="page-header">
  <div class="container">
    <h1>${c.ui.articlesTitle}</h1>
    <p>${c.ui.articlesLead}</p>
  </div>
</section>
<section class="section">
  <div class="container">
${articleCards(c)}
  </div>
</section>`;
    const title = `${c.ui.articlesTitle} — Vorbi`;
    warnLengths(file, title, c.ui.articlesDescription);
    emit(file, layout(c, { file, title, description: c.ui.articlesDescription, body, alternates }));
    sitemap.push({ file, alternates, lastmod: articleKeys.map(k => articles[k][lang]?.updated ?? articles[k][lang]?.published).filter(Boolean).sort().at(-1) });
  }
}

// ── Home and support, translated ───────────────────────────────────────────
// _src/content/<page>.<lang>.mjs default-exports c => ({ title, description, body, faq?, lastmod })

for (const [page, fileOf] of [['home', l => `${PREFIX[l]}index.html`], ['support', l => `${PREFIX[l]}support.html`]]) {
  const alternates = Object.fromEntries(LANGS.map(l => [l, fileOf(l)]));
  for (const lang of LANGS) {
    const file = fileOf(lang);
    const c = { ...ctxFor(lang, file), articleCards: () => articleCards(ctxFor(lang, file)) };
    const p = (await load(`content/${page}.${lang}.mjs`))(c);
    const jsonld = [];
    if (page === 'home') {
      jsonld.push({
        '@context': 'https://schema.org', '@type': 'MobileApplication',
        name: 'Vorbi', alternateName: p.appName, url: urlOf(file),
        description: p.description, inLanguage: ['en', 'ru', 'uk'],
        operatingSystem: 'iOS, iPadOS, Android', applicationCategory: 'EducationalApplication',
        downloadUrl: [APP_STORE, GOOGLE_PLAY], installUrl: [APP_STORE, GOOGLE_PLAY],
        image: `${SITE}assets/img/apple-touch-icon.png`, screenshot: `${SITE}assets/img/og-${lang}.png`,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      });
    }
    if (p.faq?.length) {
      jsonld.push({
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })),
      });
    }
    warnLengths(file, p.title, p.description);
    emit(file, layout(c, { file, title: p.title, description: p.description, body: p.body, alternates, jsonld, redirect: file === 'index.html' }));
    sitemap.push({ file, alternates, lastmod: p.lastmod });
  }
}

// ── English-only legal pages ───────────────────────────────────────────────
for (const page of ['privacy', 'terms']) {
  const file = `${page}.html`;
  const c = ctxFor('en', file);
  const p = (await load(`content/${page}.en.mjs`))(c);
  emit(file, layout(c, { file, title: p.title, description: p.description, body: p.body, alternates: { en: file } }));
  sitemap.push({ file, alternates: {}, lastmod: p.lastmod });
}

// ── 404 (served at any depth, so every link is absolute) ───────────────────
{
  const c = ctxFor('en', '404.html', { absolute: true });
  const body = `
<section class="page-header page-header--tall">
  <div class="container">
    <h1>${LANGS.map(l => `<span lang="${l}">${UI[l].notFound}</span>`).join('<br>')}</h1>
    <p>${UI.en.notFoundText}</p>
    <p class="page-header__links">${LANGS.map(l => `<a href="${SITE}${PREFIX[l]}" lang="${l}">${UI[l].name}</a>`).join(' · ')}</p>
  </div>
</section>`;
  emit('404.html', layout(c, { file: '404.html', title: 'Page not found — Vorbi', description: UI.en.notFoundText, body, noindex: true }));
}

// ── sitemap.xml ────────────────────────────────────────────────────────────
{
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemap.map(s => `  <url>
    <loc>${urlOf(s.file)}</loc>${s.lastmod ? `\n    <lastmod>${s.lastmod}</lastmod>` : ''}
${Object.keys(s.alternates).length > 1 ? Object.entries(s.alternates).map(([l, f]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${urlOf(f)}"/>`).join('\n') + (s.alternates.en ? `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${urlOf(s.alternates.en)}"/>` : '') + '\n' : ''}  </url>`).join('\n')}
</urlset>
`;
  writeFileSync(path.join(out, 'sitemap.xml'), xml.replace(/\n\n/g, '\n'));
}

console.log(`${pages.length} pages + sitemap.xml (${sitemap.length} URLs)${RELEASE_1_1_21 ? '' : ' — 1.1.21 features hidden'}`);
