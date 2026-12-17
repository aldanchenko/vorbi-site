import P from './phrases-data.mjs';

const table = rows => `<div class="table-wrap"><table>
  <thead><tr><th>По-румынски</th><th>Произношение</th><th>Перевод</th></tr></thead>
  <tbody>
${rows.map(r => `    <tr><td lang="ro">${r.ro}</td><td class="pr">${r.pr}</td><td>${r.ru}</td></tr>`).join('\n')}
  </tbody>
</table></div>`;

export default {
  slug: 'rumynskie-frazy-na-kazhdyy-den',
  title: '40 румынских фраз на каждый день — с произношением',
  seoTitle: '40 румынских фраз на каждый день — с произношением',
  description: 'Что сказать, если не поняли, приветствия, кафе, магазин, транспорт, врач и дом — 40 румынских фраз с переводом и произношением русскими буквами.',
  published: '2026-12-17',
  order: 3,
  body: c => `
<p>Чтобы прожить день по-румынски, много не нужно — нужны правильные сорок фраз. Вот они, по ситуациям, и начинаются с самой важной группы: что сказать, если вы не поняли.</p>
<p class="note">Произношение записано русскими буквами — так же, как в приложении Vorbi. Это опора на первые недели; румынская латиница читается предсказуемо: <span class="ro">ă</span> — короткий «э», <span class="ro">â</span> и <span class="ro">î</span> — «ы», <span class="ro">ș</span> — «ш», <span class="ro">ț</span> — «ц», <span class="ro">ce</span>/<span class="ro">ci</span> — «че/чи», <span class="ro">che</span>/<span class="ro">chi</span> — «ке/ки».</p>

<h2>Если вы не поняли</h2>
<p>Эти выучите первыми. Они превращают «я потерялся» в разговор, который продолжается.</p>
${table(P.understand)}
<p><span class="ro">Poți să repeți?</span> — так говорят на «ты». Незнакомому человеку — вежливая форма с глаголом во множественном числе: <span class="ro">Puteți să repetați?</span> То же с любой просьбой: <span class="ro">puteți</span> («можете»), а не <span class="ro">poți</span> («можешь»).</p>

<h2>Приветствие и знакомство</h2>
${table(P.greet)}
<p><span class="ro">Bună ziua</span> годится с утра до раннего вечера — в любом магазине и учреждении. <span class="ro">Salut</span> — для своих. В <span class="ro">Mă cheamă Ana</span> подставьте своё имя.</p>

<h2>В кафе</h2>
${table(P.cafe)}
<p><span class="ro">Aș vrea…</span> («я бы хотел…») — два самых полезных слова в кафе и магазине: <span class="ro">Aș vrea o cafea</span>, <span class="ro">Aș vrea un ceai</span>. А <span class="ro">vă rog</span> — вежливое «пожалуйста», которым заканчивается почти любая просьба.</p>

<h2>В магазине и на рынке</h2>
${table(P.shop)}
<p>После <span class="ro">Aveți…?</span> ставьте то, что ищете: <span class="ro">Aveți lapte?</span> (У вас есть молоко?)</p>

<h2>В транспорте и такси</h2>
${table(P.transport)}

<h2>У врача и в аптеке</h2>
${table(P.health)}
<p>После <span class="ro">Mă doare…</span> идёт часть тела с артиклем на конце: <span class="ro">Mă doare capul</span> (болит голова), <span class="ro">Mă doare gâtul</span> (болит горло). Почему артикль именно там — в <a href="${c.article('artikl-v-rumynskom-yazyke')}">нашей статье об артикле</a>. Номер экстренных служб и в Румынии, и в Молдове — <strong>112</strong>.</p>

<h2>Дома</h2>
${table(P.home)}

<h2>Как их запомнить</h2>
<p>Один раз прочитанный список не поможет у аптечной стойки. Произносите каждую фразу вслух, закрывайте румынскую колонку и восстанавливайте её по переводу, а к списку возвращайтесь через день и потом через несколько дней. Подробнее — в статье <a href="${c.article('kak-vyuchit-rumynskiy-yazyk')}">как выучить румынский с нуля</a>.</p>
<p>Все сорок фраз — из разговорника Vorbi: 271 фраза в 11 ситуациях, каждую можно послушать, а удерживая динамик — замедлить. Фразы, которые вы учите, возвращаются по графику: сначала их нужно узнать, потом собрать самому. «Знакомство» и «Кафе» — бесплатно.</p>
`,
};
