import P from './phrases-data.mjs';

// No pronunciation column: the English interface of the app does not show the
// Cyrillic transcription either.
const table = rows => `<div class="table-wrap"><table>
  <thead><tr><th>Romanian</th><th>English</th></tr></thead>
  <tbody>
${rows.map(r => `    <tr><td lang="ro">${r.ro}</td><td>${r.en}</td></tr>`).join('\n')}
  </tbody>
</table></div>`;

export default {
  slug: 'romanian-phrases-for-everyday-life',
  title: '40 Romanian phrases for everyday life',
  seoTitle: '40 essential Romanian phrases for everyday life',
  description: 'The Romanian you need first: what to say when you don’t understand, greetings, the café, the shop, transport, the doctor and home — 40 phrases with translations.',
  published: '2026-12-17',
  order: 3,
  body: c => `
<p>You don’t need much Romanian to get through a day — you need the right forty phrases. Here they are, grouped by situation, starting with the most important group of all: what to say when you don’t understand.</p>
<p class="note">Romanian is read as it is written. The letters to know: <span class="ro">ă</span> is a short “uh”, <span class="ro">â</span> and <span class="ro">î</span> a sound between “ee” and “oo”, <span class="ro">ș</span> is “sh”, <span class="ro">ț</span> is “ts”; <span class="ro">ce</span> and <span class="ro">ci</span> sound like “che” and “chee”, <span class="ro">che</span> and <span class="ro">chi</span> like “ke” and “kee”.</p>

<h2>When you don’t understand</h2>
<p>Learn these first. They turn “I’m lost” into a conversation that keeps going.</p>
${table(P.understand)}
<p><span class="ro">Poți să repeți?</span> is what you say to a friend. To a stranger, use the polite form with the plural verb: <span class="ro">Puteți să repetați?</span> The same goes for any request — <span class="ro">puteți</span> (can you, polite) rather than <span class="ro">poți</span>.</p>

<h2>Greetings and introductions</h2>
${table(P.greet)}
<p><span class="ro">Bună ziua</span> works from morning to early evening, in any shop or office. <span class="ro">Salut</span> is for friends. In <span class="ro">Mă cheamă Ana</span>, put your own name in place of Ana.</p>

<h2>At a café</h2>
${table(P.cafe)}
<p><span class="ro">Aș vrea…</span> (I would like…) are the two most useful words in any café or shop: <span class="ro">Aș vrea o cafea</span>, <span class="ro">Aș vrea un ceai</span>. And <span class="ro">vă rog</span> is the polite “please” that ends almost every request.</p>

<h2>In a shop or at the market</h2>
${table(P.shop)}
<p><span class="ro">Aveți…?</span> takes whatever you are looking for: <span class="ro">Aveți lapte?</span> (Do you have milk?)</p>

<h2>Getting around</h2>
${table(P.transport)}

<h2>At the doctor’s or the pharmacy</h2>
${table(P.health)}
<p><span class="ro">Mă doare…</span> takes the body part with its article on the end: <span class="ro">Mă doare capul</span> (my head hurts), <span class="ro">Mă doare gâtul</span> (my throat hurts). Why the article goes there is explained in <a href="${c.article('romanian-definite-article')}">our article on the definite article</a>. The emergency number is <strong>112</strong> in both Romania and Moldova.</p>

<h2>At home</h2>
${table(P.home)}

<h2>Making them stick</h2>
<p>Reading a list once won’t get these phrases out of your mouth at the pharmacy counter. Say each one out loud, cover the Romanian column and try to produce it from the English, and come back to the list a day later, then a few days after that. More on that in <a href="${c.article('how-to-learn-romanian')}">how to learn Romanian from scratch</a>.</p>
<p>All forty come from Vorbi’s phrasebook — 271 phrases in 11 situations, each of which you can listen to, and slow down by holding the speaker. Phrases you are learning come back on a schedule, first as something to recognise and then as something to build yourself. Meeting people and cafés are free.</p>
`,
};
