// Laget av sprak/bygg.js. Ikke rediger her.
// Bygger hele spørsmålsbanken av innhold.js, tabeller.js og land.js.
// Et spørsmål er [tema, nivå, spørsmål, fasit, forklaring, gale svar (liste eller funksjon), flaggkode]
{
const plukk = (a, n) => { a = [...a]; const u = []; while (a.length && u.length < n) u.push(a.splice(Math.floor(Math.random() * a.length), 1)[0]); return u; };
const stor = s => s[0].toUpperCase() + s.slice(1);
for (const [tema, niva, mal, data, omvendt, apen] of TABELLER) {
  const par = data.split(';').map(x => { const i = tema === 'Emoji puzzles' ? x.lastIndexOf('=') : x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; });
  const svar = [...new Set(par.map(p => p[1]))], alle = {};
  for (const [v, h] of par) (alle[h] ??= []).push(v);
  for (const [v, h] of par) {
    QUIZ.push([tema, niva, mal.replace('{}', v), h, '', apen || svar.length < 4 ? undefined : () => plukk(svar.filter(x => x !== h), 3)]);
    if (omvendt) QUIZ.push([tema, niva + 1, omvendt.replace('{}', h.toLowerCase()), v, '', () => plukk(par.map(p => p[0]).filter(x => x !== v), 3)]);
  }
}
const arNaer = y => () => { const s = new Set(), nå = 2026, sp = y > 1950 ? 9 : y > 1800 ? 20 : 60; while (s.size < 3) { const d = Math.ceil(Math.random() * sp) * (Math.random() < .5 ? -1 : 1), z = y + d; if (z !== y && z < nå) s.add(String(z)); } return [...s]; };
for (const [y, t] of AARSTALL) TIDSLINJE.push([y, t]);
for (const [y, t] of TIDSLINJE) QUIZ.push(['History', y > 1980 ? 2 : 3, `Which year? ${t}`, String(y), '', arNaer(y)]);
for (const j of JUL) QUIZ.push(j);

const utenHovedstad = new Set(['GQ']), utenFlagg = new Set(['AF', 'MC', 'TD', 'SY']), utenValuta = new Set(['ZW', 'BG', 'FM', 'CU', 'SL', 'BA', 'BY', 'IL', 'PA', 'US', 'MR']);
const F = Object.fromEntries(LAND.map(l => [l[0], l])), nabo = l => l[5].split(' ').filter(Boolean);
const like = (l, f) => () => { const p = LAND.filter(x => x !== l && f(x)); const r = p.filter(x => x[3] === l[3] && Math.abs(x[7] - l[7]) < 2); return plukk(r.length > 6 ? r : p, 3); };
const vNavn = l => l[6].split(' ').slice(1).join(' ');
const valutaer = [...new Set(LAND.filter(l => l[7] < 3 && !utenValuta.has(l[0]) && vNavn(l)).map(l => stor(vNavn(l))))];
for (const l of LAND) {
  const [k, n, h, r, km, , val, niv] = l;
  if (!utenFlagg.has(k)) QUIZ.push(['Flags', niv, 'Which country has this flag?', n, '', () => like(l, x => !utenFlagg.has(x[0]))().map(x => x[1]), k]);
  if (h && !utenHovedstad.has(k) && !h.startsWith(n.slice(0, 5))) {
    QUIZ.push(['Countries and capitals', niv, `What is the capital of ${DEN(n)}?`, h, '', () => like(l, x => x[2])().map(x => x[2])]);
    QUIZ.push(['Countries and capitals', niv, `${h} is the capital of which country?`, n, '', () => like(l, x => x[2])().map(x => x[1])]);
  }
  if (!['RU', 'TR', 'EG', 'CY', 'GE', 'AM', 'AZ', 'KZ', 'ID', 'TL'].includes(k)) QUIZ.push(['Geography', Math.max(1, niv - 1), `Which continent is ${DEN(n)} in?`, r, '', () => plukk(['Europe', 'Asia', 'Africa', 'Oceania', 'South America', 'North America'].filter(x => x !== r), 3)]);
  const nb = nabo(l).map(x => F[x]); if (nb.length > 1 && niv < 4) { const v = nb[(n.length * 7) % nb.length]; const ikke = () => plukk(LAND.filter(x => x[3] === r && x !== l && !nb.includes(x)), 3).map(x => x[1]); if (LAND.filter(x => x[3] === r && x !== l && !nb.includes(x)).length > 3) QUIZ.push(['Geography', Math.min(4, niv + 1), `Which of these countries borders ${DEN(n)}?`, v[1], nb.length > 2 ? 'All its neighbours: ' + nb.map(x => x[1]).join(', ') : '', ikke]); }
  if (niv < 3 && val !== 'euro' && vNavn(l) && !utenValuta.has(k)) { const s = stor(vNavn(l)); QUIZ.push(['Countries and capitals', Math.min(4, niv + 1), `Which currency is used in ${DEN(n)}?`, s, '', () => plukk(valutaer.filter(x => x !== s && x.slice(0, 4) !== s.slice(0, 4)), 3)]); }
}
// Størst areal: faste firere, så spørsmålene er de samme hver gang
const st = LAND.filter(l => l[7] < 3).sort((a, b) => a[4] - b[4]);
for (let i = 0; i < 70; i++) { const g = [0, 1, 2, 3].map(j => st[(i * 11 + j * 23 + i % 5) % st.length]).sort((a, b) => b[4] - a[4]); if (new Set(g).size < 4 || g[0][4] < g[1][4] * 1.25) continue; QUIZ.push(['Geography', 3, `Which country is largest: ${plukk(g.map(x => x[1]), 4).sort((a, b) => a.localeCompare(b, 'en')).join(', ')}?`, g[0][1], `About ${Math.round(g[0][4]).toLocaleString('en-GB')} km²`, g.slice(1).map(x => x[1])]); }
// Tallspørsmål med tema blir også vanlige spørsmål med fire svar
const pen = (n, e) => (/^(Which|What) year/.test(e) ? String(n) : n.toLocaleString('en-GB', { useGrouping: Math.abs(n) >= 10000 }));
const tallNaer = (t, q, enh) => () => {
  const s = new Set([t]), aar = /^(Which|What) year/.test(q); let i = 0;
  while (s.size < 4 && i++ < 200) {
    let z; if (aar) z = t + Math.ceil(Math.random() * 40) * (Math.random() < .5 ? -1 : 1);
    else { z = t * plukk([.4, .5, .65, .8, 1.25, 1.5, 1.8, 2.3], 1)[0]; const a = Math.abs(t); if (!Number.isInteger(t)) z = Math.round(z * (a < 10 ? 100 : 10)) / (a < 10 ? 100 : 10); else if (a < 30) z = Math.round(z); else { const m = 10 ** Math.max(0, Math.floor(Math.log10(Math.abs(z))) - (t % 10 ? 2 : 1)); z = Math.round(z / m) * m; } if (z === 0) z = t + 1 + Math.floor(Math.random() * 3); }
    if (a0(z) && z !== t) s.add(z);
    if (i > 60) s.add(t + s.size);
  }
  return [...s].filter(x => x !== t).slice(0, 3).map(x => pen(x, q) + enh);
};
const a0 = z => Number.isFinite(z) && Math.abs(z) > 0;
for (const [q, t, e, om, tema] of TALL) if (tema) { const enh = e ? ' ' + e : ''; QUIZ.push([tema, 2, q, pen(t, q) + enh, om, tallNaer(t, q, enh)]); }
// «Hva er høyest?» av listene med tall
for (const L of LISTER) for (let i = 0; i < L.l.length; i++) { const g = [0, 1, 2, 3].map(j => L.l[(i + j * 3 + (j > 1 ? i % 2 : 0)) % L.l.length]); if (new Set(g).size < 4) continue; g.sort((a, b) => b[1] - a[1]); if (g[0][1] < g[1][1] * 1.12) continue; QUIZ.push([L.t, 2, `Which ${L.sp}: ${g.map(x => x[0]).sort((a, b) => a.localeCompare(b, 'en')).join(', ')}?`.replace(/^Which has/, 'Which country has'), g[0][0], `${pen(g[0][1], '')} ${L.e}`, g.slice(1).map(x => x[0])]); }
const sett = new Set(), unike = QUIZ.filter(q => { const k = q[2] + q[3] + (q[6] || ''); return !sett.has(k) && sett.add(k); }); QUIZ.length = 0; for (const q of unike) QUIZ.push(q);
}

