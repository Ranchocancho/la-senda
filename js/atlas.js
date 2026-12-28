/* La Senda · El atlas (v50)
   El mapa del viaje como un atlas: un mapa del mundo y varias regiones dibujadas en detalle,
   a plumilla y acuarela, que se descubren a medida que se camina. La niebla cubre lo que aún
   no has pisado, el trazo de tus pasos se dibuja solo y tus huellas te siguen.
   Dibujos propios: la geografía es la de los libros (qué está al lado de qué), el dibujo es nuestro.
   No se usa ningún mapa de las películas ni de las ediciones de los libros. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;
  const W = 360, H = 480;
  const f = v => (Math.round(v * 10) / 10).toString();
  let rs = 1; const rnd = () => { rs = (rs * 9301 + 49297) % 233280; return rs / 233280; };
  const semilla = n => { rs = (n * 7919) % 233280 || 1; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  /* ---------------- piezas de dibujo ---------------- */
  const T = '#3a2816';
  const D = {
    // cordillera: picos con cara en luz, cara en sombra y rayado; ordenados para que se solapen bien
    montes(lineas, o) {
      o = o || {}; const picos = [];
      lineas.forEach(([pts, ancho, w0, h0]) => pts.forEach(([x, y]) => {
        for (let c = 0; c < ancho; c++) {
          if (ancho > 1 && rnd() < .2) continue;
          picos.push([x + (c - (ancho - 1) / 2) * w0 * 1.15 + (rnd() - .5) * 4, y + (rnd() - .5) * 5 + c * 2, w0 * (.7 + rnd() * .6), h0 * (.6 + rnd() * .8)]);
        }
      }));
      (o.extra || []).forEach(p => picos.push(p));
      picos.sort((a, b) => a[1] - b[1]);
      const luz = o.luz || '#f6ebcf', sombra = o.sombra || '#d3bc8e';
      return picos.map(([x, y, w, h]) => {
        const cx = x - w * .1;
        let s = `<path d="M${f(cx)} ${f(y - h)}C${f(cx + w * .3)} ${f(y - h * .8)} ${f(x + w * .6)} ${f(y - h * .4)} ${f(x + w)} ${f(y)}H${f(cx)}z" fill="${sombra}"/>`;
        s += `<path d="M${f(x - w)} ${f(y)}C${f(x - w * .6)} ${f(y - h * .45)} ${f(cx - w * .2)} ${f(y - h * .9)} ${f(cx)} ${f(y - h)}V${f(y)}z" fill="${luz}"/>`;
        if (o.nieve && h > 12) s += `<path d="M${f(cx - w * .32)} ${f(y - h * .62)}L${f(cx)} ${f(y - h)}L${f(cx + w * .3)} ${f(y - h * .66)}l${f(-w * .12)} ${f(h * .06)}l${f(-w * .1)} ${f(-h * .05)}l${f(-w * .12)} ${f(h * .07)}z" fill="#ffffff" stroke-width=".6"/>`;
        let r = ''; for (let k = 1; k <= 4; k++) { const t = k / 5; r += `M${f(cx + w * .2 * t)} ${f(y - h + h * t)}l${f(w * .5 * (1 - t * .3))} ${f(h * .16)}`; }
        return s + `<path d="${r}" fill="none" stroke-width=".5"/><path d="M${f(x - w)} ${f(y)}C${f(x - w * .6)} ${f(y - h * .45)} ${f(cx - w * .2)} ${f(y - h * .9)} ${f(cx)} ${f(y - h)}C${f(cx + w * .3)} ${f(y - h * .8)} ${f(x + w * .6)} ${f(y - h * .4)} ${f(x + w)} ${f(y)}" fill="none" stroke-width=".9"/>`;
      }).join('');
    },
    linea(n, fn) { const o = []; for (let i = 0; i <= n; i++) o.push(fn(i / n)); return o; },
    // bosque de copas redondas
    bosque(cx, cy, rx, ry, n, col, os) {
      const t = [];
      for (let k = 0; k < n; k++) { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()); t.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r, .8 + rnd() * .55]); }
      t.sort((a, b) => a[1] - b[1]);
      return t.map(([x, y, s]) => `<path d="M${f(x - .6 * s)} ${f(y + 3 * s)}v${f(-3 * s)}h${f(1.2 * s)}v${f(3 * s)}z" fill="#6d5236" stroke="none"/><path d="M${f(x - 3.6 * s)} ${f(y)}a${f(3.6 * s)} ${f(3.4 * s)} 0 1 1 ${f(7.2 * s)} 0z" fill="${col}" stroke-width=".65"/>${os ? '' : `<path d="M${f(x + .6 * s)} ${f(y - 2.2 * s)}a${f(2 * s)} ${f(1.6 * s)} 0 0 1 ${f(2 * s)} ${f(1.8 * s)}" fill="none" stroke-width=".45"/>`}`).join('');
    },
    // pinar o bosque oscuro
    pinar(cx, cy, rx, ry, n, col) {
      const t = [];
      for (let k = 0; k < n; k++) { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()); t.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r, .8 + rnd() * .5]); }
      t.sort((a, b) => a[1] - b[1]);
      return t.map(([x, y, s]) => `<path d="M${f(x)} ${f(y - 9 * s)}l${f(3.6 * s)} ${f(6 * s)}h${f(-1.6 * s)}l${f(3 * s)} ${f(4 * s)}H${f(x - 5 * s)}l${f(3 * s)} ${f(-4 * s)}h${f(-1.6 * s)}z" fill="${col}" stroke-width=".6"/>`).join('');
    },
    lomas(x0, x1, y0, y1, n, col) { let s = ''; for (let k = 0; k < n; k++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0), w = 6 + rnd() * 6; s += `<path d="M${f(x - w)} ${f(y)}q${f(w)} ${f(-w * .8)} ${f(2 * w)} 0" fill="${col || 'none'}" stroke-width=".8"/>`; } return s; },
    juncos(x0, x1, y0, y1, n) { let s = ''; for (let k = 0; k < n; k++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0); s += `M${f(x)} ${f(y)}l-1.6 -5M${f(x)} ${f(y)}v-6M${f(x)} ${f(y)}l1.6 -5`; } return `<path d="${s}" fill="none" stroke="#5f6b4a" stroke-width=".7"/>`; },
    rocas(x0, x1, y0, y1, n) { let s = ''; for (let k = 0; k < n; k++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0), w = 3 + rnd() * 4; s += `<path d="M${f(x - w)} ${f(y)}l${f(w * .4)} ${f(-w)} ${f(w)} ${f(-w * .3)} ${f(w * .7)} ${f(w * .6)} ${f(w * .3)} ${f(w * .7)}z" fill="#cfc2a4" stroke-width=".7"/>`; } return s; },
    rio(d, w) { return `<path d="${d}" fill="none" stroke="#b6cfd3" stroke-width="${w || 5}" stroke-linecap="round" opacity=".9"/><path d="${d}" fill="none" stroke="#4f7c8c" stroke-width="${(w || 5) > 4 ? 1.4 : 1}" stroke-linecap="round"/>`; },
    agua(d) { return `<path d="${d}" fill="#c3d6d4" stroke-width="1"/><path d="${d}" fill="none" stroke-width=".5" transform="translate(-4 2) scale(1)" opacity=".0"/>`; },
    costa(d) { return `<path d="${d}" fill="#c9d8d4" stroke="none"/><path d="${d}" fill="none" stroke-width="1.2"/><path d="${d}" fill="none" stroke-width=".5" stroke-dasharray="4 3" transform="translate(-5 0)" opacity=".5"/><path d="${d}" fill="none" stroke-width=".45" stroke-dasharray="2 5" transform="translate(-10 0)" opacity=".3"/>`; },
    camino(d) { return `<path d="${d}" fill="none" stroke="#a88a5c" stroke-width="1.3" stroke-dasharray="1 4" stroke-linecap="round"/>`; },
    rellenar(rects, n, o) {
      o = o || {}; let s = '';
      for (let k = 0; k < n; k++) {
        const [x0, y0, x1, y1] = rects[Math.floor(rnd() * rects.length)], x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0), t = rnd();
        if (t < .38) s += `<path d="M${f(x - .5)} ${f(y + 2.6)}v-2.6h1v2.6z" fill="#6d5236" stroke="none"/><path d="M${f(x - 3)} ${f(y)}a3 2.8 0 1 1 6 0z" fill="${o.arbol || '#8bb27a'}" stroke-width=".55"/>`;
        else if (t < .62) s += `<path d="M${f(x - 6)} ${f(y)}q6 -5 12 0" fill="none" stroke-width=".7"/>`;
        else if (t < .8) s += `<path d="M${f(x)} ${f(y)}l-1.4 -3.4M${f(x)} ${f(y)}v-4M${f(x)} ${f(y)}l1.4 -3.4" fill="none" stroke-width=".5" opacity=".7"/>`;
        else if (o.campos) { const w = 14 + rnd() * 14, h = 8 + rnd() * 8, c = ['#d8e3b0', '#e6dca8', '#cfe0a6'][Math.floor(rnd() * 3)]; s += `<path d="M${f(x)} ${f(y)}l${f(w)} ${f(-2)}l${f(2)} ${f(h)}l${f(-w)} ${f(2)}z" fill="${c}" stroke-width=".5" stroke-dasharray="1 1.5"/>`; }
        else s += `<circle cx="${f(x)}" cy="${f(y)}" r=".9" fill="#3a2816" stroke="none" opacity=".4"/>`;
      }
      return s;
    },
    lavado(d, col, op) { return `<path d="${d}" fill="${col}" opacity="${op || .5}" stroke="none"/>`; },
    lb(x, y, t, o) {
      o = o || {};
      const fam = o.hp ? "'IM Fell English', Georgia, serif" : (o.sc ? "'Almendra SC', Georgia, serif" : "'Almendra', Georgia, serif");
      return `<text x="${x}" y="${y}" font-family="${fam}" font-size="${o.s || 10}" ${o.it ? 'font-style="italic"' : ''} ${o.ls ? `letter-spacing="${o.ls}"` : ''} fill="${o.c || '#3a2816'}" fill-opacity="${o.op || .85}" text-anchor="${o.a || 'middle'}" stroke="none" ${o.r ? `transform="rotate(${o.r} ${x} ${y})"` : ''}>${esc(t)}</text>`;
    }
  };

  /* ---------------- iconos de lugar (16×16, tinta) ---------------- */
  const SYM = {
    casaHobbit: '<path d="M-7 4c1-8 13-8 14 0z" fill="#9fb27a"/><circle cy="1.5" r="2" fill="#3f6b3a"/><circle cy="1.5" r=".6" fill="#d8b24a" stroke="none"/>',
    molino: '<rect x="-4" y="-2" width="8" height="7" fill="#e8d6ae"/><path d="M-5-2l5-4 5 4" fill="#b07a4a"/><circle cx="6" cy="2" r="3.4" fill="none"/><path d="M6-1.4v6.8M2.6 2h6.8" stroke-width=".5"/>',
    aldea: '<path d="M-7 5v-4l3-3 3 3v4zM0 5v-5l3.5-3 3.5 3v5z" fill="#e8d6ae"/><path d="M-5 5v-2h2v2M2.5 5v-2.5h2V5" stroke-width=".5"/>',
    posada: '<path d="M-6 5v-6l6-5 6 5v6z" fill="#e8d6ae"/><path d="M-2 5v-4h4v4M-4-1h8" stroke-width=".6"/>',
    balsa: '<path d="M-7 3h14l-2 3H-5z" fill="#a1765a"/><path d="M-2 3v-7l5 5" fill="none"/>',
    bosque: '<path d="M-5 5V2M3 5V1" stroke-width=".8"/><circle cx="-5" cy="-1" r="4" fill="#6f9a4c"/><circle cx="3" cy="-3" r="4.5" fill="#5f8a44"/>',
    tumulo: '<path d="M-7 5c1-8 13-8 14 0z" fill="#b8c49a"/><path d="M-1-1v-5h2v5" fill="#d6cbb4"/>',
    juncos: '<path d="M-5 5l-1-7M-3 5v-8M-1 5l1-7M2 5v-6M4 5l1-6" fill="none"/><path d="M-7 5h14" stroke-width=".6"/>',
    torre: '<path d="M-8 6c3-6 13-6 16 0z" fill="#d9c89c"/><path d="M-2.5 2l.5-9 1.5 1.5 1-2 1 9z" fill="#b9b09a"/>',
    puente: '<path d="M-8 1h16v4h-3a5 4 0 0 0-10 0h-3z" fill="#c9bfa8"/><path d="M-8 1h16" stroke-width="1.1"/>',
    trolls: '<path d="M-7 5c-1-7 1-12 5-12s5 6 3 12zM1 5c0-5 2-8 4-8s3 4 2 8z" fill="#a8a294"/><circle cx="-3" cy="-4" r=".6" fill="#3a2816"/>',
    vado: '<path d="M-8 1c3-2 5 2 8 0s5-2 8 0M-8 4c3-2 5 2 8 0s5-2 8 0" fill="none" stroke="#4f7c8c"/>',
    elfo: '<path d="M-6 5v-5a6 6 0 0 1 12 0v5" fill="none" stroke-width="1.1"/><path d="M-3 5v-4a3 3 0 0 1 6 0v4" fill="#cfe0d6"/>',
    acebo: '<path d="M-6 5V-2l2-3 2 3v7M2 5V-1l2-3 2 3v6" fill="#d6cbb4"/><circle cx="0" cy="-5" r="2" fill="#5f8a44"/><circle cx=".8" cy="-4.4" r=".6" fill="#b3302a" stroke="none"/>',
    pico: '<path d="M-8 6l8-13 8 13z" fill="#e8e0d0"/><path d="M-3-1l3-6 3 6-1.5-1-1.5 1.5-1.5-1.5z" fill="#fff"/>',
    puerta: '<path d="M-6 6v-6a6 6 0 0 1 12 0v6z" fill="#7b7a86"/><path d="M-3 0h6M0-3v6" stroke="#e9e4f2" stroke-width=".7"/>',
    columnas: '<path d="M-7 6h14M-7-5h14" stroke-width="1.2"/><path d="M-5 6v-11M0 6v-11M5 6v-11" stroke-width="1.6"/>',
    puenteK: '<path d="M-8 4h16" stroke-width="1.6"/><path d="M-8 4c3 4 13 4 16 0" fill="none" stroke="#c0391f"/><path d="M-1 4c0-6 2-9 4-11" fill="none" stroke="#c0391f"/>',
    mallorn: '<path d="M-.8 6v-5h1.6v5z" fill="#6d5a3a"/><circle cy="-2" r="5.5" fill="#e3c25a"/>',
    barca: '<path d="M-8 2h16l-3 4H-5z" fill="#cfc4a8"/><path d="M-4 2c2-3 6-3 8 0" fill="none" stroke-width=".6"/>',
    reyes: '<path d="M-6 6v-9l1.5-2 1.5 2v9M3 6v-9l1.5-2 1.5 2v9" fill="#b9b3a3"/><path d="M-4.5-5l-2-3M4.5-5l2-3" fill="none"/>',
    cascada: '<path d="M-6-6h12l1 12H-7z" fill="#c3d6d4"/><path d="M-3-6v12M0-6v12M3-6v12" stroke="#fff" stroke-width=".8"/>',
    asiento: '<path d="M-6 6v-4h12v4M-4 2v-6h8v6" fill="#cfc2a4"/>',
    rocas: '<path d="M-7 5l2-6 4-2 3 3 2-4 3 4 1 5z" fill="#cfc2a4"/>',
    cienaga: '<path d="M-7 3c3-2 5 2 8 0s5-2 7 0" fill="none" stroke="#5f6b4a"/><circle cx="-3" cy="-2" r="1.2" fill="#e8e0a0"/><circle cx="3" cy="-4" r="1" fill="#e8e0a0"/>',
    verja: '<path d="M-7 6v-8h3v-2h8v2h3v8z" fill="#3e3a36"/><path d="M-2 6v-6M0 6v-6M2 6v-6" stroke="#8a8278" stroke-width=".6"/>',
    cascadaV: '<path d="M-7 6c2-8 12-8 14 0z" fill="#9db38a"/><path d="M-1-2v8M1-2v8" stroke="#c3d6d4" stroke-width="1.4"/>',
    estatua: '<path d="M-4 6v-8h8v8z" fill="#b9b3a3"/><circle cy="-4" r="2.5" fill="#e8d870"/>',
    morgul: '<path d="M-2.5 6l.6-11h3.8l.6 11z" fill="#bfd6b4"/><path d="M0-8v3" fill="none"/>',
    escalera: '<path d="M-7 6h3v-3h3v-3h3v-3h3v-3h2" fill="none" stroke-width="1"/>',
    arana: '<circle r="3" fill="#2a2420"/><path d="M-3-1l-4-3M-3 1l-4 3M3-1l4-3M3 1l4 3M-2-2l-2-4M2-2l2-4" fill="none"/>',
    ceniza: '<path d="M-7 5c3-3 5 0 7-2s5-1 7 0" fill="none" stroke="#6a4a3a"/><circle cx="-2" cy="-1" r="1" fill="#c0391f" stroke="none"/>',
    volcan: '<path d="M-8 6l6-10h4l6 10z" fill="#6a3a2a"/><path d="M-1-4c-1-3 2-4 1-7M1-4c2-2 4-1 4-4" stroke="#c0391f" fill="none"/>',
    // mundo mágico
    casa: '<path d="M-6 6v-7l6-5 6 5v7z" fill="#e8d6ae"/><path d="M-2 6v-4h4v4" fill="#8b2630"/>',
    roca: '<path d="M-8 6l3-8 4-3 4 4 5 7z" fill="#a8a294"/><path d="M-2-4h4v-3h-4z" fill="#e8d6ae"/>',
    callejon: '<path d="M-7 6V-2l2-3 2 3v8M-1 6v-9l2-2 2 2v9M5 6v-6l1.5-2L8 0v6" fill="#e8d6ae"/>',
    anden: '<path d="M-7 6V-4a7 7 0 0 1 14 0v10" fill="#c9b48a"/><path d="M-4 6v-7h8v7" fill="#8b2630"/>',
    banco: '<path d="M-7 6h14M-7-3h14l-7-5z" fill="#e8e0d0"/><path d="M-5 6v-9M0 6v-9M5 6v-9" stroke-width="1.4"/>',
    cabina: '<rect x="-3" y="-7" width="6" height="13" fill="#a8312c"/><path d="M-1.5-4h3v4h-3z" fill="#f6ead0" stroke-width=".4"/>',
    bus: '<rect x="-7" y="-7" width="14" height="12" rx="1.5" fill="#5a3a8a"/><path d="M-7-2h14" stroke="#e8d870" stroke-width=".8"/><circle cx="-4" cy="6" r="1.5" fill="#2a1d14"/><circle cx="4" cy="6" r="1.5" fill="#2a1d14"/>',
    ministerio: '<path d="M-7 6v-8l7-5 7 5v8z" fill="#cfc4a8"/><path d="M-3 6v-5h6v5" fill="#3e3a36"/>',
    castillo: '<path d="M-8 6v-7h2v-3l1.5-2 1.5 2v3h2v-6l1-3 1 3v6h2v-3l1.5-2L8-4v10z" fill="#c9c0aa"/>',
    sombrero: '<path d="M-8 5c3-1 13-1 16 0l-3-2-3-10-2 3-2-1z" fill="#6a4a2a"/>',
    escoba: '<path d="M-7 6l12-12" stroke-width="1.2"/><path d="M-7 6l-1-5 2-1 4 4-1 2z" fill="#c9a24a"/>',
    espejo: '<path d="M-5 6v-9a5 5 0 0 1 10 0v9z" fill="#d8e6ea"/><path d="M-7 6h14" stroke-width="1.2"/>',
    piedra: '<path d="M-4 3l2-7h4l2 7z" fill="#c0392b"/><path d="M-6 5h12" stroke-width="1"/>',
    sauce: '<path d="M-1 6c0-5-1-8-3-10M1 6c0-5 1-8 3-10" fill="none" stroke-width="1.2"/><path d="M-6-4c2-4 10-4 12 0M-7-1c3-3 11-3 14 0" fill="none" stroke="#5f8a44"/>',
    varitas: '<path d="M-7 5l9-9M7 5l-9-9" stroke-width="1.3"/><circle cx="0" cy="-3" r="2" fill="#e8d870" stroke="none"/>',
    lavabo: '<path d="M-6-2h12l-2 6h-8z" fill="#e8e8e0"/><path d="M0-2v-4h3" fill="none"/>',
    diario: '<rect x="-5" y="-6" width="10" height="12" fill="#2a1d14"/><path d="M-3-3h6" stroke="#e8d6ae" stroke-width=".6"/>',
    serpiente: '<path d="M-7 4c3-4 5 2 8-2s4-4 6-1" fill="none" stroke="#3f6b3a" stroke-width="1.8"/><circle cx="7" cy="1" r="1.2" fill="#3f6b3a"/>',
    dementor: '<path d="M-5 6c0-7 2-12 5-12s5 5 5 12c-2-2-3-2-5 0-2-2-3-2-5 0z" fill="#2a2a30"/>',
    hogsmeade: '<path d="M-7 6v-5l3-3 3 3v5zM0 6v-6l3.5-3 3.5 3v6z" fill="#f2f2f2"/><path d="M-7 1l3-3 3 3M0 0l3.5-3L7 0" fill="none"/>',
    hipogrifo: '<path d="M-6 4c0-4 3-6 6-6l3-3 1 3c2 1 2 4 0 6z" fill="#b9a48a"/><path d="M-2-2l-5-4" fill="none"/>',
    gritos: '<path d="M-6 6v-7l2-4 3 2 3-3 2 4v8z" fill="#8a7a6a"/><path d="M-2 6v-3h3v3" fill="#2a1d14"/>',
    reloj: '<circle r="5.5" fill="#e8d870"/><path d="M0-3v3l2 1.5" fill="none"/><path d="M-6 0h-1M6 0h1" fill="none"/>',
    copa: '<path d="M-5-6h10c0 6-2 8-5 8s-5-2-5-8zM-1 2h2v3h-2zM-4 5h8" fill="#5a8ac8"/>',
    dragon: '<path d="M-7 5c2-6 6-8 10-6l3-3 1 4c1 2 0 5-2 5z" fill="#3e5a3a"/><path d="M-2-1l-2-5 4 3" fill="#6a8a5a"/>',
    baile: '<path d="M-4 6l2-8 2 8zM2 6l2-8 2 8z" fill="#7a2a4a"/><circle cx="-2" cy="-4" r="1.6" fill="#e8c8a0"/><circle cx="4" cy="-4" r="1.6" fill="#e8c8a0"/>',
    lago: '<path d="M-8 3c3-3 5 1 8-1s5-2 8 0" fill="none" stroke="#4f7c8c"/><path d="M-3-3c1-3 5-3 6 0" fill="none" stroke="#4f7c8c"/>',
    laberinto: '<rect x="-7" y="-7" width="14" height="14" fill="#7a9a5a"/><path d="M-4-7v8h5v-4M3-4v8" fill="none" stroke="#e8d6ae" stroke-width="1"/>',
    lapida: '<path d="M-4 6v-8a4 4 0 0 1 8 0v8z" fill="#b9b3a3"/><path d="M0-4v5M-2-2h4" stroke-width=".6"/>',
    grimmauld: '<path d="M-6 6v-12h12v12z" fill="#4a4040"/><path d="M-3 6v-4h6v4M-4-4h2v2h-2zM2-4h2v2h-2z" fill="#c9b48a" stroke-width=".4"/>',
    madriguera: '<path d="M-3 6v-6h-2v-4h3v-3h4v3h2v3h-2v7z" fill="#c9a07a"/><path d="M-1-10v-2" fill="none"/>',
    tienda: '<path d="M-8 6l8-12 8 12z" fill="#7a9ab8"/><path d="M0-6v12" fill="none"/>',
    pluma: '<path d="M-6 6c4-4 8-10 12-12-1 5-5 10-10 12z" fill="#f2f2f2"/><path d="M-6 6l6-6" fill="none"/>',
    sala: '<rect x="-6" y="-6" width="12" height="12" fill="#c9b48a"/><path d="M-3 6v-6h6v6" fill="#7a4a8a"/>',
    thestral: '<path d="M-6 4c1-4 4-5 7-5l3-3 1 4-2 4zM-2-1c-3-3-6-3-7-1" fill="#2a2a30"/>',
    velo: '<path d="M-6 6v-10a6 6 0 0 1 12 0v10" fill="none" stroke-width="1.4"/><path d="M-4 6v-9c2 2 6 2 8 0v9" fill="#1e1e26"/>',
    caldero: '<path d="M-6-2h12c0 6-3 8-6 8s-6-2-6-8z" fill="#3a3a3a"/><path d="M-3-4c-1-2 1-3 0-5M2-4c-1-2 1-3 0-5" fill="none" stroke="#6a9a6a"/>',
    libro: '<path d="M-6-5c2-1 4-1 6 1v10c-2-2-4-2-6-1zM6-5c-2-1-4-1-6 1v10c2-2 4-2 6-1z" fill="#6a2a2a"/>',
    pensadero: '<path d="M-7-2h14c-1 5-4 7-7 7s-6-2-7-7z" fill="#cfc4b0"/><path d="M-5-1c3 1 7 1 10 0" stroke="#bfe0ff" fill="none"/>',
    guardapelo: '<circle cy="2" r="4" fill="#c9a24a"/><path d="M0-2v-5" fill="none"/><path d="M-2 1h4" stroke="#3f6b3a"/>',
    cueva: '<path d="M-8 6c0-8 3-12 8-12s8 4 8 12z" fill="#8a8278"/><path d="M-3 6c0-4 1-6 3-6s3 2 3 6z" fill="#1d1610"/>',
    torreA: '<path d="M-3 6V-6l3-3 3 3v12z" fill="#c9c0aa"/><path d="M-5-6h10" fill="none"/>',
    pottervarios: '<circle cx="-4" r="2.5" fill="#2a1d14"/><circle cx="0" cy="-2" r="2.5" fill="#2a1d14"/><circle cx="4" r="2.5" fill="#2a1d14"/><path d="M-7 6c2-4 12-4 14 0" fill="none"/>',
    iglesia: '<path d="M-6 6v-6l3-3 3 3v6zM0 6v-10l2-3 2 3v10z" fill="#d6cbb4"/><path d="M2-8v-3M1-10h2" fill="none"/>',
    reliquias: '<path d="M0-7l7 12H-7z" fill="none" stroke-width="1.1"/><circle cy="1" r="3.2" fill="none" stroke-width="1"/><path d="M0-7v12" fill="none" stroke-width="1"/>',
    refugio: '<path d="M-6 6v-6l6-5 6 5v6z" fill="#f2efe6"/><circle cx="-3" cy="3" r="1" fill="#e8b0a0" stroke="none"/><circle cx="3" cy="4" r="1" fill="#e8b0a0" stroke="none"/>',
    gringotts: '<path d="M-7 6v-9h14v9zM-8-3l8-5 8 5z" fill="#efe6d0"/><path d="M-4 6v-7M0 6v-7M4 6v-7" stroke-width=".8"/><path d="M5-10c2-1 3 1 2 2" fill="none" stroke="#5a8a5a"/>',
    batalla: '<path d="M-6 6l12-12M6 6L-6-6" stroke-width="1.6"/><circle r="2.4" fill="#c0391f" stroke="none"/>',
    tren: '<rect x="-8" y="-4" width="12" height="8" rx="1" fill="#8b2630"/><rect x="4" y="-1" width="4" height="5" fill="#8b2630"/><path d="M-6-4v-3h3v3" fill="#2a1d14"/><circle cx="-5" cy="5" r="1.5" fill="#2a1d14"/><circle cx="1" cy="5" r="1.5" fill="#2a1d14"/>',
    lechuza: '<path d="M-4 6c-2-4-2-9 0-12 1-1 7-1 8 0 2 3 2 8 0 12z" fill="#d9c89c"/><circle cx="-1.6" cy="-3" r="1.3" fill="#fff"/><circle cx="1.6" cy="-3" r="1.3" fill="#fff"/>'
  };
  const symDefs = pre => Object.entries(SYM).map(([k, v]) => `<symbol id="${pre}${k}" viewBox="-9 -9 18 18" overflow="visible"><g stroke="${T}" stroke-width=".8" stroke-linejoin="round" stroke-linecap="round">${v}</g></symbol>`).join('');

  /* ---------------- regiones del viaje del Anillo ---------------- */
  const A = [];
  A.push({ id: 'comarca', n: 'La Comarca', sub: 'De Bolsón Cerrado a Bree', desde: 0, hasta: 215, semilla: 3,
    camino: [[0, 52, 250], [3, 66, 256], [10, 92, 262], [18, 128, 254], [30, 168, 262], [50, 186, 256], [70, 206, 250], [92, 228, 254], [115, 246, 258], [140, 286, 268], [160, 304, 300], [170, 316, 320], [190, 330, 292], [215, 342, 248]],
    lugares: [[0, 'Bolsón Cerrado', 'casaHobbit', 0, -12], [3, 'el Molino', 'molino', 0, 16], [10, 'Delagua', 'aldea', 0, 16], [18, 'Colinas Verdes', null, 0, -10], [30, 'Bosque de la Comarca', 'bosque', 0, 18], [70, 'Granja de Maggot', 'aldea', 0, -12], [115, 'Los Gamos', 'balsa', 6, 18], [140, 'el Bosque Viejo', null, 0, -14], [170, 'Quebradas de los Túmulos', 'tumulo', -4, 18], [215, 'Bree', 'posada', 0, -12]],
    dibujo() {
      let s = D.lavado('M0 160C60 150 150 170 236 176V480H0z', '#cfe0b0', .55) + D.rellenar([[0, 40, 230, 220], [0, 280, 230, 470]], 120, { campos: 1 }) + D.rellenar([[250, 40, 360, 190], [250, 360, 360, 470]], 50);
      s += D.lavado('M250 200c30-10 80 0 110 10v120c-40 10-80 10-110-10z', '#b9cf95', .35);
      s += D.lomas(100, 160, 225, 270, 18) + D.lomas(20, 90, 280, 360, 14) + D.lomas(290, 350, 300, 360, 10, '#c6d1a2');
      s += D.rio('M40 0C60 80 70 160 78 250S96 330 90 480', 3) + D.rio('M236 0C240 80 232 160 238 240S248 360 244 480', 6) + D.rio('M268 240c10 20 20 40 40 50', 2.5);
      s += `<ellipse cx="96" cy="270" rx="14" ry="6" fill="#c3d6d4"/>`;
      s += D.bosque(176, 268, 28, 16, 34, '#7ea35a') + D.bosque(290, 262, 34, 30, 70, '#5f8a44') + D.bosque(48, 236, 10, 8, 6, '#7ea35a') + D.bosque(120, 330, 22, 12, 14, '#8bb27a') + D.bosque(352, 228, 12, 10, 8, '#6f9a4c');
      s += `<path d="M254 190V320" stroke="#6f8a44" stroke-width="2" stroke-dasharray="2 2"/>`;
      s += D.camino('M40 238C90 232 150 226 236 216S300 222 342 236');
      s += `<path d="M52 250c-4-10 2-18 8-20" fill="none"/><circle cx="60" cy="234" r="6" fill="#6f9a4c"/>`;
      for (let k = 0; k < 6; k++) { const x = 306 + (k % 3) * 14, y = 316 + Math.floor(k / 3) * 14; s += `<path d="M${x - 6} ${y}c2-7 10-7 12 0z" fill="#b8c49a"/><path d="M${x} ${y - 5}v-5" stroke-width="1.4"/>`; }
      s += D.lb(120, 140, 'LA COMARCA', { sc: 1, s: 15, ls: 4 }) + D.lb(70, 308, 'Cuaderna del Oeste', { it: 1, s: 9, op: .7 }) + D.lb(236, 20, 'Brandivino', { it: 1, s: 9, r: 82 }) + D.lb(296, 228, 'Bosque Viejo', { it: 1, s: 9 }) + D.lb(326, 370, 'Quebradas', { it: 1, s: 9 }) + D.lb(268, 340, 'la Cerca Alta', { it: 1, s: 8, r: 90, op: .6 }) + D.lb(170, 220, 'el Camino del Este', { it: 1, s: 8, op: .6, r: -4 });
      return s;
    } });
  A.push({ id: 'eriador', n: 'Eriador', sub: 'De Bree a Rivendel', desde: 215, hasta: 735, semilla: 5,
    camino: [[215, 28, 250], [260, 62, 256], [300, 112, 270], [340, 150, 262], [385, 186, 246], [470, 214, 240], [560, 242, 246], [640, 276, 232], [700, 300, 250], [720, 318, 258], [735, 336, 236]],
    lugares: [[215, 'Bree', 'posada', 0, -12], [300, 'Los Pantanos de Moscagua', 'juncos', 0, 18], [385, 'La Cima de los Vientos', 'torre', 0, -14], [560, 'El Puente Último', 'puente', 0, 18], [640, 'Los trolls de piedra', 'trolls', 0, -12], [720, 'El Vado del Bruinen', 'vado', -4, 18], [735, 'Rivendel', 'elfo', -8, -14]],
    dibujo() {
      let s = D.lavado('M0 200c80-20 200-30 360-10v150c-140 20-260 10-360-10z', '#e3d7ae', .5) + D.rellenar([[0, 30, 230, 200], [0, 330, 300, 470], [250, 300, 340, 470]], 110, { arbol: '#9ab47a' });
      s += D.bosque(52, 236, 24, 14, 24, '#6f9a4c') + D.juncos(90, 140, 255, 290, 40) + `<ellipse cx="116" cy="278" rx="22" ry="6" fill="#c3d6d4" opacity=".7"/>`;
      s += D.lomas(170, 205, 160, 320, 26, '#d8c79a') + D.lomas(60, 330, 300, 400, 20);
      s += `<path d="M168 260c4-28 32-28 36 0z" fill="#cbb98a"/>`;
      s += D.rio('M246 0C238 90 250 160 242 250S236 400 250 480', 4) + D.rio('M318 0C322 100 312 180 318 258S330 400 320 480', 4);
      s += D.bosque(272, 236, 22, 18, 30, '#6f9a4c') + D.pinar(300, 150, 30, 20, 20, '#4f7a4a');
      s += D.montes([[D.linea(14, t => [356, 40 + t * 420]), 1, 9, 16]], { nieve: 1 });
      s += `<path d="M330 236c4-14 12-24 16-30" fill="none" stroke="#c3d6d4" stroke-width="3"/>`;
      s += D.camino('M10 250C90 260 150 262 190 250S300 240 330 236');
      s += D.lb(150, 120, 'ERIADOR', { sc: 1, s: 15, ls: 5 }) + D.lb(186, 340, 'Colinas de los Vientos', { it: 1, s: 8.5 }) + D.lb(120, 300, 'Moscagua', { it: 1, s: 8.5 }) + D.lb(246, 30, 'Fontegrís', { it: 1, s: 9, r: 86 }) + D.lb(318, 30, 'Sonorona', { it: 1, s: 9, r: 86 }) + D.lb(110, 420, 'las Tierras Solitarias', { it: 1, s: 9, op: .65 }) + D.lb(300, 196, 'Landas de Etten', { it: 1, s: 8, op: .7 });
      return s;
    } });
  A.push({ id: 'montanas', n: 'Las Montañas Nubladas', sub: 'De Rivendel a Moria', desde: 735, hasta: 1255, semilla: 7,
    camino: [[735, 92, 52], [850, 86, 160], [1000, 74, 290], [1060, 132, 318], [1100, 176, 322], [1140, 130, 352], [1170, 150, 396], [1215, 196, 408], [1255, 246, 414]],
    lugares: [[735, 'Rivendel', 'elfo', 0, -12], [1000, 'Acebeda', 'acebo', -6, 16], [1100, 'El paso del Caradhras', 'pico', 0, -16], [1170, 'Las Puertas de Durin', 'puerta', -8, 18], [1215, 'Las Minas de Moria', 'columnas', 0, 18], [1255, 'El Puente de Khazad-dûm', 'puenteK', 4, -12]],
    dibujo() {
      let s = D.lavado('M0 0h360v480H0z', '#e6dcc0', .35) + D.rellenar([[0, 80, 140, 470], [280, 200, 360, 400]], 90, { arbol: '#8aa86a' });
      s += D.rio('M92 0C96 40 90 80 96 120S80 200 78 260', 3) + `<path d="M80 40c10-2 20 0 24 6" fill="none" stroke="#c3d6d4" stroke-width="3"/>`;
      s += D.bosque(92, 50, 16, 10, 12, '#6f9a4c') + D.bosque(72, 286, 22, 14, 16, '#7a9a5a');
      for (let k = 0; k < 6; k++) { const x = 50 + k * 10, y = 300 + (k % 2) * 6; s += `<path d="M${x} ${y}v-8h2v8" fill="#d6cbb4"/>`; }
      s += `<path d="M150 404c-20 6-36 10-52 20" fill="none" stroke="#5f8aa0" stroke-width="1"/><ellipse cx="132" cy="412" rx="18" ry="7" fill="#5f7f86" opacity=".8"/>`;
      s += D.montes([[D.linea(18, t => [150 + t * 120 + Math.sin(t * 9) * 8, 40 + t * 330]), 4, 10, 20], [D.linea(10, t => [250 + t * 90, 70 + t * 40]), 2, 9, 16]], { nieve: 1, extra: [[176, 312, 20, 46], [214, 268, 14, 32]] });
      s += `<path d="M150 400C170 404 200 410 246 414" fill="none" stroke="#3a2816" stroke-width="1" stroke-dasharray="4 3" opacity=".7"/>`;
      for (let k = 0; k < 5; k++) s += `<path d="M${168 + k * 14} 420v-12" stroke-width="1.6" opacity=".6"/>`;
      s += `<ellipse cx="306" cy="440" rx="22" ry="8" fill="#6f8f96"/>` + D.lb(306, 462, 'el Espejo', { it: 1, s: 8.5 });
      s += D.lb(240, 30, 'MONTAÑAS NUBLADAS', { sc: 1, s: 11, ls: 3, r: 0 }) + D.lb(60, 230, 'Acebeda', { it: 1, s: 9 }) + D.lb(200, 380, 'Moria', { it: 1, s: 10, c: '#5a1c10' }) + D.lb(96, 20, 'Bruinen', { it: 1, s: 8.5 }) + D.lb(300, 410, 'Valle del Arroyo Sombrío', { it: 1, s: 8 });
      return s;
    } });
  A.push({ id: 'lorien', n: 'Lothlórien', sub: 'Del Valle del Arroyo Sombrío a las barcas', desde: 1255, hasta: 1580, semilla: 9,
    camino: [[1255, 42, 44], [1268, 66, 84], [1290, 96, 124], [1310, 150, 186], [1330, 170, 206], [1346, 194, 246], [1376, 228, 304], [1430, 254, 334], [1480, 276, 362], [1550, 298, 394], [1580, 316, 424]],
    lugares: [[1255, 'Puerta del Este', 'puerta', 10, -6], [1268, 'el Espejo', null, 10, 4], [1310, 'El Nimrodel', 'cascada', -10, 2], [1346, 'el vado de cuerdas', null, -8, 10], [1376, 'Cerin Amroth', 'mallorn', -10, 2], [1480, 'Caras Galadhon', 'mallorn', -10, 4], [1580, 'Las barcas', 'barca', -10, 4]],
    dibujo() {
      let s = D.lavado('M120 150C190 130 300 170 340 230V480H150C110 420 90 300 120 150z', '#e9d27a', .42) + D.lavado('M196 250C240 260 300 300 334 340V440C300 430 250 400 214 340z', '#f0d980', .5);
      s += D.rellenar([[0, 160, 110, 470], [0, 300, 140, 470]], 70, { arbol: '#9ab47a' });
      s += D.montes([[D.linea(9, t => [18 + t * 120, 18 + Math.sin(t * 6) * 6]), 2, 9, 18], [D.linea(5, t => [14, 40 + t * 90]), 1, 9, 18]], { nieve: 1 });
      s += `<ellipse cx="74" cy="96" rx="16" ry="7" fill="#5f7f86" opacity=".85"/>`;
      s += D.rio('M60 104C100 150 150 200 186 232S280 330 334 430', 4) + D.rio('M150 40C156 90 146 150 172 222', 2.5) + `<path d="M150 186l6 -4" stroke="#fff" stroke-width="2"/>`;
      s += D.rio('M340 0C330 80 346 160 336 240S344 380 334 480', 7);
      s += D.bosque(200, 210, 70, 40, 70, '#e3c25a', 1) + D.bosque(262, 360, 56, 70, 110, '#e3c25a') + D.bosque(150, 330, 40, 80, 50, '#d8b84e', 1);
      s += `<path d="M228 296c-6-10-2-18 0-20 2 2 6 10 0 20z" fill="#f6ebcf"/><circle cx="276" cy="362" r="16" fill="none" stroke="#9a7a2a" stroke-width=".8" stroke-dasharray="2 2"/>`;
      s += D.lb(190, 150, 'LOTHLÓRIEN', { sc: 1, s: 14, ls: 4 }) + D.lb(140, 30, 'Nimrodel', { it: 1, s: 8.5, r: 84 }) + D.lb(110, 168, 'Cauce de Plata', { it: 1, s: 8.5, r: 44 }) + D.lb(350, 120, 'Anduin', { it: 1, s: 9, r: 86 }) + D.lb(286, 420, 'el Naith', { it: 1, s: 9, op: .75 }) + D.lb(60, 70, 'Valle del Arroyo Sombrío', { it: 1, s: 7.5, a: 'start', op: .75 }) + D.lb(56, 260, 'los bosques del oeste', { it: 1, s: 8, op: .6 });
      return s;
    } });
  A.push({ id: 'anduin', n: 'El Río Grande', sub: 'De Lórien a Amon Hen', desde: 1580, hasta: 2107, semilla: 10,
    camino: [[1580, 300, 16], [1640, 288, 70], [1700, 258, 120], [1760, 238, 178], [1800, 232, 214], [1860, 224, 262], [1950, 208, 318], [1990, 198, 350], [2050, 180, 384], [2107, 160, 398]],
    lugares: [[1580, 'Las barcas', 'barca', 10, 2], [1640, 'Campo de Celebrant', null, -10, 2], [1760, 'Sarn Gebir', 'rocas', 10, 4], [1800, 'el porteo', null, -10, 4], [1950, 'Los Argonath', 'reyes', 12, -2], [2107, 'Amon Hen', 'asiento', -10, 6]],
    dibujo() {
      let s = D.lavado('M250 120C290 140 340 150 360 150V300C320 300 270 290 246 260z', '#c9a77a', .45) + D.lavado('M0 40C80 40 200 60 270 100L240 220C160 220 60 200 0 210z', '#cfe0b0', .5);
      s += D.rellenar([[0, 40, 230, 200], [260, 300, 360, 470]], 90, { arbol: '#9ab47a' }) + D.rellenar([[260, 140, 360, 290]], 30);
      s += D.rio('M304 0C300 40 292 70 270 104S240 160 236 200S226 280 214 320S200 350 192 362', 9);
      s += `<ellipse cx="190" cy="390" rx="20" ry="30" fill="#b6cfd3" stroke="#4f7c8c" stroke-width="1"/><path d="M190 372l4 10-4 12-4-12z" fill="#b8a37c" stroke-width=".8"/>`;
      s += `<path d="M190 420v20" stroke="#fff" stroke-width="10" opacity=".9"/><path d="M184 420c2 8 2 14 0 20M196 420c-2 8-2 14 0 20" fill="none" stroke="#4f7c8c" stroke-width=".7"/>` + D.rio('M190 440C184 460 176 470 168 480', 9);
      s += D.rocas(196, 280, 160, 200, 18) + D.rocas(150, 196, 260, 360, 18) + D.rocas(220, 290, 290, 370, 20);
      s += D.montes([[[[150, 400], [234, 396]], 1, 12, 22]], { luz: '#e6dcc0', sombra: '#bfae8a' });
      s += `<path d="M200 320v-14l2-3 2 3v14M214 320v-14l2-3 2 3v14" fill="#b9b3a3"/>`;
      s += D.bosque(50, 330, 44, 60, 80, '#5f8a44', 1) + D.lomas(30, 220, 60, 200, 30, '#d6e2b4');
      s += `<path d="M232 176h12M228 184h14M234 192h10" stroke="#fff" stroke-width="1.6"/>`;
      s += D.lb(120, 120, 'ROHAN', { sc: 1, s: 14, ls: 5, op: .6 }) + D.lb(310, 220, 'Tierras Pardas', { it: 1, s: 9 }) + D.lb(50, 410, 'Fangorn', { it: 1, s: 10 }) + D.lb(296, 38, 'Anduin', { it: 1, s: 9, r: 70, a: 'start' }) + D.lb(262, 336, 'Emyn Muil', { it: 1, s: 9 }) + D.lb(214, 392, 'Nen Hithoel', { it: 1, s: 7.5, a: 'start', op: .8 }) + D.lb(200, 452, 'Rauros', { it: 1, s: 8.5, a: 'start' }) + D.lb(244, 404, 'Amon Lhaw', { it: 1, s: 7, a: 'start', op: .7 }) + D.lb(90, 220, 'la Meseta', { it: 1, s: 8, op: .6 });
      return s;
    } });
  A.push({ id: 'muil', n: 'Emyn Muil y las Ciénagas', sub: 'De Amon Hen a la Puerta Negra', desde: 2107, hasta: 2400, semilla: 11,
    camino: [[2107, 28, 40], [2125, 66, 62], [2150, 104, 96], [2180, 138, 136], [2210, 172, 172], [2240, 198, 210], [2290, 226, 252], [2330, 248, 298], [2360, 268, 338], [2400, 296, 396]],
    lugares: [[2107, 'Amon Hen', 'asiento', 10, -4], [2180, 'Las Emyn Muil', 'rocas', 10, 2], [2210, 'el precipicio', null, -10, 4], [2290, 'Las Ciénagas de los Muertos', 'cienaga', -10, 8], [2360, 'Dagorlad', null, -10, 4], [2400, 'La Puerta Negra', 'verja', 0, -14]],
    dibujo() {
      let s = D.lavado('M180 210C240 200 320 220 360 240V330C300 330 230 320 190 290z', '#8a9a70', .45) + D.lavado('M220 320C280 320 340 330 360 340V420H230z', '#bdb08a', .45);
      s += D.rio('M52 0C58 60 48 120 56 200S50 360 58 480', 8) + D.rellenar([[0, 60, 40, 470]], 30, { arbol: '#9ab47a' });
      s += D.rocas(76, 200, 60, 190, 70) + `<path d="M120 196C150 186 190 180 214 188" fill="none" stroke-width="1.6"/><path d="M124 200l3-6M140 194l3-7M160 190l2-7M180 187l2-7M198 186l2-6" stroke-width=".7"/>`;
      s += D.juncos(190, 340, 220, 300, 80) + `<ellipse cx="250" cy="262" rx="40" ry="11" fill="#7f9284" opacity=".55"/><ellipse cx="310" cy="290" rx="34" ry="9" fill="#7f9284" opacity=".5"/>`;
      for (let k = 0; k < 14; k++) s += `<circle cx="${f(200 + rnd() * 140)}" cy="${f(236 + rnd() * 60)}" r="1.5" fill="#f3e9a0" stroke="none"/>`;
      for (let k = 0; k < 30; k++) s += `<circle cx="${f(230 + rnd() * 120)}" cy="${f(326 + rnd() * 80)}" r=".9" fill="#3a2816" stroke="none" opacity=".5"/>`;
      s += D.montes([[D.linea(10, t => [196 + t * 168, 436 + Math.sin(t * 7) * 4]), 2, 9, 18], [D.linea(4, t => [344, 360 + t * 60]), 1, 9, 18]], { luz: '#cfc2b0', sombra: '#8a7a6a' });
      s += `<path d="M282 404v-18h6v18M304 404v-18h6v18" fill="#3a3230"/><path d="M286 404h20" stroke-width="2"/>`;
      s += D.lb(132, 60, 'EMYN MUIL', { sc: 1, s: 12, ls: 3 }) + D.lb(270, 230, 'las Ciénagas', { it: 1, s: 9 }) + D.lb(300, 350, 'Dagorlad', { it: 1, s: 9, op: .8 }) + D.lb(40, 300, 'Anduin', { it: 1, s: 9, r: -86 }) + D.lb(240, 472, 'Ered Lithui', { it: 1, s: 8.5, op: .8 }) + D.lb(330, 470, 'MORDOR', { sc: 1, s: 10, ls: 2, c: '#6e2416' }) + D.lb(110, 250, 'las Tierras Pardas', { it: 1, s: 8, op: .55 });
      return s;
    } });
  A.push({ id: 'ithilien', n: 'Ithilien', sub: 'De la Puerta Negra a Cirith Ungol', desde: 2400, hasta: 2675, semilla: 12,
    camino: [[2400, 282, 34], [2450, 232, 82], [2500, 184, 140], [2520, 164, 172], [2545, 150, 212], [2560, 172, 262], [2600, 218, 300], [2620, 250, 330], [2645, 274, 362], [2675, 300, 404]],
    lugares: [[2400, 'La Puerta Negra', 'verja', -10, 4], [2500, 'Ithilien', null, 10, 0], [2545, 'Henneth Annûn', 'cascadaV', -10, 4], [2560, 'La Encrucijada', 'estatua', -10, 6], [2620, 'Minas Morgul', 'morgul', -10, 10], [2645, 'las escaleras', 'escalera', -10, 6], [2675, 'Cirith Ungol', 'arana', -10, 8]],
    dibujo() {
      let s = D.lavado('M60 60C140 50 250 80 300 120V300C230 320 120 320 70 300z', '#b9cf95', .5) + D.lavado('M230 300C260 320 290 330 320 340V380C290 380 250 360 230 330z', '#9fbf8a', .35);
      s += D.rio('M40 0C46 80 34 160 44 240S36 380 46 480', 8) + `<path d="M58 330l8 -2 4 6-8 3z" fill="#cfc2a4"/>`;
      s += D.bosque(150, 170, 80, 120, 150, '#6f9a4c') + D.bosque(200, 110, 50, 30, 40, '#7ea35a', 1);
      s += D.rio('M200 150C180 180 160 196 150 214', 2.5) + `<path d="M144 214l12 0" stroke="#fff" stroke-width="2.4"/>`;
      s += D.montes([[D.linea(22, t => [330 + Math.sin(t * 11) * 6, 20 + t * 300]), 2, 9, 18], [D.linea(7, t => [300 + t * 60, 420 + Math.sin(t * 5) * 6]), 2, 9, 18]], { luz: '#cfc2b0', sombra: '#8a7a6a' });
      s += `<path d="M172 262m-10 0h20M172 252v20" stroke="#a88a5c" stroke-width="1.6"/>` + `<path d="M220 300C250 316 300 330 340 330" fill="none" stroke="#7aa87a" stroke-width="2" opacity=".6"/>`;
      s += `<path d="M14 430l4-20 4-6 4 6 4 20z" fill="#e8e0d0"/><path d="M8 440h28" stroke-width="1"/>`;
      s += D.lb(140, 60, 'ITHILIEN', { sc: 1, s: 14, ls: 5 }) + D.lb(56, 120, 'Anduin', { it: 1, s: 9, r: 86 }) + D.lb(76, 346, 'Osgiliath', { it: 1, s: 8, a: 'start', op: .8 }) + D.lb(22, 458, 'Minas Tirith', { it: 1, s: 7.5, op: .75 }) + D.lb(344, 290, 'Ephel Dúath', { it: 1, s: 8.5, r: -86, op: .8 }) + D.lb(266, 316, 'valle de Morgul', { it: 1, s: 7.5, op: .75 }) + D.lb(250, 50, 'Morannon', { it: 1, s: 8, op: .7 });
      return s;
    } });
  A.push({ id: 'mordor', n: 'Mordor', sub: 'De Cirith Ungol al Monte del Destino', desde: 2675, hasta: 2865, semilla: 13,
    camino: [[2675, 40, 70], [2700, 66, 104], [2748, 96, 138], [2780, 140, 200], [2810, 186, 244], [2840, 230, 282], [2865, 270, 296]],
    lugares: [[2675, 'Cirith Ungol', 'arana', 10, -4], [2748, 'la torre', 'torre', 10, -2], [2780, 'Gorgoroth', 'ceniza', -10, 8], [2865, 'El Monte del Destino', 'volcan', 0, -18]],
    dibujo() {
      let s = D.lavado('M0 0h360v480H0z', '#6a4c40', .35) + D.lavado('M80 160C160 150 300 180 360 200V480H60z', '#4a3832', .35);
      s += D.montes([[D.linea(20, t => [18 + Math.sin(t * 9) * 5, 20 + t * 440]), 2, 9, 18], [D.linea(14, t => [40 + t * 320, 18]), 2, 9, 18]], { luz: '#b9a898', sombra: '#6a5a4c' });
      s += D.montes([[D.linea(8, t => [100 + t * 30, 150 + t * 40]), 1, 7, 12]], { luz: '#a89888', sombra: '#5a4a40' });
      for (let k = 0; k < 60; k++) s += `<circle cx="${f(70 + rnd() * 290)}" cy="${f(150 + rnd() * 320)}" r="${f(.6 + rnd() * 1.4)}" fill="#2a1c18" stroke="none" opacity=".55"/>`;
      s += `<path d="M234 312l26-46h22l26 46z" fill="#5e3426" stroke-width="1.2"/><path d="M262 266c-6-16 8-22 2-38M278 264c10-8 18-2 20-16" stroke="#e05a2a" stroke-width="2" fill="none"/><path d="M250 300c10 20 4 60 20 100" stroke="#c0391f" stroke-width="1.4" fill="none"/>`;
      s += `<path d="M314 200l3-70 5-8 5 8 3 70z" fill="#1e1816" stroke-width="1"/><ellipse cx="322" cy="118" rx="8" ry="4" fill="#ff7a2a" stroke="none"/>`;
      s += `<path d="M90 138v-22l4-6 4 6v22z" fill="#3a3230"/><path d="M36 66l8-4" stroke-width="1.4"/>`;
      s += D.lb(200, 430, 'MORDOR', { sc: 1, s: 16, ls: 6, c: '#f3e1c8', op: .9 }) + D.lb(200, 190, 'Gorgoroth', { it: 1, s: 10, c: '#f3e1c8', op: .85 }) + D.lb(322, 216, 'Barad-dûr', { it: 1, s: 8.5, c: '#f3e1c8', op: .9 }) + D.lb(140, 150, 'el Morgai', { it: 1, s: 8, c: '#f3e1c8', op: .8, r: 50 }) + D.lb(30, 300, 'Ephel Dúath', { it: 1, s: 8.5, r: -86, c: '#f3e1c8', op: .8 }) + D.lb(200, 44, 'Ered Lithui', { it: 1, s: 8.5, c: '#f3e1c8', op: .8 }) + D.lb(270, 330, 'Orodruin', { it: 1, s: 8.5, c: '#f3e1c8', op: .85 });
      return s;
    } });

  /* ---------------- regiones de los siete cursos ---------------- */
  // cada parada de la ruta se coloca en una región por su nombre
  const C = [];
  C.push({ id: 'whinging', n: 'Little Whinging', sub: 'Privet Drive y alrededores', semilla: 21,
    sitios: { 'Privet Drive, número 4': [150, 230, 'casa'], 'La cabaña en la roca': [300, 410, 'roca'], 'La visita de Dobby': [162, 238, 'casa'], 'Tía Marge infla': [140, 222, 'casa'], 'Los siete Potter': [156, 214, 'pottervarios'] },
    dibujo() {
      let s = D.lavado('M0 0h360v350c-60 10-120 0-200 20S40 380 0 360z', '#dfe2c6', .5);
      for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) { const x = 30 + c * 44 + (r % 2) * 12, y = 70 + r * 46; if (x > 330) continue; s += `<path d="M${x - 8} ${y}v-8l8-6 8 6v8z" fill="#efe6d0" stroke-width=".7"/><path d="M${x - 10} ${y + 6}h20" stroke-width=".5" opacity=".6"/>`; }
      s += `<path d="M20 120H340M20 210H340M20 300H340M100 40V330M230 40V330" stroke="#a88a5c" stroke-width="4" opacity=".25"/>`;
      s += `<path d="M110 236c20-14 60-14 80 0" fill="none" stroke="#a88a5c" stroke-width="5" opacity=".4"/>`;
      s += D.bosque(300, 150, 26, 18, 18, '#8bb27a') + `<path d="M286 160h28M290 160v-10M310 160v-10M288 150h24" stroke-width=".8"/>`;
      s += D.costa('M360 340C330 360 300 370 270 380S220 420 200 480H360z');
      s += `<path d="M290 416c4-14 16-18 24-10 6 8 4 12-2 14z" fill="#a8a294" stroke-width="1"/>`;
      for (let k = 0; k < 5; k++) s += `<path d="M${240 + k * 20} ${440 + (k % 2) * 10}c3-2 5 2 8 0" fill="none" stroke="#5f7f86" stroke-width=".7"/>`;
      s += D.lb(150, 30, 'LITTLE WHINGING', { hp: 1, s: 13, ls: 3 }) + D.lb(150, 262, 'Privet Drive', { hp: 1, it: 1, s: 10 }) + D.lb(300, 186, 'el parque', { hp: 1, it: 1, s: 9 }) + D.lb(70, 140, 'Magnolia Crescent', { hp: 1, it: 1, s: 8.5, op: .65 }) + D.lb(300, 460, 'el mar', { hp: 1, it: 1, s: 10, op: .7 }) + D.lb(60, 330, 'Surrey', { hp: 1, s: 11, op: .5 });
      return s;
    } });
  C.push({ id: 'londres', n: 'El Londres mágico', sub: 'Callejón Diagon, King\u2019s Cross y el Ministerio', semilla: 23,
    sitios: { 'El Callejón Diagon': [176, 262, 'callejon'], 'Andén nueve y tres cuartos': [210, 118, 'anden'], 'El autobús noctámbulo': [140, 236, 'bus'], 'Grimmauld Place, número 12': [96, 120, 'grimmauld'], 'El juicio en el Ministerio': [150, 352, 'ministerio'], 'El Departamento de Misterios': [164, 370, 'velo'], 'Gringotts y el dragón': [222, 282, 'gringotts'], 'Diecinueve años después': [222, 108, 'tren'] },
    dibujo() {
      let s = D.lavado('M0 0h360v480H0z', '#e8dcc2', .4);
      s += `<path d="M0 410C80 380 120 430 200 400S300 330 360 350V480H0z" fill="#c3d6d4" stroke="none"/><path d="M0 410C80 380 120 430 200 400S300 330 360 350" fill="none" stroke-width="1.1"/>`;
      for (let k = 0; k < 70; k++) { const x = 10 + rnd() * 340, y = 30 + rnd() * 340; if (y > 380 - x * .1) continue; s += `<rect x="${f(x)}" y="${f(y)}" width="${f(6 + rnd() * 8)}" height="${f(5 + rnd() * 6)}" fill="#e2d4b4" stroke-width=".5"/>`; }
      s += `<path d="M10 180C120 170 200 200 350 190M130 20C140 120 150 260 160 360M250 20C240 140 230 280 250 380M30 300C120 290 220 320 340 300" stroke="#b39a74" stroke-width="5" fill="none" opacity=".35"/>`;
      s += `<path d="M150 246c8 4 20 10 26 16s14 14 40 20" fill="none" stroke="#8b2630" stroke-width="2.4" stroke-dasharray="3 2"/>`;
      s += `<path d="M180 100h70v30h-70z" fill="#d9c8a0" stroke-width="1"/><path d="M190 130V104M205 130V104M220 130V104M235 130V104" stroke-width=".6"/>`;
      s += D.lb(180, 26, 'LONDRES', { hp: 1, s: 14, ls: 4 }) + D.lb(215, 92, 'King\u2019s Cross', { hp: 1, it: 1, s: 9.5 }) + D.lb(110, 444, 'el Támesis', { hp: 1, it: 1, s: 10 }) + D.lb(150, 330, 'Whitehall', { hp: 1, it: 1, s: 8.5, op: .7 }) + D.lb(120, 222, 'Charing Cross Road', { hp: 1, it: 1, s: 8.5, op: .7, r: -8 });
      return s;
    } });
  C.push({ id: 'hogwarts', n: 'Hogwarts y sus terrenos', sub: 'El castillo, el lago, el bosque y Hogsmeade', semilla: 25,
    sitios: { 'El Sombrero Seleccionador': [188, 160, 'sombrero'], 'La primera clase de vuelo': [242, 226, 'escoba'], 'El espejo de Oesed': [168, 138, 'espejo'], 'La piedra filosofal': [214, 134, 'piedra'], 'El Sauce Boxeador': [262, 250, 'sauce'], 'El club de duelo': [178, 176, 'varitas'], 'El baño de Myrtle': [206, 172, 'lavabo'], 'El diario de Tom Ryddle': [154, 168, 'diario'], 'La Cámara de los Secretos': [196, 196, 'serpiente'], 'Los dementores': [318, 420, 'dementor'], 'Hogsmeade': [320, 372, 'hogsmeade'], 'Buckbeak, el hipogrifo': [104, 236, 'hipogrifo'], 'La Casa de los Gritos': [338, 330, 'gritos'], 'El giratiempo': [228, 118, 'reloj'], 'El Cáliz de Fuego': [196, 148, 'copa'], 'La primera prueba: el dragón': [90, 196, 'dragon'], 'El baile de Navidad': [184, 150, 'baile'], 'La segunda prueba: el lago': [170, 300, 'lago'], 'Umbridge': [216, 160, 'pluma'], 'La Sala de los Menesteres': [232, 148, 'sala'], 'Los thestrals': [58, 150, 'thestral'], 'El profesor Slughorn': [164, 188, 'caldero'], 'El libro del Príncipe Mestizo': [150, 150, 'libro'], 'El pensadero': [222, 128, 'pensadero'], 'Los horrocruxes': [236, 136, 'guardapelo'], 'La Torre de Astronomía': [244, 110, 'torreA'], 'La batalla de Hogwarts': [200, 214, 'batalla'], 'El laberinto y el cementerio': [300, 168, 'laberinto'] },
    dibujo() {
      let s = D.lavado('M0 0h360v480H0z', '#dfe2c0', .35);
      s += D.pinar(60, 150, 60, 110, 110, '#3f6b3a');
      s += D.montes([[D.linea(10, t => [20 + t * 320, 40]), 2, 10, 18]], { nieve: 1, luz: '#e6e0d0', sombra: '#b9b0a0' });
      s += `<path d="M90 280c20-40 160-50 200-10s-10 80-100 80-120-30-100-70z" fill="#a9c3c8" stroke-width="1.2"/><path d="M100 290c30-20 140-20 170 4" fill="none" stroke-width=".5" opacity=".5"/>`;
      s += `<path d="M140 210V140h8v-14l5-10 5 10v14h12v-28l6-14 6 14v28h10v-22l5-12 5 12v22h12v-36l7-16 7 16v36h8v-14l5-10 5 10v14h8v70z" fill="#d6ccb4" stroke-width="1"/>`;
      s += `<path d="M150 210v-20h12v20M196 210v-24h16v24" fill="#b9ad94" stroke-width=".6"/>`;
      for (let k = 0; k < 12; k++) s += `<rect x="${150 + k * 8}" y="${170 + (k % 3) * 10}" width="2" height="3" fill="#e8c45a" stroke="none"/>`;
      s += `<path d="M112 220l8-6 8 6v8h-16z" fill="#c9a07a"/><path d="M124 214v-6h3v4" fill="none"/>`;
      s += `<ellipse cx="300" cy="168" rx="34" ry="18" fill="#bcd3a0" stroke-width="1"/><path d="M272 168v-14M276 168v-12M324 168v-14M328 168v-12" stroke-width="1"/><circle cx="272" cy="152" r="2" fill="none"/><circle cx="324" cy="152" r="2" fill="none"/>`;
      s += `<path d="M228 220h30v12h-30z" fill="#e8f0e0" stroke-width=".8"/><path d="M232 220v12M240 220v12M248 220v12" stroke-width=".4"/>`;
      s += `<path d="M300 470C306 430 320 400 318 380M290 360c20-10 50-10 66 0" fill="none" stroke="#5a3a22" stroke-width="1" stroke-dasharray="5 3"/>`;
      for (let k = 0; k < 8; k++) { const x = 300 + (k % 4) * 14, y = 362 + Math.floor(k / 4) * 16; s += `<path d="M${x - 5} ${y}v-6l5-4 5 4v6z" fill="#f4f4f0" stroke-width=".6"/>`; }
      s += D.lb(196, 98, 'HOGWARTS', { hp: 1, s: 14, ls: 4 }) + D.lb(56, 268, 'el Bosque Prohibido', { hp: 1, it: 1, s: 9 }) + D.lb(190, 330, 'el lago negro', { hp: 1, it: 1, s: 10 }) + D.lb(300, 200, 'campo de Quidditch', { hp: 1, it: 1, s: 8.5 }) + D.lb(330, 410, 'Hogsmeade', { hp: 1, it: 1, s: 9.5 }) + D.lb(120, 248, 'la cabaña de Hagrid', { hp: 1, it: 1, s: 8, op: .8 }) + D.lb(310, 470, 'la estación', { hp: 1, it: 1, s: 8, op: .8 });
      return s;
    } });
  C.push({ id: 'campo', n: 'Más allá del castillo', sub: 'La Madriguera, el Valle de Godric y otros lugares', semilla: 27,
    sitios: { 'La Madriguera': [120, 200, 'madriguera'], 'El Mundial de Quidditch': [230, 110, 'tienda'], 'El laberinto y el cementerio': [270, 230, 'lapida'], 'La cueva': [40, 330, 'cueva'], 'El Valle de Godric': [190, 300, 'iglesia'], 'Las Reliquias de la Muerte': [96, 236, 'reliquias'], 'El Refugio': [70, 410, 'refugio'] },
    dibujo() {
      let s = D.lavado('M60 0h300v480H60c20-80-30-140 0-240S40 60 60 0z', '#d7e2b8', .5);
      s += D.costa('M60 0C40 60 80 120 50 200S30 300 70 360 40 440 60 480H0V0z');
      s += D.lomas(80, 340, 60, 460, 50, '#c8d6a0') + D.bosque(150, 160, 30, 18, 26, '#6f9a4c') + D.bosque(300, 380, 40, 30, 40, '#5f8a44') + D.pinar(300, 80, 40, 20, 20, '#4f7a4a');
      s += D.rio('M360 260C300 270 250 250 200 270S120 320 70 330', 3);
      s += `<path d="M30 320c4-20 20-24 30-12" fill="#8a8278" stroke-width="1"/>`;
      s += D.lb(200, 30, 'LA INGLATERRA MÁGICA', { hp: 1, s: 12, ls: 3 }) + D.lb(120, 176, 'Ottery St Catchpole', { hp: 1, it: 1, s: 8.5 }) + D.lb(270, 254, 'Pequeño Hangleton', { hp: 1, it: 1, s: 8.5 }) + D.lb(30, 450, 'el mar', { hp: 1, it: 1, s: 10, op: .7 });
      return s;
    } });

  // región de cada parada de los cursos: la primera región cuyo diccionario tiene su nombre
  const regionDeHito = (ruta, i) => { const n = ruta.hitos[i].nombre; const idx = C.findIndex(r => r.sitios[n]); return idx < 0 ? 2 : idx; };

  LS.ATLAS = { anillo: A, cursos: C };

  /* ---------------- el mundo ---------------- */
  function mundoAnillo() {
    semilla(1);
    let s = D.costa('M0 0H34C30 40 44 70 38 104 32 132 22 150 30 176 36 192 62 196 64 206 56 214 34 210 28 230 22 262 40 290 34 330 28 372 12 400 20 440 28 480H0Z');
    s += D.rio('M118 150C116 190 124 220 118 250S112 290 116 320', 2.5) + D.rio('M298 18c-4 60 8 130 0 200-6 60 6 140 2 210-2 40 10 52 4 66', 5) + D.rio('M306 494c-12 30-40 46-60 70', 5);
    s += D.montes([[D.linea(40, t => [252 + Math.sin(t * 13) * 6, 30 + t * 380]), 2, 7, 13], [D.linea(16, t => [54 + Math.sin(t * 9) * 3, 100 + t * 200]), 1, 5, 9], [D.linea(12, t => [168 + t * 128, 440 + Math.sin(t * 8) * 4]), 2, 6, 11], [D.linea(5, t => [338 + t * 20, 412]), 1, 5, 9], [D.linea(8, t => [330, 420 + t * 56]), 1, 5, 9]], { nieve: 1 });
    s += D.bosque(338, 180, 30, 110, 120, '#a9b98a', 1) + D.bosque(126, 244, 12, 8, 10, '#8bb27a', 1) + D.bosque(286, 362, 12, 12, 20, '#e3c25a', 1) + D.bosque(256, 460, 14, 8, 12, '#8bb27a', 1);
    s += `<path d="M352 470l9-14h6l9 14z" fill="#5e3426"/>`;
    s += D.lb(96, 132, 'ERIADOR', { sc: 1, s: 14, ls: 4 }) + D.lb(336, 190, 'Bosque Negro', { sc: 1, s: 11, ls: 2, r: -82 }) + D.lb(196, 420, 'ROHAN', { sc: 1, s: 13, ls: 4 }) + D.lb(214, 472, 'GONDOR', { sc: 1, s: 12, ls: 4 }) + D.lb(350, 404, 'MORDOR', { sc: 1, s: 11, ls: 2, c: '#6e2416' }) + D.lb(36, 430, 'el Gran Mar', { it: 1, s: 11, r: -78 });
    return { dibujo: s, camino: [[0, 92, 228], [215, 150, 236], [385, 190, 226], [735, 240, 212], [1000, 236, 290], [1170, 246, 322], [1255, 264, 334], [1480, 286, 362], [1950, 302, 400], [2107, 300, 416], [2290, 334, 420], [2400, 338, 414], [2500, 318, 440], [2620, 330, 456], [2865, 364, 462]],
      zonas: [[0, 0, 'comarca', 96, 254], [1, 215, 'eriador', 190, 196], [2, 735, 'montanas', 228, 300], [3, 1255, 'lorien', 266, 350], [4, 1580, 'anduin', 276, 400], [5, 2107, 'muil', 324, 392], [6, 2400, 'ithilien', 294, 458], [7, 2675, 'mordor', 346, 464]] };
  }
  function mundoCursos() {
    semilla(2);
    const gb = 'M55 15 122 12 136 13 134 23 106 53 87 72 127 60 181 62 190 71 177 89 161 112 140 124 156 134 131 150 160 148 181 160 204 199 239 225 261 244 269 271 279 294 269 306 286 303 319 304 338 327 318 355 290 375 286 380 325 384 320 396 306 407 275 417 259 412 218 414 181 418 162 427 122 423 112 443 91 435 46 456 25 450 34 443 74 402 119 393 151 380 131 378 99 371 42 358 69 347 93 331 97 316 65 311 88 291 76 280 113 286 139 280 136 259 143 246 130 245 112 225 130 204 80 207 61 217 50 199 70 175 59 153 42 168 21 184 34 153 35 127 4 111 20 97 25 83 21 66 48 51 42 31 55 15z';
    let s = `<rect width="360" height="480" fill="#c9d8d4" opacity=".55" stroke="none"/><path d="${gb}" fill="#e4e2c4" stroke-width="1.2"/><path d="${gb}" fill="none" stroke-width=".5" stroke-dasharray="4 3" transform="translate(-6 0)" opacity=".5"/>`;
    s += `<path d="${gb}" fill="#c9d8d4" stroke="none" transform="translate(0 0)" opacity="0"/>` + D.montes([[D.linea(9, t => [44 + t * 110, 90 + Math.sin(t * 5) * 10]), 2, 7, 12], [D.linea(5, t => [150 + t * 30, 250 + t * 30]), 1, 5, 8], [D.linea(4, t => [98 + t * 10, 340 + t * 30]), 1, 5, 8]], { nieve: 1 });
    s += D.bosque(200, 330, 30, 20, 30, '#8bb27a', 1) + D.lomas(150, 300, 290, 420, 30);
    s += `<polyline points="262,374 214,306 185,224 139,168 97,128 80,102" fill="none" stroke="#5a3a22" stroke-width="1.4" stroke-dasharray="6 3"/>`;
    s += D.lb(220, 466, 'el Canal', { hp: 1, it: 1, s: 10, op: .6 }) + D.lb(24, 300, 'el mar de Irlanda', { hp: 1, it: 1, s: 9.5, op: .6, r: -80 }) + D.lb(300, 160, 'el mar del Norte', { hp: 1, it: 1, s: 10, op: .6 }) + D.lb(200, 268, 'el Expreso', { hp: 1, it: 1, s: 9, r: -60, op: .8 }) + D.lb(110, 40, 'ESCOCIA', { hp: 1, s: 11, ls: 3, op: .7 }) + D.lb(240, 340, 'INGLATERRA', { hp: 1, s: 11, ls: 3, op: .6 }) + D.lb(70, 360, 'Gales', { hp: 1, s: 10, op: .6 });
    return { dibujo: s, zonas: [[0, 'whinging', 244, 394, 1], [1, 'londres', 264, 370, 1], [2, 'hogwarts', 80, 102, 1], [3, 'campo', 132, 412, 0]] };
  }

  /* ---------------- dibujo de una región ---------------- */
  const cache = {};
  function fondo(key, fn, sem) { if (!cache[key]) { semilla(sem || 1); cache[key] = fn(); } return cache[key]; }
  const enCamino = (cam, km) => {
    if (km <= cam[0][0]) return { x: cam[0][1], y: cam[0][2], i: 0 };
    for (let i = 1; i < cam.length; i++) if (km <= cam[i][0]) { const [a, x0, y0] = cam[i - 1], [b, x1, y1] = cam[i]; const t = b > a ? (km - a) / (b - a) : 1; return { x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t, i }; }
    const z = cam[cam.length - 1]; return { x: z[1], y: z[2], i: cam.length };
  };
  const largo = pts => { let l = 0; for (let i = 1; i < pts.length; i++) l += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return l; };
  const tramoHasta = (cam, km) => { const p = []; for (const [k, x, y] of cam) { if (k <= km) p.push([x, y]); else break; } const e = enCamino(cam, km); if (km > cam[0][0] && km < cam[cam.length - 1][0]) p.push([e.x, e.y]); return p; };
  const huellasDe = (pts, n, col) => {
    let s = '', resto = 0; const L = []; for (let i = pts.length - 1; i > 0 && L.length < n; i--) {
      const [x1, y1] = pts[i], [x0, y0] = pts[i - 1], d = Math.hypot(x1 - x0, y1 - y0); if (d < .1) continue;
      for (let t = resto; t < d && L.length < n; t += 9) { const k = t / d; L.push([x1 + (x0 - x1) * k, y1 + (y0 - y1) * k, Math.atan2(y1 - y0, x1 - x0)]); }
      resto = 0;
    }
    L.forEach(([x, y, a], i) => { const lado = i % 2 ? 2.2 : -2.2, nx = -Math.sin(a) * lado, ny = Math.cos(a) * lado; s += `<ellipse cx="${f(x + nx)}" cy="${f(y + ny)}" rx="1.4" ry="2.4" transform="rotate(${f(a * 180 / Math.PI + 90)} ${f(x + nx)} ${f(y + ny)})" fill="${col}" opacity="${f(1 - i / (n + 2))}" stroke="none"/>`; });
    return s;
  };
  const defs = (id, hp) => `<defs>${symDefs('at-')}
      <filter id="${id}pl" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="1.6"/></filter>
      <filter id="${id}pa" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="3"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .33  0 0 0 0 .18  0 0 0 .16 0"/></filter>
      <filter id="${id}ma" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .40  0 0 0 0 .2  0 0 0 .45 -.12"/></filter>
      <filter id="${id}br" filterUnits="userSpaceOnUse" x="-60" y="-60" width="${W + 120}" height="${H + 120}"><feGaussianBlur stdDeviation="14"/></filter>
      <filter id="${id}ra" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="4" seed="2"/><feColorMatrix values="0 0 0 0 .78  0 0 0 0 .69  0 0 0 0 .52  0 0 0 0 1"/></filter>
      <radialGradient id="${id}vi" cx=".5" cy=".46" r=".74"><stop offset=".6" stop-color="#6b4a22" stop-opacity="0"/><stop offset="1" stop-color="#6b4a22" stop-opacity="${hp ? .45 : .35}"/></radialGradient></defs>`;
  const papel = (id, hp) => `<rect width="${W}" height="${H}" fill="${hp ? '#ead8b0' : '#eedfbd'}"/><rect width="${W}" height="${H}" filter="url(#${id}ma)"/>`;
  const acabado = id => `<rect width="${W}" height="${H}" fill="url(#${id}vi)" pointer-events="none"/><rect width="${W}" height="${H}" filter="url(#${id}pa)" pointer-events="none" opacity=".7"/>`;
  const marca = (x, y, nombre, km, hp) => {
    const t = `${esc(nombre)}${km != null ? ' · km ' + Math.round(km).toLocaleString('es-ES') : ''}`, w = Math.max(54, t.length * 5.2 + 16);
    const bx = Math.max(4 - x, Math.min(W - 4 - x - w, -w / 2)), tx = Math.max(bx + 8, Math.min(bx + w - 8, 0));
    return `<g class="atl-marca" transform="translate(${f(x)} ${f(y)})"><path d="M${f(tx - 5)} -24L0 -12L${f(tx + 5)} -24z" fill="#f5ead0" stroke="${T}" stroke-width=".9"/><rect x="${f(bx)}" y="-40" width="${f(w)}" height="16" rx="2" fill="#f5ead0" stroke="${T}" stroke-width=".9"/><path d="M${f(tx - 4.4)} -24.4h8.8" stroke="#f5ead0" stroke-width="1.6"/><text x="${f(bx + w / 2)}" y="-28.5" font-size="9.5" text-anchor="middle" font-family="${hp ? "'IM Fell English'" : "'Almendra SC'"}, Georgia, serif" ${hp ? 'font-style="italic"' : ''} fill="${T}">${t}</text><circle r="9" fill="#f5ead0" stroke="#8c2a1a" stroke-width="2"/><circle r="3.2" fill="#8c2a1a"/></g>`;
  };
  const etiqueta = (x, y, t, a, hp, fuerte) => `<text x="${f(x)}" y="${f(y)}" font-size="${fuerte ? 10 : 9}" font-family="${hp ? "'IM Fell English'" : "'Almendra'"}, Georgia, serif" ${hp ? 'font-style="italic"' : ''} ${fuerte ? 'font-weight="700"' : ''} fill="#2e1f10" text-anchor="${a || 'middle'}" paint-order="stroke" stroke="${hp ? '#ead8b0' : '#eedfbd'}" stroke-width="2.6" stroke-linejoin="round">${esc(t)}</text>`;

  // región del Anillo
  function svgRegionAnillo(reg, prog, o) {
    const id = 'at' + reg.id, cam = reg.camino;
    const hecho = tramoHasta(cam, Math.min(prog, reg.hasta)), todo = cam.map(c => [c[1], c[2]]);
    const pos = enCamino(cam, Math.max(reg.desde, Math.min(prog, reg.hasta))), aqui = prog >= reg.desde && prog < reg.hasta;
    const Lt = largo(todo), Lh = largo(hecho);
    const desde = o.desdeKm != null ? largo(tramoHasta(cam, Math.max(reg.desde, Math.min(o.desdeKm, reg.hasta)))) : Lh;
    let s = defs(id) + papel(id) + `<g stroke="${T}" stroke-linejoin="round" stroke-linecap="round" filter="url(#${id}pl)">${fondo('A' + reg.id, reg.dibujo, reg.semilla)}</g>`;
    s += `<polyline points="${todo.map(p => p.join(',')).join(' ')}" fill="none" stroke="${T}" stroke-width="1.1" stroke-dasharray="1.5 4" opacity=".5"/>`;
    s += `<polyline class="atl-trazo" data-a="${f(1 - desde / Lt)}" data-b="${f(1 - Lh / Lt)}" points="${todo.map(p => p.join(',')).join(' ')}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${f(1 - desde / Lt)}" fill="none" stroke="#8c2a1a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    reg.lugares.forEach(([km, n, sym, dx, dy]) => {
      const p = enCamino(cam, km), ok = km <= prog + 1e-9, sig = !ok && reg.lugares.find(l => l[0] > prog) && reg.lugares.find(l => l[0] > prog)[0] === km;
      if (sym) s += `<use href="#at-${sym}" x="${f(p.x - 8)}" y="${f(p.y - 8)}" width="16" height="16"/>`;
      else s += `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="2.4" fill="${ok ? '#8c2a1a' : '#eedfbd'}" stroke="${T}" stroke-width=".9"/>`;
      s += etiqueta(p.x + (dx || 0), p.y + (dy || 0), n, dx > 4 ? 'start' : dx < -4 ? 'end' : 'middle', false, sig);
    });
    // niebla: lo que aún no has pisado
    const rev = tramoHasta(cam, Math.max(reg.desde + .01, Math.min(prog, reg.hasta)));
    s += `<mask id="${id}ni"><rect width="${W}" height="${H}" fill="#fff"/><polyline class="atl-niebla" data-a="${f(1 - desde / Lt)}" data-b="${f(1 - Lh / Lt)}" points="${todo.map(p => p.join(',')).join(' ')}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${f(1 - desde / Lt)}" fill="none" stroke="#000" stroke-width="130" stroke-linecap="round" stroke-linejoin="round" filter="url(#${id}br)"/><circle cx="${todo[0][0]}" cy="${todo[0][1]}" r="56" fill="#000" filter="url(#${id}br)"/>${prog >= reg.hasta ? `<rect width="${W}" height="${H}" fill="#000"/>` : ''}</mask>`;
    s += `<g mask="url(#${id}ni)" pointer-events="none"><rect width="${W}" height="${H}" fill="#e3d3ae" opacity=".62"/><rect width="${W}" height="${H}" filter="url(#${id}ra)" opacity=".22"/>${prog < reg.desde + (reg.hasta - reg.desde) * .6 ? `<text x="${W / 2}" y="${H - 40}" text-anchor="middle" font-family="'Almendra', Georgia, serif" font-style="italic" font-size="13" fill="#4f3a1f" opacity=".85">Tierras por descubrir</text>` : ''}</g>`;
    if (aqui) s += huellasDe(rev, 9, '#5a1c10') + marca(pos.x, pos.y, o.nombre, prog);
    return `<svg class="atlas-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mapa de ${esc(reg.n)}">${s}${acabado(id)}</svg>`;
  }
  // región de los cursos: las paradas son sellos; las huellas unen las que has visitado
  function svgRegionCursos(reg, ri, ruta, prog, o) {
    const id = 'ac' + reg.id; let s = defs(id, 1) + papel(id, 1) + `<g stroke="#5a3a22" stroke-linejoin="round" stroke-linecap="round" filter="url(#${id}pl)">${fondo('C' + reg.id, reg.dibujo, reg.semilla)}</g>`;
    const mios = ruta.hitos.map((h, i) => ({ h, i })).filter(z => regionDeHito(ruta, z.i) === ri);
    const idx = ruta.hitos.reduce((a, h, i) => h.km <= prog + 1e-9 ? i : a, 0);
    const visit = mios.filter(z => z.i <= idx), sigI = idx + 1;
    // huellas entre paradas visitadas consecutivas de esta región
    let trazo = [];
    visit.forEach(z => { const p = reg.sitios[z.h.nombre]; trazo.push([p[0], p[1]]); });
    if (trazo.length > 1) s += `<polyline points="${trazo.map(p => p.join(',')).join(' ')}" fill="none" stroke="#5a3a22" stroke-width=".8" stroke-dasharray="1 4" opacity=".55"/>` + huellasDe(trazo, Math.min(40, trazo.length * 6), '#3b2414');
    const rev = [];
    mios.forEach(z => {
      const [x, y, sym] = reg.sitios[z.h.nombre], ok = z.i <= idx, sig = z.i === sigI;
      if (ok || sig) rev.push([x, y]);
      s += `<g opacity="${ok ? 1 : sig ? .9 : .5}"><use href="#at-${sym}" x="${x - 8}" y="${y - 8}" width="16" height="16"/>${ok ? `<circle cx="${x + 7}" cy="${y + 6}" r="3" fill="#8c2a1a" stroke="#5a1c10" stroke-width=".6"/>` : ''}</g>`;
      if (z.i === idx || sig) s += etiqueta(x, y + (sig ? -12 : 18), z.h.nombre, 'middle', true, sig);
    });
    s += `<mask id="${id}ni"><rect width="${W}" height="${H}" fill="#fff"/>${rev.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="64" fill="#000" filter="url(#${id}br)"/>`).join('')}${visit.length > 3 ? `<rect width="${W}" height="${H}" fill="#000" opacity=".5"/>` : ''}</mask>`;
    s += `<g mask="url(#${id}ni)" pointer-events="none"><rect width="${W}" height="${H}" fill="#e0cca2" opacity=".6"/><rect width="${W}" height="${H}" filter="url(#${id}ra)" opacity=".2"/></g>`;
    const actual = ruta.hitos[idx];
    if (regionDeHito(ruta, idx) === ri) { const [x, y] = reg.sitios[actual.nombre]; s += marca(x, y, o.nombre, null, true); }
    return `<svg class="atlas-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mapa de ${esc(reg.n)}">${s}${acabado(id)}</svg>`;
  }
  function svgMundo(ruta, prog, o) {
    const hp = ruta.id === 'cursos', id = hp ? 'mwc' : 'mwa';
    const M = hp ? fondo('Mc', mundoCursos, 2) : fondo('Ma', mundoAnillo, 1);
    let s = defs(id, hp) + papel(id, hp) + `<g stroke="${hp ? '#5a3a22' : T}" stroke-linejoin="round" stroke-linecap="round" filter="url(#${id}pl)">${M.dibujo}</g>`;
    if (!hp) {
      const todo = M.camino.map(c => [c[1], c[2]]), Lt = largo(todo), Lh = largo(tramoHasta(M.camino, prog)), pos = enCamino(M.camino, prog);
      s += `<polyline points="${todo.map(p => p.join(',')).join(' ')}" fill="none" stroke="${T}" stroke-width="1" stroke-dasharray="1.5 4" opacity=".5"/><polyline points="${todo.map(p => p.join(',')).join(' ')}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${f(1 - Lh / Lt)}" fill="none" stroke="#8c2a1a" stroke-width="2.4" stroke-linecap="round"/>`;
      M.zonas.forEach(([ri, km, rid, x, y]) => { const ok = prog >= km; s += `<g class="atl-zona" data-reg="${ri}"><circle cx="${x}" cy="${y}" r="11" fill="${ok ? '#f5ead0' : '#e2d3b0'}" stroke="${ok ? '#8c2a1a' : T}" stroke-width="${ok ? 1.6 : .8}" opacity="${ok ? 1 : .7}"/><text x="${x}" y="${y + 3.5}" text-anchor="middle" font-family="'Almendra SC', Georgia, serif" font-size="10" fill="${T}">${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][ri]}</text></g>`; });
      s += marca(pos.x, pos.y, o.nombre, prog);
    } else {
      M.zonas.forEach(([ri, rid, x, y, der]) => { const n = C[ri].n; const tiene = ruta.hitos.some((h, i) => h.km <= prog + 1e-9 && regionDeHito(ruta, i) === ri); s += `<g><circle cx="${x}" cy="${y}" r="10" fill="${tiene ? '#f5ead0' : '#e2d3b0'}" stroke="${tiene ? '#8c2a1a' : '#5a3a22'}" stroke-width="${tiene ? 1.6 : .8}"/><text x="${x}" y="${y + 3.5}" text-anchor="middle" font-family="'IM Fell English', Georgia, serif" font-size="10" fill="#3b2414">${ri + 1}</text>${etiqueta(x + (der ? 14 : -14), y + (ri === 2 ? 18 : 4), n, der ? 'start' : 'end', true)}</g>`; });
      const idx = ruta.hitos.reduce((a, h, i) => h.km <= prog + 1e-9 ? i : a, 0), z = M.zonas[regionDeHito(ruta, idx)];
      s += marca(z[2], z[3] - 6, o.nombre, null, true);
    }
    s += `<g transform="translate(${W - 34} 44)" stroke="${T}" stroke-width=".8"><circle r="18" fill="none"/><path d="M0-26l4 22h-8zM0 26l4-22h-8z" fill="#f3e7cb"/><path d="M0-26l4 22h-4z" fill="#8c2a1a"/><path d="M-26 0l22 4v-8zM26 0l-22 4v-8z" fill="#f3e7cb"/><text y="-29" font-size="9" text-anchor="middle" stroke="none" fill="${T}" font-family="'Almendra SC', Georgia, serif">N</text></g>`;
    s += `<g transform="translate(12 12)"><rect width="150" height="34" fill="#f3e7cb" stroke="${T}" stroke-width=".9"/><rect x="3" y="3" width="144" height="28" fill="none" stroke="${T}" stroke-width=".5"/><text x="75" y="21" text-anchor="middle" font-family="${hp ? "'Cinzel Decorative', 'Cinzel'" : "'Uncial Antiqua'"}, Georgia, serif" font-size="${hp ? 12 : 14}" fill="${T}">${hp ? 'El mundo mágico' : 'La Tierra Media'}</text></g>`;
    return `<svg class="atlas-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mapa general del viaje">${s}${acabado(id)}</svg>`;
  }

  /* ---------------- el atlas completo ---------------- */
  LS.tieneAtlas = ruta => !!(ruta && LS.ATLAS[ruta.id]);
  LS.regionActual = function (ruta, prog) {
    const R = LS.ATLAS[ruta.id]; if (!R) return 0;
    if (ruta.id === 'cursos') { const idx = ruta.hitos.reduce((a, h, i) => h.km <= prog + 1e-9 ? i : a, 0); return regionDeHito(ruta, idx); }
    let r = 0; R.forEach((g, i) => { if (prog >= g.desde) r = i; }); return r;
  };
  LS.atlasHTML = function (ruta, prog, o) {
    o = o || {};
    const R = LS.ATLAS[ruta.id]; if (!R) return '';
    const actual = LS.regionActual(ruta, prog), hp = ruta.id === 'cursos';
    const sel = o.sel === 'mundo' ? 'mundo' : (o.sel == null ? actual : Math.max(0, Math.min(R.length - 1, +o.sel)));
    const abierta = i => hp ? ruta.hitos.some((h, j) => h.km <= prog + 1e-9 + (j === 0 ? 0 : 0) && regionDeHito(ruta, j) === i) || i === actual : prog >= R[i].desde;
    let pest = `<button class="${sel === 'mundo' ? 'on' : ''}" data-a="atlasReg" data-v="mundo">${hp ? 'El mundo' : 'La Tierra Media'}</button>`;
    pest += R.map((g, i) => `<button class="${sel === i ? 'on' : ''}${i === actual ? ' aqui' : ''}" ${abierta(i) ? `data-a="atlasReg" data-v="${i}"` : 'disabled'} title="${esc(g.n)}">${abierta(i) ? esc(g.n) : '· · ·'}</button>`).join('');
    // desde dónde se dibuja el trazo: la última vez que viste el mapa (se anima solo lo nuevo)
    const k = 'la-senda-atlas-' + ruta.id + '-' + (o.perfil || '');
    let visto = null; try { visto = Number(localStorage.getItem(k)); } catch (e) { }
    const desdeKm = o.paseo != null ? Math.max(0, prog - o.paseo) : (visto && visto < prog ? visto : prog);
    try { localStorage.setItem(k, String(prog)); } catch (e) { }
    let svg = sel === 'mundo' ? svgMundo(ruta, prog, o) : hp ? svgRegionCursos(R[sel], sel, ruta, prog, o) : svgRegionAnillo(R[sel], prog, Object.assign({}, o, { desdeKm }));
    const g = sel === 'mundo' ? null : R[sel];
    if (LS.runas) { const tx = g ? g.n : (hp ? 'La magia está en caminar' : 'El camino sigue y sigue'), y = H - 7;
      svg = svg.replace(/<\/svg>$/, `<text x="${W / 2}" y="${y}" text-anchor="middle" font-family="'Senda Runas', 'Cardo', serif" font-size="11" letter-spacing="2" fill="#5a3a22" fill-opacity=".72" stroke="none"><title>${esc(tx)}</title>${LS.runas(tx, hp ? 'futhark' : 'futhorc')}</text></svg>`); }
    if (o.soloMapa) return `<div class="atlas ${hp ? "atl-hp" : "atl-tm"} atl-solo"><div class="atl-mapa">${svg}</div></div>`;
    let pie = '';
    if (g && hp) {
      const mios = ruta.hitos.map((h, i) => ({ h, i })).filter(z => regionDeHito(ruta, z.i) === sel);
      const idx = ruta.hitos.reduce((a, h, i) => h.km <= prog + 1e-9 ? i : a, 0);
      pie = `<div class="atl-lista">${mios.map(z => `<span class="${z.i <= idx ? 'ok' : z.i === idx + 1 ? 'sig' : 'no'}">${z.i <= idx || z.i === idx + 1 ? esc(z.h.nombre) : '· · ·'}</span>`).join('')}</div>`;
    }
    return `<div class="atlas ${hp ? "atl-hp" : "atl-tm"}" data-ruta="${ruta.id}" data-perfil="${esc(o.perfil || '')}" data-actual="${actual}" data-sel="${sel}" data-regn="${esc(R[actual].n)}" data-regid="${R[actual].id}"><div class="atl-pest" role="tablist">${pest}</div>
      <div class="atl-mapa">${svg}</div>
      <div class="atl-pie"><div class="grow"><b>${g ? esc(g.n) : (hp ? 'El mundo mágico' : 'La Tierra Media')}</b><div class="small muted">${g ? esc(g.sub) : 'Toca una región para verla de cerca.'}</div></div>${!hp && o.kmHoy > 0 && sel !== 'mundo' && sel === actual ? `<button class="btn sm" data-a="atlasPaseo">▶ Ver el paseo de hoy</button>` : ''}</div>${pie}</div>`;
  };
  // tras pintar: anima el trazo y la niebla desde la última vez hasta ahora
  // v72 · cada trazo se anima una sola vez; en los redibujados siguientes aparece ya en su sitio
  const animados = new Set();
  LS.atlasAnimar = function () {
    const els = document.querySelectorAll('.atlas .atl-trazo, .atlas .atl-niebla');
    if (!els.length) return;
    const quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    els.forEach(el => {
      const a = +el.dataset.a, b = +el.dataset.b;
      if (el.dataset.hecho || Math.abs(a - b) < 1e-4) return; el.dataset.hecho = 1;
      const at = el.closest('.atlas'), clave = [at && at.dataset.ruta, at && at.dataset.perfil, at && at.dataset.sel, el.getAttribute('class'), a, b].join('|');
      if (quieto || animados.has(clave)) { el.style.transition = 'none'; el.style.strokeDashoffset = b; return; }
      animados.add(clave);
      el.style.transition = 'none'; el.style.strokeDashoffset = a;
      requestAnimationFrame(() => requestAnimationFrame(() => { el.style.transition = 'stroke-dashoffset 2.8s cubic-bezier(.45,.05,.3,1)'; el.style.strokeDashoffset = b; }));
    });
  };
})();
