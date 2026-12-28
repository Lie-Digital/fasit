// Laget av sprak/bygg.js. Ikke rediger her.
// Bildespørsmål: bildet avsløres litt etter litt. BILDER: [navn, gruppe, fil], fylles fra bilder.js
const BILDEM = { piks: 'Pixels', naer: 'Gros plan', ruter: 'Carreaux', lys: 'Projecteur', helt: 'L’image entière' };
const BILDEQ = { Natur: ['Qu’est-ce que c’est ?', 'Nature et météo'], Dyr: ['Quel est cet animal ?', 'Animaux'], Steder: ['Quel est ce lieu ?', 'Lieux et monuments'], Norge: ['Où sommes-nous en Norvège ?', 'Les pays nordiques'], Mat: ['Qu’est-ce que c’est ?', 'Cuisine et boissons'], Rommet: ['Qu’est-ce que c’est ?', 'L’espace'], Ting: ['Qu’est-ce que c’est ?', ''] };
const BILDET = 24000; // så lang tid tar det før hele bildet vises
const Bildemotor = {
  lager: new Map(), start: new Map(), foto: () => null,
  hent(src) { if (!src) return null; let b = this.lager.get(src); if (!b) { b = new Image(); b.src = src; this.lager.set(src, b); if (this.lager.size > 40) this.lager.delete(this.lager.keys().next().value); } return b.complete && b.naturalWidth ? b : null; },
  // Uendret nøkkel betyr at samme avsløring fortsetter
  p(b) { if (!b.run) return b.p; if (!this.start.has(b.k)) { this.start.set(b.k, performance.now() - b.p * BILDET); if (this.start.size > 60) this.start.delete(this.start.keys().next().value); } return Math.min(1, (performance.now() - this.start.get(b.k)) / BILDET); },
  html(b, kl = '') { return `<div class="bildr ${kl}"><canvas width="800" height="600" role="img" aria-label="L’image de la question" data-bi="${JSON.stringify(b).replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"></canvas></div>`; },
  tilf(s) { let x = Math.abs(s * 9301 + 49297) % 233280; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; },
  mal(c) {
    const b = JSON.parse(c.dataset.bi), im = this.hent(b.f || this.foto(b.r)), p = this.p(b), x = c.getContext('2d'), W = 800, H = 600; const n = `${!!im}|${p.toFixed(3)}`; if (c.n === n) return; c.n = n;
    x.fillStyle = '#1B0509'; x.fillRect(0, 0, W, H); if (!im) return; const iw = im.naturalWidth, ih = im.naturalHeight, r = Math.max(W / iw, H / ih), sw = W / r, sh = H / r, sx = (iw - sw) / 2, sy = (ih - sh) * .4, hel = () => x.drawImage(im, sx, sy, sw, sh, 0, 0, W, H);
    if (p >= 1 || b.m === 'helt') { hel(); return; } const rnd = this.tilf(b.s || 1);
    if (b.m === 'piks') { const N = [7, 10, 14, 19, 26, 36, 52, 78], k = N[Math.min(7, Math.floor(p * 8))], h = Math.round(k * .75), t = this.liten ??= document.createElement('canvas'); t.width = k; t.height = h; const y = t.getContext('2d'); y.imageSmoothingEnabled = true; y.imageSmoothingQuality = 'high'; y.drawImage(im, sx, sy, sw, sh, 0, 0, k, h); x.imageSmoothingEnabled = false; x.drawImage(t, 0, 0, W, H); x.imageSmoothingEnabled = true; }
    else if (b.m === 'naer') { const z = 1 + 8 * (1 - p) ** 1.7, fx = .38 + rnd() * .24, fy = .38 + rnd() * .24, w = sw / z, h = sh / z; x.drawImage(im, sx + (sw - w) * fx, sy + (sh - h) * fy, w, h, 0, 0, W, H); }
    else if (b.m === 'ruter') { hel(); const l = Array.from({ length: 30 }, (_, i) => [rnd(), i]).sort((q, w) => q[0] - w[0]).map(q => q[1]), n2 = 1 + Math.floor(p * 30); for (const i of l.slice(n2)) { const X = i % 6 * W / 6, Y = Math.floor(i / 6) * H / 5; x.fillStyle = (i + Math.floor(i / 6)) % 2 ? '#6B1428' : '#5A1022'; x.fillRect(X, Y, W / 6 + 1, H / 5 + 1); x.strokeStyle = 'rgba(224,178,97,.55)'; x.lineWidth = 2; x.strokeRect(X + 1, Y + 1, W / 6 - 2, H / 5 - 2); } }
    else { const t = p * BILDET / 1000, a1 = rnd() * 6, R = 70 + 250 * p ** 1.6, X = W * (.5 + .36 * (1 - p * .6) * Math.sin(t * .8 + a1)), Y = H * (.5 + .32 * (1 - p * .6) * Math.cos(t * .55 + a1 * 2)); x.save(); x.beginPath(); x.arc(X, Y, R, 0, 7); x.clip(); hel(); x.restore(); x.strokeStyle = 'rgba(240,213,156,.8)'; x.lineWidth = 5; x.beginPath(); x.arc(X, Y, R, 0, 7); x.stroke(); }
  },
  gaa() { for (const c of document.querySelectorAll('canvas[data-bi]')) this.mal(c); requestAnimationFrame(() => this.gaa()); },
};
Bildemotor.gaa();
