/* La Senda · paisajes de las rutas: biomas, iconos por parada y escenas SVG */
(function () {
  const LS = window.LS;

  /* cielo [arriba, abajo] · suelo [lejos, cerca] · montes · astro · deco */
  LS.BIOMAS = {
    comarca: { n: 'Campiña', cielo: ['#9fd8ff', '#e9f8ff'], suelo: ['#8fd16f', '#5fae4a'], montes: '#a9d68f', astro: 'sol', deco: ['🌻', '🌳', '🍄', '🏡', '🌼', '🐑'], colinas: 1 },
    bosque: { n: 'Bosque', cielo: ['#b5e3c7', '#effff3'], suelo: ['#4f8f52', '#2f6b39'], montes: '#6aa073', astro: 'sol', deco: ['🌲', '🌳', '🌲', '🍄', '🦌', '🌿'] },
    bosqueViejo: { n: 'Bosque antiguo', cielo: ['#7f9c88', '#c3d6c6'], suelo: ['#33553a', '#223d28'], montes: '#4b6e52', astro: null, deco: ['🌲', '🕸️', '🍄', '🌳', '🦉', '🌲'], niebla: 0.25 },
    pantano: { n: 'Ciénaga', cielo: ['#a9b8a2', '#dfe6d6'], suelo: ['#7d8a58', '#5b6a3e'], montes: null, astro: 'lunaPalida', deco: ['🌾', '🐸', '🪵', '🌾', '🦟', '🕯️'], agua: '#6d8a72', niebla: 0.4 },
    colinas: { n: 'Colinas', cielo: ['#ffc98f', '#fff1db'], suelo: ['#b8bd6a', '#8f9a4c'], montes: '#c7a77a', astro: 'solBajo', deco: ['🪨', '🌾', '⛺', '🌾', '🦅', '🪨'], colinas: 1 },
    montana: { n: 'Montañas', cielo: ['#8fc3ef', '#e2f0fb'], suelo: ['#9a9a82', '#76785f'], montes: '#6f7d8f', nevado: 1, astro: 'sol', deco: ['🪨', '🦅', '🐐', '🪨', '🌲', '⛰️'] },
    nieve: { n: 'Cumbres nevadas', cielo: ['#c6d6ea', '#f6f9fd'], suelo: ['#f2f6fb', '#dfe8f2'], montes: '#b9c7d8', nevado: 1, astro: 'solFrio', deco: ['❄️', '🏔️', '🌨️', '🪨', '❄️', '🌲'], copos: 1 },
    cueva: { n: 'Bajo la montaña', cielo: ['#141118', '#2e2833'], suelo: ['#3a3229', '#28221c'], montes: null, astro: null, deco: ['💎', '🪨', '🕯️', '⛏️', '🦇', '💀'], cueva: 1, noche: 1 },
    rio: { n: 'Río', cielo: ['#a8dcf7', '#f0fbff'], suelo: ['#7cc06f', '#4f9a4c'], montes: '#93bb8a', astro: 'sol', deco: ['🌿', '🛶', '🐟', '🌳', '🦆', '🪨'], agua: '#4aa3df' },
    valle: { n: 'Valle escondido', cielo: ['#ffd9a8', '#fff6e6'], suelo: ['#9fd07a', '#6fae55'], montes: '#b6a3c9', astro: 'solBajo', deco: ['🌸', '🏛️', '🌳', '✨', '🦋', '🌷'], cascada: 1 },
    bosqueDorado: { n: 'Bosque dorado', cielo: ['#fff0b8', '#fffbea'], suelo: ['#d1b84e', '#a88f2c'], montes: '#e2cf86', astro: 'sol', deco: ['🌳', '✨', '🍂', '🌼', '🌳', '✨'], brillos: 1 },
    pueblo: { n: 'Pueblo', cielo: ['#b8e2ff', '#f5fbff'], suelo: ['#a6cf82', '#78a95b'], montes: '#b5cfa0', astro: 'sol', deco: ['🏘️', '🌳', '🐴', '🏠', '🌻', '🐓'], colinas: 1 },
    ciudad: { n: 'Ciudad', cielo: ['#a9d4f5', '#eef7ff'], suelo: ['#c9c0a8', '#a89f86'], montes: '#b9c3cf', astro: 'sol', deco: ['🏰', '⛪', '🏛️', '🏘️', '🌳', '🕊️'] },
    galicia: { n: 'Tierras verdes', cielo: ['#b8c7cf', '#eef3f5'], suelo: ['#5a9a50', '#3d7a3a'], montes: '#86a585', astro: null, deco: ['🌳', '🐄', '🌧️', '🍀', '🌲', '🪨'], niebla: 0.25, lluvia: 1, colinas: 1 },
    meseta: { n: 'Meseta', cielo: ['#9fd0ff', '#f2f9ff'], suelo: ['#e0c77a', '#c3a653'], montes: null, astro: 'sol', deco: ['🌾', '🌻', '🐑', '🌾', '🌾', '🦅'] },
    ruinas: { n: 'Ruinas antiguas', cielo: ['#3c4466', '#8b8fa8'], suelo: ['#7d7766', '#5c5748'], montes: '#5e6380', astro: 'luna', deco: ['🏛️', '🪨', '🗿', '🪦', '🌿', '🦉'], noche: 1 },
    ceniza: { n: 'Tierra de ceniza', cielo: ['#2d1818', '#7b3a26'], suelo: ['#4a3a34', '#2f2522'], montes: '#2a1d1d', astro: 'solRojo', deco: ['🪨', '🔥', '💀', '🪨', '🔥', '🦴'], brasas: 1, noche: 1 },
    volcan: { n: 'El volcán', cielo: ['#1f0b0b', '#932f12'], suelo: ['#3a2723', '#231816'], montes: '#2a1b1b', astro: null, deco: ['🔥', '🪨', '🔥', '🪨', '💥', '🔥'], volcan: 1, brasas: 1, noche: 1 },
    espacio: { n: 'Espacio profundo', cielo: ['#050818', '#1b2352'], suelo: null, montes: null, astro: 'planeta', deco: ['✨', '☄️', '🛰️', '⭐', '✨', '🌠'], estrellas: 1, noche: 1 },
    nave: { n: 'Nave Esperanza', cielo: ['#0b1029', '#263266'], suelo: ['#4b5577', '#353d5a'], montes: null, astro: 'planeta', deco: ['🤖', '💡', '🔧', '📟', '🧪', '🪴'], nave: 1, estrellas: 1, noche: 1 },
    alerta: { n: 'Alerta roja', cielo: ['#2a0710', '#5a1424'], suelo: ['#4b3540', '#33232b'], montes: null, astro: 'planeta', deco: ['⚠️', '🔧', '🚨', '🧯', '🤖', '⚡'], nave: 1, estrellas: 1, noche: 1, alerta: 1 },
    planetaAzul: { n: 'Nuevo mundo', cielo: ['#5fb8ff', '#d4f0ff'], suelo: ['#3fb58f', '#22876a'], montes: '#7fc8b0', astro: 'dosSoles', deco: ['🌴', '🌺', '🦜', '🐚', '🌴', '🍄'], agua: '#2e9fd8' },
    dulce: { n: 'País de colores', cielo: ['#ffd3ec', '#fff2fa'], suelo: ['#ffb6d6', '#f78fbd'], montes: '#d9b8ff', astro: 'sol', deco: ['🍭', '🌈', '🍬', '🦄', '🧁', '⭐'], arcoiris: 1, colinas: 1 }
  };

  /* [bioma, icono, color de planeta] por parada */
  const PH = {
    anillo: [['comarca', '🏡'], ['bosque', '🌳'], ['comarca', '🍄'], ['rio', '⛴️'], ['bosqueViejo', '🌲'], ['ruinas', '🪦'], ['pueblo', '🍺'], ['pantano', '🦟'], ['colinas', '🗼'], ['bosque', '🧌'], ['rio', '🐎'], ['valle', '🏛️'], ['colinas', '🌿'], ['nieve', '🏔️'], ['montana', '🚪'], ['cueva', '⛏️'], ['cueva', '🔥'], ['bosqueDorado', '🍃'], ['rio', '🗿'], ['rio', '🌊'], ['montana', '🪨'], ['pantano', '🕯️'], ['ceniza', '🛡️'], ['bosque', '🌿'], ['ruinas', '👑'], ['ceniza', '🌙'], ['cueva', '🕷️'], ['ceniza', '🔥'], ['volcan', '🌋']],
    senda: [['comarca', '🏡'], ['comarca', '🌾'], ['pueblo', '🍺'], ['pantano', '🌫️'], ['colinas', '🗼'], ['valle', '🏞️'], ['nieve', '❄️'], ['cueva', '⛏️'], ['bosqueDorado', '🌳'], ['rio', '🛶'], ['montana', '🗿'], ['meseta', '🌬️'], ['ciudad', '🏮'], ['valle', '🌷'], ['montana', '🪜'], ['ceniza', '🌫️'], ['volcan', '🌋']],
    santiago: [['montana', '🏘️'], ['montana', '⛪'], ['ciudad', '🐂'], ['rio', '🌉'], ['pueblo', '🏘️'], ['ciudad', '🍷'], ['pueblo', '🐓'], ['ciudad', '⛪'], ['meseta', '🌾'], ['meseta', '🧱'], ['ciudad', '🏛️'], ['pueblo', '🍫'], ['montana', '✝️'], ['ciudad', '🏰'], ['galicia', '🌫️'], ['galicia', '🌳'], ['galicia', '🌉'], ['ciudad', '⛪']],
    sistema: [['espacio', '☀️', '#ffb703'], ['espacio', '🌑', '#9e9a96'], ['espacio', '🟡', '#e9c46a'], ['espacio', '🌍', '#3a86ff'], ['espacio', '🔴', '#d1495b'], ['espacio', '☄️', '#8d7b68'], ['espacio', '🟠', '#e09f5a'], ['espacio', '✨', null], ['espacio', '🪐', '#e6c98f'], ['espacio', '🌌', null], ['espacio', '🔵', '#8fd8e8'], ['espacio', '🛰️', null], ['espacio', '🔷', '#4361ee'], ['espacio', '🧊', '#bde0fe'], ['espacio', '🤍', '#d8c7b5']],
    esperanza: [['nave', '🧊'], ['nave', '🌱'], ['espacio', '☄️', '#8d7b68'], ['nave', '👩‍🚀'], ['espacio', '☀️', '#ff6b35'], ['espacio', '📡', '#7b2cbf'], ['alerta', '🛰️'], ['espacio', '🌗', '#adb5bd'], ['espacio', '🧊', '#bde0fe'], ['alerta', '⚠️'], ['espacio', '👽', '#06d6a0'], ['espacio', '🌍', '#3a86ff'], ['planetaAzul', '🪂'], ['planetaAzul', '🏡']]
  };
  const CICLO = {
    fantasia: ['comarca', 'bosque', 'colinas', 'rio', 'montana', 'valle', 'cueva', 'bosqueDorado', 'nieve', 'ceniza'],
    real: ['pueblo', 'meseta', 'rio', 'ciudad', 'montana', 'bosque'],
    ciencia: ['espacio'], scifi: ['nave', 'espacio'], familia: ['dulce', 'comarca', 'bosque', 'rio', 'valle', 'dulce']
  };
  LS.paradaInfo = function (ruta, i) {
    i = Math.max(0, Math.min(i, ruta.hitos.length - 1));
    const p = (PH[ruta.id] || [])[i];
    const h = ruta.hitos[i] || {};
    if (p) return { bioma: p[0], icono: p[1], planeta: p[2] || null, B: LS.BIOMAS[p[0]] };
    const c = CICLO[ruta.tipo] || CICLO.fantasia;
    const b = i === ruta.hitos.length - 1 && ruta.tipo === 'fantasia' && ruta.id !== 'cursos' ? 'volcan' : c[Math.floor(i * c.length / Math.max(1, ruta.hitos.length))];
    return { bioma: b, icono: h.emoji || h.e || (i === 0 ? '🚩' : i === ruta.hitos.length - 1 ? '🏁' : '📍'), planeta: ruta.tipo === 'ciencia' || ruta.tipo === 'scifi' ? ['#3a86ff', '#e76f51', '#e9c46a', '#06d6a0'][i % 4] : null, B: LS.BIOMAS[b] };
  };

  /* PRNG con semilla para que cada parada tenga siempre el mismo paisaje */
  function rng(seed) { let s = 0; for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) | 0; return () => { s = (s * 1664525 + 1013904223) | 0; return ((s >>> 0) % 10000) / 10000; }; }
  const E = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  LS.escenaSVG = function (ruta, i, opts) {
    opts = opts || {};
    const W = 360, H = opts.alto || 170, P = LS.paradaInfo(ruta, i), B = P.B, r = rng(ruta.id + ':' + i), id = 'g' + Math.floor(r() * 1e6);
    const hor = H * 0.58;
    let s = `<svg class="escena" viewBox="0 0 ${W} ${H}" role="img" aria-label="${E(B.n)}"><defs>
      <linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${B.cielo[0]}"/><stop offset="1" stop-color="${B.cielo[1]}"/></linearGradient>
      <radialGradient id="${id}a"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}r"><stop offset="0" stop-color="#ff7b00" stop-opacity=".9"/><stop offset="1" stop-color="#ff2a00" stop-opacity="0"/></radialGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#${id}c)"/>`;
    // estrellas
    if (B.estrellas || B.noche) { const n = B.estrellas ? 60 : 25; for (let k = 0; k < n; k++) s += `<circle cx="${(r() * W).toFixed(1)}" cy="${(r() * (B.estrellas ? H : hor)).toFixed(1)}" r="${(r() * 1.3 + .3).toFixed(2)}" fill="#fff" opacity="${(r() * .6 + .3).toFixed(2)}"/>`; }
    // arcoíris
    if (B.arcoiris) ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93'].forEach((c, k) => { const a = 40 + k * 8, b = 320 - k * 8, rr = (b - a) / 2; s += `<path d="M${a} ${hor + 10} A${rr} ${rr * .8} 0 0 1 ${b} ${hor + 10}" fill="none" stroke="${c}" stroke-width="7" opacity=".55"/>`; });
    // astro
    const ax = 250 + r() * 70, ay = 22 + r() * 22;
    const astro = {
      sol: `<circle cx="${ax}" cy="${ay}" r="34" fill="url(#${id}a)"/><circle cx="${ax}" cy="${ay}" r="15" fill="#ffd23f"/>`,
      solBajo: `<circle cx="${ax}" cy="${hor - 14}" r="44" fill="url(#${id}a)"/><circle cx="${ax}" cy="${hor - 14}" r="20" fill="#ff9f1c"/>`,
      solFrio: `<circle cx="${ax}" cy="${ay}" r="14" fill="#fff7d6" opacity=".9"/>`,
      solRojo: `<circle cx="${ax}" cy="${ay + 10}" r="40" fill="url(#${id}r)"/><circle cx="${ax}" cy="${ay + 10}" r="14" fill="#e85d04"/>`,
      luna: `<circle cx="${ax}" cy="${ay}" r="13" fill="#f1f1e6"/><circle cx="${ax + 6}" cy="${ay - 3}" r="11" fill="${B.cielo[0]}"/>`,
      lunaPalida: `<circle cx="${ax}" cy="${ay}" r="13" fill="#f4f2e8" opacity=".55"/>`,
      dosSoles: `<circle cx="${ax}" cy="${ay}" r="30" fill="url(#${id}a)"/><circle cx="${ax}" cy="${ay}" r="12" fill="#fff3b0"/><circle cx="${ax - 50}" cy="${ay + 14}" r="7" fill="#ffd6a5"/>`,
      planeta: ''
    }[B.astro] || '';
    s += astro;
    if (B.nave && !P.planeta) P.planeta = B.alerta ? '#e76f51' : '#4cc9f0';
    if (B.astro === 'planeta' && P.planeta) {
      const pr = P.icono === '☀️' ? 60 : B.nave ? 26 : 30 + r() * 22, px = B.nave ? 180 : 230 + r() * 60, py = B.nave ? 62 : 30 + pr * .6;
      s += P.icono === '☀️' ? `<circle cx="${px}" cy="${py + 20}" r="${pr + 40}" fill="url(#${id}r)"/><circle cx="${px}" cy="${py + 20}" r="${pr}" fill="#ffb703"/><circle cx="${px - 12}" cy="${py + 6}" r="${pr * .5}" fill="#ffd166" opacity=".7"/>`
        : `<circle cx="${px}" cy="${py}" r="${pr}" fill="${P.planeta}"/><path d="M${px - pr} ${py} a${pr} ${pr} 0 0 0 ${pr * 2} 0" fill="#000" opacity=".25"/><circle cx="${px - pr * .35}" cy="${py - pr * .35}" r="${pr * .25}" fill="#fff" opacity=".18"/>` +
          (P.icono === '🪐' ? `<ellipse cx="${px}" cy="${py}" rx="${pr * 1.9}" ry="${pr * .45}" fill="none" stroke="#f3e0b5" stroke-width="5" opacity=".85" transform="rotate(-14 ${px} ${py})"/>` : '');
    }
    if (B.astro === 'planeta' && !P.planeta && !B.nave) { for (let k = 0; k < 3; k++) s += `<ellipse cx="${60 + r() * 240}" cy="${30 + r() * 100}" rx="${40 + r() * 50}" ry="${12 + r() * 14}" fill="${['#7b2cbf', '#3a0ca3', '#4361ee'][k]}" opacity=".18"/>`; }
    // montañas lejanas
    if (B.montes) {
      let pts = `0 ${hor}`, x = 0; const picos = [];
      while (x < W) { const w = 40 + r() * 50, h = (B.colinas ? 18 : 40) + r() * (B.colinas ? 20 : 45); picos.push([x + w / 2, hor - h, w]); pts += ` ${x + w / 2} ${hor - h} ${x + w} ${hor - r() * 6}`; x += w; }
      s += B.colinas ? `<path d="M0 ${hor} ${picos.map(([px, py, w]) => `Q${px} ${py - 8} ${px + w / 2} ${hor - 4}`).join(' ')} L${W} ${hor} Z" fill="${B.montes}" opacity=".8"/>`
        : `<polygon points="${pts} ${W} ${hor}" fill="${B.montes}" opacity=".85"/>`;
      if (B.nevado) picos.forEach(([px, py, w]) => { s += `<polygon points="${px - w * .17} ${py + 14} ${px} ${py} ${px + w * .17} ${py + 14} ${px + w * .06} ${py + 10} ${px - w * .05} ${py + 15}" fill="#fff" opacity=".95"/>`; });
    }
    // volcán
    if (B.volcan) s += `<polygon points="90 ${hor} 165 ${hor - 82} 195 ${hor - 82} 280 ${hor}" fill="#2b1a17"/><ellipse cx="180" cy="${hor - 82}" rx="22" ry="7" fill="#ff5400"/><circle cx="180" cy="${hor - 90}" r="40" fill="url(#${id}r)"/><path d="M178 ${hor - 80} q-8 30 -22 ${80}" stroke="#ff6d00" stroke-width="4" fill="none" opacity=".9"/><path d="M186 ${hor - 80} q10 34 24 ${80}" stroke="#ff9e00" stroke-width="3" fill="none" opacity=".8"/>`;
    // cascada
    if (B.cascada) s += `<rect x="60" y="${hor - 50}" width="14" height="52" rx="5" fill="#bde6ff" opacity=".9"/><rect x="64" y="${hor - 50}" width="3" height="52" fill="#fff" opacity=".8"/>`;
    // suelo
    if (B.suelo) {
      s += `<path d="M0 ${hor} C 90 ${hor - 10}, 200 ${hor + 12}, ${W} ${hor - 4} L${W} ${H} L0 ${H} Z" fill="${B.suelo[0]}"/>`;
      if (B.agua) s += `<path d="M0 ${hor + 22} C 100 ${hor + 12}, 220 ${hor + 34}, ${W} ${hor + 18} L${W} ${hor + 34} C 240 ${hor + 46}, 120 ${hor + 28}, 0 ${hor + 40} Z" fill="${B.agua}" opacity=".9"/><path d="M30 ${hor + 28} h30 M150 ${hor + 32} h40 M260 ${hor + 26} h26" stroke="#fff" stroke-width="2" opacity=".6"/>`;
      s += `<path d="M0 ${H - 34} C 110 ${H - 54}, 230 ${H - 22}, ${W} ${H - 44} L${W} ${H} L0 ${H} Z" fill="${B.suelo[1]}"/>`;
    }
    // interior de nave
    if (B.nave) {
      s += `<rect x="0" y="${H - 38}" width="${W}" height="38" fill="${B.suelo[1]}"/>` + [0, 1, 2, 3, 4, 5].map(k => `<line x1="${k * 72}" y1="${H - 38}" x2="${k * 72 - 30}" y2="${H}" stroke="#7a86ad" stroke-width="1.5" opacity=".5"/>`).join('') +
        `<path d="M0 0 H${W} V${H - 38} H0 Z M180 62 m-58 0 a58 52 0 1 0 116 0 a58 52 0 1 0 -116 0" fill="${B.alerta ? '#5a2a38' : '#3a4468'}" fill-rule="evenodd"/>` +
        `<ellipse cx="180" cy="62" rx="58" ry="52" fill="none" stroke="#9aa6d1" stroke-width="5"/>` +
        [[30, 30], [30, 60], [310, 30], [310, 60]].map(([x, y], k) => `<rect x="${x - 14}" y="${y}" width="28" height="16" rx="3" fill="#232a47"/><circle cx="${x - 6}" cy="${y + 8}" r="3" fill="${B.alerta ? '#ff3b3b' : ['#06d6a0', '#ffd166', '#4cc9f0', '#ef476f'][k]}"/><circle cx="${x + 6}" cy="${y + 8}" r="3" fill="${B.alerta ? '#ff9f1c' : '#4cc9f0'}"/>`).join('');
      if (B.alerta) s += `<rect width="${W}" height="${H}" fill="#ff0033" opacity=".14"/>`;
    }
    // cueva
    if (B.cueva) {
      let st = `M0 0 H${W} V18`; for (let x = W; x > 0; x -= 24) st += ` L${x - 12} ${18 + 10 + r() * 26} L${x - 24} 18`; s += `<path d="${st} Z" fill="#0c0a0e"/>`;
      s += `<circle cx="${70 + r() * 220}" cy="${hor + 6}" r="50" fill="#ffb347" opacity=".14"/>`;
    }
    // camino
    if (B.suelo && !B.nave) s += `<path d="M150 ${H} C 160 ${H - 30}, 220 ${H - 40}, 205 ${hor + 6}" stroke="${B.noche ? '#6d5f55' : '#e8d9b0'}" stroke-width="22" fill="none" opacity=".75" stroke-linecap="round"/><path d="M150 ${H} C 160 ${H - 30}, 220 ${H - 40}, 205 ${hor + 6}" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 7" fill="none" opacity=".5"/>`;
    // decorados
    const nD = B.nave ? 2 : 7;
    for (let k = 0; k < nD; k++) {
      const y = B.nave ? H - 44 : hor + 8 + r() * (H - hor - 18), esc = (y - hor) / (H - hor);
      let x = r() * (W - 30) + 15; if (!B.nave && Math.abs(x - 190) < 30) x += 60;
      const fs = B.nave ? 26 : 13 + esc * 20;
      s += `<text x="${B.nave ? (k ? 310 : 50) : x.toFixed(0)}" y="${y.toFixed(0)}" font-size="${fs.toFixed(0)}" text-anchor="middle">${B.deco[(k + Math.floor(r() * 6)) % B.deco.length]}</text>`;
    }
    if (B.astro === 'planeta' && !B.nave) for (let k = 0; k < 3; k++) s += `<text x="${(20 + r() * 320).toFixed(0)}" y="${(30 + r() * 120).toFixed(0)}" font-size="${(12 + r() * 10).toFixed(0)}" opacity=".85">${B.deco[k * 2 % B.deco.length]}</text>`;
    // efectos
    if (B.niebla) for (let k = 0; k < 3; k++) s += `<ellipse cx="${(r() * W).toFixed(0)}" cy="${(hor + r() * 40).toFixed(0)}" rx="${120 + r() * 80}" ry="${12 + r() * 10}" fill="#fff" opacity="${B.niebla}"/>`;
    if (B.copos) for (let k = 0; k < 30; k++) s += `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * H).toFixed(0)}" r="${(r() * 1.8 + .8).toFixed(1)}" fill="#fff" opacity=".9"/>`;
    if (B.lluvia) for (let k = 0; k < 30; k++) { const x = r() * W, y = r() * hor; s += `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - 3).toFixed(0)}" y2="${(y + 9).toFixed(0)}" stroke="#fff" stroke-width="1" opacity=".55"/>`; }
    if (B.brasas) for (let k = 0; k < 22; k++) s += `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * H).toFixed(0)}" r="${(r() * 1.6 + .6).toFixed(1)}" fill="${r() > .5 ? '#ff7b00' : '#ffd000'}" opacity="${(r() * .6 + .3).toFixed(2)}"/>`;
    if (B.brillos) for (let k = 0; k < 18; k++) s += `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * H).toFixed(0)}" r="${(r() * 1.6 + .6).toFixed(1)}" fill="#fff6c2" opacity=".9"/>`;
    // caminante
    if (opts.avatar) s += `<g><ellipse cx="${B.nave ? 180 : 168}" cy="${H - 8}" rx="16" ry="4" fill="#000" opacity=".25"/><text x="${B.nave ? 180 : 168}" y="${H - 12}" font-size="30" text-anchor="middle">${E(opts.avatar)}</text></g>`;
    // icono de la parada
    if (opts.icono !== false) s += `<g><circle cx="${W - 30}" cy="${H - 30}" r="21" fill="#fff" opacity=".92"/><text x="${W - 30}" y="${H - 21}" font-size="24" text-anchor="middle">${P.icono}</text></g>`;
    return s + '</svg>';
  };
})();
