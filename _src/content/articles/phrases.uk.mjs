import P from './phrases-data.mjs';

// The pronunciation column is the app's own: the Ukrainian interface shows it in
// Ukrainian letters (prUk), the Russian one in Russian letters (pr).
const table = rows => `<div class="table-wrap"><table>
  <thead><tr><th>Румунською</th><th>Вимова</th><th>Переклад</th></tr></thead>
  <tbody>
${rows.map(r => `    <tr><td lang="ro">${r.ro}</td><td class="pr">${r.prUk}</td><td>${r.uk}</td></tr>`).join('\n')}
  </tbody>
</table></div>`;

export default {
  slug: 'rumunski-frazy-na-kozhen-den',
  title: '40 румунських фраз на кожен день — з вимовою',
  seoTitle: '40 румунських фраз на кожен день — з вимовою',
  description: 'Що сказати, якщо не зрозуміли, привітання, кафе, магазин, транспорт, лікар і дім — 40 румунських фраз із перекладом і вимовою кирилицею.',
  published: '2026-12-17',
  order: 3,
  body: c => `
<p>Щоб прожити день румунською, багато не треба — потрібні правильні сорок фраз. Ось вони, за ситуаціями, і починаються з найважливішої групи: що сказати, якщо ви не зрозуміли.</p>
<p class="note">Вимову записано українськими літерами — так само, як у Vorbi. Це опора на перші тижні; румунська латиниця читається передбачувано: <span class="ro">ă</span> — короткий нейтральний звук, <span class="ro">â</span> та <span class="ro">î</span> — глибоке «и», <span class="ro">ș</span> — «ш», <span class="ro">ț</span> — «ц», <span class="ro">ce</span>/<span class="ro">ci</span> — «че/чі», <span class="ro">che</span>/<span class="ro">chi</span> — «ке/кі».</p>

<h2>Якщо ви не зрозуміли</h2>
<p>Ці вивчіть першими. Вони перетворюють «я загубився» на розмову, яка триває.</p>
${table(P.understand)}
<p><span class="ro">Poți să repeți?</span> — так кажуть на «ти». Незнайомій людині — ввічлива форма з дієсловом у множині: <span class="ro">Puteți să repetați?</span> Те саме з будь-яким проханням: <span class="ro">puteți</span> («можете»), а не <span class="ro">poți</span> («можеш»).</p>

<h2>Привітання й знайомство</h2>
${table(P.greet)}
<p><span class="ro">Bună ziua</span> годиться з ранку до раннього вечора — у будь-якому магазині й установі. <span class="ro">Salut</span> — для своїх. У <span class="ro">Mă cheamă Ana</span> підставте своє ім’я.</p>

<h2>У кафе</h2>
${table(P.cafe)}
<p><span class="ro">Aș vrea…</span> («я б хотів…») — два найкорисніші слова в кафе й магазині: <span class="ro">Aș vrea o cafea</span>, <span class="ro">Aș vrea un ceai</span>. А <span class="ro">vă rog</span> — ввічливе «будь ласка», яким закінчується майже будь-яке прохання.</p>

<h2>У магазині й на ринку</h2>
${table(P.shop)}
<p>Після <span class="ro">Aveți…?</span> ставте те, що шукаєте: <span class="ro">Aveți lapte?</span> (У вас є молоко?)</p>

<h2>У транспорті й таксі</h2>
${table(P.transport)}

<h2>У лікаря й в аптеці</h2>
${table(P.health)}
<p>Після <span class="ro">Mă doare…</span> іде частина тіла з артиклем у кінці: <span class="ro">Mă doare capul</span> (болить голова), <span class="ro">Mă doare gâtul</span> (болить горло). Чому артикль саме там — у <a href="${c.article('artykl-u-rumunskiy-movi')}">нашій статті про артикль</a>. Номер екстрених служб і в Румунії, і в Молдові — <strong>112</strong>.</p>

<h2>Удома</h2>
${table(P.home)}

<h2>Як їх запам’ятати</h2>
<p>Один раз прочитаний список не допоможе біля аптечної стійки. Вимовляйте кожну фразу вголос, закривайте румунську колонку й відновлюйте її за перекладом, а до списку повертайтеся через день і потім через кілька днів. Докладніше — у статті <a href="${c.article('yak-vyvchyty-rumunsku-movu')}">як вивчити румунську з нуля</a>.</p>
<p>Усі сорок фраз — із розмовника Vorbi: 271 фраза в 11 ситуаціях, кожну можна послухати, а утримуючи динамік — уповільнити. Фрази, які ви вчите, повертаються за графіком: спершу їх треба впізнати, потім скласти самому. «Знайомство» та «Кафе» — безкоштовно.</p>
`,
};
