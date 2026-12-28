/* La Senda · taller de pegatinas por capas y forja de medallas de la Compañía */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;
  const face = (cx, cy, s = 1) =>
    `<circle cx="${cx - 7 * s}" cy="${cy}" r="${3 * s}" fill="#2b2233"/><circle cx="${cx + 7 * s}" cy="${cy}" r="${3 * s}" fill="#2b2233"/>` +
    `<circle cx="${cx - 12 * s}" cy="${cy + 6 * s}" r="${3 * s}" fill="#ff8fa3" opacity=".6"/><circle cx="${cx + 12 * s}" cy="${cy + 6 * s}" r="${3 * s}" fill="#ff8fa3" opacity=".6"/>` +
    `<path d="M${cx - 6 * s} ${cy + 7 * s}q${6 * s} ${6 * s} ${12 * s} 0" fill="none" stroke="#2b2233" stroke-width="${2.4 * s}" stroke-linecap="round"/>`;
  let uid = 0;

  /* ---------------- dirección artística: cuaderno de aventuras ----------------
     Todo lo que se dibuja pasa por aquí: los colores se templan hacia acuarela
     sobre pergamino y cada pieza lleva trazo de tinta, como un bestiario a plumilla. */
  const TINTA = '#3a2816', PAPEL = '#fbf4e2';
  const cacheTono = {};
  const suave = hex => {
    const k = hex.toLowerCase(); if (cacheTono[k]) return cacheTono[k];
    let h = k.slice(1); if (h.length === 3) h = h.split('').map(c => c + c).join('');
    if (['ffffff', 'fafafa', 'fffdf7'].includes(h)) return (cacheTono[k] = PAPEL);
    if (['000000', '2b2233', '212121', '3e2723', '2b1d14'].includes(h)) return (cacheTono[k] = TINTA);
    let r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let H = 0, S = 0, L = (mx + mn) / 2;
    if (mx !== mn) { const dd = mx - mn; S = L > .5 ? dd / (2 - mx - mn) : dd / (mx + mn); H = mx === r ? (g - b) / dd + (g < b ? 6 : 0) : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4; H /= 6; }
    S = Math.min(S, .52) * .92; L = Math.min(.9, Math.max(.2, L * .94 + .02));
    const q = L < .5 ? L * (1 + S) : L + S - L * S, p = 2 * L - q;
    const f = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    // un poco de pergamino en cada pigmento, para que todo viva en la misma hoja
    const mix = (v, w) => Math.round((v * .88 + w * .12) * 255);
    const out = '#' + [mix(f(H + 1 / 3), .953), mix(f(H), .902), mix(f(H - 1 / 3), .784)].map(v => v.toString(16).padStart(2, '0')).join('');
    return (cacheTono[k] = out);
  };
  const tono = s => s
    .replace(/<(circle|ellipse|path|rect)\b([^>]*?)\/>/g, (m, t, a) => /opacity=/.test(a) && !/stroke=/.test(a) ? `<${t}${a} stroke="none"/>` : m)
    .replace(/#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g, suave);
  const tinta = (s, w = 2.6) => `<g stroke="${TINTA}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${tono(s)}</g>`;
  LS.tonoCuaderno = tono;

  /* ---------------- formas ---------------- */
  const estrellaD = (cx, cy, R, r, n) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, rr = i % 2 ? r : R; d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1); } return d + 'Z'; };
  LS.PEG_FORMAS = {
    circulo: { n: 'Redonda', d: 'M60 6a54 54 0 1 1 0 108 54 54 0 0 1 0-108z', c: [60, 60, .8] },
    estrella: { n: 'Estrella', d: estrellaD(60, 62, 58, 30, 5), c: [60, 66, .6] },
    corazon: { n: 'Corazón', d: 'M60 110C28 89 6 69 6 42 6 23 21 10 38 10c10 0 18 5 22 13 4-8 12-13 22-13 17 0 32 13 32 32 0 27-22 47-54 68z', c: [60, 52, .68] },
    nube: { n: 'Nube', d: 'M30 98C15 98 5 88 5 74c0-12 9-22 21-23 1-18 16-31 34-31 15 0 27 9 31 22 15 1 25 13 25 28 0 16-12 28-28 28z', c: [60, 62, .7] },
    escudo: { n: 'Escudo', d: 'M60 6l48 16v32c0 32-22 54-48 62C34 108 12 86 12 54V22z', c: [60, 56, .74] },
    bocadillo: { n: 'Bocadillo', d: 'M14 10h92a8 8 0 0 1 8 8v64a8 8 0 0 1-8 8H60l-24 22 5-22H14a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z', c: [60, 50, .66] },
    hexagono: { n: 'Hexágono', d: 'M60 6l48 27v54l-48 27-48-27V33z', c: [60, 60, .78] }
  };
  // acuarelas sobre pergamino, de la misma familia que la app (viaje, forja, cocina, lacre)
  LS.PEG_FONDOS = ['#f3e3bf', '#ead2a8', '#dfe5c6', '#c9d8b4', '#bfd3d1', '#c9d3e3', '#ddd0e6', '#ecccc6', '#f0d28a', '#9fb88a', '#86a6b8', '#c98b6b', '#a77fa8', '#d98c7a'];

  /* ---------------- dibujos ---------------- */
  const D = {};
  // los 12 de siempre, sacados de sus pegatinas
  const CARAS = { bota: [70, 76, 26], brocoli: [60, 50, 17], garbanzo: [60, 52, 22], estrella: [60, 58, 14], vaso: [60, 40, 22], corazon: [60, 60, 30], sol: [60, 58, 20], zanahoria: [60, 54, 20], mancuerna: [60, 86, 58], luna: [56, 60, 22], trofeo: [60, 42, 24], manzana: [60, 64, 28] };
  Object.entries(LS.PEGATINAS || {}).forEach(([k, p]) => {
    const m = p.svg.match(/^<svg[^>]*>(?:<circle[^>]*\/>){2}<circle[^>]*fill="([^"]+)"[^>]*\/>([\s\S]*)<\/svg>$/);
    const cf = CARAS[k] || [60, 60, 20];
    if (m) D[k] = { n: p.nombre.replace(/[¡!]/g, ''), cat: k === 'bota' || k === 'mancuerna' || k === 'trofeo' ? 'aventura' : k === 'estrella' || k === 'sol' || k === 'luna' || k === 'corazon' ? 'cielo' : 'comida', inner: m[2], tint: m[1], cx: cf[0], ojos: cf[1], top: cf[2] };
  });
  const d = (k, o) => { D[k] = o; };
  d('gato', { n: 'Gato', cat: 'animales', cx: 60, ojos: 64, top: 26, inner: `<path d="M32 46 34 18l20 18zM88 46 86 18 66 36z" fill="#f08c3a"/><path d="M36 40l1-14 11 10zM84 40l-1-14-11 10z" fill="#ffc7a0"/><circle cx="60" cy="66" r="32" fill="#f4a259"/><path d="M22 70h18M24 78l16-4M98 70H80M96 78l-16-4" stroke="#7a4a1f" stroke-width="2" stroke-linecap="round"/>` + face(60, 64) });
  d('perro', { n: 'Perro', cat: 'animales', cx: 60, ojos: 58, top: 30, inner: `<ellipse cx="32" cy="60" rx="10" ry="22" fill="#8d5a3b" transform="rotate(15 32 60)"/><ellipse cx="88" cy="60" rx="10" ry="22" fill="#8d5a3b" transform="rotate(-15 88 60)"/><circle cx="60" cy="62" r="30" fill="#d39a68"/><ellipse cx="60" cy="76" rx="16" ry="12" fill="#f6dcc0"/><ellipse cx="60" cy="70" rx="6" ry="4.5" fill="#2b2233"/>` + face(60, 56) });
  d('buho', { n: 'Búho', cat: 'animales', cx: 60, ojos: 56, top: 26, inner: `<path d="M34 34l6-14 10 12zM86 34l-6-14-10 12z" fill="#6d4c41"/><ellipse cx="60" cy="66" rx="32" ry="38" fill="#8d6e63"/><ellipse cx="60" cy="80" rx="20" ry="22" fill="#d7c4a6"/><circle cx="47" cy="54" r="12" fill="#fff"/><circle cx="73" cy="54" r="12" fill="#fff"/><circle cx="48" cy="55" r="5" fill="#2b2233"/><circle cx="72" cy="55" r="5" fill="#2b2233"/><path d="M56 64h8l-4 7z" fill="#f2a23a"/><path d="M50 84q4 3 8 0M62 84q4 3 8 0M56 92q4 3 8 0" stroke="#a1887f" stroke-width="2" fill="none"/>` });
  d('dino', { n: 'Dinosaurio', cat: 'animales', cx: 60, ojos: 60, top: 26, inner: `<path d="M40 34l6-10 6 9 6-11 6 11 6-9 6 10z" fill="#3f9e5b"/><circle cx="60" cy="68" r="34" fill="#7cc576"/><ellipse cx="60" cy="84" rx="20" ry="12" fill="#c8ebb2"/><circle cx="50" cy="76" r="2" fill="#3f9e5b"/><circle cx="70" cy="76" r="2" fill="#3f9e5b"/>` + face(60, 60) });
  d('conejo', { n: 'Conejo', cat: 'animales', cx: 60, ojos: 68, top: 44, inner: `<ellipse cx="46" cy="30" rx="9" ry="24" fill="#f3e5f5"/><ellipse cx="74" cy="30" rx="9" ry="24" fill="#f3e5f5"/><ellipse cx="46" cy="32" rx="4" ry="16" fill="#f8bbd0"/><ellipse cx="74" cy="32" rx="4" ry="16" fill="#f8bbd0"/><circle cx="60" cy="72" r="28" fill="#f3e5f5"/><path d="M57 78h6l-3 3z" fill="#f48fb1"/>` + face(60, 68) });
  d('oso', { n: 'Oso', cat: 'animales', cx: 60, ojos: 58, top: 30, inner: `<circle cx="36" cy="38" r="11" fill="#8d6e63"/><circle cx="84" cy="38" r="11" fill="#8d6e63"/><circle cx="36" cy="38" r="5" fill="#d7ccc8"/><circle cx="84" cy="38" r="5" fill="#d7ccc8"/><circle cx="60" cy="64" r="32" fill="#a1887f"/><ellipse cx="60" cy="76" rx="14" ry="10" fill="#d7ccc8"/><ellipse cx="60" cy="72" rx="5" ry="3.5" fill="#2b2233"/>` + face(60, 56) });
  d('pinguino', { n: 'Pingüino', cat: 'animales', cx: 60, ojos: 50, top: 22, inner: `<ellipse cx="60" cy="64" rx="30" ry="40" fill="#37474f"/><ellipse cx="60" cy="72" rx="20" ry="30" fill="#fafafa"/><circle cx="60" cy="48" r="18" fill="#fafafa"/><path d="M54 58h12l-6 7z" fill="#ffa726"/><path d="M44 102h10M66 102h10" stroke="#ffa726" stroke-width="6" stroke-linecap="round"/>` + `<circle cx="53" cy="48" r="3" fill="#2b2233"/><circle cx="67" cy="48" r="3" fill="#2b2233"/>` });
  d('rana', { n: 'Rana', cat: 'animales', cx: 60, ojos: 40, top: 26, inner: `<ellipse cx="60" cy="70" rx="36" ry="28" fill="#66bb6a"/><circle cx="42" cy="42" r="13" fill="#66bb6a"/><circle cx="78" cy="42" r="13" fill="#66bb6a"/><circle cx="42" cy="42" r="7" fill="#fff"/><circle cx="78" cy="42" r="7" fill="#fff"/><circle cx="43" cy="43" r="3.5" fill="#2b2233"/><circle cx="77" cy="43" r="3.5" fill="#2b2233"/><path d="M42 74q18 12 36 0" fill="none" stroke="#2b2233" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="80" r="3" fill="#ff8fa3" opacity=".6"/><circle cx="80" cy="80" r="3" fill="#ff8fa3" opacity=".6"/>` });
  d('tortuga', { n: 'Tortuga', cat: 'animales', cx: 84, ojos: 56, top: 42, inner: `<circle cx="86" cy="60" r="16" fill="#9ccc65"/><path d="M20 82a36 34 0 0 1 72 0z" fill="#43a047"/><path d="M38 66l18-10 18 10-6 16H44z" fill="#66bb6a" stroke="#2e7d32" stroke-width="2"/><ellipse cx="34" cy="86" rx="8" ry="5" fill="#9ccc65"/><ellipse cx="78" cy="86" rx="8" ry="5" fill="#9ccc65"/>` + face(86, 58, .6) });
  d('ballena', { n: 'Ballena', cat: 'animales', cx: 52, ojos: 66, top: 36, inner: `<path d="M58 30c-4-8 4-14 0-20M58 30c4-8 12-6 14-14M58 30c-6-6-14-4-16-12" stroke="#4fc3f7" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M14 70c0-20 20-32 42-32s40 12 46 28l12-10-2 22 2 18-14-10c-8 12-26 18-44 18C30 104 14 92 14 70z" fill="#4f8cff"/><path d="M22 84c10 12 50 14 66 0" fill="#cfe4ff"/>` + face(48, 66, .8) });
  d('abeja', { n: 'Abeja', cat: 'animales', cx: 60, ojos: 60, top: 26, inner: `<ellipse cx="42" cy="40" rx="14" ry="10" fill="#e3f2fd" stroke="#90caf9" stroke-width="2" transform="rotate(-25 42 40)"/><ellipse cx="78" cy="40" rx="14" ry="10" fill="#e3f2fd" stroke="#90caf9" stroke-width="2" transform="rotate(25 78 40)"/><ellipse cx="60" cy="68" rx="30" ry="26" fill="#ffca28"/><path d="M44 50v36M60 44v48M76 50v36" stroke="#3e2723" stroke-width="7"/><path d="M50 30l-6-12M70 30l6-12" stroke="#3e2723" stroke-width="2.5"/><circle cx="44" cy="17" r="3" fill="#3e2723"/><circle cx="76" cy="17" r="3" fill="#3e2723"/><rect x="40" y="52" width="40" height="22" rx="11" fill="#ffca28"/>` + face(60, 62, .8) });
  d('arbol', { n: 'Árbol', cat: 'naturaleza', cx: 60, ojos: 50, top: 14, inner: `<rect x="52" y="74" width="16" height="30" rx="4" fill="#8d6e63"/><circle cx="40" cy="58" r="20" fill="#43a047"/><circle cx="80" cy="58" r="20" fill="#43a047"/><circle cx="60" cy="44" r="28" fill="#66bb6a"/><circle cx="48" cy="34" r="4" fill="#e53935"/><circle cx="80" cy="46" r="4" fill="#e53935"/>` + face(60, 50, .9) });
  d('arcoiris', { n: 'Arcoíris', cat: 'naturaleza', cx: 60, ojos: 84, top: 30, inner: ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa'].map((c, i) => `<path d="M${16 + i * 6} 80a${44 - i * 6} ${44 - i * 6} 0 0 1 ${88 - i * 12} 0" fill="none" stroke="${c}" stroke-width="6"/>`).join('') + `<ellipse cx="26" cy="86" rx="18" ry="12" fill="#fff"/><ellipse cx="94" cy="86" rx="18" ry="12" fill="#fff"/>` + face(94, 84, .55) });
  d('montana', { n: 'Montaña', cat: 'naturaleza', cx: 60, ojos: 72, top: 22, inner: `<path d="M8 100l34-52 16 22 14-28 40 58z" fill="#8d9db6"/><path d="M58 70l14-28 12 18-8-2-6 8-6-6z" fill="#fff"/><path d="M42 48l-10 15 6-2 4 6 6-6z" fill="#fff"/>` + face(70, 78, .8) });
  d('castillo', { n: 'Castillo', cat: 'aventura', bloqueo: 'castillo', cx: 60, ojos: 66, top: 18, inner: `<rect x="22" y="44" width="76" height="58" fill="#b0a089"/><path d="M22 44v-8h8v8h8v-8h8v8h8v-8h8v8h8v-8h8v8h8v-8h8v8z" fill="#9a8a73"/><rect x="18" y="26" width="18" height="76" fill="#c2b29b"/><rect x="84" y="26" width="18" height="76" fill="#c2b29b"/><path d="M18 26l9-12 9 12zM84 26l9-12 9 12z" fill="#c2413c"/><path d="M27 14v-8h8l-3 3 3 3h-8" fill="#ffca28"/><path d="M50 102V84a10 10 0 0 1 20 0v18z" fill="#6d4c41"/><circle cx="27" cy="46" r="4" fill="#5d4037"/><circle cx="93" cy="46" r="4" fill="#5d4037"/>` + face(60, 64, .7) });
  d('cohete', { n: 'Cohete', cat: 'aventura', bloqueo: 'cohete', cx: 60, ojos: 52, top: 10, inner: `<path d="M48 92l-14 12 2-24zM72 92l14 12-2-24z" fill="#e53935"/><path d="M60 10c16 14 20 40 16 82H44C40 50 44 24 60 10z" fill="#eceff1"/><path d="M60 10c8 7 13 16 15 26H45c2-10 7-19 15-26z" fill="#e53935"/><circle cx="60" cy="54" r="11" fill="#4fc3f7" stroke="#90a4ae" stroke-width="3"/><path d="M50 92h20l-4 16-6-8-6 8z" fill="#ffb300"/>` + `<circle cx="56" cy="53" r="2" fill="#2b2233"/><circle cx="64" cy="53" r="2" fill="#2b2233"/>` });
  d('planeta', { n: 'Planeta', cat: 'cielo', bloqueo: 'planeta', cx: 60, ojos: 58, top: 30, inner: `<ellipse cx="60" cy="64" rx="50" ry="14" fill="none" stroke="#ffcc80" stroke-width="6" transform="rotate(-14 60 64)"/><circle cx="60" cy="60" r="28" fill="#9575cd"/><circle cx="50" cy="48" r="5" fill="#b39ddb"/><circle cx="72" cy="70" r="4" fill="#7e57c2"/><path d="M12 72a50 14 -14 0 0 96-26" fill="none" stroke="#ffcc80" stroke-width="6" transform="rotate(-14 60 64)" opacity="0"/>` + face(60, 60, .85) });
  d('dragon', { n: 'Dragón', cat: 'aventura', bloqueo: 'dragon', cx: 60, ojos: 58, top: 26, inner: `<path d="M20 50l18 6-6-24zM100 50l-18 6 6-24z" fill="#2e7d32"/><path d="M42 34l-6-16 14 10zM78 34l6-16-14 10z" fill="#fdd835"/><ellipse cx="60" cy="62" rx="32" ry="30" fill="#43a047"/><ellipse cx="60" cy="80" rx="20" ry="13" fill="#a5d6a7"/><circle cx="53" cy="79" r="2.5" fill="#1b5e20"/><circle cx="67" cy="79" r="2.5" fill="#1b5e20"/><path d="M60 92q-6 10 0 16 6-6 0-16z" fill="#ff7043"/>` + face(60, 56, .85) });
  d('troll', { n: 'Troll derrotado', cat: 'aventura', bloqueo: 'troll', cx: 60, ojos: 56, top: 26, inner: `<ellipse cx="30" cy="56" rx="8" ry="12" fill="#8a9a6d"/><ellipse cx="90" cy="56" rx="8" ry="12" fill="#8a9a6d"/><ellipse cx="60" cy="64" rx="30" ry="36" fill="#9aab7a"/><ellipse cx="60" cy="70" rx="9" ry="12" fill="#86965f"/><path d="M48 88q12 6 24 0" stroke="#2b2233" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M52 88l2 6 3-5M64 89l3 5 2-6" fill="#fff"/><path d="M42 46l12 4M78 46l-12 4" stroke="#4e5b36" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="56" r="3" fill="#2b2233"/><circle cx="70" cy="56" r="3" fill="#2b2233"/>` });
  // bestiario y objetos de mazmorra (cute, pero de partida de rol)
  d('d20', { n: 'Dado de 20', cat: 'mazmorra', cx: 60, ojos: 62, top: 14, inner: `<path d="M60 12l42 24v48L60 108 18 84V36z" fill="#7b5ea7"/><path d="M60 30l26 44H34z" fill="#9b7fc6"/><path d="M60 12v18M102 36 86 74M102 84 86 74M60 108V74M18 84l16-10M18 36l16 38M60 30 18 36M60 30l42 6M34 74l26 34 26-34" fill="none" stroke-width="1.6"/><text x="60" y="66" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="17" fill="#fbf4e2" stroke="none">20</text><circle cx="49" cy="80" r="2.4" fill="#2b2233"/><circle cx="71" cy="80" r="2.4" fill="#2b2233"/><path d="M55 84q5 4 10 0" fill="none" stroke-width="2"/>` });
  d('pocion', { n: 'Poción', cat: 'mazmorra', cx: 60, ojos: 74, top: 20, inner: `<rect x="50" y="14" width="20" height="10" rx="3" fill="#a1765a"/><path d="M52 24h16v16c18 6 28 20 28 36 0 20-16 32-36 32S24 96 24 76c0-16 10-30 28-36z" fill="#e8f1ee"/><path d="M26 74c10-6 22 4 34 0s22-6 34 0c0 20-14 32-34 32S26 94 26 74z" fill="#d1495b"/><circle cx="46" cy="62" r="3" fill="#fff" opacity=".8"/><circle cx="70" cy="56" r="2" fill="#fff" opacity=".8"/><path d="M38 52c-4 6-6 12-5 18" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>` + face(60, 82, .8) });
  d('libro', { n: 'Libro de hechizos', cat: 'mazmorra', cx: 60, ojos: 56, top: 20, inner: `<path d="M24 24h66a6 6 0 0 1 6 6v72H30a6 6 0 0 1-6-6z" fill="#7a3b2e"/><path d="M30 96h66v6H30z" fill="#efe2c4"/><path d="M36 30h50v58H36z" fill="#8e4a3a" stroke-width="1.4"/><path d="M61 36l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#e3b23c" stroke-width="1.4"/><rect x="88" y="54" width="14" height="14" rx="3" fill="#e3b23c"/>` + face(60, 74, .75) });
  d('slime', { n: 'Slime', cat: 'mazmorra', cx: 60, ojos: 64, top: 30, inner: `<path d="M16 98c-2-22 8-52 32-62 18-8 40-2 50 16 10 18 10 34 8 46-6 6-12-2-18 2s-10 8-18 4-14-6-22-2-16 4-24 2c-4-2-6-3-8-6z" fill="#7ac2a0"/><ellipse cx="44" cy="48" rx="9" ry="5" fill="#fff" opacity=".6" transform="rotate(-30 44 48)"/><circle cx="84" cy="86" r="4" fill="#5aa580"/>` + face(60, 66) });
  d('mimico', { n: 'Mímico', cat: 'mazmorra', cx: 60, ojos: 46, top: 24, inner: `<path d="M18 66h84v34a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6z" fill="#a8743f"/><path d="M18 60c0-18 12-32 42-32s42 14 42 32v6H18z" fill="#bf8a50"/><path d="M18 66h84" stroke-width="3"/><path d="M26 66l5 8 5-8 5 8 5-8 5 8 5-8 5 8 5-8 5 8 5-8 5 8 5-8 5 8" fill="#fbf4e2" stroke-width="1.6"/><path d="M48 74q12 22 24 0z" fill="#d1495b"/><rect x="54" y="84" width="12" height="12" rx="2" fill="#e3b23c"/><path d="M40 30v36M80 30v36" stroke-width="2"/><circle cx="50" cy="46" r="5" fill="#fbf4e2"/><circle cx="70" cy="46" r="5" fill="#fbf4e2"/><circle cx="51" cy="47" r="2.6" fill="#2b2233"/><circle cx="71" cy="47" r="2.6" fill="#2b2233"/>` });
  d('seta', { n: 'Seta del bosque', cat: 'naturaleza', cx: 60, ojos: 82, top: 18, inner: `<path d="M44 64h32l4 36a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6z" fill="#f1e3c8"/><path d="M12 64c0-26 22-46 48-46s48 20 48 46z" fill="#c8453a"/><circle cx="40" cy="40" r="7" fill="#fbf4e2"/><circle cx="72" cy="34" r="5" fill="#fbf4e2"/><circle cx="88" cy="52" r="6" fill="#fbf4e2"/><circle cx="26" cy="56" r="4" fill="#fbf4e2"/><circle cx="58" cy="54" r="4" fill="#fbf4e2"/>` + face(60, 82, .7) });
  d('fantasma', { n: 'Fantasmita', cat: 'mazmorra', cx: 60, ojos: 54, top: 18, inner: `<path d="M26 108V54c0-22 16-36 34-36s34 14 34 36v54l-10-8-8 8-8-8-8 8-8-8-8 8-8-8z" fill="#eef0f6"/><ellipse cx="44" cy="40" rx="6" ry="3" fill="#fff" opacity=".8" transform="rotate(-30 44 40)"/>` + face(60, 54) });
  d('familiar', { n: 'Búho sabio', cat: 'mazmorra', cx: 60, ojos: 54, top: 26, inner: `<path d="M34 34l6-14 10 12zM86 34l-6-14-10 12z" fill="#7a5a44"/><ellipse cx="60" cy="66" rx="32" ry="38" fill="#9a7a5e"/><ellipse cx="60" cy="80" rx="20" ry="22" fill="#e3d1b0"/><circle cx="47" cy="54" r="11" fill="#fbf4e2"/><circle cx="73" cy="54" r="11" fill="#fbf4e2"/><circle cx="48" cy="55" r="4.5" fill="#2b2233"/><circle cx="72" cy="55" r="4.5" fill="#2b2233"/><circle cx="47" cy="54" r="11" fill="none" stroke-width="2.4"/><circle cx="73" cy="54" r="11" fill="none" stroke-width="2.4"/><path d="M58 54h4" stroke-width="2.4"/><path d="M56 64h8l-4 7z" fill="#e3a23a"/><path d="M42 96h36v8H42z" fill="#7a3b2e"/><path d="M40 92h40v4H40z" fill="#efe2c4"/>` });
  delete D.buho; // el búho sabio (con gafas y libro) lo sustituye

  // la Compañía en versión mona, para escenas y pegatinas
  const chibi = o => {
    let s = '';
    if (o.peinado === 'largo') s += `<path d="M33 44c-5 24-1 42 5 54h44c6-12 10-30 5-54z" fill="${o.pelo}"/>`;
    if (o.peinado === 'coletas') s += `<path d="M36 40c-12 2-16 16-12 30 6-2 10-8 12-14zM84 40c12 2 16 16 12 30-6-2-10-8-12-14z" fill="${o.pelo}"/>`;
    s += `<ellipse cx="41" cy="88" rx="5" ry="11" fill="${o.ropa}" transform="rotate(22 41 88)"/><ellipse cx="79" cy="88" rx="5" ry="11" fill="${o.ropa}" transform="rotate(-22 79 88)"/>`;
    s += `<rect x="47" y="100" width="10" height="9" rx="3" fill="#5d4037"/><rect x="63" y="100" width="10" height="9" rx="3" fill="#5d4037"/>`;
    s += `<path d="M40 104c0-22 8-34 20-34s20 12 20 34z" fill="${o.ropa}"/>`;
    if (o.cinturon) s += `<path d="M42 92h36v5H42z" fill="#7a4a1f"/><rect x="57" y="91" width="6" height="7" rx="1" fill="#e3b23c"/>`;
    if (o.cuello) s += `<path d="M52 72l8 8 8-8" fill="${o.cuello}"/>`;
    s += `<circle cx="60" cy="46" r="24" fill="${o.piel}"/>`;
    if (o.barba) s += `<path d="M37 48c1 17 10 25 23 25s22-8 23-25c-4 5-8 7-12 7-3-3-7-4-11-4s-8 1-11 4c-4 0-8-2-12-7z" fill="${o.barba}"/>`;
    s += face(60, 50, .9);
    if (o.peinado === 'corto') s += `<path d="M36 44c-1-16 10-25 24-25s25 9 24 25c-5-7-13-10-24-10s-19 3-24 10z" fill="${o.pelo}"/>`;
    else s += `<path d="M35 50c-3-20 9-31 25-31s28 11 25 31c-7-11-15-16-25-16s-18 5-25 16z" fill="${o.pelo}"/>`;
    if (o.sombrero) s += `<path d="M28 30c8 3 56 3 64 0-2 5-6 7-10 7H38c-4 0-8-2-10-7z" fill="#8d6e63"/><path d="M40 31c0-12 8-18 20-18s20 6 20 18z" fill="#a1887f"/><path d="M40 27h40v4H40z" fill="#3e6b3a"/>`;
    if (o.lazo) s += `<g transform="translate(80 26) rotate(20)"><path d="M0 0l-11-7v14zM0 0l11-7v14z" fill="${o.lazo}"/><circle r="3.5" fill="${o.lazo}"/></g>`;
    if (o.tiara) s += `<path d="M46 24l4-7 5 5 5-8 5 8 5-5 4 7z" fill="#e3b23c"/>`;
    if (o.gafas) s += `<circle cx="53" cy="50" r="6.5" fill="#ffffff" fill-opacity=".25"/><circle cx="67" cy="50" r="6.5" fill="#ffffff" fill-opacity=".25"/><path d="M59.5 50h1" fill="none"/>`;
    if (o.pluma) s += `<path d="M84 40c8-10 14-22 12-30-6 4-12 16-14 28z" fill="#efe2c4"/><path d="M84 40l10-26" fill="none" stroke-width="1.2"/>`;
    if (o.libreta) s += `<g transform="translate(70 84) rotate(-12)"><rect x="-8" y="-10" width="16" height="20" rx="2" fill="#7a3b2e"/><path d="M-5-6h10M-5-2h10M-5 2h7" stroke="#efe2c4" stroke-width="1.4"/></g>`;
    return o.k ? `<g transform="translate(60 110) scale(${o.k}) translate(-60 -110)">${s}</g>` : s;
  };
  const nombreF = (id, n) => (LS.FAMILIA && LS.FAMILIA[id] && LS.FAMILIA[id].nombre) || n;
  d('papa', { n: nombreF('papa', 'Papá'), cat: 'compania', cx: 60, ojos: 50, top: 14, inner: chibi({ piel: '#f2c9a0', pelo: '#5d4037', barba: '#8d6e63', ropa: '#3e6b3a', peinado: 'corto', sombrero: 1, cinturon: 1 }) });
  d('mama', { n: 'Mamá', cat: 'compania', cx: 60, ojos: 50, top: 18, inner: chibi({ piel: '#f4d0ae', pelo: '#7a3b2e', ropa: '#7b5ea7', peinado: 'largo', tiara: 1, cuello: '#efe2c4' }) });
  d('lucia', { n: nombreF('lucia', 'Lucía'), cat: 'compania', cx: 60, ojos: 54, top: 22, inner: chibi({ piel: '#f4d0ae', pelo: '#a1765a', ropa: '#2f5577', peinado: 'coletas', cuello: '#d1495b', k: .94 }) });
  d('tobias', { n: 'Tobías, el cronista', cat: 'compania', cx: 60, ojos: 50, top: 18, inner: chibi({ piel: '#f2c9a0', pelo: '#8d5a3b', ropa: '#a8743f', peinado: 'melena', cuello: '#efe2c4', gafas: 1, pluma: 1, libreta: 1 }) });
  // Aurelia Plumagrís, la lechuza del correo de Tania (personaje inventado para la app)
  d('lechuza', { n: 'Aurelia, la lechuza', cat: 'compania', cx: 60, ojos: 48, top: 16, inner: `<path d="M30 104c-6-30 2-62 30-70 28 8 36 40 30 70z" fill="#a1805e"/><path d="M42 102c-3-20 2-38 18-44 16 6 21 24 18 44z" fill="#efe2c4"/><path d="M46 70l4 3 4-3M56 80l4 3 4-3M66 70l4 3 4-3M50 90l4 3 4-3M62 90l4 3 4-3" fill="none" stroke-width="1.4"/><path d="M34 24l8 14 6-8zM86 24l-8 14-6-8z" fill="#8d6e4c"/><ellipse cx="60" cy="46" rx="28" ry="24" fill="#a1805e"/><circle cx="48" cy="46" r="11" fill="#f6efe0"/><circle cx="72" cy="46" r="11" fill="#f6efe0"/><circle cx="48" cy="47" r="5.5" fill="#2b2116"/><circle cx="72" cy="47" r="5.5" fill="#2b2116"/><circle cx="50" cy="45" r="1.8" fill="#fff"/><circle cx="74" cy="45" r="1.8" fill="#fff"/><circle cx="48" cy="46" r="12" fill="none" stroke-width="2"/><circle cx="72" cy="46" r="12" fill="none" stroke-width="2"/><path d="M59.5 46h1" fill="none"/><path d="M56 56l4 7 4-7z" fill="#e3b23c"/><path d="M28 70c-10 8-12 22-6 30 6-4 10-14 10-24zM92 70c10 8 12 22 6 30-6-4-10-14-10-24z" fill="#8d6e4c"/><g transform="translate(60 106)"><rect x="-13" y="-6" width="26" height="15" rx="2" fill="#f6efe0"/><path d="M-13-6l13 9 13-9" fill="none" stroke-width="1.6"/><circle cy="3" r="3" fill="#b5523b"/></g><path d="M50 104l-3 6M55 104v7M65 104v7M70 104l3 6" fill="none" stroke="#e3b23c" stroke-width="2.4"/>` });
  d('tania', { n: nombreF('tania', 'Tania'), cat: 'compania', cx: 60, ojos: 50, top: 18, inner: chibi({ piel: '#f4d0ae', pelo: '#6d4c41', ropa: '#7a2e3b', peinado: 'melena', cuello: '#e3b23c', gafas: 1 }) });
  // jefes del viaje (no salen en los selectores; se usan en la tarjeta del jefe y el bestiario)
  d('huargo', { n: 'Huargo', cat: 'jefes', cx: 60, ojos: 56, top: 22, inner: `<path d="M26 40l8-24 16 18zM94 40l-8-24-16 18z" fill="#6b6f78"/><path d="M33 34l3-10 7 8zM87 34l-3-10-7 8z" fill="#c98b8b"/><path d="M60 26c22 0 36 16 36 34 0 10-6 18-14 24l-22 20-22-20c-8-6-14-14-14-24 0-18 14-34 36-34z" fill="#8a8f99"/><path d="M60 64c10 0 16 8 16 16l-16 24-16-24c0-8 6-16 16-16z" fill="#c9ccd2"/><ellipse cx="60" cy="76" rx="7" ry="5" fill="#2b2233"/><path d="M54 90l2 6 2-6M62 90l2 6 2-6" fill="#fff"/><path d="M40 52l12 4M80 52l-12 4" stroke="#2b2233" stroke-width="2.5"/><circle cx="48" cy="58" r="4" fill="#e8c66a"/><circle cx="72" cy="58" r="4" fill="#e8c66a"/><circle cx="48" cy="58" r="1.8" fill="#2b2233"/><circle cx="72" cy="58" r="1.8" fill="#2b2233"/>` });
  d('arana', { n: 'La araña', cat: 'jefes', cx: 60, ojos: 52, top: 30, inner: [[-1, 0], [1, 0]].map(([k]) => [20, 34, 48, 60].map((y, i) => `<path d="M${60 + k * 20} ${62 + i * 4}c${k * 14} -10 ${k * 26} ${-8 + i * 6} ${k * 36} ${10 + i * 8}" fill="none" stroke-width="4"/>`).join('')).join('') + `<ellipse cx="60" cy="86" rx="24" ry="20" fill="#3d3346"/><path d="M52 78l8 10 8-10" fill="none" stroke="#b5596a" stroke-width="2.4"/><circle cx="60" cy="58" r="20" fill="#4b4057"/>${[[50, 50], [70, 50], [55, 45], [65, 45], [46, 57], [74, 57]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i < 2 ? 4 : 2.4}" fill="#e98a6a"/>`).join('')}<path d="M54 68l-2 8M66 68l2 8" stroke="#efe2c4" stroke-width="2.5"/>` });
  d('balrog', { n: 'Demonio de fuego', cat: 'jefes', cx: 60, ojos: 54, top: 24, inner: `<path d="M18 70c-6-20 6-36 12-44 0 12 6 18 10 20-2-14 4-28 14-34-2 12 4 18 6 22 2-4 8-10 6-22 10 6 16 20 14 34 4-2 10-8 10-20 6 8 18 24 12 44z" fill="#e98a3a"/><path d="M28 70c-2-12 4-20 8-26 2 8 6 10 8 12 0-10 4-16 10-20 0 8 4 12 6 14 2-2 6-6 6-14 6 4 10 12 10 20 2-2 6-6 6-12 4 6 8 14 6 26z" fill="#f3d36b"/><path d="M36 40c-6-8-6-16-2-22 2 8 8 12 12 16zM84 40c6-8 6-16 2-22-2 8-8 12-12 16z" fill="#3a2816"/><path d="M60 30c20 0 30 16 30 36v40H30V66c0-20 10-36 30-36z" fill="#4a3330"/><path d="M44 56l10 3M76 56l-10 3" stroke="#e98a3a" stroke-width="3"/><circle cx="50" cy="62" r="4" fill="#ffd166"/><circle cx="70" cy="62" r="4" fill="#ffd166"/><path d="M50 80q10 6 20 0" fill="none" stroke="#e98a3a" stroke-width="2.5"/><path d="M30 106l-8 6M90 106l8 6" stroke="#e98a3a" stroke-width="3"/>` });
  d('ojo', { n: 'El Ojo', cat: 'jefes', cx: 60, ojos: 60, top: 20, inner: `<path d="M60 12c6 14 18 20 24 30 10 6 26 10 30 18-4 8-20 12-30 18-6 10-18 16-24 30-6-14-18-20-24-30-10-6-26-10-30-18 4-8 20-12 30-18 6-10 18-16 24-30z" fill="#e98a3a"/><path d="M60 26c4 10 12 14 16 20 8 4 18 8 22 14-4 6-14 10-22 14-4 6-12 10-16 20-4-10-12-14-16-20-8-4-18-8-22-14 4-6 14-10 22-14 4-6 12-10 16-20z" fill="#f3d36b"/><path d="M28 60q32-26 64 0-32 26-64 0z" fill="#fbecb0"/><ellipse cx="60" cy="60" rx="5" ry="18" fill="#3a2816"/><ellipse cx="57" cy="52" rx="2" ry="4" fill="#fff" opacity=".7"/>` });
  LS.JEFE_ARTE = { 'El Troll de piedra': 'troll', 'Los huargos': 'huargo', 'Ella-Laraña': 'arana', 'El Balrog': 'balrog', 'El Ojo que todo lo ve': 'ojo', 'Un dragón de las Montañas Grises': 'dragon' };
  d('mar', { n: nombreF('mar', 'Mar'), cat: 'compania', cx: 60, ojos: 56, top: 30, inner: chibi({ piel: '#f4d0ae', pelo: '#4e342e', ropa: '#d1495b', peinado: 'melena', lazo: '#f0b13a', k: .86 }) });
  LS.PEG_DIBUJOS = D;
  LS.PEG_CATS = { compania: '👪 La Compañía', mazmorra: '🎲 Mazmorra', aventura: '⚔️ Aventura', animales: '🐾 Bestiario', comida: '🥦 Despensa', naturaleza: '🌳 Bosque', cielo: '⭐ Cielo' };

  /* piezas que se desbloquean con lo que consigue papá (C = cálculo de la app) */
  LS.PEG_BLOQUEOS = {
    troll: { txt: 'cuando papá venza a su primer jefe', ok: C => C.G.jefesTot >= 1 },
    castillo: { txt: 'cuando papá llegue a la 4.ª parada', ok: C => C.idx >= 3 || C.totalKm >= 60 },
    cohete: { txt: 'cuando papá llegue al nivel 5', ok: C => C.nivel >= 5 },
    planeta: { txt: 'cuando papá consiga 50 logros', ok: C => C.G.logros.filter(l => l.ok).length >= 50 },
    dragon: { txt: 'cuando papá camine 100 km', ok: C => C.totalKm >= 100 },
    corona: { txt: 'cuando papá llegue al nivel 3', ok: C => C.nivel >= 3 },
    espada: { txt: 'cuando papá haga 5 sesiones de Forja', ok: C => Object.values(LS._dias ? LS._dias() : {}).reduce((a, x) => a + ((x.ejercicio || []).length ? 1 : 0), 0) >= 5 },
    capa: { txt: 'cuando papá lleve 7 días sin cerveza', ok: C => C.racha >= 7 || C.record >= 7 }
  };

  /* ---------------- accesorios ---------------- */
  LS.PEG_ACCES = {
    nada: { n: 'Nada', e: '∅' },
    corona: { n: 'Corona', e: '👑', bloqueo: 'corona', draw: m => `<path d="M${m.cx - 18} ${m.top + 2}l-4-20 11 9 7-13 7 13 11-9-4 20z" fill="#ffc83d" stroke="#c78f00" stroke-width="2"/><circle cx="${m.cx}" cy="${m.top - 6}" r="3" fill="#e53935"/>` },
    mago: { n: 'Gorro de mago', e: '🧙', draw: m => `<path d="M${m.cx - 22} ${m.top + 4}h44l-16-34z" fill="#5e35b1"/><path d="M${m.cx - 26} ${m.top + 4}h52" stroke="#4527a0" stroke-width="6" stroke-linecap="round"/><path d="M${m.cx - 4} ${m.top - 12}l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#ffd54f"/>` },
    lazo: { n: 'Lazo', e: '🎀', draw: m => `<g transform="translate(${m.cx + 16} ${m.top + 2})"><path d="M0 0l-14-9v18zM0 0l14-9v18z" fill="#ff5c93"/><circle r="4" fill="#d81b60"/></g>` },
    gafas: { n: 'Gafas de sabio', e: '👓', draw: m => `<g transform="translate(${m.cx} ${m.ojos})"><circle cx="-8" r="7.5" fill="#ffffff" fill-opacity=".3" stroke-width="2.6"/><circle cx="8" r="7.5" fill="#ffffff" fill-opacity=".3" stroke-width="2.6"/><path d="M-1 -1h2M-15.5-1l-6-3M15.5-1l6-3" fill="none" stroke-width="2.4"/></g>` },
    monoculo: { n: 'Monóculo', e: '🧐', draw: m => `<g transform="translate(${m.cx + 7} ${m.ojos})"><circle r="8" fill="#ffffff" fill-opacity=".3" stroke="#b8862b" stroke-width="2.6"/><path d="M6 6q6 12-2 22" fill="none" stroke="#b8862b" stroke-width="1.4"/></g>` },
    casco: { n: 'Casco vikingo', e: '🪓', draw: m => `<g transform="translate(${m.cx} ${m.top + 6})"><path d="M-21-8c-11-1-15-12-13-21 6 4 10 9 15 13zM21-8c11-1 15-12 13-21-6 4-10 9-15 13z" fill="#efe2c4"/><path d="M-22 0a22 19 0 0 1 44 0z" fill="#a9b0b5"/><path d="M0-19v19" stroke-width="1.6" fill="none"/><rect x="-25" y="-3" width="50" height="7" rx="3" fill="#8a7d6a"/></g>` },
    bigote: { n: 'Bigote', e: '👨', draw: m => `<path d="M${m.cx} ${m.ojos + 10}c-6-6-16-6-20 4 6-2 12 0 20-2 8 2 14 4 20 2-4-10-14-10-20-4z" fill="#4e342e"/>` },
    capa: { n: 'Capa de héroe', e: '🦸', bloqueo: 'capa', detras: 1, draw: m => `<path d="M${m.cx - 26} ${m.ojos + 14}l-14 46 18-6 10 8 6-8 6 8 10-8 18 6-14-46z" fill="#e53935"/>` },
    espada: { n: 'Espada', e: '⚔️', bloqueo: 'espada', draw: m => `<g transform="translate(${m.cx + 30} ${m.ojos + 12}) rotate(-35)"><rect x="-3" y="-40" width="6" height="36" rx="2" fill="#cfd8dc" stroke="#90a4ae" stroke-width="1.5"/><rect x="-11" y="-5" width="22" height="5" rx="2" fill="#8d6e63"/><rect x="-2.5" y="0" width="5" height="11" fill="#5d4037"/></g>` }
  };
  LS.PEG_PALABRAS = ['', '¡A tope!', '¡Crack!', '¡Tú puedes!', '¡Campeón!', '¡Bravo!', '¡Fuerza!', 'Te quiero', '¡Superpapá!', '¡Nivel up!', '¡Crítico!', '¡Misión cumplida!'];
  LS.PEG_ACABADOS = { normal: 'Papel', brillo: '✨ Barniz', purpurina: '💫 Polvo de hada', holo: '🌈 Mithril' };

  /* ---------------- pegatina por capas ---------------- */
  LS.pegatinaSVG2 = function (p) {
    const F = LS.PEG_FORMAS[p.forma] || LS.PEG_FORMAS.circulo, Dib = D[p.dibujo] || D.estrella, A = LS.PEG_ACCES[p.acces] || LS.PEG_ACCES.nada;
    const id = 'pg' + (uid++), [cx, cy, k] = F.c, fondo = suave(p.fondo || Dib.tint || LS.PEG_FONDOS[0]);
    const kk = p.palabra ? k * .9 : k, tr = `translate(${cx} ${p.palabra ? cy - 9 : cy}) scale(${kk}) translate(-60 -60)`;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 140 140"><defs><clipPath id="${id}c"><path d="${F.d}"/></clipPath>` +
      `<linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9a6c4"/><stop offset=".3" stop-color="#f1df9a"/><stop offset=".55" stop-color="#a9dcc4"/><stop offset=".8" stop-color="#a9c4e6"/><stop offset="1" stop-color="#c7ade0"/></linearGradient>` +
      `<radialGradient id="${id}w" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="${TINTA}" stop-opacity=".18"/></radialGradient>` +
      `<pattern id="${id}p" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0v5" stroke="${TINTA}" stroke-width=".7" opacity=".1"/></pattern></defs>` +
      // troquel: sombra, borde de papel blanco y filo de tinta
      `<path d="${F.d}" transform="translate(1.5 4)" fill="${TINTA}" opacity=".2" stroke="${TINTA}" stroke-width="13" stroke-linejoin="round"/>` +
      `<path d="${F.d}" fill="${PAPEL}" stroke="${TINTA}" stroke-width="14.5" stroke-linejoin="round"/>` +
      `<path d="${F.d}" fill="${PAPEL}" stroke="${PAPEL}" stroke-width="11" stroke-linejoin="round"/>` +
      `<path d="${F.d}" fill="${fondo}"/><g clip-path="url(#${id}c)"><path d="${F.d}" fill="url(#${id}p)"/>`;
    if (p.acabado === 'holo') s += `<path d="${F.d}" fill="url(#${id}h)" opacity=".55"/>`;
    s += `<g transform="${tr}">${tinta((A.detras && A.draw ? A.draw(Dib) : '') + Dib.inner + (!A.detras && A.draw ? A.draw(Dib) : ''), 2.4 / kk)}</g>`;
    s += `<path d="${F.d}" fill="url(#${id}w)"/>`;
    if (p.acabado === 'brillo' || p.acabado === 'holo') s += `<path d="M18 40c4-14 14-24 28-28" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/><circle cx="16" cy="52" r="3" fill="#fff" opacity=".7"/>`;
    if (p.acabado === 'purpurina') { let h = 7; for (let i = 0; i < 24; i++) { h = (h * 9301 + 49297) % 233280; const x = h % 120; h = (h * 9301 + 49297) % 233280; const y = h % 120, r = 1.5 + (i % 3); s += `<path d="M${x} ${y - r * 2}q${r * .3} ${r * 1.7} ${r * 2} ${r * 2}q${-r * 1.7} ${r * .3} ${-r * 2} ${r * 2}q${-r * .3} ${-r * 1.7} ${-r * 2} ${-r * 2}q${r * 1.7} ${-r * .3} ${r * 2} ${-r * 2}z" fill="${i % 3 ? '#fffaf0' : '#e8c66a'}" opacity=".95"/>`; } }
    s += `</g><path d="${F.d}" fill="none" stroke="${TINTA}" stroke-width="1.6" stroke-linejoin="round"/>`;
    if (p.palabra) {
      const txt = String(p.palabra).replace(/[<&>"]/g, ''), w = Math.min(108, 22 + txt.length * 6.6), y = 98;
      s += `<g transform="rotate(-4 60 ${y})" stroke="${TINTA}" stroke-linejoin="round"><path d="M${60 - w / 2 - 12} ${y - 7}l9 8-9 8h${w + 24}l-9-8 9-8z" fill="#6a2016" stroke-width="1.6"/>` +
        `<rect x="${60 - w / 2}" y="${y - 12}" width="${w}" height="24" rx="2" fill="#8b2e1f" stroke-width="1.8"/>` +
        `<path d="M${60 - w / 2 + 3} ${y - 8.5}h${w - 6}M${60 - w / 2 + 3} ${y + 8.5}h${w - 6}" stroke="#f3dcb4" stroke-width=".8" stroke-dasharray="2 2" opacity=".75"/>` +
        `<text x="60" y="${y + 5}" text-anchor="middle" stroke="none" font-family="Cardo, Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="14.5" fill="${PAPEL}">${txt}</text></g>`;
    }
    return s + '</svg>';
  };
  const memo = (fn, max = 400) => { const m = new Map(); return o => { const k = JSON.stringify(o); let v = m.get(k); if (v) return v; if (m.size > max) m.clear(); v = fn(o); m.set(k, v); return v; }; };
  LS.pegatinaURL2 = memo(p => 'data:image/svg+xml;utf8,' + encodeURIComponent(LS.pegatinaSVG2(p)));
  LS.nombrePegatina = p => p.palabra || (D[p.dibujo] ? D[p.dibujo].n : 'Pegatina');

  /* ---------------- forja de medallas ---------------- */
  LS.MED_FORMAS = { redonda: 'Redonda', estrella: 'Estrella', escudo: 'Escudo', hexagono: 'Hexágono', alas: 'Con alas', corazon: 'Corazón' };
  LS.MED_METALES = {
    bronce: { n: 'Bronce', c: ['#f0c9a0', '#b0703c', '#6e3d18'], tinta: '#4a250c' },
    plata: { n: 'Plata', c: ['#fbf8f0', '#bcc0c4', '#6f747a'], tinta: '#3d4248' },
    oro: { n: 'Oro', c: ['#fbecb0', '#d6a93e', '#8a5f0c'], tinta: '#5a3a00' },
    mithril: { n: 'Mithril', c: ['#f4fbff', '#bfd6e0', '#6f8fa0'], tinta: '#2e4652', arco: 1 }
  };
  LS.MED_CINTAS = ['#8b2e1f', '#3e6b3a', '#a8741a', '#2f5577', '#5e3d74', '#b5596a', '#c77a32', '#3f7c78', '#efe2c4', '#3a2816'];
  LS.MED_ICONOS = ['estrella', 'corazon', 'bota', 'huellas', 'yunque', 'mancuerna', 'caldero', 'hoja', 'fruta', 'zanahoria', 'judia', 'pez', 'llama', 'corona', 'trofeo', 'escudo', 'rayo', 'sol', 'luna', 'mapa', 'brujula', 'libro', 'espadas', 'destello'];
  LS.medallaSVG2 = function (m) {
    const id = 'md' + (uid++), M = LS.MED_METALES[m.metal] || LS.MED_METALES.oro, c1 = (m.cinta || [])[0] || LS.MED_CINTAS[0], c2 = (m.cinta || [])[1] || LS.MED_CINTAS[8];
    const cx = 60, cy = 86, R = 40, forma = m.forma || 'redonda';
    const shape = {
      redonda: `M${cx} ${cy - R}a${R} ${R} 0 1 1 0 ${2 * R}a${R} ${R} 0 0 1 0-${2 * R}z`,
      estrella: estrellaD(cx, cy, R + 6, R - 12, 8),
      escudo: `M${cx} ${cy - R}l${R} 12v24c0 26-18 42-${R} 48C${cx - 22} ${cy + 42} ${cx - R} ${cy + 26} ${cx - R} ${cy}v-24z`,
      hexagono: `M${cx} ${cy - R}l${R * .87} ${R / 2}v${R}l-${R * .87} ${R / 2}-${R * .87}-${R / 2}v-${R}z`,
      alas: `M${cx} ${cy - 32}a32 32 0 1 1 0 64a32 32 0 0 1 0-64z`,
      corazon: `M${cx} ${cy + 38}C${cx - 26} ${cy + 20} ${cx - 42} ${cy + 4} ${cx - 42} ${cy - 14} ${cx - 42} ${cy - 30} ${cx - 30} ${cy - 40} ${cx - 18} ${cy - 40}c8 0 14 4 18 11 4-7 10-11 18-11 12 0 24 10 24 26 0 18-16 34-42 52z`
    }[forma] || '';
    const grad = M.arco ? `<linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4fbff"/><stop offset=".3" stop-color="#d6e8ee"/><stop offset=".5" stop-color="#e9dcf0"/><stop offset=".7" stop-color="#cfe6dc"/><stop offset="1" stop-color="#8fadbc"/></linearGradient>`
      : `<radialGradient id="${id}g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${M.c[0]}"/><stop offset=".55" stop-color="${M.c[1]}"/><stop offset="1" stop-color="${M.c[2]}"/></radialGradient>`;
    const nombre = String(m.nombre || '').replace(/[<&>"]/g, '').toUpperCase().slice(0, 28);
    const ico = LS.GI && LS.GI[m.icono] ? `<g transform="scale(.0625)"><path d="${LS.GI[m.icono].d}"/></g>` : (LS.ICONOS || {})[m.icono] || (LS.ICONOS || {}).estrella || '';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140"><defs>${grad}<path id="${id}t" d="M${cx - 26.8} ${cy + 15.5}A31 31 0 1 1 ${cx + 26.8} ${cy + 15.5}"/></defs>` +
      `<g stroke="${TINTA}" stroke-width="1.6" stroke-linejoin="round"><path d="M82 2H64L50 50h18z" fill="${suave(c1)}"/><path d="M76 2h-6L56 50h6z" fill="${suave(c2)}" stroke="none"/><path d="M38 2h18l14 48H52z" fill="${suave(c1)}"/><path d="M44 2h6l14 48h-6z" fill="${suave(c2)}" stroke="none"/><path d="M38 2h18l14 48H52z" fill="none"/></g>` +
      `<rect x="43" y="44" width="34" height="9" rx="3" fill="url(#${id}g)" stroke="${TINTA}" stroke-width="1.6"/>`;
    if (forma === 'alas') s += `<path d="M28 80c-14-6-24-2-26 6 6-2 10 0 12 2-6 0-10 4-10 8 6-2 10 0 12 2-4 2-6 6-4 10 8-4 16-6 20-12z" fill="url(#${id}g)" stroke="${TINTA}" stroke-width="1.6"/><path d="M92 80c14-6 24-2 26 6-6-2-10 0-12 2 6 0 10 4 10 8-6-2-10 0-12 2 4 2 6 6 4 10-8-4-16-6-20-12z" fill="url(#${id}g)" stroke="${M.c[2]}" stroke-width="1.5"/>`;
    s += `<path d="${shape}" transform="translate(1.5 3)" fill="#000" opacity=".22"/><path d="${shape}" fill="url(#${id}g)" stroke="${TINTA}" stroke-width="2" stroke-linejoin="round"/><path d="${shape}" fill="none" stroke="${M.c[2]}" stroke-width="2.5" stroke-linejoin="round" transform="translate(${cx} ${cy}) scale(.9) translate(${-cx} ${-cy})" opacity=".7"/>`;
    if (forma === 'redonda' || forma === 'hexagono' || forma === 'alas') s += `<circle cx="${cx}" cy="${cy}" r="${forma === 'alas' ? 25 : 30}" fill="none" stroke="${M.tinta}" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="2 2.5"/>`;
    if (nombre && (forma === 'redonda' || forma === 'hexagono')) s += `<text font-family="Cardo, Georgia, serif" font-weight="700" font-size="${Math.min(8, 128 / Math.max(1, nombre.length * .7)).toFixed(1)}" letter-spacing=".4" fill="${M.tinta}"><textPath href="#${id}t" startOffset="50%" text-anchor="middle">${nombre}</textPath></text>`;
    const sz = forma === 'alas' ? 30 : forma === 'estrella' ? 30 : 34, oy = forma === 'corazon' ? -8 : forma === 'escudo' ? -4 : 0;
    s += `<g transform="translate(${cx - sz / 2 + .8} ${cy - sz / 2 + oy + 1.2}) scale(${sz / 32})" fill="#fff" opacity=".55">${ico}</g><g transform="translate(${cx - sz / 2} ${cy - sz / 2 + oy}) scale(${sz / 32})" fill="${M.tinta}" style="color:${M.tinta}">${ico}</g>`;
    s += `<ellipse cx="${cx - 14}" cy="${cy - 22}" rx="14" ry="6" fill="#fff" opacity=".35" transform="rotate(-25 ${cx - 14} ${cy - 22})"/>`;
    return s + '</svg>';
  };
  LS.medallaURL2 = memo(m => 'data:image/svg+xml;utf8,' + encodeURIComponent(LS.medallaSVG2(m)));

  /* ---------------- condiciones de medalla ---------------- */
  LS.COND_MEDALLA = [
    { id: 'km', e: '🥾', c: 'Caminar kilómetros', t: n => `Caminar ${n} km`, ops: [10, 20, 30, 50, 100] },
    { id: 'cerveza', e: '🍺', c: 'Días seguidos sin cerveza', t: n => `${n} días seguidos sin cerveza`, ops: [7, 14, 30, 60] },
    { id: 'forja', e: '💪', c: 'Sesiones de Forja', t: n => `${n} ${n === 1 ? 'sesión' : 'sesiones'} de Forja`, ops: [3, 5, 10, 20] },
    { id: 'fruta', e: '🍎', c: 'Días con fruta', t: n => `${n} días comiendo fruta`, ops: [3, 5, 7, 14] },
    { id: 'verdura', e: '🥦', c: 'Días con verdura', t: n => `${n} días con verdura`, ops: [3, 5, 7, 14] },
    { id: 'legumbre', e: '🫘', c: 'Días con legumbre', t: n => `${n} días con legumbre`, ops: [2, 4, 8] },
    { id: 'pescado', e: '🐟', c: 'Días con pescado', t: n => `${n} días con pescado`, ops: [2, 3, 6] },
    { id: 'pasos', e: '👣', c: 'Días de 7.000 pasos', t: n => `${n} días de 7.000 pasos`, ops: [3, 5, 10] },
    { id: 'comida5', e: '⭐', c: 'Días comiendo genial', t: n => `${n} ${n === 1 ? 'día' : 'días'} comiendo genial (5 de 5)`, ops: [1, 3, 5, 10] },
    { id: 'lecturas', e: '📖', c: 'Lecturas del Cuaderno', t: n => `Leer ${n} lecturas`, ops: [3, 5, 10] }
  ];
  LS.textoCond = c => { const x = LS.COND_MEDALLA.find(y => y.id === c.id); return x ? x.t(c.n) : ''; };

  /* lo que ya se envió antes también se ve con el nuevo trazo */
  const pegV1 = LS.pegatinaURL;
  LS.pegatinaURL = id => D[id] ? LS.pegatinaURL2({ dibujo: id, forma: 'circulo' }) : pegV1(id);
  const FORMA_V1 = { circulo: 'redonda', estrella: 'estrella', escudo: 'escudo' };
  LS.medallaSVG = m => LS.medallaSVG2({ forma: FORMA_V1[m.forma] || 'redonda', metal: 'oro', cinta: [m.color || '#8b2e1f', '#efe2c4'], icono: (LS.EMOJI_ICONO || {})[m.emoji] || 'estrella', nombre: m.nombre });
})();

/* ---------- piezas sueltas, láminas para colorear y fondos de escena (taller de arte) ---------- */
(function () {
  const LS = window.LS, TINTA = '#3a2816';
  const D = () => LS.PEG_DIBUJOS;
  const url = s => 'data:image/svg+xml;utf8,' + encodeURIComponent(s);
  const cache = {};
  // el dibujo solo, con su tinta y acuarela, sin troquel de pegatina
  LS.piezaInner = k => cache['i' + k] || (cache['i' + k] = `<g stroke="${TINTA}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${LS.tonoCuaderno(D()[k].inner)}</g>`);
  LS.piezaURL = k => cache['p' + k] || (cache['p' + k] = url(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${LS.piezaInner(k)}</svg>`));
  // lámina: solo las líneas de tinta, para rellenar con el bote
  LS.LAMINAS_FUERA = { arcoiris: 1 };
  LS.laminaSVG = (k, size) => {
    let s = D()[k].inner
      .replace(/<(circle|ellipse|path|rect)\b[^>]*opacity=[^>]*\/>/g, '')
      .replace(/<(circle|ellipse|path|rect|polygon)\b([^>]*)\/>/g, (m, t, a) => `<${t}${a.replace(/\sfill="[^"]*"/g, '').replace(/\sfill-opacity="[^"]*"/g, '').replace(/\sstroke="(?!none)[^"]*"/g, '')}/>`)
      .replace(/<text\b([^>]*)>/g, (m, a) => `<text${a.replace(/\sfill="[^"]*"/g, '')} fill="${TINTA}">`);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -8 136 136"${size ? ` width="${size}" height="${size}"` : ''}><g fill="none" stroke="${TINTA}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">${s}</g></svg>`;
  };
  LS.laminaURL = (k, size) => cache['l' + k + (size || '')] || (cache['l' + k + (size || '')] = url(LS.laminaSVG(k, size)));

  // fondos de escena (caja 120×120), pasados por la misma acuarela y tinta
  const F = {
    bosque: { n: 'Bosque', e: '🌳', s: `<rect width="120" height="120" fill="#cfe4ff"/><circle cx="96" cy="20" r="9" fill="#ffe07a"/><path d="M0 70c20-14 40-16 60-8s40 6 60-4v62H0z" fill="#9fd49a"/><path d="M0 80c30-10 60-8 120 0v40H0z" fill="#8bc34a"/><path d="M52 120c4-14 18-20 14-30s-12-10-8-18" fill="none" stroke="#e8d3a8" stroke-width="9"/><path d="M14 74l10-30 10 30z" fill="#4c9a52"/><path d="M22 74h4v8h-4z" fill="#8d6e63"/><path d="M92 70l12-34 12 34z" fill="#3f8a4a"/><path d="M102 70h4v9h-4z" fill="#8d6e63"/><path d="M76 78l7-20 7 20z" fill="#5aa55f"/><circle cx="20" cy="104" r="2" fill="#e53935"/><circle cx="96" cy="108" r="2" fill="#fdd835"/><circle cx="30" cy="112" r="2" fill="#fff"/>` },
    castillo: { n: 'Castillo', e: '🏰', s: `<rect width="120" height="120" fill="#e3d4f2"/><path d="M0 46c20 4 40-2 60 2s40-2 60 2V0H0z" fill="#cfd9ee"/><path d="M34 76V40h8v-6h6v6h24v-6h6v6h8v36z" fill="#b8aa96"/><path d="M30 40h16l-8-12zM74 40h16l-8-12z" fill="#c2413c"/><path d="M38 28v-8l7 3-7 3" fill="#ffca28"/><path d="M54 76V62a6 6 0 0 1 12 0v14z" fill="#6d4c41"/><rect x="40" y="48" width="4" height="7" rx="2" fill="#5d4037"/><rect x="76" y="48" width="4" height="7" rx="2" fill="#5d4037"/><path d="M0 76c30-6 90-6 120 0v44H0z" fill="#9fb88a"/><path d="M54 76c-4 16-16 30-20 44h52c-4-14-16-28-20-44z" fill="#e8d3a8"/>` },
    mazmorra: { n: 'Mazmorra', e: '🕯️', s: `<rect width="120" height="120" fill="#7d7b8a"/>${[0, 1, 2, 3, 4, 5].map(r => `<path d="M0 ${r * 14 + 14}h120" stroke="#5e5c6b" stroke-width="1.2"/>` + [0, 1, 2, 3, 4].map(c => `<path d="M${c * 28 + (r % 2 ? 14 : 0)} ${r * 14}v14" stroke="#5e5c6b" stroke-width="1.2"/>`).join('')).join('')}<path d="M40 88V52a20 20 0 0 1 40 0v36z" fill="#3a2f3a"/><path d="M0 88h120v32H0z" fill="#6d5a4a"/><path d="M0 88h120" stroke="#4e3e33" stroke-width="2"/><rect x="14" y="44" width="5" height="12" fill="#5d4037"/><ellipse cx="16.5" cy="40" rx="5" ry="8" fill="#ffa726"/><ellipse cx="16.5" cy="42" rx="2.5" ry="4" fill="#ffe082"/><rect x="101" y="44" width="5" height="12" fill="#5d4037"/><ellipse cx="103.5" cy="40" rx="5" ry="8" fill="#ffa726"/><ellipse cx="103.5" cy="42" rx="2.5" ry="4" fill="#ffe082"/><path d="M84 104h18v10H84z" fill="#a8743f"/><path d="M84 104c0-6 4-9 9-9s9 3 9 9z" fill="#bf8a50"/>` },
    playa: { n: 'Playa', e: '🏖️', s: `<rect width="120" height="120" fill="#cfe9f7"/><circle cx="24" cy="22" r="10" fill="#ffd54f"/><path d="M0 56h120v30H0z" fill="#4fa3c7"/><path d="M0 64q10-4 20 0t20 0 20 0 20 0 20 0 20 0M0 74q10-4 20 0t20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M0 84c30-4 90-6 120-2v38H0z" fill="#f3d9a4"/><path d="M96 84c-2-16 0-28 6-40" fill="none" stroke="#8d6e63" stroke-width="4"/><path d="M102 44c-8-6-18-4-22 2 8-2 14 0 22-2zM102 44c8-8 18-6 20 0-8-2-14 0-20 0zM102 44c-2-8 4-14 12-14-4 4-8 8-12 14z" fill="#43a047"/><path d="M22 104l6-3 2 6z" fill="#f48fb1"/><circle cx="60" cy="108" r="3" fill="#fff"/>` },
    noche: { n: 'Acampada', e: '🏕️', s: `<rect width="120" height="120" fill="#2f3b66"/><path d="M92 18a10 10 0 1 0 8 16 8 8 0 1 1-8-16z" fill="#f3e3bf"/>${[[14, 14], [30, 30], [50, 12], [70, 26], [110, 50], [8, 44], [60, 44]].map(([x, y]) => `<path d="M${x} ${y - 2.5}l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z" fill="#ffe082"/>`).join('')}<path d="M0 74c24-16 48-16 72-6s36 4 48-2v54H0z" fill="#3c5a4a"/><path d="M0 88c40-8 80-8 120 0v32H0z" fill="#4a6e52"/><path d="M14 98l18-30 18 30z" fill="#d98c7a"/><path d="M32 68v30" stroke="#3a2816" stroke-width="1.2"/><path d="M28 98l4-12 4 12z" fill="#6a2016"/><path d="M78 104h20M80 108l16-6" stroke="#6d4c41" stroke-width="3"/><path d="M88 102c-6-4-4-12 0-16 1 5 6 6 6 11 0 3-3 5-6 5z" fill="#ffa726"/><path d="M88 102c-2-2-2-6 0-8 1 3 3 3 3 5s-1 3-3 3z" fill="#ffe082"/>` },
    montana: { n: 'Montaña', e: '⛰️', s: `<rect width="120" height="120" fill="#d6e9f2"/><path d="M-4 80l30-48 18 24 20-38 34 62z" fill="#8d9db6"/><path d="M44 56l20-38 12 22-6-2-6 8-6-4-6 6z" fill="#fff"/><path d="M26 32l-8 13 5-2 3 5 4-5 4 2z" fill="#fff"/><path d="M0 80c40-6 80-6 120 0v40H0z" fill="#9fb88a"/><ellipse cx="78" cy="96" rx="26" ry="7" fill="#86a6b8"/><path d="M60 96q6-2 12 0M80 98q6-2 12 0" fill="none" stroke="#fff" stroke-width="1"/><path d="M14 110l6-14 6 14z" fill="#3f8a4a"/><path d="M104 112l5-12 5 12z" fill="#4c9a52"/>` },
    pergamino: { n: 'Hoja en blanco', e: '📜', s: `<rect width="120" height="120" fill="#fbf4e2"/>` }
  };
  LS.ESC_FONDOS = F;
  LS.fondoEscena = k => cache['f' + k] || (cache['f' + k] = `<g stroke="${TINTA}" stroke-width=".8" stroke-linejoin="round">${LS.tonoCuaderno((F[k] || F.pergamino).s)}</g>`);
  LS.fondoURL = k => cache['u' + k] || (cache['u' + k] = url(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${LS.fondoEscena(k)}</svg>`));
})();
