// Setter sammen spørsmålsbanken for alle språk utenom norsk og engelsk.
// Det som er likt overalt ligger i denne mappa, resten i sprak/<kode>/innhold.txt.
const fs = require('fs'), path = require('path');
const KOL = ['en', 'sv', 'da', 'fi', 'nl', 'de', 'fr', 'es', 'it', 'pl', 'el', 'tr', 'pt'];
const les = f => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|'));
module.exports = (kode, ordbok, oppsett = {}) => {
  const feil = [], k = KOL.indexOf(kode), T = nb => ordbok[nb] ?? (feil.push('mangler tema ' + nb), nb);
  const stor = s => s && s[0].toLocaleUpperCase(kode) + s.slice(1);
  const kart = f => Object.fromEntries(les(f).map(r => [r[0], r[k + 1] || r[1]]));
  const by = kart('hovedsteder.txt'), navn = kart('navn.txt'), film = kart('filmer.txt'), valuta = Object.fromEntries(les('valuta.txt').map(r => [r[0], r[k]]));
  const region = new Intl.DisplayNames([kode], { type: 'region' }), sprak = new Intl.DisplayNames([kode], { type: 'language' });
  const land = c => oppsett.landnavn?.[c] ?? region.of(c).replace(/ \(.*\)$/, '');
  const brit = oppsett.brit || {};
  // Koder som @SE og %SE blir til navn
  const ut = s => s.replace(/@([A-Z]{2})\b/g, (m, c) => land(c)).replace(/%([A-Z]{2})\b/g, (m, c) => by[c] || (feil.push('ukjent by ' + c), m)).replace(/\$([a-z]\w*)/g, (m, c) => navn[c] || (feil.push('ukjent navn ' + c), m))
    .replace(/\*([a-z]\w*)/g, (m, c) => film[c] || (feil.push('ukjent film ' + c), m)).replace(/~([a-z]{2,3})\b/g, (m, c) => stor(oppsett.spraknavn?.[c] ?? sprak.of(c))).replace(/#(england|skottland|wales)/g, (m, c) => brit[c] || (feil.push('mangler ' + c), m));
  // innhold.txt: >DEL starter en del, og -- skiller nivåene familie, venner, fest og 18+
  const D = {}; let n;
  for (const l of fs.readFileSync(path.join(__dirname, '..', kode, 'innhold.txt'), 'utf8').split('\n')) { if (!l.trim() || l.startsWith('//')) continue; if (l[0] === '>') { n = l.slice(1).trim(); D[n] = [[]]; } else if (l === '--') D[n].push([]); else D[n].at(-1).push(n === 'TABELLER' ? l : ut(l)); }
  const del = (x, min) => { const d = D[x]?.flat() ?? []; if (d.length < min) feil.push(`${x} har bare ${d.length} linjer`); return d; }, nivaa = (x, ant) => { const d = D[x] ?? []; if (d.length !== ant) feil.push(`${x} har ${d.length} nivåer, ventet ${ant}`); return d; };
  const rader = (x, felt, min = 1) => del(x, min).map(l => { const r = l.split('|'); if (r.length < felt[0] || r.length > felt[1]) feil.push(`${x}: feil antall felt i «${l}»`); return r; });
  const js = JSON.stringify, U = ['const QUIZ = [], TALL = [], PASTAND = [], TIDSLINJE = [], HINT = [], FELLES = [], TABELLER = [], AARSTALL = [], JUL = [], FAKTA = [], FYLL = [], HINTVAR = {};'];
  const sett = (x, v) => U.push(`const ${x} = ${js(v)};`), fyll = (x, v) => U.push(`${x}.push(${v.map(a => js(a)).join(',\n')});`);
  for (const [x, min] of [['HVEM', 25], ['OPPDRAG', 15], ['FORKLAR', 30], ['TABLA', 12], ['LYD', 25], ['OMVENDT', 12], ['KJENNER', 14], ['SKATT', 6], ['FORBUDT', 4], ['TABU', 4], ['EDER', 4], ['STRAFF', 6]]) sett(x, del(x, min));
  sett('HENT', rader('HENT', [2, 2], 12)); sett('HVISKE', rader('HVISKE', [2, 2], 8));
  sett('OPPDRAG_MER', [[], ...nivaa('OPPDRAG_MER', 3)]); sett('DEBATT', nivaa('DEBATT', 4)); sett('LINEUP', nivaa('LINEUP', 4));
  const hvem = del('HVEM'), kj = del('KJENNER');
  sett('SOSIALT', { hvem: [hvem, ...nivaa('HVEM_MER', 3)], kjenner: [kj, ...nivaa('KJENNER_MER', 3)], vitnet: nivaa('VITNET', 4).map(g => g.map(l => { const r = l.split('|'); if (r.length !== 5) feil.push('VITNET: ' + l); return [r[0], r.slice(1)]; })), tiltale: nivaa('TILTALE', 4), fange: nivaa('FANGE', 4), tilsta: nivaa('TILSTA', 4), rolle: nivaa('ROLLE', 4) });
  // I kjernekoden er første nivå de samme listene som HVEM og KJENNER
  U.push('SOSIALT.hvem[0] = HVEM; SOSIALT.kjenner[0] = KJENNER;');
  const tall = s => { const x = Number(s); if (!Number.isFinite(x)) feil.push('ikke et tall: ' + s); return x; };
  fyll('PASTAND', rader('PASTAND', [2, 3], 70).map(([s, t, om]) => { if (s !== '0' && s !== '1') feil.push('PASTAND: ' + t); return [t, s === '1', om || '']; }));
  fyll('TIDSLINJE', rader('TIDSLINJE', [2, 2], 25).map(r => [tall(r[0]), r[1]])); fyll('AARSTALL', rader('AARSTALL', [2, 2], 25).map(r => [tall(r[0]), r[1]]));
  let tema; const tl = []; for (const l of del('TALL', 80)) { if (l[0] === '=') { tema = l === '=' ? undefined : T(l.slice(1)); continue; } const [v, q, e = '', om = ''] = l.split('|'); tl.push([q, tall(v), e, om, tema]); } fyll('TALL', tl);
  fyll('FAKTA', rader('FAKTA', [3, 4], 50).map(([q, a, g, om]) => { if (!q.includes('____') || g.split(';').length !== 3) feil.push('FAKTA: ' + q); return [q, a, g.split(';'), om || '']; }));
  U.push(`for (const [q, a, g, om] of FAKTA) QUIZ.push([${js(T('Visste du?'))}, 2, q.replace('____', '…'), a, om, g]);`);
  sett('LISTER', rader('LISTER', [7, 7], 8).map(([t, sp, mer, mindre, e, f, l]) => ({ t: T(t), sp: /^(er |har |ligger )/.test(sp) ? T(sp) : sp, mer, mindre, e, f, l: l.split(';').map(x => { const i = x.lastIndexOf('='); return [x.slice(0, i), tall(x.slice(i + 1))]; }) })));
  const varianter = {}; fyll('HINT', rader('HINT', [6, 6], 40).map(([s, ...h]) => { const [a, ...v] = s.split(','); if (v.length) varianter[a] = v; return [a, h]; })); U.push(`Object.assign(HINTVAR, ${js(varianter)});`);
  fyll('FELLES', rader('FELLES', [2, 3], 35).map(([l, b, om]) => { const d = l.split(','); if (d.length !== 4) feil.push('FELLES: ' + l); return om ? [d, b, om] : [d, b]; }));
  // Land
  const LAND = require('./land.js').map(([c, r, km, nb, v, niv]) => [c, land(c), by[c] ? by[c] : '', T(r), km, nb, v === 'euro' || !v ? v : 'x ' + (valuta[v] ?? v), niv]);
  sett('LAND', LAND);
  // Tabeller
  const tab = [], mal = Object.fromEntries(rader('MAL', [2, 3]).map(r => [r[0], r]));
  for (const [id, t, niv, data, apen] of require('./tabeller.js')) { const m = mal[id]; if (!m) { feil.push('MAL mangler ' + id); continue; } if (m[1] === '-') continue; if (!m[1].includes('{}')) feil.push('MAL uten {}: ' + id); tab.push([T(t), niv, m[1], data.split(';').filter(p => !p.endsWith('=~' + kode)).map(ut).join(';'), m[2] || null, apen || null]); }
  const O = les('ord.txt'); for (const [t, fra, m] of rader('ORD', [3, 3], 5)) { const f = KOL.indexOf(fra), sett = new Set(); if (f < 0 || f === k) feil.push('ORD: ' + fra); tab.push([T(t), 2, m, O.filter(r => r[f].toLowerCase() !== r[k].toLowerCase() && !sett.has(r[f]) && sett.add(r[f])).map(r => r[f] + '=' + stor(r[k])).join(';'), null, null]); }
  const egne = D.TABELLER?.flat() ?? []; for (let i = 0; i < egne.length; i += 2) { const [t, niv, m, om, apen] = egne[i].split('|'); if (!m?.includes('{}')) feil.push('TABELLER: ' + egne[i]); tab.push([T(t), tall(niv), m, ut(egne[i + 1] ?? '').split(';').join(';'), om || null, apen || null]); }
  for (const x of tab) for (const p of x[3].split(';')) if (!/[^=]=[^=]/.test(p) ) feil.push(`tabell «${x[2]}»: ${p}`);
  U.push(`TABELLER.push(${tab.map(x => js(x).replace(/(?<=[\[,])null(?=[,\]])/g, 'undefined')).join(',\n')});`);
  const Q = []; let qt; for (const l of del('QUIZ', 200)) { if (l[0] === '#') { qt = T(l.slice(1)); continue; } const [niv, q, a, g, om = '', mer] = l.split('|'); if (!qt || !/^[1-4]$/.test(niv) || !a || g?.split(';').length < 2 || mer !== undefined || g === undefined) { feil.push('QUIZ: ' + l); continue; } if (g.split(';').some(x => x.toLowerCase() === a.toLowerCase())) feil.push('QUIZ, fasit blant de gale: ' + l); Q.push([qt, +niv, q, a, om, g.split(';')]); }
  fyll('QUIZ', Q);
  return { js: U.join('\n') + '\n', feil, tall: { QUIZ: Q.length, tab: tab.reduce((s, x) => s + x[3].split(';').length, 0) } };
};
