// Finner teksten i en JavaScript-fil, uten å røre koden rundt. Brukes av bygg.js.
// Hver bit («løp») er teksten mellom to HTML-merker, med {0}, {1} der koden setter inn noe.
const ts = require(process.env.TS || 'typescript');
// Deler en streng eller mal i [type, tekst] der type er 'kode' (HTML-merke) eller 'tekst'
const LES = 'aria-label|alt|placeholder|title|data-tekst';
function lop(s) {
  const ut = []; const re = /<[a-zA-Z\/!](?:"[^"]*"|[^">])*>/g; let i = 0, m;
  const merke = t => { let j = 0, k; const r = new RegExp(`\\b(?:${LES})="([^"]*)"`, 'g'); while ((k = r.exec(t))) { const fra = k.index + k[0].indexOf('"') + 1; ut.push(['kode', t.slice(j, fra)], ['tekst', k[1]]); j = fra + k[1].length; } ut.push(['kode', t.slice(j)]); };
  while ((m = re.exec(s))) { if (m.index > i) ut.push(['tekst', s.slice(i, m.index)]); merke(m[0]); i = m.index + m[0].length; }
  if (i < s.length) ut.push(['tekst', s.slice(i)]);
  return ut;
}
const PL = /\uE000(\d+)\uE001/g;
// Nøkkelen til en bit: uten mellomrom i endene, med plassholderne nummerert på nytt
function nokkel(t) { const n = []; const k = t.replace(PL, (_, x) => { n.push(+x); return `{${n.length - 1}}`; }); const f = k.match(/^\s*/)[0], e = k.trim() ? k.match(/\s*$/)[0] : ''; return { k: k.trim(), f, e, n }; }
const harOrd = k => /[A-Za-zÆØÅæøå]{2}/.test(k.replace(/\{\d+\}/g, ''));
function enheter(src) {
  const sf = ts.createSourceFile('x.js', src, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS), u = [];
  const gaa = n => {
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) u.push({ n, tekst: n.text, spenn: [], q: src[n.getStart()] });
    else if (ts.isTemplateExpression(n)) u.push({ n, tekst: n.head.text + n.templateSpans.map((x, i) => `\uE000${i}\uE001` + x.literal.text).join(''), spenn: n.templateSpans.map(x => x.expression), q: '`' });
    else if (n.kind === ts.SyntaxKind.RegularExpressionLiteral) u.push({ n, regex: n.text });
    ts.forEachChild(n, gaa);
  };
  gaa(sf); return { u, sf };
}
module.exports = { ts, lop, nokkel, harOrd, enheter, PL };
