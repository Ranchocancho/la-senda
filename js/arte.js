/* La Senda · Taller de arte de la Compañía
   Tres puertas que no dependen de saber dibujar: colorear láminas con el bote,
   montar una escena con personajes, y dibujo libre con trucos (trazo suavizado,
   espejo, pinceles mágicos, sellos y deshacer sin miedo).
   El nodo del taller es persistente: la app lo vuelve a colocar tras cada render
   y el lienzo no se pierde. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS, W = 600, PAPEL = '#fffdf7', TINTA = '#3a2816';
  const PALETA = ['#3a2816', '#8b2e1f', '#d1495b', '#f08a8a', '#e98a3a', '#f0b13a', '#f3d36b', '#9fd49a', '#5aa55f', '#3e6b3a', '#7cc7c4', '#86a6b8', '#2f5577', '#7b5ea7', '#c7a2d6', '#a8743f', '#e8d3a8', '#fffdf7'];
  const TAM = { S: .6, M: 1, L: 1.8 };
  const HERR_LIBRE = [['lapiz', '✏️', 'Lápiz'], ['rotu', '🖊️', 'Rotulador'], ['acuarela', '🖌️', 'Acuarela'], ['arcoiris', '🌈', 'Arcoíris'], ['purpurina', '💫', 'Purpurina'], ['sello', '🐲', 'Sellos'], ['bote', '🪣', 'Bote'], ['goma', '🧽', 'Goma']];
  const HERR_COLOR = [['bote', '🪣', 'Bote'], ['rotu', '🖊️', 'Rotulador'], ['goma', '🧽', 'Goma']];
  const MAX_PIEZAS = 24, MAX_HIST = 12;

  let root, base, bctx, lin, lctx, svg, top, herr, linAlpha = null, opts = {};
  const st = {};
  function nuevoEstado() {
    Object.assign(st, { modo: null, lamina: null, herr: 'bote', color: PALETA[5], tam: 'M', espejo: false, sello: 'dragon', catSello: 'mazmorra', fondoLibre: 'papel',
      esc: { fondo: 'bosque', piezas: [], sel: -1, cat: 'compania', panel: 'personajes' }, dirty: false, hist: [], redo: [], verLaminas: false });
  }
  nuevoEstado();
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const iz = h => LS.iconizar ? LS.iconizar(h) : h;
  const libre = k => !opts.bloqueado || !opts.bloqueado(k);
  const imgs = {};
  const imagen = (src) => imgs[src] || (imgs[src] = new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; }));

  /* ---------------- montaje ---------------- */
  function crear() {
    root = document.createElement('div'); root.className = 'arte';
    root.innerHTML = `<div class="atop"></div><div class="alienzo"><canvas class="abase" width="${W}" height="${W}"></canvas><canvas class="alin" width="${W}" height="${W}"></canvas><svg class="aesc" viewBox="0 0 ${W} ${W}" xmlns="http://www.w3.org/2000/svg"></svg></div><div class="aherr"></div>`;
    base = root.querySelector('.abase'); bctx = base.getContext('2d', { willReadFrequently: true });
    lin = root.querySelector('.alin'); lctx = lin.getContext('2d', { willReadFrequently: true });
    svg = root.querySelector('.aesc'); top = root.querySelector('.atop'); herr = root.querySelector('.aherr');
    root.addEventListener('click', clic);
    base.addEventListener('pointerdown', abajo); base.addEventListener('pointermove', mover);
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => base.addEventListener(ev, arriba));
    svg.addEventListener('pointerdown', escAbajo); svg.addEventListener('pointermove', escMover);
    ['pointerup', 'pointercancel'].forEach(ev => svg.addEventListener(ev, escArriba));
    limpiarLienzo();
  }
  function limpiarLienzo() {
    bctx.globalAlpha = 1; bctx.globalCompositeOperation = 'source-over';
    bctx.fillStyle = st.fondoLibre === 'pergamino' && st.modo === 'libre' ? '#f6ead0' : PAPEL; bctx.fillRect(0, 0, W, W);
    if (st.fondoLibre === 'pergamino' && st.modo === 'libre') { // fibras de papel
      let h = 11; bctx.strokeStyle = 'rgba(120,90,50,.07)'; bctx.lineWidth = 1;
      for (let i = 0; i < 220; i++) { h = (h * 9301 + 49297) % 233280; const x = h % W; h = (h * 9301 + 49297) % 233280; const y = h % W; bctx.beginPath(); bctx.moveTo(x, y); bctx.lineTo(x + 8 + (h % 14), y + (h % 5) - 2); bctx.stroke(); }
    }
    lctx.clearRect(0, 0, W, W); linAlpha = null;
  }
  LS.arte = {
    montar(lugar, o) {
      opts = o || {};
      if (!root) crear();
      lugar.replaceWith(root);
      pintarUI();
    },
    reset() { nuevoEstado(); if (root) { limpiarLienzo(); svg.innerHTML = ''; } },
    tieneAlgo: () => !!st.dirty,
    modo: () => st.modo,
    async exportar() {
      const ex = document.createElement('canvas'); ex.width = ex.height = W; const c = ex.getContext('2d');
      if (st.modo === 'escena') {
        const im = await imagen('data:image/svg+xml;utf8,' + encodeURIComponent(escenaSVG(false)));
        c.fillStyle = PAPEL; c.fillRect(0, 0, W, W); if (im) c.drawImage(im, 0, 0, W, W);
      } else { c.drawImage(base, 0, 0); c.drawImage(lin, 0, 0); }
      let u = ex.toDataURL('image/webp', .72);
      if (!u.startsWith('data:image/webp')) u = ex.toDataURL('image/jpeg', .8);
      return u;
    }
  };

  /* ---------------- interfaz ---------------- */
  function pintarUI() {
    root.dataset.modo = st.modo || '';
    const lz = root.querySelector('.alienzo');
    if (!st.modo) {
      top.innerHTML = ''; lz.style.display = 'none';
      herr.innerHTML = iz(`<p class="small muted" style="margin:0 0 8px">¿Qué te apetece hacer hoy?</p><div class="puertas">
        <button data-art="modo" data-v="colorear"><img src="${LS.laminaURL('dragon')}" alt=""><b>Colorear una lámina</b><span>Tocas y se rellena solo, sin salirte</span></button>
        <button data-art="modo" data-v="escena"><img src="${LS.fondoURL('castillo')}" alt=""><b>Montar una escena</b><span>Pon a la Compañía donde quieras</span></button>
        <button data-art="modo" data-v="libre"><img src="${LS.piezaURL('libro')}" alt=""><b>Dibujo libre</b><span>Con trucos mágicos: espejo, arcoíris…</span></button></div>`);
      return;
    }
    const nombre = { colorear: 'Colorear', escena: 'Escena', libre: 'Dibujo libre' }[st.modo];
    const puedeDes = st.modo === 'escena' ? st.esc.piezas.length : st.hist.length;
    top.innerHTML = iz(`<button class="btn ghost sm" data-art="salir">‹ Otra obra</button><b class="grow">${nombre}</b>
      <button class="abtn" data-art="deshacer" ${puedeDes ? '' : 'disabled'} title="Deshacer">↶</button>${st.modo !== 'escena' ? `<button class="abtn" data-art="rehacer" ${st.redo.length ? '' : 'disabled'} title="Rehacer">↷</button>` : ''}`);
    if (st.modo === 'colorear' && (!st.lamina || st.verLaminas)) {
      lz.style.display = 'none';
      const cats = LS.PEG_CATS, cat = st.catLam || 'compania';
      herr.innerHTML = iz(`<p class="small muted" style="margin:0 0 6px">Elige una lámina:</p><div class="chips acats">${Object.entries(cats).map(([k, n]) => `<button class="chip ${cat === k ? 'on' : ''}" data-art="catLam" data-v="${k}">${n}</button>`).join('')}</div>
        <div class="alams">${Object.entries(LS.PEG_DIBUJOS).filter(([k, v]) => v.cat === cat && !LS.LAMINAS_FUERA[k] && libre(v.bloqueo)).map(([k, v]) => `<button data-art="lamina" data-v="${k}" title="${esc(v.n)}"><img src="${LS.laminaURL(k)}" alt="${esc(v.n)}"></button>`).join('')}</div>`);
      return;
    }
    lz.style.display = '';
    base.style.display = st.modo === 'escena' ? 'none' : ''; lin.style.display = st.modo === 'colorear' ? '' : 'none'; svg.style.display = st.modo === 'escena' ? '' : 'none';
    if (st.modo === 'escena') { pintarEscena(); herr.innerHTML = iz(panelEscena()); return; }
    const H = st.modo === 'colorear' ? HERR_COLOR : HERR_LIBRE;
    let h = `<div class="aherrs">${H.map(([k, e, n]) => `<button class="${st.herr === k ? 'on' : ''}" data-art="herr" data-v="${k}"><span>${e}</span>${n}</button>`).join('')}</div>`;
    if (st.herr === 'sello') {
      h += `<div class="chips acats">${Object.entries(LS.PEG_CATS).map(([k, n]) => `<button class="chip ${st.catSello === k ? 'on' : ''}" data-art="catSello" data-v="${k}">${n}</button>`).join('')}</div>
        <div class="asellos">${Object.entries(LS.PEG_DIBUJOS).filter(([, v]) => v.cat === st.catSello && libre(v.bloqueo)).map(([k, v]) => `<button class="${st.sello === k ? 'on' : ''}" data-art="sello" data-v="${k}" title="${esc(v.n)}"><img src="${LS.piezaURL(k)}" alt=""></button>`).join('')}</div>`;
    } else if (st.herr !== 'goma' && st.herr !== 'arcoiris') {
      h += `<div class="apaleta">${PALETA.map(c => `<button class="${st.color === c ? 'on' : ''}" style="background:${c}" data-art="color" data-v="${c}" aria-label="color"></button>`).join('')}</div>`;
    }
    h += `<div class="aopc">${st.herr !== 'bote' ? `<div class="seg atam">${[['S', 'Fino'], ['M', 'Medio'], ['L', 'Gordo']].map(([k, n]) => `<button class="${st.tam === k ? 'on' : ''}" data-art="tam" data-v="${k}">${st.herr === 'sello' ? { S: 'Pequeño', M: 'Mediano', L: 'Grande' }[k] : n}</button>`).join('')}</div>` : ''}
      ${st.modo === 'libre' ? `<button class="chip ${st.espejo ? 'on' : ''}" data-art="espejo">🦋 Espejo ${st.espejo ? 'sí' : 'no'}</button>` : `<button class="chip" data-art="otraLam">🖼️ Otra lámina</button>`}
      ${st.modo === 'libre' && !st.dirty ? `<button class="chip ${st.fondoLibre === 'pergamino' ? 'on' : ''}" data-art="papel">📜 Papel ${st.fondoLibre === 'pergamino' ? 'pergamino' : 'blanco'}</button>` : ''}</div>`;
    herr.innerHTML = iz(h);
  }
  function clic(e) {
    const b = e.target.closest('[data-art]'); if (!b || !root.contains(b)) return;
    e.preventDefault();
    const a = b.dataset.art, v = b.dataset.v;
    switch (a) {
      case 'modo': st.modo = v; st.herr = v === 'colorear' ? 'bote' : 'rotu'; st.color = v === 'colorear' ? PALETA[5] : PALETA[0]; st.hist = []; st.redo = []; st.dirty = false; limpiarLienzo(); svg.innerHTML = ''; break;
      case 'salir': if (st.dirty && !confirm('¿Empezar otra obra? La de ahora se borrará.')) return; LS.arte.reset(); break;
      case 'catLam': st.catLam = v; break;
      case 'lamina': {
        if (st.dirty && st.lamina && st.lamina !== v && !confirm('¿Cambiar de lámina? Se borrará lo que has coloreado.')) return;
        st.lamina = v; st.verLaminas = false; st.hist = []; st.redo = []; st.dirty = false; limpiarLienzo();
        imagen(LS.laminaURL(v, W)).then(im => { if (!im || st.lamina !== v) return; lctx.clearRect(0, 0, W, W); lctx.drawImage(im, 0, 0, W, W); const d = lctx.getImageData(0, 0, W, W).data; linAlpha = new Uint8Array(W * W); for (let i = 0; i < W * W; i++) linAlpha[i] = d[i * 4 + 3]; });
        break;
      }
      case 'otraLam': st.verLaminas = true; break;
      case 'herr': st.herr = v; if (v === 'sello') imagen(LS.piezaURL(st.sello)); break;
      case 'color': st.color = v; break;
      case 'tam': st.tam = v; break;
      case 'espejo': st.espejo = !st.espejo; break;
      case 'papel': st.fondoLibre = st.fondoLibre === 'pergamino' ? 'papel' : 'pergamino'; limpiarLienzo(); break;
      case 'catSello': st.catSello = v; break;
      case 'sello': st.sello = v; imagen(LS.piezaURL(v)); break;
      case 'deshacer': deshacer(); break;
      case 'rehacer': rehacer(); break;
      // escena
      case 'escPanel': st.esc.panel = v; break;
      case 'escCat': st.esc.cat = v; break;
      case 'escFondo': st.esc.fondo = v; st.dirty = true; break;
      case 'escPieza': ponerPieza(v); break;
      case 'escAcc': accionPieza(v); break;
    }
    pintarUI(); avisar();
  }
  const avisar = () => opts.onCambio && opts.onCambio();

  /* ---------------- historia ---------------- */
  function guardarPaso() { st.hist.push(bctx.getImageData(0, 0, W, W)); if (st.hist.length > MAX_HIST) st.hist.shift(); st.redo = []; }
  function deshacer() {
    if (st.modo === 'escena') { st.esc.piezas.pop(); st.esc.sel = -1; st.dirty = st.esc.piezas.length > 0 || st.esc.fondo !== 'bosque'; return; }
    if (!st.hist.length) return; st.redo.push(bctx.getImageData(0, 0, W, W)); bctx.putImageData(st.hist.pop(), 0, 0);
  }
  function rehacer() { if (!st.redo.length) return; st.hist.push(bctx.getImageData(0, 0, W, W)); bctx.putImageData(st.redo.pop(), 0, 0); }

  /* ---------------- pintar ---------------- */
  let pinta = false, sm = null, prev = null, mid = null, hue = 0;
  const pos = e => { const r = base.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * W / r.height]; };
  const espejar = p => [W - p[0], p[1]];
  function abajo(e) {
    if (st.modo !== 'colorear' && st.modo !== 'libre') return;
    const p = pos(e);
    guardarPaso();
    if (st.herr === 'bote') { if (!rellenar(Math.floor(p[0]), Math.floor(p[1]), st.color)) st.hist.pop(); else marcar(); return; }
    if (st.herr === 'sello') { sellar(p); if (st.espejo) sellar(espejar(p), true); marcar(); return; }
    pinta = true; base.setPointerCapture(e.pointerId);
    sm = p; prev = p; mid = p;
    trazo(p, p, p); if (st.espejo) trazo(espejar(p), espejar(p), espejar(p));
  }
  function mover(e) {
    if (!pinta) return;
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of (evs.length ? evs : [e])) {
      const p = pos(ev), k = st.herr === 'lapiz' ? .55 : .4; // trazo suavizado: el pincel sigue al dedo con un poco de calma
      sm = [sm[0] + (p[0] - sm[0]) * k, sm[1] + (p[1] - sm[1]) * k];
      const m2 = [(prev[0] + sm[0]) / 2, (prev[1] + sm[1]) / 2];
      trazo(mid, prev, m2); if (st.espejo) trazo(espejar(mid), espejar(prev), espejar(m2));
      mid = m2; prev = sm;
    }
  }
  function arriba() { if (!pinta) return; pinta = false; trazo(mid, prev, prev); if (st.espejo) trazo(espejar(mid), espejar(prev), espejar(prev)); marcar(); }
  function marcar() { if (!st.dirty) { st.dirty = true; pintarUI(); } else { const b = top.querySelector('[data-art="deshacer"]'); if (b) b.disabled = false; } avisar(); }
  function trazo(a, c, b) {
    const t = TAM[st.tam], x = bctx;
    x.save(); x.lineCap = x.lineJoin = 'round'; x.globalAlpha = 1;
    const curva = () => { x.beginPath(); x.moveTo(a[0], a[1]); x.quadraticCurveTo(c[0], c[1], b[0], b[1]); x.stroke(); };
    switch (st.herr) {
      case 'lapiz': x.strokeStyle = st.color; x.lineWidth = 4 * t; x.globalAlpha = .85; curva(); break;
      case 'rotu': x.strokeStyle = st.color; x.lineWidth = 12 * t; curva(); break;
      case 'acuarela': x.strokeStyle = st.color; x.lineWidth = 28 * t; x.globalAlpha = .14; curva(); break;
      case 'arcoiris': hue = (hue + 5) % 360; x.strokeStyle = `hsl(${hue} 62% 62%)`; x.lineWidth = 14 * t; curva(); break;
      case 'goma': x.strokeStyle = st.fondoLibre === 'pergamino' && st.modo === 'libre' ? '#f6ead0' : PAPEL; x.lineWidth = 26 * t; curva(); break;
      case 'purpurina': {
        x.strokeStyle = st.color; x.lineWidth = 3 * t; x.globalAlpha = .5; curva(); x.globalAlpha = 1;
        for (let i = 0; i < 2; i++) {
          const r = (2 + Math.random() * 4) * t, px = b[0] + (Math.random() - .5) * 22 * t, py = b[1] + (Math.random() - .5) * 22 * t;
          x.fillStyle = [st.color, '#fffaf0', '#e8c66a'][Math.floor(Math.random() * 3)];
          x.beginPath(); x.moveTo(px, py - r); x.quadraticCurveTo(px, py, px + r, py); x.quadraticCurveTo(px, py, px, py + r); x.quadraticCurveTo(px, py, px - r, py); x.quadraticCurveTo(px, py, px, py - r); x.fill();
        }
        break;
      }
    }
    x.restore();
  }
  function sellar(p, espejo) {
    imagen(LS.piezaURL(st.sello)).then(im => {
      if (!im) return; const s = 170 * TAM[st.tam];
      bctx.save(); bctx.translate(p[0], p[1]); if (espejo) bctx.scale(-1, 1); bctx.drawImage(im, -s / 2, -s / 2, s, s); bctx.restore();
    });
  }
  // bote: relleno por barrido; en las láminas, la tinta hace de muro
  function rellenar(x, y, col) {
    if (x < 0 || y < 0 || x >= W || y >= W) return false;
    const img = bctx.getImageData(0, 0, W, W), d = img.data, L = st.modo === 'colorear' ? linAlpha : null;
    if (L && L[y * W + x] > 90) return false;
    const i0 = (y * W + x) * 4, r0 = d[i0], g0 = d[i0 + 1], b0 = d[i0 + 2];
    const n = parseInt(col.slice(1), 16), r1 = n >> 16 & 255, g1 = n >> 8 & 255, b1 = n & 255;
    if (Math.abs(r0 - r1) + Math.abs(g0 - g1) + Math.abs(b0 - b1) < 6) return false;
    const tol = L ? 90 : 60, vis = new Uint8Array(W * W);
    const igual = p => { if (vis[p] || (L && L[p] > 90)) return false; const j = p * 4; return Math.abs(d[j] - r0) + Math.abs(d[j + 1] - g0) + Math.abs(d[j + 2] - b0) <= tol; };
    const pila = [x, y];
    while (pila.length) {
      const yy = pila.pop(); let xx = pila.pop();
      let p = yy * W + xx; while (xx > 0 && igual(p - 1)) { xx--; p--; }
      let arr = false, abj = false;
      while (xx < W && igual(p)) {
        vis[p] = 1; const j = p * 4; d[j] = r1; d[j + 1] = g1; d[j + 2] = b1; d[j + 3] = 255;
        if (yy > 0) { const q = p - W; if (igual(q)) { if (!arr) { pila.push(xx, yy - 1); arr = true; } } else arr = false; }
        if (yy < W - 1) { const q = p + W; if (igual(q)) { if (!abj) { pila.push(xx, yy + 1); abj = true; } } else abj = false; }
        xx++; p++;
      }
    }
    // un píxel más bajo la tinta para que no quede halo blanco
    if (L) for (let p = W; p < W * W - W; p++) if (!vis[p] && L[p] > 0 && (vis[p - 1] || vis[p + 1] || vis[p - W] || vis[p + W])) { const j = p * 4; d[j] = r1; d[j + 1] = g1; d[j + 2] = b1; }
    bctx.putImageData(img, 0, 0);
    return true;
  }

  /* ---------------- escena ---------------- */
  function panelEscena() {
    const E = st.esc, p = E.piezas[E.sel];
    let h = `<div class="seg apan">${[['personajes', '🐲 Personajes'], ['fondo', '🏞️ Fondo']].map(([k, n]) => `<button class="${E.panel === k ? 'on' : ''}" data-art="escPanel" data-v="${k}">${n}</button>`).join('')}</div>`;
    if (p) h += `<div class="asel"><img src="${LS.piezaURL(p.k)}" alt=""><button data-art="escAcc" data-v="mas" title="Más grande">➕</button><button data-art="escAcc" data-v="menos" title="Más pequeño">➖</button><button data-art="escAcc" data-v="izq" title="Girar">↺</button><button data-art="escAcc" data-v="der" title="Girar">↻</button><button data-art="escAcc" data-v="voltear" title="Darle la vuelta">⇋</button><button data-art="escAcc" data-v="delante" title="Traer delante">⬆</button><button data-art="escAcc" data-v="quitar" title="Quitar">✕</button></div>`;
    else h += `<p class="small muted" style="margin:6px 0">Toca un personaje para ponerlo. Luego arrástralo con el dedo; tócalo para hacerlo grande, girarlo o darle la vuelta.</p>`;
    if (E.panel === 'fondo') h += `<div class="afondos">${Object.entries(LS.ESC_FONDOS).map(([k, f]) => `<button class="${E.fondo === k ? 'on' : ''}" data-art="escFondo" data-v="${k}"><img src="${LS.fondoURL(k)}" alt=""><span>${esc(f.n)}</span></button>`).join('')}</div>`;
    else h += `<div class="chips acats">${Object.entries(LS.PEG_CATS).map(([k, n]) => `<button class="chip ${E.cat === k ? 'on' : ''}" data-art="escCat" data-v="${k}">${n}</button>`).join('')}</div>
      <div class="asellos">${Object.entries(LS.PEG_DIBUJOS).filter(([, v]) => v.cat === E.cat && libre(v.bloqueo)).map(([k, v]) => `<button data-art="escPieza" data-v="${k}" title="${esc(v.n)}"><img src="${LS.piezaURL(k)}" alt=""></button>`).join('')}</div>`;
    return h;
  }
  const trPieza = p => `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.r}) scale(${(p.f ? -1 : 1) * p.s} ${p.s}) translate(-60 -60)`;
  function escenaSVG(conSel) {
    const E = st.esc;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${W}"><g transform="scale(5)">${LS.fondoEscena(E.fondo)}</g>` +
      E.piezas.map((p, i) => `<g data-i="${i}" transform="${trPieza(p)}">${conSel && i === E.sel ? `<circle cx="60" cy="60" r="62" fill="rgba(255,250,235,.25)" stroke="#8b2e1f" stroke-width="${2.5 / p.s}" stroke-dasharray="${8 / p.s} ${6 / p.s}"/>` : ''}<circle cx="60" cy="60" r="56" fill="transparent" stroke="none"/>${LS.piezaInner(p.k)}</g>`).join('') + '</svg>';
  }
  function pintarEscena() { svg.innerHTML = escenaSVG(true).replace(/^<svg[^>]*>|<\/svg>$/g, ''); }
  function ponerPieza(k) {
    const E = st.esc; if (E.piezas.length >= MAX_PIEZAS) { alert('¡La escena está llena! Quita algún personaje.'); return; }
    const n = E.piezas.length;
    E.piezas.push({ k, x: 200 + (n * 67) % 220, y: 330 + (n * 41) % 140, s: 1.5, r: 0, f: false }); E.sel = E.piezas.length - 1; st.dirty = true;
  }
  function accionPieza(a) {
    const E = st.esc, p = E.piezas[E.sel]; if (!p) return;
    if (a === 'mas') p.s = Math.min(4, p.s * 1.2); if (a === 'menos') p.s = Math.max(.5, p.s / 1.2);
    if (a === 'izq') p.r -= 15; if (a === 'der') p.r += 15; if (a === 'voltear') p.f = !p.f;
    if (a === 'delante') { E.piezas.splice(E.sel, 1); E.piezas.push(p); E.sel = E.piezas.length - 1; }
    if (a === 'quitar') { E.piezas.splice(E.sel, 1); E.sel = -1; }
  }
  let arr = null;
  const spos = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * W / r.height]; };
  function escAbajo(e) {
    const g = e.target.closest('g[data-i]'), E = st.esc;
    if (!g) { if (E.sel !== -1) { E.sel = -1; pintarUI(); } return; }
    const i = Number(g.dataset.i), p = E.piezas[i], q = spos(e);
    if (E.sel !== i) { E.sel = i; pintarUI(); }
    arr = { i, dx: q[0] - p.x, dy: q[1] - p.y }; svg.setPointerCapture(e.pointerId);
  }
  function escMover(e) {
    if (!arr) return; const p = st.esc.piezas[arr.i], q = spos(e);
    p.x = Math.max(0, Math.min(W, q[0] - arr.dx)); p.y = Math.max(0, Math.min(W, q[1] - arr.dy));
    const g = svg.querySelector(`g[data-i="${arr.i}"]`); if (g) g.setAttribute('transform', trPieza(p));
  }
  function escArriba() { if (arr) { arr = null; st.dirty = true; avisar(); } }
})();