// Matte lages på stedet, så den blir aldri tom
function lagMatte(n) {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), v = a => a[r(0, a.length - 1)]; let q, a, om = '', gal;
  if (n === 1) [q, a] = v([() => { const x = r(6, 49), y = r(6, 49); return [`${x} + ${y}`, x + y]; }, () => { const x = r(20, 90), y = r(3, 19); return [`${x} − ${y}`, x - y]; }, () => { const x = r(2, 10), y = r(2, 10); return [`${x} × ${y}`, x * y]; }, () => { const x = r(6, 40); return [`What is half of ${x * 2}?`, x]; }, () => { const h = r(1, 4); return [`How many minutes are there in ${h} hours?`.replace('1 hours', '1 hour'), h * 60]; }])();
  else if (n === 2) [q, a, om] = v([() => { const x = r(6, 12), y = r(6, 14); return [`${x} × ${y}`, x * y]; }, () => { const y = r(3, 12), x = r(4, 15); return [`${x * y} ÷ ${y}`, x]; }, () => { const p = v([10, 20, 25, 50, 75]), x = r(2, 20) * 20; return [`What is ${p}% of ${x}?`, x * p / 100]; }, () => { const x = r(4, 14); return [`What is ${x} squared?`, x * x]; }, () => { const b = r(3, 12), l = r(4, 15); return [`A rectangle is ${l} cm long and ${b} cm wide. What is its area?`, l * b, 'Length times width, in cm²']; }, () => { const x = r(25, 85), y = r(20, 170 - x); return [`Two angles in a triangle are ${x}° and ${y}°. How big is the third?`, 180 - x - y, 'The angles add up to 180°']; }])();
  else if (n === 3) [q, a, om] = v([() => { const x = r(2, 12), k = r(2, 9), c = r(1, 20); return [`${k}x + ${c} = ${k * x + c}. What is x?`, x]; }, () => { const x = r(5, 20); return [`What is the square root of ${x * x}?`, x]; }, () => { const x = v([200, 400, 500, 800, 1200]), p = v([10, 15, 20, 25, 30, 40]); return [`A jacket costs ${x} pounds and is reduced by ${p}%. What does it cost now?`, x * (1 - p / 100)]; }, () => { const x = r(2, 9), y = r(2, 9), z = r(2, 9); return [`${x} + ${y} × ${z}`, x + y * z, 'Multiply before you add']; }, () => { const [p, q2, h] = v([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]); return [`The two short sides of a right-angled triangle are ${p} and ${q2}. How long is the longest side?`, h, 'Pythagoras']; }, () => { const x = r(3, 8); return [`What is 2 to the power of ${x}?`, 2 ** x]; }])();
  else [q, a, om] = v([() => { const x = r(13, 29), y = r(12, 19); return [`${x} × ${y}`, x * y]; }, () => { const x = r(2, 9), k = r(3, 7), m = r(1, k - 1), c = r(1, 15); return [`${k}x − ${c} = ${m === 1 ? '' : m}x + ${(k - m) * x - c}. What is x?`.replace('+ -', '− '), x]; }, () => { const s = r(2, 9), t = s + r(1, 5); return [`x² = ${s + t}x − ${s * t}. What do the solutions add up to?`, s + t]; }, () => { const n2 = r(20, 60); return [`What is the sum of all the numbers from 1 to ${n2}?`, n2 * (n2 + 1) / 2, 'n × (n + 1) ÷ 2']; }, () => { const x = r(4, 7); return [`In how many ways can ${x} people stand in a queue?`, [24, 120, 720, 5040][x - 4], `${x} factorial`]; }])();
  a = Math.round(a * 100) / 100; const f = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, x > 9999 ? ',' : '');
  gal = new Set(); const st2 = Math.max(1, Math.round(Math.abs(a) * .12)); while (gal.size < 3) { const z = Math.random() < .3 ? a + 10 * (Math.random() < .5 ? 1 : -1) : a + r(1, 3 + st2) * (Math.random() < .5 ? 1 : -1); if (z !== a && z >= 0) gal.add(f(Math.round(z * 100) / 100)); }
  return ['Maths', n, /[?]/.test(q) ? q : `What is ${q}?`, f(a), om || '', [...gal]];
}
