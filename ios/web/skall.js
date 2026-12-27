// Broen mellom spillet og iOS-appen. Lastes før spillfilene, og bare i appen.
{
const send = (t, d = {}) => { try { window.webkit.messageHandlers.fasit.postMessage({ t, ...d }); } catch { /* kjører utenfor appen */ } };
const tv = new URLSearchParams(location.search).has('tv');
window.FASIT_APP = true;

// Kopi av valg og spill i appens egen mappe, i tilfelle iOS rydder i nettlagringen. FASIT_KOPI settes av appen.
let tom = () => {};
if (!tv) {
  const mine = k => k.startsWith('fasit.');
  try { for (const [k, v] of Object.entries(window.FASIT_KOPI || {})) if (mine(k) && localStorage.getItem(k) === null) localStorage.setItem(k, v); } catch { /* spillet virker uten */ }
  const vent = {}, sett = Storage.prototype.setItem; let tid;
  tom = () => { clearTimeout(tid); tid = 0; for (const k in vent) { send('lagre', { k, v: vent[k] }); delete vent[k]; } };
  Storage.prototype.setItem = function (k, v) { if (mine(k)) { vent[k] = String(v); tid ||= setTimeout(tom, 1500); } sett.call(this, k, v); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) tom(); });
}

// Rommet: spillet snakker allerede over BroadcastChannel. Appen bærer meldingene til TV-en og til andre iPhoner.
const aapne = new Set();
window.BroadcastChannel = class {
  constructor(navn) { this.name = navn; this.onmessage = null; aapne.add(this); send('aapne', { kanal: navn }); }
  postMessage(d) {
    if (!aapne.has(this)) return;
    if (!this.rolle && d?.p?.r) { this.rolle = d.p.r; send('nett', { kanal: this.name, rolle: d.p.r }); }
    send('ut', { kanal: this.name, data: JSON.stringify(d) });
  }
  close() { if (aapne.delete(this)) send('lukk', { kanal: this.name }); }
};
// Bytter språk: stenger rommet, lagrer valget i appen og åpner den andre siden. Hvert språk har sine egne valg og spill.
window.FASIT_SPRAK = s => {
  for (const k of [...aapne]) k.close();
  try { localStorage.setItem('fasit.sprak', s); } catch { /* appen har sin egen kopi */ }
  tom(); send('lagre', { k: 'fasit.sprak', v: s });
  location.replace(s === 'nb' ? 'index.html' : s + '.html');
};
window.FASIT_INN = (kanal, json) => { let data; try { data = JSON.parse(json); } catch { return; } for (const k of [...aapne]) if (k.name === kanal) k.onmessage?.({ data }); };

// Tjenestene spillet ellers får fra Claude
const intet = async () => {};
const TJENESTER = {
  room: { join: async () => ({ presence: intet, emit: intet, leave: intet, on() {}, onPeers() {} }) },
  downloads: { save: ({ filename, data }) => new Promise((ok, feil) => { const l = new FileReader(); l.onerror = feil; l.onload = () => { send('del', { navn: filename, data: l.result.split(',')[1] }); ok(); }; l.readAsDataURL(data); }) },
};
window.claude = { use: async n => TJENESTER[n] ?? null };

try { Object.defineProperty(navigator, 'vibrate', { configurable: true, value: m => { send('rist', { ms: [].concat(m).reduce((a, b) => a + b, 0) }); return true; } }); } catch { /* uten risting */ }
}
