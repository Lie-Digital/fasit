// Lager en utgave av spillet på et annet språk, uten å endre de norske filene.
// Bruk: node sprak/bygg.js en      (trenger pakken typescript, eller TS=<sti til typescript>)
//   sprak/en/tekst.json    norsk tekst -> engelsk tekst. {0} er det koden setter inn. {0:point:points} velger entall eller flertall
//   sprak/en/oppsett.js    små endringer i koden, for eksempel tallformat og ord som slås opp med regulære uttrykk
//   sprak/en/innhold/*.js  spørsmål og kort, skrevet for språket
// Resultatet er en.html og mappa en/. Ikke rediger dem.
const fs = require('fs'), path = require('path'), { lop, nokkel, harOrd, enheter, PL } = require('./deler.js');
const S = process.argv[2] || 'en', rot = path.join(__dirname, '..'), her = path.join(__dirname, S), ut = path.join(rot, S);
const ordbok = JSON.parse(fs.readFileSync(path.join(her, 'tekst.json'), 'utf8')), oppsett = require(path.join(her, 'oppsett.js'));
const brukt = new Set(), mangler = new Map(), feil = [];
const slaaOpp = raa => { if (Object.hasOwn(ordbok, raa) && raa !== raa.trim()) { brukt.add(raa); return { v: ordbok[raa], f: '', e: '' }; } const { k, f, e } = nokkel(raa); if (Object.hasOwn(ordbok, k)) { brukt.add(k); return { v: ordbok[k], f, e }; } return null; };
// Norsk tekst som ikke har fått oversettelse. Id-er og farger slipper unna
const serNorskUt = k => harOrd(k) && (/[æøåÆØÅ]/.test(k) || /\{\d+\} [a-zæøå]{4,}/.test(k) || (/[a-z]{2,} [a-zæøå]{2,}/i.test(k) && /\b(og|er|ikke|har|som|til|med|på|for|av|du|dere|det|den|alle|hvem|hva|hvilk\w+|en|et|svar\w*|velg\w*)\b/i.test(k)));
const escTekst = (s, q) => { s = s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n'); return q === '`' ? s.replace(/`/g, '\\`').replace(/\$\{/g, '\\${') : q === '"' ? s.replace(/"/g, '\\"') : s.replace(/'/g, "\\'"); };
// Språk med tre former, som polsk: 1 punkt, 2 punkty, 5 punktów
const flertall = (n, [a, b, c]) => `(n => n === 1 ? '${escTekst(a, "'")}' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? '${escTekst(b, "'")}' : '${escTekst(c ?? b, "'")}')(${n})`;
function oversett(src, fil) {
  for (const [f, fra, til, n = 1] of oppsett.bytt) { if (f !== fil) continue; const re = fra instanceof RegExp, ant = re ? (src.match(fra) || []).length : src.split(fra).length - 1; if (ant !== n) { feil.push(`${fil}: fant «${String(fra).slice(0, 70)}» ${ant} ganger, ventet ${n}`); continue; } src = re ? src.replace(fra, til) : src.split(fra).join(til); }
  const { sf, u } = enheter(src), alle = new Map(u.filter(x => !x.regex).map(x => [x.n, x])), { ts } = require('./deler.js');
  // Skriver ut koden på nytt, node for node, så maler inne i maler også blir med
  const kode = (fra, til, n) => { let s = '', i = fra; const barn = []; ts.forEachChild(n, function g(b) { if (alle.has(b)) barn.push(b); else ts.forEachChild(b, g); }); for (const b of barn) { s += src.slice(i, b.getStart(sf)) + streng(b); i = b.end; } return s + src.slice(i, til); };
  const uttrykk = e => alle.has(e) ? streng(e) : kode(e.getStart(sf), e.end, e);
  function streng(n) {
    const x = alle.get(n), far = n.parent;
    if (ts.isPropertyAssignment(far) && far.name === n && !oppsett.nokler?.test(x.tekst)) return src.slice(n.getStart(sf), n.end);
    let endret = false;
    const deler = lop(x.tekst).map(([t, s]) => {
      if (t !== 'tekst') return s; const o = slaaOpp(s);
      if (!o) { const { k } = nokkel(s); if (serNorskUt(k) && !oppsett.ikkeTekst.test(k)) mangler.set(k, fil); return s; }
      endret = true; const nr = [...s.matchAll(PL)].map(m => +m[1]);
      return o.f + o.v.replace(/\{(\d+)(?::([^:}]*):([^:}]*)(?::([^}]*))?)?\}/g, (m, i, en, fl, mange) => { if (nr[i] === undefined) { feil.push(`${fil}: {${i}} finnes ikke i «${s}»`); return m; } return en === undefined ? `\uE000${nr[i]}\uE001` : `\uE002${nr[i]}|${en}|${fl}${mange === undefined ? '' : '|' + mange}\uE003`; }) + o.e;
    });
    if (!endret && !x.spenn.length) return src.slice(n.getStart(sf), n.end);
    if (!endret) return kode(n.getStart(sf), n.end, n);
    const t = deler.join(''); if (!x.spenn.length) return x.q + escTekst(t, x.q) + x.q;
    return '`' + t.split(/(\uE000\d+\uE001|\uE002[^\uE003]*\uE003)/).map(b => b[0] === '\uE000' ? '${' + uttrykk(x.spenn[+b.slice(1, -1)]) + '}' : b[0] === '\uE002' ? (([i, e, f, g]) => g !== undefined ? `\${${flertall(`parseInt(String(${uttrykk(x.spenn[+i])}).replace(/\\D/g, ''))`, [e, f, g])}}` : `\${/^[-−]?1$/.test(String(${uttrykk(x.spenn[+i])}).trim()) ? '${escTekst(e, "'")}' : '${escTekst(f, "'")}'}`)(b.slice(1, -1).split('|')) : escTekst(b, '`')).join('') + '`';
  }
  return kode(0, src.length, sf);
}
fs.rmSync(ut, { recursive: true, force: true }); fs.mkdirSync(ut, { recursive: true });
// Språk med andre bokstaver har egne skrifter i sprak/<kode>/skrift
if (fs.existsSync(path.join(her, 'skrift'))) fs.cpSync(path.join(her, 'skrift'), ut, { recursive: true });
const merk = `// Laget av sprak/bygg.js. Ikke rediger her.\n`;
for (const f of oppsett.oversettes) fs.writeFileSync(path.join(ut, f), merk + oversett(fs.readFileSync(path.join(rot, f), 'utf8'), f));
// Navnene på bildene byttes for seg, fordi gruppa ved siden av er en id
fs.writeFileSync(path.join(ut, 'bilder.js'), merk + fs.readFileSync(path.join(rot, 'bilder.js'), 'utf8').replace(/\["([^"]+)", ?"/g, (m, n) => { const e = oppsett.bildenavn[n]; if (!e) { mangler.set(n, 'bilder.js'); return m; } return m.replace(JSON.stringify(n), JSON.stringify(e)); }).replaceAll('Fri bruk', oppsett.friBruk));
if (fs.existsSync(path.join(her, 'innhold.txt'))) { const i = require('./felles/innhold.js')(S, ordbok, oppsett); feil.push(...i.feil); fs.writeFileSync(path.join(ut, 'innhold.js'), merk + i.js); console.log('Spørsmål:', JSON.stringify(i.tall)); }
else fs.writeFileSync(path.join(ut, 'innhold.js'), merk + fs.readdirSync(path.join(her, 'innhold')).filter(f => f.endsWith('.js')).sort().map(f => fs.readFileSync(path.join(her, 'innhold', f), 'utf8')).join('\n'));
// Siden selv: samme stiler og bilder, men filene fra denne mappa
let h = fs.readFileSync(path.join(rot, 'index.html'), 'utf8');
for (const [fra, til] of oppsett.side) { if (!h.includes(fra)) feil.push('index.html mangler ' + fra); h = h.replace(fra, til); }
let forste = true; h = h.replace(/<script src="([^"]+)"><\/script>\n/g, (m, f) => forste && f === 'innhold.js' ? (forste = false, `<script src="${S}/innhold.js"></script>\n`) : fs.existsSync(path.join(ut, f)) && f !== 'innhold.js' ? `<script src="${S}/${f}"></script>\n` : '');
fs.writeFileSync(path.join(rot, S + '.html'), h);
const ubrukt = Object.keys(ordbok).filter(k => !brukt.has(k));
if (mangler.size) console.log(`Mangler oversettelse (${mangler.size}):\n` + [...mangler].map(([k, f]) => `  ${f}: ${k}`).join('\n'));
if (ubrukt.length) console.log(`Oversettelser som ikke brukes lenger (${ubrukt.length}):\n  ` + ubrukt.join('\n  '));
if (feil.length) { console.log('FEIL:\n  ' + feil.join('\n  ')); process.exit(1); }
console.log(`Ferdig: ${S}.html og ${S}/, ${brukt.size} tekster oversatt.`);
