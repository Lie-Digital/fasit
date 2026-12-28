// Det som er likt for alle språk utenom engelsk. Hvert språk gir bare ord og tallformat, se sprak/sv/oppsett.js.
// I tekst.json betyr ‹lag|spiller› at spillet velger ordet etter hvordan dere spiller.
const re = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), ord = (l, s) => l.map(x => re(x)).join(s);
const enTall = a => a.length === 3
  ? n => `(n => n === 1 ? '${a[0]}' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? '${a[1]}' : '${a[2]}')(${n})`
  : n => `${n} === 1 ? '${a[0]}' : '${a[1]}'`;
module.exports = s => {
  const L = `'${s.lokale}'`, art = `/^(${ord(s.artikler, '|')})$/`;
  const flertall = Object.entries({ "'forsøk' : 'forsøk'": s.antall.forsok, "'spørsmål' : 'spørsmål'": s.antall.sporsmal, "'runde' : 'runder'": s.antall.runde, "'tema' : 'temaer'": s.antall.tema, "'bilde' : 'bilder'": s.antall.bilde, "'gang' : 'ganger'": s.antall.gang })
    .map(([no, former]) => ['app.js', new RegExp(`((?:[\\wæøåÆØÅ]|\\.(?=\\w)|\\(r\\.hn\\))+) === 1 \\? ${no}`, 'g'), (m, n) => enTall(former)(n)]);
  // Bokstaver fra alle språk teller, og aksenter kan sløyfes når noen skriver et svar
  const slett = `.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/ı/g, 'i').replace(/ß/g, 'ss').replace(/ł/g, 'l').replace(/ς/g, 'σ')`;
  const komma = s.tusen === '.' ? ".replace(/\\.(?=\\d{3}(?:\\D|$))/g, '').replace(',', '.')" : null;
  return {
    oversettes: ['app.js', 'show.js', 'bildemotor.js', 'bank.js', 'slik.js', 'poeng.js', 'sakene.js', 'brett.js'],
    bytt: [
      ['app.js', "const NOKKEL = 'fasit.v1';", `const NOKKEL = 'fasit.v1.${s.kode}';`],
      ['app.js', "'nb-NO'", L, 10],
      ['app.js', 'data/users/${id}/profil`', `data/users/\${id}/profil-${s.kode}\``],
      ['app.js', 'data/users/${id}/minne`', `data/users/\${id}/minne-${s.kode}\``],
      ['app.js', 'liedigital.com/fasit/personvern', 'liedigital.com/fasit/privacy'],
      // «Hvor mange av dere» følges av en tilståelse i jeg-form
      ['app.js', "H(E(r.q) + '?')", 'H(E(r.q))'],
      ['app.js', "t: r.q + (r.steg ? '' : '?')", 't: r.q'],
      ['app.js', ".replace('____', '. . .')", ".replace(/____\\.?/, '…')"],
      ['app.js', '`«${h.t}»`', `\`${s.sitat[0]}\${h.t}${s.sitat[1]}\``],
      ['app.js', '<div class="dus sm">Fasit</div>', `<div class="dus sm">${s.fasit}</div>`, 2],
      ['app.js', '/^(Den|Dere|De|Svaret|Bli) /', '/./'],
      ['app.js', ".replace('Dommeren velger det beste', 'Pek på det beste').replace('Dommeren kårer det beste fangebildet', 'Pek på det beste ansiktet').replaceAll('Dommeren', 'En av dere').replaceAll('dommeren', 'dere')", ''],
      ['app.js', /const SIDEORD = .*\n/g, ''],
      ['app.js', /const sideord = .*\n/g, "const sideord = t => typeof t === 'string' ? t.replace(/‹([^|›]*)\\|([^›]*)›/g, (x, l, sp) => !S?.sider || lag() ? l : sp) : t;\n"],
      ['app.js', '/side/i.test(', '/‹/.test(', 2],
      ['app.js', "['', 'ett', 'to', 'tre', 'fire', 'fem', 'seks', 'sju', 'åtte', 'ni', 'ti']", '[]'],
      ...flertall,
      ['app.js', '/^(Hvilket av|Hva (er|ligger) (høyest|lengst|størst|tyngst|raskest)|Hvilket land (er størst|har flest))/', `/^(${ord(s.hvilketAv, '|')})|:.*,.*,/`],
      ['app.js', '/^(Hvilket av|Hva er høyest)/', `/^(${ord(s.hvilketAv, '|')})|:.*,.*,/`, 2],
      ['app.js', '/delstat|Hvilken valuta/', `/${ord(s.valuta, '|')}/`],
      ['app.js', ".replace(/[^a-z0-9æøåäöüéè ]/g, ' ').replace(/\\b(en|ei|et|den|det|de|the|å|i|på|av|at|er|som)\\b/g, ' ')", `${slett}.replace(/[^\\p{L}\\p{N} ]/gu, ' ').split(' ').filter(o => !${art}.test(o)).join(' ')`],
      ['app.js', ".normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/[^a-z0-9æøå ]/g, '').replace(/\\b(en|ei|et|the|a|den|det|de)\\b/g, '')", `${slett}.replace(/[^\\p{L}\\p{N} ]/gu, '').split(' ').filter(o => !${art}.test(o)).join(' ')`],
      ['app.js', '/^(på|dagen|hundre|ettersøkt|modell)/', '/^$/', 2],
      ['app.js', ".replace('Hva har', 'Hvem har')", ''],
      ...(komma ? [['app.js', ".replace(',', '.')", komma, 5]] : []),
      ['app.js', '{ Nord: F.slice(0, 2), Sør: F.slice(2) }', `{ '${s.nord}': F.slice(0, 2), '${s.sor}': F.slice(2) }`],
      ['bank.js', "'nb-NO'", L, 2],
      ['bank.js', "'nb')", `'${s.kode}')`, 2],
      ['bank.js', '/^Hvilket år/', `/^${re(s.aar)}/`, 2],
      ['bank.js', ".replace(/^Hva har/, 'Hvilket land har')", ''],
      ['bank.js', ".replace('1 timer', '1 time')", ''],
      ...(s.gange === '×' ? [['bank.js', '${x} · ${y}`', '${x} × ${y}`', 3], ['bank.js', '${y} · ${z}`', '${y} × ${z}`'], ['bank.js', "'n · (n + 1) : 2'", "'n × (n + 1) ÷ 2'"], ['bank.js', '${x * y} : ${y}`', '${x * y} ÷ ${y}`']] : []),
      ...(s.tusen === '.' ? [['bank.js', "x > 9999 ? ' ' : ''", "x > 9999 ? '.' : ''"]] : []),
      ...(s.bytt || []),
    ],
    nokler: /^(er (høyest|raskest|tyngst|størst|lengst)|har flest innbyggere|ligger lengst fra Oslo|varer lengst)$/,
    friBruk: s.friBruk,
    ikkeTekst: s.ikkeTekst || /^$/,
    bildenavn: Object.fromEntries(s.bilder.split('|').map(x => x.split('='))),
    side: [
      ['<html lang="nb">', `<html lang="${s.lokale}">`],
      ['Fasit er et norsk selskapsspill for mobil som blander quiz, huskestue og sosiale runder. Én er dommer og leser høyt, resten spiller i lag eller hver for seg. Utseendet er en rettssal med dyprød fløyel, lyst papir og en klubbe i messing. Også kjent som quizapp, quizkveld, festspill og Quizmaster.', s.om],
      ...(s.side || []),
    ],
  };
};
