// Laget av sprak/bygg.js. Ikke rediger her.
// Fasit: spillmotor. Innholdet ligger i innhold.js.
{
const NOKKEL = 'fasit.v1.fr';
const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = document.getElementById('app');
// Navnet slik det står i spillet. Skal logoen byttes, holder det å bytte denne linja, for eksempel med et <img>
const LOGO = '<img class="logo" src="bilder/logo.svg" alt="Fasit" width="700" height="300">';
// Merket nederst i Innstillinger er likt i alle appene til Lie Digital. iOS-appen gir sitt eget versjonsnummer.
const LAGETAV = `<div class="lagetav" lang="en"><span>Made by</span><a href="https://liedigital.com" target="_blank" rel="noopener"><img src="bilder/liedigital.svg" alt="Lie Digital" width="96" height="24"></a><span>Version ${window.FASIT_VERSJON || '1.0'}</span></div>`;
const tilf = a => a[Math.floor(Math.random() * a.length)];
const stokk = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const les = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const skriv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* spillet virker uten lagring */ } };
const PAKKER = [
  ['Fous et drôles', [['Le saviez-vous ?', 'spm'], ['Records', 'pokal'], ['Bizarre', 'terning'], ['Devinettes', 'paere'], ['Énigmes en emojis', 'smil'], ['Mal expliqué', 'film']], 'smil', '#A8324A'],
  ['Monde et histoire', [['Géographie', 'globus'], ['Drapeaux', 'flagg'], ['Pays et capitales', 'krone'], ['Lieux et monuments', 'kamera'], ['Les pays nordiques', 'fjell'], ['Histoire', 'timeglass'], ['Mythes et légendes', 'lyn'], ['Droit et justice', 'vekt']], 'globus', '#1F5B4E'],
  ['Nature et science', [['Animaux', 'pote'], ['Le corps', 'hjerte'], ['Nature et météo', 'sky'], ['L’espace', 'planet'], ['Technologie', 'pc'], ['Inventions', 'paere'], ['Sciences', 'kolbe'], ['Maths', 'pi'], ['Nombres et mesures', 'pi']], 'kolbe', '#243B73'],
  ['Cinéma, télé et musique', [['Films et séries', 'film'], ['Musique', 'note'], ['Disney et animation', 'krone'], ['Télévision', 'skjerm'], ['Super-héros', 'lyn'], ['Eurovision', 'note'], ['Célébrités', 'stjerne'], ['Années 90 et 2000', 'kassett'], ['Enfance', 'smil'], ['Contes', 'bok'], ['Livres', 'bok'], ['Art', 'palett']], 'film', '#4B2459'],
  ['Sport et jeux', [['Sport', 'ball'], ['Football', 'ball'], ['Jeux', 'spill'], ['Voitures', 'bil']], 'ball', '#22566E'],
  ['Cuisine, argent et quotidien', [['Cuisine et boissons', 'gaffel'], ['À la maison', 'hus'], ['Noël', 'tre'], ['Marques', 'pose'], ['Slogans et logos', 'pose'], ['Argent', 'mynt'], ['Périmé', 'kassett']], 'gaffel', '#8A6224'],
  ['Langue', [['Proverbes', 'sitat'], ['Mots empruntés', 'boble'], ['Saluer partout', 'flagg'], ['Abréviations', 'boble'], ['Langue', 'sitat'], ['Anglais', 'boble'], ['Italien', 'boble'], ['Allemand', 'boble'], ['Espagnol', 'boble'], ['Portugais', 'boble']], 'boble', '#6B2A16'],
];
// Temavelgeren: sju grupper, én åpen om gangen, og det valgte samlet øverst
const nyeIgjen = ts => { const l = (ts.length ? ts : ALLMENN).flatMap(t => ETTER[t] || []); return [ubrukt(l, nokQ).length, l.length]; };
const tkvitt = '<svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.400" aria-hidden="true"><path d="M3 7.500l3 3 5-7"/></svg>';
const temavelger = (valgt, act) => {
  const hele = PAKKER.filter(([, l]) => l.every(x => valgt.includes(x[0]))), iHel = t => hele.some(p => p[1].some(x => x[0] === t)), [ny, tot] = nyeIgjen(valgt);
  const brikke = (h, navn, i, t) => `<button class="chip med" aria-pressed="true" aria-label="Retirer ${E(navn)}" ${h}>${ik(i, 18)}${E(navn)}${I.x}</button>`;
  return `<div class="tvelg">${valgt.length ? `<div class="tvalgt"><div class="chips">${hele.map(p => brikke(a('tgalle', act + '|' + PAKKER.indexOf(p)), p[0], p[2])).join('')}${valgt.filter(t => !iHel(t)).map(t => brikke(a(act, t), t, IKON[t])).join('')}</div><button class="lenke" ${a('tnull', act)}>Tout retirer</button></div>` : ''}<p class="tnye">${ik('stjerne', 18)}<span>${ny ? `${ny.toLocaleString('fr-FR')} ${/^[-−]?1$/.test(String(ny.toLocaleString('fr-FR')).trim()) ? 'question' : 'questions'} que vous n’avez pas encore ${/^[-−]?1$/.test(String(ny.toLocaleString('fr-FR')).trim()) ? 'eue' : 'eues'}${ny < tot ? `, sur ${tot.toLocaleString('fr-FR')}` : ''}.` : 'Vous les avez toutes eues ici. Voici donc les plus anciennes.'}</span></p>${PAKKER.map(([g, l, i, c], k) => { const n = l.filter(x => valgt.includes(x[0])).length, ap = U.tg === k, st = n === l.length ? 'true' : n ? 'mixed' : 'false'; return `<section class="tgr ${ap ? 'ap' : ''}" style="--c:${c}"><div class="tgt"><button class="tgk" role="checkbox" aria-checked="${st}" aria-label="Choisir tout : ${g}" ${a('tgalle', act + '|' + k)}><span>${st === 'true' ? tkvitt : st === 'mixed' ? '–' : ''}</span></button><button class="tgh" aria-expanded="${ap}" ${a('tgr', k)}><span class="tgi">${ik(i, 26)}</span><span class="f"><b>${g}</b><small>${n === l.length ? 'Tout est compris' : n ? `${n} sur ${l.length} choisis` : l.slice(0, 3).map(x => x[0]).join(', ') + (l.length > 3 ? ' et plus' : '')}</small></span>${I.pil}</button></div>${ap ? `<div class="tgl">${l.map(([t, y]) => `<button aria-pressed="${valgt.includes(t)}" ${a(act, t)}>${ik(y, 26)}<span>${E(t)}</span></button>`).join('')}</div>` : ''}</section>`; }).join('')}</div>`;
};
const TEMAER = PAKKER.flatMap(p => p[1].map(x => x[0])), IKON = Object.fromEntries(PAKKER.flatMap(p => p[1]));
const ALLMENN = TEMAER.filter(t => !['Allemand', 'Espagnol', 'Portugais', 'Italien', 'Noël', 'Anglais'].includes(t));
const ETTER = {}; for (const q of QUIZ) (ETTER[q[0]] ??= []).push(q);
const TONER = [['Famille', 'hus', 'Convient à tous les âges'], ['Amis', 'folk', 'Un peu plus osé et personnel'], ['Fête', 'konfetti', 'Bruyant et révélateur'], ['18+', 'maane', 'Rencards, gaffes et secrets']];
const hash = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
const NIVA = ['Mélangé', 'Facile', 'Normal', 'Difficile', 'Impossible'];

// ---------- varige valg og spilltilstand ----------
let V = Object.assign({ lyd: true, brukt: {}, mine: [], hist: [], profil: null, navn: { dommer: '', a: [], b: [], an: 'Nord', bn: 'Sud' } }, les(NOKKEL + '.valg', {}));
const LK = 'abcdef';
V.navn = { c: [], d: [], e: [], f: [], cn: 'Est', dn: 'Ouest', en: 'Colline', fn: 'Rivière', ...V.navn };
let S = les(NOKKEL + '.spill', null);
let U = { scr: 'hjem', kveld: 'blandet', tid: 45, stoy: 1, temaer: [], tone: 1, niva: 0, modus: 'lag', ant: 2, dommer: true }; // oppsett
const lagK = () => U.modus === 'lag' ? [...LK].slice(0, U.ant || 2) : ['a'];
const folkAlle = () => lagK().flatMap(k => V.navn[k]);
let O = null; // ark som ligger over skjermen
// Hvert språk har sine egne valg. Bilder av folk skal likevel bort fra alle når noen sletter dem
const SPRAAK = { nb: 'Norsk', en: 'English', sv: 'Svenska', da: 'Dansk', fi: 'Suomi', nl: 'Nederlands', de: 'Deutsch', fr: 'Français', es: 'Español', it: 'Italiano', pl: 'Polski', el: 'Ελληνικά', tr: 'Türkçe' }, MITT = NOKKEL.split('.')[2] || 'nb';
const ANDRE = Object.keys(SPRAAK).filter(k => k !== MITT).map(k => `fasit.v1${k === 'nb' ? '' : '.' + k}.valg`);
const slettAnnet = f => { for (const k of ANDRE) { const v = les(k, null); if (v?.bilder || v?.smaa) { f(v); skriv(k, v); } } };
const lagre = () => { skriv(NOKKEL + '.valg', V); skriv(NOKKEL + '.spill', S); };

// ---------- lyd ----------
let lydK;
const ctx = () => { if (!V.lyd) return null; try { lydK ??= new (window.AudioContext || window.webkitAudioContext)(); lydK.resume?.(); return lydK; } catch { return null; } };
function tone(f, t0, len, vol, type = 'sine', til) { const c = ctx(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0; o.type = type; o.frequency.setValueAtTime(f, t); if (til) o.frequency.exponentialRampToValueAtTime(til, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(c.destination); o.start(t); o.stop(t + len); }
function stoy(t0, len, vol, hz) { const c = ctx(); if (!c) return; const n = Math.floor(c.sampleRate * len), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 4; const s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = hz; g.gain.value = vol; s.buffer = b; s.connect(f).connect(g).connect(c.destination); s.start(c.currentTime + t0); }
const vibrer = m => { if (V.vib === false) return; try { navigator.vibrate?.(m); } catch { /* ikke støttet */ } };
const klubbe = () => { stoy(0, .09, 1.1, 1500); tone(190, 0, .22, .7, 'triangle', 70); stoy(.17, .07, .6, 1300); tone(170, .17, .18, .4, 'triangle', 65); vibrer([40, 90, 25]); };
const tikk = () => { tone(900, 0, .05, .15, 'square'); };
const gong = () => { tone(330, 0, .9, .35); tone(247, .12, 1, .3); vibrer(250); };
let musikkT;
function musikk(pa) { clearInterval(musikkT); if (!pa) return; let i = 0; const bass = [110, 110, 165, 110, 131, 131, 196, 147]; const slag = () => { const k = i++ % 8; tone(bass[k], 0, .2, .4, 'sawtooth'); if (k % 2 === 0) tone(120, 0, .15, .8, 'sine', 45); else stoy(0, .05, .5, 6000); if (k % 4 === 3) tone(bass[k] * 4, 0, .12, .12, 'square'); }; slag(); musikkT = setInterval(slag, 230); }

// ---------- trekking uten gjentak ----------
// Alt som er brukt, huskes med tidspunkt. Nye kommer først. Er alt brukt, kommer det som er lengst siden.
V.minne ??= {};
const nokQ = q => hash(q[2] + (q[6] || '')), nokE = e => e.k || (e.bi?.f ? hash('bi:' + e.a) : hash(e.q + (e.fl || '')));
const naaM = () => Math.floor(Date.now() / 60000) - 29000000;
const husk = (...k) => { for (const x of k) V.minne[x] = naaM(); skyMinne(); };
const ubrukt = (l, nk) => l.filter(x => !(nk(x) in V.minne));
const nyeForst = (l, nk) => { const n = ubrukt(l, nk); if (n.length || l.length < 2) return n.length ? n : l; return [...l].sort((x, y) => V.minne[nk(x)] - V.minne[nk(y)]).slice(0, Math.max(1, Math.ceil(l.length / 4))); };
function trekk(navn, liste, nokkel = x => Array.isArray(x) ? String(x[0]) : x, filter = () => true) {
  const nk = x => hash(String(nokkel(x))), l = nyeForst(liste.filter(filter), nk); if (!l.length) return null; const x = tilf(l); husk(nk(x)); return x;
}
// Nivået følger runden: raske runder får lette spørsmål, Sabotøren får spørsmål det går an å krangle om
const RNIVA = { lyn: -1, lop: -1, brems: -1, kaos: -1, skriv: 0, stjel: 0, jury: 0, sabotor: 1 };
const nivFor = id => { const d = RNIVA[id] || 0; return S.niva ? Math.max(1, Math.min(4, S.niva + d)) : d < 0 ? tilf([1, 1, 2]) : d > 0 ? tilf([2, 3, 3]) : tilf([1, 2, 2, 3]); };
const erKort = q => q[2].length < 76 && String(q[3]).length < 25 && !/^(Quel pays est le plus grand|Qu’est-ce qui est|Quel pays a le plus|Lequel de ces|Laquelle de ces)|:.*,.*,/.test(q[2]);
const trill = () => { const r = Math.random(); return r < .32 ? 1 : r < .75 ? 2 : r < .95 ? 3 : 4; };
function trekkQuiz({ tema, valg = false, niva, kort = false } = {}) {
  if (tema && tema !== 'Maths' && !ETTER[tema]) tema = undefined; // navnet på en egen quiz er ikke et tema
  if (S.mineQ && !tema && S.mineI < S.mineQ.length) {
    const e = S.mineQ[S.mineI], andre = [...new Set(S.mineQ.map(x => x.a).filter(x => x !== e.a))], g = e.g?.length === 3 ? e.g : andre.length > 2 ? stokk(andre).slice(0, 3) : null;
    if (!valg || g) { S.mineI++; return { tema: S.mineNavn, niva: e.n || 2, q: e.q, a: e.a, om: e.om || '', gale: g, fl: e.fl }; }
  }
  const n = niva ?? S.niva, ts = tema ? [tema] : S.temaNeste ? [S.temaNeste] : S.temaer.length ? S.temaer : ALLMENN;
  const onsket = n || trill();
  const nylig = S.nylig ??= [], rekkeF = stokk(ts); if (ts.length > 2) rekkeF.sort((p, q) => nylig.indexOf(p) - nylig.indexOf(q));
  const merk = t => { S.nylig = [...nylig.filter(x => x !== t), t].slice(-Math.min(20, Math.max(0, ts.length - 1))); };
  for (const t of rekkeF) {
    if (t === 'Maths') merk(t);
    if (t === 'Maths') return tilSp(lagMatte(onsket));
    const alle = (ETTER[t] || []).filter(q => (!valg || q[5]) && (!kort || erKort(q))); if (!alle.length) continue;
    if (!tema && !S.temaer.length && !n && Math.random() < .7) { const u = alle.filter(q => !/État américain|Quelle monnaie/.test(q[2]) && !(t === 'Pays et capitales' && q[1] > 2)); if (u.length > 9) alle.splice(0, alle.length, ...u); }
    const fersk = ubrukt(alle, nokQ);
    for (const f of [q => q[1] === onsket, q => Math.abs(q[1] - onsket) < 2, () => ts.length === 1 || !n]) { const p = fersk.filter(f); if (p.length) { const q = tilf(p); husk(nokQ(q)); merk(t); return tilSp(q); } }
  }
  const alle = rekkeF.flatMap(t => ETTER[t] || []).filter(q => (!valg || q[5]) && (!kort || erKort(q))), l = nyeForst(alle.length ? alle : ETTER.Geografi.filter(q => q[5]), nokQ), q = tilf(l); husk(nokQ(q)); return tilSp(q);
}
const tilSp = q => ({ tema: q[0], niva: q[1], q: q[2], a: q[3], om: q[4] || '', gale: typeof q[5] === 'function' ? q[5]() : q[5] || null, fl: q[6] });
// Kort om gjengen: stemningen bestemmer hvilke bunker som er med
const SOS = {}; for (const k in SOSIALT) SOS[k] = SOSIALT[k];
const bunker = () => [[0], [0, 1], [1, 2], [2, 3]][S.tone ?? 1];
const trekkSos = k => { const l = bunker().flatMap(i => SOS[k][i]); return trekk(k, l, x => hash(JSON.stringify(x))); };
const medNavn = (s, n) => s.replaceAll('{n}', n);

// ---------- hjelpere for spillere og poeng ----------
const alleSp = () => S.sider.flatMap(s => s.folk);
const side = id => S.sider.find(s => s.id === id);
const sideAv = n => S.sider.find(s => s.folk.includes(n));
const lag = () => S.modus === 'lag';
const flettet = () => { const m = Math.max(...S.sider.map(s => s.folk.length)), u = []; for (let i = 0; i < m; i++) for (const s of S.sider) if (s.folk[i]) u.push(s.folk[i]); return u; };
const aktiv = (r = S.r) => r.bare ? side(r.bare) : S.sider[(S.i + r.t) % S.sider.length];
const biPoeng = p => p < .34 ? 3 : p < .67 ? 2 : 1;
const nesteSp = s => s.folk[(s.tur = (s.tur || 0) + 1) % s.folk.length];
// Skjulte poeng: ingen ser stillingen før dommen
const hemP = () => !!S?.hemP && !S.over;
const sist = () => { if (hemP()) return null; const m = Math.min(...S.sider.map(s => s.p)), l = S.sider.filter(s => s.p === m); return l.length === S.sider.length ? null : l[0]; };
const merke = s => lag() && S.sider.length > 2 ? `<span class="merke n" style="--c:${SEGLF[S.sider.indexOf(s)]}" aria-hidden="true">${S.sider.indexOf(s) + 1}</span>` : lag() ? `<span class="merke ${S.sider.indexOf(s) ? 'r' : ''}" aria-hidden="true"></span>` : '';
const nv = s => `<span class="nv">${merke(s)}${E(s.n)}</span>`;
const tegn = n => n > 0 ? `<i>+</i>${n}` : n < 0 ? `<i>−</i>${-n}` : '0';

function gi(d) {
  const ut = {};
  for (const [id, v] of Object.entries(d)) { const s = side(id); if (!s) continue; let x = v; if (S.dobbel === id && x > 0) { x *= 2; S.dobbel = null; } if (S.dobbelSak === S.i && S.r && x > 0) x *= 2; const for_ = s.p; s.p = Math.max(0, s.p + x); ut[id] = s.p - for_; }
  return ut;
}
// Poeng per spiller. Er lagene ulike i størrelse, justeres summen så det minste laget ikke taper på det.
function perSp(navn, v = 1, jok = []) {
  const d = {}; for (const n of navn) { const s = sideAv(n); if (s) d[s.id] = (d[s.id] || 0) + v * (jok.includes(n) ? 2 : 1); }
  if (lag()) { const m = Math.min(...S.sider.map(s => s.folk.length)); for (const s of S.sider) if (d[s.id]) d[s.id] = Math.max(1, Math.round(d[s.id] * m / s.folk.length)); }
  return d;
}
// Poengene bokføres i det svaret vises, uten en egen skjerm
function bokfor(d, tittel) { const k = gi(d); S.k = { d: k, tittel }; (S.logg ??= []).push({ n: R[S.r.id].n, t: String(tittel), d: S.sider.filter(s => k[s.id]).map(s => [s.n, k[s.id]]) }); if (S.logg.length > 80) S.logg.shift(); return k; }
function ferdig(d, tittel, over = 'La bonne réponse est', under = '') { S.k = { d: gi(d), tittel, over, under }; (S.logg ??= []).push({ n: R[S.r.id].n, t: String(tittel), d: S.sider.filter(s => S.k.d[s.id]).map(s => [s.n, S.k.d[s.id]]) }); if (S.logg.length > 80) S.logg.shift(); const kvitt = !K.kode && !S.r.innskutt && !S.r.finale && (S.r.t + 1 < S.r.turer || S.r.id === 'quiz') && ['quiz', 'stjel', 'jury', 'hint', 'felles', 'hvem'].includes(S.r.id); S.scr = 'kjennelse'; delete S.r.slutt; klubbe(); if (kvitt) { const p = Object.entries(S.k.d).filter(x => x[1]).map(([i, v]) => `${side(i).n} ${v > 0 ? '+' : ''}${v}`).join(', '); S.kvitt = { t: String(tittel), p: hemP() ? 'Bonne réponse : ' + (Object.entries(S.k.d).filter(x => x[1] > 0).map(x => side(x[0]).n).join(', ') || 'ingen') : p || 'Aucun point' }; neste(); } }
function neste() {
  const r = S.r; if (!r) return; r.t++;
  if (r.t < r.turer) { R[r.id].start(r); S.scr = 'runde'; return; }
  if (r.innskutt) { S.r = S.lager; S.lager = null; S.scr = 'runde'; if (S.r.rest) { S.r.slutt = Date.now() + S.r.rest; delete S.r.rest; } return; }
  if (S.byttet) { bytt(...S.byttet); S.byttet = null; }
  S.temaNeste = null; S.lyst = null;
  if (r.finale) { avslutt(); return; }
  gaaVidere();
}
// Etter spørsmålene rett til spesialrunden. Etter spesialrunden: stillingen, og så nye spørsmål
function gaaVidere() {
  S.i++; S.r = S.lager = null; if (S.takt && erSp(S.i - 1) && S.i < S.saker.length && !erSp(S.i)) { tilSak(); return; }
  const tok = S.for_ && S.sider.map(s => [s, s.p - S.for_[s.id]]).sort((x, y) => y[1] - x[1]); S.tok = tok && tok[0][1] > 0 && tok[0][1] > (tok[1]?.[1] ?? 0) && !erSp(S.i - 1) ? [tok[0][0].id, tok[0][1]] : null; S.scr = 'stilling'; S.vn = (S.vn || 0) + 1; if (S.saker.length > 2 && !S.avis && S.i >= S.saker.length / 2 && S.i < S.saker.length && (S.avis = true)) setTimeout(() => { if (S?.scr === 'stilling') avisen(); }, 3200);
}
function bytt(a, b) { const x = sideAv(a), y = sideAv(b); if (!x || !y || x === y) return; const i = x.folk.indexOf(a), j = y.folk.indexOf(b); x.folk[i] = b; y.folk[j] = a; }
function startRunde(id, ekstra = {}) { if (!ekstra.innskutt) S.for_ = Object.fromEntries(S.sider.map(s => [s.id, s.p])); S.r = { id, t: 0, turer: R[id].turer(), ...ekstra }; R[id].start(S.r); S.scr = 'runde'; }
function skyt(id, ekstra) { const l = S.r; if (l.slutt) { l.rest = l.slutt - Date.now(); delete l.slutt; } musikk(false); S.lager = l; S.r = null; O = null; startRunde(id, { innskutt: true, turer: 1, ...ekstra }); }

// ---------- små byggeklosser ----------
const svg = d => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = { tilb: svg('<path d="M15 5l-7 7 7 7"/>'), pause: svg('<path d="M8.5 6v12M15.500 6v12"/>'), x: svg('<path d="M6 6l12 12M18 6L6 18"/>'), pil: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'), minus: svg('<path d="M6 12h12"/>'), pluss: svg('<path d="M6 12h12M12 6v12"/>'), valg: svg('<path d="M4 8h9M19 8h1M4 16h1M11 16h9"/><circle cx="16" cy="8" r="2.600"/><circle cx="8" cy="16" r="2.600"/>'), oye: svg('<path d="M3 3l18 18M10.600 5.100A10 10 0 0 1 12 5c5.500 0 9 5 9.500 7-.3 1-1.300 2.700-3 4.200M6.500 6.700C4.200 8.200 2.800 10.700 2.500 12c.5 2 4 7 9.500 7 1.700 0 3.200-.5 4.500-1.200"/>') };
const a = (navn, v) => `data-a="${navn}"${v === undefined ? '' : ` data-v="${E(v)}"`}`;
const knapp = (t, navn, v, kl = '', av) => `<button class="k ${kl}" ${a(navn, v)} ${av ? 'disabled' : ''}>${t}</button>`;
const skive = (t, navn, v, kl = '', av) => `<button class="skive ${kl}" ${a(navn, v)} ${av ? 'disabled' : ''}><span>${t}</span></button>`;
const halv = (t, navn, av, v) => `<div class="fot">${knapp(av ? 'Choisissez d’abord' : t.replace('<br>', ' '), navn, v, '', av)}</div>`;
const chip = (t, pa, navn, v) => `<button class="chip" aria-pressed="${!!pa}" ${a(navn, v)}>${t}</button>`;
const valg = (t, pa, navn, v, kl = '') => `<button class="valg ${kl}" aria-pressed="${!!pa}" ${a(navn, v)}>${t}</button>`;
const hem = () => !K.kode ? '' : S.dommer ? `<div class="hem">${I.oye}<span>Réservé au juge</span></div>` : `<div class="hem">${I.oye}<span>Réservé à la personne qui lit</span></div>`;
const fasit = (sv, om = '') => (S.dommer || S.r.vist) ? `<div class="fasit"><div class="dus sm">solution</div><div class="g">${E(sv)}</div>${om ? `<div class="sm">${E(om)}</div>` : ''}</div>` : `<button class="k o" ${a('visFasit')}>Voir la solution</button>`;
const fasitVis = q => `<div class="fasit"><div class="dus sm">solution</div><div class="g">${E(q.a)}</div>${q.om ? `<div class="sm">${E(q.om)}</div>` : ''}</div>`;
const sidevalg = (navn, pa, liste = S.sider) => `<div class="rute">${liste.map(s => valg(nv(s), pa === s.id, navn, s.id)).join('')}</div>`;
const spvalg = (navn, pa, liste = flettet()) => `<div class="rute">${liste.map(n => valg((bildeAv(n) ? segl(n, 34) : '') + E(n), Array.isArray(pa) ? pa.includes(n) : pa === n, navn, n)).join('')}</div>`;
const rettFeil = r => S.sider.filter(s => r.paa ? r.paa.includes(s.id) : !r.bare || s.id === r.bare).map(s => `<div class="rf"><span class="f">${nv(s)}</span>${chip('Juste', r.rf?.[s.id] === 1, 'rf', s.id + ':1')}${chip('Faux', r.rf?.[s.id] === 0, 'rf', s.id + ':0')}</div>`).join('');
const ur = r => `<div class="nv" style="justify-content:space-between"><span class="ur" id="ur" role="timer">${Math.max(0, Math.ceil((r.slutt - Date.now()) / 1000))}</span><span class="dus sm">secondes restantes</span></div>`;
const tvSteg = m => window.FASIT_APP ? ['Ouvrez le centre de contrôle de l’iPhone et touchez Recopie de l’écran.', 'Choisissez votre Apple TV ou votre télé. Un câble entre l’iPhone et la prise HDMI marche aussi.', 'C’est prêt. La télé montre le quiz, et le téléphone sert de télécommande au juge.'] : ['Ouvrez Fasit sur un ordinateur' + (m === 'google' ? ' dans le navigateur Chrome,' : ' relié à la télé avec un câble HDMI.'), 'Touchez Afficher sur la télé, puis Cet écran est la télé. Saisissez le code du téléphone.', m === 'google' ? 'Ouvrez le menu à trois points en haut de Chrome, choisissez Caster, puis votre télé. Le quiz apparaît alors sur la télé.' : 'C’est prêt. Le quiz est sur la télé.'];
// Måtene å svare på i en egen quiz: navn, ikon, forklaring
const MAATE = { valg: ['Quatre choix', 'terning', 'Quatre réponses, une seule est juste'], sant: ['Vrai ou faux', 'vekt', 'Deux boutons'], skriv: ['Écrire la réponse', 'blyant', 'Tout le monde écrit'], tall: ['Deviner le nombre', 'pi', 'Le plus proche gagne'], klubba: ['Qui frappe d’abord ?', 'klubbe', 'Le plus rapide répond'] };
const erRunde = e => e.type === 'runde';
const MIKS = { alt: ['Un peu de tout', { valg: 4, sant: 2, skriv: 2, tall: 2, klubba: 2, bilde: 3 }], kjapp: ['Rapide et facile', { valg: 5, sant: 5, skriv: 0, tall: 0, klubba: 2, bilde: 2 }], hjerne: ['Muscler ses neurones', { valg: 2, sant: 0, skriv: 5, tall: 4, klubba: 1 }], trykk: ['Juste toucher', { valg: 8, sant: 4, skriv: 0, tall: 0, klubba: 0 }] };
const antSp = m => m.sp.filter(e => !erRunde(e)).length;
const spTekst = m => { const n = antSp(m), x = srAnt(n, m.sr); return `${n} ${/^[-−]?1$/.test(String(n).trim()) ? 'question' : 'questions'}${x ? `, ${x} ${x === 1 ? 'manche spéciale' : 'manches spéciales'}` : ''}`; };
const mitt = e => !erRunde(e) && !e.app && !e.t;
const svarmaate = e => MAATE[e.type] ? e.type : e.g?.length ? 'valg' : 'skriv';
const urStor = r => `<div class="urstor"><span class="g" id="ur" role="timer">${Math.max(0, Math.ceil((r.slutt ? r.slutt - Date.now() : r.rest || 0) / 1000))}</span></div>`;
const klokkeStart = (r, sek) => { r.slutt = Date.now() + sek * 1000; r.sek = sek; r.tikk = 99; };
const nivT = q => `${E(q.tema)}, ${NIVA[q.niva].toLowerCase()}`;
const niv = q => `${E(q.tema)}, ${NIVA[q.niva].toLowerCase()}, ${q.niva} ${/^[-−]?1$/.test(String(q.niva).trim()) ? 'point' : 'points'}`;
const flagg = (k, kl = '') => { const i = LAND.findIndex(l => l[0] === k); return i < 0 ? '' : `<div class="flagg ${kl}" role="img" aria-label="Le drapeau en question" style="background-position:${(i % 14) / 13 * 100}% ${Math.floor(i / 14) / 13 * 100}%"></div>`; };
// Hvordan dere svarer, tilpasset om alle deler én telefon eller spiller på TV
const slikKort = r => { const x = r.id === 'quiz' ? SLIKM[r.type] : SLIK[r.id]; return (K.kode ? x?.kt : x?.k) || (r.id === 'quiz' ? '' : x?.k) || ''; };
const slikStripe = r => { if (enM() && ['quiz', 'sant', 'jury', 'bilde'].includes(r.id) && r.type !== 'klubba' && r.type !== 'skriv') return ''; const t = slikKort(r); return t ? `<div class="slik">${ik(K.kode ? 'skjerm' : 'haand', 20)}<span>${t}</span></div>` : ''; };
const poengR = id => { const p = POENG[id]; return p ? K.kode && p.t || p.p : []; };
// Hvem avgjør? Fire faste regler: appen når det finnes en fasit, dommeren når dere svarer høyt, personen når det handler om én, og flertallet når det handler om alle
const AVGJOR = { app: ['quiz', 'jury', 'sant', 'naermest', 'mermindre', 'tidslinje', 'rekke', 'hint', 'lyn', 'ekspert', 'skriv', 'bloff'], per: ['fange', 'pynt', 'tiltale', 'kjenner', 'vitnet'], alle: ['hvem', 'mistenkt', 'sabotor', 'tilsta'] };
const avgjor = id => { const k = Object.keys(AVGJOR).find(x => AVGJOR[x].includes(id)) || 'dom', D = S?.dommer || K.kode;
  if (k === 'app') return ['L’application', 'Connaît les réponses et donne les points.'];
  if (k === 'alle') return id === 'tilsta' ? ['Vous-mêmes', 'Les coupables lèvent la main, et l’appli compte.'] : ['La majorité', 'Vous votez, et l’appli compte.'];
  if (k === 'per') return { fange: ['La personne dont c’est le tour', 'Choisit la meilleure photo.'], pynt: ['La personne sur la photo', 'Choisit la meilleure photo.'], tiltale: ['L’accusé', 'Choisit la réponse la plus drôle.'], kjenner: ['La personne concernée', 'Dit ce qui est vrai.'], vitnet: ['Le témoin', 'La réponse du témoin sert de solution.'] }[id];
  return D ? ['Le juge', id === 'omvendt' ? 'Choisit la meilleure question.' : 'Écoute la réponse et donne les points.'] : ['Tout le monde', id === 'omvendt' ? 'Mettez-vous d’accord sur la meilleure performance.' : 'Mettez-vous d’accord, puis touchez qui a réussi.']; };
const avgT = (x, f = y => y) => f(x[0]) + (/./.test(x[1]) ? '. ' + x[1] : ' ' + x[1][0].toLowerCase() + x[1].slice(1));
const avgV = id => { const x = avgjor(id); return `<div class="avgj">${ik('klubbe', 24)}<span><small>Qui décide ?</small>${avgT(x, y => `<b>${y}</b>`)}</span></div>`; };
const brikkeP = id => `<div class="pbr">${poengR(id).map(([t, v]) => `<span class="${v[0] === '−' ? 'tap' : ''}">${t}<b>${v}</b></span>`).join('')}</div>`;
// Regelkortet: hva dere gjør, hvordan dere svarer, hva som gir poeng
const kortHtml = (id, q) => { const x = SLIK[id], sp = q ? SLIKM[q] : null; return `<div class="rkort"><div><b>${ik('bok', 20)}Ce que vous faites</b><p>${E(regelT(R[id]))}</p></div><div><b>${ik(K.kode ? 'skjerm' : 'haand', 20)}Comment répondre</b><p>${sp ? (K.kode ? sp.kt : sp.k) + '.' : x ? K.kode ? x.t : x.m : ''}</p></div><div><b>${ik('klubbe', 20)}Qui décide</b><p>${avgT(avgjor(id))}</p></div><div><b>${ik('stjerne', 20)}Points</b><table>${poengR(id).filter((x, i) => !(i && ['tall', 'klubba'].includes(q))).map(([t, v]) => `<tr class="${v[0] === '−' ? 'tap' : ''}"><td>${t}</td><td>${v}</td></tr>`).join('')}</table><p>${POENG[id]?.f || ''}</p></div></div>`; };
const rnavn = id => E(id === 'quiz' && S?.mineNavn ? S.mineNavn : R[id].n);
const leser = () => { const l = flettet(); return S.dommer || l[S.i % l.length]; };
const regelT = r => S?.dommer || K.kode ? r.regel : r.regel;
const leshoyt = () => '';
// Alle spiller med på samme telefon: trykk på profilen din, og så på svaret
const enM = () => !K.kode;
const ansikt = (s, st = 50) => lag() ? `<span class="stabel">${s.folk.slice(0, 3).map(n => segl(n, s.folk.length > 1 ? st - 12 : st)).join('')}</span>` : segl(s.n, st);
const enheter = r => ['sant', 'jury', 'vitnet'].includes(r.id) ? (r.id === 'sant' ? r.inne : r.id === 'vitnet' ? flettet().filter(n => n !== r.sp) : flettet()).map(n => [n, n, segl(n, 50)]) : S.sider.map(s => [s.id, s.n, ansikt(s)]);
const svUtgj = r => { const e = enheter(r), k = r.t % e.length; return [...e.slice(k), ...e.slice(0, k)]; };
const nesteM = r => svUtgj(r).find(e => r.sk?.[e[0]] === undefined)?.[0];
const erM = r => r.m && enheter(r).some(e => e[0] === r.m) ? r.m : nesteM(r);
const svarlinje = r => { const e = enheter(r), m = erM(r), navn = e.find(x => x[0] === m)?.[1], n = e.filter(x => r.sk?.[x[0]] !== undefined).length; return `<div class="svl"><div class="b">${navn ? `${E(navn)}, touchez votre réponse` : 'Tout le monde a répondu'}</div><div class="svr">${e.map(([id, t, i]) => `<button class="${r.sk?.[id] !== undefined ? 'har' : ''}" aria-pressed="${id === m}" ${a('velgM', id)}>${i}<span>${E(t)}</span></button>`).join('')}</div></div>` + knapp('Voir la réponse', 'visM', undefined, n ? '' : 'o'); };
const merkePaa = (r, i) => `<span class="paa">${enheter(r).filter(e => r.sk?.[e[0]] === i).map(e => e[2]).join('')}</span>`;
// Svarene som knapper man trykker på. Etter avsløringen viser de rett, galt og hvem som valgte hva
const svarknapper = (r, rett) => r.alt.length < 3 ? tommel('svarM', rett, [merkePaa(r, 0), merkePaa(r, 1)], r.alt) : `<div class="brikker ${r.alt.length < 3 ? 'par' : ''}">${r.alt.map((t, i) => `<button class="brikke b${r.alt.length < 3 ? 1 - i : i} ${rett === undefined ? '' : rett === i ? 'rett' : 'galt'}" ${rett === undefined ? a('svarM', i) : 'disabled'}><span class="tx">${E(t)}</span>${merkePaa(r, i)}</button>`).join('')}</div>`;
const fikk = d => { const l = S.sider.filter(x => d[x.id]); return `<div class="fikk">${l.length ? l.map(x => `<span>${ansikt(x, 40)}<b>${E(x.n)}</b>${hemP() ? '' : `<i class="g">${d[x.id] > 0 ? '+' : ''}${d[x.id]}</i>`}</span>`).join('') : `<span><b>${hemP() ? 'Personne ne savait' : 'Personne ne marque cette fois'}</b></span>`}</div>`; };
// Bildet på spørsmålet: løper mens dere tenker, stopper når noen melder seg, og vises helt til slutt
const bildeS = r => { const b = r.q?.bi; if (!b) return null; const helt = r.id === 'bilde' ? r.steg > 1 : r.steg && r.type !== 'klubba' || r.vist, run = !helt && !(r.steg === 1), k = innId(r) + (run ? 'a' : 'b'); r.b0 ??= Date.now(); return { ...b, k, run, p: helt ? 1 : run ? r.bv || 0 : r.bp || 0 }; };
const bildeP = r => Math.min(1, (r.bv || 0) + (Date.now() - r.b0) / BILDET);
const bildeV = r => { const b = bildeS(r); return b ? Bildemotor.html(b) : ''; };
const Q = q => (S?.r ? bildeV(S.r) : '') + (K.kode ? leshoyt() : '') + `<h1 class="h">${E(q.q)}</h1>` + (q.fl ? `<button class="visfl" ${a('ark', 'flagg')} aria-label="Montrer le drapeau en grand à tous">${flagg(q.fl)}<span class="sm b">Que tout le monde voie le drapeau</span></button>` : '') + (S?.r ? slikStripe(S.r) : '');
const H = (t, kl = 'h') => `<h1 class="${kl}">${t}</h1>`;
const P = (t, kl = 'dus') => `<p class="${kl}">${t}</p>`;

// ---------- rundene ----------
// Hver runde: n(avn), t(ype), regel, fys(isk), min(st antall spillere), turer(), start(r), vis(r) -> {bg, midt, fot}
const klar = (r, over, navn, under, knappt = 'Démarrer') => ({ bg: 'floyel', midt: P(over) + H(E(navn), 'stor') + P(under, '') + skive(knappt, 'steg', 1, '') });
// Hemmelig stemming på en av dere. Med TV stemmer alle på sin egen mobil, ellers går mobilen rundt
const stKo = r => spiller().filter(n => !r.st?.[n] && !(K.kode && mobile([n]).length));
const stemV = (r, spm, kand) => { const n = stKo(r)[0], ant = Object.keys(r.st).length, alle = spiller(), hod = `<div class="qtopp"><span>${ik('oye2', 20)}Vote secret</span><span>${ant} sur ${alle.length} ont voté</span></div>`;
  if (n) return { bg: 'gardin lys', midt: hod + H(E(spm)) + `<div class="tur">${segl(n, 44)}<span><b>${E(n)} vote</b><small>${ant ? 'Faites passer le téléphone. ' : ''}Personne d’autre ne doit regarder.</small></span></div>` + vegg(kand, x => portrett(x, { act: 'stem', v: x })) };
  return { bg: 'gardin lys', midt: hod + H(E(spm)) + vegg(alle, x => portrett(x, { kl: r.st[x] ? '' : 'fri', bunn: `<small>${r.st[x] ? 'A voté' : 'Réfléchit'}</small>` })), fot: knapp('Voir le résultat maintenant', 'stemSlutt', undefined, 'o', ant < 2) }; };
// Flest stemmer vinner. Er det likt, trekker retten blant dem som fikk flest
const stTell = r => { const t = {}; for (const n in r.st) t[r.st[n]] = (t[r.st[n]] || 0) + 1; const m = Math.max(0, ...Object.values(t)), topp3 = Object.keys(t).filter(n => t[n] === m); r.tell = t; r.hvem = tilf(topp3); r.likt = topp3.length > 1; r.pek = m > 1 ? spiller().filter(n => topp3.includes(r.st[n])) : []; };
const stFerdig = r => { stTell(r); O = null; if (r.id === 'hvem') { r.steg = 1; fanfare(); } else { r.steg = 3; klubbe(); } };
// Den runde knappen med tommel opp og ned
const TOM = '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M8 29h10a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V32a3 3 0 0 1 3-3Zm17 3c0-2 .6-3.300 1.700-4.900l9.500-15.300C37.400 9.700 37 6 40.500 6c4.500 0 7 4 6 9.500L45 24h9.500c3.600 0 6 3 5.200 6.400l-4.600 21C54.300 54.900 51.600 57 48 57H31c-3.600 0-6-2.400-6-6Z"/></svg>';
const tommel = (act, rett, inni = ['', ''], lbl = ['Vrai', 'N’importe quoi']) => `<div class="tommel ${rett === undefined ? '' : 'vist'}">${[0, 1].map(i => `<button class="${i ? 'ned' : 'opp'} ${rett === undefined ? '' : rett === i ? 'rett' : 'galt'}" aria-label="${lbl[i]}" ${rett === undefined ? a(act, i) : 'disabled'}>${TOM}<b>${lbl[i]}</b>${inni[i]}</button>`).join('')}</div>`;

// Runder der noen svarer høyt går alltid likt: hvem svarte, hva sa de, rett eller feil, og så kan andre prøve.
// Uten quizmaster skriver man svaret, og appen dømmer uten å røpe fasiten for resten.
const HOYT = ['stjel', 'felles', 'bilde', 'brems', 'quiz'];
const erHoyt = r => HOYT.includes(r.id) && !r.bare && (r.id !== 'quiz' || r.type === 'klubba') && !(r.id === 'bilde' && r.steg > 1);
const kanSe = () => !!S.dommer;
const hoF = r => r.id === 'hint' ? { a: r.q[0] } : r.id === 'felles' ? { a: r.q[1], om: r.q[2] } : r.q;
const hoA = r => { const k = r.t + '|' + hoF(r).a + '|' + (r.finale ? 1 : 0); if (r.ho?.k !== k) r.ho = { k, n: null, t: '', u: [], feil: null, nei: false, vis: false }; return r.ho; };
// Den som har tur i Stjel, får prøve alene først
const hoKan = r => { const h = hoA(r), l = spiller().filter(n => !h.u.includes(sideAv(n).id)); return r.id === 'stjel' && !h.u.length ? l.filter(n => sideAv(n) === aktiv(r)) : l; };
const hoP = r => r.id === 'hint' ? 6 - r.h : r.id === 'felles' ? 2 : r.id === 'brems' ? r.q.niva + 1 : r.id === 'bilde' ? 0 : r.q.niva;
const hintL = (l, h) => `<ol class="hintl">${[0, 1, 2, 3, 4].map(i => `<li class="${i === h - 1 ? 'na' : i < h ? 'sett' : 'tom'}"><b class="g">${5 - i}p</b><span>${i < h ? E(l[i]) : ''}</span></li>`).join('')}</ol>`;
const hoSp = (r, lite) => r.id === 'hint' ? H('Qui ou que suis-je ?', 'h liten') + hintL(r.q[1], r.h) : r.id === 'felles' ? H('Quel est leur point commun ?', 'h liten') + `<div class="rute">${r.q[0].map(x => `<div class="felk g">${E(x)}</div>`).join('')}</div>` : r.q.bi ? bildeV(r) + H(E(r.q.q), 'h liten') : (r.q.fl ? flagg(r.q.fl, 'stor2') : '') + H(E(r.q.q), lite || r.q.q.length > 90 ? 'h liten' : 'h storq');
function hoytV(r, topp1) {
  const h = hoA(r), p = hoP(r), hod = topp1 || `<div class="qtopp"><span>${ik('klubbe', 20)}Répondez à voix haute</span><span>${p ? p + ' points' : ''}</span></div>`;
  if (!h.n) {
    const l = hoKan(r), forst = r.id === 'stjel' && !h.u.length;
    return { bg: 'gardin lys', midt: hod + `<div class="hosp">${hoSp(r)}</div>` + (r.id === 'bilde' ? `<div class="pbr"><span>Tôt<b>+3</b></span><span>Au milieu<b>+2</b></span><span>Tard<b>+1</b></span></div>` : '') + (kanSe() ? fasitVis(hoF(r)) : ''),
      fot: (h.feil ? `<div class="hofeil">${segl(h.feil.n, 36)}<span><b>${E(h.feil.n)} avait faux</b>${h.feil.t ? ` avec « ${E(h.feil.t)} »` : ''}</span></div>` : '') + `<div class="svl buzz"><div class="b">${forst ? `C’est au tour de ${E(aktiv(r).n)}. Qui répond ?` : h.u.length ? 'Quelqu’un d’autre veut essayer ?' : r.id === 'bilde' ? 'Qui le voit en premier ?' : 'Qui répond en premier ?'}</div><div class="svr">${l.map(n => `<button ${a('hoHvem', n)}>${segl(n, 50)}<span>${E(n)}</span></button>`).join('')}</div></div>` + (r.id === 'hint' && r.h < 5 ? knapp(`Indice suivant, la réponse vaudra ${p - 1}`, 'hintNeste', undefined, 'o') : knapp('Personne ne sait', 'hoIngen', undefined, 'o')) };
  }
  const dom = kanSe() || h.vis;
  return { bg: 'gardin lys', midt: hod + `<div class="hohvem">${segl(h.n, 96)}<div><small>Répond à voix haute</small><b class="g">${E(h.n)}</b></div></div>` + (!kanSe() || K.kode ? (h.nei && !dom ? `<div class="hofeil"><span><b>« ${E(h.t)} » semble faux</b></span></div>` : h.vis ? '' : `<div><label for="ho">${kanSe() ? 'Écrivez ce qui est dit, et la télé l’affiche' : `Écrivez la réponse de ${E(h.n)}, et l’appli tranche`}</label><input type="text" id="ho" class="hoinp" data-i="ho" data-v="ho" ${kanSe() ? '' : 'data-enter="hoSjekk"'} maxlength="40" autocomplete="off" autocapitalize="off" enterkeyhint="done" value="${E(h.t)}"></div>`) : '') + hoSp(r, 1) + (dom ? fasitVis(hoF(r)) : ''),
    fot: dom ? `<div class="b" style="text-align:center">La réponse de ${E(h.n)} était-elle juste ?</div><div class="to">${knapp('Faux', 'hoDom', 0, 'o')}${knapp('Juste', 'hoDom', 1)}</div>` : h.nei ? knapp(hoKan({ ...r, ho: { ...h, u: [...h.u, sideAv(h.n).id] } }).length ? 'Faux, laissez les autres essayer' : 'Faux, voir la solution', 'hoDom', 0) + knapp('L’appli se trompe, voir la solution', 'hoVis', undefined, 'o') : knapp('Vérifier la réponse', 'hoSjekk') + `<div class="to">${`<button class="lenke lys2" ${a('hoTilbake')}>Ce n’est pas la bonne personne</button><button class="lenke lys2" ${a('hoVis')}>Voir la solution et juger vous-mêmes</button>`}</div>` };
}
const enk = x => String(x).toLowerCase().replace(/\([^)]*\)/g, ' ').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/ß/g, 'ss').replace(/ł/g, 'l').replace(/ς/g, 'σ').replace(/[^\p{L}\p{N} ]/gu, ' ').split(' ').filter(o => !/^(le|la|les|l|un|une|des|du|de|d|the|à|a|au|aux|en|dans|sur)$/.test(o)).join(' ').replace(/\s+/g, ' ').trim();
// Godtar små skrivefeil, og svar som inneholder hele fasiten eller et tydelig ord fra den
const godt = (sv, f) => { if (likt(sv, f)) return true; const x = enk(sv), y = enk(f); if (x.length < 3 || !y) return x !== '' && x === y; if (x === y || y.length > 3 && x.includes(y)) return true; return x.length > 4 && !/\d/.test(y) && y.split(' ').some(o => o.length > 4 && (o === x || x.split(' ').includes(o) || likt(x, o))); };
function hoRett(r, n) {
  const s = sideAv(n);
  if (r.id === 'hint') { r.rf = { [s.id]: 1 }; R.hint.fell(r); } else if (r.id === 'stjel' || r.id === 'felles') { r.hvem = s.id; R[r.id].fell(r); }
  else if (r.id === 'quiz') { r.vs = s.id; r.hvem = n; R.quiz.fell(r); } else if (r.id === 'brems') { r.hvem = n; s.rett++; R.brems.fell(r); }
  else { s.rett++; r.hvem = n; r.steg = 2; r.res = bokfor({ [s.id]: biPoeng(r.bp) }, r.q.a); }
  fanfare();
}
function hoIngen(r) { const h = hoA(r); h.n = null; r.pek = []; if (r.id === 'hint') { r.rf = {}; R.hint.fell(r); } else if (r.id === 'stjel' || r.id === 'felles') { r.hvem = '-'; R[r.id].fell(r); } else if (r.id === 'bilde') { r.hvem = undefined; r.steg = 2; r.res = bokfor({}, r.q.a); klubbe(); } else { r.vs = r.hvem = undefined; R[r.id].fell(r); } }
// Det TV-en viser mens noen svarer høyt
const hoTV = (r, g) => { const h = hoA(r), q = r.id === 'hint' ? 'Qui ou que suis-je ?' : r.id === 'felles' ? r.q[0].join(', ') : r.q.q; if (h.n) return { k: 'hoyt', o: q, t: h.t ? `« ${h.t} »` : 'Répond maintenant …', n: h.n, sa: h.t ? 1 : 0, bi: g.bi, inn: { k: 'tekst', p: 'Dites-la à voix haute, ou écrivez-la ici', maks: 40, bare: [h.n] } }; const kan = hoKan(r), ute = alleSp().filter(n => !kan.includes(n)); return { ...g, ...(h.feil ? { o: `${h.feil.n} s’est trompé${h.feil.t ? ` avec « ${h.feil.t} »` : ''}. Qui sait ?` } : {}), ute, inn: { k: 'slag', ute } }; };

// Reglene er skrevet for «side». Her blir det til lag eller spiller, alt etter hvordan dere spiller
const sideord = t => typeof t === 'string' ? t.replace(/‹([^|›]*)\|([^›]*)›/g, (x, l, sp) => !S?.sider || lag() ? l : sp) : t;
const medOrd = o => { for (const k of Object.keys(o || {})) { const v = o[k]; if (typeof v === 'string' && /‹/.test(v)) Object.defineProperty(o, k, { get: () => sideord(v), enumerable: true, configurable: true }); } };

// Alle skriver i Hintstigen. Appen kjenner igjen skrivefeil og andre ord for det samme
const HFORS = 4;
const hiSvar = (r, n, t) => { if (r.los[n] || (r.fs[n] || 0) >= HFORS || !String(t).trim()) return; r.fs[n] = (r.fs[n] || 0) + 1; const ok = [r.q[0], ...(HINTVAR[r.q[0]] || [])].some(f => godt(t, f)); if (ok) { r.los[n] = 6 - r.h; fanfare(); } else gong(); r.hf = { n, ok: ok ? r.los[n] : 0 }; if (spiller().every(x => r.los[x] || (r.fs[x] || 0) >= HFORS)) R.hint.fell(r); };
// Raske spørsmål som går av seg selv: svar, se fasiten i to sekunder, neste
const hurtSide = (r, rette) => { r.ps ??= {}; for (const s of S.sider) { const m = s.folk.filter(n => rette.includes(n)).length; if (m && (!lag() || m * 2 >= s.folk.length || !r.alleM)) r.ps[s.id] = (r.ps[s.id] || 0) + 1; } };
const hurtFerdig = (r, over) => { delete r.slutt; const rt = { ...r.ps }, d = Object.fromEntries(Object.entries(rt).map(([k, x]) => [k, r.id === 'lyn' ? Math.ceil(x / 2) : x])), m = Math.max(0, ...Object.values(d)), mr = Math.max(0, ...Object.values(rt)), v = S.sider.filter(s => rt[s.id] === mr && mr); for (const id in rt) side(id).rett += rt[id]; r.pek = v.flatMap(s => s.folk); ferdig(d, v.length ? v.map(s => s.n).join(' et ') : 'Personne', over, v.length ? `${mr} justes` : 'Personne n’avait juste cette fois.'); };

const KAOSU = ['Fais rire l’un des autres', 'Récite l’alphabet à l’envers de G à A', 'Tiens dix secondes sur un pied, les yeux fermés', 'Cite cinq pays en cinq secondes', 'Imite le bruit d’un aspirateur', 'Trouve quelqu’un qui a des chaussettes de la même couleur que toi', 'Dis à l’envers le prénom de tout le monde dans la pièce', 'Garde quelque chose en équilibre sur la tête pendant dix secondes', 'Chante le début d’une comptine', 'Frappe le rythme de « Vive le vent » dans tes mains', 'Dis trois fois très vite « Un chasseur sachant chasser »', 'Touche trois choses bleues', 'Dis le mot le plus long que tu connaisses', 'Compte en anglais jusqu’à vingt sans respirer', 'Change de place avec quelqu’un en face', 'Cite quatre choses froides', 'Allonge-toi par terre', 'Fais à quelqu’un un compliment qui rime', 'Cite six animaux qui commencent par la même lettre', 'Montre la dernière photo que tu as prise'];

const R = {
  // Sidene velger vanskelighet, ikke innsats. De som velger likt, får samme spørsmål. Ingen kan tape poeng.
  sats: { n: 'Facile ou difficile', ik: 'vekt', t: 'Quiz', min: 2, regel: 'Vous découvrez le thème et choisissez une question facile, normale ou difficile. Plus elle est difficile, plus elle rapporte de points. Une mauvaise réponse ne coûte rien.', turer: () => 3,
    poeng: (r, n) => r.finale ? n * 3 : n,
    // Bare nivåer temaet har nok spørsmål på, så «vond» alltid betyr vond
    nivaer: (t, min = 3) => [1, 2, 3].filter(n => t === 'Maths' || (ETTER[t] || []).filter(q => q[1] === n).length >= min),
    start(r) {
      const ts = S.temaNeste ? [S.temaNeste] : S.temaer.length ? S.temaer : ALLMENN, har = (l, n) => l.filter(t => R.sats.nivaer(t).length >= n), nylig = S.nylig ??= [];
      const l = [har(ts, 3), har(ts, 2), S.temaNeste ? ts : har(ALLMENN, 3), ALLMENN].find(x => x.length), nye = l.filter(t => !nylig.includes(t));
      r.steg = 0; r.tema = tilf(nye.length ? nye : l); S.nylig = [...nylig.filter(t => t !== r.tema), r.tema].slice(-20);
      r.kan = R.sats.nivaer(r.tema); if (!r.kan.length) r.kan = R.sats.nivaer(r.tema, 1); r.nv = {}; r.d = {}; r.rf = {}; r.paa = []; r.omg = 0; r.vist = false; delete r.q;
    },
    trekk(r, n) { if (r.tema === 'Maths') return tilSp(lagMatte(n)); const q = tilf(nyeForst(ETTER[r.tema].filter(x => x[1] === n), nokQ)); husk(nokQ(q)); return tilSp(q); },
    igjen: r => r.kan.find(n => n > (r.steg ? r.q.niva : 0) && Object.values(r.nv).includes(n)),
    neste(r) { const n = R.sats.igjen(r); r.q = R.sats.trekk(r, n); r.paa = S.sider.filter(s => r.nv[s.id] === n).map(s => s.id); r.rf = {}; r.vist = false; r.steg = 1; r.omg++; },
    hvem: r => r.paa.map(id => side(id).n).join(', '),
    vis(r) {
      if (!r.steg) return { bg: 'floyel', midt: P(r.finale ? 'La finale. Le thème est' : 'Le thème est') + H(E(r.tema), 'stor') + P('Quelle difficulté voulez-vous ? Une mauvaise réponse ne coûte rien.', '') + `<div style="border-top:1px solid rgba(251,244,243,.25)">${S.sider.map(s => `<div class="nivv"><div><span class="b">${nv(s)}</span>${hemP() ? '' : `<span class="dus sm">a ${s.p} ${/^[-−]?1$/.test(String(s.p).trim()) ? 'point' : 'points'}</span>`}</div><div class="nivk">${r.kan.map(n => chip(`${NIVA[n]}<b>+${R.sats.poeng(r, n)}</b>`, r.nv[s.id] === n, 'nivv', s.id + ':' + n)).join('')}</div></div>`).join('')}</div>`, fot: halv('Voir la question', 'nivN', S.sider.some(s => !r.nv[s.id])), halv: 1 };
      if (r.steg === 2) return { bg: 'floyel', midt: P('La bonne réponse est') + H(E(r.q.a), 'stor') + (r.q.om ? P(E(r.q.om), '') : ''), fot: knapp('Question suivante', 'nivN') };
      return { bg: 'papir', midt: hem() + P(`${NIVA[r.q.niva]}, +${R.sats.poeng(r, r.q.niva)}. À vous de répondre : ${E(R.sats.hvem(r))}`, 'b') + Q(r.q) + (S.dommer || r.vist ? '' : P('Tout le monde dit d’abord sa réponse à voix haute. Touchez ensuite « Voir la solution ».', 'b')) + fasit(r.q.a, r.q.om) + (S.dommer || r.vist ? `<div>${rettFeil(r)}</div>` : ''), fot: halv('Donner les points', 'fell', r.paa.some(id => r.rf[id] === undefined)), halv: 1 };
    },
    fell(r) { for (const id of r.paa) if (r.rf[id]) { r.d[id] = R.sats.poeng(r, r.q.niva); side(id).rett++; } if (!R.sats.igjen(r)) ferdig(r.d, r.q.a, 'La bonne réponse est', r.q.om); else if (K.kode) { r.steg = 2; klubbe(); } else R.sats.neste(r); } },

  stjel: { n: 'Le vol', ik: 'nokkel', t: 'Quiz', min: 2, regel: '‹Une équipe|Une personne› répond d’abord. Si c’est faux, les autres peuvent prendre les points.', turer: () => Math.max(4, S.sider.length),
    start(r) { r.q = trekkQuiz({ niva: nivFor('stjel') }); r.hvem = undefined; r.vist = false; r.rf = {}; },
    vis(r) {
      const f = aktiv(r);
      if (!r.bare) return hoytV(r);
      if (r.bare) return { bg: 'papir', midt: hem() + Q(r.q) + P(`${niv(r.q)}. ${E(f.n)} répond.`) + fasit(r.q.a, r.q.om) + `<div>${rettFeil(r)}</div>`, fot: halv('Donner les points', 'fell', r.rf[f.id] === undefined), halv: 1 };
    },
    fell(r) { if (r.bare) r.hvem = r.rf[r.bare] ? r.bare : '-'; S.lyst = r.q.niva; if (r.hvem !== '-') side(r.hvem).rett++; ferdig(r.hvem === '-' ? {} : { [r.hvem]: r.q.niva }, r.q.a, 'La bonne réponse est', r.q.om); } },

  naermest: { n: 'Le plus proche gagne', ik: 'vekt', t: 'Quiz', min: 2, regel: 'La réponse est un nombre. Tout le monde devine, et ‹l’équipe|la personne› la plus proche gagne deux points.', turer: () => 3,
    start(r) { r.steg = 0; { const T = S.temaer?.length ? TALL.filter(x => S.temaer.includes(x[4])) : []; r.q = trekk('tall', T.length > 5 ? T : TALL); } r.g = {}; },
    vis(r) {
      const [q, tall, enh, om] = r.q, F = n => n.toLocaleString('fr-FR', { useGrouping: n >= 10000 });
      if (!r.steg) return { bg: 'floyel', midt: H(E(q)) + P('Notez toutes les estimations. Laissez la case vide pour qui ne joue pas.') + `<div style="display:grid;gap:8px">${flettet().map((n, i) => `<div class="nv"><label for="g${i}" style="flex:1">${E(n)}</label><input type="text" inputmode="decimal" autocomplete="off" id="g${i}" data-i="gjett" data-v="${E(n)}" value="${E(r.g[n] ?? '')}" style="width:150px"></div>`).join('')}</div>` + (r.feil ? P('Notez au moins une estimation en chiffres.', 'b') : ''), fot: halv('Voir la réponse', 'fell', false), halv: 1 };
      const g = r.res, v = g.map(x => x.v), lo = Math.min(tall, ...v), hi = Math.max(tall, ...v), sp = hi - lo || 1, hy = 330, lost = [...g].sort((x, y) => y.v - x.v).map(x => ({ ...x, y: 18 + (hi - x.v) / sp * (hy - 36) }));
      for (let i = 1; i < lost.length; i++) lost[i].y = Math.max(lost[i].y, lost[i - 1].y + 28);
      const over = (lost.at(-1)?.y || 0) - (hy - 14); if (over > 0) for (let i = lost.length - 1, m = hy - 14; i >= 0; i--, m -= 28) lost[i].y = Math.min(lost[i].y, m);
      const vinn = g.filter(x => x.best).map(x => x.n);
      return { bg: 'floyel', midt: H(E(q), 'h liten') + `<div class="svar"><div class="g">${F(tall)}</div><div>${E(enh)}</div></div><div class="akse">${lost.map(x => `<div class="p ${x.best ? 'best' : ''}" style="top:${x.y}px"><span>${E(x.n)}</span><i></i><span class="g">${F(x.v)}</span></div>`).join('')}</div>` + (om ? P(E(om)) : ''), fot: `<div class="b" style="text-align:center">${E(vinn.join(' et '))} était au plus près. Deux points.</div>` + knapp('Suivant', 'neste') };
    },
    fell(r) {
      const g = Object.entries(r.g).map(([n, x]) => ({ n, v: parseFloat(String(x).replace(/\s/g, '').replace(',', '.')) })).filter(x => Number.isFinite(x.v));
      if (!g.length) { r.feil = true; return; }
      r.feil = false; const m = Math.min(...g.map(x => Math.abs(x.v - r.q[1]))); g.forEach(x => { x.best = Math.abs(x.v - r.q[1]) === m; });
      const d = {}; g.filter(x => x.best).forEach(x => { d[sideAv(x.n).id] = 2; }); gi(d);
      const rel = Math.abs(m / r.q[1]); if (!S.flaks || rel < S.flaks.rel) S.flaks = { rel, n: g.find(x => x.best).n };
      r.res = g; r.steg = 1; klubbe();
    } },

  tidslinje: { n: 'La frise', ik: 'timeglass', t: 'Quiz', min: 2, regel: 'Placez l’événement au bon endroit parmi les autres. En cas d’erreur, le tour passe.', turer: () => 1,
    start(r) { r.linje = [trekk('tid', TIDSLINJE)]; r.igjen = 6; r.fs = 0; R.tidslinje.nytt(r); r.d = {}; },
    nytt(r) { let k, i = 0; do k = trekk('tid', TIDSLINJE); while (r.linje.some(x => x[0] === k[0]) && i++ < 40); r.kort = k; r.bom = []; r.igjen--; },
    tur: r => S.sider[(S.i + r.fs) % S.sider.length],
    vis(r) {
      const her = i => `<button class="her" ${a('plasser', i)}>${r.bom.includes(i) ? 'Essayé, faux' : 'Ici'}</button>`;
      const l = r.linje.map((x, i) => `<div class="hend"><span class="g">${x[0]}</span><span>${E(x[1])}</span></div>${r.kort ? her(i + 1) : ''}`).join('');
      return { bg: 'floyel', midt: r.kort ? P(`${E(R.tidslinje.tur(r).n)} place`) + H(E(r.kort[1])) + (r.melding ? P(E(r.melding), 'b') : '') + `<div class="linje">${her(0)}${l}</div>` : H('La frise est terminée') + `<div class="linje">${l}</div>`, fot: r.kort ? '' : knapp('Donner les points', 'fell') };
    },
    fell(r) { ferdig({}, 'Terminé', 'La frise est', ''); S.k.d = r.d; } },

  sant: { n: 'Le dernier en lice', ik: 'boble', t: 'Quiz', min: 3, regel: 'L’un de vous reçoit une affirmation étrange et la lit sans connaître la réponse. Pouce en l’air pour vrai, pouce en bas pour n’importe quoi. En cas d’erreur, c’est l’élimination.', turer: () => 1,
    start(r) { r.inne = spiller(); r.nr = 0; R.sant.nytt(r); },
    nytt(r) { r.q = trekk('pastand', PASTAND); r.feil = []; r.sk = {}; r.m = undefined; r.nr++; r.vist = false; r.steg = 0; const l = spiller(), m = K.kode ? mobile(l) : l, k = (m.length ? m : l).filter(n => n !== r.les); r.les = tilf(k.length ? k : l); },
    vis(r) {
      r.alt = ['Vrai', 'N’importe quoi'];
      const hod = `<div class="qtopp"><span>${ik('folk', 20)}${r.inne.length} en lice</span><span>Affirmation ${r.nr} sur 5 au maximum</span></div>`, inne = r.inne.filter(n => !r.feil.includes(n)), slutt = r.vist && (inne.length === 1 || r.nr >= 5), rett = r.vist ? (r.q[1] ? 0 : 1) : undefined;
      if (!r.steg) { const har = K.kode && mobile([r.les]).length; return { bg: 'gardin lys', midt: hod + `<div class="hohvem">${segl(r.les, 96)}<div><small>${har ? 'Lit sur son propre téléphone' : 'Donnez le téléphone à'}</small><b class="g">${E(r.les)}</b></div></div>` + (har ? P('Tous les autres écoutent.', '') : `<div class="hosp">${P('Lisez ceci à voix haute. Personne ne connaît la réponse, vous non plus.', '')}${H(E(r.q[0]), 'h storq')}</div>`), fot: knapp(har ? `${E(r.les)} a lu, on continue` : 'C’est lu ! Posez le téléphone sur la table', 'steg', 1, har ? 'o' : '') }; }
      const res = r.vist ? (r.q[2] ? P(E(r.q[2])) : '') + P(r.feil.length === r.inne.length ? 'Tout le monde s’est trompé, donc tout le monde reste.' : r.feil.length ? `Éliminé : ${E(r.feil.join(', '))}` : 'Tout le monde est encore là.', 'b') : '', nk = knapp(slutt ? inne.length === 1 ? `${E(inne[0])} a gagné la manche` : 'Donner les points' : 'Affirmation suivante', 'fell');
      if (enM()) return { bg: 'gardin lys', midt: hod + H(E(r.q[0]), 'h liten') + svarknapper(r, rett) + res, fot: r.vist ? nk : svarlinje(r) };
      const uten = r.inne.filter(n => !mobile([n]).length); return { bg: 'gardin lys', midt: hod + H(E(r.q[0])) + (r.vist ? tommel('', rett) + res + (uten.length ? `<div class="b">Quelqu’un sans téléphone s’est-il trompé ?</div><div class="chips">${uten.map(n => chip(E(n), r.feil.includes(n), 'santFeil', n)).join('')}</div>` : '') : svarer(r)), fot: r.vist ? nk : knapp('Voir la réponse', 'santVis') };
    },
    fell(r) {
      const igjen = r.inne.filter(n => !r.feil.includes(n)); if (igjen.length) r.inne = igjen;
      if (r.inne.length > 1 && r.nr < 5) { klubbe(); if (!igjen.length) r.alle = true; R.sant.nytt(r); return; }
      const d = {}; const v = r.inne.length === 1 ? 3 : 1; r.inne.forEach(n => { const i = sideAv(n).id; d[i] = (d[i] || 0) + v; });
      ferdig(d, r.inne.length === 1 ? r.inne[0] : r.inne.length + ' en lice', r.inne.length === 1 ? 'En lice jusqu’au bout :' : 'Après cinq affirmations', r.inne.length === 1 ? 'Trois points' : r.inne.join(', '));
    } },

  hvem: { n: 'Qui de nous ?', ik: 'folk', t: 'Convivial', min: 3, regel: 'Tout le monde vote en secret pour la personne à qui la question va le mieux. La plus citée se retrouve dans un panneau de fête foraine, la tête dans le trou.', turer: () => 4,
    start(r) { r.steg = 0; const l = ROLLER.flatMap(x => x[2].map(q => [x[0], x[1], q])), k = trekk('roller', l.filter(x => x[0] !== r.br), x => hash(x[2])); r.br = k[0]; r.nv = k[1]; r.q = k[2]; r.hvem = undefined; r.pek = []; r.st = {}; },
    alle: () => S.dommer ? [...flettet(), S.dommer] : flettet(),
    vis(r) {
      if (!r.steg) return stemV(r, r.q, R.hvem.alle());
      return { bg: 'floyel', midt: brettV(r.br, r.hvem) + H(E(r.nv.replace('{n}', r.hvem)), 'h liten') + (r.pek.length ? `<div><div class="b" style="margin-bottom:8px">${r.likt ? 'Égalité, le tribunal a donc tiré au sort. Étaient d’accord :' : `Ont voté pour ${E(r.hvem)} :`}</div><div class="benk">${r.pek.map(n => `<div class="sitter">${segl(n, 46)}<span>${E(n)}</span></div>`).join('')}</div></div>` : P('Tout le monde a voté pour quelqu’un de différent, le tribunal a donc tiré au sort. Aucun point.', 'b')), fot: knapp(r.pek.length ? 'Donner les points' : 'Continuer', 'fell') };
    },
    fell(r) { const d = perSp(r.pek); if (r.hvem !== '-') album({ br: r.br, n: r.hvem, t: r.nv.replace('{n}', r.hvem), u: r.q }); ferdig(d, r.hvem === '-' ? 'Égalité' : r.hvem, 'Le tribunal a parlé', r.q); } },

  hint: { n: 'L’échelle des indices', ik: 'fjell', t: 'Quiz', min: 2, regel: 'Les indices s’affichent un par un. Écrivez la réponse dès que vous la savez. Vous avez quatre essais, et une réponse rapide rapporte le plus. Tout le monde peut marquer.', turer: () => 3,
    start(r) { r.q = trekk('hint', HINT); r.h = 1; r.los = {}; r.fs = {}; r.hn = null; r.ht = ''; r.hf = null; delete r.slutt; if (K.kode) klokkeStart(r, 20); },
    vis(r) {
      const p = 6 - r.h, igjen = n => HFORS - (r.fs[n] || 0), kan = spiller().filter(n => !r.los[n] && igjen(n) > 0);
      if (r.hn) return { bg: 'gardin lys', midt: `<div class="hohvem">${segl(r.hn, 84)}<div><small>Encore ${igjen(r.hn)} ${igjen(r.hn) === 1 ? 'essai' : 'essais'}, ça vaut ${p} points</small><b class="g">${E(r.hn)}</b></div></div>` + `<div><label for="ho">Écrivez la réponse. Ne la montrez pas aux autres !</label><input type="text" id="ho" class="hoinp" data-i="hi" data-v="hi" data-enter="hiSjekk" maxlength="40" autocomplete="off" autocapitalize="off" enterkeyhint="done" value="${E(r.ht)}"></div>` + hintL(r.q[1], r.h), fot: knapp('Envoyer la réponse', 'hiSjekk') + `<button class="lenke lys2" ${a('hiAv')}>Revenir sans répondre</button>` };
      return { bg: 'gardin lys', midt: (K.kode ? ur(r) : '') + H('Qui ou que suis-je ?', 'h liten') + hintL(r.q[1], r.h) + (S.dommer ? fasitVis({ a: r.q[0] }) : ''),
        fot: (r.hf ? `<div class="hofeil ${r.hf.ok ? 'ok' : ''}">${segl(r.hf.n, 34)}<span>${r.hf.ok ? `<b>Juste !</b> ${E(r.hf.n)} gagne ${r.hf.ok} ${/^[-−]?1$/.test(String(r.hf.ok).trim()) ? 'point' : 'points'}` : `<b>Pas juste.</b> ${E(r.hf.n)} a encore ${igjen(r.hf.n)} ${/^[-−]?1$/.test(String(igjen(r.hf.n)).trim()) ? 'essai' : 'essais'}`}</span></div>` : '') + `<div class="svl"><div class="b">${K.kode ? 'Écrivez sur votre téléphone. Pas de téléphone ? Touchez votre nom.' : 'Vous savez ? Touchez votre nom et écrivez.'}</div><div class="svr">${spiller().map(n => `<button class="${r.los[n] ? 'har' : ''}" ${kan.includes(n) ? '' : 'disabled'} ${a('hiHvem', n)}>${segl(n, 50)}<span>${r.los[n] ? (hemP() ? 'C’est trouvé' : '+' + r.los[n]) : kan.includes(n) ? E(n) : 'Plus d’essais'}</span></button>`).join('')}</div></div>` + (r.h < 5 ? knapp(`Indice suivant, la réponse vaudra ${p - 1}`, 'hintNeste', undefined, 'o') : knapp('Voir la réponse', 'fell', undefined, 'o')) };
    },
    tid(r) { delete r.slutt; A.hintNeste(); },
    fell(r) { delete r.slutt; const d = {}, N = Object.keys(r.los); for (const n of N) { const s = sideAv(n); d[s.id] = Math.max(d[s.id] || 0, r.los[n]); } for (const id in d) side(id).rett++; r.pek = N; ferdig(d, r.q[0], 'La bonne réponse est', N.length ? N.map(n => `${n} à l’indice ${6 - r.los[n]}`).join(', ') : 'Personne n’a trouvé.'); } },

  felles: { n: 'Quel est le lien ?', ik: 'nokkel', t: 'Quiz', min: 2, regel: 'Quatre choses ont un point commun. ‹La première équipe|La première personne› à trouver le bon lien gagne deux points.', turer: () => 3,
    start(r) { r.steg = 0; r.q = trekk('felles', FELLES); r.hvem = undefined; },
    vis: r => hoytV(r),
    fell(r) { if (r.hvem !== '-') side(r.hvem).rett++; ferdig(r.hvem === '-' ? {} : { [r.hvem]: 2 }, r.q[1], 'Leur point commun', ''); } },

  omvendt: { n: 'Le quiz à l’envers', ik: 'sitat', t: 'Quiz et convivial', min: 3, regel: 'Vous recevez la réponse et inventez la question. La plus drôle gagne.', turer: () => 3,
    start(r) { r.q = trekk('omvendt', OMVENDT); r.hvem = undefined; },
    vis(r) { return { bg: 'floyel', midt: P('La réponse est') + H(E(r.q), 'stor') + P('Quelle était la question ? Touchez l’auteur de la meilleure.', '') + spvalg('hvem', r.hvem), fot: halv('Donner les points', 'fell', r.hvem === undefined), halv: 1 }; },
    fell(r) { ferdig({ [sideAv(r.hvem).id]: 2 }, r.hvem, 'La meilleure question vient de', 'La réponse était : ' + r.q); } },

  ekspert: { n: 'La chaise d’expert', ik: 'krone', t: 'Quiz', min: 2, regel: 'Tout le monde passe une fois sur la chaise. Choisissez votre thème et répondez au même nombre de questions que les autres. Douze secondes par question.', turer: () => 1,
    start(r) { r.steg = 0; r.kø = lag() ? S.sider.map(s => nesteSp(s)) : stokk(spiller()); r.i = 0; r.per = r.kø.length > 6 ? 2 : 3; r.ps = {}; r.brukt = []; r.omg = 0; R.ekspert.ny(r); },
    ny(r) { r.sp = r.kø[r.i]; r.nr = 0; r.tema = null; r.steg = 0; r.forsl = stokk(TEMAER.filter(t => !r.brukt.includes(t) && (t === 'Maths' || (ETTER[t] || []).filter(q => q[5]).length > 9))).slice(0, 10); delete r.slutt; },
    vis(r) {
      const hod = `<div class="hohvem">${segl(r.sp, 70)}<div><small>Sur la chaise d’expert, ${r.i + 1} sur ${r.kø.length}</small><b class="g">${E(r.sp)}</b></div></div>`, egen = K.kode && mobile([r.sp]).length;
      if (!r.steg) return { bg: 'gardin lys', midt: hod + H('Choisissez le thème que vous connaissez le mieux', 'h liten') + `<div class="rute">${r.forsl.map(t => `<button class="valg" ${a('eTema', t)}>${E(t)}</button>`).join('')}</div>`, fot: `<button class="lenke lys2" ${a('eAndre')}>Voir d’autres thèmes</button>` };
      return { bg: 'gardin lys', midt: `<div class="qtopp"><span>${segl(r.sp, 30)}${E(r.sp)}, ${E(r.tema)}</span><span>${r.nr} sur ${r.per}</span></div>` + (r.steg === 1 ? ur(r) : '') + (r.q.fl ? flagg(r.q.fl, 'stor2') : '') + H(E(r.q.q), 'h liten') + brikker(r, r.steg === 2 ? r.alt.indexOf(r.q.a) : undefined, r.steg === 2 || egen ? undefined : 'hurtSv') + (r.steg === 2 ? P(r.ok ? 'Juste !' : r.sv1 === undefined ? 'Temps écoulé.' : 'Faux.', 'b') : '') };
    },
    nytt(r) { r.nr++; r.omg++; r.steg = 1; r.sv1 = undefined; r.ok = false; r.q = trekkQuiz({ tema: r.tema, valg: true, niva: r.nr }); if (!r.q.gale) r.q = trekkQuiz({ valg: true }); r.alt = stokk([r.q.a, ...r.q.gale]); klokkeStart(r, 12); },
    tid(r) { if (r.steg === 1) { r.ok = r.sv1 !== undefined && r.alt[r.sv1] === r.q.a; if (r.ok) { const s = sideAv(r.sp); r.ps[s.id] = (r.ps[s.id] || 0) + 1; tone(660, 0, .12, .25); tone(880, .1, .18, .25); } else gong(); r.steg = 2; klokkeStart(r, 2.6); return; }
      if (r.nr < r.per) { R.ekspert.nytt(r); return; } r.i++; if (r.i < r.kø.length) R.ekspert.ny(r); else hurtFerdig(r, 'L’expert de la soirée est'); }, fell(r) { hurtFerdig(r, 'L’expert de la soirée est'); } },

  lyn: { n: 'La manche éclair', ik: 'lyn', t: 'Quiz', min: 2, regel: 'Dix questions rapides sur tous les écrans en même temps. Vous n’avez que six secondes par question, et la suivante arrive toute seule.', turer: () => 1,
    start(r) { r.steg = 0; r.nr = 0; r.ps = {}; r.alleM = !!K.kode; delete r.slutt; },
    vis(r) {
      if (!r.steg) return { bg: 'gardin lys', midt: H('Dix questions, six secondes', 'stor') + P(K.kode ? 'Tout le monde répond sur son téléphone. Deux bonnes réponses valent un point.' : 'Touchez votre profil, puis la réponse. La première bonne réponse gagne la question. Deux valent un point.', '') + skive('Démarrer', 'klokke', 6) };
      const sit = spiller(), m = r.m; return { bg: 'gardin lys', midt: `<div class="qtopp"><span>${ik('lyn', 20)}Question ${r.nr} sur 10</span><span>${S.sider.map(x => r.ps[x.id] || 0).join(' – ').slice(0, 24)}</span></div>` + (r.steg === 1 ? ur(r) : '') + (r.q.fl ? flagg(r.q.fl) : '') + H(E(r.q.q), 'h liten') + brikker(r, r.steg === 2 ? r.alt.indexOf(r.q.a) : undefined, r.steg === 2 || K.kode ? undefined : 'hurtSv') + (r.steg === 2 ? P(r.tok ? `${E(r.tok)} la gagne !` : K.kode ? `${r.rette?.length || 0} avait juste` : 'Personne ne l’a eue.', 'b') : ''),
        fot: K.kode ? (r.steg === 1 ? svarer(r) : '') : `<div class="svl"><div class="b">${r.steg === 2 ? '&nbsp;' : m ? `${E(m)}, touchez la réponse !` : 'Touchez d’abord votre nom !'}</div><div class="svr">${sit.map(n => `<button aria-pressed="${n === m}" ${r.sk[n] !== undefined || r.steg === 2 ? 'disabled' : ''} ${a('hurtM', n)}>${segl(n, 50)}<span>${E(n)}</span></button>`).join('')}</div></div>` };
    },
    nytt(r) { r.nr++; r.steg = 1; r.sk = {}; r.m = r.tok = undefined; r.rette = []; do r.q = trekkQuiz({ niva: nivFor('lyn'), kort: true, valg: true }); while (!r.q.gale); r.alt = stokk([r.q.a, ...r.q.gale]); klokkeStart(r, K.kode ? 6 : 8); },
    tid(r) { if (r.steg === 1) { if (K.kode) { const sv = svarene(r); r.rette = spiller().filter(n => sv[n] !== undefined && r.alt[sv[n]] === r.q.a); } if (r.rette.length) hurtSide(r, r.rette); r.steg = 2; r.m = undefined; tone(r.rette.length ? 660 : 200, 0, .14, .25); klokkeStart(r, 2.2); return; } if (r.nr < 10) R.lyn.nytt(r); else hurtFerdig(r, 'L’éclair du tribunal'); },
    fell(r) { hurtFerdig(r, 'L’éclair du tribunal'); } },

  forklar: { n: 'L’expliquer mal', ik: 'boble', t: 'Convivial', min: 3, regel: 'Décrivez un film, une chanson ou une personne aussi mal que possible. Les autres en devinent un maximum en 45 secondes.', turer: () => S.sider.length,
    start(r) { r.steg = 0; r.sp = nesteSp(aktiv(r)); r.n = 0; },
    vis(r) { if (!r.steg) return { bg: 'floyel', midt: P('Donnez le téléphone à') + H(E(r.sp), 'stor') + P(r.id === 'lyd' ? 'Faites le bruit du mot pendant que les adversaires font du vacarme. Les mots sont interdits.' : 'Expliquez mal, mais ne dites pas le nom. ' + (lag() ? 'Votre équipe devine.' : 'Tout le monde devine.'), '') + skive('Démarrer', 'klokke', 45) };
      return { bg: 'papir', midt: ur(r) + P(`Seulement ${E(r.sp)} regarde l’écran`) + `<div style="flex:1 0 auto;display:flex;align-items:center">${H(E(r.q), 'stor')}</div>` + P(`${r.n} devinés`), fot: `<div class="to"><button class="k o diger" ${a('kort', 0)}>Passer</button><button class="k diger" ${a('kort', 1)}>Deviné</button></div>` }; },
    nytt(r) { r.q = r.id === 'lyd' ? trekk('lyd', LYD) : trekk('forklar', FORKLAR); },
    tid(r) { ferdig({ [aktiv(r).id]: r.n }, r.n === 0 ? 'Personne' : r.n + ' devinés', r.sp + ' a eu', ''); } },

  lop: { n: 'Courez à la réponse', ik: 'flagg', t: 'Quiz et mouvement', fys: 1, min: 2, regel: 'Chaque coin de la pièce est une réponse. Mettez-vous dans le bon coin avant la fin du temps.', turer: () => 3,
    start(r) { r.steg = 0; r.q = trekkQuiz({ valg: true, niva: nivFor('lop'), kort: true }); r.alt = stokk([r.q.a, ...r.q.gale]); r.pek = []; r.sk = {}; r.m = undefined; delete r.slutt; },
    vis(r) {
      if (r.steg === 2) return { bg: 'floyel', midt: P('Le bon coin était') + H(E(r.q.a), 'stor') + P('Touchez toutes les personnes bien placées.', '') + spvalg('pek', r.pek), fot: knapp('Donner les points', 'fell') };
      const f = r.steg === 1, bg = ['#8E1226', '#17614A', '#24478A', '#8A421C'];
      return { bg: 'floyel', midt: `<div style="padding:0 24px 14px">${H(E(r.q.q), 'h liten')}${r.q.fl ? flagg(r.q.fl, 'liten') : ''}</div><div class="hj">${r.alt.map((t, i) => `<div class="${f ? (t === r.q.a ? 'rett' : 'galt') : ''}" style="background:${bg[i]}"><span class="g">${'ABCD'[i]}</span><span>${E(t)}</span></div>`).join('')}${skive(f ? 'ABCD'[r.alt.indexOf(r.q.a)] : r.slutt ? '<b id="ur" style="font-weight:400">10</b>' : 'Courez !', f ? 'steg' : 'klokke', f ? 2 : 10, '', !!r.slutt)}</div>`, fri: 1, fot: f ? knapp('Qui était bien placé ?', 'steg', 2) : '' };
    },
    nytt() {}, tid(r) { delete r.slutt; r.steg = 1; gong(); },
    fell(r) { const d = perSp(r.pek); new Set(r.pek.map(n => sideAv(n))).forEach(s => s.rett++); ferdig(d, r.q.a, 'La bonne réponse est', r.q.om); } },

  hent: { n: 'La pièce à conviction', ik: 'pose', t: 'Quiz et mouvement', fys: 1, min: 2, regel: 'La réponse est un objet de la maison. ‹La première équipe|La première personne› à le rapporter gagne deux points.', turer: () => 3,
    start(r) { r.q = trekk('hent', HENT); r.hvem = undefined; r.vist = false; },
    vis(r) { return { bg: 'papir', midt: hem() + H(E(r.q[0])) + fasit(r.q[1]) + `<div class="b">Qui a rapporté la preuve en premier ?</div>` + sidevalg('hvem', r.hvem) + valg('Personne', r.hvem === '-', 'hvem', '-'), fot: halv('Donner les points', 'fell', r.hvem === undefined), halv: 1 }; },
    fell(r) { ferdig(r.hvem === '-' ? {} : { [r.hvem]: 2 }, r.q[1], 'La preuve était', ''); } },

  hviske: { n: 'Le téléphone arabe', ik: 'boble', t: 'Quiz et mouvement', fys: 1, min: 6, bareLag: 1, regel: 'La question se chuchote d’une personne à l’autre, et la dernière répond à ce qui est arrivé jusqu’à elle.', turer: () => S.sider.length,
    start(r) { r.steg = 0; r.q = trekk('hviske', HVISKE); r.rf = {}; },
    vis(r) { const s = aktiv(r);
      if (!r.steg) return { bg: 'floyel', midt: P('Mettez-vous en file') + H(E(s.n), 'stor') + P(`${E(s.folk[0])} lit d’abord et chuchote au suivant. ${E(s.folk.at(-1))} répond à voix haute.`, '') + skive('Voir<br>la question', 'steg', 1) };
      if (r.steg === 1) return { bg: 'papir', midt: `<div class="hem">${I.oye}<span>Seulement pour ${E(s.folk[0])}</span></div>` + H(E(r.q[0])) + P('Lisez-la une fois. Chuchotez-la une fois.'), fot: knapp('La dernière personne a répondu', 'steg', 2) };
      return { bg: 'floyel', midt: P('Fasit') + H(E(r.q[1]), 'stor') + P(E(r.q[0]), '') + `<div class="to">${valg('Juste', r.rf.x === 1, 'rf', 'x:1')}${valg('Faux', r.rf.x === 0, 'rf', 'x:0')}</div>`, fot: halv('Donner les points', 'fell', r.rf.x === undefined), halv: 1 }; },
    fell(r) { ferdig(r.rf.x ? { [aktiv(r).id]: 3 } : {}, r.q[1], 'La bonne réponse est', ''); } },

  lyd: { n: 'Le mur du son', ik: 'note', t: 'Mouvement et convivial', fys: 1, min: 4, regel: 'Faites le bruit du mot sur la carte pendant que les adversaires font du vacarme. Un point par mot deviné en 45 secondes.', turer: () => S.sider.length,
    start(r) { R.forklar.start(r); }, vis: r => R.forklar.vis(r), nytt(r) { R.forklar.nytt(r); }, tid(r) { R.forklar.tid(r); } },

  gjor: { n: 'Faire ou savoir', ik: 'terning', t: 'Un peu de tout', fys: 1, min: 3, regel: 'Choisissez une question difficile ou un défi. Les adversaires devinent si vous allez réussir.', turer: () => Math.max(2, S.sider.length),
    start(r) { r.steg = 0; r.sp = nesteSp(aktiv(r)); r.tro = {}; r.vist = false; },
    vis(r) { const andre = S.sider.filter(s => s !== aktiv(r));
      if (!r.steg) return { bg: 'floyel', midt: P('C’est au tour de') + H(E(r.sp), 'stor') + P('Trois points en cas de réussite.', ''), fot: `<div class="to"><button class="k o diger" ${a('gjor', 0)}>Savoir</button><button class="k diger" ${a('gjor', 1)}>Faire</button></div>` };
      const alle = andre.every(s => r.tro[s.id] !== undefined);
      return { bg: 'floyel', midt: P(E(r.sp) + (r.gjor ? ' doit' : ' doit répondre')) + (r.gjor ? H(E(r.q)) : Q(r.q)) + (r.steg === 2 ? `<div class="fasit" style="background:var(--messing);color:var(--mork)"><div class="g">${E(r.q.a)}</div>${r.q.om ? `<div class="sm">${E(r.q.om)}</div>` : ''}</div>` : '') + `<div class="b">Est-ce que ${E(r.sp)} va réussir ?</div><div>${andre.map(s => `<div class="rf" style="border-color:rgba(251,244,243,.2)"><span class="f">${nv(s)}</span>${chip('Oui', r.tro[s.id] === 1, 'tro', s.id + ':1')}${chip('Non', r.tro[s.id] === 0, 'tro', s.id + ':0')}</div>`).join('')}</div>`,
        fot: !alle ? P('Tout le monde doit d’abord deviner.', 'dus') : !r.gjor && r.steg === 1 ? knapp('Voir la solution', 'steg', 2) : `<div class="to"><button class="k o diger" ${a('utfall', 0)}>Raté</button><button class="k diger" ${a('utfall', 1)}>Réussi</button></div>` }; },
    utfall(r, ok) { const s = aktiv(r), d = {}; if (ok) { d[s.id] = 3; if (!r.gjor) s.rett++; } S.sider.forEach(x => { if (x !== s && r.tro[x.id] === ok) d[x.id] = 1; }); ferdig(d, ok ? 'Réussi' : 'Raté', r.sp, r.gjor ? r.q : 'La réponse était ' + r.q.a); } },

  kjenner: { n: 'Tu me connais ?', ik: 'hjerte', t: 'Quiz et convivial', min: 3, regel: 'L’un de vous répond en secret à une question personnelle. Les autres devinent la réponse.', turer: () => 3,
    start(r) { r.sp = nesteSp(aktiv(r)); r.q = trekkSos('kjenner'); r.pek = []; },
    vis(r) { return { bg: 'floyel', midt: P(`${E(r.sp)} ${S.dommer ? 'chuchote la réponse au juge' : 'écrit la réponse sur un papier'}`) + H(E(r.q)) + P('Tout le monde devine à voix haute. Touchez qui avait juste.', '') + spvalg('pek', r.pek, flettet().filter(n => n !== r.sp)), fot: halv('Donner les points', 'fell'), halv: 1 }; },
    fell(r) { const d = perSp(r.pek); ferdig(d, r.pek.length ? r.pek.length + ' avait juste' : 'Personne n’avait juste', `Qui connaît ${r.sp} ?`, r.q); } },

  kaos: { n: 'La manche du chaos', ik: 'konfetti', t: 'Un peu de tout', fys: 1, min: 3, regel: 'Six cartes en deux minutes. Des questions, des missions et des défis, et personne ne sait ce qui vient. Deux points par carte.', turer: () => 1,
    start(r) { r.steg = 0; r.nr = 0; r.d = {}; },
    vis(r) { if (!r.steg) return { bg: 'floyel', midt: H('Personne ne sait ce qui vient', 'stor') + P('Lisez la carte. Touchez la première personne qui réussit.', '') + skive('Démarrer', 'klokke', 120) };
      const k = r.kort; return { bg: 'papir', midt: ur(r) + P(`Carte ${r.nr} sur 6, ${k.t}`) + H(E(k.q)) + (k.fl ? flagg(k.fl) : '') + (k.a ? (S.dommer || r.vist ? `<div class="fasit"><div class="g">${E(k.a)}</div></div>` : `<button class="k o" ${a('visFasit')}>Voir la solution</button>`) : P(E(k.om))), fot: `<div class="b">Qui a gagné la carte ?</div>` + sidevalg('kaos') + knapp('Personne', 'kaos', '-', 'o') }; },
    nytt(r) { r.nr++; if (r.nr > 6) { R.kaos.tid(r); return; } const t = r.nr % 3; if (t === 1) { const q = trekkQuiz({ niva: 1, kort: true }); r.kort = { t: 'question', q: q.q, a: q.a, fl: q.fl }; } else if (t === 2) r.kort = { t: 'objet à rapporter', q: 'Le premier à rapporter ceci : ' + tilf(SKATT), om: 'Courez !' }; else r.kort = { t: 'défi', q: trekk('kaosU', KAOSU), om: 'La première personne qui réussit gagne la carte.' }; },
    tid(r) { const d = r.d; const vant = Object.entries(d).sort((x, y) => y[1] - x[1])[0]; ferdig(d, vant ? side(vant[0]).n : 'Personne', 'Le chaos est remporté par', ''); } },

  jury: { n: 'Le jury', ik: 'vekt', t: 'Quiz', min: 2, regel: 'Une question, quatre réponses. Tout le monde répond en même temps, impossible de copier.', turer: () => 5,
    start(r) { r.steg = 0; r.q = trekkQuiz({ valg: true, niva: nivFor('jury') }); r.alt = stokk([r.q.a, ...r.q.gale]); r.pek = []; r.sk = {}; r.m = undefined; delete r.slutt; },
    vis(r) {
      if (enM()) return { bg: 'gardin lys', midt: P(nivT(r.q), 'dus sm') + (r.q.fl ? flagg(r.q.fl, 'stor2') : '') + H(E(r.q.q), r.steg || r.q.q.length > 60 ? 'h liten' : 'h') + svarknapper(r, r.steg ? r.alt.indexOf(r.q.a) : undefined) + (r.steg ? (r.q.om ? P(E(r.q.om)) : '') + fikk(r.res || {}) : ''), fot: r.steg ? knapp(r.t + 1 < r.turer ? 'Question suivante' : 'Voir les scores', 'nesteM') : svarlinje(r) };
      if (!r.steg) return { bg: 'floyel', midt: `<div>${P(nivT(r.q), 'dus sm')}${H(E(r.q.q), r.q.q.length > 60 ? 'h liten' : 'h')}</div>${slikStripe(r)}` + (r.q.fl ? flagg(r.q.fl, 'stor2') : '') + brikker(r) + (r.slutt ? `<div class="nv" style="justify-content:center"><span class="ur" id="ur" role="timer">20</span><span class="dus sm">${svarTekst(r)}</span></div>` : ''), fot: halv(r.slutt || !K.kode ? 'Voir la réponse' : 'Lancer le chrono', r.slutt || !K.kode ? 'juryVis' : 'klokke', false, 20), halv: 1 };
      return { bg: 'floyel', midt: P('La bonne réponse est') + H(E(r.q.a)) + (r.q.fl ? flagg(r.q.fl, 'liten') : '') + (r.q.om ? P(E(r.q.om)) : '') + brikker(r, r.alt.indexOf(r.q.a)) + P('Touchez toutes les personnes qui avaient juste.', 'b') + spvalg('pek', r.pek), fot: knapp('Donner les points', 'fell') };
    },
    nytt() {}, tid(r) { A.juryVis(); },
    fell(r) { const d = perSp(r.pek, 2); const f = r.rask && r.pek.includes(r.rask) ? r.rask : null; if (f) d[sideAv(f).id] = (d[sideAv(f).id] || 0) + 1; new Set(r.pek.map(sideAv)).forEach(s => s.rett++); ferdig(d, r.q.a, 'La bonne réponse est', f ? `${f} a été le plus rapide et gagne un point de plus.` : r.pek.length ? r.pek.join(', ') : 'Personne n’avait juste.'); } },

  vitnet: { n: 'Le témoin', ik: 'smil', t: 'Convivial', min: 3, regel: 'Une personne est à la barre et choisit en secret ce qu’elle ferait. Les autres devinent dans l’appli. Sûrs de vous ? Jouez votre joker pour doubler les points.', turer: () => Math.min(6, Math.max(3, alleSp().length)),
    start(r) { r.steg = 0; r.sp = nesteSp(aktiv(r)); const k = trekkSos('vitnet'); r.q = medNavn(k[0], r.sp); r.alt = k[1].map(x => medNavn(x, r.sp)); r.rett = r.v0 = r.m = undefined; r.sk = {}; r.pek = []; r.jok = []; },
    vis(r) {
      const andre = flettet().filter(n => n !== r.sp), kan = andre.filter(n => !S.joker.includes(n)), har = K.kode && mobile([r.sp]).length, hod = `<div class="hohvem">${segl(r.sp, 70)}<div><small>À la barre</small><b class="g">${E(r.sp)}</b></div></div>`, klar = r.v0 !== undefined || svarene(r)[r.sp] !== undefined;
      if (!r.steg && !har) return { bg: 'gardin lys', midt: hod + P(`Donnez le téléphone à ${E(r.sp)}. Personne d’autre ne doit regarder.`, 'b') + H(E(r.q), 'h liten') + brikker(r, undefined, 'vitneV') };
      const jok = kan.length && r.steg < 2 ? `<details class="tilp"><summary>${ik('stjerne', 22)}<span><b>Jouer le joker${r.jok.length ? ': ' + E(r.jok.join(', ')) : ''}</b><small>Juste compte double, faux ne coûte rien</small></span>${I.pil}</summary><div class="chips">${kan.map(n => chip(E(n), r.jok.includes(n), 'jok', n)).join('')}</div></details>` : '';
      if (r.steg < 2 && enM()) return { bg: 'gardin lys', midt: P(`Quel a été le choix de ${E(r.sp)} ?`) + H(E(r.q), 'h liten') + svarknapper(r) + jok, fot: svarlinje(r) };
      if (r.steg < 2) return { bg: 'gardin lys', midt: hod + H(E(r.q), 'h liten') + brikker(r) + svarer(r) + jok, fot: knapp(klar ? 'Voir la réponse' : `On attend ${E(r.sp)}`, 'visM', undefined, '', !klar) };
      return { bg: 'floyel', midt: P(`${E(r.sp)} a choisi`) + H(E(r.alt[r.rett])) + brikker(r, r.rett) + P(r.pek.length ? `${E(r.pek.join(', '))} a bien deviné.` : 'Personne n’a bien deviné.', 'b') + (K.kode ? P('Pas de téléphone ? Touchez qui a bien deviné.', 'sm') + `<div class="chips">${andre.filter(n => !mobile([n]).length).map(n => chip(E(n), r.pek.includes(n), 'pek', n)).join('')}</div>` : ''), fot: knapp('Donner les points', 'fell') };
    },
    fell(r) { const d = perSp(r.pek, 1, r.jok); S.joker.push(...r.jok); if (r.pek.length) { const i = sideAv(r.sp).id; d[i] = (d[i] || 0) + 1; } ferdig(d, r.alt[r.rett], r.sp + ' choisirait', r.pek.length ? r.pek.join(', ') + ' connaît le témoin.' : 'Personne ne connaît le témoin.'); } },

  tegner: { n: 'Le dessinateur d’audience', ik: 'blyant', t: 'Convivial', min: 3, regel: 'Les caméras sont interdites au tribunal. Dessinez l’un des autres au doigt en 60 secondes, dans un rôle très particulier. Les autres devinent qui c’est.', turer: () => S.sider.length,
    start(r) { r.steg = 0; r.sp = nesteSp(aktiv(r)); r.maal = tilf(R.hvem.alle().filter(n => n !== r.sp)); r.rolle = trekkSos('rolle'); r.strek = []; r.farge = 0; r.pek = []; r.vist = false; delete r.slutt; },
    vis(r) {
      if (!r.steg) return { bg: 'gardin', midt: P('Le dessinateur du jour est') + H(E(r.sp), 'stor') + `<div style="align-self:center">${segl(r.sp, 96)}</div>` + P('Passez-lui le téléphone. Personne d’autre ne doit voir la mission.', ''), fot: halv('Voir<br>la mission', 'steg', false, 1), halv: 1 };
      if (r.steg === 1) return { bg: 'papir', midt: `<div class="hem">${I.oye}<span>Seulement pour ${E(r.sp)}</span></div>` + P('Dessine') + H(E(r.maal), 'stor') + P(/^$/.test(r.rolle) ? E(r.rolle) : 'en ' + E(r.rolle), 'g h liten') + P('N’écrivez pas le nom. Les autres doivent deviner qui vous dessinez.'), fot: knapp('Commencer à dessiner', 'klokke', 60) };
      if (r.steg === 2) return { bg: 'papir', topp0: 1, midt: `<div class="nv" style="justify-content:space-between"><span class="sm b">${E(r.maal)} ${/^$/.test(r.rolle) ? E(r.rolle) : 'en ' + E(r.rolle)}</span><span class="ur" id="ur" role="timer">60</span></div><canvas id="ark" class="lerret" aria-label="Zone de dessin"></canvas><div class="nv" style="justify-content:space-between"><div class="nv" style="gap:4px">${PENN.slice(0, 5).map((c, i) => `<button class="penn" aria-label="Couleur ${i + 1}" aria-pressed="${r.farge === i}" style="--c:${c}" ${a('penn', i)}></button>`).join('')}</div><button class="chip" ${a('angre')}>Annuler</button></div>`, fot: knapp('Terminé', 'tegnFerdig') };
      return { bg: 'floyel', midt: P(`Dessiné par ${E(r.sp)}`) + `<div class="ramme"><canvas id="vis" class="lerret"></canvas></div>` + (r.vist ? H(`${E(r.maal)}, ${E(r.rolle)}`, 'h liten') + P('Touchez qui a bien deviné.', 'b') + spvalg('pek', r.pek, flettet().filter(n => n !== r.sp)) : H('Qui est-ce ?')), fot: r.vist ? knapp('Donner les points', 'fell') : knapp('Voir qui c’est', 'visFasit') };
    },
    nytt() {}, tid(r) { A.tegnFerdig(); },
    fell(r) { const d = perSp(r.pek); if (r.pek.length) { const i = sideAv(r.sp).id; d[i] = (d[i] || 0) + 2; } S.tegn.push({ t: r.sp, m: r.maal, r: r.rolle, s: pakk(r.strek, 2600) }); ferdig(d, r.maal, 'Le dessin montrait', r.pek.length ? `L’artiste gagne deux points.` : 'Personne n’a reconnu l’œuvre.'); } },

  fange: { n: 'La photo d’identité judiciaire', ik: 'kamera', t: 'Convivial', min: 3, regel: 'Tout le monde reçoit la même mission et prend un selfie. L’un de vous choisit la meilleure photo de police.', turer: () => 3,
    start(r) { r.steg = 0; r.sp = nesteSp(aktiv(r)); r.q = trekkSos('fange'); nyBid(r); r.teg = spiller().filter(n => n !== r.sp); },
    vis(r) {
      if (r.steg === 2) return bidVegg(r, r.sp, r.q);
      const klar = r.teg.filter(n => r.bid[n]).length, rute = `<div class="vegg ${r.teg.length > 4 ? 'mange' : ''}">${r.teg.map(n => bidFoto(r, n)).join('')}</div>`;
      if (K.kode && !r.steg && mobile(r.teg).length > 1) return { bg: 'gardin lys', midt: P('Imaginez ceci et prenez un selfie') + H(E(r.q)) + P(`${E(r.sp)} choisit ensuite la meilleure photo.`), fot: knapp('Lancer la séance photo', 'klokke', 60) };
      return { bg: 'gardin lys', midt: (r.steg ? ur(r) : '') + P('Imaginez ceci et prenez un selfie') + H(E(r.q), 'h liten') + P(r.steg ? 'Les photos arrivent ici quand tout le monde a fini.' : `Touchez votre nom, prenez la photo et passez le téléphone. ${E(r.sp)} choisit la meilleure.`, 'sm') + rute, fot: knapp(klar > 1 ? `Voir les photos, ${klar} sur ${r.teg.length}` : 'Il faut au moins deux photos', 'bidVis', undefined, '', klar < 2) + `<button class="lenke lys2" ${a('bidUten')}>Jouer sans caméra</button>` };
    },
    nytt(r) { r.mob = true; }, tid(r) { bidTid(r); },
    fell(r) { bidFell(r, 'Meilleure photo de police', r.q); } },

  pynt: { n: 'Le faussaire', ik: 'palett', t: 'Convivial', min: 3, regel: 'Vous recevez la photo de l’un de vous, et plusieurs joueurs falsifient la même. Dessinez dessus, ajoutez chapeaux et moustaches. La personne sur la photo choisit sa préférée.', turer: () => 3,
    start(r) { r.steg = 0; const alle = R.hvem.alle().filter(n => !iArrest(n)), med = alle.filter(bildeAv), pool = med.length > 1 ? med : alle, nye = pool.filter(n => !(S.pyntM ??= []).includes(n)); r.maal = tilf(nye.length ? nye : pool); S.pyntM.push(r.maal); r.opp = trekk('pynt', PYNT); nyBid(r); const l = spiller().filter(n => n !== r.maal), f = (S.pyntN ||= 0) % l.length; r.teg = [...l.slice(f), ...l.slice(0, f)].slice(0, 3); S.pyntN += r.teg.length; },
    vis(r) {
      const mob = K.kode && mobile(R.hvem.alle().filter(n => n !== r.maal)).length > 1;
      if (r.steg === 2) return bidVegg(r, r.maal, 'Transformez ' + r.maal + ' en ' + r.opp);
      if (r.steg && r.her && !r.pass) return { bg: 'papir', topp0: 1, midt: tegneark(r, r.maal, r.opp, `<span class="ur" id="ur" role="timer">${r.sek}</span>`), fot: knapp('Terminé', 'pyntFerdig') };
      if (r.steg && r.pass) return { bg: 'gardin', midt: P('Passez le téléphone à') + H(E(r.her), 'stor') + `<div style="align-self:center">${segl(r.her, 110)}</div>` + P(`Ne montrez pas à ${E(r.maal)} ce que vous faites.`, ''), fot: knapp('C’est parti, vous avez 45 secondes', 'klokke', 45) };
      if (r.steg) { const k = r.teg.filter(n => r.bid[n]).length, uten = R.hvem.alle().filter(n => n !== r.maal && !r.teg.includes(n) && !iArrest(n)); return { bg: 'gardin', midt: ur(r) + H(`${k} sur ${r.teg.length} ont fini`) + `<div class="vegg ${r.teg.length > 4 ? 'mange' : ''}">${r.teg.map(n => portrett(n, { kl: r.bid[n] ? '' : 'fri', bunn: `<small>${r.bid[n] ? 'Envoyé' : 'Dessine'}</small>` })).join('')}</div>` + (uten.length ? P('Quelqu’un n’a pas de téléphone ? Dessinez ici.', 'sm') + `<div class="chips">${uten.map(n => chip(E(n), false, 'pyntHer', n)).join('')}</div>` : ''), fot: knapp('Voir les photos', 'bidVis', undefined, '', k < 1) }; }
      return { bg: 'gardin lys', midt: `<div class="modell">${fotoV(r.maal)}</div>` + P(`Transformez ${E(r.maal)}`) + H(E(r.opp)) + (bildeAv(r.maal) ? '' : `<label class="ta k o">${ik('kamera', 22)}<span>Prenez une photo de ${E(r.maal)}</span><input type="file" accept="image/*" class="skjult" data-bilde="${E(r.maal)}"></label>`) + P(mob ? 'Tout le monde dessine sur son téléphone.' : `${E(r.teg.join(', '))} dessinent chacun leur tour.`), fot: mob ? knapp('Commencer à dessiner', 'klokke', 60) : knapp(`${E(r.teg[0])} commence`, 'klokke', 45) };
    },
    nytt(r) { if (r.pass) { r.pass = false; return; } const m = K.kode ? mobile(R.hvem.alle().filter(n => n !== r.maal)) : []; if (m.length > 1) { r.mob = true; r.teg = m; } else r.her = r.teg[0]; },
    tid(r) { if (r.her && !r.mob) A.pyntFerdig(); else { if (r.her) A.pyntFerdig(); bidTid(r); } },
    fell(r) { bidFell(r, 'Meilleur faux', r.maal + ' en ' + r.opp); } },

  tiltale: { tv: 1, n: 'L’acte d’accusation', ik: 'sitat', t: 'Convivial', min: 3, regel: 'Tout le monde complète l’accusation de la façon la plus drôle possible. Personne ne voit qui a écrit quoi avant que l’accusé choisisse.', turer: () => Math.min(5, Math.max(3, alleSp().length)),
    start(r) { r.sp = nesteSp(aktiv(r)); r.q = medNavn(trekkSos('tiltale'), r.sp); r.hvem = undefined; r.steg = 0; r.omg = (r.omg || 0) + 1; r.sk = {}; r.l = []; r.vant = r.hn = undefined; r.ht = ''; delete r.slutt; if (K.kode && mobile(tiAndre(r)).length) klokkeStart(r, 60); },
    vis(r) {
      const benk = `<div class="hohvem">${segl(r.sp, 70)}<div><small>Sur le banc des accusés</small><b class="g">${E(r.sp)}</b></div></div>`, andre = tiAndre(r), ant = andre.filter(n => r.sk[n]).length;
      if (r.hn) return { bg: 'gardin lys', midt: `<div class="hohvem">${segl(r.hn, 70)}<div><small>Ne montrez rien aux autres</small><b class="g">${E(r.hn)} écrit</b></div></div>` + H(E(r.q), 'h liten') + `<div><label for="ho">Ce qui manque</label><input type="text" id="ho" class="hoinp" data-i="hi" data-v="hi" data-enter="tiLever" maxlength="50" autocomplete="off" enterkeyhint="done" value="${E(r.ht)}"></div>`, fot: knapp('Envoyer', 'tiLever') + `<button class="lenke lys2" ${a('hiAv')}>Revenir sans répondre</button>` };
      if (!r.steg) return { bg: 'gardin lys', midt: (r.slutt ? ur(r) : '') + benk + H(E(r.q), 'h liten'),
        fot: `<div class="svl"><div class="b">${K.kode ? 'Écrivez sur votre téléphone. Pas de téléphone ? Touchez votre nom.' : 'Touchez votre nom et écrivez ce qui manque.'}</div><div class="svr">${andre.map(n => `<button class="${r.sk[n] ? 'har' : ''}" ${r.sk[n] ? 'disabled' : ''} ${a('hiHvem', n)}>${segl(n, 50)}<span>${r.sk[n] ? 'Envoyé' : E(n)}</span></button>`).join('')}</div></div>` + knapp(ant ? 'Voir les réponses' : 'On attend les réponses', 'tiVis', undefined, 'o', !ant) };
      const v = r.vant;
      return { bg: 'gardin lys', midt: v === undefined ? benk + H(E(r.q), 'h liten') + P(`${E(r.sp)} choisit la plus drôle.`, 'b') + `<div style="display:grid;gap:10px">${r.l.map((n, i) => `<button class="valg" style="min-height:60px;text-align:left" ${a('tiVelg', i)}>${E(r.sk[n])}</button>`).join('')}</div>` : `<div class="hohvem">${segl(r.hvem, 84)}<div><small>${E(r.sp)} a surtout ri de la réponse de</small><b class="g">${E(r.hvem)}</b></div></div>` + H(tiHel(r, 1), 'h liten') + r.l.filter(n => n !== r.hvem).map(n => `<div class="rad"><span class="f"><span class="b">${E(r.sk[n])}</span><small>${E(n)}</small></span></div>`).join(''), fot: v === undefined ? '' : knapp('Donner les points', 'fell') };
    },
    tid(r) { if (!r.sam && tiAndre(r).some(n => !r.sk[n])) { r.sam = 1; klokkeStart(r, 5); } else tiVis(r); },
    fell(r) { ferdig({ [sideAv(r.hvem).id]: 2 }, r.hvem, r.sp + ' a surtout ri de', tiHel(r)); } },

  tilsta: { n: 'L’aveu', ik: 'haand', t: 'Convivial', min: 4, regel: 'Quelqu’un lit un aveu. ‹Chaque équipe|Chacun› estime combien de personnes sont concernées. Puis les coupables lèvent la main. L’estimation la plus proche gagne deux points.', turer: () => 5,
    start(r) { r.steg = 0; r.q = trekkSos('tilsta'); r.g = Object.fromEntries(S.sider.map(s => [s.id, 1])); r.ant = 0; },
    vis(r) {
      const m = R.hvem.alle().length, st = (id, v, t) => `<div class="rf" style="border-color:rgba(251,244,243,.2)"><span class="f">${t}</span><button class="ik" aria-label="Moins" ${a('tils', id + ':-1')}>${I.minus}</button><span class="g" style="font-size:34px;min-width:40px;text-align:center">${v}</span><button class="ik" aria-label="Plus" ${a('tils', id + ':1')}>${I.pluss}</button></div>`;
      if (!r.steg) return { bg: 'gardin', midt: P('Combien d’entre vous peuvent dire :') + H(E(r.q)) + P(`${m} participent, juge compris. Estimez avant que quelqu’un lève la main.`, 'dus sm') + `<div>${S.sider.map(s => st(s.id, r.g[s.id], nv(s))).join('')}</div>`, fot: halv('Valider<br>l’estimation', 'steg', false, 1), halv: 1 };
      return { bg: 'floyel', midt: H('Mains en l’air', 'stor') + P(`Tous ceux qui peuvent dire : ${E(r.q)}. Comptez les mains.`, '') + `<div class="telle"><button class="pm" aria-label="Moins" ${a('tils', '*:-1')}>${I.minus}</button><span class="g">${r.ant}</span><button class="pm" aria-label="Plus" ${a('tils', '*:1')}>${I.pluss}</button></div>`, fot: halv('Donner les points', 'fell'), halv: 1 };
    },
    fell(r) { const m = Math.min(...Object.values(r.g).map(x => Math.abs(x - r.ant))), d = {}; for (const id in r.g) if (Math.abs(r.g[id] - r.ant) === m) d[id] = 2; ferdig(d, r.ant === 0 ? 'Personne' : r.ant === 1 ? 'Un coupable' : r.ant + ' coupables', 'Le tribunal a parlé', 'Tous ceux qui peuvent dire : ' + r.q); } },

  mistenkt: { tv: 1, n: 'Le suspect du jour', ik: 'folk', t: 'Convivial', min: 3, regel: 'Tout le monde voit la même question et choisit en secret la personne à qui elle va le mieux. Ceux qui désignent la même marquent des points.', turer: () => 4,
    start(r) { r.steg = 0; r.kø = flettet(); r.i = 0; r.st = {}; r.jok = []; r.q = 'Qui ' + trekk('lineup', bunker().flatMap(i => LINEUP[i])) + '?'; },
    vis(r) {
      const alle = R.hvem.alle(), n = r.kø[r.i];
      if (!r.steg) return { bg: 'gardin lys', midt: H(E(r.q)) + `<div class="tur">${segl(n, 44)}<span><b>${E(n)} choisit</b><small>${r.i ? 'Faites passer le téléphone. ' : ''}Personne d’autre ne doit regarder.</small></span><span class="sm dus">${r.i + 1} sur ${r.kø.length}</span></div>` + vegg(alle, x => portrett(x, { act: 'mist', v: x })) + (S.jokerM?.includes(n) ? '' : `<button class="chip" style="align-self:center" aria-pressed="${r.jok.includes(n)}" ${a('mistJok', n)}>${r.jok.includes(n) ? 'Sous serment : compte double' : 'Prêter serment et doubler (une fois par soirée)'}</button>`) };
      const t = r.tell, m = Math.max(...Object.values(t));
      return { bg: 'gardin lys', midt: H(E(r.q), 'h liten') + vegg([...alle].sort((x, y) => (t[y] || 0) - (t[x] || 0)), x => portrett(x, { kl: t[x] === m && m > 1 ? 'skyldig' : t[x] ? '' : 'fri', bunn: `<span class="stemmer">${r.kø.filter(k => r.st[k] === x).map(k => segl(k, 26)).join('')}</span>` + (t[x] === m && m > 1 ? '<span class="stempl">Coupable</span>' : '') })), fot: P(r.pek.length ? `${E(r.pek.join(', '))} étaient d’accord${r.pek.length === r.kø.length ? '. Tout le monde gagne deux points' : ''}.` : 'Personne n’était d’accord. Aucun point.', 'b') + knapp('Donner les points', 'fell') };
    },
    tell(r) { const t = {}; for (const n of r.kø) if (r.st[n]) t[r.st[n]] = (t[r.st[n]] || 0) + 1; const m = Math.max(0, ...Object.values(t)); r.tell = t; r.pek = m > 1 ? r.kø.filter(n => t[r.st[n]] === m) : []; r.steg = 1; S.jokerM = [...(S.jokerM || []), ...r.jok]; klubbe(); },
    fell(r) { const m = Math.max(...Object.values(r.tell)), h = Object.keys(r.tell).filter(n => r.tell[n] === m); ferdig(perSp(r.pek, r.pek.length === r.kø.length ? 2 : 1, r.jok), m < 2 ? 'Aucune preuve' : h.length > 1 ? h.join(' et ') : h[0], 'Le tribunal désigne :', r.q); } },

  bilde: { n: 'La preuve en image', ik: 'kamera', t: 'Quiz', min: 2, regel: 'Une photo apparaît petit à petit. La première personne qui voit ce que c’est se manifeste. Une réponse rapide rapporte le plus.', turer: () => 3,
    start(r) { r.steg = 0; r.ute = []; r.omg = 0; r.hvem = r.res = r.bv = r.bp = r.b0 = undefined; const e = bildeSpm([], (S.sett ??= []), 0); S.sett.push(e.a); husk(nokE(e)); r.q = { ...e, niva: 2 }; r.b0 = Date.now(); },
    vis(r) {
      const p = r.steg ? r.bp : 0, nk = r.t + 1 < r.turer ? 'Photo suivante' : 'Voir les scores';
      if (r.steg < 2) return hoytV(r);
      return { bg: 'gardin lys', midt: bildeV(r) + P(E(r.q.q)) + H(E(r.q.a), 'stor') + fikk(r.res || {}), fot: knapp(nk, 'nesteM') };
    }, fell() { neste(); } },

  quiz: { egen: 1, n: 'Le quiz', ik: 'bok', t: 'Toutes les questions à la suite', min: 1, regel: 'Les questions arrivent une par une. Chacune indique comment répondre.', turer: () => quizDel().length,
    start(r) { const e = r.e = quizDel()[r.t]; r.type = svarmaate(e); r.steg = 0; r.pek = []; r.sd = []; r.vs = r.hvem = undefined; r.ute = []; r.omg = 0; r.sk = {}; r.g = {}; r.m = r.res = r.b0 = r.bv = r.bp = undefined; r.vist = false; r.q = { tema: e.t || S.mineNavn, niva: e.p || 2, q: e.q, a: e.a, om: e.om || '', fl: e.fl, bi: e.bi }; r.alt = r.type === 'valg' ? stokk([e.a, ...e.g]) : r.type === 'sant' ? ['Vrai', 'Faux'] : null; if (K.kode && r.type !== 'klubba') klokkeStart(r, e.tid || 30); },
    vis(r) {
      const t = MAATE[r.type], topp1 = `<div class="qtopp"><span>${ik(t[1], 20)}${t[0]}</span><span>${e_t(r)}${r.q.niva} ${/^[-−]?1$/.test(String(r.q.niva).trim()) ? 'point' : 'points'}</span></div>`;
      if (r.type === 'klubba') return hoytV(r, topp1);
      if (enM() && !(S.dommer && r.type === 'klubba')) {
        r.g ??= {}; r.sk ??= {}; r.sd ??= [];
        const siste = r.t + 1 >= r.turer, nk = siste ? S.takt && S.saker[S.i + 1] && !erSp(S.i + 1) ? 'Passer à la manche spéciale' : 'Voir les scores' : 'Question suivante', om = r.q.om ? P(E(r.q.om)) : '';
        if (r.type === 'skriv') { if (!r.steg) return { bg: 'gardin lys', midt: topp1 + Q(r.q), fot: knapp('Voir la réponse', 'visM') }; return { bg: 'gardin lys', midt: topp1 + bildeV(r) + H(E(r.q.q), 'h liten') + fasitVis(r.q), fot: `<div class="svl"><div class="b">Touchez qui avait juste</div><div class="svr">${enheter(r).map(([id, t, i]) => `<button class="${r.sd.includes(id) ? 'har' : ''}" aria-pressed="${r.sd.includes(id)}" ${a('qSide', id)}>${i}<span>${E(t)}</span></button>`).join('')}</div></div>` + knapp(r.sd.length ? 'Donner les points' : 'Personne n’avait juste', 'fell') }; }
        if (r.type === 'tall') return { bg: 'gardin lys', midt: topp1 + (r.steg ? bildeV(r) + H(E(r.q.q), 'h liten') + `<div class="svar"><div class="g">${E(r.q.a)}</div><div>${E(r.e.enh || '')}</div></div>` + om : Q(r.q)) + `<div class="talll">${enheter(r).map(([id, t, i]) => `<label class="${r.steg && r.sd.includes(id) ? 'best' : ''}">${i}<span class="f">${E(t)}</span>${r.steg ? `<b class="g">${E(r.g[id] || '–')}</b>` : `<input type="text" inputmode="decimal" autocomplete="off" id="g${id}" data-i="gjett" data-v="${id}" value="${E(r.g[id] ?? '')}" placeholder="Nombre">`}</label>`).join('')}</div>` + (r.steg ? fikk(r.res || {}) : ''), fot: r.steg ? knapp(nk, 'nesteM') : knapp('Voir la réponse', 'visM') };
        return { bg: 'gardin lys', midt: topp1 + (r.steg ? bildeV(r) + H(E(r.q.q), 'h liten') : Q(r.q)) + svarknapper(r, r.steg ? r.alt.indexOf(r.e.a) : undefined) + (r.steg ? om + fikk(r.res || {}) : ''), fot: r.steg ? knapp(nk, 'nesteM') : svarlinje(r) };
      }
      if (!r.steg) return { bg: 'gardin lys', midt: topp1 + Q(r.q) + (r.type === 'valg' ? brikker(r) : r.type === 'sant' ? `<div class="to stt"><div class="b1">Vrai</div><div class="b0">Faux</div></div>` : '') + (r.slutt || r.rest ? urStor(r) + svarer(r) : ''), fot: knapp('Voir la réponse', 'lesSvar') };
      const sv = r.sv?.v || {}, fra = Object.keys(sv).length;
      return { bg: 'papir', midt: topp1 + H(E(r.q.q), 'h liten') + fasitVis(r.q) + (fra ? `<div>${flettet().map(n => `<button class="rad" aria-pressed="${r.pek.includes(n)}" ${a('pek', n)}>${segl(n, 34)}<span class="f"><span class="b">${E(sv[n] === undefined ? 'Sans réponse' : r.alt ? r.alt[sv[n]] : sv[n])}</span><small>${E(n)}</small></span><span class="dom ${r.pek.includes(n) ? 'ja' : ''}">${r.pek.includes(n) ? (r.type === 'tall' ? 'Le plus proche' : 'Juste') : r.type === 'tall' ? '' : 'Faux'}</span></button>`).join('')}</div>` : `<div class="b">${r.type === 'tall' ? 'Qui était le plus proche ?' : 'Qui avait juste ?'}</div><div class="rute">${S.sider.map(x => valg(nv(x), r.sd.includes(x.id), 'qSide', x.id)).join('')}</div>` + P('Touchez toutes les personnes qui marquent.', 'dus sm')), fot: knapp((fra ? r.pek.length : r.sd.length) ? 'Donner les points' : r.type === 'tall' ? 'Aucun point' : 'Personne n’avait juste', 'fell') };
    },
    las(r) { const sv = r.sv?.v || {}, N = Object.keys(sv); r.steg = 1; klubbe(); if (!N.length) return; const f = parseFloat(String(r.e.a).replace(/\s/g, '').replace(',', '.')); if (r.type === 'tall') { const g = N.map(n => [n, Math.abs(sv[n] - f)]).filter(x => Number.isFinite(x[1])), m = Math.min(...g.map(x => x[1])); r.pek = g.filter(x => x[1] === m).map(x => x[0]); } else r.pek = N.filter(n => r.alt ? r.alt[sv[n]] === r.e.a : godt(sv[n], r.e.a)); },
    tid(r) { delete r.slutt; R.quiz.las(r); },
    fell(r) { let d = {}, u = r.q.om; const p = r.q.niva; if (r.type === 'klubba') { if (r.vs) { d[r.vs] = p; side(r.vs).rett++; } } else if (Object.keys(r.sv?.v || {}).length) { d = perSp(r.pek, p); const f = (r.svO || []).find(n => r.pek.includes(n)); if (f && r.type !== 'tall') { d[sideAv(f).id]++; u = f + ' a été le plus rapide et gagne un point de plus.'; } for (const n of r.pek) sideAv(n).rett++; } else for (const id of r.sd) { d[id] = p; side(id).rett++; } ferdig(d, r.q.a + (r.type === 'tall' && r.e.enh ? ' ' + r.e.enh : ''), 'La bonne réponse est', u); } },

  skriv: { tv: 1, n: 'La preuve écrite', ik: 'blyant', t: 'Quiz', min: 2, regel: 'Aucun choix proposé. Tout le monde écrit sur son téléphone. Les petites fautes passent. Deux points par bonne réponse, et un de plus pour la plus rapide.', turer: () => 4,
    start(r) { r.steg = 0; r.pek = []; let i = 0; const egne = S.mineQ && S.mineI < S.mineQ.length; do r.q = trekkQuiz({ niva: nivFor('skriv'), kort: true }); while (!egne && ++i < 25 && (String(r.q.a).length > 22 || /^(Quel pays est le plus grand|Qu’est-ce qui est|Quel pays a le plus|Lequel de ces|Laquelle de ces)|:.*,.*,/.test(r.q.q))); klokkeStart(r, 40); },
    vis(r) {
      if (!r.steg) return { bg: 'gardin lys', midt: P(nivT(r.q), 'dus sm') + Q(r.q) + urStor(r) + svarer(r), fot: knapp('Verrouiller les réponses', 'lesSvar') };
      const sv = r.sv?.v || {}; return { bg: 'papir', midt: H(E(r.q.q), 'h liten') + fasitVis(r.q) + `<div>${flettet().map(n => `<button class="rad" aria-pressed="${r.pek.includes(n)}" ${a('pek', n)}>${segl(n, 34)}<span class="f"><span class="b">${E(sv[n] ?? 'Sans réponse')}</span><small>${E(n)}</small></span><span class="dom ${r.pek.includes(n) ? 'ja' : ''}">${r.pek.includes(n) ? 'Juste' : 'Faux'}</span></button>`).join('')}</div>` + P('Touchez une réponse pour l’accepter ou la refuser.', 'dus sm'), fot: knapp('Donner les points', 'fell') };
    },
    las(r) { const sv = r.sv?.v || {}; r.pek = flettet().filter(n => godt(sv[n] ?? '', r.q.a)); r.steg = 1; klubbe(); }, tid(r) { delete r.slutt; R.skriv.las(r); },
    fell(r) { const d = perSp(r.pek, 2), f = (r.svO || []).find(n => r.pek.includes(n)); if (f) d[sideAv(f).id] = (d[sideAv(f).id] || 0) + 1; for (const n of r.pek) sideAv(n).rett++; ferdig(d, r.q.a, 'La bonne réponse est', f ? f + ' a été le plus rapide.' : r.q.om); } },

  brems: { tv: 1, n: 'Qui frappe d’abord ?', ik: 'klubbe', t: 'Quiz', min: 2, regel: 'Frappez avec le marteau sur votre téléphone dès que vous savez. Le premier répond à voix haute. Une erreur coûte un point et donne leur chance aux autres.', turer: () => 5,
    start(r) { r.steg = 0; r.hvem = undefined; r.ute = []; r.omg = 0; r.vist = false; r.q = trekkQuiz({ niva: nivFor('brems'), kort: true }); },
    vis(r) {
      return hoytV(r);
    },
    fell(r) { ferdig(r.hvem ? { [sideAv(r.hvem).id]: r.q.niva + 1 } : {}, r.q.a, 'La bonne réponse est', r.hvem ? r.hvem + ' a frappé en premier.' : r.q.om); } },

  bloff: { tv: 1, n: 'Faux témoignage', ik: 'maane', t: 'Quiz', min: 3, regel: 'Il manque un mot dans une phrase étrange mais vraie. Tout le monde écrit un mensonge sur son téléphone. Ensuite, vous cherchez la vérité parmi les mensonges. Deux points si vous la trouvez, un par personne que vous piégez.', turer: () => 3,
    start(r) { r.steg = 0; r.q = trekk('fakta', FAKTA); r.pek = []; r.avgitt = {}; klokkeStart(r, 60); },
    vis(r) {
      const t = `<h1 class="h liten">${E(r.q[0]).replace('____', '<span class="hull">?</span>')}</h1>`;
      if (!r.steg) return { bg: 'gardin lys', midt: P('Écrivez un mensonge crédible', 'b') + t + urStor(r) + svarer(r), fot: knapp('Voir les réponses', 'lesSvar') };
      if (r.steg === 1) return { bg: 'gardin lys', midt: P('Qu’est-ce qui est vrai ?', 'b') + t + `<ol class="bloffl">${r.valg.map(x => `<li>${E(x.t)}</li>`).join('')}</ol>` + svarer(r), fot: knapp('Révéler la vérité', 'lesSvar') };
      const sv = r.stemt || {}; return { bg: 'floyel', midt: H(E(r.q[0]).replace('____', `<span style="color:var(--messing)">${E(r.q[1])}</span>`), 'h liten') + (r.q[3] ? P(E(r.q[3])) : '') + `<div>${r.valg.map((x, i) => `<div class="rad"><span class="f"><span class="b" ${x.s ? 'style="color:var(--messing)"' : ''}>${E(x.t)}</span><small>${x.s ? 'Vrai' : x.av.length ? 'Mensonge de ' + E(x.av.join(' et ')) : 'Mensonge du tribunal'}</small></span><span class="nv" style="gap:3px">${Object.keys(sv).filter(n => sv[n] === i).map(n => segl(n, 28)).join('')}</span></div>`).join('')}</div>` + (Object.keys(sv).length ? '' : P('Personne n’a voté sur son téléphone. Touchez qui avait juste.', 'b') + spvalg('pek', r.pek)), fot: knapp('Donner les points', 'fell') };
    },
    las(r) {
      if (!r.steg) { const sv = r.sv?.v || {}, m = new Map(); r.fant = []; for (const n in sv) { const x = String(sv[n]).trim(); if (!x) continue; if (likt(x, r.q[1])) { r.fant.push(n); continue; } const k = enkel(x) || x; if (m.has(k)) m.get(k).av.push(n); else m.set(k, { t: x, av: [n] }); }
        const l = [...m.values()]; for (const f of stokk(r.q[2])) if (l.length < 3 && !m.has(enkel(f))) l.push({ t: f, av: [] }); r.valg = stokk([...l.slice(0, 12), { t: r.q[1], s: 1, av: [] }]); r.steg = 1; klokkeStart(r, 40); klubbe(); return; }
      r.stemt = Object.fromEntries(Object.entries(r.sv?.id === innId(r) ? r.sv.v : {}).filter(([n, v]) => Number.isInteger(v) && r.valg[v] && !r.valg[v].av.includes(n))); r.steg = 2; r.pek = Object.keys(r.stemt).filter(n => r.valg[r.stemt[n]].s); klubbe();
    }, tid(r) { delete r.slutt; R.bloff.las(r); },
    fell(r) { const d = {}, pl = (n, v) => { const s = sideAv(n); if (s) d[s.id] = (d[s.id] || 0) + v; }; for (const n of new Set([...r.pek, ...(r.fant || [])])) pl(n, 2); let best = null, b = 0; for (const x of r.valg) if (!x.s) { const c = Object.values(r.stemt || {}).filter(i => r.valg[i] === x).length; for (const n of x.av) { if (c) pl(n, c); if (c > b) { b = c; best = n; } } } ferdig(d, r.q[1], 'La vérité est', best ? `${best} a piégé ${b}.` : r.q[3] || ''); } },

  rekke: { tv: 1, n: 'À l’ordre !', ik: 'bytte', t: 'Quiz', min: 2, regel: 'Quatre choses doivent être remises dans l’ordre. Touchez-les l’une après l’autre sur votre téléphone. Trois points si tout est juste, un si c’est presque bon.', turer: () => 3,
    start(r) { r.steg = 0; r.pek = []; const L = trekk('lister', LISTER, x => x.f + x.e); r.L = LISTER.indexOf(L); const ut = []; for (const x of stokk(L.l)) if (ut.length < 4 && ut.every(y => Math.abs(x[1] - y[1]) > Math.max(x[1], y[1]) * .1)) ut.push(x); r.kort = ut; klokkeStart(r, 40); },
    fasit: r => [...r.kort.keys()].sort((x, y) => r.kort[y][1] - r.kort[x][1]).join(''),
    vis(r) {
      const L = LISTER[r.L], over = `De ${{ 'Qu’est-ce qui est le plus haut': 'du plus haut au plus bas', 'Qu’est-ce qui est le plus rapide': 'du plus rapide au plus lent', 'Qu’est-ce qui est le plus lourd': 'du plus lourd au plus léger', 'Quel pays a le plus d’habitants': 'du plus peuplé au moins peuplé', 'Qu’est-ce qui est le plus loin de Paris': 'du plus loin au plus près de Paris', 'Qu’est-ce qui est le plus grand': 'du plus grand au plus petit', 'Qu’est-ce qui est le plus long': 'du plus long au plus court', 'Qu’est-ce qui dure le plus longtemps': 'du plus long au plus court' }[L.sp] || 'du plus cher au moins cher'}`;
      if (!r.steg) return { bg: 'gardin lys', midt: H(over) + `<ol class="bloffl">${r.kort.map(k => `<li>${E(k[0])}</li>`).join('')}</ol>` + urStor(r) + svarer(r), fot: knapp('Verrouiller les réponses', 'lesSvar') };
      const sv = r.sv?.v || {}, f = R.rekke.fasit(r); return { bg: 'floyel', midt: H(over, 'h liten') + `<div>${[...f].map((i, j) => `<div class="rad"><span class="plass">${j + 1}</span><span class="f b">${E(r.kort[i][0])}</span><span class="g" style="font-size:22px">${r.kort[i][1].toLocaleString('fr-FR')} <small>${L.e}</small></span></div>`).join('')}</div>` + (Object.keys(sv).length ? P(r.pek.length ? `Tout juste : ${E(r.pek.join(', '))}` : 'Personne n’avait tout juste.', 'b') : P('Touchez qui avait tout juste.', 'b') + spvalg('pek', r.pek)), fot: knapp('Donner les points', 'fell') };
    },
    las(r) { const f = R.rekke.fasit(r), sv = r.sv?.v || {}; r.pek = Object.keys(sv).filter(n => String(sv[n]).slice(1) === f); r.nes = Object.keys(sv).filter(n => !r.pek.includes(n) && [...String(sv[n]).slice(1)].filter((x, i) => x === f[i]).length === 2); r.steg = 1; klubbe(); }, tid(r) { delete r.slutt; R.rekke.las(r); },
    fell(r) { const d = perSp(r.pek, 3); for (const [k, v] of Object.entries(perSp(r.nes || []))) d[k] = (d[k] || 0) + v; ferdig(d, r.kort[R.rekke.fasit(r)[0]][0], 'En haut de la liste', r.pek.length ? r.pek.join(', ') + ' avait tout juste.' : 'Personne n’avait tout juste.'); } },

  mermindre: { n: 'Plus ou moins', ik: 'vekt', t: 'Quiz', min: 2, regel: 'Le suivant est-il au-dessus ou en dessous ? Chaque bonne réponse vaut un point, mais une erreur arrête la série. Cinq d’affilée en donnent deux de plus.', turer: () => S.sider.length,
    start(r) { const L = trekk('lister', LISTER, x => x.f + x.e); r.L = LISTER.indexOf(L); const l = stokk(L.l); r.kort = [l[0]]; for (const x of l.slice(1)) if (r.kort.length < 6 && Math.abs(x[1] - r.kort.at(-1)[1]) > Math.max(x[1], r.kort.at(-1)[1]) * .06) r.kort.push(x); r.nr = 0; r.svart = null; },
    vis(r) {
      const L = LISTER[r.L], F = n => n.toLocaleString('fr-FR', { useGrouping: n >= 10000 }), x = r.kort[r.nr], y = r.kort[r.nr + 1], s = aktiv(r);
      const kort = (k, vis, kl) => `<div class="mm ${kl}"><span class="g">${E(k[0])}</span><span class="mmt">${vis ? `${F(k[1])} <small>${L.e}</small>` : '?'}</span></div>`;
      return { bg: 'gardin lys', midt: P(`${E(s.n)} répond. ${L.sp} ?`, 'b') + `<div class="mmr" aria-label="${r.nr} justes">${[0, 1, 2, 3, 4].map(i => `<i class="${i < r.nr ? 'pa' : ''}"></i>`).join('')}</div>` + kort(x, true, '') + kort(y, r.svart !== null, r.svart === null ? 'ny' : r.svart ? 'ja' : 'nei'), fot: r.svart === null ? `<div class="to">${knapp(L.mer, 'mm', 1)}${knapp(L.mindre, 'mm', 0)}</div>` : knapp(r.svart && r.nr + 2 < r.kort.length ? 'Carte suivante' : 'Donner les points', 'mmNeste') };
    },
    fell(r) { const n = r.nr + (r.svart ? 1 : 0), s = aktiv(r); s.rett += n; ferdig(n ? { [s.id]: n + (n === 5 ? 2 : 0) } : {}, n === 5 ? 'Les cinq !' : n === 1 ? 'Une d’affilée' : n + ' d’affilée', s.n + ' a réussi'); } },

  sabotor: { n: 'Le saboteur', ik: 'maane', t: 'Convivial', min: 4, regel: 'Tout le monde répond ensemble, mais l’un de vous essaie en secret de vous faire répondre faux. Le téléphone fait le tour pour que chacun voie son rôle.', turer: () => 1,
    start(r) { r.steg = 0; r.liste = stokk(flettet()); r.i = 0; r.vises = false; r.sab = tilf(r.liste); r.nr = 0; r.feil = 0; r.hvem = undefined; },
    vis(r) {
      if (!r.steg) { const n = r.liste[r.i]; if (!r.vises) return { bg: 'floyel', midt: P('Donnez le téléphone à') + H(E(n), 'stor') + P('Personne d’autre ne doit regarder.', '') + skive('Voir mon rôle', 'rolle', 1) }; const s = n === r.sab; return { bg: 'papir', midt: `<div class="hem">${I.oye}<span>Seulement pour ${E(n)}</span></div>` + H(s ? 'C’est vous le saboteur' : 'Vous jouez franc jeu', 'stor') + P(s ? 'Poussez les autres vers une mauvaise réponse, sans vous faire prendre.' : 'Trouvez la bonne réponse, et démasquez qui vous trompe.'), fot: knapp('Cacher mon rôle', 'rolle', 0) }; }
      if (r.steg === 1) return { bg: 'papir', midt: hem() + P(`Question ${r.nr} sur 3. Tout le monde s’accorde sur une réponse.`) + Q(r.q) + (r.alt ? `<div class="salt">${r.alt.map((x, i) => `<span><b>${'ABCD'[i]}</b>${E(x)}</span>`).join('')}</div>` : '') + fasit(r.q.a, r.q.om) + `<div class="to">${valg('C’était juste', r.rf.x === 1, 'rf', 'x:1')}${valg('C’était faux', r.rf.x === 0, 'rf', 'x:0')}</div>`, fot: halv('Donner les points', 'fell', r.rf.x === undefined), halv: 1 };
      if (r.steg === 2) return stemV(r, `${r.feil} réponses sur 3 étaient fausses. Qui est le saboteur ?`, flettet());
      return { bg: 'floyel', midt: P(r.likt ? 'Égalité. Le tribunal a tiré au sort :' : 'La plupart pensent que c’est :') + H(E(r.hvem), 'stor') + `<div style="align-self:center">${segl(r.hvem, 150)}</div>`, fot: halv('Révéler<br>le saboteur', 'fell'), halv: 1 };
    },
    nytt(r) { r.q = trekkQuiz({ niva: nivFor('sabotor'), valg: true }); r.alt = r.q.gale ? stokk([r.q.a, ...r.q.gale]) : null; r.nr++; r.rf = {}; r.vist = false; },
    fell(r) { if (r.steg === 1) { if (!r.rf.x) r.feil++; klubbe(); if (r.nr < 3) R.sabotor.nytt(r); else { r.steg = 2; r.st = {}; } return; }
      const s = sideAv(r.sab), d = { [s.id]: r.feil * 2 }, tatt = r.hvem === r.sab; if (tatt) S.sider.forEach(x => { if (x !== s) d[x.id] = 3; }); ferdig(d, r.sab, 'Le saboteur était', tatt ? 'Démasqué. Les autres gagnent trois points.' : 'Vous avez voté pour ' + r.hvem + '. Le saboteur s’en est tiré.'); } },
};

// ---------- kvelder ----------
const KVELDER = {
  blandet: ['La totale', 45, 'Un peu de tout, différent à chaque fois', ['bilde', 'mistenkt', 'mermindre'], 1, 'lyn'],
  venner: ['Soirée entre amis', 45, 'Rythme rapide et bons débats', ['mistenkt', 'sats', 'mermindre', 'pynt', 'hvem'], 1, 'folk'],
  familie: ['Soirée en famille', 40, 'Des équipes de tous les âges', ['mermindre', 'mistenkt', 'naermest', 'hint', 'forklar'], 1, 'hus', { tone: 0 }],
  dag3: ['Entre Noël et le Nouvel An', 40, 'Toute la famille, un peu de tout', ['hvem', 'forklar', 'bilde', 'pynt', 'mermindre', 'kjenner'], 1, 'tre', { tone: 0, temaer: ['Noël', 'Le saviez-vous ?', 'Enfance', 'À la maison', 'Cuisine et boissons', 'Films et séries', 'Les pays nordiques', 'Musique', 'Animaux', 'Contes', 'Mots empruntés', 'Sport'] }],
  fest: ['Soirée de fête', 45, 'Bruyante et un peu révélatrice', ['hvem', 'pynt', 'tilsta', 'fange', 'sant', 'kaos'], 1, 'konfetti', { tone: 2 }],
  natt: ['Après minuit', 40, 'Réservé aux 18 ans et plus', ['mistenkt', 'tilsta', 'vitnet', 'tiltale', 'pynt'], 1, 'maane', { tone: 3 }],
  retten: ['Le procès', 40, 'Témoins, fausses photos et suspects', ['mistenkt', 'hvem', 'vitnet', 'pynt', 'sabotor'], 1, 'klubbe'],
  vet: ['Tu me connais ?', 30, 'Vous êtes la réponse à tout', ['hvem', 'vitnet', 'pynt', 'mistenkt', 'fange', 'kjenner'], 1, 'hjerte'],
  tall: ['Soirée records', 30, 'Le plus haut, le plus cher, le plus rapide', ['mermindre', 'naermest', 'jury', 'mermindre'], 1, 'pokal', { temaer: ['Records', 'Argent', 'Nombres et mesures', 'L’espace'] }],
  over: ['La surprise', 40, 'Personne ne sait ce qui vient', null, 1, 'terning'],
  stor: ['Soirée télé', 40, 'Toucher, écrire, bluffer et frapper en premier', ['jury', 'mistenkt', 'skriv', 'bloff', 'brems', 'rekke'], 1, 'skjerm'],
  lyv: ['Soirée mensonges', 35, 'Mentez bien et démasquez les autres', ['bloff', 'sabotor', 'mistenkt', 'sant', 'bloff'], 1, 'maane'],
  portrett: ['L’atelier', 35, 'Dessiner, poser et inventer des accusations', ['tegner', 'pynt', 'fange', 'tiltale', 'pynt'], 1, 'blyant'],
  verden: ['Tour du monde', 30, 'Drapeaux, pays et capitales', ['jury', 'sats', 'naermest', 'stjel'], 1, 'globus', { temaer: ['Drapeaux', 'Pays et capitales', 'Géographie'] }],
  skole: ['Heure de cours', 30, 'Maths, langue et sciences', ['jury', 'lyn', 'stjel', 'tidslinje'], 1, 'pi', { tone: 0, temaer: ['Maths', 'Sciences', 'Anglais', 'Italien', 'Histoire'] }],
  jul: ['Soirée de Noël', 40, 'Entre le plat et la bûche', ['jury', 'tegner', 'sats', 'hint'], 1, 'tre', { tone: 0, temaer: ['Noël', 'Cuisine et boissons', 'Films et séries'] }],
  hytta: ['Week-end au vert', 30, 'Au calme autour de la table', ['sant', 'naermest', 'omvendt'], 1, 'fjell'],
  bil: ['En voiture', 20, 'Uniquement du son, pour que le conducteur puisse suivre', ['hint', 'sant', 'felles', 'omvendt'], 1, 'boble'],
  bursdag: ['L’anniversaire', 30, 'Tout tourne autour de la star du jour', ['hvem', 'ekspert', 'pynt', 'kjenner'], 1, 'krone'],
  nyttar: ['Le réveillon', 60, 'Avec une finale avant minuit', ['tidslinje', 'sats', 'hvem', 'lyn'], 1, 'timeglass'],
  lag: ['Soirée d’équipe', 30, 'Pour les clubs, les classes et les collègues', ['stjel', 'sabotor', 'ekspert'], 1, 'ball'],
  pause: ['La pause', 5, 'En attendant le repas', ['sant'], 0, 'gaffel'],
};
const STOY = [['Canapé', 'Uniquement quiz et manches conviviales'], ['Salon', 'Du mouvement une manche sur trois'], ['Chaos total', 'Du mouvement une manche sur deux']];
const minKv = k => { const m = String(k).startsWith('mine') ? V.mine.find(m => 'mine' + m.id === k) : null; if (m?.sp?.some(erRunde)) { m.sp = m.sp.filter(e => !erRunde(e)); m.sr ??= 'passe'; } return m; };
// Spesialrundene ligger ikke i quizen. Man velger bare hvor ofte de kommer, og appen legger dem inn når spillet starter
const PER = { litt: 5, passe: 3, mye: 2 }, SRNAVN = { 0: 'Non', litt: 'Peu', passe: 'Moyen', mye: 'Beaucoup' };
const srAnt = (n, t) => !t || n < 2 ? 0 : Math.max(1, Math.floor(n / PER[t]));
const kvNavn = k => KVELDER[k]?.[0] || minKv(k)?.navn || (S?.kveld === k && S.mineNavn) || 'Soirée sur mesure';
const antall = t => ({ 20: 3, 30: 4, 45: 6, 60: 8 })[t];
const folkN = () => folkAlle().length;
const passer = (id, n = folkN(), m = U.modus) => !R[id].egen && n >= R[id].min && !(R[id].tv && !K.kode) && !(R[id].bareLag && (m !== 'lag' || n < 3 * (S?.sider && !U.scr ? S.sider.length : U.ant || 2)));
const STEG1 = [['spillere', 'Joueurs'], ['kvelder', 'Quiz'], ['saker', 'Prêt']], STEG2 = [['kvelder', 'Quiz'], ['spillere', 'Salle d’attente'], ['saker', 'Démarrer']];
const stegrad = i => { const STEG = K.kode ? STEG2 : STEG1; if (K.kode && i < 2) i = 1 - i; return `<nav class="steg" aria-label="Étape ${i + 1} sur 3">${STEG.map(([v, t], j) => `<button ${j < i ? a('ga', v) : 'disabled'} class="${j === i ? 'her' : j < i ? 'ok' : ''}"><b>${j < i ? '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.200" aria-hidden="true"><path d="M3 7.500l3 3 5-7"/></svg>' : j + 1}</b><span>${t}</span></button>`).join('')}</nav>`; };
// Fyller en egen quiz fra banken: jevnt fordelt på temaene, uten gjentak
const form = q => q.split(' ').slice(0, 4).join(' ');
function plukkSp(temaer, antall, niva, har = [], uten = new Set(), sm = false) {
  const ts = stokk(temaer.length ? temaer : ALLMENN), sett = new Set(uten), ut = [], tidl = [...har]; let i = 0, tom = 0;
  while (ut.length < antall && tom < ts.length * 2 + 4) {
    const t = ts[i++ % ts.length]; let q;
    if (t === 'Maths') q = lagMatte(niva || trill());
    else {
      const kan = t => (ETTER[t] || []).filter(q => !sett.has(nokQ(q)) && (!sm || sm(q))), p = kan(t), f = ubrukt(p, nokQ); if (!f.length && ts.some(x => ubrukt(kan(x), nokQ).length)) continue; const ved = (l, d) => l.filter(q => Math.abs(q[1] - niva) <= d);
      const l = !niva ? (f.length ? f : nyeForst(p, nokQ)) : [ved(f, 0), ved(f, 1), nyeForst(ved(p, 1), nokQ), p].find(x => x.length) || [];
      // Av noen få tilfeldige velges det som ligner minst på resten av quizen
      const feil = q => tidl.reduce((n, e) => n + (form(e.q) === form(q[2]) ? 1 : 0) + (String(e.a).toLowerCase() === String(q[3]).toLowerCase() ? 3 : 0) + (q[2].includes(e.a) || String(e.q).includes(q[3]) ? 4 : 0), 0);
      q = stokk(l).slice(0, 6).map(x => [feil(x), x]).sort((x, y) => x[0] - y[0])[0]?.[1];
    }
    if (!q || sett.has(nokQ(q))) { tom++; continue; } tom = 0; sett.add(nokQ(q)); const k = tilSp(q), e = { k: nokQ(q), q: k.q, a: String(k.a), t: k.tema, n: k.niva, ...(k.gale ? { g: k.gale.map(String) } : {}), ...(k.om ? { om: k.om } : {}), ...(k.fl ? { fl: k.fl } : {}) }; ut.push(e); tidl.push(e);
  }
  return ut;
}
// Henter spørsmål og blander svarmåtene, så quizen ikke blir ensformig
// Deler quizen i saker: spørsmål på rad blir én sak, og hver spesialrunde sin egen
function delQuiz(sp) {
  const uten = { mistenkt: 'hvem', bloff: 'tiltale', rekke: 'mermindre' }, sak = [], del = []; let na = [];
  const lukk = () => { if (na.length) { sak.push('quiz'); del.push(na); na = []; } };
  for (const e of sp) { if (!erRunde(e)) { na.push(e); continue; } let id = e.id; if (R[id]?.tv && !K.kode) id = uten[id]; if (!R[id] || !passer(id)) continue; lukk(); sak.push(id); }
  lukk(); return { sak, del };
}
const e_t = r => r.e.t ? E(r.e.t) + ', ' : '';
const quizNr = () => S.saker.slice(0, S.i).filter(x => x === 'quiz').length;
const quizDel = () => S.quizD?.[quizNr()] || S.quiz;
const quizFor = () => (S.quizD || []).slice(0, quizNr()).reduce((n, d) => n + d.length, 0);
function plukkBland(temaer, antall, niva, maater, har) {
  const M = maater.length ? maater : ['valg', 'valg', 'skriv', 'tall', 'klubba', 'sant'], brukt = new Set(har.map(nokE)), ut = [], alt = () => [...har, ...ut], plan = stokk(Array.from({ length: antall }, (_, i) => M[i % M.length])), tema = x => !temaer.length || temaer.includes(x);
  for (const m of plan) {
    let e = null; if (m === 'bilde') { e = bildeSpm(temaer, [...har.map(biN), ...ut.map(biN)]) || bildeSpm([], [...har.map(biN), ...ut.map(biN)]); if (e) ut.push(e); continue; }
    if (m === 'tall') { const l = ubrukt(TALL.filter(x => !brukt.has(hash(x[0])) && x[4] && tema(x[4])), x => hash(x[0])); if (l.length) { const x = tilf(l); e = { k: hash(x[0]), t: x[4], q: x[0], a: String(x[1]).replace('.', ','), type: 'tall', ...(x[2] ? { enh: x[2] } : {}), ...(x[3] ? { om: x[3] } : {}) }; } }
    if (m === 'sant' && !temaer.length) { const l = ubrukt(PASTAND.filter(x => !brukt.has(hash(x[0]))), x => hash(x[0])); if (l.length) { const x = tilf(l); e = { k: hash(x[0]), q: x[0], a: x[1] ? 'Vrai' : 'Faux', type: 'sant', ...(x[2] ? { om: x[2] } : {}) }; } }
    if (m === 'sant' && !e) { const x = plukkSp(temaer, 1, niva, alt(), brukt, q => q[5])[0]; if (x?.g) { const ja = Math.random() < .5; e = { ...x, q: `${x.q} Réponse : ${ja ? x.a : tilf(x.g)}`, a: ja ? 'Vrai' : 'Faux', om: 'Bonne réponse : ' + x.a, type: 'sant' }; delete e.g; } }
    if (!e) { const sm = m === 'skriv' ? q => String(q[3]).length < 20 && !/^(Quel pays est le plus grand|Qu’est-ce qui est|Quel pays a le plus|Lequel de ces|Laquelle de ces)|:.*,.*,/.test(q[2]) : m === 'valg' ? q => q[5] : false, k = plukkSp(temaer, 1, niva, alt(), brukt, sm)[0] || plukkSp(temaer, 1, niva, alt(), brukt)[0]; if (!k) continue; e = { ...k, type: m === 'valg' && k.g ? 'valg' : m === 'klubba' ? 'klubba' : 'skriv' }; if (e.type !== 'valg') delete e.g; }
    e.p = e.p || 2; e.tid = 30; e.app = 1; brukt.add(nokE(e)); ut.push(e);
  }
  return ut;
}
const nokk = e => e.q + (e.fl || '');
// Noen runder trenger TV⁠-⁠en og mobilene. Når TV⁠-⁠en kobles til eller fra, byttes sakene deretter.
function tvSaker() { if (!S || S.scr !== 'saker') return; if ((KVELDER[S.kveld]?.[3] || minKv(S.kveld)) && !S.endret) { settSaker(); return; } if (!K.kode) S.saker = S.saker.map(x => x === 'mistenkt' ? 'hvem' : R[x].tv ? 'stjel' : x); }
const tvMangler = () => K.kode ? [] : [...new Set((KVELDER[S.kveld]?.[3] || []).filter(x => R[x].tv && alleSp().length >= R[x].min))];
const utenTv = l => K.kode ? l : l.map(x => x === 'mistenkt' ? 'hvem' : x);
// En god kveld veksler mellom å trykke, gjette, svare åpent, være sosial og gjøre noe
const TYPE = { trykk: ['jury', 'lop', 'sant'], gjett: ['bilde', 'naermest', 'mermindre', 'tidslinje', 'rekke'], svar: ['stjel', 'sats', 'hint', 'felles', 'omvendt', 'lyn', 'ekspert', 'skriv', 'brems'], sosialt: ['mistenkt', 'hvem', 'vitnet', 'tiltale', 'tilsta', 'kjenner', 'sabotor', 'fange', 'bloff', 'pynt'], aktivt: ['forklar', 'tegner', 'gjor', 'hent', 'hviske', 'lyd', 'kaos'] };
const typeAv = x => Object.keys(TYPE).find(t => TYPE[t].includes(x)) || 'svar';
function bland(k, faste, ant = 6, uten = []) {
  if (UTEN_SP.includes(k)) return faste; const stille = k === 'hytta', ut = [...new Set(uten.length ? faste.filter(x => !uten.includes(x)) : faste)].slice(0, Math.min(ant, k === 'stor' ? 6 : 4)), har = t => ut.filter(x => typeAv(x) === t).length;
  const typer = ['trykk', 'gjett', 'svar', 'sosialt', 'aktivt'].filter(t => !(stille && t === 'aktivt')); let vakt = 0;
  while (ut.length < ant && vakt++ < 30) { const t = [...stokk(typer)].sort((p, q) => har(p) - har(q)).find(t => TYPE[t].some(x => passer(x) && !uten.includes(x) && !ut.includes(x) && !(stille && R[x].fys))); if (!t) break; const l = TYPE[t].flatMap(x => V.liker?.[x] === 1 ? [x, x, x] : [x]).filter(x => passer(x) && !uten.includes(x) && !ut.includes(x) && !(x === 'hvem' && K.kode) && !(stille && R[x].fys)); if (!l.length) { typer.splice(typer.indexOf(t), 1); continue; } ut.push(tilf(l)); }
  const rek = ut.splice(Math.max(0, uten.length ? ut.findIndex(x => typeAv(x) !== 'aktivt' && !R[x].fys) : 0), 1); while (ut.length) { const i = ut.findIndex(x => typeAv(x) !== typeAv(rek.at(-1))); rek.push(...ut.splice(Math.max(0, i), 1)); } return rek;
}
// Et spørsmål om et bilde, med tre gale svar fra samme gruppe
const biN = e => e.bi?.f ? 'bi:' + e.a : e.q;
function bildeSpm(temaer, brukt, i = 0) {
  const ok = BILDER.filter(b => !brukt.includes(b[0]) && !brukt.includes('bi:' + b[0]) && (!temaer.length || (BILDEQ[b[1]][1] ? temaer.includes(BILDEQ[b[1]][1]) : temaer.length > 5))), b = tilf(nyeForst(ok.length ? ok : temaer.length ? [] : BILDER, b => hash('bi:' + b[0]))); if (!b) return null;
  const g = stokk(BILDER.filter(x => x[1] === b[1] && x[0] !== b[0])).slice(0, 3).map(x => x[0]); return { t: BILDEQ[b[1]][1] || undefined, q: BILDEQ[b[1]][0], a: b[0], g, type: 'valg', p: 2, tid: 30, app: 1, bi: { f: 'bilder/q/' + b[2], m: tilf(['piks', 'naer', 'ruter', 'lys']), s: 1 + Math.floor(Math.random() * 9999) } };
}
// Kvelder uten vanlige spørsmål mellom spesialrundene
const UTEN_SP = ['pause', 'bil'];
// Disse ligner så mye på vanlige spørsmål at de ikke egner seg som avbrekk
const LIKNER = ['jury', 'skriv', 'brems', 'stjel', 'naermest'];
// Runder som er noe eget. De som bare er et vanlig spørsmål på en annen måte, er ikke med her
const GRUPPE = { sosialt: 'Il s’agit de vous', trykk: 'Un quiz pas comme les autres', gjett: 'Un quiz pas comme les autres', svar: 'Un quiz pas comme les autres', aktivt: 'Tout le monde debout' };
const spesialer = () => Object.keys(R).filter(x => x !== 'quiz' && !LIKNER.includes(x));
// Den som ligger sist, velger mellom tre spesialrunder: den som var satt opp, og to av en annen type
const velgSelv = () => V.velger !== 0;
function lagValg() {
  const l = sist(), hv = l || tilf(S.sider), p = S.saker[S.i], fys = !['hytta', 'bil'].includes(S.kveld), pool = stokk(spesialer().filter(x => x !== p && passer(x, alleSp().length, S.modus) && (fys || !R[x].fys) && V.liker?.[x] !== -1  && !S.saker.includes(x) && !(S.vist3 ??= []).includes(x))), ut = [p], FOTO = ['hvem', 'pynt', 'fange'], ft = pool.find(x => FOTO.includes(x));
  // Rundene med bilder av dere er morsomst, så minst én av dem er alltid med når den kan
  if (ft && !FOTO.includes(p)) ut.push(ft);
  for (const x of pool) if (ut.length < 3 && !ut.some(y => GRUPPE[typeAv(y)] === GRUPPE[typeAv(x)])) ut.push(x);
  for (const x of pool) if (ut.length < 3 && !ut.includes(x)) ut.push(x);
  S.vist3 = [...S.vist3 || [], ...ut].slice(-9); S.vk = { i: S.i, hv: hv.id, sist: !!l, l: stokk(ut) };
}
function tilSak() { if (S.velg && S.takt && !erSp(S.i) && S.vk?.i !== S.i) { lagValg(); if (S.vk.l.length > 1) { S.scr = 'velgrunde'; stoy(0, .12, .8, 700); return; } } S.scr = 'intro'; }
const takt = () => { const m = minKv(U.kveld), t = m?.sp && m.sr !== undefined ? m.sr : V.takt; return t === 0 ? 0 : PER[t] ? t : 'passe'; };
// Hvor mange spørsmål det er mellom spesialrundene: få er 5, passe er 3 og mange er 2. Uten spesialrunder kommer stillingen etter hvert åttende
const planFor = () => { const m = KVELDER[U.kveld]?.[1] || (U.kveld === 'egen' ? U.tid : 40), t = takt(), n = t ? PER[t] : 8; return Array(Math.max(t ? 3 : 2, Math.min(10, Math.round(m / (t ? n + 4 : n))))).fill(n); };
const rundeAnt = () => takt() ? planFor().length - 1 : 0;
// Deler egne spørsmål i ujevne bolker
const bolker = (n, k) => { const b = Array.from({ length: k }, (_, i) => Math.floor(n / k) + (i < n % k ? 1 : 0)); if (n / k >= 3.5) for (let i = 0; i + 1 < k; i += 2) { b[i]--; b[i + 1]++; } return b; };
const harTakt = () => { const m = minKv(U.kveld); return !UTEN_SP.includes(U.kveld) && !(m?.sp && m.sp.some(erRunde)); };
// Tre spørsmål, så en spesialrunde, så tre nye spørsmål. Hvert sett blander svarmåtene, og blir vanskeligere utover
function spmSett(i, n, ant, har, tema) {
  const M = stokk(K.kode ? ['klubba', 'skriv', 'sant', 'tall'] : ['klubba', 'sant', 'sant', 'tall', 'klubba']), v = S?.niva || U.niva && U.kveld === 'egen' && U.niva || (U.tone === 0 ? (i < n / 2 ? 1 : 2) : Math.min(3, 1 + Math.floor(i * 3 / n)));
  const m = ['valg', ...new Set(M)].slice(0, Math.max(3, Math.min(ant, 5))), t = Array.from({ length: ant }, (_, j) => m[j % m.length]);
  const alle = tema || (U.temaer.length ? U.temaer : ALLMENN), sist = har.slice(-Math.min(har.length, Math.max(0, alle.length - 4))).map(e => e.t), ut = [];
  if (ant >= 3 && !tema || tema && Math.random() < .5) { const b = bildeSpm(tema || U.temaer, har.map(biN)); if (b) { ut.push({ ...b, p: v }); t.pop(); } }
  const rek = stokk(t); for (let v2 = 0; v2 < 12 && rek.some((x, j) => j && x === rek[j - 1]); v2++) rek.splice(0, rek.length, ...stokk(t));
  for (const x of rek) {
    const kan = x === 'tall' ? alle.filter(y => TALL.some(z => z[4] === y)) : alle, ny = kan.filter(y => !sist.includes(y) && !ut.some(e => e.t === y)), l = ny.length ? ny : kan.length ? kan : alle, rart = x === 'sant' && !tema && (alle.length > 5);
    const e = plukkBland(rart ? [] : [tilf(l)], 1, v, [x === 'tall' && !kan.length ? 'klubba' : x], [...har, ...ut])[0]; if (e) ut.push({ ...e, p: v });
  }
  return stokk(ut);
}
function settSaker(s = S) {
  const rund = lagSaker(), m = minKv(U.kveld); s.quiz = s.quizD = null; s.egenQ = !!m?.sp; s.mineNavn = m?.sp ? m.navn || 'Le quiz' : undefined;
  if (m?.sp) {
    let sp = JSON.parse(JSON.stringify(m.sp)); for (const e of sp) if (e.bi?.d) { e.bi.r = 'q' + e.bi.s; delete e.bi.d; } const n = sp.length, k = srAnt(n, takt()); if (k) { const l = bland('mine', [], k, [...LIKNER, ...Object.keys(V.liker || {}).filter(x => V.liker[x] === -1)]), jevn = l.length < k && bolker(n, l.length + 1); let p = 0; l.forEach((id, i) => { p += jevn ? jevn[i] : PER[takt()]; sp.splice(Math.min(p, n) + i, 0, { type: 'runde', id }); }); }
    const d = delQuiz(sp); s.saker = d.sak; s.quizD = d.del;
  } else if (harTakt()) {
    const har = []; s.quizD = []; const plan = planFor(), sett = i => { const d = spmSett(i, plan.length, plan[i] || 3, har); har.push(...d); s.quizD.push(d); return 'quiz'; }; s.saker = plan.flatMap((_, i) => [sett(i), ...(rund[i] && i < plan.length - 1 ? [rund[i]] : [])]);
  } else s.saker = rund;
  if (s.quizD) s.quiz = s.quizD.flat(); s.takt = !!s.quiz && s.saker.length > 1; s.velg = s.takt && s.saker.some(x => x !== 'quiz') && velgSelv() && !(m?.sp || []).some(erRunde) && U.kveld !== 'over';
}
const erSp = i => S.saker[i] === 'quiz';
const delnavn = i => { const f = S.saker.slice(0, i); if (!erSp(i)) return S.takt ? `Manche spéciale ${f.filter(x => x !== 'quiz').length + 1} sur ${S.saker.filter(x => x !== 'quiz').length}` : `Affaire ${i + 1} sur ${S.saker.length}`; const n = f.filter(x => x === 'quiz').length, fra = S.quizD.slice(0, n).reduce((x, d) => x + d.length, 0), l = S.quizD[n].length; return l > 1 ? `Questions ${fra + 1} à ${fra + l}` : `Question ${fra + 1}`; };
const liten = t => t[0].toLowerCase() + t.slice(1);
// Rundene der hver side har sin tur, må ha like mange turer til alle
const HVER = ['mermindre', 'ekspert', 'lyn', 'hviske', 'stjel', 'forklar', 'lyd', 'tegner', 'gjor'];
const turerFor = id => { if (id === 'bilde') return 3; const n = R[id].turer(); if (id === 'quiz' || !S.takt) return n; if (HVER.includes(id)) return ['ekspert', 'lyn'].includes(id) ? 1 : S.sider.length; return Math.min(n, ['hvem', 'mistenkt', 'tiltale', 'tilsta', 'kaos'].includes(id) ? 3 : 2); };
function lagSaker() {
  if (!takt() && harTakt()) return [];
  const tk = takt() && harTakt(), ut0 = tk ? [...LIKNER, ...Object.keys(V.liker || {}).filter(x => V.liker[x] === -1)] : [], N = tk ? rundeAnt() : 6;
  const min = minKv(U.kveld); if (min) return min.kveld ? utenTv(min.kveld.saker).filter(x => R[x] && passer(x)) : [];
  if (U.kveld === 'over') return bland('over', stokk(Object.keys(R).filter(x => passer(x) && !ut0.includes(x))).slice(0, 1), tk ? N : 5, ut0);
  if (U.kveld !== 'egen') { let l = utenTv(KVELDER[U.kveld][3]).filter(x => passer(x)); if (!l.length) l = ['stjel', 'naermest']; return bland(U.kveld, tk ? stokk(l.filter(x => !ut0.includes(x))).slice(0, Math.max(2, N - 1)) : l, N, ut0); }
  const n = tk ? N : antall(U.tid), h = stokk(Object.keys(R).filter(x => R[x].fys && passer(x))), q = stokk(Object.keys(R).filter(x => !R[x].fys && passer(x))), ut = [];
  for (let i = 0; i < n; i++) { const f = U.stoy === 1 ? i % 3 === 2 : U.stoy === 2 ? i % 2 === 1 : false; const x = (f && h.length ? h : q.length ? q : h).shift(); if (x) ut.push(x); }
  return ut;
}

// ---------- krefter ----------
const KRAFT = {
  stil: ['Point de style', 'Un point pour une réponse fausse mais géniale', 'side', id => { gi({ [id]: 1 }); }],
  omkamp: ['Nouveau procès', 'Jeter la question et en tirer une autre', 'na', () => { const r = S.r; delete r.slutt; r.rf = {}; r.feil = r.id === 'sabotor' ? r.feil : r.feil && r.id !== 'sant' ? r.feil : []; if (r.id === 'sant') { r.nr--; R.sant.nytt(r); } else if (r.id === 'sabotor') { r.nr--; R.sabotor.nytt(r); } else if (r.id === 'sats') { r.q = R.sats.trekk(r, r.q.niva); r.vist = false; r.omg += 10; } else R[r.id].start(r); delete r.sv; }],
  dobbel: ['Points doublés', 'Les prochains points comptent double pour la personne choisie', 'side', id => { S.dobbel = id; }],
  bytt: ['Échange d’équipes', 'Deux joueurs changent de place jusqu’à la fin de la manche', 'bytt'],
  forbud: ['Interdiction', 'Un mot est interdit pendant cinq minutes. Le dire coûte un point', 'ord', o => { S.forbud = { o, til: Date.now() + 3e5 }; }],
  nade: ['Clémence du juge', 'Accepter une réponse presque juste', 'side', id => { gi({ [id]: S.r?.q?.niva || 2 }); }],
  skatt: ['Perquisition', 'La première personne à rapporter l’objet gagne le point', 'side', id => { gi({ [id]: 1 }); }],
};
const kanOmkamp = () => { const r = S.r; if (!r || S.scr !== 'runde') return false; if (r.id === 'sats') return r.steg === 1; if (r.id === 'sabotor') return r.steg === 1; return ['stjel', 'sant', 'hint', 'felles', 'omvendt', 'lop', 'hent', 'kjenner', 'hvem', 'jury', 'vitnet', 'fange', 'tiltale', 'tilsta', 'mistenkt', ].includes(r.id) || (r.id === 'naermest' && !r.steg); };

// ---------- skjermer ----------
const POPULAERT = ['Le saviez-vous ?', 'Mal expliqué', 'Mots empruntés', 'Géographie', 'Drapeaux', 'Les pays nordiques', 'Musique', 'Sport', 'Films et séries', 'Records', 'Argent', 'Slogans et logos'];
// Klubba over messingplata. Trykk slår den ned.
const slagverk = (t, navn, act, kl = '') => `<button class="slagverk ${kl}" aria-label="${navn}" ${a(act)}><span class="skive"><span>${t}</span></span><img class="hammer" src="bilder/hammer.webp" alt=""></button>`;
// Romkortet: koden, hvem som er koblet til, og hjelp til TV⁠-⁠en
const rom = () => { const tv = K.andre().some(p => p.r === 'tv'), m = K.andre().filter(p => p.r === 'sp').length; return `<section class="romk"><div><small>Code de la salle</small><div class="g">${E(K.kode)}</div></div><div class="romst"><span class="${tv ? 'ok' : ''}">${ik('skjerm', 20)}${tv ? 'Télé active' : 'Pas de télé'}</span><span class="${m ? 'ok' : ''}">${ik('haand', 20)}${m} ${m === 1 ? 'mobil' : 'mobiler'}</span></div><p>Les joueurs ouvrent Fasit, touchent « Rejoindre une salle » et saisissent le code. Ils apparaissent alors ici.</p>${tv ? '' : `<button class="lenke lys2" ${a('ark', 'tv')}>Comment afficher le jeu sur la télé</button>`}${K.feil ? `<p>${E(K.feil)}</p>` : ''}</section>`; };
const topp = (t, { tilb, h = '' } = {}) => `<div class="topp">${tilb ? `<button class="ik tilb" aria-label="Retour" ${a(...tilb)}>${I.tilb}</button>` : ''}<span>${t}</span>${h}</div>`;
const radio = (navn, v, pa, t, om, h = '') => `<button class="rad" aria-pressed="${pa}" ${a(navn, v)}><span class="ring"></span><span class="f"><span class="t">${t}</span><small>${om}</small></span>${h}</button>`;
const kveldRad = k => radio('kveld', k, U.kveld === k, E(kvNavn(k)), KVELDER[k]?.[2] || (minKv(k)?.sp ? minKv(k).sp.length + ' questions maison' : 'Soirée sur mesure'), KVELDER[k] ? `<span class="b">${KVELDER[k][1]} min</span>` : '');
// Vekta er bilder fra 3D-modellen, i sju stillinger. Fatene følger med, så tallene ligger alltid i dem
const VEKT_Y = [[[.216, .411], [.791, .551]], [[.212, .433], [.793, .528]], [[.209, .455], [.793, .506]], [[.207, .480], [.793, .480]], [[.207, .506], [.791, .455]], [[.207, .528], [.788, .433]], [[.209, .551], [.784, .411]]]; // hvor skålene er på hvert bilde, fra grafikk/game.py
const vektTrinn = (x, y) => { const d = x - y, n = Math.abs(d); return 3 - Math.sign(d) * (n === 0 ? 0 : n < 3 ? 1 : n < 7 ? 2 : 3); };
const vekt3 = (x, y) => { const k = vektTrinn(x[1], y[1]), [l, h] = VEKT_Y[k], rad = Array.from({ length: Math.abs(k - 3) + 1 }, (_, i) => 3 + Math.sign(k - 3) * i); return `<div class="v3" role="img" aria-label="${E(x[0])} ${x[1]}, ${E(y[0])} ${y[1]}">${rad.map((b, i) => `<img src="bilder/vekt${b}.webp" alt="" style="--i:${i}" class="${i === rad.length - 1 ? 'sist' : ''}">`).join('')}${[[x, l], [y, h]].map(([z, p]) => `<div class="fat" style="left:${p[0] * 100}%;top:${(1 - p[1]) * 100}%"><b class="g">${z[1]}</b><span>${E(z[0])}</span></div>`).join('')}</div>`; };
const vekt = () => vekt3(...S.sider.map(s => [s.n, s.p]));
const stolper = () => { const m = Math.max(1, ...S.sider.map(s => s.p)), l = [...S.sider].sort((x, y) => y.p - x.p); return `<div class="stolper">${l.map(s => { const n = 1 + l.filter(y => y.p > s.p).length; return `<div class="stolpe ${n === 1 && s.p ? 'forst' : ''}">${ansikt(s, 46)}<div><span><b>${E(s.n)}</b><small>Place ${n}</small></span><i><u style="width:${Math.max(4, s.p / m * 100)}%"></u></i></div><strong class="g">${s.p}</strong></div>`; }).join('')}</div>`; };
const ledeTekst = () => { if (hemP()) return 'Les scores sont cachés'; const l = [...S.sider].sort((x, y) => y.p - x.p); if (l[0].p === l[1].p) return 'Égalité en tête'; const d = l[0].p - l[1].p; return `${E(l[0].n)} mène de ${[][d] || d}`; };
const harFinale = () => !S.hemP && !S.egenQ && (!KVELDER[S.kveld] || KVELDER[S.kveld][4]);

const pilS = d => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`, pilO = pilS('M6 14l6-6 6 6'), pilN = pilS('M6 10l6 6 6-6'), hakeS = pilS('M5 12.500l5 5 9-11');
const SKJERM = {
  hjem() {
    const pag = S && !S.over && S.scr;
    return { bg: 'gardin salen', topp: topp(LOGO, { h: `<button class="ik" style="width:48px" aria-label="Votre profil" ${a('ga', V.profil ? 'profil' : 'nyProfil')}>${segl(V.profil?.navn || 'Fasit', 44)}</button>` }), midt: H('Qui a raison<br>ce soir ?', 'stor') + slagverk('Ouvrir<br>le tribunal', 'Ouvrir le tribunal et lancer une partie', 'settRetten') + `<p class="under">Touchez pour lancer une partie</p>`,
      ark: (pag ? `<button class="rad" ${a('fortsett')}><span class="f"><span class="t" style="color:var(--karmin)">Reprendre la partie</span><small>${S.sider.map(s => E(s.n) + (hemP() ? '' : ' ' + s.p)).slice(0, 3).join(', ')}</small></span>${I.pil}</button>` : '') + `<div class="hjemv">${[['ga', 'mine', 'bok', 'Quiz'], ['ga', 'blimed', 'haand', 'Rejoindre une salle'], ['ark', 'alleRegler', 'stjerne', 'Manches spéciales']].map(x => `<button ${a(x[0], x[1])}><span class="lagi">${ik(x[2], 26)}</span><span>${x[3]}</span></button>`).join('')}</div>` };
  },
  sted: () => ({ bg: 'gardin lys', topp: topp('Commencer', { tilb: ['ga', 'hjem'] }), midt: H('Comment voulez-vous jouer ?') + [['mobil', 'mobil', 'Sur un seul téléphone', 'Tout le monde joue. Touchez votre profil, puis la réponse.'], ['tv', 'skjerm', 'Sur la télé', 'Chacun touche ou écrit sur son téléphone. La télé montre tout.']].map(x => `<button class="stedk" ${a('sted', x[0])}>${i3(x[1], 132)}<span class="f"><b class="g">${x[2]}</b><small>${x[3]}</small></span></button>`).join('') }),
  blimed: () => ({ bg: 'gardin lys', topp: topp('Commencer', { tilb: ['ga', 'hjem'] }), midt: H('Rejoindre une salle') + `<div><label for="kd">Le code de la salle</label><input type="text" id="kd" data-i="felt" data-v="kd" maxlength="4" autocomplete="off" autocapitalize="characters" class="kodefelt" value="${E(U.kd || '')}" style="margin-top:8px"></div>` + P('Le code se trouve sur le téléphone qui a lancé la partie, et sur la télé.', 'dus sm') + (U.feil ? P(E(U.feil), 'b') : ''), fot: knapp(`${ik('haand', 22)}<span style="margin-left:10px">Rejoindre comme joueur</span>`, 'rolle2', 'sp') + knapp(`${ik('skjerm', 22)}<span style="margin-left:10px">Utiliser cet écran comme télé</span>`, 'rolle2', 'tv', 'o') }),
  foto() {
    const l = R.hvem.alle(), har = l.filter(bildeAv).length;
    return { bg: 'gardin lys', topp: topp('La soirée', { tilb: ['ga', 'saker'] }), midt: H('Séance photo') + P('Touchez un nom et prenez une photo. Les visages arrivent aussitôt sur la télé.', '') + vegg(l, x => taBilde(x, `<span class="portrett"><span class="pb">${bildeAv(x) ? `<img src="${bildeAv(x)}" alt="">` : ik('kamera', 40)}</span><span class="pn">${E(x)}</span></span>`)) + (U.feil ? P(E(U.feil), 'b') : '') + (har ? `<button class="chip" style="align-self:center" ${a('slettBilder')}>Effacer les photos</button>` : '') + P('Les photos restent sur ce téléphone. De petites versions sont envoyées à la télé et aux téléphones connectés.', 'dus sm'), fot: knapp(har ? 'Ouvrir le tribunal' : 'Passer les photos', 'edStart', undefined, har ? '' : 'o') };
  },
  ed: () => K.kode ? { bg: 'gardin lys', topp: topp('Le serment', { h: hode() }), midt: P(S.dommer ? `${E(S.dommer)} lit à voix haute. Tout le monde répond « Je le jure ».` : 'Quelqu’un lit à voix haute. Tout le monde répond « Je le jure ».') + `<div class="edsark"><span class="g">${E(S.ed)}</span></div>` + slagverk('L’audience<br>est ouverte', 'L’audience est ouverte, première affaire', 'edFerdig', 'm') } : { bg: 'gardin lys', topp: topp('Comment jouer', { h: hode() }), midt: H('Un téléphone,<br>trois étapes') + `<ol class="tresteg"><li><span class="lagi">${ik('folk', 26)}</span><span><b>Touchez votre profil</b><small>${S.dommer ? 'Ou laissez ' + E(S.dommer) + ' toucher à votre place.' : 'Le téléphone est au milieu de la table, et tout le monde joue.'}</small></span></li><li><span class="lagi">${ik('haand', 26)}</span><span><b>Touchez votre réponse</b><small>Votre profil se place sur la réponse choisie.</small></span></li><li><span class="lagi">${ik('stjerne', 26)}</span><span><b>Touchez Voir la réponse</b><small>Ceux qui ont juste marquent aussitôt.</small></span></li></ol>` + slagverk('Ouvrir<br>le tribunal', 'Ouvrir le tribunal, première affaire', 'edFerdig', 'm') },
  kvelder: () => ({ bg: 'floyel', topp: topp('Retour', { tilb: ['ga', K.kode ? 'sted' : 'spillere'] }), midt: stegrad(1) + H('Quel quiz ?') + quizhylle('kveld', 'kveld') + `<button class="lenke lys2" ${a('velgEgen')}>Composer une soirée selon la durée et le bruit</button>`, fot: knapp('Ensuite : ' + E(U.kveld === 'egen' ? 'La totale' : kvNavn(U.kveld)), K.kode ? 'tilRom' : 'lagKveld') }),
  pakker: () => ({ bg: 'papir', topp: topp('Retour', { tilb: ['ga', U.fraPakker || 'kvelder'] }), midt: H('Ambiance et thèmes') + `<div><div class="tone">${TONER.map((t, i) => `<button aria-pressed="${U.tone === i}" ${a('tone', i)}>${ik(t[1], 26)}<span>${t[0]}</span></button>`).join('')}</div><p class="dus sm" style="margin-top:8px">${TONER[U.tone][2]}. Décide des cartes sur vous qui apparaissent.</p></div>` + `<div class="to">${knapp('Surprise', 'tilfTema', undefined, 'o')}${knapp('Tous les thèmes', 'alleTema', undefined, U.temaer.length ? 'o' : '')}</div>` + temavelger(U.temaer, 'tema'), fot: knapp(U.temaer.length ? `Utiliser ${U.temaer.length} ${U.temaer.length === 1 ? 'thème' : 'thèmes'}` : 'Utiliser tous les thèmes', 'ga', U.fraPakker || 'kvelder') }),
  bygg() {
    const n = antall(U.tid), h = [0, Math.floor(n / 3), Math.floor(n / 2)][U.stoy];
    return { bg: 'papir', topp: topp('Soirées', { tilb: ['ga', 'kvelder'] }), midt: H('Composez la soirée') + `<div><div class="b" style="margin-bottom:8px">Minutes</div><div class="seg">${[20, 30, 45, 60].map(t => chip(t, U.tid === t, 'tid', t)).join('')}</div></div><div><div class="b">Bruit</div>${STOY.map((s, i) => radio('stoy', i, U.stoy === i, s[0], s[1])).join('')}</div><div><div class="b" style="margin-bottom:8px">Difficulté</div><div class="chips">${NIVA.map((t, i) => chip(t, U.niva === i, 'niva', i)).join('')}</div></div><button class="rad" ${a('byggTema')}><span class="f"><span class="t">Thèmes</span><small>${U.temaer.length ? E(U.temaer.join(', ')) : 'Tous les thèmes sont compris'}</small></span>${I.pil}</button>`, fot: `<div class="dus sm" style="text-align:center">${n} ${/^[-−]?1$/.test(String(n).trim()) ? 'affaire' : 'affaires'}, ${h ? h + ' avec mouvement' : 'sans mouvement'}</div>` + knapp('Suivant : voir la soirée', 'lagKveld') };
  },
  // Venterommet: dommeren ved bordet, spillerne på benken, og alle venter på at retten settes
  venterom() {
    const n = V.navn, L = U.modus === 'lag', M = L && U.ant > 2, alle = folkAlle(), ok = n.dommer.trim() && (L ? lagK().every(k => n[k].length) : n.a.length > 1), tv = K.andre().some(p => p.r === 'tv');
    const folk = k => `<div class="benk">${n[k].map((x, i) => `<div class="sitter">${bildeKnapp(x, segl(x, 62), 'lagb')}<button ${a(L ? 'flytt' : 'fjern', k + i)} aria-label="${L ? 'Déplacer' : 'Retirer'} ${E(x)}">${E(x)}</button></div>`).join('')}</div>`;
    return { bg: 'gardin salen venter', topp: topp(U.valgt || U.kveld ? E(kvNavn(U.kveld)) : 'Salle d’attente', { tilb: ['ga', 'kvelder'], h: `<button class="slettk lys2" ${a('ark', 'tv')}>${ik('skjerm', 20)}${tv ? 'Télé active' : 'Afficher sur la télé'}</button>` }), midt: `<div class="kodep"><small>Code de la salle</small><b class="g">${E(K.kode)}</b><span>Ouvrez Fasit, touchez « Rejoindre une salle »</span></div>` +
      `<div class="dommerp">${bildeKnapp(n.dommer.trim() || '__dommer', bildeAv(n.dommer.trim() || '__dommer') ? `<img src="${bildeAv(n.dommer.trim() || '__dommer')}" alt="">` : `<span class="tomt">${ik('kamera', 34)}</span>`, 'dramme')}<div><label for="dom">C’est vous le juge</label><input type="text" id="dom" data-i="dommer" maxlength="14" autocomplete="off" placeholder="Votre nom" value="${E(n.dommer)}"><small>Touchez le cadre pour choisir ou prendre une photo.</small></div></div>` +
      `<div class="nv" style="justify-content:space-between"><h2 class="h liten">${alle.length ? `${alle.length} dans la salle` : 'La salle d’audience est vide'}</h2></div>` + (alle.length ? L ? `<div class="to" style="align-items:start">${lagK().map((k, i) => `<div><div class="lagn">${M ? `<span class="merke n" style="--c:${SEGLF[i]}">${i + 1}</span>` : `<span class="merke ${i ? 'r' : ''}"></span>`}<input type="text" id="${k}n" data-i="lagnavn" data-v="${k}n" maxlength="12" aria-label="Nom de l’équipe" value="${E(n[k + 'n'])}"></div>${folk(k)}</div>`).join('')}</div>` + P('Touchez un nom pour le changer d’équipe.', 'dus sm') : folk('a') : `<div class="venteprikk"><i></i><i></i><i></i><span>On attend les joueurs</span></div>`) +
      `<div class="seg">${chip('Chacun pour soi', !L, 'modus', 'alene')}${chip('Deux équipes', L && !M, 'modus', 'lag')}${chip('Plusieurs équipes', M, 'modus', 'flere')}</div>` + (M ? `<div class="seg">${[3, 4, 5, 6].map(x => chip(x + ' équipes', U.ant === x, 'antLag', x)).join('')}</div>` : '') + (U.feil ? P(E(U.feil), 'b') : '') + (K.feil ? P(E(K.feil), 'b') : '') + `<div class="chips"><button class="chip med" ${a('forhand')}>${ik('skjerm', 18)}Essayer l’affichage télé</button><button class="chip" ${a('seRunder')} ${ok ? '' : 'disabled'}>Manches spéciales et points</button></div>`,
      fot: ok ? knapp('Ouvrir le tribunal', 'startRom') : knapp(!n.dommer.trim() ? 'Écrivez d’abord votre nom' : L ? 'Il faut un joueur dans chaque équipe' : alle.length ? 'Il faut être au moins deux' : 'On attend les joueurs', '', undefined, '', true) };
  },
  spillere() {
    if (K.kode) return SKJERM.venterom();
    const n = V.navn, L = U.modus === 'lag', M = L && U.ant > 2, ok = (L ? lagK().every(k => n[k].length) : n.a.length > 1) && (!U.dommer || n.dommer);
    const liste = k => n[k].map((x, i) => `<div class="rad" style="min-height:52px;gap:9px">${bildeKnapp(x, segl(x, 42), 'lagb')}${L ? `<button class="f" style="text-align:left;font-size:17px;font-weight:500;min-height:44px;justify-content:center" aria-label="Déplacer ${E(x)} dans l’équipe suivante" ${a('flytt', k + i)}>${E(x)}</button>` : `<span class="f" style="font-size:17px;font-weight:500">${E(x)}</span>`}<button class="ik" style="opacity:.75;margin-right:-12px" aria-label="Retirer ${E(x)}" ${a('fjern', k + i)}>${I.x}</button></div>`).join('') || P('Personne pour l’instant', 'dus sm');
    const hode = (k, m) => `<div class="nv" style="border-bottom:2px solid currentColor;height:46px">${typeof m === 'number' ? `<span class="merke n" style="--c:${SEGLF[m]}" aria-hidden="true">${m + 1}</span>` : `<span class="merke ${m}" aria-hidden="true"></span>`}<label class="skjult" for="${k}n">Nom de l’équipe</label><input type="text" id="${k}n" data-i="lagnavn" data-v="${k}n" maxlength="12" value="${E(n[k + 'n'])}" class="g" style="border:0;background:none;padding:0;height:42px;font-family:Gloock,Georgia,serif;font-size:22px;font-weight:400;color:inherit"></div>`;
    return { bg: 'floyel spsal', topp: topp(K.kode ? 'Jouer sur la télé' : 'Jouer sur un seul téléphone', { tilb: ['ga', 'sted'] }), midt: stegrad(0) + (K.kode ? rom() : '') + H('Qui joue ?') + `<div class="seg">${chip('Deux équipes', L && !M, 'modus', 'lag')}${chip('Plusieurs équipes', M, 'modus', 'flere')}${chip('Chacun pour soi', !L, 'modus', 'alene')}</div>` + (M ? `<div class="nv" style="justify-content:space-between"><span class="b">Nombre d’équipes</span><div class="seg">${[3, 4, 5, 6].map(x => `<button class="chip" style="min-width:46px" aria-pressed="${U.ant === x}" ${a('antLag', x)}>${x}</button>`).join('')}</div></div>` : '') +
      `<div style="display:grid;gap:8px"><div class="nv" style="justify-content:space-between"><label for="dom">${K.kode ? 'Un juge à part ?' : 'Comment jouez-vous ?'}</label></div><div class="seg">${chip(K.kode ? 'Non, tout le monde joue' : 'Tout le monde participe', !U.dommer, 'medDommer', 0)}${chip(K.kode ? 'Oui, une personne est juge' : 'Une personne est juge', U.dommer, 'medDommer', 1)}</div>${U.dommer ? `<input type="text" id="dom" data-i="dommer" maxlength="14" autocomplete="off" placeholder="Nom du juge" value="${E(n.dommer)}">` : P(K.kode ? 'Vous dirigez la partie avec ce téléphone, et vous pouvez aussi jouer.' : 'Posez le téléphone au milieu de la table. Touchez un visage ci-dessous pour ajouter une photo.', 'dus sm')}</div>` +
      (L ? `<div class="to" style="gap:20px;align-items:start">${lagK().map((k, i) => `<div>${hode(k, M ? i : i ? 'r' : '')}${liste(k)}</div>`).join('')}</div>` : `<div class="benkr">${n.a.map((x, i) => `<div class="plassk">${bildeKnapp(x, segl(x, 84), 'lagb')}<span>${E(x)}</span><button class="fjernk" aria-label="Retirer ${E(x)}" ${a('fjern', 'a' + i)}>${I.x}</button></div>`).join('') || P('Personne pour l’instant. Écrivez le premier nom ci-dessous.', '')}</div>`) +
      `<div><label for="ny">Ajouter un joueur</label><div style="display:flex;gap:8px;margin-top:8px"><input type="text" id="ny" data-i="ny" data-enter="leggTil" maxlength="14" autocomplete="off" enterkeyhint="done" value="${E(U.ny || '')}"><button class="k o" style="width:104px;flex:none;min-height:52px" ${a('leggTil')}>Ajouter</button></div>${U.feil ? P(E(U.feil), 'b sm') : L && folkN() > 1 ? P(M ? 'Touchez un nom pour le déplacer dans l’équipe suivante.' : 'Touchez un nom pour le déplacer dans l’autre équipe.', 'dus sm') + `<button class="chip med" style="margin-top:10px" ${a('trekkLag')}>${ik('terning', 18)}Tirer les équipes au sort</button>` : ''}</div>`,
      fot: ok ? (U.valgt ? knapp(`Suivant : ${E(kvNavn(U.kveld))}`, 'lagKveld') + `<button class="lenke lys2" ${a('ga', 'kvelder')}>Choisir un autre quiz</button>` : knapp('Suivant : choisir un quiz', 'ga', 'kvelder')) : knapp(U.dommer && !n.dommer ? 'Écrivez qui est le juge' : L ? 'Il faut un joueur dans chaque équipe' : 'Ajoutez au moins deux joueurs', '', undefined, '', true) };
  },
  saker: () => ({ bg: 'floyel', topp: topp('Retour', { tilb: ['ga', K.kode ? 'spillere' : 'kvelder'] }), midt: stegrad(2) + H(E(kvNavn(S.kveld))) + `<div class="klarl"><span>${ik(K.kode ? 'skjerm' : 'haand', 22)}${K.kode ? 'Sur la télé, salle ' + E(K.kode) : 'Sur un seul téléphone'}</span><span>${ik('folk', 22)}${alleSp().length} ${/^[-−]?1$/.test(String(alleSp().length).trim()) ? 'joueur' : 'joueurs'}${lag() ? ` en ${S.sider.length} équipes` : ''}</span></div>` + P(S.skjult ? '' : S.quiz ? `${S.quiz.length} ${/^[-−]?1$/.test(String(S.quiz.length).trim()) ? 'question' : 'questions'}${(x => x ? ` et ${x} ${x === 1 ? 'manche spéciale' : 'manches spéciales'}` : '')(S.saker.filter(x => x !== 'quiz').length)}. ${!S.saker.some(x => x !== 'quiz') ? '' : S.velg ? S.hemP ? 'Avant chaque manche spéciale, l’un de vous choisit parmi trois.' : 'Avant chaque manche spéciale, le dernier au score choisit parmi trois.' : S.takt ? 'Touchez une manche spéciale pour voir les règles ou la changer.' : ''}` : 'Touchez une manche pour voir les règles ou la changer.') + (harTakt() ? `<details class="tilp" ${U.tilp ? 'open' : ''}><summary ${a('tilp')}>${ik('stjerne', 24)}<span><b>Manches spéciales : ${SRNAVN[takt()].toLowerCase()}</b><small>${takt() ? `1 toutes les ${PER[takt()]} questions` : 'Que des questions'}. Touchez pour changer</small></span>${I.pil}</summary><div class="b" style="margin-bottom:8px">Voulez-vous des manches spéciales ?</div><p class="dus sm" style="margin-bottom:10px">Une pause entre les questions, pour dessiner, mentir, voter ou courir.</p><div class="seg">${[[0, 'Non'], ['litt', 'Peu'], ['passe', 'Moyen'], ['mye', 'Beaucoup']].map(([v, t]) => chip(t, takt() === v, 'takt', v)).join('')}</div>${takt() && !S.skjult && !(minKv(S.kveld)?.sp || []).some(erRunde) ? `<div class="b" style="margin:16px 0 8px">Qui choisit les manches spéciales ?</div><div class="seg">${chip(S.hemP ? 'L’un de vous' : 'Le dernier au score', !!S.velg, 'velger', 1)}${chip('L’application', !S.velg, 'velger', 0)}</div>` : ''}</details>` : '') + `<div><div class="b" style="margin-bottom:8px">Les scores en cours de partie</div><div class="seg">${chip('Afficher', !S.hemP, 'hemP', 0)}${chip('Cacher jusqu’à la fin', !!S.hemP, 'hemP', 1)}</div>${S.hemP ? '<div style="height:8px"></div>' + P('Personne ne voit qui mène avant le verdict. Il n’y a alors pas de finale.', 'dus sm') : ''}</div>` + (S.skjult ? P((S.quiz ? S.quiz.length + ' questions, ' : '') + S.saker.filter(x => x !== 'quiz').length + ' des manches spéciales secrètes et ' + S.temaer.length + ' des thèmes secrets. Bonne chance.', '') + `<div style="border-top:1px solid rgba(251,244,243,.2)">${S.saker.filter(x => x !== 'quiz').map((x, i) => `<div class="sak"><span class="g">${i + 1}</span><span class="f">Secret</span>${ik('terning', 24)}</div>`).join('')}</div>` : (S.egenQ ? '' : `<button class="rad" ${a('fraSaker')}>${ik(TONER[S.tone][1], 26)}<span class="f"><span class="b">${TONER[S.tone][0]}, ${S.temaer.length ? S.temaer.length + (S.temaer.length === 1 ? ' thème' : ' thèmes') : 'tous les thèmes'}</span><small>Touchez pour changer l’ambiance et les thèmes</small></span>${I.pil}</button>`) + `${S.velg ? `<div class="lopk">${S.saker.map((x, i) => x === 'quiz' ? `<span>${S.quizD[S.saker.slice(0, i).filter(y => y === 'quiz').length].length}<small>question</small></span>` : `<b>${ik('stjerne', 24)}</b>`).join('')}</div>` : ''}<div>${(S.velg ? [] : S.saker).map((id, i) => S.takt && id === 'quiz' ? `<div class="spm3"><i></i><span>${(d => `${d.length} ${/^[-−]?1$/.test(String(d.length).trim()) ? 'question' : 'questions'}${S.egenQ ? '' : ', ' + ['faciles', 'normales', 'difficiles'][d[0].p - 1]}`)(S.quizD[S.saker.slice(0, i).filter(x => x === 'quiz').length])}</span></div>` : `<button class="sak" ${a('byttSak', i)}><span class="g">${S.takt ? S.saker.slice(0, i + 1).filter(x => x !== 'quiz').length : i + 1}</span><span class="f">${R[id].n}<small class="dus">${R[id].t}</small></span>${ik(R[id].ik || 'klubbe', 24)}</button>`).join('')}</div><div class="chips"><button class="chip med" ${a('forhand')}>${ik('skjerm', 18)}Essayer l’affichage télé</button>${KVELDER[S.kveld]?.[3] && !['pause', 'bil'].includes(S.kveld) ? `<button class="chip med" ${a('nyBland')}>${ik('terning', 18)}Mélanger encore</button>` : ''}${S.saker.length < 16 && !S.egenQ && !S.velg ? `<button class="chip" ${a('byttSak', S.saker.length)}>Ajouter une manche spéciale</button>` : ''}<button class="chip" ${a('ark', 'lagreKveld')}>Enregistrer la soirée</button></div>`) + (harFinale() ? `<div class="gull"><span class="g">La finale</span><span>Une question, jusqu’à 9 points</span></div>` : ''), fot: knapp('Ouvrir le tribunal', 'start') }),
  velgrunde() {
    const h = side(S.vk.hv);
    return { bg: 'gardin lys', topp: topp(delnavn(S.i), { h: hode() }), midt: `<div class="velgh">${ansikt(h, 60)}<div><h1 class="h">${E(h.n)} choisit</h1><p class="dus">${S.vk.sist ? `${lag() ? 'L’équipe' : E(h.n)} est en dernière place et décide de la suite.` : hemP() ? 'Le tribunal a tiré quelqu’un au sort.' : 'Égalité, le tribunal a donc tiré quelqu’un au sort.'}</p></div></div>` +
      S.vk.l.map((id, i) => `<button class="velgk" style="--i:${i};background-image:linear-gradient(90deg,rgba(18,3,7,.93) 34%,rgba(18,3,7,.35)),url(bilder/${LOVBRUDD[id]?.[1] || 'sal'}.webp)" ${a('velgRunde', id)}>${r3(id, 78)}<span><b class="g">${E(R[id].n)}</b><small>${E(LOVBRUDD[id]?.[0] || R[id].t)}</small><em>${GRUPPE[typeAv(id)]}</em></span></button>`).join(''), fot: knapp('Laisser l’appli choisir', 'velgRunde', tilf(S.vk.l), 'o') };
  },
  intro() {
    const id = S.saker[S.i], r = R[id], x = SLIK[id];
    return { bg: 'gardin lys rt rt-' + (id === 'quiz' ? 'quiz' : typeAv(id)), topp: topp(delnavn(S.i), { h: hode() }), midt: `<div class="nv ${id === 'quiz' ? '' : 'iscene'}" style="gap:16px;${id === 'quiz' ? '' : `background-image:linear-gradient(180deg,rgba(14,2,5,.12),rgba(14,2,5,.78)),url(bilder/${LOVBRUDD[id]?.[1] || 'sal'}.webp)`}">${r3(id, 104)}<h1 class="g" style="flex:1;font-size:clamp(30px,9vw,42px)">${E(id === 'quiz' && S.mineNavn ? S.mineNavn : r.n)}</h1></div>` + (LOVBRUDD[id]?.[1] === 'oppstilling' ? `<div class="rekkf">${R.hvem.alle().slice(0, 8).map((n, i) => `<span style="--i:${i}">${segl(n, 54)}<small>${E(n)}</small></span>`).join('')}</div>` : '') + (LOVBRUDD[id] ? `<div class="lovb"><small>L’affaire porte sur</small>${E(LOVBRUDD[id][0])}</div>` : '') + P(regelT(r), '') +
      (x ? `<div class="slikk"><b>${ik(K.kode ? 'skjerm' : 'haand', 22)}Comment répondre</b><p>${K.kode ? x.t : x.m}</p></div>` : '') + `<div><div class="b" style="margin-bottom:8px">Ce qui rapporte des points</div>${brikkeP(id)}</div>` + avgV(id) + (!K.kode && S.dommer ? `<div class="tur">${S.dommer ? segl(S.dommer, 44) : `<span class="lagi">${ik('haand', 26)}</span>`}<span><b>${S.dommer ? E(S.dommer) + ' est le juge' : 'Tout le monde participe'}</b><small>${S.dommer ? 'Lit à voix haute, voit la solution et donne les points.' : 'Posez le téléphone au milieu de la table, pour que tout le monde le voie.'}</small></span></div>` : '') +
      (S.temaNeste ? P(`Le thème est ${E(S.temaNeste)}.`, 'b') : '') + (S.dobbelSak === S.i ? P('Les points comptent double dans cette manche.', 'b') : ''), fot: (r.fys ? `<button class="lenke lys2" ${a('hopp')}>Pas pour nous, on passe</button>` : '') + knapp(id === 'quiz' ? 'Commencer le quiz' : S.takt ? 'Lancer la manche spéciale' : 'Lancer l’affaire', 'startSak') };
  },
  finale: () => ({ bg: 'gardin', topp: topp('La finale', { h: hode() }), midt: H('Tout peut encore basculer', 'stor') + P('Choisissez une question facile, normale ou difficile. En finale, elles rapportent 3, 6 ou 9 points.', '') + (S.sider.length === 2 ? '' : stolper()) + skive('Ouvrir<br>la finale', 'startFinale') }),
  runde() {
    const r = S.r, x = R[r.id].vis(r); const nr = r.finale ? 'La finale' : r.innskutt ? R[r.id].n : r.id === 'quiz' ? `Question ${quizFor() + r.t + 1} sur ${S.quiz.length}` : `${delnavn(S.i)}`;
    return { ...x, topp: topp(nr, { h: hode() }), varsel: 1 };
  },
  kjennelse() { const k = S.k, l = String(k.tittel).length, d = S.sider.filter(s => S.sider.length === 2 || k.d[s.id]); return { bg: 'gardin', topp: topp('La décision', { h: hode() }), midt: `<div>${P(E(k.over))}<h1 class="g" style="font-size:${l > 34 ? 26 : l > 20 ? 34 : l > 11 ? 44 : 60}px">${E(k.tittel)}</h1>${k.under ? `<p class="dus" style="margin-top:8px">${E(k.under)}</p>` : ''}</div><div class="slagflate"><svg viewBox="0 0 460 460" fill="none" stroke="#F0D59C" aria-hidden="true"><circle cx="230" cy="230" r="142" stroke-width="3" opacity=".85"/><circle cx="230" cy="230" r="172" stroke-width="2" opacity=".5"/><circle cx="230" cy="230" r="206" stroke-width="1.500" opacity=".3"/></svg>${bildeAv(k.tittel) ? `<div class="skive ansikt"><span><img src="${K.bilder[k.bk] || bildeAv(k.tittel)}" alt=""></span></div>` : '<div class="skive"><span>Juge<br>est tombé</span></div>'}</div>` + (S.sider.some(s => !S.prot?.includes(s.id)) && !k.prot && Object.values(k.d).some(Boolean) ? `<button class="protest" ${a('ark', 'protest')}>Objection !</button>` : k.prot ? P(E(k.prot), 'b') : ''), fot: (hemP() ? '' : d.length ? `<div class="poengs ${S.sider.length > 2 ? 'tett' : ''}">${d.map(s => `<div>${nv(s)}<span class="g">${tegn(k.d[s.id] || 0)}</span></div>`).join('')}</div>` : P('Aucun point cette fois.', 'dus')) + knapp(S.r.t + 1 < S.r.turer ? 'Question suivante' : S.r.innskutt ? 'Retour à l’affaire' : S.r.finale ? 'Lire le verdict' : 'Voir les scores', 'neste') }; },
  hendelse() {
    const h = HENDELSER[S.hend]; return { bg: 'gardin lys', topp: topp('Interruption au tribunal', { h: hode() }), midt: `<div class="stempel">${ik('lyn', 40)}</div>` + H(h.t, 'stor') + P(h.x, '') + (h.hva === 'side' ? sidevalg('hendS') : ['sp', 'arrest'].includes(h.hva) ? spvalg('hendP') : ''), fot: ['dobbel', 'auto'].includes(h.hva) ? knapp('Continuer', 'hendV', 'ok') : knapp('Passer', 'hendV', 'nei', 'o') };
  },
  stilling() {
    const igjen = S.i < S.saker.length, l = sist(), kanTema = igjen && l && ['Quiz', 'Quiz et mouvement'].includes(R[S.saker[S.i]].t) && !['naermest', 'tidslinje', 'sant', 'hint', 'felles', 'ekspert', 'hent', 'hviske'].includes(S.saker[S.i]) && !S.mineQ && !S.quiz || igjen && l && S.takt && !S.egenQ && erSp(S.i);
    if (kanTema) S.forslag ??= stokk(S.temaer.length > 2 ? S.temaer : POPULAERT).slice(0, 5);
    return { bg: 'floyel', topp: topp(`Après ${liten(delnavn(S.i - 1))}`, { h: hode() }), midt: (hemP() ? `<div class="hemmelig">${ik('bur', 56)}</div>` + H('Qui est en tête ?', 'stor') + P('Seul le tribunal le sait. Les scores sont cachés jusqu’au verdict.', '') : (S.tok ? `<div class="tok">${ansikt(side(S.tok[0]), 44)}<span>${E(side(S.tok[0]).n)} a gagné ${E(R[S.saker[S.i - 1]]?.n || 'runden')}</span><b class="g">+${S.tok[1]}</b></div>` : '') + H(ledeTekst()) + (S.sider.length === 2 ? vekt() : stolper())) + (!erSp(S.i - 1) && S.saker[S.i - 1] ? `<div class="liker"><span>${E(R[S.saker[S.i - 1]].n)}, c’était bien ?</span>${chip('On en veut plus', V.liker?.[S.saker[S.i - 1]] === 1, 'liker', S.saker[S.i - 1] + ':1')}${chip('Plus jamais ça', V.liker?.[S.saker[S.i - 1]] === -1, 'liker', S.saker[S.i - 1] + ':-1')}</div>` : ''), ark: (kanTema ? `<div class="b" style="margin:8px 0 10px">${E(l.n)} est à la traîne et choisit le thème des prochaines questions</div><div class="chips" style="margin-bottom:14px">${S.forslag.map(t => chip(E(t), S.temaNeste === t, 'temaNeste', t)).join('')}</div>` : `<div class="b" style="margin:8px 0 14px">${igjen ? erSp(S.i) && S.takt ? `Maintenant ${S.quizD[quizNr()].length} ${/^[-−]?1$/.test(String(S.quizD[quizNr()].length).trim()) ? 'question' : 'questions'}` : S.takt ? 'Prochaine manche spéciale' : 'Prochaine affaire' : harFinale() ? 'Il ne reste que la finale' : 'Toutes les affaires sont closes'}</div>`) + (igjen && !S.skjult && !erSp(S.i) ? `<details class="ettk"><summary>${ik(R[S.saker[S.i]].ik || 'klubbe', 26)}<span><b>${rnavn(S.saker[S.i])}</b><small>Touchez pour les règles et les points</small></span>${I.pil}</summary>${kortHtml(S.saker[S.i])}</details>` : '') + `<div class="ark" style="padding:0;animation:none">${knapp(igjen ? S.takt ? erSp(S.i) ? 'Question suivante' : 'Prochaine manche spéciale' : 'Prochaine affaire' : harFinale() ? 'À la finale' : 'Lire le verdict', 'videre')}</div>` };
  },
  slutt() {
    const l = [...S.sider].sort((x, y) => y.p - x.p), v = l[0], uav = l[0].p === l[1].p, pr = priser();
    return { bg: 'gardin', topp: topp('Le verdict', { h: `<button class="ik" aria-label="Commencer" ${a('ga', 'hjem')}>${I.x}</button>` }), midt: `<div class="dok"><div class="nv" style="justify-content:space-between">${LOGO}<span class="dus sm">${E(S.dato)}</span></div><h1 class="g">${uav ? 'Personne n’a raison.' : E(v.n) + '<br>a raison.'}</h1>${!uav && v.folk.some(bildeAv) ? `<div class="vinnere">${v.folk.map(n => segl(n, 46)).join('')}</div>` : ''}<div style="min-height:52px;padding-right:112px" class="dus">${l.length === 2 ? `${v.p} à ${l[1].p}` : `${v.p} ${/^[-−]?1$/.test(String(v.p).trim()) ? 'point' : 'points'}`}${harFinale() ? ',<br>décidé en finale' : ''}</div><div class="skive"><span>${v.p}</span></div>${pr.length ? `<div class="b" style="margin:14px 0 8px">Les prix de la soirée</div>${pr.map(p => `<div class="rad"><span class="f"><span class="b">${p[0]}</span><small>${p[2]}</small></span><span class="g" style="font-size:22px">${E(p[1])}</span></div>`).join('')}` : ''}${lag() && !S.snylt && !uav && v.folk.length > 1 ? `<div class="rad" style="display:block;padding:10px 0"><div class="b">Le passager clandestin</div><div class="sm dus" style="margin-bottom:8px">Qui a le moins parlé dans l’équipe gagnante ?</div><div class="chips">${v.folk.map(n => chip(E(n), false, 'snylt', n)).join('')}</div></div>` : ''}</div>`, fot: (S.logg?.length ? `<button class="lenke lys2" ${a('ark', 'protokoll')}>Lire le procès-verbal</button>` : '') + (S.tegn?.length || albumL().length ? knapp(`L’album de la soirée, ${(S.tegn?.length || 0) + albumL().length} ${/^[-−]?1$/.test(String((S.tegn?.length || 0) + albumL().length).trim()) ? 'photo' : 'photos'}`, 'ark', 'galleri', 'o') : '') + `<div class="to">${knapp('Enregistrer l’image', 'del', undefined, 'o')}${uav ? knapp('Nouvelle soirée', 'ga', 'hjem', 'o') : knapp('Prononcer une peine', 'straff', undefined, 'o')}</div>` + knapp('Encore une manche', 'omigjen') };
  },
  straff() { const l = sist(); return { bg: 'floyel', topp: topp('Le verdict', { tilb: ['scr', 'slutt'] }), midt: P(`La peine de ${E(l ? l.n : 'Le perdant')} :`) + H(E(S.straff), 'h') + skive('Tirer<br>à nouveau', 'straff'), fot: knapp('La peine est acceptée', 'omigjen') }; },
  innst() { // Personvernsiden gjelder bare iOS-appen, så lenken vises bare der
    const rad = (t, u, h, navn, v, x = '') => `<button class="innr" ${x} ${a(navn, v)}><span class="f"><b>${t}</b>${u ? `<small>${u}</small>` : ''}</span>${h}</button>`;
    const bryter = (t, u, pa, navn) => rad(t, u, '<i class="bryter"></i>', navn, undefined, `role="switch" aria-checked="${!!pa}"`);
    const del = (t, x) => `<section class="inng"><h2>${t}</h2><div>${x}</div></section>`, tall = n => n.toLocaleString('fr-FR'), brukt = Object.keys(V.minne).length, bilder = new Set([...spBilder(), ...ANDRE.flatMap(n => Object.keys(les(n, null)?.bilder || {})).filter(k => k !== '__ny')]).size;
    return { bg: 'papir', topp: topp('Profil', { tilb: ['ga', V.profil ? 'profil' : 'nyProfil'] }), midt: H('Réglages') +
      del('Pendant la partie', bryter('Son', 'Marteau, compte à rebours et fanfares', V.lyd, 'lyd') + (navigator.vibrate && matchMedia('(pointer:coarse)').matches ? bryter('Vibrations', 'Quand le marteau frappe et quand vous touchez l’écran', V.vib !== false, 'vib') : '') +
        (window.FASIT_SPRAK ? rad('Langue', SPRAAK[MITT], '<span class="innh">Changer</span>', 'ark', 'sprak') : '')) +
      del('Données enregistrées', rad('Questions déjà posées', `${tall(brukt)} sur ${tall(antallInnhold())} ont été posées. Elles ne reviennent que quand vous avez eu toutes les autres.${skyD ? ' Mémorisé sur votre compte.' : ''}`, '<span class="innh">Réinitialiser</span>', 'ark', 'nullstill', brukt ? '' : 'disabled') +
        rad('Photos des joueurs', bilder ? `${bilder} ${bilder === 1 ? 'photo' : 'photos'}, uniquement sur cet appareil.` : 'Aucune photo enregistrée.', '<span class="innh">Effacer</span>', 'ark', 'slettBilder', bilder ? '' : 'disabled')) +
      del('À propos de Fasit', rad('Sources et licences', '', I.pil, 'ark', 'kilder') + `${window.FASIT_APP ? `<a class="innr personvern" href="https://liedigital.com/fasit/privacy" target="_blank" rel="noopener"><span class="f"><b>Confidentialité</b></span>${I.pil}</a>` : ''}<a class="innr kontakt" href="mailto:fasit@liedigital.com"><span class="f"><b>Contact</b><small>fasit@liedigital.com</small></span>${I.pil}</a>`) + LAGETAV };
  },
  profil() {
    const p = V.profil, s = stat(); if (!p) return SKJERM.nyProfil();
    return { bg: 'floyel', topp: topp('Commencer', { tilb: ['ga', 'hjem'], h: `<button class="ik" aria-label="Réglages" ${a('ga', 'innst')}>${I.valg}</button>` }), midt: `<button class="nv" style="gap:16px;text-align:left" aria-label="Modifier le profil" ${a('ga', 'nyProfil')}>${segl(p.navn, 92)}<span><span class="g" style="font-size:38px;display:block">${E(p.navn)}</span><span class="dus sm">${s.tittel}. Touchez pour modifier.</span></span></button>` + `<div class="tall"><div><span class="g">${s.vunnet}</span><span>Gagné</span></div><div><span class="g">${s.tapt}</span><span>Perdu</span></div><div><span class="g">${s.snitt}</span><span>Place moyenne</span></div></div>` + (s.spilt ? `<div class="bar" role="img" aria-label="${s.vunnet} victoires sur ${s.spilt}"><i style="width:${s.vunnet / s.spilt * 100}%"></i></div>` : '') + `<div class="to">${knapp('Mes quiz', 'ga', 'mine', 'o')}${knapp('Nouvelle soirée', 'settRetten')}</div><h2 class="h liten">Soirées passées</h2>` + (V.hist.length ? `<div>${V.hist.map((h, i) => `<button class="rad" ${a('hist', i)}><span class="plass">${h.meg === 'dommer' ? ik('klubbe', 22) : h.plass ? h.plass + '.' : ik('folk', 22)}</span><span class="f"><span class="t">${E(h.navn)}</span><small>${E(h.dato)}, ${h.meg === 'dommer' ? 'vous étiez juge' : h.plass ? (h.vunnet ? 'vous avez gagné' : `place ${h.plass} sur ${h.av}`) : 'sans vous'}</small></span>${I.pil}</button>`).join('')}</div>` : P('Votre première soirée apparaîtra ici après le verdict.', '')) + (s.dømt ? P(`Vous avez été juge ${s.dømt} ${s.dømt === 1 ? 'fois' : 'fois'}.`, 'dus sm') : '') };
  },
  nyProfil: () => ({ bg: 'papir', topp: topp(V.profil ? 'Profil' : 'Commencer', { tilb: ['ga', V.profil ? 'profil' : 'hjem'], h: V.profil ? '' : `<button class="ik" aria-label="Réglages" ${a('ga', 'innst')}>${I.valg}</button>` }), midt: H(V.profil ? 'Modifier le profil' : 'Créer votre profil') + `<div style="align-self:center" id="seglvis">${bildeAv('__ny') ? segl('__ny', 150) : V.profil && bildeAv(V.profil.navn) ? segl(V.profil.navn, 150) : seglSvg(U.pe ?? V.profil?.e ?? 0, U.pf ?? V.profil?.f ?? 0, 132)}</div>` + `<div style="align-self:center"><button class="k" style="padding:0 22px;gap:10px" ${a('ark', 'bilde:' + (V.profil && !U.pn ? V.profil.navn : '__ny'))}>${ik('kamera', 22)}${bildeAv('__ny') || (V.profil && bildeAv(V.profil.navn)) ? 'Changer la photo de profil' : 'Ajouter une photo de profil'}</button></div>` + `<div><label for="pn">Votre nom</label><input type="text" id="pn" data-i="felt" data-v="pn" data-enter="lagreProfil" maxlength="14" autocomplete="off" value="${E(U.pn ?? V.profil?.navn ?? '')}" style="margin-top:8px"></div><div><div class="b" style="margin-bottom:8px">Sans photo : choisissez un symbole</div><div class="merker">${SEGLIK.map((k, i) => `<button aria-label="Symbole ${i + 1}" aria-pressed="${(U.pe ?? V.profil?.e ?? 0) === i}" ${a('pe', i)}>${ik(k, 26)}</button>`).join('')}</div></div><div><div class="b" style="margin-bottom:8px">Couleur</div><div class="merker">${SEGLF.map((c, i) => `<button aria-label="Couleur ${i + 1}" aria-pressed="${(U.pf ?? V.profil?.f ?? 0) === i}" style="--c:${c}" class="fv" ${a('pf', i)}></button>`).join('')}</div></div>` + (U.feil ? P(E(U.feil), 'b sm') : P('Utilisez toujours le même nom, et la soirée comptera dans vos statistiques.', 'dus sm')), fot: knapp('Enregistrer le profil', 'lagreProfil') }),
  mine: () => ({ bg: 'floyel', topp: topp('Commencer', { tilb: ['ga', 'hjem'] }), midt: H('Quiz') + quizhylle('apneMine', 'valgFerdig') }),
  hent() {
    const m = minKv('mine' + U.rediger), ant = Object.values(U.mx).reduce((x, y) => x + y, 0), mine = m ? m.sp.filter(mitt).length : 0, n = U.lt.length;
    return { bg: 'papir', topp: topp('Le quiz', { tilb: ['ga', 'rediger'] }), midt: H('Composer un quiz') + P(mine ? `Vous avez écrit ${mine} ${mine === 1 ? 'question' : 'questions'}. Choisissez ce que l’appli ajoute.` : 'Choisissez comment l’appli remplit le quiz. Vous pourrez ensuite changer et écrire vos questions.') +
      `<section class="ledd3"><b class="nr3">1</b><div><h2 class="b">Combien de chaque ?</h2><div class="chips">${Object.entries(MIKS).map(([k, x]) => chip(x[0], JSON.stringify(x[1]) === JSON.stringify(U.mx), 'mxP', k)).join('')}</div><div class="mxl">${[...Object.entries(MAATE), ['bilde', ['Question en image', 'kamera']]].map(([k, t]) => `<div class="mxr m-${k}"><span class="spki">${ik(t[1], 22)}</span><span class="f"><b>${t[0]}</b></span><button class="ik" aria-label="Moins : ${t[0]}" ${a('mxA', k + ':-1')} ${U.mx[k] ? '' : 'disabled'}>${I.minus}</button><span class="g">${U.mx[k] || 0}</span><button class="ik" aria-label="Plus : ${t[0]}" ${a('mxA', k + ':1')}>${I.pluss}</button></div>`).join('')}</div></div></section>` +
      `<section class="ledd3"><b class="nr3">2</b><div><h2 class="b">Sur quels thèmes ?</h2><p class="dus sm">${n ? 'Touchez un thème pour le retirer.' : 'Si vous ne choisissez rien, ce sera un peu de tout.'}</p>${temavelger(U.lt, 'lagT')}</div></section>` +
      `<section class="ledd3"><b class="nr3">3</b><div><h2 class="b">Quelle difficulté ?</h2><div class="chips">${NIVA.map((t, i) => chip(t, U.ln === i, 'lagN', i)).join('')}</div></div></section>`,
      fot: (mine || m?.sp.length ? `<div class="seg">${chip('Tout mélangé', U.mp === 'stokk', 'mxS', 'stokk')}${chip('Ajouter à la fin', U.mp === 'slutt', 'mxS', 'slutt')}</div>` : '') + knapp(ant ? `Ajouter ${ant} ${/^[-−]?1$/.test(String(ant).trim()) ? 'question' : 'questions'}` : 'Choisissez au moins une question', 'lagFerdig', undefined, '', !ant) };
  },
  rediger() {
    const m = minKv('mine' + U.rediger); if (!m) return SKJERM.mine();
    if (m.kveld) return { bg: 'papir', topp: topp('Mes quiz', { tilb: ['ga', 'mine'], h: `<button class="slettk" ${a('spSlettQ', m.id)}>${ik('kasse', 20)}Effacer</button>` }), midt: H(E(m.navn)) + `<div>${m.kveld.saker.map((x, i) => `<div class="rad"><span class="f b">${i + 1}. ${R[x]?.n || ''}</span></div>`).join('')}</div>`, fot: knapp('Jouer la soirée', 'spillMine') };
    const tom = !m.sp.length, legg = `<div class="leggr"><button class="storp" ${a('skrivEget')}><span class="lagi">${ik('blyant', 28)}</span><b>Créer mes questions</b></button><button class="storp" ${a('tilHent')}><span class="lagi">${ik('terning', 28)}</span><b>Ajouter des questions toutes prêtes</b></button></div>`;
    return { bg: 'papir', topp: topp('Mes quiz', { tilb: ['ga', 'mine'], h: (tom ? '' : `<button class="slettk" ${a('forhand')}>${ik('skjerm', 20)}Essayer sur la télé</button>`) + `<button class="slettk" ${a('spSlettQ', m.id)}>${ik('kasse', 20)}Effacer</button>` }), midt: `<input type="text" id="mn" aria-label="Nom du quiz" data-i="mineNavn" maxlength="24" autocomplete="off" placeholder="Donnez un nom au quiz" value="${E(m.navn)}" class="navnf">` + (tom ? P('Faites l’un des deux, ou les deux.', '') : '') + legg + (tom ? '' : `<button class="rad srrad" ${a('ark', 'srSpor')}>${ik('stjerne', 28)}<span class="f"><span class="b">${m.sr === undefined ? 'Voulez-vous des manches spéciales ?' : 'Manches spéciales : ' + SRNAVN[m.sr].toLowerCase()}</span><small>${m.sr ? `1 toutes les ${PER[m.sr]} questions. L’appli les ajoute pendant la partie` : m.sr === 0 ? 'Que des questions. Touchez pour changer' : 'Touchez pour choisir'}</small></span>${I.pil}</button><div class="nv" style="justify-content:space-between"><h2 class="b">${antSp(m)} ${/^[-−]?1$/.test(String(antSp(m)).trim()) ? 'question' : 'questions'}</h2><button class="chip med" aria-pressed="${!!U.visSv}" ${a('visSv')}>${ik('oye2', 18)}${U.visSv ? 'Cacher' : 'Afficher'}</button>${m.sp.length > 2 ? `<button class="chip med" ${a('stokkSp')}>${ik('bytte', 18)}Mélanger</button>` : ''}</div><div class="mxbar" role="img" aria-label="${m.sp.filter(mitt).length} à vous et ${m.sp.filter(e => !mitt(e) && !erRunde(e)).length} de l’appli">${m.sp.map(e => `<i class="m-${erRunde(e) ? 'runde' : svarmaate(e)} ${mitt(e) ? 'mitt' : ''}"></i>`).join('')}</div><div class="spkl">${m.sp.map((e, i) => { const ru = erRunde(e), t = ru ? 'runde' : svarmaate(e), r1 = R[e.id]; return `<div class="spk m-${t}"><button class="spkh" ${a('apneSpm', i)}><span class="spki">${ik(ru ? r1?.ik || 'lyn' : MAATE[t][1], 22)}</span><span class="f"><small>${i + 1}. ${ru ? 'Manche spéciale' : MAATE[t][0]}${mitt(e) ? '<em>De vous</em>' : ''}</small><b>${E(ru ? r1?.n || '' : e.q)}</b><small>${ru ? (r1?.tv ? 'Il faut une télé et des téléphones' : r1?.t || '') : U.visSv ? E(e.a) + (e.enh ? ' ' + E(e.enh) : '') : 'La réponse est cachée'}</small></span></button><span class="spkf"><button aria-label="Monter" ${a('spOpp', i)} ${i ? '' : 'disabled'}>${pilO}</button><button aria-label="Descendre" ${a('spOpp', i + 1)} ${i < m.sp.length - 1 ? '' : 'disabled'}>${pilN}</button></span></div>`; }).join('')}</div>`), fot: knapp('Jouer le quiz', 'spillMine', undefined, '', !antSp(m) && !m.sp.length) };
  },
  spm() {
    const x = U.sp, m = minKv('mine' + U.rediger); if (!x || !m) return SKJERM.rediger(); const ny = U.ei === undefined, felt = (id, v, ph, enter = '') => `<input type="text" id="${id}" data-i="spf" data-v="${id}" maxlength="${id === 'q' ? 140 : 60}" autocomplete="off" placeholder="${ph}" aria-label="${ph}" value="${E(v)}" ${enter ? `data-enter="${enter}"` : ''}>`;
    const svar = { valg: () => `<div class="b">Les réponses. Touchez le cercle à côté de la bonne.</div><div class="svarb">${[0, 1, 2, 3].map(i => `<div class="svb b${i}"><button class="rr" aria-label="La réponse ${i + 1} est la bonne" aria-pressed="${x.r === i}" ${a('spRett', i)}>${x.r === i ? hakeS : ''}</button>${felt('s' + i, x.s[i], i < 2 ? 'Réponse ' + (i + 1) : 'Réponse ' + (i + 1) + ', facultative')}</div>`).join('')}</div>`,
      sant: () => `<div class="b">Qu’est-ce qui est juste ?</div><div class="to stt">${['Vrai', 'Faux'].map((t, i) => `<button class="b${1 - i}" aria-pressed="${x.r === i}" ${a('spRett', i)}>${x.r === i ? hakeS : ''}${t}</button>`).join('')}</div>`,
      skriv: () => `<label for="a">Bonne réponse</label>${felt('a', x.a, 'La réponse')}` + P('Les petites fautes passent.', 'dus sm'), klubba: () => `<label for="a">Bonne réponse</label>${felt('a', x.a, 'La réponse')}` + P('Le plus rapide répond à voix haute. C’est vous qui tranchez.', 'dus sm'), tall: () => `<div class="to"><div><label for="a">Bon nombre</label><input type="text" inputmode="decimal" id="a" data-i="spf" data-v="a" maxlength="14" autocomplete="off" value="${E(x.a)}"></div><div><label for="enh">Unité</label>${felt('enh', x.enh, 'km, ans, euros')}</div></div>` + P('La meilleure estimation gagne les points.', 'dus sm') }[x.type]();
    return { bg: 'papir', topp: topp('Le quiz', { tilb: ['ga', 'rediger'], h: ny ? '' : `<button class="ik" aria-label="Effacer la question" ${a('spSlett')}>${I.x}</button>` }), midt: `<div class="b">Comment doit-on répondre ?</div><div class="maater">${Object.entries(MAATE).map(([k, t]) => `<button aria-pressed="${x.type === k}" ${a('spType', k)}>${ik(t[1], 24)}<span>${t[0]}</span></button>`).join('')}</div>` + `<div><label for="q">${x.type === 'sant' ? 'Affirmation' : 'Question'}</label>${felt('q', x.q, x.type === 'sant' ? 'Lyon est plus grande que Marseille' : x.type === 'tall' ? 'Combien de marches y a-t-il dans cette maison ?' : 'Comment s’appelait le chien de mamie ?')}</div>` + `<div class="spbi">${x.bi ? `<img src="${x.bi.d || x.bi.f}" alt="L’image de la question"><div><div class="b">Apparition de l’image</div><div class="chips">${Object.entries(BILDEM).map(([k, t]) => chip(t, x.bi.m === k, 'spBiM', k)).join('')}</div><button class="lenke" ${a('spBiV')}>Retirer l’image</button></div>` : `<label class="ta k o">${ik('kamera', 22)}<span style="margin-left:9px">Ajouter une image</span><input type="file" accept="image/*" class="skjult" data-spb="1"></label>`}</div><div style="display:grid;gap:10px">${svar}</div>` + `<div class="beggem"><p>${ik('haand', 20)}<span><b>Sur un seul téléphone</b>${SLIKM[x.type].k}</span></p><p>${ik('skjerm', 20)}<span><b>Sur la télé</b>${SLIKM[x.type].kt}</span></p></div>` + `<div class="to"><div><div class="b">Secondes sur la télé</div><div class="seg" style="margin-top:8px">${[15, 30, 60].map(t => chip(t, x.tid === t, 'spTid', t)).join('')}</div></div><div><div class="b">Points</div><div class="seg" style="margin-top:8px">${[1, 2, 3].map(t => chip(t, x.p === t, 'spPo', t)).join('')}</div></div></div>` + (!ny && !mitt(m.sp[U.ei] || {}) ? knapp(`${ik('bytte', 20)}<span style="margin-left:8px">Remplacer par une autre</span>`, 'spBytt', undefined, 'o') : '') + (U.feil ? P(E(U.feil), 'b') : ''), fot: ny ? `<div class="to">${knapp('Enregistrer', 'spLagre', undefined, 'o')}${knapp('Enregistrer et créer', 'spLagre', 1)}</div>` : knapp('Enregistrer', 'spLagre') };
  },
};
const antallInnhold = () => QUIZ.length + LINEUP.flat().length + DEBATT.flat().length + Object.values(SOSIALT).flat(2).length + [TALL, PASTAND, TIDSLINJE, HINT, FELLES, OPPDRAG, FORKLAR, LYD, HENT, OMVENDT, HVISKE].reduce((s, x) => s + x.length, 0);
const spKnapper = () => ['runde', 'intro', 'kjennelse'].includes(S?.scr) ? `${S.scr === 'runde' && !S.r?.innskutt ? `<button class="regelk" ${a('ark', 'regler')}>Règles</button>` : ''}<button class="regelk av" ${a('ark', 'avslutt')}>Arrêter</button>` : '';
const hode = () => { const n = S.krefter?.filter(k => !k.brukt).length; return (K.kode ? '' : spKnapper()) + (S.scr !== 'ed' && (K.kode || S.dommer) ? `<button class="ik" aria-label="Intervenir comme juge" ${a('ark', 'vert')}><span class="mynt">${ik('klubbe', 20)}</span></button>` : '') + `<button class="ik" aria-label="Menu" ${a('ark', 'meny')}>${I.pause}</button>`; };
function priser() {
  const p = [], b = k => { const m = Math.max(...S.sider.map(s => s[k])); const v = S.sider.filter(s => s[k] === m); return m > 0 && v.length === 1 ? v[0].n : null; };
  if (b('rett')) p.push(['Le cerveau de la soirée', b('rett'), 'le plus de bonnes réponses']);
  if (S.flaks) p.push(['Un coup de chance', S.flaks.n, 'meilleure estimation']);
  if (S.snylt) p.push(['Le passager clandestin', S.snylt, 'a le moins parlé dans l’équipe gagnante']);
  return p;
}

// ---------- ark over skjermen ----------
const ARK = {
  vert() {
    const n = S.krefter?.filter(k => !k.brukt).length, arr = Object.keys(S.arrest || {}).filter(iArrest);
    if (O.n) return H(E(O.n), 'h liten') + `<div class="vgrid">${[['juks', 'oye2', 'Tricherie !', 'Perd 2 points'], ['forakt', 'boble', 'Outrage au tribunal', 'Perd 1 point'], iArrest(O.n) ? ['ut', 'nokkel', 'Libérer', 'Revient dans la partie'] : ['arrest', 'bur', 'En cellule', 'Hors jeu jusqu’à la fin de l’affaire'], ['bonus', 'stjerne', 'Bien joué', 'Gagne 1 point']].map(x => `<button class="storp" ${a('grip', x[0])}><span class="lagi">${ik(x[1], 26)}</span><b>${x[2]}</b><small class="dus">${x[3]}</small></button>`).join('')}</div>` + knapp('Retour', 'ark', 'vert', 'o');
    return H('Le juge intervient', 'h liten') + (S.naade ? `<div class="varsel" style="margin:0">${E(S.naade)} demande grâce depuis sa cellule</div>` : '') + P('De qui s’agit-il ?') + vegg(flettet(), x => portrett(x, { act: 'vertN', v: x, kl: iArrest(x) ? 'bur' : '' })) + knapp('Silence dans la salle !', 'stille', undefined, 'o') + (S.dommer && n && ['runde', 'kjennelse'].includes(S.scr) ? knapp(`Pouvoirs du juge, encore ${n}`, 'ark', 'krefter', 'o') : '') + knapp('Fermer', 'ark', '');
  },
  pbilde() { const n = O.n, b = bildeAv(n), navn = n.startsWith('__') ? 'deg' : n; return H(navn === 'deg' ? 'Votre photo de profil' : `Photo de profil de ${E(n)}`, 'h liten') + `<div class="bforh">${b ? `<img src="${b}" alt="">` : segl(n.startsWith('__') ? 'deg' : n, 120)}</div><label class="ta k">${ik('kamera', 22)}<span>Prendre une photo</span><input type="file" accept="image/*" capture="user" class="skjult" data-bilde="${E(n)}"></label><label class="ta k o">${ik('palett', 22)}<span>Choisir dans la photothèque</span><input type="file" accept="image/*" class="skjult" data-bilde="${E(n)}"></label>` + (U.feil ? P(E(U.feil), 'b') : '') + (b ? `<button class="lenke" ${a('bildeBort')}>Retirer l’image</button>` : '') + knapp('Terminé', 'ark', '', 'o') + P('La photo est enregistrée sur cet appareil. Dans une salle, elle est aussi envoyée à la télé et aux autres téléphones.', 'dus sm'); },
  kilder: () => H('Sources et licences', 'h liten') + P('Les données des pays viennent de world-countries (ODbL) et les drapeaux de flag-icons (MIT). Les polices sont Gloock et Instrument Sans (SIL OFL). Les images 3D ont été créées pour Fasit.') + (BILDER.length ? '<div class="b">Qui a pris les photos ?</div>' + P('Les animaux et la nature viennent d’iNaturalist, l’espace de la NASA. Les photos sont recadrées, et la licence suit chaque nom.') + `<div class="kilder">${KREDITT.map(k => `<p><b>${E(k[0])}</b> ${E(k[1])}, ${E(k[2])}<br><small>${E(k[3])}</small></p>`).join('')}</div>` : '') + knapp('Fermer', 'ark', ''),
  nullstill: () => H('Réinitialiser les questions posées ?', 'h liten') + P('Toutes les questions pourront revenir, même celles que vous venez d’avoir.') + knapp('Réinitialiser', 'nullstill') + knapp('Annuler', 'ark', '', 'o'),
  sprak: () => H('Langue', 'h liten') + P('Chaque langue a ses propres questions, ses réglages et ses soirées passées.') + `<div class="chips">${Object.entries(SPRAAK).map(([k, n]) => `<button class="chip" lang="${k}" aria-pressed="${k === MITT}" ${a('sprak', k)}>${n}</button>`).join('')}</div>` + knapp('Fermer', 'ark', '', 'o'),
  slettBilder: () => H('Effacer les photos des joueurs ?', 'h liten') + P('Votre photo de profil disparaît aussi. Les noms, les quiz et les soirées passées restent.') + knapp('Effacer les photos', 'slettBilder') + knapp('Garder', 'ark', '', 'o'),
  avslutt() { const r = S.r, egen = !(r?.innskutt || r?.finale), q = erSp(S.i) && S.scr !== 'intro', n = S.saker[S.i + 1]; return H('Voulez-vous arrêter ?', 'h liten') + (egen ? knapp(q ? n && n !== 'quiz' ? 'Aller à la manche spéciale' : 'Passer le reste des questions' : 'Terminer cette manche', 'hopp') + P(`Vous gardez les points et passez à ${q ? n && n !== 'quiz' ? rnavn(n) : 'stillingen' : 'stillingen'}.`, 'dus sm') : '') + knapp('Terminer tout le quiz', 'sluttNaa', undefined, egen ? 'o' : '') + P(S.logg?.length ? 'Vous voyez tout de suite qui gagne, et la soirée est enregistrée.' : 'Personne n’a encore de points, rien ne sera enregistré.', 'dus sm') + knapp('Continuer à jouer', 'ark', '', 'o'); },
  regler() { const id = S.scr === 'runde' ? S.r.id : S.saker[S.i]; if (!R[id]) return ''; return H(rnavn(id), 'h liten') + (S.r?.finale && S.scr === 'runde' ? P('En finale, les questions rapportent 3, 6 ou 9 points.', 'b') : '') + kortHtml(id, id === 'quiz' && S.scr === 'runde' ? S.r.type : '') + (S.dobbelSak === S.i ? P('Tous les points comptent double dans cette affaire.', 'b') : '') + knapp('Retour à la partie', 'ark', ''); },
  alleRegler() {
    const kort = id => `<details><summary>${r3(id, 46)}<span><b>${E(R[id].n)}</b><small>${R[id].tv ? 'Uniquement sur la télé' : LOVBRUDD[id]?.[0] || E(R[id].t)}</small></span>${I.pil}</summary>${R[id].tv ? P(E(R[id].regel)) + `<table class="ptab">${POENG[id].p.map(([t, v]) => `<tr class="${v[0] === '−' ? 'tap' : ''}"><td>${t}</td><td>${v}</td></tr>`).join('')}</table>` : kortHtml(id)}</details>`;
    const l = spesialer();
    return H('Manches spéciales', 'h liten') + P('Voici les manches spéciales qui peuvent surgir entre les questions, aussi souvent que vous voulez. Touchez une carte pour voir les règles et les points.') +
      [...new Set(Object.values(GRUPPE))].map(g => `<div class="aller"><h2 class="b">${g}</h2>${l.filter(id => GRUPPE[typeAv(id)] === g).map(kort).join('')}</div>`).join('') +
      `<div class="pfel"><b>Les questions ordinaires ne sont pas des manches spéciales</b><p>Quatre choix, vrai ou faux, deviner le nombre, écrire la réponse et qui frappe d’abord ne sont que des façons de répondre. Elles se mélangent toutes seules dans le quiz.</p></div><div class="pfel"><b>Toujours valable</b><p>Personne ne descend sous zéro. Si les équipes n’ont pas la même taille, l’appli équilibre les points.</p></div>` + knapp('Fermer', 'ark', '');
  },
  srSpor() {
    const m = minKv('mine' + U.rediger), n = antSp(m);
    return H('Voulez-vous des manches spéciales ?', 'h liten') + P('Une manche spéciale est une pause entre les questions. Vous dessinez, mentez, votez les uns pour les autres ou courez. L’appli en choisit qui vous vont.') +
      `<div>${['litt', 'passe', 'mye'].map(k => radio('srVelg', k, m.sr === k, SRNAVN[k], `1 toutes les ${PER[k]} questions${n > 1 ? `. Cela fait ${srAnt(n, k)} avec ${n} questions` : ''}`)).join('')}${radio('srVelg', 0, m.sr === 0, 'Non', 'Que des questions, comme dans un quiz classique')}</div>` + knapp('Voir ce que sont les manches spéciales', 'ark', 'alleRegler', 'o');
  },
  protest: () => H('Objection !', 'h liten') + (O.s ? P(`${E(side(O.s).n)} a 15 secondes pour expliquer pourquoi la décision est injuste. ${S.dommer ? E(S.dommer) : 'Le reste du tribunal'} tranche.`) + knapp('Accepté, les points sont annulés', 'protDom', 1) + knapp('Rejeté, l’objection coûte un point', 'protDom', 0, 'o') : P('Chacun peut faire objection une fois par soirée. Qui fait objection ?') + sidevalg('protSide', null, S.sider.filter(s => !S.prot?.includes(s.id)))) + knapp('Annuler', 'ark', '', 'o'),
  protokoll: () => H('Le procès-verbal', 'h liten') + `<div>${(S.logg || []).map((l, i) => `<div class="rad"><span class="plass">${i + 1}</span><span class="f"><span class="b">${E(l.t)}</span><small>${E(l.n)}${l.p ? '. ' + E(l.p) : ''}</small></span><span class="sm b" style="text-align:right">${l.d.map(x => `${E(x[0])} ${x[1] > 0 ? '+' : ''}${x[1]}`).join('<br>') || 'Aucun point'}</span></div>`).join('')}</div>` + knapp('Fermer', 'ark', ''),
  krefter: () => H('Les pouvoirs du juge', 'h liten') + P('Trois par soirée. Tout le monde le voit quand vous en utilisez un.', 'dus sm') + S.krefter.map((k, i) => { const x = KRAFT[k.id], av = k.brukt || (x[2] === 'na' && !kanOmkamp()) || (k.id === 'bytt' && (!lag() || S.sider.length > 2 || S.byttet)) || (k.id === 'lyn' && (S.scr !== 'runde' || S.r.innskutt)); return `<button class="kraft" ${a('kraft', i)} ${av ? 'disabled' : ''}><span class="f"><span class="g">${x[0]}</span><span class="sm">${k.brukt ? 'Utilisé' : av ? 'Impossible pour l’instant' : x[1]}</span></span><span class="mynt" aria-hidden="true">§</span></button>`; }).join(''),
  kraft() {
    const k = S.krefter[O.i], x = KRAFT[k.id]; let m = '';
    if (x[2] === 'side') { if (k.id === 'skatt') m += `<div class="fasit"><div class="dus sm">Rapportez</div><div class="g">${E(O.ting ??= tilf(SKATT))}</div></div>`; m += `<div class="b">${k.id === 'skatt' ? 'Qui a été le premier ?' : 'Choisissez la personne concernée'}</div>` + sidevalg('brukKraft'); }
    if (x[2] === 'na') m = knapp('Demander un nouveau procès', 'brukKraft', '');
    if (x[2] === 'ord') m = `<div class="b">Choisissez le mot à interdire</div><div class="chips">${FORBUDT.map(o => chip(o, false, 'brukKraft', o)).join('')}</div>`;
    if (x[2] === 'bytt') m = `<div class="b">Choisissez une personne dans chaque équipe</div><div class="to">${S.sider.map((s, i) => `<div style="display:grid;gap:8px">${s.folk.map(n => valg(E(n), O['p' + i] === n, 'byttVelg', i + ':' + n)).join('')}</div>`).join('')}</div>` + knapp('Changer de place', 'brukKraft', '', '', !(O.p0 && O.p1));
    return H(x[0], 'h liten') + P(x[1]) + m + knapp('Retour', 'ark', 'krefter', 'o');
  },
  meny() {
    const l = sist(); return H('Suspension d’audience', 'h liten') + `<div>${S.sider.map(s => `<div class="rf" style="min-height:46px"><span class="f">${nv(s)}</span><button class="ik" aria-label="Retirer un point à ${E(s.n)}" ${a('juster', s.id + ':-1')}>${I.minus}</button><span class="g" style="font-size:24px;min-width:34px;text-align:center">${hemP() ? '•' : s.p}</span><button class="ik" aria-label="Donner un point à ${E(s.n)}" ${a('juster', s.id + ':1')}>${I.pluss}</button></div>`).join('')}</div>` + knapp(hemP() ? 'Afficher les scores' : 'Cacher les scores jusqu’à la fin', 'hemP', hemP() ? 0 : 1, 'o') + (S.scr === 'runde' && !S.r.innskutt && R[S.r.id].fys ? knapp('Échanger la mission contre une question', 'ark', 'byttOppdrag', 'o') : '') + (S.dommer && !S.hevn && l ? knapp('Motion de défiance contre le juge', 'ark', 'hevn', 'o') : '') + (['runde', 'intro'].includes(S.scr) && !S.r?.innskutt && !S.r?.finale ? '' : '') + knapp('Mettre en pause et revenir à l’accueil', 'ga', 'hjem', 'o') + knapp('Continuer', 'ark', '');
  },
  byttOppdrag: () => H('Qui échange contre une question ?', 'h liten') + P('Cette personne reçoit une question à la place et peut obtenir tous les points. L’affaire continue ensuite.') + sidevalg('byttOppdrag') + knapp('Retour', 'ark', 'meny', 'o'),
  hevn: () => H('Motion de défiance contre le juge', 'h liten') + P(`Si vous êtes d’accord, ${E(sist().n)} prend la relève. C’est possible une seule fois. ${E(S.dommer)} prend la place du nouveau juge.`) + `<div class="b">Qui devient juge ?</div>` + spvalg('hevn', null, sist().folk) + knapp('Le juge peut rester', 'ark', 'meny', 'o'),
  forbud: () => H(`Qui a dit « ${E(S.forbud.o)} » ?`, 'h liten') + P('Cela coûte un point.') + sidevalg('forbudBrudd') + knapp('Personne finalement', 'ark', '', 'o'),
  sak: () => H(O.i < S.saker.length ? delnavn(O.i) : 'Ajouter une manche spéciale', 'h liten') + (O.i < S.saker.length ? `<details class="ettk" open><summary><b>${rnavn(S.saker[O.i])}</b>${I.pil}</summary>${kortHtml(S.saker[O.i])}</details>` : '') + (O.i < S.saker.length && S.saker.length > 1 ? knapp('Retirer la manche spéciale', 'settSak', '-', 'o') : '') + (O.i < S.saker.length ? '<div class="b">Remplacer par une autre</div>' : '') + `<div>${(S.takt ? spesialer() : Object.keys(R)).filter(x => passer(x, alleSp().length, S.modus)).map(x => `<button class="rad" ${a('settSak', x)}><span class="f"><span class="t">${R[x].n}</span><small>${R[x].t}</small></span>${S.saker.includes(x) ? '<small>participe</small>' : ''}</button>`).join('')}</div>`,
  flagg: () => `<div class="flaggstort">${flagg((S.r.q || S.r.kort)?.fl)}</div>` + P('Tournez le téléphone vers la pièce.', 'dus') + knapp('Terminé', 'ark', ''),
  atten: () => H('Tout le monde a 18 ans ou plus ?', 'h liten') + P('Ces cartes parlent de rencards, de gaffes et de secrets. Elles sont osées, mais pas vulgaires. Chacun peut passer une carte sans explication.') + knapp('Oui, tout le monde a 18 ans ou plus', 'attenJa') + knapp('Non, choisir autre chose', 'ark', '', 'o'),
  lagreKveld: () => H('Enregistrer la soirée', 'h liten') + `<div><label for="lk">Nom</label><input type="text" id="lk" data-i="felt" data-v="lk" data-enter="lagreKv" maxlength="24" autocomplete="off" value="${E(U.lk || '')}" style="margin-top:8px"></div>` + P('Les affaires, les thèmes et l’ambiance sont enregistrés dans Mes quiz.', 'dus sm') + knapp('Enregistrer', 'lagreKv') + knapp('Annuler', 'ark', '', 'o'),
  slettMine() { const m = minKv('mine' + O.id); return H(`Effacer « ${E(m?.navn || 'Sans nom')} » ?`, 'h liten') + P(`${m?.sp?.length ? `${spTekst(m)} disparaît. ` : ''}Le quiz ne pourra pas être récupéré.`) + knapp('Effacer le quiz', 'slettMine') + knapp('Garder', 'ark', '', 'o'); },
  slettHist() { const h = V.hist[O.i]; return H(`Effacer « ${E(h.navn)} » de ${E(h.dato)} ?`, 'h liten') + P(h.plass ? 'Le résultat disparaît aussi des victoires, des défaites et de la place moyenne.' : 'Le résultat ne pourra pas être récupéré.') + knapp('Effacer la soirée', 'slettHist') + knapp('Garder', 'hist', O.i, 'o'); },
  galleri: () => H('L’album de la soirée', 'h liten') + (O.tegn ? '' : albumL().map(x => `<figure class="alb">${albumB(x)}<figcaption><b>${E(x.t)}</b><br>${E(x.u)}</figcaption></figure>`).join('')) + (O.tegn || S.tegn || []).map((t, i) => `<figure style="margin:0"><canvas class="lerret" data-tegn="${i}"></canvas><figcaption class="sm" style="margin-top:6px"><b>${E(t.m)}, ${E(t.r)}</b><br>Dessiné par ${E(t.t)}</figcaption></figure>`).join('') + knapp('Fermer', 'ark', ''),
  hist() { const h = V.hist[O.i]; return H(E(h.navn), 'h liten') + P(`${E(h.dato)}${h.dommer ? '. Juge : ' + E(h.dommer) : ''}`, 'dus sm') + `<div>${[...h.sider].sort((x, y) => y[1] - x[1]).map((s, i) => `<div class="rad"><span class="plass">${i + 1}.</span><span class="f"><span class="t">${E(s[0])}</span>${s[2].length > 1 ? `<small>${E(s[2].join(', '))}</small>` : ''}</span><span class="g" style="font-size:26px">${s[1]}</span></div>`).join('')}</div>` + P('Affaires : ' + h.saker.map(x => R[x]?.n).filter(Boolean).join(', '), 'dus sm') + (h.tegn?.length ? knapp('Voir les dessins', 'histTegn', O.i, 'o') : '') + knapp('Rejouer la même soirée', 'spillHist', O.i) + knapp('Effacer la soirée', 'spSlettH', O.i, 'o') + knapp('Fermer', 'ark', '', 'o'); },
  tv() { return H('Afficher sur la télé', 'h liten') + (K.kode ? `<div class="kode">${E(K.kode)}</div>` + P(K.feil || (K.andre().filter(p => p.r === 'tv').length ? 'L’écran est connecté.' : window.FASIT_APP ? 'Activez la recopie de l’écran, et le quiz apparaît sur la télé.' : 'Saisissez ce code sur l’ordinateur qui affiche l’image de la télé.')) + (K.andre().filter(p => p.r === 'sp').length ? P('Répondre avec le téléphone : ' + K.andre().filter(p => p.r === 'sp').map(p => E(p.navn)).join(', '), 'b sm') : (K.andre().some(p => p.r === 'tv') ? '' : (window.FASIT_APP ? '' : `<div class="seg">${chip('Google TV', (U.tvm || 'google') === 'google', 'tvm', 'google')}${chip('Câble depuis un ordinateur', U.tvm === 'kabel', 'tvm', 'kabel')}</div>`) + `<ol class="bloffl lysark">${tvSteg(U.tvm || 'google').map(x => `<li>${x}</li>`).join('')}</ol>`) + P(window.FASIT_APP ? 'Les joueurs qui ont l’appli Fasit peuvent entrer avec le même code si les téléphones sont sur le même réseau.' : 'Les joueurs peuvent entrer avec le même code sur leur téléphone. Ils doivent être connectés à Claude et avoir accès à Fasit.', 'dus sm')) + knapp('Déconnecter', 'tvAv', undefined, 'o') : P('Votre téléphone devient la télécommande du juge. Tout le monde voit les questions à l’écran, sans la solution.') + knapp('Créer un code', 'tvPa')) + knapp('Fermer', 'ark', K.kode ? '' : ''); },
  bilde: () => H('Le verdict en image', 'h liten') + P('Gardez le doigt sur l’image pour l’enregistrer.', 'dus sm') + `<img src="${O.src}" alt="Le verdict de la soirée" style="width:100%;border-radius:8px">` + knapp('Fermer', 'ark', ''),
};

// ---------- handlinger ----------
// Korte filmer på TV-en. Verten styrer, og kan alltid gå videre uten å vente.
let filmT;
function film(k, d = {}, ms = 4200) { if (!S || !K.kode) return; clearTimeout(filmT); S.film = { id: Date.now(), k, ms, ...d }; K.send(); filmT = setTimeout(() => { if (S) S.film = null; K.send(); }, ms); }
const stoppFilm = () => { if (S?.film) { clearTimeout(filmT); S.film = null; } };
const iArrest = n => S?.arrest?.[n] === S?.i;
const spiller = () => flettet().filter(n => !iArrest(n));
const trekkP = (n, p) => { const s = sideAv(n); if (s) s.p = Math.max(0, s.p + p); (S.logg ??= []).push({ n: 'Le juge est intervenu', t: n, d: s ? [[s.n, p]] : [], p: '' }); };
function avisen() {
  if (hemP()) return; const l = [...S.sider].sort((x, y) => y.p - x.p), d = l[0].p - l.at(-1).p, k = d === 0 ? 'likt' : d > Math.max(4, l[0].p * .4) ? 'stort' : 'jevnt', st = tilf(AVIS[k]).replaceAll('{v}', l[0].n).replaceAll('{t}', l.at(-1).n);
  const p = l[0].folk.find(n => bildeAv(n)) || l[0].folk[0]; film('avis', { h: st, n: p, u: `${l[0].n} ${l[0].p}, ${l.at(-1).n} ${l.at(-1).p}. ${(n => n ? `Encore ${n} ${n === 1 ? 'manche' : 'manches'}.` : 'Il ne reste que les dernières questions.')(S.saker.slice(S.i).filter(x => x !== 'quiz' || !S.takt).length)}`, s: stokk(NOTIS).slice(0, 2) }, 9500);
}
const frys = () => { if (S?.r?.slutt) { S.r.rest = S.r.slutt - Date.now(); delete S.r.slutt; } };
const tin = () => { if (S?.r?.rest) { S.r.slutt = Date.now() + S.r.rest; delete S.r.rest; } };
const vip = (l, x) => l.includes(x) ? l.filter(y => y !== x) : [...l, x];
const rolig = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
// Slå klubba, trekk teppet til side og vis neste skjerm
async function slaa(videre) {
  const b = app.querySelector('.slagverk'); if (b?.classList.contains('slaar')) return;
  if (b && !rolig()) { b.classList.add('slaar'); await new Promise(r => setTimeout(r, 190)); klubbe(); await new Promise(r => setTimeout(r, 330)); } else klubbe();
  videre(); tegne(); if (!rolig()) { const t = document.createElement('div'); t.className = 'teppe'; t.innerHTML = '<i></i><i></i>'; app.append(t); setTimeout(() => t.remove(), 800); }
}
const A = {
  nyBland() { S.endret = false; settSaker(); klubbe(); },
  tvm(v) { U.tvm = v; },
  vertN(n) { O.n = n; },
  grip(v) {
    const n = O.n, r = S.r; O = null; S.naade = S.naade === n ? null : S.naade; const ut = { juks: ['Pris à tricher !', -2], forakt: ['Outrage au tribunal !', -1], bonus: ['Bien joué !', 1] }[v];
    if (ut) { trekkP(n, ut[1]); S.melding = `${n} ${ut[1] > 0 ? 'gagne' : 'perd'} ${Math.abs(ut[1])} ${/^[-−]?1$/.test(String(Math.abs(ut[1])).trim()) ? 'point' : 'points'}`; film(v, { n, t: ut[0], p: ut[1] }); }
    if (v === 'arrest') { S.arrest = { ...(S.arrest || {}), [n]: S.i }; if (r?.sv?.v) delete r.sv.v[n]; S.melding = `${n} reste en cellule jusqu’à la fin de l’affaire`; film('arrest', { n, t: 'En cellule !' }, 5000); }
    if (v === 'ut') { delete S.arrest[n]; S.melding = `${n} retrouve la liberté`; film('ut', { n, t: 'Grâce accordée' }); }
    if (v === 'bonus') { tone(660, 0, .1, .2); tone(990, .1, .2, .2); } else klubbe();
    if (K.kode) setTimeout(() => { if (!O) { tin(); tegne(); } }, 2600); else tin();
  },
  stille() { O = null; klubbe(); film('stille', { t: 'Silence dans la salle !' }, 3000); tin(); },
  hendS(v) { A.hendV('side:' + v); }, hendP(v) { A.hendV('sp:' + v); },
  hendV(v) {
    const h = HENDELSER[S.hend], [k, id] = v.split(/:(.*)/s); let d = null; stoppFilm();
    if (k === 'side') { const s = side(id); s.p = Math.max(0, s.p + h.p); d = [s.n, h.p]; }
    if (k === 'sp' && h.hva === 'arrest') { S.arrest = { ...(S.arrest || {}), [id]: S.i }; film('arrest', { n: id, t: 'En cellule !' }, 5000); }
    else if (k === 'sp') { trekkP(id, h.p); film(h.p < 0 ? 'forakt' : 'bonus', { n: id, t: h.t, p: h.p }); }
    if (k === 'ok' && h.hva === 'dobbel') S.dobbelSak = S.i;
    if (k === 'ok' && h.hva === 'auto') { const l = [...S.sider].sort((x, y) => x.p - y.p)[0]; l.p += h.p; d = [l.n, h.p]; }
    if (d) { (S.logg ??= []).push({ n: 'Incident', t: h.t, d: [d], p: '' }); S.melding = `${d[0]} ${d[1] > 0 ? 'gagne' : 'perd'} ${Math.abs(d[1])} ${/^[-−]?1$/.test(String(Math.abs(d[1])).trim()) ? 'point' : 'points'}`; } klubbe(); tilSak();
  },
  settRetten: () => slaa(() => { U.scr = 'sted'; U.feil = ''; }),
  edFerdig: () => slaa(() => { S.scr = 'intro'; const l = stokk(flettet()).slice(0, 8), t = stokk(TILTALT); film('apning', { l: l.map((n, i) => [n, t[i]]) }, 3400 + l.length * 2300 + 3200); }),
  bildeBort() { const k = O.n.trim().toLowerCase(); delete V.bilder?.[k]; delete V.smaa?.[k]; delete K.bilder?.[k]; slettAnnet(v => { delete v.bilder?.[k]; delete v.smaa?.[k]; }); O = null; },
  slettBilder() { O = null; V.bilder = {}; V.smaa = {}; slettAnnet(v => { v.bilder = {}; v.smaa = {}; }); },
  byggTema() { U.fraPakker = 'bygg'; U.scr = 'pakker'; },
  protSide(v) { O.s = v; }, protDom(v) { const k = S.k, s = side(O.s), l = S.logg?.at(-1); (S.prot ??= []).push(O.s); if (+v) { for (const [id, x] of Object.entries(k.d)) { const y = side(id); if (y) y.p = Math.max(0, y.p - x); } k.d = {}; k.prot = `L’objection de ${s.n} est acceptée.`; if (l) l.d = []; } else { s.p = Math.max(0, s.p - 1); k.prot = `L’objection de ${s.n} est rejetée. Cela a coûté un point.`; } if (l) l.p = k.prot; O = null; klubbe(); },
  lesSvar() { const r = S.r; delete r.slutt; R[r.id].las(r); },
  velgM(id) { S.r.m = id; }, svarM(v) { const r = S.r, m = erM(r); if (!m) return; (r.sk ??= {})[m] = +v; r.m = undefined; tone(520 + 60 * Object.keys(r.sk).length, 0, .08, .15); },
  visM() {
    const r = S.r; r.steg = 1; klubbe();
    if (r.id === 'vitnet') { const sv = enM() ? r.sk : svarene(r); r.rett = r.v0 ?? sv[r.sp]; if (r.rett === undefined) return; r.pek = flettet().filter(n => n !== r.sp && sv[n] !== undefined && +sv[n] === +r.rett); r.steg = 2; klubbe(); return; }
    if (r.id === 'jury') { r.pek = Object.keys(r.sk || {}).filter(n => r.alt[r.sk[n]] === r.q.a); const d = perSp(r.pek, 2); r.pek.forEach(n => { sideAv(n).rett++; }); r.res = bokfor(d, r.q.a); return; }
    if (r.id === 'sant') { r.steg = undefined; r.vist = true; r.feil = r.inne.filter(n => r.sk?.[n] === undefined || (r.sk[n] === 0) !== !!r.q[1]); return; }
    if (r.type === 'skriv') return;
    if (r.type === 'tall') { const T = x => parseFloat(String(x).replace(/\s/g, '').replace(',', '.')), f = T(r.e.a), g = Object.entries(r.g).map(([id, x]) => [id, Math.abs(T(x) - f)]).filter(x => Number.isFinite(x[1])), m = Math.min(...g.map(x => x[1])); r.sd = g.filter(x => x[1] === m).map(x => x[0]); }
    else r.sd = Object.keys(r.sk || {}).filter(id => r.alt[r.sk[id]] === r.e.a);
    const d = {}; for (const id of r.sd) { d[id] = r.q.niva; side(id).rett++; } r.res = bokfor(d, r.q.a);
  },
  nesteM() { neste(); },
  hoHvem(n) { const r = S.r, h = hoA(r); if (h.n || !hoKan(r).includes(n)) return; if (r.q.bi) r.bp = bildeP(r); h.n = n; h.t = ''; h.nei = h.vis = false; r.omg = (r.omg || 0) + 1; if (['quiz', 'bilde', 'brems'].includes(r.id)) r.steg = 1; O = null; klubbe(); vibrer(40); },
  hoTilbake() { const r = S.r, h = hoA(r); h.n = null; h.t = ''; h.nei = false; r.omg = (r.omg || 0) + 1; r.steg = 0; if (r.q.bi) { r.bv = r.bp; r.b0 = Date.now(); } },
  hoSjekk() { const r = S.r, h = hoA(r); if (!h.n) return; if (!h.t.trim()) { document.getElementById('ho')?.focus(); return; } if (godt(h.t, hoF(r).a)) { hoRett(r, h.n); return; } h.nei = true; gong(); },
  hoVis() { hoA(S.r).vis = true; }, hoIngen() { hoIngen(S.r); },
  hoDom(v) { const r = S.r, h = hoA(r), n = h.n; if (!n) return; if (+v) { hoRett(r, n); return; } const s = sideAv(n), sett = h.vis && !kanSe(); if (r.id === 'brems') { s.p = Math.max(0, s.p - 1); S.sider.length; } h.u.push(s.id); h.feil = { n, t: h.t.trim() }; h.n = null; h.t = ''; h.nei = h.vis = false; r.omg = (r.omg || 0) + 1; r.steg = 0; if (r.q.bi) { r.bv = r.bp; r.b0 = Date.now(); } gong(); if (sett || !hoKan(r).length) hoIngen(r); },
  qSide(id) { S.r.sd = vip(S.r.sd, id); },
  kTekst() { const v = String(U.kt || '').trim(); if (v) { U.kt = ''; K.svar(v.slice(0, 60)); } },
  kRek(v) { const id = K.snap?.inn?.id; if (K.rk?.id !== id) K.rk = { id, l: [] }; K.rk.l = K.rk.l.includes(v) ? K.rk.l.filter(x => x !== v) : [...K.rk.l, v]; if (K.rk.l.length === K.snap.inn.alt.length) { K.svar('r' + K.rk.l.join('')); return; } K.forrige = ''; tegneSkjerm(); },
  mist(v) { const r = S.r, n = r.kø[r.i]; r.st[n] = v; do r.i++; while (r.i < r.kø.length && r.st[r.kø[r.i]]); vibrer(20); tone(520, 0, .08, .15); if (r.i >= r.kø.length) R.mistenkt.tell(r); }, mistJok(n) { S.r.jok = vip(S.r.jok, n); },
  mm(v) { const r = S.r, op = r.kort[r.nr + 1][1] > r.kort[r.nr][1]; r.svart = (+v === 1) === op; if (r.svart) { tone(660, 0, .1, .2); tone(880, .09, .16, .2); } else gong(); },
  mmNeste() { const r = S.r; if (r.svart && r.nr + 2 < r.kort.length) { r.nr++; r.svart = null; } else R.mermindre.fell(r); },
  prosStart() { const r = S.r; r.steg = 1; r.del = 0; klokkeStart(r, 30); }, prosNeste() { const r = S.r; delete r.slutt; if (!r.del) { r.del = 1; klokkeStart(r, 30); } else r.steg = 2; },
  lagT(v) { U.lt = vip(U.lt, v); }, tgr(v) { U.tg = U.tg === +v ? null : +v; }, tnull(v) { U[v === 'tema' ? 'temaer' : 'lt'] = []; }, tgalle(v) { const [h, k] = v.split('|'), f = h === 'tema' ? 'temaer' : 'lt', l = PAKKER[k][1].map(x => x[0]); U[f] = l.every(t => U[f].includes(t)) ? U[f].filter(t => !l.includes(t)) : [...new Set([...U[f], ...l])]; }, lagA(v) { U.la = +v; }, lagN(v) { U.ln = +v; },
  lagFerdig() { const m = minKv('mine' + U.rediger); if (!m.navn.trim() && U.lt.length) m.navn = (U.lt.length < 3 && U.lt.join(' et ').length < 25 ? U.lt.join(' et ') : U.lt[0]); m.temaer = [...new Set([...(m.temaer || []), ...U.lt])]; const plan = Object.entries(U.mx).flatMap(([k, n]) => Array(n).fill(k)), ny = plan.length ? plukkBland(U.lt, plan.length, U.ln, plan, m.sp.filter(e => !erRunde(e))) : []; husk(...ny.map(nokE)); if (U.mp === 'stokk' || !m.sp.length) m.sp = stokk([...m.sp, ...ny]); else m.sp.push(...ny); U.scr = 'rediger'; if (m.sr === undefined && m.sp.length > 1) O = { t: 'srSpor' }; klubbe(); skyLagre(); },
  skrivEget() { U.ei = undefined; U.feil = ''; U.sp = { type: 'valg', q: '', s: ['', '', '', ''], r: 0, a: '', enh: '', tid: 30, p: 2 }; U.scr = 'spm'; U.fokus = 'q'; },
  apneSpm(v) { const e = minKv('mine' + U.rediger).sp[+v]; const t = svarmaate(e); U.ei = +v; U.feil = ''; U.sp = { type: t, q: e.q, s: t === 'valg' ? [e.a, ...e.g, '', '', ''].slice(0, 4) : ['', '', '', ''], r: t === 'sant' && e.a === 'Faux' ? 1 : 0, a: ['valg', 'sant'].includes(t) ? '' : e.a, enh: e.enh || '', tid: e.tid || 30, p: e.p || 2, bi: e.bi ? { ...e.bi } : undefined }; U.scr = 'spm'; },
  ga(v) { if (v === 'saker' && U.fraPakker === 'saker' && S) { S.tone = U.tone; S.temaer = [...U.temaer]; U.fraPakker = null; } if (v === 'hjem' || v === 'spillere') { O = null; musikk(false); if (S?.r) frys();  } if (['spillere', 'kvelder'].includes(v) && U.scr === 'saker') S = O = null; if (v !== 'pakker') U.fraPakker = null; U.scr = v; U.feil = ''; },
  scr(v) { S.scr = v; },
  fortsett() { U.scr = null; tin(); },
  kveld(v) { const k = KVELDER[v]?.[6] || {}, m = minKv(v)?.kveld; if (k.tone === 3 && !U.atten) { O = { t: 'atten', v }; return; } U.kveld = v; U.tone = k.tone ?? m?.tone ?? 1; U.temaer = [...(k.temaer || m?.temaer || [])]; }, velgEgen() { U.kveld = 'egen'; U.scr = 'bygg'; },
  tone(v) { if (+v === 3 && !U.atten) { O = { t: 'atten' }; return; } U.tone = +v; }, attenJa() { U.atten = true; const v = O.v; O = null; if (v) A.kveld(v); else U.tone = 3; },
  tilfTema() { U.temaer = stokk(TEMAER).slice(0, 4); klubbe(); }, alleTema() { U.temaer = []; }, fraSaker() { U.tone = S.tone; U.temaer = [...S.temaer]; U.fraPakker = 'saker'; U.scr = 'pakker'; }, tid(v) { U.tid = +v; }, stoy(v) { U.stoy = +v; }, niva(v) { U.niva = +v; }, tema(v) { U.temaer = vip(U.temaer, v); },
  modus(v) {
    const n = V.navn, alle = folkAlle(), ny = v === 'alene' ? 'alene' : 'lag', ant = v === 'flere' ? Math.max(3, U.ant) : 2; if (ny === U.modus && (ny === 'alene' || ant === U.ant)) return;
    if (ny === U.modus) { A.antLag(ant); return; }
    for (const k of LK) n[k] = []; U.modus = ny; U.ant = ant; if (ny === 'alene') n.a = alle; else { const h = Math.ceil(alle.length / ant); alle.forEach((x, i) => n[LK[Math.floor(i / h)]].push(x)); }
  },
  trekkLag() { const n = V.navn, l = lagK(), alle = stokk(folkAlle()); for (const k of l) n[k] = []; alle.forEach((x, i) => n[l[i % l.length]].push(x)); klubbe(); },
  antLag(v) { const n = V.navn, for_ = lagK(); U.ant = +v; const nå = lagK(); for (const k of for_.filter(k => !nå.includes(k))) { for (const x of n[k]) n[[...nå].sort((p, q) => n[p].length - n[q].length)[0]].push(x); n[k] = []; }
    for (const k of nå.filter(k => !for_.includes(k))) { n[k] = []; const st = [...nå].sort((p, q) => n[q].length - n[p].length)[0]; if (n[st].length > 1) n[k].push(n[st].pop()); } },
  medDommer(v) { U.dommer = v === undefined ? !U.dommer : !!+v; V.qm = U.dommer; },
  leggTil() { const x = (U.ny || '').trim().replace(/\s+/g, ' '), n = V.navn; U.feil = ''; if (!x) return; if ([...folkAlle(), U.dommer ? n.dommer : ''].some(y => y.toLowerCase() === x.toLowerCase())) { U.feil = `${x} joue déjà. Prenez un autre nom.`; return; } if (folkN() >= 24) { U.feil = 'Il y a de la place pour 24 joueurs.'; return; } n[lagK().sort((p, q) => n[p].length - n[q].length)[0]].push(x); U.ny = ''; U.fokus = 'ny'; },
  fjern(v) { const [x] = V.navn[v[0]].splice(+v.slice(1), 1); K.fjernet?.add(x.toLowerCase()); },
  flytt(v) { const [x] = V.navn[v[0]].splice(+v.slice(1), 1); { const k = lagK(); V.navn[k[(k.indexOf(v[0]) + 1) % k.length]].push(x); } },
  lagKveld() {
    const n = V.navn, L = U.modus === 'lag', dn = n.dommer.trim(); if ((L ? !lagK().every(k => n[k].length) : n.a.length < 2) || (U.dommer && !dn)) { U.scr = 'spillere'; U.feil = 'Indiquez d’abord qui joue.'; return; } if (U.dommer && folkAlle().some(x => x.toLowerCase() === dn.toLowerCase())) { U.feil = 'Le juge ne peut pas jouer. Prenez un autre nom.'; return; }
    const ny = (id, navn, folk) => ({ id, n: navn, folk, p: 0, rett: 0 });
    const brukt = new Set(), lagn = k => { let x = n[k + 'n'].trim() || 'Équipe ' + (LK.indexOf(k) + 1); while (brukt.has(x.toLowerCase())) x += ' 2'; brukt.add(x.toLowerCase()); return x; };
    S = { scr: 'saker', modus: U.modus, kveld: U.kveld, niva: U.kveld === 'egen' ? U.niva : 0, tone: U.tone, temaer: U.kveld === 'over' ? stokk(TEMAER).slice(0, 5) : [...U.temaer], skjult: U.kveld === 'over', hemP: !!V.hemP, tegn: [], joker: [], dommer: U.dommer ? dn : '', sider: L ? lagK().map(k => ny(k, lagn(k), [...n[k]])) : n.a.map((x, i) => ny('s' + i, x, [x])), saker: [], i: 0, dato: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }), krefter: [] };
    settSaker();
    S.krefter = stokk(Object.keys(KRAFT).filter(k => (L && U.ant === 2) || k !== 'bytt')).slice(0, 3).map(id => ({ id })); U.scr = 'saker';
  },
  byttSak(v) { O = { t: 'sak', i: +v }; },
  settSak(v) {
    S.endret = true; const i = O.i; O = null; if (v !== '-' && i < S.saker.length) { S.saker[i] = v; return; }
    // Fjernes en spesialrunde, slås spørsmålene på hver side sammen, så ingen spørsmål forsvinner
    if (v === '-') { S.saker.splice(i, 1); if (S.quizD && i && erSp(i - 1) && erSp(i)) { const n = S.saker.slice(0, i - 1).filter(x => x === 'quiz').length; S.quizD.splice(n, 2, [...S.quizD[n], ...S.quizD[n + 1]]); S.saker.splice(i, 1); } }
    else { const ny = () => { S.quizD.push(spmSett(1, 2, 4, S.quiz)); S.saker.push('quiz'); }, slutt = erSp(S.saker.length - 1); if (S.quizD && !slutt) ny(); S.saker.push(v); if (S.quizD && slutt) ny(); }
    if (S.quizD) S.quiz = S.quizD.flat();
  },
  liker(v) { const [id, x] = v.split(':'); V.liker ??= {}; V.liker[id] = V.liker[id] === +x ? 0 : +x; },
  velger(v) { V.velger = +v; S.velg = !!+v; tin(); }, velgRunde(id) { if (!S?.vk?.l.includes(id)) return; S.saker[S.i] = id; S.scr = 'intro'; klubbe(); },
  hemP(v) { V.hemP = S.hemP = !!+v; if (O) O = null; lagre(); }, srVelg(v) { const m = minKv('mine' + U.rediger), sp = O?.spill; m.sr = v === '0' ? 0 : v; O = null; klubbe(); skyLagre(); if (sp) A.spillMine(); },
  takt(v) { const m = minKv(U.kveld); v = v === '0' ? 0 : v; if (m?.sp) { m.sr = v; skyLagre(); } else V.takt = v; S.endret = false; settSaker(); klubbe(); },
  valgFerdig(v) { A.kveld(v); if (O) return; U.valgt = true; U.scr = 'sted'; },
  tilRom() { U.valgt = true; U.scr = 'spillere'; K.send(); }, seRunder() { A.lagKveld(); }, startRom() { A.lagKveld(); if (U.scr === 'saker') A.edStart(); },
  start() { if (false && K.kode && R.hvem.alle().some(n => !bildeAv(n))) { U.feil = ''; U.scr = 'foto'; K.sendBilder(); return; } A.edStart(); },
  edStart() { U.scr = null; U.valgt = false; if (S.quiz) husk(...S.quiz.filter(e => !erRunde(e) && (e.app || e.k)).map(nokE)); S.ed = tilf(EDER); S.logg = []; S.prot = []; S.scr = 'ed'; vaken(); K.sendBilder(); },
  startSak() { stoppFilm(); klubbe(); const id = S.saker[S.i]; if (id === 'quiz' && S.temaNeste && !S.egenQ) { const n = quizNr(); S.quizD[n] = spmSett(n, S.quizD.length, S.quizD[n].length, S.quiz, [S.temaNeste]); S.quiz = S.quizD.flat(); } startRunde(id, { turer: turerFor(id) }); },
  startFinale() { stoppFilm(); klubbe(); startRunde('sats', { finale: true, turer: 1 }); },
  videre() {
    S.forslag = null; stoppFilm(); S.naade = null; const igjen = S.i < S.saker.length;
    if (igjen && K.kode && (S.takt ? S.vn % 2 === 0 : S.i % 2 === 1) && !(S.hendt ??= []).includes('s' + S.i)) { const fri = HENDELSER.map((_, i) => i).filter(i => !S.hendt.includes(i) && !(HENDELSER[i].hva === 'auto' && !sist())); S.hendt.push('s' + S.i); if (fri.length) { S.hend = tilf(fri); S.hendt.push(S.hend); S.scr = 'hendelse'; klubbe(); return; } }
    if (igjen && S.takt && erSp(S.i)) A.startSak(); else if (igjen) tilSak(); else if (harFinale()) S.scr = 'finale'; else avslutt();
  },
  temaNeste(v) { S.temaNeste = S.temaNeste === v ? null : v; },
  neste, hopp() { O = null; musikk(false); stoppFilm(); if (S.byttet) { bytt(...S.byttet); S.byttet = null; } S.temaNeste = S.lyst = null; gaaVidere(); },
  sluttNaa() { O = null; musikk(false); stoppFilm(); S.r = S.lager = null; if (S.logg?.length) avslutt(); else { S = null; U.scr = 'hjem'; } },
  steg(v) { S.r.steg = +v; },
  visFasit() { S.r.vist = true; },
  nivv(v) { const [id, n] = v.split(':'); S.r.nv[id] = +n; },
  nivN() { R.sats.neste(S.r); klubbe(); },
  rf(v) { const [id, x] = v.split(':'); const r = S.r; r.rf[id] = +x; if (r.id === 'hint' && +x) for (const k in r.rf) if (k !== id && r.rf[k] === 1) r.rf[k] = 0; },
  tro(v) { const [id, x] = v.split(':'); S.r.tro[id] = +x; },
  hvem(v) { S.r.hvem = v; }, pek(v) { S.r.pek = vip(S.r.pek, v); }, stilT() { S.r.stil = !S.r.stil; },
  stem(v) { const r = S.r, n = stKo(r)[0]; if (!n) return; r.st[n] = v; vibrer(20); tone(520, 0, .08, .15); if (spiller().every(x => r.st[x])) stFerdig(r); }, stemSlutt() { stFerdig(S.r); },
  santFeil(v) { S.r.feil = vip(S.r.feil, v); },
  hintNeste() { const r = S.r; r.hf = null; if (r.h >= 5) { R.hint.fell(r); return; } r.h++; stoy(0, .06, .6, 1300); if (K.kode) klokkeStart(r, 20); },
  hiHvem(n) { S.r.hn = n; S.r.ht = ''; queueMicrotask(() => document.getElementById('ho')?.focus()); }, hiAv() { S.r.hn = null; S.r.ht = ''; },
  hiSjekk() { const r = S.r; if (!r.ht.trim()) return; hiSvar(r, r.hn, r.ht); r.hn = null; r.ht = ''; }, tilp() { U.tilp = !U.tilp; }, eTema(v) { const r = S.r; if (r.steg) return; r.tema = v; r.brukt.push(v); klubbe(); R.ekspert.nytt(r); }, eAndre() { const r = S.r, f = r.forsl; r.forsl = stokk(TEMAER.filter(t => !r.brukt.includes(t) && !f.includes(t) && (ETTER[t] || []).filter(q => q[5]).length > 9)).slice(0, 10); },
  hurtM(n) { const r = S.r; r.m = r.m === n ? undefined : n; vibrer(15); }, hurtSv(v) { const r = S.r; if (r.steg !== 1) return; if (r.id === 'ekspert') { r.sv1 = +v; R.ekspert.tid(r); return; } if (!r.m) return; r.sk[r.m] = +v; if (r.alt[+v] === r.q.a) { r.tok = r.m; r.rette = [r.m]; R.lyn.tid(r); return; } gong(); r.m = undefined; if (spiller().every(n => r.sk[n] !== undefined)) R.lyn.tid(r); },
  fell() { R[S.r.id].fell(S.r); },
  klokke(v) { const r = S.r; if (r.slutt) return; if (r.id === 'tegner') r.steg = 2; else if (!['lop', 'jury'].includes(r.id)) r.steg = 1; klokkeStart(r, +v); R[r.id].nytt?.(r); tikk(); },
  kort(v) { const r = S.r; r.n += +v; r.vist = false; if (+v) { tone(660, 0, .1, .2); vibrer(20); } R[r.id].nytt(r); },
  kjede(v) { const r = S.r; if (+v) { r.n++; r.i = (r.i + 1) % r.inne.length; } else { const j = r.i % r.inne.length; r.inne.splice(j, 1); r.ute++; r.i = j % r.inne.length; klubbe(); } },
  plasser(v) {
    const r = S.r, i = +v; if (r.bom.includes(i)) return; const s = R.tidslinje.tur(r), y = r.kort[0], ok = (i === 0 || r.linje[i - 1][0] <= y) && (i === r.linje.length || r.linje[i][0] >= y);
    if (ok) { const d = gi({ [s.id]: 1 }); r.d[s.id] = (r.d[s.id] || 0) + (d[s.id] || 0); s.rett++; r.melding = `Juste, ${y}. Un point pour ${s.n}.`; } else { r.bom.push(i); }
    if (ok || r.bom.length >= Math.min(S.sider.length, 3)) { if (!ok) r.melding = `Faux. C’était ${y}.`; r.linje.push(r.kort); r.linje.sort((p, q) => p[0] - q[0]); klubbe(); if (r.igjen > 0) R.tidslinje.nytt(r); else r.kort = null; } else { r.melding = `${s.n} avait faux. Le tour passe.`; vibrer(120); }
    r.fs++;
  },
  dans() { const r = S.r; r.steg = 1; musikk(true); clearTimeout(A.dt); A.dt = setTimeout(() => { musikk(false); if (S?.r === r && r.steg === 1) { r.steg = 2; gong(); tegne(); } }, 6000 + Math.random() * 12000); },
  gjor(v) { const r = S.r; r.gjor = +v; r.q = +v ? trekk('objet à rapporter', [...OPPDRAG, ...bunker().flatMap(i => OPPDRAG_MER[i])]) : trekkQuiz({ niva: S.niva || 3 }); r.steg = 1; },
  utfall(v) { R.gjor.utfall(S.r, +v); },
  kaos(v) { const r = S.r; if (v !== '-') { r.d[v] = (r.d[v] || 0) + 2; tone(660, 0, .1, .2); } r.vist = false; R.kaos.nytt(r); },
  rolle(v) { const r = S.r; if (+v) r.vises = true; else { r.vises = false; r.i++; if (r.i >= r.liste.length) { r.steg = 1; R.sabotor.nytt(r); } } },
  ark(v) { if (v?.startsWith('bilde:')) { O = { t: 'pbilde', n: v.slice(6) }; return; } if (v) { if (!O) frys(); O = { t: v }; } else { O = null; tin(); } },
  kraft(v) { O = { t: 'kraft', i: +v }; },
  byttVelg(v) { O['p' + v[0]] = v.slice(2); },
  brukKraft(v) { const k = S.krefter[O.i], x = KRAFT[k.id]; k.brukt = true; const o = O; O = null; tin(); klubbe(); if (k.id === 'bytt') { bytt(o.p0, o.p1); S.byttet = [o.p1, o.p0]; } else x[3](v); S.melding = x[0] + ' a été utilisé'; },
  byttOppdrag(id) { O = null; tin(); skyt('stjel', { bare: id }); },
  hevn(n) { const s = sideAv(n), g = S.dommer; s.folk[s.folk.indexOf(n)] = g; if (!lag()) s.n = g; S.dommer = n; S.hevn = true; const r = S.r, om = l => l?.map(x => x === n ? g : x); if (r) { for (const k of ['inne', 'pek', 'liste', 'feil', 'jok']) if (Array.isArray(r[k])) r[k] = om(r[k]); for (const k of ['sp', 'hvem', 'sab', 'maal']) if (r[k] === n) r[k] = g; if (r.g && n in r.g) { r.g[g] = r.g[n]; delete r.g[n]; } } if (S.byttet) S.byttet = om(S.byttet); O = null; tin(); klubbe(); S.melding = n + ' devient juge'; },
  forbudBrudd(id) { gi({ [id]: -1 }); O = null; tin(); klubbe(); },
  juster(v) { const [id, d] = v.split(':'), s = side(id); s.p = Math.max(0, s.p + +d); },
  snylt(v) { S.snylt = v; },
  straff() { let x; do x = tilf(STRAFF); while (x === S.straff); S.straff = x; S.scr = 'straff'; klubbe(); },
  omigjen() { U.scr = 'spillere'; U.kveld = S.kveld; U.modus = S.modus; if (S.modus === 'lag') U.ant = S.sider.length; if (S.kveld !== 'over') { U.tone = S.tone; U.temaer = [...S.temaer]; } O = null; S = null; },
  sprak(v) { O = null; if (v === MITT) return; lagre(); window.FASIT_SPRAK(v); }, // finnes bare i appen, se ios/web/skall.js
  lyd() { V.lyd = !V.lyd; if (V.lyd) klubbe(); }, vib() { V.vib = V.vib === false; vibrer(60); }, nullstill() { O = null; V.minne = {}; V.minneT = naaM(); skyMinne(); },
  juryVis() { const r = S.r; delete r.slutt; r.steg = 1; const sv = svarene(r); r.pek = Object.keys(sv).filter(n => r.alt[sv[n]] === r.q.a); r.rask = (r.svO || []).find(n => r.pek.includes(n)); klubbe(); },
  jok(n) { S.r.jok = vip(S.r.jok, n); },
  santVis() { const r = S.r, sv = svarene(r); for (const n of r.inne) if (mobile([n]).length && sv[n] === undefined && !r.feil.includes(n)) r.feil.push(n); r.vist = true; klubbe(); },
  vitneV(v) { const r = S.r; r.v0 = +v; r.steg = 1; vibrer(20); tone(520, 0, .08, .15); },
  penn(v) { const r = tg(); r.farge = +v; r.stemp = ''; K.forrige = ''; }, stemp(v) { const r = tg(); r.stemp = r.stemp === v ? '' : v; K.forrige = ''; }, angre() { tg().strek.pop(); K.forrige = ''; },
  pyntHer(n) { const r = S.r; r.her = n; r.strek = []; if (!r.teg.includes(n)) r.teg.push(n); },
  pyntFerdig() { const r = S.r, n = r.her, st = r.strek; if (!n) return; r.strek = []; r.stemp = ''; r.bid[n] = 1; K.nyttBid(r, n, komponer(bildeAv(r.maal), st)); if (r.mob) { r.her = undefined; if (r.teg.every(x => r.bid[x])) bidVis(r); return; } delete r.slutt; const nx = r.teg[r.teg.indexOf(n) + 1]; if (nx) { r.her = nx; r.pass = true; gong(); } else bidVis(r); },
  tiLever() { const r = S.r, n = r.hn; if (!r.ht.trim()) return; r.hn = undefined; tiSkriv(r, n, r.ht); r.ht = ''; }, tiVis() { tiVis(S.r); }, tiVelg(v) { tiVelg(S.r, +v); },
  bidVis() { bidVis(S.r); }, bidUten() { const r = S.r; for (const n of r.teg) r.bid[n] = 1; bidVis(r); }, bidVelg(v) { const r = S.r; if (r.steg !== 2) return; r.vant = +v; klubbe(); },
  kLever() { const t = U.tg; if (!t || t.levert) return; t.levert = 1; komponer(bildeAv(t.n), t.strek).then(d => K.leverBid(t.nk, d)); }, kSelfie() { const t = U.tg; if (t?.d) K.leverBid(t.nk, t.d); }, tegnFerdig() { delete S.r.slutt; S.r.steg = 3; gong(); },
  tils(v) { const [id, d] = v.split(':'), r = S.r, m = R.hvem.alle().length, f = x => Math.max(0, Math.min(m, x + +d)); if (id === '*') r.ant = f(r.ant); else r.g[id] = f(r.g[id]); },
  pe(v) { U.pe = +v; }, pf(v) { U.pf = +v; },
  lagreProfil() { const n = (U.pn ?? V.profil?.navn ?? '').trim(); if (!n) { U.feil = 'Écrivez un nom.'; return; } const g = V.profil?.navn; V.profil = { navn: n, e: U.pe ?? V.profil?.e ?? 0, f: U.pf ?? V.profil?.f ?? 0, t: Date.now() }; if (!g && !V.navn.dommer) V.navn.dommer = n; for (const x of ['bilder', 'smaa']) { const m = V[x]; if (!m) continue; const til = n.toLowerCase(), fra = m.__ny ? '__ny' : g?.toLowerCase(); if (fra && fra !== til && m[fra]) { m[til] = m[fra]; if (fra === '__ny') delete m[fra]; } } U.pn = U.pe = U.pf = undefined; U.feil = ''; U.scr = 'profil'; skyLagre(); klubbe(); },
  hist(v) { O = { t: 'hist', i: +v }; }, histTegn(v) { O = { t: 'galleri', tegn: V.hist[+v].tegn }; },
  spillHist(v) { const h = V.hist[+v]; O = null; U.valgt = false; U.tone = h.tone ?? 1; U.temaer = h.temaer || []; const m = { id: 'x', navn: h.navn, kveld: { saker: h.saker, temaer: U.temaer, tone: U.tone } }; if (KVELDER[h.kveld] && h.kveld !== 'over') U.kveld = h.kveld; else if (minKv(h.kveld)) U.kveld = h.kveld; else { m.id = Date.now().toString(36); V.mine.unshift(m); U.kveld = 'mine' + m.id; } U.scr = 'spillere'; },
  nyMine(v) { U.visSv = false; V.mine = V.mine.filter(m => m.kveld || m.sp?.length || m.navn.trim()); const m = { id: Date.now().toString(36), navn: '', sp: [] }; V.mine.unshift(m); U.rediger = m.id; U.fraKv = U.scr === 'kvelder'; U.scr = 'rediger'; U.feil = ''; if (v === 'egne') A.skrivEget(); if (v === 'bland') A.tilHent(); },
  tilHent() { U.lt = []; U.ln = 0; U.mx = { ...MIKS.alt[1] }; U.mp = 'stokk'; U.altT = false; U.feil = ''; U.scr = 'hent'; }, mxP(v) { U.mx = { ...MIKS[v][1] }; }, mxA(v) { const [k, d] = v.split(':'); U.mx[k] = Math.max(0, Math.min(20, (U.mx[k] || 0) + +d)); }, mxS(v) { U.mp = v; },
  stokkSp() { const m = minKv('mine' + U.rediger); m.sp = stokk(m.sp); klubbe(); skyLagre(); },
  spBytt() { const m = minKv('mine' + U.rediger), e = m.sp[U.ei], n = plukkBland(e.t && TEMAER.includes(e.t) ? [e.t] : m.temaer || [], 1, 0, [svarmaate(e)], m.sp.filter(x => !erRunde(x)))[0]; if (!n) return; husk(nokE(n)); m.sp[U.ei] = n; A.apneSpm(U.ei); skyLagre(); },
  spOpp(v) { const l = minKv('mine' + U.rediger).sp; [l[v], l[v - 1]] = [l[v - 1], l[v]]; skyLagre(); },
  spType(v) { const x = U.sp; if (x.type === v) return; if (v === 'sant') x.r = Math.min(1, x.r); if (v === 'valg' && x.a && !x.s[0]) x.s[0] = x.a; if (x.type === 'valg' && !x.a) x.a = x.s[x.r] || ''; x.type = v; U.feil = ''; },
  spRett(v) { U.sp.r = +v; }, spTid(v) { U.sp.tid = +v; }, spPo(v) { U.sp.p = +v; },
  spSlett() { minKv('mine' + U.rediger).sp.splice(U.ei, 1); U.scr = 'rediger'; skyLagre(); },
  spLagre(v) {
    const x = U.sp, m = minKv('mine' + U.rediger), T = z => String(z || '').trim(); U.feil = ''; const e = { q: T(x.q) || (x.bi ? 'Qu’est-ce que c’est ?' : ''), type: x.type, tid: x.tid, p: x.p, ...(x.bi ? { bi: x.bi } : {}) }; if (!e.q) { U.feil = x.type === 'sant' ? 'Écrivez d’abord l’affirmation.' : 'Écrivez d’abord la question.'; return; }
    if (x.type === 'valg') { const l = x.s.map(T); e.a = l[x.r]; e.g = l.filter((y, i) => y && i !== x.r); if (!e.a) { U.feil = 'La bonne réponse est vide.'; return; } if (!e.g.length) { U.feil = 'Écrivez aussi au moins une mauvaise réponse.'; return; } if (new Set([e.a, ...e.g].map(y => y.toLowerCase())).size < e.g.length + 1) { U.feil = 'Deux réponses sont identiques.'; return; } }
    else if (x.type === 'sant') e.a = x.r ? 'Faux' : 'Vrai'; else { e.a = T(x.a); if (!e.a) { U.feil = 'Écrivez la bonne réponse.'; return; } if (x.type === 'tall') { if (!Number.isFinite(parseFloat(e.a.replace(/\s/g, '').replace(',', '.')))) { U.feil = 'La réponse doit être un nombre.'; return; } if (T(x.enh)) e.enh = T(x.enh); } }
    const g = U.ei === undefined ? null : m.sp[U.ei]; if (g) { for (const k of ['fl', 'om', 't', 'n', 'app']) if (g[k] !== undefined) e[k] = g[k]; m.sp[U.ei] = e; } else m.sp.push(e); skyLagre(); tone(660, 0, .1, .2); if (+v) { const t = x.type; A.skrivEget(); U.sp.type = t; } else U.scr = 'rediger';
  },
  apneMine(v) { U.visSv = false; U.rediger = v.slice(4); U.fraKv = false; U.scr = 'rediger'; U.feil = ''; },
  visSv() { U.visSv = !U.visSv; },
  spBiM(v) { U.sp.bi.m = v; }, spBiV() { delete U.sp.bi; },
  forhand() { K.demoFra = { rolle: K.rolle, kode: K.kode }; const l = demoBilder(); K.rolle = 'tv'; K.kode = 'TEST'; K.demo = { i: 0, l }; K.ligg = true; O = null; demoVis(); },
  ligg() { K.ligg = !K.ligg; K.forrige = ''; },
  demoG(v) { const d = K.demo; d.i = Math.max(0, d.i + +v); demoVis(); }, demoP() { K.demo.pause = !K.demo.pause; demoVis(); }, demoX() { clearTimeout(K.demo?.t); K.demo = null; const f = K.demoFra || {}; K.rolle = f.rolle; K.kode = f.kode; K.snap = null; K.slutt = 0; K.forrige = ''; K.ligg = false; document.body.classList.remove('storskjerm', 'liggende'); },
  medGale() { U.gale = true; },
  slettEget(v) { minKv('mine' + U.rediger).sp.splice(+v, 1); skyLagre(); },
  spSlettQ(v) { O = { t: 'slettMine', id: v }; }, spSlettH(v) { O = { t: 'slettHist', i: +v }; },
  slettMine() { const id = O.id; V.mine = V.mine.filter(m => m.id !== id); V.slettet = [...(V.slettet || []), id].slice(-300); if (U.kveld === 'mine' + id) U.kveld = 'blandet'; O = null; if (['rediger', 'hent'].includes(U.scr)) U.scr = U.fraKv ? 'kvelder' : 'mine'; skyLagre(); },
  slettHist() { const [h] = V.hist.splice(O.i, 1); V.slettet = [...(V.slettet || []), h.id].slice(-300); O = null; skyLagre(); },
  spillMine() { const m = minKv('mine' + U.rediger); if (m.sp && m.sr === undefined && m.sp.length > 1) { O = { t: 'srSpor', spill: 1 }; return; } m.navn = m.navn.trim() || 'Mon quiz'; A.kveld('mine' + m.id); U.valgt = true; U.scr = U.fraKv && folkN() > 1 ? 'kvelder' : 'sted'; U.fraKv = false; if (U.scr === 'kvelder') A.lagKveld(); },
  lagreKv() { const n = (U.lk || '').trim() || 'Ma soirée'; V.mine.unshift({ id: Date.now().toString(36), navn: n, kveld: { saker: [...S.saker], temaer: [...S.temaer], tone: S.tone } }); U.lk = ''; O = null; S.melding = 'Enregistré dans Mes quiz'; skyLagre(); klubbe(); },
  rolle2(v) { U.vil = v; A.kobleTil(); },
  tvPa() { K.fjernet = new Set(); K.start('vert', Array.from({ length: 4 }, () => tilf([...'ABCDEFGHJKMNPRSTUVXYZ'])).join('')); tvSaker(); O = { t: 'tv' }; },
  sted(v) { U.sted = v; if (v === 'tv') { if (!K.kode) { A.tvPa(); O = null; } } else if (K.kode) K.stopp(); romNavn(v === 'tv'); if (v === 'tv') { U.dommer = true; U.modus = 'alene'; if (!V.navn.dommer) V.navn.dommer = V.profil?.navn || ''; U.scr = U.valgt ? 'spillere' : 'kvelder'; setTimeout(() => K.sendBilder(), 400); return; } U.dommer = !!V.navn.dommer && !!V.qm; U.scr = 'spillere'; }, tvAv() { K.stopp(); tvSaker(); O = null; tin(); },
  kobleTil() { const k = (U.kd || '').trim().toUpperCase(); if (k.length !== 4) { U.feil = 'Le code a quatre lettres.'; return; } K.start(U.vil, k); if (U.vil === 'tv') A.fullskjerm(); },
  kRop(k) { const n = Date.now(); if (n - (K.ropT || 0) < 900) return; K.ropT = n; K.pub({ rop: { id: n, k } }); vibrer(20); }, kNaade() { K.badt = Date.now(); K.pub({ naade: K.badt }); K.forrige = ''; tegneSkjerm(); },
  kNyNavn() { const n = String(U.kt ?? V.profil?.navn ?? '').trim().replace(/\s+/g, ' ').slice(0, 14); if (!n) return; U.kt = ''; A.kNavn(n); },
  kHint() { const t = String(U.kt || '').trim(); if (!t || !K.snap?.hk) return; K.hnr = (K.hnr || 0) + 1; K.pub({ hv: { k: K.snap.hk, nr: K.hnr, t: t.slice(0, 40) } }); U.kt = ''; K.forrige = ''; vibrer(30); },
  kSvar(v) { K.svar(isNaN(+v) || v === '' ? v : +v); }, kNavn(v) { K.navn = v; K.pub({ navn: v }); }, kTall() { const v = parseFloat(String(U.kt || '').replace(/\s/g, '').replace(',', '.')); if (Number.isFinite(v)) { K.svar(v); U.kt = ''; } }, kUt() { K.stopp(); U.scr = 'blimed'; },
  fullskjerm() { try { document.documentElement.requestFullscreen?.()?.catch?.(() => {}); } catch { /* ikke støttet */ } },
  async del() {
    const c = bilde(), src = c.toDataURL('image/png'); let nl = null; try { nl = await Promise.race([window.claude?.use?.('downloads') ?? null, new Promise(r => setTimeout(() => r(null), 2500))]); } catch { /* vis bildet i stedet */ }
    if (nl) { try { const b = await new Promise(r => c.toBlob(r, 'image/png')); await nl.save({ filename: 'Verdict-Fasit.png', data: b }); return; } catch { /* avslått, vis bildet */ } }
    O = { t: 'bilde', src }; tegne();
  },
};
const FELT = { spf: (v, k) => { if (/^s\d$/.test(k)) U.sp.s[+k[1]] = v; else U.sp[k] = v; }, gjett: (v, n) => { S.r.g[n] = v; }, dommer: v => { V.navn.dommer = v; }, lagnavn: (v, k) => { V.navn[k] = v; }, ny: v => { U.ny = v; }, felt: (v, k) => { U[k] = v; }, hi: v => { if (S?.r) S.r.ht = v; }, ho: v => { const h = S?.r?.ho; if (h) { h.t = v; clearTimeout(K.hoT); K.hoT = setTimeout(() => K.send(), 350); } }, mineNavn: v => { const m = minKv('mine' + U.rediger); if (m) m.navn = v; } };

function bilde() {
  const c = document.createElement('canvas'), W = c.width = 1080, Hh = c.height = 1350, x = c.getContext('2d'); x.fillStyle = '#8E1226'; x.fillRect(0, 0, W, Hh);
  for (let i = 0; i < W; i += 154) { const g = x.createLinearGradient(i, 0, i + 154, 0); g.addColorStop(0, 'rgba(20,2,7,.45)'); g.addColorStop(.5, 'rgba(255,190,196,.07)'); g.addColorStop(1, 'rgba(20,2,7,.45)'); x.fillStyle = g; x.fillRect(i, 0, 154, Hh); }
  x.fillStyle = '#F6E7CB'; x.fillRect(70, 70, W - 140, Hh - 140); const G = p => `${p}px Gloock, Georgia, serif`, T = (p, w = 500) => `${w} ${p}px "Instrument Sans", system-ui, sans-serif`;
  const l = [...S.sider].sort((p, q) => q.p - p.p), uav = l[0].p === l[1].p; for (const [d, k] of [[0, '#D9943A'], [4, '#42040E'], [26, '#D9943A'], [30, '#FFF0CB']]) { x.fillStyle = k; x.fillRect(118 + d, 96 + d, 252 - 2 * d, 112 - 2 * d); } for (let i = 0; i <= 9; i++) for (let j = 0; j <= 3; j++) if (i % 9 === 0 || j % 3 === 0) { const bx = 133 + i * 222 / 9, by = 111 + j * 82 / 3; x.fillStyle = '#E0A548'; x.beginPath(); x.arc(bx, by, 10, 0, 7); x.fill(); x.fillStyle = '#FFF6DC'; x.beginPath(); x.arc(bx, by, 7.5, 0, 7); x.fill(); } x.fillStyle = '#A00A20'; x.font = G(52); x.textAlign = 'center'; x.fillText('Fasit', 244, 169); x.textAlign = 'left'; x.font = T(32); x.fillStyle = '#6B4433'; x.textAlign = 'right'; x.fillText(S.dato, W - 130, 170); x.textAlign = 'left';
  const t = uav ? 'Personne' : l[0].n; let f = 150; x.font = G(f); while (x.measureText(t).width > 780 && f > 60) x.font = G(f -= 6); x.fillStyle = '#2A0A08'; x.fillText(t, 130, 370); x.font = G(150); x.fillText('a raison.', 130, 520);
  x.font = T(38); x.fillStyle = '#4A2A1E'; x.fillText(l.length === 2 ? `${l[0].p} à ${l[1].p}` : `${l[0].p} ${/^[-−]?1$/.test(String(l[0].p).trim()) ? 'point' : 'points'}`, 130, 605);
  const cx = 860, cy = 610; for (const [r, k] of [[125, '#3A0F0B'], [118, '#6A0C1C'], [96, '#5E3208'], [90, '#E0A548'], [84, '#F0C478']]) { x.fillStyle = k; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); } x.fillStyle = '#5E3208'; x.font = G(74); x.textAlign = 'center'; x.fillText(l[0].p, cx, cy + 26); x.textAlign = 'left';
  let y = 810; const pr = priser(); if (pr.length) { x.font = T(36, 600); x.fillText('Les prix de la soirée', 130, y - 20); } for (const p of pr) { x.fillStyle = '#DEC79E'; x.fillRect(130, y, W - 260, 2); x.fillStyle = '#2A0A08'; x.font = T(36, 600); x.fillText(p[0], 130, y + 50); x.font = T(28); x.fillStyle = '#6B4433'; x.fillText(p[2], 130, y + 88); x.font = G(52); x.fillStyle = '#2A0A08'; x.textAlign = 'right'; x.fillText(p[1], W - 130, y + 72); x.textAlign = 'left'; y += 112; }
  return c;
}

// ---------- ikoner, segl og mapper ----------
const IK = {
  klubbe: '<path d="M14 4l6 6M10.5 7.500l6 6M13 5l-3.500 3.500M19 11l-3.500 3.500M12.500 10.500L4.500 18.500a1.500 1.500 0 0 0 2 2L14.500 12.500M13 21h8"/>', vekt: '<path d="M12 4v16M8 20h8M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z"/>', nokkel: '<circle cx="8" cy="8" r="4.500"/><path d="M11.200 11.200L20 20M16 16l2.500-2.500M18.500 18.500l2-2"/>', krone: '<path d="M4 19h16M4.500 16L3 7l5 4 4-7 4 7 5-4-1.500 9z"/>',
  globus: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.500 3 3.500 15 0 18M12 3c-3.500 3-3.500 15 0 18"/>', flagg: '<path d="M5 21V4M5 5c4-2.500 7 2.500 14 0v9c-7 2.500-10-2.500-14 0"/>', bok: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/>', note: '<path d="M9 18V5l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="15" r="2.500"/>',
  film: '<path d="M4 5h16v14H4zM8 5v14M16 5v14M4 9.500h4M4 14.500h4M16 9.500h4M16 14.500h4"/>', ball: '<circle cx="12" cy="12" r="9"/><path d="M12 8l4 3-1.500 4.500h-5L8 11zM12 3v5M16 11l4.500-1.500M14.500 15.500l3 4M9.500 15.500l-3 4M8 11L3.500 9.500"/>', kolbe: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.500 15h9"/>', pi: '<path d="M4 7c1.500-2 4-2 6-2h10M9 5c0 6-1 10-3 14M15 5c0 6-1 14 3.500 14"/>',
  pote: '<circle cx="12" cy="16" r="4"/><circle cx="5.500" cy="11" r="2"/><circle cx="9.500" cy="6" r="2"/><circle cx="14.500" cy="6" r="2"/><circle cx="18.500" cy="11" r="2"/>', hjerte: '<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>', pc: '<path d="M5 5h14v11H5zM2 20h20"/>', palett: '<path d="M12 3a9 9 0 1 0 0 18c2 0 1.500-2 1-3-.5-1.500.5-2 2-2h3a3 3 0 0 0 3-3c0-5.500-4-10-9-10z"/><circle cx="8" cy="9" r="1"/><circle cx="13" cy="7.500" r="1"/><circle cx="7.500" cy="14" r="1"/>',
  spill: '<path d="M7 8h10a5 5 0 0 1 4.500 7c-1 3-3.500 2.500-5 .5h-9c-1.500 2-4 2.500-5-.5A5 5 0 0 1 7 8zM8 10.500v3M6.500 12h3M16 11h.01M17.500 13h.01"/>', gaffel: '<path d="M5 3v5a3 3 0 0 0 6 0V3M8 3v18M17 21v-8M17 13c-3 0-3-10 0-10z"/>', fjell: '<path d="M2 19l7-12 4 6 3-4 6 10zM7 11l2 1.500 2-1.500"/>', timeglass: '<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>',
  boble: '<path d="M4 5h16v11H11l-5 4v-4H4z"/>', smil: '<circle cx="12" cy="12" r="9"/><path d="M8 14c2 3 6 3 8 0M9 9.500h.01M15 9.500h.01"/>', pose: '<path d="M5 8h14l1 13H4zM9 10.500V7a3 3 0 0 1 6 0v3.500"/>', sitat: '<path d="M10 7c-3.500 1-5 3-5 6v4h5v-5H7.500M19 7c-3.500 1-5 3-5 6v4h5v-5h-2.500"/>', lyn: '<path d="M13 2L5 13h6l-1 9 8-12h-6z"/>', tre: '<path d="M12 3l5 7h-2.500l4 6h-13l4-6H7zM12 16v5"/>',
  konfetti: '<path d="M4 20l5-12 7 7zM14 3v3M20 5l-2.500 2.500M21 11h-3"/>', maane: '<path d="M20 14A8 8 0 1 1 10 4a6.500 6.500 0 0 0 10 10z"/>', hus: '<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>', folk: '<circle cx="9" cy="8" r="3.500"/><circle cx="17" cy="9" r="2.500"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M17 14.500c2.500 0 4 2 4 4.500"/>', skjerm: '<path d="M3 4h18v12H3zM8 20h8M12 16v4"/>', blyant: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>', kamera: '<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
  kasse: '<path d="M4 6.500h16M9 6.500V4h6v2.500M6 6.500l1 13.500h10l1-13.500M10 10.500v5.500M14 10.500v5.500"/>', bur: '<path d="M4 3v18M9.300 3v18M14.700 3v18M20 3v18M2.500 3h19M2.500 21h19"/>', oye2: '<path d="M2.500 12C5 7.500 8.500 5.500 12 5.500s7 2 9.500 6.500c-2.500 4.500-6 6.500-9.500 6.500S5 16.500 2.500 12z"/><circle cx="12" cy="12" r="3"/>',
  pluss2: '<path d="M12 5v14M5 12h14"/>',
  planet: '<circle cx="12" cy="12" r="5"/><path d="M7.500 14.500C3 17.500 1.500 19 2.500 20c1.500 1.500 8-2.500 12.500-7s8-10 6.500-11.500c-1-1-3 .5-6 5"/>', pokal: '<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H3c0 3 1.500 5 4.500 5M17 6h4c0 3-1.500 5-4.500 5M12 15v4M8 21h8"/>', paere: '<path d="M9 17c0-2-3-3.500-3-7.500a6 6 0 0 1 12 0c0 4-3 5.500-3 7.500zM9.500 20h5"/>', sky: '<path d="M7 18a4 4 0 0 1 0-8 5.500 5.500 0 0 1 10.500 1A3.500 3.500 0 0 1 17 18z"/>', stjerne: '<path d="M12 3l2.700 5.800 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.8z"/>', kassett: '<path d="M3 6h18v12H3zM8 18l1.500-3h5L16 18"/><circle cx="8.500" cy="10.500" r="1.500"/><circle cx="15.500" cy="10.500" r="1.500"/>', spm: '<path d="M8.500 9a3.500 3.500 0 1 1 5 3.200c-1 .5-1.500 1.300-1.500 2.800M12 19h.01"/>', mynt: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.500"/><path d="M12 10v4"/>', bil: '<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16M5 16v3M19 16v3M7.500 14h.01M16.500 14h.01"/>', bytte: '<path d="M4 9h15l-4-4M20 15H5l4 4"/>',
  terning: '<path d="M4 4h16v16H4zM8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01"/>', haand: '<path d="M8 13V6a1.500 1.500 0 0 1 3 0v5M11 11V4.500a1.500 1.500 0 0 1 3 0V11M14 11V6a1.500 1.500 0 0 1 3 0v8c0 4-2 7-5.500 7-3 0-4.500-1.500-6-4.500L4 13.500a1.500 1.500 0 0 1 2.500-1.500L8 14"/>',
};
const ik = (k, s = 24) => `<svg class="ikon" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IK[k] || ''}</svg>`;
const SEGLIK = ['krone', 'klubbe', 'vekt', 'nokkel', 'fjell', 'lyn', 'pote', 'ball', 'note', 'maane', 'hjerte', 'globus'], SEGLF = ['#A3142E', '#1F5C4C', '#24478A', '#A8792F', '#5E2C74', '#8A421C', '#2B6A93', '#3B4450'];
const merkeIk = (e, x) => `<g ${x} fill="none" stroke="#F6E7CB" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">${IK[SEGLIK[e % 12]]}</g>`;
const seglSvg = (e, f, s) => `<svg class="segl" width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31.500" fill="#4A2408"/><circle cx="32" cy="32" r="31" fill="#E0A548"/><path d="M4.500 24A29 29 0 0 1 50 9.500" fill="none" stroke="#FFE9B8" stroke-width="2.600" stroke-linecap="round"/><path d="M59.500 40A29 29 0 0 1 14 54.500" fill="none" stroke="#8A5516" stroke-width="2.600" stroke-linecap="round"/><circle cx="32" cy="32" r="26.500" fill="#4A2408"/><circle cx="32" cy="32" r="25.500" fill="${SEGLF[f % 8]}"/><path d="M9 28a23.500 23.500 0 0 1 46 0" fill="#fff" fill-opacity=".1"/>${merkeIk(e, 'transform="translate(16.400 16.400) scale(1.300)"')}</svg>`;
const kortSvg = (e, f) => `<svg class="kort" viewBox="0 0 64 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${SEGLF[f % 8]}" d="M-40-40h144v140h-144z"/><path fill="#fff" fill-opacity=".07" d="M-40-40H70L10 100h-50z"/>${merkeIk(e, 'transform="translate(14 12) scale(1.500)"')}</svg>`;
// Bilder av spillerne hører til TV-spillet. Uten TV vises bare ditt eget profilbilde.
const bildeAv = n => V.bilder?.[String(n).trim().toLowerCase()] || K.bilder?.[String(n).trim().toLowerCase()];
const spBilder = () => Object.keys(V.bilder || {}).filter(k => k !== '__ny' && V.bilder[k]);
const merkeFor = n => { const p = V.profil; if (p && p.navn.toLowerCase() === String(n).toLowerCase()) return [p.e, p.f]; const h = parseInt(hash('s' + n), 36); return [h % 12, Math.floor(h / 12) % 8]; };
const segl = (n, s = 36) => { const b = bildeAv(n); if (b) return `<img class="segl foto" src="${b}" alt="" style="width:${s}px;height:${s}px">`; return seglSvg(...merkeFor(n), s); };
const taBilde = (n, inni, kl = '') => `<label class="ta ${kl}">${inni}<input type="file" accept="image/*" class="skjult" data-bilde="${E(n)}" aria-label="${n === '__ny' ? 'Choisissez une photo de profil' : 'Choisissez une photo de ' + E(n)}"></label>`;
const egetBilde = id => V.mine.flatMap(m => m.sp || []).find(e => e.bi?.d && 'q' + e.bi.s === id)?.bi.d;
Bildemotor.foto = id => K.bilder?.[id] || egetBilde(id);
function lagreSpBilde(fil) { return new Promise(ok => { const u = URL.createObjectURL(fil), im = new Image(); im.onerror = () => { U.feil = 'Impossible de lire la photo. Essayez-en une autre.'; ok(); }; im.onload = () => { let b = 640, q = .72, d; do { const f = Math.min(1, b / im.naturalWidth), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * f); c.height = Math.round(im.naturalHeight * f); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); d = c.toDataURL('image/jpeg', q); b *= .86; q -= .05; } while (d.length > 52000 && b > 200); URL.revokeObjectURL(u); U.sp.bi = { d, m: U.sp.bi?.m || 'piks', s: 1 + Math.floor(Math.random() * 9e6) }; U.feil = ''; ok(); }; im.src = u; }); }
const bildeKnapp = (n, inni, kl = '') => `<button class="ta ${kl}" ${a('ark', 'bilde:' + n)} aria-label="Photo de ${E(n === '__ny' || n === '__dommer' ? 'deg' : n)}">${inni}<span class="kmerke">${ik('kamera', 15)}</span></button>`;
// Portrett med navneskilt. Uten bilde får spilleren seglet sitt.
const portrett = (n, { act, v, pa, bunn = '', kl = '' } = {}) => { const b = bildeAv(n), i = `<span class="pb">${b ? `<img src="${b}" alt="">` : kortSvg(...merkeFor(n))}</span><span class="pn">${E(n)}</span>${bunn}`; return act ? `<button class="portrett ${kl}" aria-pressed="${!!pa}" ${a(act, v ?? n)}>${i}</button>` : `<div class="portrett ${kl}">${i}</div>`; };
const SMAADOM = ['remettre des trucs à grignoter','dire un mot gentil sur chaque personne à table','parler comme au journal télévisé jusqu’à la prochaine question','faire la révérence devant le juge','aller chercher de l’eau pour la personne qui a le plus soif','montrer sa dernière photo de nourriture','chanter le début d’une chanson de Noël','s’applaudir pendant dix secondes','faire un discours de remerciement de quinze secondes','céder la meilleure place du canapé pendant une manche','dire « je suis innocent » avant chaque réponse de la prochaine manche','faire la grimace la plus folle de la soirée','choisir la prochaine chanson','s’expliquer pendant dix secondes devant le tribunal','changer de place avec la personne à gauche','taper dans la main de toute l’équipe','débarrasser les verres','faire la plus belle danse de la victoire','tout chuchoter jusqu’à la prochaine affaire','raconter une blague que personne ne connaît'];
const vegg = (l, f) => `<div class="vegg ${l.length > 4 ? 'mange' : ''}">${l.map(f).join('')}</div>`;
function lagreBilde(n, fil) {
  return new Promise(ok => { const u = URL.createObjectURL(fil), im = new Image(); im.onerror = () => { URL.revokeObjectURL(u); U.feil = 'Impossible de lire la photo. Essayez-en une autre.'; ok(); };
    im.onload = () => { const m = Math.min(im.naturalWidth, im.naturalHeight), sx = (im.naturalWidth - m) / 2, sy = (im.naturalHeight - m) * .38, lag1 = (px, q) => { const c = document.createElement('canvas'); c.width = c.height = px; c.getContext('2d').drawImage(im, sx, sy, m, m, 0, 0, px, px); return c.toDataURL('image/jpeg', q); };
      const k = n.trim().toLowerCase(); V.bilder ??= {}; delete V.bilder[k]; V.bilder[k] = lag1(260, .8); V.smaa ??= {}; V.smaa[k] = lag1(88, .55); const alle = Object.keys(V.bilder); while (alle.length > 40) { const x = alle.shift(); delete V.bilder[x]; delete V.smaa[x]; }
      U.feil = ''; URL.revokeObjectURL(u); stoy(0, .05, .9, 4000); vibrer(40); if (K.rolle === 'sp') K.mittBilde(); else K.sendBilder(); ok(); }; im.src = u; });
}
const kreverTv = v => (KVELDER[v]?.[3] || []).filter(x => R[x].tv).length > 1 && !K.kode;
// Hylla med quizer: lag en ny, dine egne og de ferdige. Brukes både i menyen og når dere skal spille
const quizhylle = (egen, ferdig) => { const l = V.mine.filter(m => egen === 'apneMine' || m.kveld || m.sp?.length); return `<div class="leggr mork"><button class="storp" ${a('nyMine', 'egne')}><span class="lagi">${ik('blyant', 28)}</span><b>Créer mes questions</b></button><button class="storp" ${a('nyMine', 'bland')}><span class="lagi">${ik('terning', 28)}</span><b>Ajouter des questions toutes prêtes</b></button></div>` + (l.length ? `<h2 class="b">Fait par vous</h2><div class="saksk">${l.map((m, i) => egenMappe(m, m.sp ? spTekst(m) : m.kveld.saker.filter(x => x !== 'quiz').length + ' manches', '', m.sp ? 'blyant' : 'klubbe', i + 1, egen)).join('')}</div>` : '') + `<h2 class="b">Quiz tout prêts</h2><div class="saksk">${Object.keys(KVELDER).map((k, i) => mappe(k, KVELDER[k][0], KVELDER[k][1] + ' min', KVELDER[k][2], KVELDER[k][5], i, ferdig)).join('')}</div>`; };
// Egne quizer får en søppelkasse i hjørnet
const egenMappe = (m, ...x) => `<div class="mapps">${mappe('mine' + m.id, m.navn || 'Sans nom', ...x)}<button class="mslett" aria-label="Effacer ${E(m.navn || 'quiz sans nom')}" ${a('spSlettQ', m.id)}><span>${ik('kasse', 21)}</span></button></div>`;
const I3 = new Set('lyn folk hus tre konfetti maane klubbe hjerte pokal terning skjerm mobil blyant globus pi fjell boble krone timeglass ball gaffel kamera nokkel pose note smil palett vekt bok tale haand'.split(' ')), I3B = { sitat: 'tale', bytte: 'terning', flagg: 'globus' };
// 3D-gjenstander. boble er bilen på Bilturen, men snakkebobla i rundene
const i3 = (n, px, kl = '') => { const x = I3B[n] || n; return I3.has(x) ? `<img class="i3 ${kl}" src="bilder/i/${x}.webp" alt="" width="${px}" height="${px}">` : ik(n, px * .55); };
const r3 = (id, px) => i3(R[id].ik === 'boble' ? 'tale' : R[id].ik || 'klubbe', px);
const mappe = (v, t, tid, om, i, n, h = 'kveld') => `<button class="mappe" aria-pressed="${h === 'kveld' && U.kveld === v}" style="--c:${['#8E1226', '#17614A', '#24478A', '#A8792F', '#5E2C74', '#22566E', '#6B2A16'][n % 7]}" ${a(h, v)}>${i3(i, 104)}<span class="g">${E(t)}</span><span class="sm">${E(om)}</span><span class="sm b">${E(tid)}${h === 'kveld' && kreverTv(v) ? ', plus de manches sur la télé' : ''}</span></button>`;

// ---------- fire svarbrikker ----------
const BRIKKE = ['klubbe', 'vekt', 'nokkel', 'krone'], JUVEL = ['#9C2440', '#1F6455', '#2A4690', '#C79A4C'];
const brikker = (r, rett, navn) => `<div class="brikker">${r.alt.map((t, i) => { const kl = `brikke b${i} ${rett === undefined ? '' : rett === i ? 'rett' : 'galt'}`, inn = `<span class="nr">${ik(BRIKKE[i], 26)}<b>${i + 1}</b></span><span class="tx">${E(t)}</span>`; return navn ? `<button class="${kl}" aria-pressed="${rett === i}" ${a(navn, i)}>${inn}</button>` : `<div class="${kl}">${inn}</div>`; }).join('')}</div>`;

// ---------- bilder som lages i spillet ----------
// Bildene ligger bare i minnet mens dere spiller. De heter x + runde + spiller, og sendes bare til rommet
const nyBid = r => { r.nk = 'x' + S.i + 't' + r.t + hash(String(Math.random())).slice(0, 4); r.bid = {}; r.her = r.pass = r.mob = r.sam = r.vl = r.vant = undefined; r.strek = []; r.farge = 1; r.stemp = ''; delete r.slutt; };
// Bildene i en runde sendes ut med nummer og uten navn, så ingen mobil får vite hvem som har laget hva før det vises
const bidNr = (nk, i) => bidK(nk, '#' + i), bidUt = r => r.vl.map((n, i) => { const k = bidNr(r.nk, i), d = K.bilder[bidK(r.nk, n)]; if (d) K.bilder[k] = d; return k; });
const bidK = (nk, n) => (nk + ':' + String(n).trim()).toLowerCase(), mobile = l => K.andre().filter(p => p.r === 'sp' && l.includes(p.navn)).map(p => p.navn).filter((n, i, x) => x.indexOf(n) === i);
const brettV = (id, n, kl) => Brett.html(id, bildeAv(n) ? `<img src="${bildeAv(n)}" alt="">` : segl(n, 150), kl);
const fotoV = (n, k) => { const b = k && K.bilder[k] || bildeAv(n); return b ? `<img src="${b}" alt="">` : kortSvg(...merkeFor(n)); };
const bidFoto = (r, n) => { const b = K.bilder[bidK(r.nk, n)]; return `<label class="portrett ta2"><span class="pb">${r.bid[n] && b ? `<img src="${b}" alt="">` : ik('kamera', 40)}</span><span class="pn">${E(n)}</span><small>${r.bid[n] ? 'Recommencer' : 'Prendre une photo'}</small><input type="file" accept="image/*" capture="user" class="skjult" data-bid="${E(n)}" aria-label="Prenez une photo de ${E(n)}"></label>`; };
const bidVegg = (r, v, t) => ({ bg: 'gardin lys', midt: (r.vant === undefined ? `<div class="tur">${segl(v, 44)}<span><b>${E(v)} choisit sa préférée</b><small>Personne ne dit qui a fait quoi.</small></span></div>` : '') + H(E(t), 'h liten') + `<div class="kunst n${Math.min(r.vl.length, 5)}">${r.vl.map((n, i) => `<button aria-pressed="${r.vant === i}" aria-label="Image ${i + 1}" ${a('bidVelg', i)}><i>${fotoV(n, bidK(r.nk, n))}</i><span class="g">${r.vant === undefined && r.id !== 'fange' ? i + 1 : E(n)}</span></button>`).join('')}</div>`, fot: knapp('Donner les points', 'fell', undefined, '', r.vant === undefined) });
const bidTV = (r, v, t) => ({ k: 'kunst', o: r.vant === undefined ? `${v} choisit sa préférée` : 'L’auteur de l’image préférée est ' + r.vl[r.vant], t, nk: r.nk, l: r.id === 'fange' || r.vant !== undefined ? r.vl : r.vl.map((_, i) => '#' + i), nv: r.id === 'fange' || r.vant !== undefined ? 1 : 0, v: r.vant, inn: r.vant === undefined ? { k: 'kunst', bare: [v] } : null });
const bidVis = r => { delete r.slutt; r.her = r.pass = undefined; r.vl = stokk(r.teg.filter(n => r.bid[n])); r.steg = 2; if (!r.vl.length) ferdig({}, 'Aucune photo', 'Le tribunal a reçu', 'Personne n’a rendu à temps.'); else if (r.vl.length === 1) r.vant = 0; bidUt(r).forEach((k, i) => setTimeout(() => K.sendBid(k), i * 120)); klubbe(); };
// Når tiden er ute, får bildene som er på vei, noen sekunder på å komme fram
// Tiltalen: alle skriver, svarene vises uten navn, og den tiltalte velger
const tiAndre = r => spiller().filter(n => n !== r.sp);
const tiHel = (r, h) => { const x = r.sk[r.hvem], t = String(x).replace(/[.…\s]+$/, ''); return h ? E(r.q).replace('…', () => `<span style="color:var(--messing)">${E(t)}</span>`) : r.q.replace('…', () => t); };
const tiVis = r => { delete r.slutt; r.sam = r.hn = undefined; r.l = stokk(Object.keys(r.sk)); if (!r.l.length) { ferdig({}, 'Aucune réponse', 'Le tribunal a reçu', 'Personne n’a rendu à temps.'); return; } r.steg = 1; klubbe(); };
const tiVelg = (r, i) => { if (r.steg !== 1 || r.vant !== undefined || !r.l[i]) return; r.vant = i; r.hvem = r.l[i]; klubbe(); fanfare(); };
const tiSkriv = (r, n, t) => { t = String(t).trim().slice(0, 50); if (r.steg || !t || r.sk[n] || !tiAndre(r).includes(n)) return; r.sk[n] = t; if (tiAndre(r).every(x => r.sk[x])) tiVis(r); };
const bidTid = r => { if (!r.sam && r.teg.some(n => !r.bid[n])) { r.sam = 1; klokkeStart(r, 5); } else bidVis(r); };
const bidFell = (r, over, u) => { const n = r.vl[r.vant], k = bidNr(r.nk, r.vant); if (K.bilder[k]) album({ bk: k, n, t: r.id === 'fange' ? n : `${r.maal}, par ${n}`, u }); ferdig({ [sideAv(n)?.id ?? S.sider[0].id]: sideAv(n) ? 2 : 0 }, n, over, u); if (K.bilder[k]) S.k.bk = k; };
const album = x => { (S.album ??= []).push(x); if (S.album.length > 16) S.album.shift(); };
const albumL = () => (S?.album || []).filter(x => x.br || K.bilder[x.bk]);
const albumB = x => x.br ? brettV(x.br, x.n) : `<img class="foto" src="${K.bilder[x.bk]}" alt="">`;
const kvadrat = (fil, px = 300, q = .74) => new Promise(ok => { const u = URL.createObjectURL(fil), im = new Image(); im.onerror = () => { URL.revokeObjectURL(u); ok(''); }; im.onload = () => { const m = Math.min(im.naturalWidth, im.naturalHeight), c = document.createElement('canvas'); c.width = c.height = px; c.getContext('2d').drawImage(im, (im.naturalWidth - m) / 2, (im.naturalHeight - m) * .38, m, m, 0, 0, px, px); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', q)); }; im.src = u; });
// Legger tegningen oppå bildet. Uten bilde tegner man på et tomt hode
const TOMT = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="300" height="300"><rect width="100" height="100" fill="#DCCFC4"/><path d="M10 100C12 78 30 72 50 72C70 72 88 78 90 100Z" fill="#8C6A5C"/><path d="M42 60H58V78H42Z" fill="#DBA987"/><ellipse cx="50" cy="44" rx="22" ry="27" fill="#E9BC9A"/><circle cx="42" cy="42" r="2.4" fill="#241519"/><circle cx="58" cy="42" r="2.4" fill="#241519"/><path d="M43 56Q50 61 57 56" fill="none" stroke="#241519" stroke-width="1.8" stroke-linecap="round"/></svg>');
const komponer = (src, st) => new Promise(ok => { const im = new Image(), ut = () => { const c = document.createElement('canvas'), o = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 300; if (im.naturalWidth) x.drawImage(im, 0, 0, 300, 300); malStrek(o, st, 1.7); x.drawImage(o, 0, 0, 300, 300); ok(c.toDataURL('image/jpeg', .76)); }; im.onload = im.onerror = ut; im.src = src || TOMT; });
const KLB = {}; for (const k in KLISTRE) { KLB[k] = new Image(); KLB[k].src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="300" height="300">${KLISTRE[k][2]}</svg>`); }
const tg = () => K.rolle === 'sp' ? U.tg : S?.r;
const tegneark = (r, n, opp, klokka) => `<div class="nv" style="justify-content:space-between"><span class="b">Transformez ${E(n)} en ${E(opp)}</span>${klokka}</div><canvas id="ark" class="lerret paa" style="background-image:url(${bildeAv(n) || `&quot;${TOMT}&quot;`})" aria-label="Dessinez sur la photo de ${E(n)}"></canvas><div class="klist">${Object.keys(KLISTRE).map(k => `<button aria-label="${KLISTRE[k][0]}" aria-pressed="${r.stemp === k}" ${a('stemp', k)}><svg viewBox="0 0 100 100" aria-hidden="true">${KLISTRE[k][2]}</svg></button>`).join('')}</div><div class="nv" style="justify-content:space-between"><div class="nv" style="gap:2px">${PENN.map((c, i) => `<button class="penn" aria-label="Couleur ${i + 1}" aria-pressed="${!r.stemp && r.farge === i}" style="--c:${c}" ${a('penn', i)}></button>`).join('')}</div><button class="chip" ${a('angre')}>Annuler</button></div>` + (r.stemp ? `<div class="sm b">Touchez la photo pour placer « ${E(KLISTRE[r.stemp][0].toLowerCase())} ». Faites glisser pour déplacer.</div>` : '');

// ---------- tegning med fingeren ----------
const PENN = ['#1E0A0E', '#C8283C', '#2A62B8', '#1F8A5F', '#EDB83E', '#FFFFFF'];
function pakk(st, maks) { let steg = 1, u; do { u = st.map(s => [s[0], s[1].filter((_, i) => i % steg === 0 || i === s[1].length - 1)]); steg++; } while (u.reduce((n, s) => n + s[1].length * 2 + 6, 0) > maks && steg < 40); return u.map(s => s[0] + s[1].map(p => String.fromCharCode(48 + p[0]) + String.fromCharCode(48 + p[1])).join('')); }
const pakkUt = l => l.map(s => { const p = []; for (let i = 1; i + 1 < s.length; i += 2) p.push([s.charCodeAt(i) - 48, s.charCodeAt(i + 1) - 48]); return [+s[0] || 0, p]; });
function malStrek(c, st, bred = 1) {
  const b = c.clientWidth || 320, d = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(b * d)) { c.width = c.height = Math.round(b * d); } const x = c.getContext('2d'), k = c.width / 74; x.clearRect(0, 0, c.width, c.height); x.lineCap = x.lineJoin = 'round'; x.lineWidth = k * 1.150;
  x.lineWidth *= bred; for (const [f, p, kl] of st) { if (!p.length) continue; if (kl) { const w = KLISTRE[kl][1] / 100 * 74 * k, q = p.at(-1); if (KLB[kl].complete) x.drawImage(KLB[kl], q[0] * k - w / 2, q[1] * k - w / 2, w, w); continue; } x.strokeStyle = x.fillStyle = PENN[f] || PENN[0]; x.beginPath(); if (p.length === 1) { x.arc(p[0][0] * k, p[0][1] * k, k * .6, 0, 7); x.fill(); continue; } x.moveTo(p[0][0] * k, p[0][1] * k); for (let i = 1; i < p.length - 1; i++) x.quadraticCurveTo(p[i][0] * k, p[i][1] * k, (p[i][0] + p[i + 1][0]) / 2 * k, (p[i][1] + p[i + 1][1]) / 2 * k); x.lineTo(p.at(-1)[0] * k, p.at(-1)[1] * k); x.stroke(); }
}
function etterTegning() {
  const c = document.getElementById('ark'), r = tg(), bred = c?.classList.contains('paa') ? 1.7 : 1;
  if (c && r?.strek) {
    malStrek(c, r.strek, bred); let na = null; const pt = e => { const b = c.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 74, (e.clientY - b.top) / b.height * 74].map(v => Math.max(0, Math.min(74, Math.round(v * 2) / 2))); };
    c.onpointerdown = e => { e.preventDefault(); c.setPointerCapture?.(e.pointerId); na = [r.farge, [pt(e)]]; if (r.stemp) na.push(r.stemp); r.strek.push(na); malStrek(c, r.strek, bred); };
    c.onpointermove = e => { if (!na) return; const p = pt(e), q = na[1].at(-1); if (Math.hypot(p[0] - q[0], p[1] - q[1]) < .8) return; if (na[2]) na[1] = [p]; else na[1].push(p); malStrek(c, r.strek, bred); };
    c.onpointerup = c.onpointercancel = () => { const kl = na?.[2]; na = null; if (kl) { r.stemp = ''; K.forrige = ''; tegne(); } if (K.rolle !== 'sp') { lagre(); K.sendStrek(); } };
  }
  const v = document.getElementById('vis'); if (v && r?.strek) malStrek(v, r.strek);
  app.querySelectorAll('[data-tegn]').forEach(e => { const t = (O?.tegn || S?.tegn || [])[+e.dataset.tegn]; if (t) malStrek(e, pakkUt(t.s)); });
  if (K.rolle === 'vert') K.send();
}

// ---------- profil og historikk ----------
function avslutt() {
  S.scr = 'slutt'; S.over = true; gong(); if (S.lagret) return; S.lagret = true;
  const l = [...S.sider].sort((x, y) => y.p - x.p), meg = V.profil?.navn.toLowerCase(), min = meg && S.sider.find(s => s.folk.some(n => n.toLowerCase() === meg)), dommer = !!meg && S.dommer.toLowerCase() === meg, plass = min ? 1 + S.sider.filter(s => s.p > min.p).length : 0, delt = l[0].p === l[1]?.p;
  V.hist.unshift({ id: Date.now().toString(36), kveld: S.kveld, navn: kvNavn(S.kveld), dato: S.dato, dommer: S.dommer, sider: l.map(s => [s.n, s.p, [...s.folk]]), meg: dommer ? 'dommer' : min ? min.n : '', plass, av: S.sider.length, vunnet: !!min && plass === 1 && !delt, uavgjort: !!min && plass === 1 && delt, saker: [...S.saker], temaer: [...S.temaer], tone: S.tone, tegn: (S.tegn || []).slice(-6) });
  V.hist = V.hist.slice(0, 80); V.hist.slice(12).forEach(h => { delete h.tegn; }); skyLagre();
}
// Rommet starter tomt, og navnene fra telefonspillet settes tilbake etterpå
function romNavn(tv) { if (tv && !V.navnTlf) { V.navnTlf = JSON.parse(JSON.stringify(V.navn)); for (const x of LK) V.navn[x] = []; } else if (!tv && V.navnTlf) { const d = V.navn.dommer; V.navn = V.navnTlf; V.navn.dommer ||= d; delete V.navnTlf; } }
const stat = () => { const sp = V.hist.filter(h => h.plass), v = sp.filter(h => h.vunnet).length, t = sp.filter(h => !h.vunnet && !h.uavgjort).length, d = V.hist.filter(h => h.meg === 'dommer').length; return { spilt: sp.length, vunnet: v, tapt: t, dømt: d, snitt: sp.length ? (sp.reduce((x, h) => x + h.plass, 0) / sp.length).toFixed(1).replace('.', ',') : '–', tittel: v >= 25 ? 'Cour suprême' : v >= 10 ? 'Cour d’appel' : v >= 5 ? 'Tribunal de première instance' : v >= 2 ? 'Avocat' : v ? 'Greffier' : sp.length || d ? 'Juriste à l’essai' : 'Nouveau au tribunal' }; };
if (!V.minneV) { // gammel hukommelse og egne quizer flyttes over én gang
  const g = new Set(V.brukt?.quiz || []), t = naaM() - 1; for (const q of QUIZ) if (g.has(hash(q[2] + q[3] + (q[6] || '')))) V.minne[nokQ(q)] = t;
  for (const [n, l] of Object.entries(V.brukt || {})) if (n !== 'quiz') for (const x of l) V.minne[hash(String(x))] = t;
  for (const x of V.sett || []) V.minne[hash(x)] = t; for (const m of V.mine) for (const e of m.sp || []) if (e.app && e.q) V.minne[nokE(e)] = t;
  V.minneV = 1; V.brukt = {}; delete V.sett;
}
let minD = null, minT;
const pakkM = m => { const d = {}; for (const k in m) (d[m[k]] ??= []).push(k); return Object.entries(d).map(([t, l]) => t + ':' + l.join(' ')).join('|'); };
const utM = s => { const m = {}; for (const x of String(s || '').split('|')) { const [t, l] = x.split(':'); if (l) for (const k of l.split(' ')) m[k] = +t; } return m; };
function skyMinne() { if (typeof minD === 'undefined' || !minD) return; clearTimeout(minT); minT = setTimeout(() => minD.set({ m: pakkM(V.minne), nt: V.minneT || 0 }).catch(() => {}), 2500); }
async function minneStart(db, id) {
  const d = db.doc(`data/users/${id}/minne-fr`), sn = await d.get(); if (sn.metadata?.fromCache && !sn.exists) return;
  const x = sn.exists ? sn.data() : {}, nt = Math.max(V.minneT || 0, x.nt || 0), m = utM(x.m); for (const k in V.minne) m[k] = Math.max(m[k] || 0, V.minne[k]);
  for (const k in m) if (m[k] < nt) delete m[k]; V.minne = m; V.minneT = nt; minD = d; if (Object.keys(m).length) skyMinne();
}
let skyD = null, skyT;
async function skyStart() {
  try {
    const [db, us] = await Promise.all([window.claude?.use?.('db') ?? null, window.claude?.use?.('user') ?? null]); if (!db || !us) return; const id = await us.id(); if (!id) return; const d = db.doc(`data/users/${id}/profil-fr`), sn = await d.get(); if (sn.metadata?.fromCache && !sn.exists) return;
    if (sn.exists) { const x = JSON.parse(JSON.stringify(sn.data())); const bort = new Set([...(V.slettet || []), ...(x.slettet || [])]), slaa = (p, q) => { const m = new Map([...(q || []), ...p].map(y => [y.id, y])); return [...m.values()].filter(y => !bort.has(y.id)).sort((g, h) => (h.id > g.id ? 1 : -1)); }; V.hist = slaa(V.hist, x.hist).slice(0, 80); V.mine = slaa(V.mine, x.mine); V.slettet = [...bort].slice(-300); if (x.profil && (!V.profil || (x.profil.t || 0) > (V.profil.t || 0))) V.profil = x.profil; }
    skyD = d; await minneStart(db, id).catch(() => {}); lagre(); if (V.hist.length || V.mine.length || V.profil || V.slettet?.length) skyLagre(); if (['hjem', 'profil', 'mine'].includes(U.scr) && document.activeElement?.tagName !== 'INPUT') tegne();
  } catch { skyD = null; }
}
function skyLagre() { lagre(); if (!skyD) return; clearTimeout(skyT); skyT = setTimeout(() => { skyD.set({ profil: V.profil, hist: V.hist.map(({ tegn, ...h }) => h), mine: V.mine.map(m => m.sp ? { ...m, sp: m.sp.map(e => e.bi?.d ? { ...e, bi: undefined } : e) } : m).map(m => JSON.parse(JSON.stringify(m))), slettet: V.slettet || [], t: Date.now() }).catch(() => {}); }, 1200); }

// ---------- storskjerm og svar fra mobil ----------
// Verten legger ut et lite øyeblikksbilde uten fasit. Skjermen tegner det, og mobilene sender svar tilbake.
const svarene = r => r.sv?.id === innId(r) ? r.sv.v : {};
const innId = r => [S.i, r.id, r.t, r.nr || 0, r.finale ? 1 : 0, ['bloff', 'pynt', 'fange', 'sabotor', 'sant', 'ekspert', 'tiltale'].includes(r.id) ? (r.omg || 0) * 10 + (r.steg || 0) : r.omg || 0].join();
// Skrevne svar: tåler små skrivefeil, store og små bokstaver og tegnsetting
const enkel = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/ß/g, 'ss').replace(/ł/g, 'l').replace(/ς/g, 'σ').replace(/[^\p{L}\p{N} ]/gu, '').split(' ').filter(o => !/^(le|la|les|l|un|une|des|du|de|d|the|à|a|au|aux|en|dans|sur)$/.test(o)).join(' ').replace(/\s+/g, ' ').trim();
function likt(x, y) { const p = enkel(x), q = enkel(y); if (!p) return false; if (p === q) return true; if (/\d/.test(q)) return p.replace(/\D/g, '') === q.replace(/\D/g, ''); let d = [...Array(q.length + 1).keys()]; for (let i = 1; i <= p.length; i++) { const n = [i]; for (let j = 1; j <= q.length; j++) n[j] = Math.min(d[j] + 1, n[j - 1] + 1, d[j - 1] + (p[i - 1] === q[j - 1] ? 0 : 1)); d = n; } return d[q.length] <= (q.length > 9 ? 2 : q.length > 4 ? 1 : 0); }
const svarer = r => { const n = Object.keys(svarene(r)).length; return P(n ? `${n} sur ${spiller().length} ont répondu` : 'Les réponses arrivent depuis les téléphones.', 'dus'); };
const svarTekst = r => { const n = Object.keys(svarene(r)).length; return n ? `${n} ont répondu` : 'secondes restantes'; };
const TVR = {
  sats: r => !r.steg ? { o: r.finale ? 'La finale. Le thème est' : 'Le thème est', t: r.tema, u: 'Quelle difficulté voulez-vous ?' } : r.steg === 2 ? { o: 'La bonne réponse est', t: r.q.a, u: r.q.om } : { o: `${r.q.tema}, ${NIVA[r.q.niva].toLowerCase()}`, t: r.q.q, fl: r.q.fl, u: `À vous de répondre : ${R.sats.hvem(r)}` },
  stjel: r => ({ o: `${r.q.tema}, ${r.q.niva} ${/^[-−]?1$/.test(String(r.q.niva).trim()) ? 'point' : 'points'}`, t: r.q.q, fl: r.q.fl, u: aktiv(r).n + ' répond en premier' }),
  bilde: r => r.steg > 1 ? { o: r.q.q, t: r.q.a, stor: 1, bi: bildeS(r), u: Object.entries(r.res || {}).map(([i, v]) => side(i).n + (hemP() ? '' : ' +' + v)).join(', ') || 'Personne ne savait' } : r.steg ? { o: `Qui frappe d’abord, pour ${biPoeng(r.bp)} ${/^[-−]?1$/.test(String(biPoeng(r.bp)).trim()) ? 'point' : 'points'}`, t: r.hvem, bi: bildeS(r) } : { o: 'Frappez avec le marteau dès que vous le voyez', t: r.q.q, bi: bildeS(r), inn: { k: 'slag', ute: r.ute } },
  jury: r => ({ k: 'fire', o: `${r.q.tema}, ${NIVA[r.q.niva].toLowerCase()}`, t: r.q.q, fl: r.q.fl, alt: r.alt, rett: r.steg ? r.alt.indexOf(r.q.a) : undefined, inn: r.steg ? null : { k: 'alt', alt: r.alt } }),
  lop: r => ({ k: 'fire', o: 'Courez vers le coin', t: r.q.q, fl: r.q.fl, alt: r.alt, bok: 1, rett: r.steg ? r.alt.indexOf(r.q.a) : undefined }),
  vitnet: r => ({ k: 'fire', o: 'À la barre : ' + r.sp, t: r.q, alt: r.alt, rett: r.steg === 2 ? r.rett : undefined, inn: r.steg === 2 || !r.steg && !mobile([r.sp]).length ? null : { k: 'alt', alt: r.alt, ...(r.v0 !== undefined ? { bare: flettet().filter(n => n !== r.sp) } : {}) } }),
  naermest: r => r.steg ? { o: r.q[0], t: r.q[1].toLocaleString('fr-FR', { useGrouping: r.q[1] >= 10000 }) + ' ' + r.q[2], u: r.res.filter(x => x.best).map(x => x.n).join(' et ') + ' était au plus près', stor: 1 } : { o: 'La réponse est un nombre', t: r.q[0], u: 'Le plus proche gagne', inn: { k: 'tall' } },
  tidslinje: r => ({ k: 'liste', o: r.kort ? R.tidslinje.tur(r).n + ' place' : 'La frise est terminée', t: r.kort ? r.kort[1] : '', l: r.linje.map(x => x[0] + '  ' + x[1]) }),
  sant: r => !r.steg ? { k: 'leser', o: 'Écoutez bien', t: r.les + ' lit', n: r.les, u: 'C’est vrai, ou c’est n’importe quoi ?', inn: { k: 'les', q: r.q[0], bare: [r.les] } } : ({ k: 'fire', o: `Affirmation ${r.nr}. Encore ${r.inne.length} en lice`, t: r.q[0], alt: ['Vrai', 'N’importe quoi'], rett: r.vist ? (r.q[1] ? 0 : 1) : undefined, ute: flettet().filter(n => !r.inne.includes(n) || r.vist && r.feil.includes(n)), inn: r.vist ? null : { k: 'jn', alt: ['Vrai', 'N’importe quoi'] } }),
  hvem: r => r.steg ? { k: 'brett', o: r.q, t: r.nv.replace('{n}', r.hvem), br: r.br, n: r.hvem, pek: r.pek.slice(0, 10) } : { k: 'vegg', sc: 'oppstilling', o: 'Qui passe la tête dans le panneau ?', t: r.q, l: R.hvem.alle(), inn: { k: 'folk', l: R.hvem.alle() } },
  hint: r => ({ hf: r.fs, hl: r.los, hk: 'h' + S.i + '.' + r.t, k: 'hint', o: `La réponse vaut maintenant ${6 - r.h} ${/^[-−]?1$/.test(String(6 - r.h).trim()) ? 'point' : 'points'}`, t: 'Qui ou que suis-je ?', l: r.q[1].slice(0, r.h) }),
  felles: r => ({ k: 'fire', o: 'Quel est leur point commun ?', t: r.steg ? r.q[1] : '', alt: r.q[0], ren: 1 }),
  omvendt: r => ({ o: 'La réponse est', t: r.q, u: 'Quelle était la question ?', stor: 1 }),
  ekspert: r => !r.steg ? { k: 'leser', o: `Sur la chaise d’expert, ${r.i + 1} sur ${r.kø.length}`, t: r.sp, n: r.sp, u: 'Choisit un thème', inn: { k: 'liste', l: r.forsl.map(t => [t, []]), bare: [r.sp] } } : { k: 'fire', o: `${r.sp} : ${r.tema}. ${r.nr} sur ${r.per}`, t: r.q.q, fl: r.q.fl, alt: r.alt, rett: r.steg === 2 ? r.alt.indexOf(r.q.a) : undefined, inn: r.steg === 1 ? { k: 'alt', alt: r.alt, bare: [r.sp] } : null },
  lyn: r => r.steg ? { k: 'fire', o: `Manche éclair. ${r.nr} sur 10`, t: r.q.q, fl: r.q.fl, alt: r.alt, rett: r.steg === 2 ? r.alt.indexOf(r.q.a) : undefined, inn: r.steg === 1 ? { k: 'alt', alt: r.alt } : null } : { o: 'La manche éclair', t: 'Six secondes par question', stor: 1 },
  forklar: r => ({ o: r.sp + ' explique mal', t: 'Qu’est-ce que c’est ?', u: r.n + ' devinés', stor: 1 }), lyd: r => ({ o: r.sp + ' fait le bruit', t: 'Qu’est-ce que vous entendez ?', u: r.n + ' devinés', stor: 1 }),
  hent: r => ({ o: 'Courez et rapportez', t: r.q[0] }),
  hviske: r => r.steg === 2 ? { o: 'La question était', t: r.q[0], u: 'Bonne réponse : ' + r.q[1] } : { o: 'Le téléphone arabe', t: aktiv(r).n, u: 'Chuchotez au suivant', stor: 1 },
  gjor: r => r.steg ? { o: r.sp + (r.gjor ? ' doit' : ' doit répondre'), t: r.gjor ? r.q : r.q.q, fl: r.q.fl, u: 'C’est possible pour ' + r.sp + ' ?' } : { o: 'Faire ou savoir ?', t: r.sp, stor: 1 },
  kjenner: r => ({ o: 'Vous connaissez bien ' + r.sp + '?', t: r.q }), kaos: r => r.steg ? { o: `Carte ${r.nr} sur 6, ${r.kort.t}`, t: r.kort.q, fl: r.kort.fl } : { o: 'La manche du chaos', t: 'Six cartes, deux minutes', stor: 1 },
  sabotor: r => r.steg === 1 ? { ...(r.alt ? { k: 'fire', alt: r.alt, bok: 1, rett: r.vist ? r.alt.indexOf(r.q.a) : undefined } : {}), o: `L’un de vous ment. Question ${r.nr} sur 3`, t: r.q.q, fl: r.q.fl } : r.steg === 2 ? { k: 'vegg', o: `${r.feil} réponses sur 3 étaient fausses`, t: 'Qui est le saboteur ?', l: flettet(), inn: { k: 'folk', l: flettet() } } : { o: 'Le saboteur', t: r.steg ? r.hvem + '?' : 'Distribution des rôles', stor: 1 },
  tegner: r => r.steg < 2 ? { o: 'Le dessinateur du jour', t: r.sp, stor: 1 } : { k: 'tegn', o: 'Dessiné par ' + r.sp, t: r.vist ? r.maal + ', ' + r.rolle : 'Qui est-ce ?', st: pakk(r.strek, 1900) },
  fange: r => r.steg === 2 ? bidTV(r, r.sp, r.q) : { o: 'Imaginez ceci et prenez un selfie', t: r.q, u: r.sp + ' choisit la meilleure', inn: r.mob ? { k: 'selfie', nk: r.nk, bare: r.teg } : null },
  pynt: r => r.steg === 2 ? bidTV(r, r.maal, r.maal + ' en ' + r.opp) : { k: 'modell', o: `Transformez ${r.maal}`, t: r.opp, n: r.maal, u: r.mob || !r.steg && K.kode && mobile(R.hvem.alle().filter(n => n !== r.maal)).length > 1 ? 'Tout le monde dessine sur son téléphone' : (r.her || r.teg[0]) + ' dessine', inn: r.mob ? { k: 'tegn', nk: r.nk, n: r.maal, bare: r.teg } : null },
  tiltale: r => !r.steg ? { o: 'Écrivez ce qui manque. ' + r.sp + ' choisit la plus drôle', t: r.q, inn: { k: 'tekst', p: 'Votre réponse', maks: 50, bare: tiAndre(r) } } : r.vant === undefined ? { k: 'svar', o: r.q, t: r.sp + ' choisit la plus drôle', l: r.l.map((n, i) => ['Réponse ' + (i + 1), r.sk[n], 0]), inn: { k: 'liste', l: r.l.map(n => [r.sk[n], []]), bare: [r.sp] } } : { k: 'svar', o: tiHel(r), t: r.sp + ' a surtout ri de ' + r.hvem, l: r.l.map((n, i) => [n, r.sk[n], i === r.vant ? 1 : 0]) },
  mistenkt: r => r.steg ? { k: 'vegg', o: Object.values(r.tell).some(x => x > 1) ? 'Coupable. La peine : ' + (r.dom ??= tilf(SMAADOM)) : 'Le tribunal a tranché', t: r.q, l: R.hvem.alle(), v: r.tell } : { k: 'vegg', sc: 'oppstilling', o: 'Qui est le suspect ?', t: r.q, l: R.hvem.alle(), inn: { k: 'folk', l: R.hvem.alle() } },
  quiz: r => { const bi = bildeS(r) || undefined, o = S.takt ? SLIKM[r.type].kt : `${SLIKM[r.type].kt}. Question ${quizFor() + r.t + 1} sur ${S.quiz.length}`, t = r.q.q, fl = r.q.fl; if (r.type === 'klubba') return r.steg ? { o: 'Qui frappe d’abord ?', t: r.hvem, stor: 1, u: t, bi } : { o, t, fl, bi, inn: { k: 'slag', ute: r.ute } }; const rett = r.alt?.indexOf(r.q.a); if (r.alt) return { k: 'fire', o, t, fl, bi, alt: r.alt, rett: r.steg ? rett : undefined, inn: r.steg ? null : r.type === 'sant' ? { k: 'jn', alt: r.alt } : { k: 'alt', alt: r.alt } }; return r.steg ? { k: 'svar', o: 'Bonne réponse : ' + r.q.a + (r.e.enh ? ' ' + r.e.enh : ''), t, l: flettet().slice(0, 16).map(n => [n, String(r.sv?.v?.[n] ?? '–').slice(0, 40), r.pek.includes(n) ? 1 : 0]) } : { o, t, fl, bi, inn: r.type === 'tall' ? { k: 'tall' } : { k: 'tekst', p: 'Votre réponse' } }; },
  skriv: r => r.steg ? { k: 'svar', o: 'Bonne réponse : ' + r.q.a, t: r.q.q, l: flettet().slice(0, 16).map(n => [n, String(r.sv?.v?.[n] ?? '–').slice(0, 40), r.pek.includes(n) ? 1 : 0]) } : { o: 'Écrivez la réponse sur votre téléphone', t: r.q.q, fl: r.q.fl, inn: { k: 'tekst', p: 'Votre réponse' } },
  brems: r => r.steg ? { o: 'Qui frappe d’abord ?', t: r.hvem, stor: 1, u: r.q.q } : { o: `Frappez avec le marteau, ${r.q.niva + 1} ${/^[-−]?1$/.test(String(r.q.niva + 1).trim()) ? 'point' : 'points'}`, t: r.q.q, fl: r.q.fl, u: r.ute.length ? 'Éliminé : ' + r.ute.join(', ') : '', inn: { k: 'slag', ute: r.ute } },
  bloff: r => { const t = r.q[0].replace(/____\.?/, '…'); return !r.steg ? { o: 'Écrivez un mensonge crédible', t, inn: { k: 'tekst', p: 'Votre mensonge', maks: 40 } } : r.steg === 1 ? { k: 'liste', o: t, t: 'Qu’est-ce qui est vrai ?', l: r.valg.map(x => x.t.slice(0, 44)), inn: { k: 'liste', eg: 1, l: r.valg.map(x => [x.t.slice(0, 44), []]) } } : { k: 'svar', o: 'La vérité est ' + r.q[1], t, l: r.valg.map((x, i) => [x.s ? 'Vrai' : x.av.join(' et ') || 'Mensonge du tribunal', x.t.slice(0, 44) + (Object.values(r.stemt).filter(v => v === i).length ? `, ${Object.values(r.stemt).filter(v => v === i).length} ont voté` : ''), x.s ? 1 : 0]) }; },
  rekke: r => { const f = R.rekke.fasit(r), L = LISTER[r.L]; return r.steg ? { k: 'liste', o: 'Bon ordre', t: '', l: [...f].map((i, j) => `${j + 1}. ${r.kort[i][0]}, ${r.kort[i][1].toLocaleString('fr-FR')} ${L.e}`) } : { k: 'fire', o: 'Touchez dans le bon ordre sur votre téléphone', t: `${L.sp} ? Commencez par le haut.`, alt: r.kort.map(k => k[0]), ren: 1, inn: { k: 'rekke', alt: r.kort.map(k => k[0]) } }; },
  mermindre: r => { const L = LISTER[r.L], F = n => n.toLocaleString('fr-FR', { useGrouping: n >= 10000 }), x = r.kort[r.nr], y = r.kort[r.nr + 1]; return { k: 'duell', o: `${aktiv(r).n} répond. ${r.nr} d’affilée`, t: `${L.f === 'land' ? '' : ''} ${L.sp}?`, e: L.e, l: [[x[0], F(x[1])], [y[0], r.svart === null ? '?' : F(y[1])]], ok: r.svart === null ? undefined : r.svart ? 1 : 0 }; },
  tilsta: r => ({ o: r.steg ? 'Levez la main si vous pouvez dire :' : 'Combien d’entre vous peuvent dire :', t: r.q, inn: { k: 'jn', alt: ['Coupable', 'Innocent'], hem: 1 } }),
};
function bildet() {
  if (['spillere', 'kvelder', 'bygg', 'pakker', 'saker', 'sted', 'lag', 'rediger', 'spm', 'hent'].includes(U.scr)) return { k: 'lobby', apen: 1, f: folkAlle().slice(0, 24), o: 'Jouez sur votre téléphone', t: kvNavn(U.kveld), ...(U.dommer && V.navn.dommer ? { dm: V.navn.dommer } : {}) };
  if (!S || S.over && U.scr) return { k: 'tekst', o: 'Fasit', t: 'Le tribunal est en pause', stor: 1 };
  const g = { ...(S.arrest && Object.keys(S.arrest).some(iArrest) ? { ar: Object.keys(S.arrest).filter(iArrest) } : {}), ...(hemP() ? { hp: 1 } : {}), sd: S.sider.map(s => [s.n, hemP() ? 0 : s.p]), f: S.sider.flatMap(s => s.folk).slice(0, 24) }; if (S.dommer) g.dm = S.dommer;
  if (S.film && !U.scr && Date.now() - S.film.id < S.film.ms) return { ...g, k: 'film', film: S.film };
  if (S.scr === 'hendelse' && !U.scr) return { ...g, k: 'film', film: { id: 'h' + S.i, k: 'hendelse', t: HENDELSER[S.hend].t, u: HENDELSER[S.hend].x } };
  if (U.scr === 'foto') return { ...g, k: 'vegg', o: 'L’audience va commencer', t: 'Souriez pour la photo de police', l: R.hvem.alle() };
  if (U.scr) return { ...g, k: 'lobby', apen: 1, o: 'L’audience va commencer', t: kvNavn(S.kveld), dm: S.dommer };
  const r = S.r;
  if (S.scr === 'ed') return { ...g, k: 'tekst', o: 'Levez-vous', t: S.ed };
  if (S.takt) { g.lp = S.saker.map((x, i) => x === 'quiz' ? S.quizD[S.saker.slice(0, i).filter(y => y === 'quiz').length]?.length || 1 : 0); g.ln = [S.i, S.r?.id === 'quiz' ? S.r.t + (S.scr === 'kjennelse' ? 1 : 0) : 0]; }
  if (S.scr === 'velgrunde') { const h = side(S.vk.hv); return { ...g, k: 'velg', o: S.vk.sist ? 'Dernier au score, à lui de choisir' : hemP() ? 'Le tribunal a tiré au sort' : 'Égalité. Le tribunal a tiré au sort :', t: h.n + ' choisit', hf: h.folk.slice(0, 5), l: S.vk.l.map(x => [R[x].n, R[x].ik || 'klubbe', LOVBRUDD[x]?.[0] || '', LOVBRUDD[x]?.[1] || 'sal', GRUPPE[typeAv(x)]]), inn: { id: 'vs' + S.i, k: 'liste', l: S.vk.l.map(x => [R[x].n, alleSp().filter(n => !h.folk.includes(n))]) } }; }
  if (S.scr === 'intro') return { ...g, k: 'sak', ...(LOVBRUDD[S.saker[S.i]]?.[1] === 'oppstilling' ? { fj: R.hvem.alle().slice(0, 8) } : {}), lo: LOVBRUDD[S.saker[S.i]]?.[0] || '', sc: LOVBRUDD[S.saker[S.i]]?.[1], ty: erSp(S.i) ? 'quiz' : typeAv(S.saker[S.i]), ...(S.takt && !erSp(S.i) ? { lb: 'Manche spéciale', nr: S.saker.slice(0, S.i + 1).filter(x => x !== 'quiz').length, av: S.saker.filter(x => x !== 'quiz').length } : erSp(S.i) ? { lb: 'Question', nr: S.quizD[quizNr()].length, av: 0 } : { nr: S.i + 1, av: S.saker.length }), t: S.saker[S.i] === 'quiz' && S.mineNavn ? S.mineNavn : R[S.saker[S.i]].n, u: R[S.saker[S.i]].regel, sl: SLIK[S.saker[S.i]]?.t || '', av2: avgT(avgjor(S.saker[S.i])), pg: poengR(S.saker[S.i]), i: R[S.saker[S.i]].ik || 'klubbe', db: S.dobbelSak === S.i ? 1 : 0 };
  if (S.scr === 'finale') return { ...g, k: 'tekst', o: 'La finale', t: 'Tout peut encore basculer', stor: 1 };
  if (S.scr === 'kjennelse') return { ...g, k: 'dom', o: S.k.over, t: S.k.tittel, u: S.k.under, pk: (S.r?.pek?.length ? S.r.pek : S.r?.hvem && Object.values(S.k.d).some(x => x > 0) ? [S.r.hvem] : []).filter(n => sideAv(n)).slice(0, 8), d: hemP() ? [] : S.sider.filter(s => S.k.d[s.id]).map(s => [s.n, S.k.d[s.id]]) };
  if (S.scr === 'stilling' && hemP()) return { ...g, k: 'tekst', o: `Après ${liten(delnavn(S.i - 1))}`, t: 'Qui est en tête ?', stor: 1, u: 'Seul le tribunal le sait. Les scores sont cachés jusqu’au verdict.' };
  if (S.scr === 'stilling') return { ...g, k: 'still', o: `Après ${liten(delnavn(S.i - 1))}`, t: ledeTekst().replace(/&[^;]+;/g, "'") };
  if (S.scr === 'slutt' || S.scr === 'straff') return { ...g, k: 'slutt', al: albumL().slice(-4).map(x => [x.br || '', x.n, x.bk || '', x.t.slice(0, 40)]), lg: Object.fromEntries(S.sider.map(s => [s.n, s.folk.slice(0, 6)])) };
  const x = { ...g, k: 'tekst', s: R[r.id].n, sc: LOVBRUDD[r.id]?.[1], ...(erHoyt(r) ? hoTV(r, TVR[r.id](r)) : TVR[r.id](r)) }; if (r.slutt && !(r.steg === 2 && (r.id === 'lyn' || r.id === 'ekspert'))) x.ur = Math.max(0, r.slutt - Date.now()); if (x.inn) { x.inn.id = innId(r); x.har = Object.keys(svarene(r)); if (r.id === 'tilsta') x.har = []; } if (x.k === 'fire' && x.rett !== undefined && r.sv?.v) x.hv = x.alt.map((_, i) => alleSp().filter(n => r.sv.v[n] === i)); return x;
}
const ROP = { klapp: 'Bravo !', bu: 'Hou !', haha: 'Hahaha !', juks: 'Tricherie !' };
const ropLyd = k => { if (k === 'klapp') for (let i = 0; i < 7; i++) stoy(i * .09 + Math.random() * .03, .05, .5, 1800 + Math.random() * 900); else if (k === 'bu') tone(150, 0, .8, .3, 'sawtooth', 95); else if (k === 'haha') [0, .14, .28].forEach((t, i) => tone(420 - i * 40, t, .1, .2, 'triangle', 300)); else tone(700, 0, .3, .2, 'square', 350); };
const tromme = s => { for (let t = 0; t < s; t += .055) stoy(t, .05, .15 + t / s * .5, 220 + Math.random() * 60); };
const sirene = () => { for (let i = 0; i < 4; i++) { tone(520, i * .36, .18, .22, 'sawtooth', 780); tone(780, i * .36 + .18, .18, .22, 'sawtooth', 520); } };
const fanfare = () => [[392, 0], [523, .16], [659, .32], [784, .48], [659, .7], [784, .84]].forEach(([f, t]) => { tone(f, t, .34, .28, 'triangle'); tone(f / 2, t, .3, .18, 'sawtooth'); });
const LOVBRUDD_SC = ['sal', 'vegg', 'pult', 'celle', 'oppstilling', 'avhor', 'bevis'];
const K = {
  bilder: {}, sendt: '', rolle: null, kode: null, navn: null, peers: new Map(), meg: Math.random().toString(36).slice(2, 10), min: {}, snap: null, rom: null, bc: null,
  andre: () => [...K.peers.values()].map(x => x.p),
  async start(rolle, kode) {
    K.stopp(); K.rolle = rolle; K.kode = kode; K.feil = ''; K.min = rolle === 'vert' ? { r: 'vert' } : { r: rolle }; K.sist = Date.now();
    try { K.bc = new BroadcastChannel('fasit-' + kode); K.bc.onmessage = e => { const { fra, p, hei, ut, bilde: bi } = e.data || {}; if (!fra || fra === K.meg) return; if (bi) { K.taBilde(bi); return; } if (ut) { K.peers.delete('b' + fra); K.nytt(); return; } K.peers.set('b' + fra, { p, t: Date.now() }); if (hei) K.ut(); K.nytt(); }; K.ut(true); } catch { /* bare eget vindu */ }
    K.puls = setInterval(() => { K.ut(); for (const [k, x] of K.peers) if (k[0] === 'b' && Date.now() - x.t > 7000) { K.peers.delete(k); K.nytt(); } }, 2500);
    vaken(); if (rolle === 'vert') K.send(); else { U.scr = null; K.forrige = ''; tegneSkjerm(); }
    try {
      const rm = await window.claude?.use?.('room'); if (K.kode !== kode) return; if (!rm) { K.feil = 'Les écrans d’autres appareils ne sont pas disponibles ici. Une autre fenêtre sur le même ordinateur fonctionne.'; tegne(); return; }
      K.rom = await rm.join('fasit-' + kode.toLowerCase()); K.rom.presence(K.min).catch(() => {}); try { K.rom.on?.('bilde', m => K.taBilde(m?.data ?? m)); } catch { /* uten bilder */ }
      K.rom.onPeers(({ peers }) => { for (const k of [...K.peers.keys()]) if (k[0] === 'r') K.peers.delete(k); for (const p of peers) if (!p.sameTab && p.presence?.r) K.peers.set('r' + p.peer, { p: p.presence, t: p.updatedAt }); K.nytt(); });
    } catch { if (K.kode === kode) { K.feil = 'Pas de contact avec d’autres appareils. Vérifiez que tout le monde est connecté et a accès à Fasit.'; tegne(); } }
  },
  stopp() { clearInterval(K.puls); try { K.bc?.postMessage({ fra: K.meg, ut: 1 }); K.bc?.close(); } catch { /* alt lukket */ } K.rom?.leave?.().catch?.(() => {}); K.bc = K.rom = K.rolle = K.kode = K.snap = null; K.ligg = false; document.body.classList.remove('storskjerm', 'liggende'); K.peers.clear(); K.forrige = ''; },
  ut(hei) { try { K.bc?.postMessage({ fra: K.meg, p: K.min, hei }); } catch { /* lukket */ } },
  pub(p) { Object.assign(K.min, p); K.ut(); K.rom?.presence(p).catch(() => {}); },
  send() { if (K.rolle !== 'vert') return; let t = bildet(); if (JSON.stringify(t).length > 3400) t = { ...t, u: '', st: undefined, l: t.l?.slice(-6) }; const { ur: u, ...uten } = t, j = JSON.stringify(uten); if (j === K.sj && !!u === K.su) return; K.sj = j; K.su = !!u; K.pub({ t }); },
  // Små utgaver av bildene går bare til skjermer og mobiler som er koblet til med koden
  mittBilde() { const k = (K.navn || '').trim().toLowerCase(), d = V.bilder?.[k]; if (!d) return; K.bilder[k] = d; const b = { n: k, d }; try { K.bc?.postMessage({ fra: K.meg, bilde: b }); } catch { /* lukket */ } try { K.rom?.emit?.('bilde', b)?.catch?.(() => {}); } catch { /* verten viser seglet */ } K.forrige = ''; tegneSkjerm(); },
  sendBilder() {
    if (K.rolle !== 'vert') return; const send = (n, d) => { if (!d) return; const b = { n: n.trim().toLowerCase(), d }; try { K.bc?.postMessage({ fra: K.meg, bilde: b }); } catch { /* lukket */ } try { K.rom?.emit?.('bilde', b)?.catch?.(() => {}); } catch { /* skjermen viser segl i stedet */ } };
    // Først de små, så de skarpe. Kommer ikke de store fram, står de små igjen.
    const bk = [...(S?.r?.bid && S.scr === 'runde' ? (S.r.vl ? bidUt(S.r) : []) : []), ...(S?.album || []).map(x => x.bk)].filter(k => k && K.bilder[k]); bk.forEach((k, i) => setTimeout(() => K.sendBid(k), 900 + i * 220)); const l = S ? R.hvem.alle() : [...folkAlle(), V.navn.dommer.trim()].filter(Boolean); for (const n of l) send(n, V.smaa?.[n.trim().toLowerCase()]); const eg = (S?.quiz || []).filter(e => e.bi?.r); eg.forEach((e, i) => setTimeout(() => send(e.bi.r, egetBilde(e.bi.r)), 300 + i * 220)); l.forEach((n, i) => setTimeout(() => send(n, V.bilder?.[n.trim().toLowerCase()]), 500 + i * 160));
  },
  // Spillerne sender sitt eget bilde. Verten tar bare imot bilder av folk som er i rommet, og sender dem videre
  fraSpiller(b) { const k = b?.n; if (k.includes(':')) { K.taBid(b); return; } if (!K.andre().some(p => p.r === 'sp' && String(p.navn || '').trim().toLowerCase() === k) || V.bilder?.[k] === b.d) return; (V.bilder ??= {})[k] = b.d; const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 88; c.getContext('2d').drawImage(im, 0, 0, 88, 88); (V.smaa ??= {})[k] = c.toDataURL('image/jpeg', .55); lagre(); K.sendBilder(); if (document.activeElement?.tagName !== 'INPUT') tegne(); }; im.src = b.d; },
  taBilde(b) { if (K.rolle === 'vert' && b && typeof b.n === 'string' && typeof b.d === 'string' && b.d.length <= 60000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(b.d)) { K.fraSpiller(b); return; } if (K.rolle === 'vert' || !b || typeof b.n !== 'string' || typeof b.d !== 'string' || b.d.length > 60000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(b.d) || K.bilder[b.n] === b.d || (K.bilder[b.n]?.length > b.d.length * 3 && K.storT?.[b.n] > Date.now() - 4000)) return; if (b.d.length > 6000) (K.storT ??= {})[b.n] = Date.now(); K.bilder[b.n] = b.d; K.forrige = ''; tegneSkjerm(); },
  // Rop fra salen: spillerne kan klappe, bue og le mellom spørsmålene
  rop() { if (K.rolle !== 'tv') return; for (const p of K.andre()) { const x = p.r === 'sp' && p.rop; if (!x || typeof p.navn !== 'string' || !ROP[x.k] || (K.hort ??= {})[p.navn] === x.id) continue; const gammel = K.hort[p.navn] === undefined && Date.now() - x.id > 4000; K.hort[p.navn] = x.id; if (gammel) continue; const b = document.createElement('div'); b.className = 'rop'; b.style.left = 6 + Math.random() * 76 + '%'; b.innerHTML = segl(p.navn, 54) + '<b></b>'; b.lastChild.textContent = ROP[x.k]; (K.ropb ??= document.body.appendChild(Object.assign(document.createElement('div'), { className: 'ropb' }))).append(b); setTimeout(() => b.remove(), 3200); ropLyd(x.k); } },
  sendBid(k) { const d = K.bilder[k]; if (!d || !K.kode) return; const b = { n: k, d }; try { K.bc?.postMessage({ fra: K.meg, bilde: b }); } catch { /* lukket */ } try { K.rom?.emit?.('bilde', b)?.catch?.(() => {}); } catch { /* TV-en viser profilbildet */ } },
  nyttBid(r, n, lofte) { const k = bidK(r.nk, n); lofte.then(d => { if (!d) return; K.bilder[k] = d; if (r.vl) bidUt(r).forEach(k => K.sendBid(k)); forrige = ''; tegne(); }); },
  leverBid(nk, d) { const k = bidK(nk, K.navn); K.bilder[k] = d; K.sendBid(k); K.svar(1); setTimeout(() => K.sendBid(k), 1500); },
  // Verten tar bare imot bilder til runden som pågår, fra spillere som skal levere
  taBid(b) { const r = S?.r; if (!r?.bid || r.steg !== 1 || !b.n.startsWith(r.nk.toLowerCase() + ':')) return; const n = r.teg.find(x => bidK(r.nk, x) === b.n); if (!n || !mobile([n]).length) return; K.bilder[b.n] = b.d; if (!r.bid[n]) { r.bid[n] = 1; stoy(0, .05, .9, 4000); if (r.teg.every(x => r.bid[x])) bidVis(r); } if (!r.her) tegne(); },
  sendStrek() { if (K.rolle === 'vert') K.send(); },
  svar(v) { const id = K.snap?.inn?.id; if (!id || !K.navn) return; K.valgt = { id, v }; if (typeof v === 'string') K.skrev = v; K.pub({ sv: { id, v, n: K.navn } }); vibrer(30); tone(660, 0, .1, .2); K.forrige = ''; tegneSkjerm(); },
  nytt() {
    if (K.rolle === 'vert' && ['spillere', 'kvelder', 'bygg'].includes(U.scr) && !O) {
      let ny = false; for (const p of K.andre()) { const n = p.r === 'sp' && typeof p.navn === 'string' ? p.navn.trim().replace(/\s+/g, ' ').slice(0, 14) : ''; if (!n || K.fjernet?.has(n.toLowerCase()) || folkN() >= 24 || [...folkAlle(), U.dommer ? V.navn.dommer : ''].some(x => x.toLowerCase() === n.toLowerCase())) continue; V.navn[lagK().sort((x, y) => V.navn[x].length - V.navn[y].length)[0]].push(n); ny = true; }
      const sg2 = K.andre().map(p => p.r + (p.navn || '')).sort().join(); if (ny || sg2 !== K.sg2) { K.sg2 = sg2; if (ny) { klubbe(); K.send(); } if (document.activeElement?.tagName !== 'INPUT') tegne(); }
    }
    if (K.rolle === 'vert' && S && !U.scr) for (const p of K.andre()) if (p.r === 'sp' && p.naade && iArrest(p.navn) && K.sett?.[p.navn] !== p.naade) { (K.sett ??= {})[p.navn] = p.naade; S.naade = p.navn; vibrer([60, 60, 60]); if (O?.t === 'vert' || !O) { S.melding = p.navn + ' demande grâce depuis sa cellule'; tegne(); } }
    if (K.rolle !== 'sp') K.rop();
    if (K.rolle === 'vert') { K.motta(); const sg = K.andre().map(p => p.r + (p.navn || '')).sort().join(); if (O?.t === 'tv' && sg !== K.sg) tegne(); if (sg !== K.sg) setTimeout(() => K.sendBilder(), 300); K.sg = sg; return; }
    if (K.demo) return; const v = K.andre().find(p => p.r === 'vert' && p.t); if (v) { if (JSON.stringify(v.t) !== K.sjekk) { K.sjekk = JSON.stringify(v.t); K.snap = v.t; if (v.t.ur) K.slutt = Date.now() + v.t.ur; else K.slutt = 0; } } tegneSkjerm();
  },
  motta() {
    if (S?.r?.id === 'hint' && S.scr === 'runde' && !U.scr) { const r = S.r, k = 'h' + S.i + '.' + r.t; let ny = false; for (const p of K.andre()) { const h = p.r === 'sp' && p.hv; if (!h || h.k !== k || !spiller().includes(p.navn) || (r.sn ??= {})[p.navn] === k + h.nr || typeof h.t !== 'string') continue; r.sn[p.navn] = k + h.nr; hiSvar(r, p.navn, h.t.slice(0, 40)); ny = true; if (S.r !== r || S.scr !== 'runde') break; } if (ny) { if (document.activeElement?.id !== 'ho') tegne(); K.send(); } return; }
    if (S?.scr === 'velgrunde' && !U.scr) { const f = side(S.vk.hv).folk; for (const p of K.andre()) { const v = p.r === 'sp' && p.sv; if (v && v.id === 'vs' + S.i && f.includes(v.n) && S.vk.l[v.v]) { A.velgRunde(S.vk.l[v.v]); tegne(); return; } } return; }
    const r = S?.r; if (!r || U.scr || S.scr !== 'runde' || !TVR[r.id]) return; const inn = (erHoyt(r) ? hoTV(r, TVR[r.id](r)) : TVR[r.id](r)).inn; if (!inn) return; const id = innId(r), med = new Set(R.hvem.alle().filter(n => !iArrest(n))); if (r.sv?.id !== id) { r.sv = { id, v: {} }; r.svO = []; } let ny = false;
    for (const p of K.andre()) { const s = p.r === 'sp' && p.sv; if (!s || s.id !== id || !med.has(s.n) || typeof s.v === 'object' || r.sv.v[s.n] === s.v) continue; const v = typeof s.v === 'string' ? s.v.slice(0, 60) : s.v; if (r.sv.v[s.n] === v) continue; if (r.sv.v[s.n] === undefined) r.svO.push(s.n); r.sv.v[s.n] = v; ny = true; }
    if (!ny) return; const sv = r.sv.v, sp = spiller();
    if (r.id === 'hvem' && !r.steg || r.id === 'sabotor' && r.steg === 2) { for (const n in sv) if (sp.includes(n) && R.hvem.alle().includes(sv[n])) r.st[n] = sv[n]; if (sp.every(n => r.st[n])) stFerdig(r); }
    if (['pynt', 'fange'].includes(r.id)) { const v = sv[r.id === 'pynt' ? r.maal : r.sp]; if (r.steg === 2 && r.vant === undefined && Number.isInteger(v) && r.vl[v]) { r.vant = v; klubbe(); } else if (r.steg !== 2) return; }
    if (r.id === 'tiltale') { if (!r.steg) for (const n in sv) { if (typeof sv[n] === 'string') tiSkriv(r, n, sv[n]); } else if (Number.isInteger(sv[r.sp])) tiVelg(r, sv[r.sp]); if (r.hn && document.activeElement?.id === 'ho') { K.send(); return; } }
    if (r.id === 'mistenkt' && !r.steg) { for (const n in sv) if (r.kø.includes(n) && R.hvem.alle().includes(sv[n])) r.st[n] = sv[n]; while (r.i < r.kø.length && (r.st[r.kø[r.i]] || iArrest(r.kø[r.i]))) r.i++; if (r.i >= r.kø.length) R.mistenkt.tell(r); }
    if (erHoyt(r)) { const h = hoA(r), kan = hoKan(r); if (!h.n) { const n = r.svO.find(x => kan.includes(x)); if (n) A.hoHvem(n); } else if (typeof sv[h.n] === 'string') { h.t = sv[h.n].slice(0, 40); if (!kanSe()) A.hoSjekk(); } }
    if (['skriv', 'bloff', 'rekke', 'quiz'].includes(r.id) && r.slutt && sp.every(n => sv[n] !== undefined)) A.lesSvar();
    if (r.id === 'lyn' && r.steg === 1 && sp.every(n => sv[n] !== undefined)) { R.lyn.tid(r); }
    if (r.id === 'ekspert' && sv[r.sp] !== undefined) { if (!r.steg && r.forsl[sv[r.sp]]) A.eTema(r.forsl[sv[r.sp]]); else if (r.steg === 1) { r.sv1 = sv[r.sp]; R.ekspert.tid(r); } }
    if (r.id === 'sant') { if (!r.steg) { if (sv[r.les] !== undefined) { r.steg = 1; klubbe(); } } else if (!r.vist) { r.feil = r.inne.filter(n => sv[n] !== undefined && (sv[n] === 0) !== r.q[1]); if (r.inne.every(n => sv[n] !== undefined)) A.santVis(); } }
    if (r.id === 'naermest') for (const n in sv) { r.g[n] = String(sv[n]).replace('.', ','); }
    if (r.id === 'tilsta') r.ant = Object.values(sv).filter(x => x === 0).length;
    if (r.id === 'jury' && r.slutt && sp.every(n => sv[n] !== undefined)) A.juryVis();
    if (document.activeElement?.tagName === 'INPUT' && r.id === 'naermest') { for (const n in sv) { const e = [...app.querySelectorAll('[data-i=gjett]')].find(x => x.dataset.v === n); if (e && e !== document.activeElement) e.value = r.g[n]; } } else tegne();
  },
};
// Filmene. Alt er tegnet med CSS, så de starter med en gang.
function filmHtml(t) {
  const f = t.film, por = (n, kl = '') => portrett(n, { kl }), tx = E(f.t || '');
  if (f.k === 'apning') return `<div class="apn"><p class="apn1 g">L’audience commence</p>${f.l.map(([n, x], i) => `<div class="tilt" style="--i:${i}">${por(n)}<div><span>Suspect numéro ${i + 1}</span><b class="g">${E(n)}</b><p>Chef d’accusation : ${E(x)}</p></div></div>`).join('')}<p class="apn2 g" style="--i:${f.l.length}">Personne n’est innocent.</p></div>`;
  if (f.k === 'avis') return `<div class="avis"><div class="avh"><b class="g">La Gazette du tribunal</b><span>Édition spéciale</span></div><h1 class="g" style="--n:${Math.max(14, f.h.length)}">${E(f.h)}</h1><div class="avb"><div class="avf">${bildeAv(f.n) ? `<img src="${bildeAv(f.n)}" alt="">` : segl(f.n, 170)}<small>${E(f.n)} refuse de commenter l’affaire.</small></div><div class="avt"><p><b>${E(f.u)}</b></p>${f.s.map(x => `<p>${E(x)}</p>`).join('')}</div></div></div>`;
  if (f.k === 'stille') return `<div class="stille"><h1 class="g">${tx}</h1></div>`;
  if (f.k === 'hendelse') return `<div class="hend"><span class="hendb">Nous interrompons cette affaire</span><h1 class="g" style="--n:${Math.max(12, f.t.length)}">${tx}</h1><p class="tvu">${E(f.u)}</p></div>`;
  return `<div class="grip"><div class="gripp">${por(f.n)}${f.k === 'arrest' ? '<div class="gitter">' + '<i></i>'.repeat(7) + '</div>' : ''}${f.k === 'juks' ? '<span class="stempl">Tricherie</span>' : ''}</div><div class="gript"><h1 class="g" style="--n:${Math.max(12, (f.t || '').length)}">${tx}</h1>${f.p ? `<b class="g gpo">${tegn(f.p)}</b>` : `<p class="tvu">${f.k === 'arrest' ? 'Hors jeu jusqu’à la fin de l’affaire. Demandez grâce au juge.' : 'De retour en jeu.'}</p>`}</div></div>`;
}
const filmLyd = f => { if (f.k === 'apning') { tromme(2.4); setTimeout(klubbe, 2500); f.l.forEach((_, i) => setTimeout(() => { stoy(0, .06, .8, 3200); tone(98, 0, .5, .4, 'sawtooth', 65); }, 3300 + i * 2300)); setTimeout(() => { klubbe(); gong(); }, 3600 + f.l.length * 2300); } else if (f.k === 'juks') sirene(); else if (f.k === 'arrest') { sirene(); setTimeout(() => { stoy(0, .2, 1.2, 900); tone(140, 0, .7, .5, 'square', 60); }, 900); } else if (f.k === 'avis') { for (let i = 0; i < 9; i++) stoy(i * .08, .04, .3, 2600); setTimeout(klubbe, 900); } else if (['bonus', 'ut'].includes(f.k)) fanfare(); else if (f.k === 'hendelse') { gong(); setTimeout(gong, 500); } else klubbe(); };
const tvFolk = t => { const n = (t.f || []).length; return `<div class="juryboks" style="--f:${n > 14 ? 7 : n > 8 ? 9.5 : 12.5}">${(t.f || []).map(n => `<div class="medlem ${t.har?.includes(n) ? 'svart' : ''} ${t.ar?.includes(n) ? 'bur' : ''} ${t.ute?.includes(n) ? 'ute' : ''}">${portrett(n)}${t.har?.includes(n) && t.rett === undefined ? '<em>A répondu</em>' : ''}</div>`).join('')}</div>`; };
// Løypa øverst: små prikker er spørsmål, medaljongene er spesialrunder
const lope = t => { if (!t.lp?.length || ['lobby', 'film', 'slutt'].includes(t.k)) return `<span>${E(t.s && t.s !== 'Le quiz' ? t.s : '')}</span>`; const [n, q] = t.ln || [0, 0]; return `<div class="lope" role="img" aria-label="Où vous en êtes">${t.lp.map((x, i) => x ? `<span class="lq">${Array.from({ length: Math.min(+x, 20) }, (_, j) => `<i class="${i < n || i === n && j < q ? 'pa' : i === n && j === q && t.k !== 'dom' ? 'na' : ''}"></i>`).join('')}</span>` : `<b class="${i < n ? 'pa' : i === n ? 'na' : ''}">${ik('stjerne', 20)}</b>`).join('')}</div>`; };
// Prøv TV-visningen uten rom og mobiler: de samme bildene som TV-en får, med liksomspillere
function demoBilder() {
  const m = minKv('mine' + U.rediger), egne = (S?.quiz || (['rediger', 'spm'].includes(U.scr) ? m?.sp : minKv(U.kveld)?.sp) || []).filter(e => !erRunde(e)), F = ['Emma', 'Hugo', 'Sarah', 'Louis'], dm = V.navn.dommer.trim() || V.profil?.navn || 'Le juge', sd = (p) => [['Nord', p[0]], ['Sud', p[1]]], g = p => ({ sd: sd(p), f: F, dm, lg: { 'Nord': F.slice(0, 2), 'Sud': F.slice(2) } });
  const bi = e => e.bi ? { f: e.bi.f || e.bi.d || egetBilde(e.bi.r), m: e.bi.m, s: e.bi.s } : null, bs = egne.filter(e => e.bi)[0] || bildeSpm([], []), sp = [...egne.filter(e => e !== bs && svarmaate(e) === 'valg').slice(0, 1), ...plukkBland([], 1, 1, ['valg'], [])][0], tit = S ? kvNavn(S.kveld) : ['rediger', 'spm'].includes(U.scr) ? m?.navn || 'Votre quiz' : kvNavn(U.kveld), alt = e => stokk([e.a, ...(e.g || [])]), ut = [];
  ut.push([{ ...g([0, 0]), k: 'lobby', t: tit, f: F.slice(0, 2) }, 2500], [{ ...g([0, 0]), k: 'lobby', t: tit }, 5000]);
  const T = stokk(TILTALT); ut.push([{ ...g([0, 0]), k: 'film', film: { id: 'd1', k: 'apning', l: F.map((n, i) => [n, T[i]]), ms: 16000 } }, 15500]);
  ut.push([{ ...g([0, 0]), k: 'sak', lb: 'Question', nr: 5, av: 0, t: tit, u: R.quiz.regel, sl: SLIK.quiz.t, pg: poengR('quiz'), i: 'bok' }, 6500]);
  const spm = (e, p, nr, tid) => { const l = alt(e), b = bi(e), x = { ...g(p), k: l.length > 1 ? 'fire' : 'tekst', lp: [5, 0, 5, 0, 4], ln: [0, nr - 1], o: 'Touchez une réponse sur votre téléphone', t: e.q, fl: e.fl, alt: l, s: 'Le quiz' }; ut.push([{ ...x, bi: b && { ...b, k: 'demo' + nr, run: true, p: 0 }, ur: tid }, tid * .5]); ut.push([{ ...x, har: F.slice(0, 3), bi: b && { ...b, k: 'demo' + nr, run: true, p: 0 }, ur: tid * .5 }, tid * .3]); if (l.length > 1) ut.push([{ ...x, har: F, rett: l.indexOf(e.a), hv: l.map((x, i) => i === l.indexOf(e.a) ? ['Emma', 'Hugo'] : i === (l.indexOf(e.a) + 1) % l.length ? ['Sarah'] : i === (l.indexOf(e.a) + 2) % l.length ? ['Louis'] : []), bi: b && { ...b, k: 'x' + nr, p: 1 } }, 3500]); ut.push([{ ...g([p[0] + 3, p[1]]), lp: [5, 0, 5, 0, 4], ln: [0, nr], k: 'dom', o: 'La bonne réponse est', t: e.a, u: e.om || 'Emma a été la plus rapide', pk: ['Emma', 'Hugo'], d: [['Nord', 3]] }, 5500]); };
  spm(sp, [0, 0], 1, 14000); if (bs) spm(bs, [3, 0], 2, 24000);
  const kv = x => [R[x].n, R[x].ik || 'klubbe', LOVBRUDD[x][0], LOVBRUDD[x][1], GRUPPE[typeAv(x)]]; ut.push([{ ...g([6, 0]), lp: [5, 0, 5, 0, 4], ln: [1, 0], k: 'velg', o: 'Dernier au score, à lui de choisir', t: 'Sud choisit', hf: ['Sarah', 'Louis'], l: ['tegner', 'mistenkt', 'mermindre'].map(kv) }, 8000]);
  const bq = tilf(ROLLER), bn = tilf(F); ut.push([{ ...g([6, 0]), k: 'brett', s: 'Qui de nous ?', o: tilf(bq[2]), t: bq[1].replace('{n}', bn), br: bq[0], n: bn, pek: F.filter(n => n !== bn).slice(0, 2) }, 8500]);
  ut.push([{ ...g([6, 0]), k: 'sak', lb: 'Manche spéciale', nr: 1, av: 3, lo: LOVBRUDD.mistenkt[0], sc: LOVBRUDD.mistenkt[1], ty: 'sosialt', t: R.mistenkt.n, u: R.mistenkt.regel, sl: SLIK.mistenkt.t, pg: poengR('mistenkt'), i: R.mistenkt.ik }, 9500]);
  const q = 'Qui ' + tilf(LINEUP[0]) + '?'; ut.push([{ ...g([6, 0]), k: 'vegg', sc: 'oppstilling', o: 'Qui est le suspect ?', t: q, l: F }, 4500], [{ ...g([6, 0]), k: 'vegg', sc: 'oppstilling', o: 'Le tribunal désigne :', t: q, l: F, v: { Ida: 1, Jonas: 3 } }, 5000]);
  ut.push([{ ...g([7, 3]), k: 'film', film: { id: 'd2', k: 'juks', n: 'Louis', t: 'Pris à tricher !', p: -2, ms: 4500 } }, 4300], [{ ...g([7, 3]), k: 'still', o: 'Après la manche spéciale 1 sur 3', t: 'Nord mène de quatre points' }, 6000], [{ ...g([7, 3]), lp: [5, 0, 5, 0, 4], ln: [3, 0], k: 'duell', o: 'Nord répond. 2 d’affilée', t: 'Qu’est-ce qui est le plus lourd ?', e: 'kilo', l: [['Ours polaire', '450'], ['Hippopotame', '?']] }, 5000], [{ ...g([7, 3]), lp: [5, 0, 5, 0, 4], ln: [3, 0], k: 'duell', o: 'Nord répond. 2 d’affilée', t: 'Qu’est-ce qui est le plus lourd ?', e: 'kilo', l: [['Ours polaire', '450'], ['Hippopotame', '1500']], ok: 1 }, 4000], [{ ...g([31, 24]), k: 'slutt' }, 12000]);
  return ut;
}
const demoLinje = () => `<div class="demol"><span>Exemple, ${K.demo.i + 1} sur ${K.demo.l.length}</span><button ${a('demoG', -1)}>Précédent</button><button ${a('demoG', 1)}>Suivant</button><button ${a('demoP')}>${K.demo.pause ? 'Jeux' : 'Pause'}</button><button ${a('demoX')}>Fermer</button></div>`;
function demoVis() { const d = K.demo; clearTimeout(d.t); if (d.i >= d.l.length) { A.demoX(); tegne(); return; } const [x, ms] = d.l[d.i]; K.snap = x; K.slutt = x.ur ? Date.now() + x.ur : 0; K.forrige = ''; if (d.i === 0) K.sagt = null; tegneSkjerm(); if (!d.pause) d.t = setTimeout(() => { d.i++; demoVis(); }, ms); }
// Rettssalen bak alt som vises på TV. Scenen ligger fast og tones over, så bildet aldri blinker
const SCENE = { lobby: 'sal', film: 'sal', still: 'sal', slutt: 'sal', sak: 'pult', velg: 'sal', duell: 'bevis', brett: 'vegg', hoyt: 'avhor', leser: 'avhor', kunst: 'bevis', modell: 'vegg', dom: 'klubbe' }, FILMSC = { arrest: 'celle', avis: 'pult', juks: 'vegg', forakt: 'vegg', bonus: 'vegg', ut: 'vegg' };
const Scene = {
  el: null, bilder: [], navn: '',
  vis(navn, dom, k) {
    if (!this.el) { this.el = document.createElement('div'); this.el.id = 'scene'; this.el.setAttribute('aria-hidden', 'true'); this.el.innerHTML = LOVBRUDD_SC.map(x => `<div class="sc sc-${x}" style="background-image:url(bilder/${x}.webp)"></div>`).join('') + '<canvas class="sc sc-klubbe" width="1280" height="720"></canvas><div class="scm"></div>'; document.body.prepend(this.el); this.bilder = Array.from({ length: 10 }, (_, i) => Object.assign(new Image(), { src: `bilder/klubbe${i === 9 ? 6 : i}.webp` })); }
    if (navn !== this.navn) { this.navn = navn;  for (const x of this.el.querySelectorAll('.sc')) x.classList.toggle('pa', x.classList.contains('sc-' + navn)); }
    this.el.dataset.n = navn; this.el.dataset.k = k || ''; if (dom) this.slag();
  },
  // Klubba løftes, holdes igjen og faller akkurat når lyden kommer
  slag() {
    const c = this.el.querySelector('canvas'), x = c.getContext('2d'), T = [0, 420, 900, 1060, 1110, 1155, 1195, 1255, 1320, 1400], t0 = performance.now(); cancelAnimationFrame(this.f);
    const mal = (i, al) => { const b = this.bilder[i]; if (b?.complete && b.naturalWidth) { x.globalAlpha = al; x.drawImage(b, 0, 0, 1280, 720); } };
    if (rolig()) { mal(9, 1); return; }
    const steg = n => { const t = n - t0; let i = 0; while (i < 9 && T[i + 1] <= t) i++; mal(i, 1); if (i < 9) mal(i + 1, Math.min(1, (t - T[i]) / (T[i + 1] - T[i]))); if (t > 1195 && !this.rist) { this.rist = 1; this.el.classList.add('rist'); setTimeout(() => { this.el.classList.remove('rist'); this.rist = 0; }, 420); } if (i < 9) this.f = requestAnimationFrame(steg); }; this.f = requestAnimationFrame(steg);
  },
};
function tegneSkjerm() {
  const t = K.snap || {}, j = JSON.stringify([K.rolle, K.rolle === 'sp' ? { ...t, har: 0, sd: 0 } : t, K.navn, K.valgt, K.feil, K.rk]).replace(/"ur":\d+,?/, ''); if (j === K.forrige) { return; } K.forrige = j; document.body.classList.toggle('storskjerm', K.rolle === 'tv');
  const ut = `<button class="ik" aria-label="Déconnecter" ${a('kUt')}>${I.x}</button>`;
  if (K.rolle === 'sp') {
    const inn = t.k === 'velg' && t.inn.l[0][1].includes(K.navn) || t.inn?.bare && !t.inn.bare.includes(K.navn) ? null : t.inn, gjort = inn && K.valgt?.id === inn.id; let m;
    if (!K.snap) m = H('On attend le juge', 'h') + P(K.feil || 'Le code est ' + E(K.kode) + '. Vérifiez qu’il correspond au téléphone du juge.', '');
    else if (!K.navn && t.apen) m = H('Votre nom ?') + `<div><input type="text" id="kt" aria-label="Votre nom" data-i="felt" data-v="kt" data-enter="kNyNavn" maxlength="14" autocomplete="off" enterkeyhint="go" value="${E(U.kt ?? V.profil?.navn ?? '')}" style="height:60px;font-size:20px"></div>` + knapp('Rejoindre', 'kNyNavn') + ((t.f || []).length ? P('Déjà sur la liste ? Touchez votre nom.', '') + `<div class="rute">${t.f.map(n => `<button class="valg" ${a('kNavn', n)}>${segl(n, 34)}${E(n)}</button>`).join('')}</div>` : '');
    else if (!K.navn) m = H('Qui êtes-vous ?') + `<div class="rute">${[...(t.f || []), ...(t.dm ? [t.dm] : [])].map(n => `<button class="valg" ${a('kNavn', n)}>${segl(n, 34)}${E(n)}</button>`).join('')}</div>`;
    else if (t.k === 'sak') m = P(t.av ? `${E(t.lb || 'Affaire')} ${Number(t.nr)} sur ${Number(t.av)}` : 'Le quiz commence') + H(E(t.t), 'stor') + `<div class="slikk"><b>${ik('haand', 22)}Comment répondre</b><p>${E(t.sl)}</p></div>` + (t.pg?.length ? `<div class="pbr">${t.pg.map(([x, v]) => `<span class="${v[0] === '−' ? 'tap' : ''}">${E(x)}<b>${E(v)}</b></span>`).join('')}</div>` : '');
    else if (t.k === 'film' && t.film.n === K.navn) { m = `<div class="venter">${segl(K.navn, 150)}</div>` + H(E(t.film.t || ''), 'stor') + (t.film.p ? `<div class="gpo g">${tegn(t.film.p)}</div>` : ''); if (K.vibF !== t.film.id) { K.vibF = t.film.id; vibrer([120, 60, 120, 60, 240]); } }
    else if (t.ar?.includes(K.navn)) m = `<div class="celle">${segl(K.navn, 150)}<div class="gitter">${'<i></i>'.repeat(7)}</div></div>` + H('Vous êtes en cellule') + P('Vous êtes hors jeu jusqu’à la fin de l’affaire, sauf si le juge vous gracie.', '') + knapp(K.badt ? 'Vous avez demandé grâce' : 'Demander grâce', 'kNaade', undefined, '', !!K.badt);
    else if (t.k === 'velg' && inn && !gjort) m = `<div>${H('À vous de choisir', 'h')}${P('Touchez la manche spéciale que vous allez jouer.', '')}</div>` + t.l.map((x, i) => `<button class="velgk" style="--i:${i};background-image:linear-gradient(90deg,rgba(18,3,7,.93) 34%,rgba(18,3,7,.35)),url(bilder/${LOVBRUDD_SC.includes(x[3]) ? x[3] : 'sal'}.webp)" ${a('kSvar', i)}><span class="stempel">${ik(x[1], 30)}</span><span><b class="g">${E(x[0])}</b><small>${E(x[2])}</small><em>${E(x[4])}</em></span></button>`).join('');
    else if (inn && !gjort && inn.k === 'tegn') { if (U.tg?.nk !== inn.nk) U.tg = { nk: inn.nk, n: inn.n, strek: [], farge: 1, stemp: '' }; m = tegneark(U.tg, inn.n, t.t, '<span class="ur" id="tvur" role="timer"></span>') + knapp('Envoyer la photo', 'kLever'); }
    else if (inn && !gjort && inn.k === 'selfie') { if (U.tg?.nk !== inn.nk) U.tg = { nk: inn.nk }; const d = U.tg.d; m = `<div>${P('Imaginez ceci et prenez un selfie')}${H(E(t.t), d ? 'h liten' : 'h')}</div>` + (d ? `<div class="modell"><img src="${d}" alt="Votre photo"></div>` + knapp('Utiliser cette photo', 'kSelfie') : '') + `<label class="ta k ${d ? 'o' : ''}">${ik('kamera', 22)}<span>${d ? 'En reprendre une' : 'Prendre la photo'}</span><input type="file" accept="image/*" capture="user" class="skjult" data-bid="${E(K.navn)}"></label>` + P('La photo s’affiche ce soir sur la télé et n’est pas enregistrée.', 'dus sm'); }
    else if (t.k === 'hint' && (t.f || []).includes(K.navn)) { const br = t.hf?.[K.navn] || 0, los = t.hl?.[K.navn], ig = HFORS - br; if (br !== K.hbr) { if (br > (K.hbr || 0) && !los) { gong(); vibrer([60, 50, 60]); K.hfeil = 1; } else if (los) { fanfare(); vibrer(80); } K.hbr = br; } m = los ? `<div class="venter">${segl(K.navn, 130)}</div>` + H('Juste !', 'stor') + P((t.hp ? '' : `Vous gagnez ${Number(los)} ${/^[-−]?1$/.test(String(Number(los)).trim()) ? 'point' : 'points'}. `) + 'Ne dites rien !', '') : `<div class="qtopp"><span>${E(t.o)}</span><span>Encore ${ig} ${/^[-−]?1$/.test(String(ig).trim()) ? 'essai' : 'essais'}</span></div>` + hintL(t.l, t.l.length) + (ig > 0 ? (K.hfeil && br ? '<div class="hofeil"><span><b>Pas juste.</b> Réessayer</span></div>' : '') + `<input type="text" id="kt" aria-label="Votre réponse" placeholder="Qui ou que suis-je ?" data-i="felt" data-v="kt" data-enter="kHint" maxlength="40" autocomplete="off" autocapitalize="off" enterkeyhint="send" value="${E(U.kt || '')}" style="height:60px;font-size:20px">` + knapp('Envoyer la réponse', 'kHint') : P('Vous n’avez plus d’essais. Regardez la télé.', 'b')); }
    else if (inn && !gjort && inn.k === 'les') m = `<div class="hohvem">${segl(K.navn, 70)}<div><small>C’est tombé sur vous</small><b class="g">Lisez à voix haute !</b></div></div><div class="hosp">${H(E(inn.q), 'h storq')}${P('Personne ne connaît la réponse, vous non plus.', '')}</div>` + knapp('C’est lu', 'kSvar', 1);
    else if (inn && !gjort && inn.k === 'kunst') m = `<div>${H('Choisissez votre préférée')}${P(E(t.t), '')}</div><div class="kunst n${Math.min(t.l.length, 5)}">${t.l.map((n, i) => `<button aria-label="Image ${i + 1}" ${a('kSvar', i)}><i>${fotoV(n, bidNr(t.nk, i))}</i><span class="g">${t.nv ? E(n) : i + 1}</span></button>`).join('')}</div>`;
    else if (inn && !gjort) m = `<div>${P(E(t.o))}${H(E(t.t), 'h liten')}</div>` + (inn.k === 'alt' ? `<div class="brikker hoy">${inn.alt.map((x, i) => `<button class="brikke b${i}" ${a('kSvar', i)}><span class="nr">${ik(BRIKKE[i], 40)}</span><span class="tx">${E(x)}</span></button>`).join('')}</div>` : inn.k === 'jn' && ['Vrai', 'Faux'].includes(inn.alt[0]) ? tommel('kSvar', undefined, ['', ''], inn.alt) : inn.k === 'jn' ? `<div class="brikker hoy en">${inn.alt.map((x, i) => `<button class="brikke b${inn.alt[0] === 'Vrai' ? 1 - i : i + 1}" ${a('kSvar', i)}><span class="tx g">${E(x)}</span></button>`).join('')}</div>` + (inn.hem ? P('Personne ne voit ce que vous répondez, seulement le nombre de coupables.', 'dus sm') : '') : inn.k === 'slag' ? (inn.ute?.includes(K.navn) ? P('Vous êtes hors jeu pour cette question.', 'b') : slagverk('Frappez !', 'Frapper avec le marteau', 'kSvar').replace('data-a="kSvar"', 'data-a="kSvar" data-v="1"')) : inn.k === 'tekst' ? `<div><label for="kt">${E(inn.p)}</label><input type="text" id="kt" data-i="felt" data-v="kt" data-enter="kTekst" maxlength="${Number(inn.maks) || 60}" autocomplete="off" enterkeyhint="send" value="${E(U.kt || '')}" style="margin-top:8px;height:60px;font-size:20px"></div>` + knapp('Envoyer', 'kTekst') : inn.k === 'liste' ? `<div style="display:grid;gap:10px${inn.l.length > 6 ? ';grid-template-columns:repeat(2,minmax(0,1fr))' : ''}">${inn.l.map((x, i) => x[1].includes(K.navn) ? '' : `<button class="valg" style="min-height:62px" ${a('kSvar', i)}>${E(x[0])}${inn.eg && K.skrev && (enkel(x[0]) || x[0]) === (enkel(K.skrev) || K.skrev.trim()) ? ' <small>(de vous)</small>' : ''}</button>`).join('')}</div>` : inn.k === 'rekke' ? `<div style="display:grid;gap:10px">${inn.alt.map((x, i) => { const p = K.rk?.id === inn.id ? K.rk.l.indexOf(String(i)) : -1; return `<button class="valg" style="min-height:70px" aria-pressed="${p >= 0}" ${a('kRek', i)}><span class="g" style="width:28px;font-size:28px">${p >= 0 ? p + 1 : ''}</span>${E(x)}</button>`; }).join('')}</div>` : inn.k === 'folk' ? vegg(inn.l, n => portrett(n, { act: 'kSvar', v: n })) : `<div><label for="kt">Votre estimation</label><input type="text" inputmode="decimal" id="kt" data-i="felt" data-v="kt" data-enter="kTall" autocomplete="off" class="kodefelt" value="${E(U.kt || '')}" style="margin-top:8px"></div>` + knapp('Envoyer la réponse', 'kTall'));
    else if (t.k === 'lobby') { const har = bildeAv(K.navn); m = `<div class="venterk"><div class="venter ${har ? 'medb' : ''}">${har ? `<img src="${har}" alt="Votre photo">` : segl(K.navn, 150)}</div>` + H(`${E(K.navn)}, vous êtes dans la partie !`) + P(har ? `${t.dm ? E(t.dm) : 'Le juge'} ouvre bientôt l’audience.` : 'Ajoutez une photo pour que tout le monde vous voie sur la télé.', '') + `</div><div class="bvalg"><label class="ta k ${har ? 'o' : ''}">${ik('kamera', 22)}<span>${har ? 'Recommencer' : 'Prendre une photo'}</span><input type="file" accept="image/*" capture="user" class="skjult" data-bilde="${E(K.navn)}"></label><label class="ta k o">${ik('palett', 22)}<span>Choisir dans la photothèque</span><input type="file" accept="image/*" class="skjult" data-bilde="${E(K.navn)}"></label></div>` + (t.f?.length ? `<div class="b" style="margin-top:8px">${t.f.length} dans la salle</div><div class="benk">${t.f.map(x => `<div class="sitter">${segl(x, 46)}<span>${E(x)}</span></div>`).join('')}</div>` : ''); } else m = `<div class="venter">${segl(K.navn, 150)}</div>` + H(t.apen ? 'Vous êtes dans la partie !' : gjort ? 'Réponse envoyée' : t.rett !== undefined && !t.bok && typeof K.valgt?.v === 'number' ? (K.valgt.v === t.rett ? 'Juste !' : 'Pas cette fois') : 'Regardez l’écran', 'h') + P(t.apen ? 'Attendez le début de la partie.' : t.k === 'dom' ? 'Le verdict est sur la télé.' : t.k === 'film' ? '' : E(t.t || ''), '') + `<div class="ropk">${Object.entries({ klapp: 'Applaudir', bu: 'Huer', haha: 'Rire', juks: 'Crier « Tricherie ! »' }).map(([k, x]) => `<button ${a('kRop', k)}>${x}</button>`).join('')}</div>`; if (!t.ar?.includes(K.navn)) K.badt = 0;
    const nyS = [t.k, inn?.id, !!gjort, K.navn, t.k === 'lobby' ? '' : t.o].join(), inne = nyS !== K.spS; K.spS = nyS; app.innerHTML = `<main class="${t.k === 'lobby' || !K.navn ? 'gardin salen' : 'floyel'} s-mobil m-${E(inn && !gjort ? inn.k : t.k || 'vent')} ${inne ? 'inn' : ''}"><div class="topp"><span>${E(K.navn || 'Fasit')}</span>${ut}</div><div class="midt">${m}</div></main>`; const kt = document.getElementById('kt'); if (kt) kt.focus(); if (inn?.k === 'tegn' && !gjort) etterTegning(); pass(); return;
  }
  const skilt = (o, i) => `<div class="skilt">${o ? `<p class="tvo">${o}</p>` : ''}${i}</div>`;
  const ti = `<h1 class="g" style="--n:${t.stor ? Math.max(8, (t.t || '').length) : Math.max(26, t.k === 'tekst' ? Math.min((t.t || '').length, 46) : (t.t || '').length)}">${E(t.t || '')}</h1>`, u = t.u ? `<p class="tvu">${E(t.u)}</p>` : ''; let m;
  if (!K.snap) m = skilt(`Le code est ${E(K.kode)}`, `<h1 class="g" style="--n:18">On attend le juge</h1><p class="tvu">${E(K.feil || 'Lancez une soirée sur le téléphone, puis touchez « Afficher sur la télé ».')}</p>`);
  else if (t.k === 'lobby') { const f = t.f || []; K.sagt ??= new Set(); const nye = f.filter(n => !K.sagt.has(n)); nye.forEach(n => K.sagt.add(n)); if (nye.length) setTimeout(klubbe, 120); m = `<div class="skilt lskilt"><div><p class="tvo">Aujourd’hui au tribunal</p><h1 class="g" style="--n:${Math.max(12, (t.t || '').length)}">${E(t.t)}</h1></div><div class="lkode"><span>Ouvrez Fasit et touchez <b>Rejoindre une salle</b></span><b class="g">${E(K.kode)}</b></div></div><div class="lbenk ${f.length > 14 ? 'fullt' : f.length > 7 ? 'mange' : ''}"><div class="ldom">${bildeAv(t.dm || '__') || t.dm ? portrett(t.dm) : `<div class="portrett"><span class="pb">${ik('klubbe', 80)}</span><span class="pn">Libre</span></div>`}<small>Juge</small></div>${f.length ? f.map(n => `<div class="${nye.includes(n) ? 'ny' : ''}">${portrett(n)}</div>`).join('') : '<p>Le banc est vide. Qui ose s’asseoir en premier ?</p>'}</div>`; }
  else if (t.k === 'fire') m = `${skilt(E(t.o), `<div class="tvfl">${t.fl ? flagg(t.fl) : ''}${t.t ? ti : ''}</div>`)}${t.bi ? Bildemotor.html(t.bi, 'tvb') : ''}<div class="brikker tv ${t.bi ? 'medb' : ''}">${t.alt.map((x, i) => `<div class="brikke b${t.alt[0] === 'Vrai' ? 1 - i : i} ${t.rett === undefined ? '' : t.rett === i ? 'rett' : 'galt'}">${t.ren ? '' : t.alt[0] === 'Vrai' ? `<span class="nr tomn ${i ? 'ned' : ''}">${TOM}</span>` : `<span class="nr">${t.bok ? `<b>${'ABCD'[i]}</b>` : ik(BRIKKE[i], 48) + `<b>${i + 1}</b>`}</span>`}<span class="tx">${E(x)}</span>${t.hv?.[i]?.length ? `<span class="hvf">${t.hv[i].slice(0, 8).map((n, q) => `<i style="--i:${q}">${segl(n, 60)}</i>`).join('')}${t.hv[i].length > 8 ? `<b>+${t.hv[i].length - 8}</b>` : ''}</span>` : ''}</div>`).join('')}</div>`;
  else if (t.k === 'velg') m = `<div class="vlg"><div class="vlgf">${(t.hf || []).map(n => segl(n, 110)).join('')}</div><div><p class="tvo">${E(t.o)}</p>${ti}</div></div><div class="vlgk">${t.l.map((x, i) => `<div style="--i:${i};background-image:linear-gradient(180deg,rgba(18,3,7,.1),rgba(18,3,7,.55) 46%,rgba(18,3,7,.96) 78%),url(bilder/${LOVBRUDD_SC.includes(x[3]) ? x[3] : 'sal'}.webp)">${i3(x[1] === 'boble' ? 'tale' : x[1], 200)}<small>${E(x[4])}</small><b class="g">${E(x[0])}</b><span>${E(x[2])}</span></div>`).join('')}</div>`;
  else if (t.k === 'duell') m = `${skilt(E(t.o), ti)}<div class="duell ${t.ok === undefined ? '' : t.ok ? 'ja' : 'nei'}">${t.l.map((x, i) => `<div class="du${i}"><b class="g" style="--n:${Math.max(8, x[0].length)}">${E(x[0])}</b><span class="g">${E(x[1])}</span><small>${x[1] === '?' ? '&nbsp;' : E(t.e)}</small></div>`).join('')}<i class="g">contre</i></div>`;
  else if (t.k === 'hint') m = `${skilt(E(t.o), ti)}${hintL(t.l, t.l.length)}<div class="tvpk">${Object.entries(t.hl || {}).map(([n, p], i) => `<span style="--i:0">${segl(n, 80)}<small>${E(n)}${t.hp ? '' : ' +' + Number(p)}</small></span>`).join('')}</div>`;
  else if (t.k === 'liste') m = `${skilt(E(t.o), t.t ? ti : '')}<ol class="tvliste">${t.l.map(x => `<li>${E(x)}</li>`).join('')}</ol>`;
  else if (t.k === 'film') m = filmHtml(t);
  else if (t.k === 'sak') m = (t.lo ? `<div class="lovt"><p>${E(t.lb || 'Affaire')} ${Number(t.nr)} sur ${Number(t.av)}</p><h1 class="g" style="--n:${Math.max(14, t.lo.length)}">${E(t.lo)}</h1>${t.fj ? `<div class="lofj">${t.fj.map((n, i) => `<span style="--i:${i}">${segl(n, 120)}</span>`).join('')}</div>` : ''}</div>` : '') + `<div class="smappe ty-${E(t.ty || '')} ${t.lo ? 'vent' : ''}"><div class="sfane">${E(t.lb || 'Affaire')} ${t.av ? `${Number(t.nr)} sur ${Number(t.av)}` : ''}</div><div class="sark"><div class="shode">${i3(t.i === 'boble' ? 'tale' : t.i, 150)}<h1 class="g" style="--n:${Math.max(12, (t.t || '').length)}">${E(t.t)}</h1></div>${t.lo ? `<p class="slo"><b>L’affaire porte sur :</b> ${E(t.lo)}</p>` : ''}<p class="su">${E(t.u)}</p><div class="sfelt"><div><b>Comment répondre</b><p>${E(t.sl || '')}</p>${t.av2 ? `<b class="av2">Qui décide</b><p>${E(t.av2)}</p>` : ''}</div>${t.pg?.length ? `<div><b>Points</b><table>${t.pg.map(([x, v]) => `<tr><td>${E(x)}</td><td>${E(v)}</td></tr>`).join('')}</table></div>` : ''}</div>${t.db ? '<span class="stempl dbs">Double</span>' : ''}</div></div>`;
  else if (t.k === 'svar') m = `${skilt(E(t.t), `<h1 class="g" style="--n:${Math.max(20, (t.o || '').length)}">${E(t.o)}</h1>`)}<div class="tvsvar">${t.l.map(x => `<div class="${x[2] ? 'ja' : ''}"><b>${E(x[1])}</b><span>${E(x[0])}</span></div>`).join('')}</div>`;
  else if (t.k === 'vegg') { const mx = t.v ? Math.max(...Object.values(t.v)) : 0; m = `${skilt(E(t.o), ti)}<div class="vegg tvv">${t.l.map(n => portrett(n, { kl: t.v ? (t.v[n] === mx && mx > 1 ? 'skyldig' : t.v[n] ? '' : 'fri') : '', bunn: t.v ? `<b class="g">${Number(t.v[n]) || 0}</b>` + (t.v[n] === mx && mx > 1 ? '<span class="stempl">Coupable</span>' : '') : t.har?.includes(n) ? '<small>A voté</small>' : '' })).join('')}</div>`; }
  else if (t.k === 'brett') m = `<div class="tvbr">${brettV(t.br, t.n, 'inn')}<div><p class="tvo">${E(t.o)}</p>${ti}${t.pek?.length ? `<p class="tvu">Démasqué par</p><div class="tvpk">${t.pek.map((n, i) => `<span style="--i:${i}">${segl(n, 80)}<small>${E(n)}</small></span>`).join('')}</div>` : ''}</div></div>`;
  else if (t.k === 'hoyt') m = `<div class="tvbr hoy2">${t.bi ? Bildemotor.html(t.bi, 'tvb') : `<div class="polar">${fotoV(t.n)}<span class="g">${E(t.n)}</span></div>`}${skilt(t.bi ? E(t.n) + ' répond' : E(t.o), `<div class="${t.sa ? 'sagt' : ''}">${ti}</div>`)}</div>`;
  else if (t.k === 'leser') m = `<div class="tvbr"><div class="polar">${fotoV(t.n)}<span class="g">${E(t.n)}</span></div>${skilt(E(t.o), ti + u)}</div>`;
  else if (t.k === 'modell') m = `<div class="tvbr"><div class="polar">${fotoV(t.n)}<span class="g">${E(t.n)}</span></div><div><p class="tvo">${E(t.o)}</p>${ti}${u}</div></div>`;
  else if (t.k === 'kunst') m = `${skilt(E(t.o), ti)}<div class="tvku n${Math.min(t.l.length, 9)} ${t.v === undefined ? '' : 'valgt'}">${t.l.map((n, i) => `<div class="polar ${t.v === i ? 'best' : ''}" style="--i:${i};--r:${[-2.4, 1.6, -1.2, 2.2, -1.8][i % 5]}deg">${fotoV(n, bidNr(t.nk, i))}<span class="g">${t.nv ? E(n) : i + 1}</span></div>`).join('')}</div>`;
  else if (t.k === 'tegn') m = `<p class="tvo">${E(t.o)}</p><div class="tvtegn"><div class="ramme"><canvas id="tvl" class="lerret"></canvas></div>${ti}</div>`;
  else if (t.k === 'dom') m = `<div class="tvdom"><div class="skilt"><p class="tvo">${E(t.o)}</p><h1 class="g" style="--n:${Math.max(9, (t.t || '').length)}">${E(t.t || '')}</h1>${u}${t.pk?.length ? `<div class="tvpk">${t.pk.map((n, i) => `<span style="--i:${i}">${segl(n, 90)}<small>${E(n)}</small></span>`).join('')}</div>` : ''}${t.hp ? '' : `<div class="tvd">${t.d.map(d => `<div><span>${E(d[0])}</span><b class="g">${tegn(d[1])}</b></div>`).join('') || '<div><span>Aucun point</span></div>'}</div>`}</div></div>`;
  else if (t.k === 'slutt') {
    const l = [...t.sd].sort((x, y) => y[1] - x[1]), v = l[0], uav = v[1] === l[1]?.[1], tp = l.at(-1), folkI = (t.lg || {}); m = `<div class="fin"><p class="fin0 g">Le tribunal a rendu son verdict</p><div class="fin1"><div class="straaler"></div>${skilt(uav ? 'Égalité en tête' : 'Victoire de la soirée', `<h1 class="g" style="--n:${Math.max(12, (uav ? 'Personne n’a raison.' : v[0] + ' a raison.').length)}">${uav ? 'Personne n’a raison.' : E(v[0]) + ' a raison.'}</h1>`)}<div class="finf">${(folkI[v[0]] || [v[0]]).slice(0, 6).map(n => `<span class="kron">${ik('krone', 60)}${portrett(n)}</span>`).join('')}</div><div class="finp">${l.map((x, i) => `<span>${i + 1}. ${E(x[0])} <b class="g">${Number(x[1])}</b></span>`).join('')}</div></div>${l.length > 1 && !uav ? `<div class="finb"><div class="gripp">${portrett((folkI[tp[0]] || [tp[0]])[0])}<div class="gitter">${'<i></i>'.repeat(7)}</div></div><small>${E(tp[0])} derrière les barreaux</small></div>` : ''}${t.al?.length ? `<div class="tvalb"><small>L’album de la soirée</small>${t.al.map((x, i) => `<div class="polar" style="--i:${i};--r:${[-3, 2, -1.5, 3, -2][i]}deg">${x[0] ? brettV(x[0], x[1]) : fotoV(x[1], x[2])}<span>${E(x[3])}</span></div>`).join('')}</div>` : ''}<div class="konf" aria-hidden="true">${Array.from({ length: 44 }, (_, i) => `<i style="left:${(i * 37) % 100}%;--c:${['#F0D59C', '#9C2440', '#1F6455', '#2A4690', '#F7F4F4'][i % 5]};--d:${2.3 + (i % 9) * .22}s;--r:${(i * 53) % 360}deg"></i>`).join('')}</div></div>`; }
  else if (t.k === 'still' || t.k === 'slutt') { const l = [...t.sd].sort((x, y) => y[1] - x[1]), topp3 = l.slice(0, 3), mx = Math.max(1, l[0][1]); m = `<p class="tvo">${E(t.o || 'Le verdict est prêt')}</p><h1 class="g" style="--n:${t.k === 'slutt' ? 18 : 24}">${t.k === 'slutt' ? (l[0][1] === l[1]?.[1] ? 'Personne n’a raison.' : E(l[0][0]) + ' a raison.') : E(t.t)}</h1>${l.length === 2 && t.k === 'still' ? vekt3(...t.sd) : `<div class="pall">${(topp3.length === 3 ? [topp3[1], topp3[0], topp3[2]] : topp3).map(x => { const p = 1 + l.filter(y => y[1] > x[1]).length; return `<div class="trinn" style="--h:${28 + x[1] / mx * 62}%">${segl(x[0], 84)}<span>${E(x[0])}</span><i><b class="g">${x[1]}</b><em>Place ${p}</em></i></div>`; }).join('')}</div>`}${l.length > 3 ? `<p class="tvu">${l.slice(3).map(x => `${E(x[0])} ${x[1]}`).join(', ')}</p>` : ''}`; }
  else if (t.bi) m = `<div class="tvbs">${Bildemotor.html(t.bi, 'tvb')}<div><p class="tvo">${E(t.o || '')}</p>${ti}${u}</div></div>`;
  else m = skilt(E(t.o || ''), `${t.fl ? `<div class="tvfl">${flagg(t.fl)}${ti}</div>` : ti}${u}`);
  const fk = t.k === 'film' ? 'filmm f-' + t.film.k : 'v-' + (t.k || 'tekst') + (t.bi ? ' bil' : ''), sammeF = t.k === 'film' && K.filmId === t.film.id; if (sammeF) return; K.filmId = t.k === 'film' ? t.film.id : null;
  document.body.classList.toggle('liggende', !!K.ligg && innerHeight > innerWidth);
  const nk = [t.k, t.k === 'lobby' ? '' : t.o, t.t, t.nr, t.bi?.s, K.filmId, t.rett === undefined, t.ok, t.v === undefined || t.k === 'kunst' && t.v].join('|'), sammeB = nk === K.tvN; K.tvN = nk; Scene.vis(t.k === 'film' ? FILMSC[t.film.k] || 'sal' : !K.snap ? 'sal' : t.k === 'sak' && t.lo && !sammeB ? t.sc || 'sal' : SCENE[t.k] || (LOVBRUDD_SC.includes(t.sc) ? t.sc : 'vegg'), t.k === 'dom' && !sammeB, t.k);
  app.innerHTML = `<main class="tvs ${fk} ${sammeB ? 'rolig' : 'nytt'}"><div class="tvtopp">${LOGO}${lope(t)}<span class="nv"><span class="sm">Code ${E(K.kode)}</span><button class="ik" aria-label="Plein écran" ${a('fullskjerm')}>${ik('skjerm', 24)}</button>${ut}</span></div><div class="tvm">${m}</div>${K.slutt ? '<div class="tvur"><span id="tvur" class="g"></span></div>' : ''}${['still', 'slutt', 'vegg', 'svar', 'film', 'sak', 'lobby', 'velg', 'brett', 'kunst', 'hoyt', 'leser', 'hint'].includes(t.k) || t.k === 'dom' && t.pk?.length ? '' : tvFolk(t)}</main>${K.demo ? demoLinje() : `<div class="snu"><span>Posez le téléphone à l’horizontale et désactivez le verrouillage de l’orientation, et l’image remplit toute la télé.</span><button ${a('ligg')}>${K.ligg ? 'Remettre l’image à la verticale' : 'Mettre l’image à l’horizontale'}</button></div>`}`;
  if (t.k === 'sak' && t.lo && !sammeB) { clearTimeout(K.sakT); K.sakT = setTimeout(() => { if (K.snap?.k === 'sak') Scene.vis('pult', false, 'sak'); }, 2500); }
  const c = document.getElementById('tvl'); if (c && t.st) malStrek(c, pakkUt(t.st));
  if (t.k === 'film') filmLyd(t.film); if (t.k === 'hoyt' && !sammeB && !t.sa) klubbe(); if (t.k === 'brett' && !sammeB) { tromme(1.1); setTimeout(fanfare, 1250); } if (t.k === 'kunst' && !sammeB) { if (t.v === undefined) t.l.forEach((_, i) => setTimeout(() => stoy(0, .05, .8, 4000), 350 + i * 420)); else { klubbe(); fanfare(); } } if (t.k === 'velg' && !sammeB) { stoy(0, .12, .8, 700); [0, 1, 2].forEach(i => setTimeout(() => stoy(0, .07, .7, 1100), 500 + i * 260)); } if (t.k === 'fire' && t.rett !== undefined && !sammeB) { klubbe(); (t.hv || []).flat().slice(0, 8).forEach((_, i) => setTimeout(() => stoy(0, .04, .35, 1700), 180 + i * 90)); } if (t.k === 'duell' && t.ok !== undefined && !sammeB) { klubbe(); if (t.ok) fanfare(); else tone(150, .2, .7, .3, 'sawtooth', 90); } if (t.k === 'dom' && K.sistDom !== j) { K.sistDom = j; tromme(1.15); setTimeout(klubbe, 1200); } if (t.k === 'sak' && !sammeB) { if (t.lo) { sirene(); setTimeout(() => { stoy(0, .12, .8, 700); klubbe(); }, 2900); } else { stoy(0, .12, .8, 700); setTimeout(klubbe, 700); } } if (t.k === 'slutt') { tromme(2.2); setTimeout(() => { klubbe(); fanfare(); }, 2300); }
}
setInterval(() => { const e = document.getElementById('tvur'); if (e && K.slutt) { const s = Math.max(0, Math.ceil((K.slutt - Date.now()) / 1000)); if (e.textContent !== String(s)) { e.textContent = s; if (s < 6 && s) tikk(); } if (!s && K.rolle === 'sp' && K.snap?.inn?.k === 'tegn' && U.tg?.nk === K.snap.inn.nk && !U.tg.levert) { A.kLever(); K.forrige = ''; tegneSkjerm(); } } }, 200);
addEventListener('pagehide', () => { if (K.rolle) K.ut(); });

// ---------- plass ----------
// Teksten på den runde knappen krympes til hver linje ligger inni sirkelen. Lange ord på andre språk får ellers ikke plass
function passKnapp(s) {
  s.style.fontSize = ''; const px = parseFloat(getComputedStyle(s).fontSize), o = document.createRange(); o.selectNodeContents(s);
  const inni = () => { const b = s.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, rad = b.width / 2 * .93; return [...o.getClientRects()].every(l => { const h = l.height * .32, m = l.top + l.height / 2; return [l.left, l.right].every(k => [m - h, m + h].every(j => Math.hypot(k - x, j - y) <= rad)); }); };
  for (let k = 1; k > .5 && !inni(); k -= .04) s.style.fontSize = px * k + 'px';
}
// Et ord som er bredere enn svarknappen, får først smalere marg, så mindre skrift. Holder ikke det, kan det deles
function passOrd(e) {
  const b = e.parentElement; b.classList.remove('smal', 'del'); e.style.fontSize = ''; const bred = () => e.scrollWidth > e.clientWidth; if (!bred()) return;
  b.classList.add('smal'); const px = parseFloat(getComputedStyle(e).fontSize); for (let k = px; bred() && k > 12.5; k -= .5) e.style.fontSize = k - .5 + 'px';
  if (bred()) { e.style.fontSize = '13px'; b.classList.add('del'); }
}
// Alle svarene skal synes uten å bla. Får de ikke plass, krympes spørsmålet, luften og svarknappene litt etter litt. Holder ikke det, blir alt på skjermen lavere
function pass() {
  if (K.rolle === 'tv') return;
  app.querySelectorAll('.slagverk .skive>span').forEach(passKnapp);
  const s = app.querySelector('main'), m = s?.querySelector(':scope>.midt'); if (!m) return;
  if (s.classList.contains('s-hjem')) { // overskriften skal ikke skyve menyen ut av skjermen eller havne bak klubba
    const h = m.querySelector('h1'), g = m.querySelector('.slagverk'), o = document.createRange(); o.selectNodeContents(h); h.style.fontSize = ''; const px = parseFloat(getComputedStyle(h).fontSize);
    const bak = () => { const r = g.getBoundingClientRect(); return [...o.getClientRects()].some(l => l.bottom - l.height * .15 > r.top - r.width * .26 && l.right > r.left + r.width * .94); };
    for (let k = 1; k > .55 && (s.scrollHeight > s.clientHeight + 1 || m.scrollHeight > m.clientHeight + 1 || bak()); k -= .05) h.style.fontSize = px * k + 'px';
    return;
  }
  s.classList.remove('lav'); m.classList.remove('tett'); if (!m.querySelector('.brikker,.tommel,.stt')) return;
  const h = m.querySelector('h1'), b = m.querySelector('.brikke'), t = m.querySelector('.tommel'), nok = () => { m.querySelectorAll('.brikke .tx').forEach(passOrd); return m.scrollHeight <= m.clientHeight + 1; }, sett = k => m.style.setProperty('--t', k);
  if (nok()) return;
  if (h) m.style.setProperty('--f', getComputedStyle(h).fontSize); if (b) m.style.setProperty('--b0', getComputedStyle(b).minHeight); if (t) m.style.setProperty('--t0', t.offsetWidth + 'px');
  m.classList.add('tett'); sett(0);
  if (!nok()) { if (m.querySelector('.rett,.fikk')) { sett(.5); nok(); return; } s.classList.add('lav'); if (!nok()) return; }
  let lav = 0, hoy = 1; for (let i = 0; i < 5; i++) { const k = (lav + hoy) / 2; sett(k); if (nok()) lav = k; else hoy = k; }
  sett(lav); nok();
}
document.fonts?.addEventListener?.('loadingdone', () => pass());

// ---------- tegning ----------
let forrige = '', forrigeO = '';
function tegne() {
  if (K.rolle === 'tv' || K.rolle === 'sp') { tegneSkjerm(); return; }
  if (!U.scr && !S) U.scr = 'hjem';
  if (U.scr !== 'nyProfil' && V.bilder?.__ny) { delete V.bilder.__ny; delete V.smaa?.__ny; } // valgt, men aldri lagret
  if (U.scr === 'saker' && !S) U.scr = 'kvelder'; if ((U.scr === 'hent' && !U.mx) || (U.scr === 'spm' && !U.sp)) U.scr = 'rediger'; if (!SKJERM[U.scr] && U.scr) U.scr = 'hjem';
  const navn = U.scr || S.scr, x = SKJERM[navn](), n = [navn, S?.i, S?.r?.id, S?.r?.t, S?.r?.steg, S?.r?.i, S?.r?.nr].join(), ny = n !== forrige; forrige = n;
  const rull = !ny && app.querySelector('.midt')?.scrollTop, fok = document.activeElement?.dataset, arkrull = app.querySelector('.slor .ark')?.scrollTop;
  const forb = x.varsel && S.forbud && S.forbud.til > Date.now() ? `<button class="varsel" ${a('ark', 'forbud')}><span>« ${E(S.forbud.o)} » est interdit</span><span id="forb"></span></button>` : '';
  const iSpill = S && !U.scr && ['runde', 'intro', 'kjennelse'].includes(S.scr), tr = iSpill && S.scr !== 'intro' && S.r && !S.r.innskutt ? S.r : null;
  const stand = !iSpill ? '' : `<div class="stand">${tr && tr.turer > 1 ? `<div class="prikk" role="img" aria-label="Question ${tr.t + 1} sur ${tr.turer}">${Array.from({ length: Math.min(tr.turer, 24) }, (_, i) => `<i class="${i < tr.t ? 'pa' : i === tr.t ? 'na' : ''}"></i>`).join('')}</div>` : ''}<div class="stp">${!hemP() && S.sider.length <= (K.kode ? 2 : 4) ? S.sider.map(s => `<span>${nv(s)}<b class="g">${s.p}</b></span>`).join('') : `<span>${ledeTekst()}</span>`}${K.kode ? spKnapper() : ''}</div></div>`;
  if (S?.kvitt && !U.scr) { if (!S.kvitt.v) S.kvitt.v = n; else if (S.kvitt.v !== n) S.kvitt = null; }
  const kv = S?.kvitt && !U.scr ? `<div class="kvitt" role="status"><span><small>La réponse était</small>${E(S.kvitt.t)}</span><b>${E(S.kvitt.p)}</b></div>` : '';
  const mld = S?.melding && !U.scr ? `<div class="varsel" role="status">${E(S.melding)}</div>` : ''; if (S) S.melding = null;
  const oN = O ? O.t + (O.i ?? '') : '', oNy = oN && oN !== forrigeO; forrigeO = oN;
  app.innerHTML = `<main class="${x.bg} s-${navn} ${ny ? 'inn' : ''}" ${O ? 'inert' : ''}>${x.topp || ''}${stand}${kv}${mld}${forb}${x.fri ? `<div class="midt" style="padding:14px 0 0;gap:0">${x.midt}</div>` : `<div class="midt">${x.midt}</div>`}${x.fot ? (x.halv ? x.fot : `<div class="fot">${x.fot}</div>`) : ''}${x.ark ? `<div class="bunnark">${x.ark}</div>` : ''}</main>` + (O ? `<div class="slor ${oNy ? 'ny' : ''}"><div class="ark" role="dialog" aria-modal="true">${ARK[O.t]()}</div></div>` : '');
  if (rull) app.querySelector('.midt').scrollTop = rull; if (arkrull && O) app.querySelector('.slor .ark').scrollTop = arkrull;
  if (U.fokus) { document.getElementById(U.fokus)?.focus(); U.fokus = null; } else if (fok?.a) [...app.querySelectorAll('[data-a]')].find(e => e.dataset.a === fok.a && e.dataset.v === fok.v)?.focus({ preventScroll: true });
  etterTegning(); pass(); lagre(); ur1();
}
addEventListener('resize', () => { if (K.rolle === 'tv') { K.forrige = ''; tegneSkjerm(); } else pass(); });
function ur1() {
  const r = S?.r, e = document.getElementById('ur'); if (r?.slutt && !U.scr) { const s = Math.max(0, Math.ceil((r.slutt - Date.now()) / 1000)); if (e) e.textContent = s; if (s !== r.tikk) { r.tikk = s; if (s <= 5 && s > 0) tikk(); } if (s <= 0) { if (!['lop', 'jury', 'fange', 'lyn', 'ekspert', 'hint'].includes(r.id)) gong(); R[r.id].tid(r); O = null; tegne(); } }
  const f = document.getElementById('forb'); if (f && S.forbud) { const s = Math.max(0, Math.ceil((S.forbud.til - Date.now()) / 1000)); f.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; if (!s) tegne(); }
}
setInterval(ur1, 200);
let laas; const vaken = async () => { try { laas = await navigator.wakeLock?.request('screen'); } catch { /* ikke støttet */ } };
document.addEventListener('visibilitychange', () => { if (!document.hidden && laas) vaken(); });
app.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) { if (e.target.classList.contains('slor')) { A.ark(''); tegne(); } return; } const f = A[b.dataset.a]; if (!f) return; app.dataset.vei = b.classList.contains('tilb') ? 'bak' : 'fram'; const p = f(b.dataset.v); if (!(p instanceof Promise)) tegne(); });
app.addEventListener('change', e => { if (e.target.dataset?.spb && e.target.files?.[0]) { lagreSpBilde(e.target.files[0]).then(tegne); return; } const n = e.target.dataset?.bilde, f = e.target.files?.[0], bn = e.target.dataset?.bid; if (bn && f) { if (K.rolle === 'sp') kvadrat(f).then(d => { if (d && U.tg) { U.tg.d = d; K.forrige = ''; tegneSkjerm(); } }); else { const r = S.r; kvadrat(f).then(d => { if (!d || !r.bid) return; r.bid[bn] = 1; K.nyttBid(r, bn, Promise.resolve(d)); }); } return; } if (n && f) lagreBilde(n, f).then(() => { if (O?.t === 'pbilde' && !U.feil) O = null; lagre(); tegne(); }); });
app.addEventListener('input', e => { const f = FELT[e.target.dataset.i]; if (f) { f(e.target.value, e.target.dataset.v); lagre(); if (e.target.id === 'dom') { const k = app.querySelector('.fot .k'); if (k && k.disabled === !!e.target.value.trim()) { const p = e.target.selectionStart; tegne(); const d = document.getElementById('dom'); d.focus(); d.setSelectionRange(p, p); } } } });
// Vert med tastatur eller presentasjonsklikker: høyrepil, Page Down og mellomrom går videre
document.addEventListener('keydown', e => {
  if (!['ArrowRight', 'PageDown', ' '].includes(e.key) || e.repeat || O || U.scr || !S || K.rolle === 'tv' || K.rolle === 'sp' || /INPUT|TEXTAREA/.test(e.target.tagName) || (e.key === ' ' && e.target.closest?.('button,label,summary'))) return;
  const b = app.querySelector('.slagverk, main > .fot .k:not(.o):not([disabled]), main .halv button:not([disabled]), .midt > .skive[data-a]:not([disabled]), .bunnark .k:not([disabled])'); if (b) { e.preventDefault(); b.click(); }
});
app.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset.enter) { e.preventDefault(); A[e.target.dataset.enter](); tegne(); } });

// en ny versjon av siden skal ikke avbryte kvelden
skyStart();
if (S?.r?.id === 'sats' && !S.r.kan) R.sats.start(S.r); // spill lagret før runden fikk vanskelighet i stedet for innsats
for (const o of [...Object.values(SLIK), ...Object.values(POENG), ...Object.values(HENDELSER)]) medOrd(o); for (const r of Object.values(R)) if (/‹/.test(r.regel)) { const v = r.regel; Object.defineProperty(r, 'regel', { get: () => sideord(v), enumerable: true, configurable: true }); }
const UTGATT = ['tabla', 'frys', 'kjeden', 'kryss', 'prosedyre'], rensk = l => (l || []).map(x => UTGATT.includes(x) ? 'hvem' : x).filter((x, i, y) => x !== 'hvem' || y.indexOf(x) === i || !UTGATT.length);
for (const m of V.mine || []) { if (m.sp) m.sp = m.sp.filter(e => !UTGATT.includes(e.id)); if (m.kveld?.saker) m.kveld.saker = rensk(m.kveld.saker); } for (const h of V.hist || []) if (h.saker) h.saker = rensk(h.saker);
const start = d => { if (d?.S?.saker) { if (UTGATT.includes(d.S.r?.id) || UTGATT.includes(d.S.saker[d.S.i])) d.S = null; else d.S.krefter = d.S.krefter?.filter(k => KRAFT[k.id]), d.S.saker = d.S.saker.map(x => UTGATT.includes(x) ? 'hvem' : x); } if (d?.U) { U = { ...U, ...d.U }; if (d.S) S = d.S; }  if (!d?.U && S?.r?.slutt) { S.r.rest = Math.max(3000, S.r.slutt - Date.now()); delete S.r.slutt; } tegne(); };
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ U, S }));
if (hot?.ready) hot.ready(start); else start(hot?.data ?? {});
// iOS-appen åpner TV-skjermen med koden i adressen
const tvKode = window.FASIT_APP && new URLSearchParams(location.search).get('tv'); if (/^[A-Z]{4}$/.test(tvKode || '')) K.start('tv', tvKode);

}
