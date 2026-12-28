/* La Senda · aplicación */
(function () {
  'use strict';
  const LS = window.LS;
  const $app = document.getElementById('app');

  /* ================= utilidades ================= */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad2 = n => String(n).padStart(2, '0');
  const fechaStr = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  const hoy = () => fechaStr(new Date());
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDias = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return fechaStr(d); };
  const diffDias = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const fmtFecha = s => { const d = parse(s); return `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`; };
  const fmtKm = n => (Math.round(n * 10) / 10).toLocaleString('es-ES', { maximumFractionDigits: 1 });
  const fmtEur = n => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const vibrar = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { } };
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) { } };

  async function hashPin(pin) {
    const txt = 'la-senda:' + pin;
    try {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
      let h = 0; for (const ch of txt) h = (h * 31 + ch.charCodeAt(0)) | 0; return 'h' + h;
    }
  }

  /* modo visita: si un invitado toca algo que guarda, sale un solo aviso y se callan las celebraciones */
  let silencio = 0;
  LS.onVisita = () => {
    if (Date.now() < silencio) return;
    silencio = 0; toast('👀 Estás de visita: puedes mirarlo todo, pero no se guarda nada.');
    silencio = Date.now() + 2500; setTimeout(() => render(), 50);
  };
  function toast(msg) {
    if (Date.now() < silencio) return;
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
  }
  function confeti(emojis) {
    if (Date.now() < silencio) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const set = emojis || ['🎉', '⭐', '💚', '🥾', '✨', '🏅'];
    const c = document.createElement('div'); c.className = 'confeti'; c.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 16; i++) {
      const s = document.createElement('span');
      s.textContent = set[i % set.length];
      s.style.left = Math.random() * 100 + 'vw';
      s.style.animationDelay = Math.random() * .6 + 's';
      c.appendChild(s);
    }
    document.body.appendChild(c); setTimeout(() => c.remove(), 1900);
  }

  /* ================= estado ================= */
  /* dos libretas: la de la familia (papá, Lorena y las niñas) y la de Tania */
  const storeP = LS.crearStore();
  const storeT = storeP.libreta('tania', LS.CONFIG_TANIA);
  let store = storeP;
  let SP = { dias: {}, items: [], config: LS.CONFIG_DEFECTO, cargado: false }, ST = { dias: {}, items: [], config: LS.CONFIG_TANIA, cargado: false };
  let S = SP;
  const esJugador = p => p === 'papa' || p === 'tania';
  /* la libreta activa depende de quién está usando la app */
  function activar() {
    const t = ui.perfil === 'tania';
    store = t ? storeT : storeP; S = t ? ST : SP;
    LS.usarJugador(t ? 'tania' : 'papa');
  }
  let listo = false, usuario = null;
  const ui = {
    perfil: lsGet('la-senda-perfil'),
    tab: null, fecha: hoy(), modal: null, crear: null, draft: {}, desbloqueado: {},
    pin: '', pin1: null, forja: null, rec: null, verReceta: null
  };
  const NECESITA_OK = { cancion: 1, foto: 1, medalla: 1, ruta: 1, reto: 1 };
  const TIPOS = {
    pegatina: { e: '🏷️', n: 'Pegatina' }, dibujo: { e: '🎨', n: 'Taller de arte' }, mensaje: { e: '💌', n: 'Carta' },
    voz: { e: '🎤', n: 'Nota de voz', oculto: 1, retirado: 1 }, foto: { e: '📷', n: 'Foto', oculto: 1 }, cancion: { e: '🎵', n: 'Canción' },
    medalla: { e: '🏅', n: 'Medalla' }, reto: { e: '🎯', n: 'Reto' }, ruta: { e: '🗺️', n: 'Ruta' }
  };
  const SELLOS = { epico: { e: '🌟', n: 'Épico', xp: 30 }, bien: { e: '👍', n: 'Bien', xp: 15 }, animo: { e: '💜', n: 'Ánimo', xp: 10 } };

  /* ================= cálculos ================= */
  function kmDia(d) {
    if (!d) return 0;
    const zan = Number(S.config.zancada) || 0.72;
    return (Number(d.pasos) || 0) * zan / 1000 + (Number(d.kmCinta) || 0) + (Number(d.kmExtra) || 0);
  }
  function rutasDisponibles() {
    const fam = S.items.filter(i => i.tipo === 'ruta' && i.estado === 'aprobado').map(i => {
      const d = i.data || {};
      const hitos = [{ km: 0, nombre: 'Salida desde casa', texto: d.intro || '¡Empieza la aventura!' }].concat((d.hitos || []).map(h => ({ km: Number(h.km) || 0, nombre: h.nombre, texto: h.texto })));
      return { id: 'item-' + i.id, nombre: d.nombre || 'Ruta sorpresa', emoji: d.emoji || '🗺️', km: hitos[hitos.length - 1].km || 1, tipo: 'familia', autor: i.autor, intro: d.intro || '', hitos };
    });
    return LS.RUTAS.concat(fam);
  }
  function calc() {
    const c = S.config, H = hoy();
    let totalKm = 0;
    for (const d of Object.values(S.dias)) totalKm += kmDia(d);
    const rutas = rutasDisponibles();
    const ra = c.rutaActiva || { id: 'senda', desdeKm: 0 };
    const ruta = rutas.find(r => r.id === ra.id) || rutas[0];
    const prog = clamp(totalKm - (Number(ra.desdeKm) || 0), 0, ruta.km);
    let idx = 0; ruta.hitos.forEach((h, i) => { if (h.km <= prog + 1e-9) idx = i; });
    const sig = ruta.hitos[idx + 1] || null;

    // sobriedad
    let racha = 0, record = 0, total = 0, cur = 0, recaidas = 0;
    const empezado = c.inicio <= H;
    if (empezado) {
      for (let f = c.inicio; f <= H; f = addDias(f, 1)) {
        if (S.dias[f] && S.dias[f].cerveza) { cur = 0; recaidas++; } else { cur++; total++; }
        record = Math.max(record, cur);
      }
      racha = cur;
    }
    const euros = total * (Number(c.cervezasDia) || 0) * (Number(c.precioCerveza) || 0);
    const sigMedalla = LS.MEDALLAS_SOBRIEDAD.find(m => m.dias > racha) || null;

    // XP por disciplina
    const X = { viaje: 0, forja: 0, cocina: 0, global: 0 };
    const ses = {}; LS.SESIONES.forEach(s => ses[s.id] = s.xp);
    for (const [f, d] of Object.entries(S.dias)) {
      X.viaje += Math.round(kmDia(d) * 10);
      (d.ejercicio || []).forEach(e => X.forja += ses[e.id] || 20);
      const nc = LS.CHECKS_COMIDA.filter(k => comOn(d, k.id)).length;
      X.cocina += nc * 5 + (nc === 5 ? 25 : 0) + (d.retoComida ? 15 : 0);
      if (f >= c.inicio && f <= H && !d.cerveza && (LS.JUG.habito || kmDia(d) > 0 || (d.ejercicio || []).length || (d.platos && Object.values(d.platos).some(v => v)))) X.cocina += 20;
      Object.values(d.sellos || {}).forEach(s => X.global += (SELLOS[s] ? SELLOS[s].xp : 0));
    }
    if (empezado && LS.JUG.habito) for (let f = c.inicio; f <= H; f = addDias(f, 1)) if (!S.dias[f]) X.cocina += 20;
    const recibidos = S.items.filter(i => i.estado === 'aprobado' && i.autor !== 'papa');
    X.viaje += 3 * Object.keys(c.cronica || {}).length;
    X.forja += 60 * Object.keys(c.pruebas || {}).length + 30 * Object.values(c.talentos || {}).reduce((a, v) => a + (Number(v) || 0), 0);
    Object.values(S.dias).forEach(d => { if (d.hechizos) X.forja += 5 * Math.min(LS.MAX_HECHIZOS, d.hechizos.length); });
    if (c.inicio) for (let l = lunesDe(c.inicio), lh = lunesDe(H); l <= lh; l = addDias(l, 7)) X.forja += 40 * misionesForja(l).filter(m => m.ok).length;
    recibidos.forEach(i => { X.global += i.tipo === 'medalla' && medallaGanada(i) ? 50 : 5; if (retoCumplido(i)) X.global += xpReto(i); });
    X.cocina += Object.keys(c.lecciones || {}).length * 15 + Object.keys(c.hechas || {}).length * 10 + Object.values(c.batch || {}).filter(b => b && b.hecho).length * 40;
    X.global += 30 * Object.keys(c.sellos || {}).length;
    Object.values(c.repaso || {}).forEach(r => X.global += 3 * (r.ok || 0));
    Object.entries(c.explora || {}).forEach(([l, g]) => { const r = LS.exploraPorId(g.id) || LS.exploraSemana(l, {}).r; if (r && (g.n || 0) >= r.n) X.global += 25; });
    Object.keys(c.lecturas || {}).forEach(id => { const l = LS.LECTURAS.find(x => x.id === id); X[l ? (SEC_TEMA[l.tema] || 'global') : 'global'] += 5; });
    const nuevos = recibidos.filter(i => !i.abierto);
    const xp0 = X.viaje + X.forja + X.cocina + X.global;
    const G = gamificacion({ totalKm, ruta, prog, rutas, record, recibidos, H, c, total, euros, xpBase: xp0, X });
    const xp = X.viaje + X.forja + X.cocina + X.global;
    const nivel2 = Math.floor(Math.sqrt(xp / 60)) + 1;
    const secs = {};
    ['viaje', 'forja', 'cocina'].forEach(k => { const v = X[k], nv = Math.floor(Math.sqrt(v / 30)) + 1, T = LS.SECCIONES[k].titulos; secs[k] = { xp: v, nivel: nv, xpNivel: 30 * (nv - 1) ** 2, xpSig: 30 * nv ** 2, titulo: T[Math.min(T.length - 1, Math.floor((nv - 1) / 3))] }; });
    return { secs, X, totalKm, ruta, prog, idx, sig, rutas, racha, record, total, recaidas, euros, sigMedalla, empezado, xp, nivel: nivel2, xpNivel: 60 * (nivel2 - 1) ** 2, xpSig: 60 * nivel2 ** 2, titulo: LS.TITULOS[Math.min(LS.TITULOS.length - 1, Math.floor((nivel2 - 1) / 3))], recibidos, nuevos, G };
  }

  const SEC_MISION = { km: 'viaje', kmPlus: 'viaje', pasos: 'viaje', forja: 'forja', espalda: 'forja' };
  const SEC_RETO = { km: 'viaje', pasos: 'viaje', forja2: 'forja', forja3: 'forja', minFuerza: 'forja', lecturas: 'global' };
  const SEC_TEMA = { caminar: 'viaje', musculo: 'forja', espalda: 'forja', rodilla: 'forja', conectivo: 'forja', hueso: 'forja', colesterol: 'cocina', comida: 'cocina', peso: 'cocina', cerveza: 'cocina', inflama: 'cocina', biodisp: 'cocina', sinergias: 'cocina' };
  /* ---------- gamificación: misiones, jefes, rachas, pergaminos, rivales, logros ---------- */
  function hashStr(t) { let h = 2166136261; for (const ch of t) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function misionesDe(f) {
    const hsh = hashStr('m' + f);
    const todas = ((S.config.lecciones && Object.keys(S.config.lecciones).length >= LS.LECCIONES.length) ? LS.MISIONES.filter(m => m.id !== 'leccion') : LS.MISIONES)
      .filter(m => (LS.JUG.habito || m.id !== 'sincerveza') && (LS.JUG.espalda || m.id !== 'espalda'));
    const base = todas.find(m => m.id === (hsh % 4 === 0 ? 'kmPlus' : 'km'));
    const resto = todas.filter(m => m.id !== 'km' && m.id !== 'kmPlus');
    const a = resto[hsh % resto.length], b = resto[(Math.floor(hsh / 7) + 1 + (hsh % resto.length)) % resto.length];
    return [base, a, b === a ? resto[(resto.indexOf(a) + 3) % resto.length] : b];
  }
  function diaCtx(f) {
    const d = S.dias[f] || {}, c = S.config;
    return {
      dia: d, km: kmDia(d), meta: Number(c.metaDia) || 4,
      nComida: LS.CHECKS_COMIDA.filter(k => comOn(d, k.id)).length,
      an: LS.analizarDia(d.platos || {}),
      leccionHoy: Object.values(c.lecciones || {}).includes(f),
      recetaHoy: Object.values(c.hechas || {}).some(h => h && h.ult === f),
      fin: f < hoy() || new Date().getHours() >= 21
    };
  }
  function estadoMisiones(f) { const ctx = diaCtx(f); return misionesDe(f).map(m => ({ m, t: m.t(ctx), ok: !!m.ok(ctx) })); }
  function lunesDe(f) { const d = parse(f).getDay(); return addDias(f, -((d + 6) % 7)); }
  /* v64 · jefes del camino: cada uno dura 7 días desde que aparece y sale en su tramo de la historia */
  function jefeVentana(H, ruta, prog) {
    const v = S.config.jefeVentana;
    if (v && v.j && v.rid === ruta.id && H >= v.desde && H <= v.hasta) return v;
    // la primera vez se conserva el daño de esta semana y se garantizan al menos 5 días por delante
    const desde = v ? H : lunesDe(H);
    let hasta = addDias(desde, 6); if (hasta < addDias(H, 4)) hasta = addDias(H, 4);
    const k = v ? (Number(v.k) || 0) + 1 : Math.round((Date.parse(lunesDe(H)) - Date.parse('2026-11-30')) / (7 * 864e5));
    const j = LS.elegirJefe(ruta.id, prog, k);
    const jj = { e: j.e, n: j.n, tipo: j.tipo || 'vencer', x: j.x || '' }; if (j.arte) jj.arte = j.arte;
    return { desde, hasta, rid: ruta.id, k, j: jj, nuevo: true };
  }
  function jefeDatos(v, H) {
    const c = S.config, meta = Number(c.metaSemana) || 25, md = Number(c.metaDia) || 4;
    const len = diffDias(v.desde, v.hasta) + 1, f7 = len / 7, t = v.j.tipo || 'vencer';
    let dmg = 0, km = 0, dias = 0;
    const fin = v.hasta < H ? v.hasta : H;
    for (let f = v.desde; f <= fin; f = addDias(f, 1)) {
      const d = S.dias[f]; if (!d) continue;
      const k = kmDia(d); km += k; if (k >= md) dias++;
      dmg += k * 10 + (d.ejercicio || []).length * 20 + (d.ejercicio || []).filter(e => e.id === 'jefe').length * 40;
      if (LS.CHECKS_COMIDA.every(x => comOn(d, x.id))) dmg += 10;
    }
    let hp;
    if (t === 'huir') { hp = Math.max(1, Math.round(meta * 0.8 * f7)) * 10; dmg = km * 10; }
    else if (t === 'resistir') { hp = Math.max(1, Math.round(5 * f7)) * 10; dmg = dias * 10; }
    else hp = Math.max(1, Math.round(meta * f7)) * 10;
    dmg = Math.round(dmg);
    return { e: v.j.e, n: v.j.n, tipo: t, x: v.j.x || '', arte: v.j.arte || LS.JEFE_ARTE[v.j.n], img: LS.imgJefe ? LS.imgJefe(v.j.n) : '', hp, dmg, km, dias, vencido: dmg >= hp,
      desde: v.desde, hasta: v.hasta, quedan: Math.max(0, diffDias(H, v.hasta)), nuevo: !!v.nuevo, v };
  }
  // lo que falta, contado como lo cuenta cada tipo
  function faltaJefe(J) {
    const vida = Math.max(0, J.hp - J.dmg);
    if (J.tipo === 'resistir') { const n = Math.ceil(vida / 10); return `${n} ${n === 1 ? 'día' : 'días'} llegando a tu meta`; }
    return `unos ${fmtKm(vida / 10)} km`;
  }
  function vidaJefeTxt(J) {
    const vida = Math.max(0, J.hp - J.dmg);
    if (J.vencido) return J.tipo === 'huir' ? 'lo has dejado atrás' : J.tipo === 'resistir' ? `${J.dias} días aguantados` : 'sin vida';
    if (J.tipo === 'huir') return `te saca ${fmtKm(vida / 10)} km de ventaja`;
    if (J.tipo === 'resistir') return `${J.dias} de ${J.hp / 10} días aguantados`;
    return `${vida} / ${J.hp} de vida`;
  }
  function jefeSemana(lunes, rutaId) {
    const c = S.config, hp = (Number(c.metaSemana) || 25) * 10;
    let dmg = 0, km = 0;
    for (let i = 0; i < 7; i++) {
      const f = addDias(lunes, i), d = S.dias[f]; if (!d) continue;
      const k = kmDia(d); km += k; dmg += k * 10 + (d.ejercicio || []).length * 20 + (d.ejercicio || []).filter(e => e.id === 'jefe').length * 40;
      if (LS.CHECKS_COMIDA.every(x => comOn(d, x.id))) dmg += 10;
    }
    const lista = LS.JEFES[rutaId] || LS.JEFES._;
    const n = Math.round((Date.parse(lunes) - Date.parse('2026-11-30')) / (7 * 864e5));
    const j = lista[((n % lista.length) + lista.length) % lista.length];
    return { e: j[0], n: j[1], hp, dmg: Math.round(dmg), km, vencido: dmg >= hp, lunes };
  }
  function desbloqueoDato(ruta, i, j) {
    const h = ruta.hitos[i], nx = ruta.hitos[i + 1];
    if (!nx) return h.km;
    return h.km + (nx.km - h.km) * j / Math.max(1, h.datos.length);
  }
  function pergaminosRuta(ruta, prog) {
    const out = [];
    ruta.hitos.forEach((h, i) => (h.datos || []).forEach((t, j) => out.push({ i, j, t, hito: h.nombre, km: desbloqueoDato(ruta, i, j), ok: desbloqueoDato(ruta, i, j) <= prog + 1e-9 })));
    return out;
  }
  function gamificacion({ totalKm, ruta, prog, rutas, record, recibidos, H, c, total, euros, xpBase, X }) {
    let xp = 0, misionesTot = 0, diasPerfectos = 0, jefesTot = 0;
    const meta = Number(c.metaDia) || 4;
    const ini = c.inicio <= H ? c.inicio : H;
    for (let f = ini; f <= H; f = addDias(f, 1)) {
      if (c.inicio > H) break;
      const est = estadoMisiones(f), n = est.filter(x => x.ok).length;
      misionesTot += n; est.forEach(x => { if (x.ok) X[SEC_MISION[x.m.id] || 'cocina'] += 20; }); if (n === 3) { diasPerfectos++; X.global += 30; }
    }
    let retosSemTot = 0;
    // hasta v63 los jefes iban por semanas; desde v64 cada jefe tiene su propia ventana
    const corteJefes = c.jefeDesde || lunesDe(H);
    for (let l = lunesDe(c.inicio); l <= H; l = addDias(l, 7)) {
      if (c.inicio > H) break; if (l < corteJefes && jefeSemana(l, ruta.id).vencido) { jefesTot++; X.viaje += 100; }
      const rs = retosSemana(l), n = rs.filter(x => x.ok).length; retosSemTot += n; rs.forEach(x => { if (x.ok) X[SEC_RETO[x.r.id] || 'cocina'] += 50; }); if (n === rs.length) X.global += 50;
    }
    // racha de días llegando a la meta de km
    let rachaKm = 0, rachaMaxKm = 0, cur = 0;
    if (c.inicio <= H) for (let f = c.inicio; f <= H; f = addDias(f, 1)) {
      if (kmDia(S.dias[f]) >= meta) { cur++; rachaMaxKm = Math.max(rachaMaxKm, cur); } else if (f < H) cur = 0;
    }
    rachaKm = cur;
    // pergaminos
    const hist = c.historialRutas || [];
    let pergTot = 0, rutasComp = 0;
    rutas.forEach(r => {
      const p = r.id === ruta.id ? prog : ((hist.find(x => x.id === r.id) || {}).prog || 0);
      pergTot += pergaminosRuta(r, p).filter(x => x.ok).length;
      if (p >= r.km) rutasComp++;
    });
    const perg = pergaminosRuta(ruta, prog);
    const sigPerg = perg.find(x => !x.ok);
    // rivales
    const ra = c.rutaActiva || {}, dias = Math.max(0, diffDias(ra.desde || c.inicio, H) + 1);
    const rivales = (LS.RIVALES[ruta.id] || LS.RIVALES._).map(([e, n, v]) => ({ e, n, v, pos: Math.min(ruta.km, v * (c.inicio > H ? 0 : dias)) }));
    const jefe = jefeDatos(jefeVentana(H, ruta, prog), H);
    Object.entries(c.jefesHist || {}).forEach(([k, x]) => { if (x && x.ok && k !== jefe.desde) { jefesTot++; X.viaje += 100; } });
    if (jefe.vencido) { jefesTot++; X.viaje += 100; }
    // métricas para los logros
    const st = metricas({ retosSemTot, totalKm, rachaMaxKm, misionesTot, diasPerfectos, jefesTot, pergTot, rutasComp, record, recibidos, c, H, meta, rutas, ruta, prog, total, euros });
    st.nivel = Math.floor(Math.sqrt((X.viaje + X.forja + X.cocina + X.global) / 60)) + 1;
    const logros = LS.calcLogros(st).filter(l => LS.JUG.habito || !['sobrio', 'sobrioTot', 'ahorro'].includes(l.fam));
    logros.forEach(l => { if (l.ok) X[LS.FAM_SEC[l.fam] || 'global'] += 15; });
    return { xpExtra: xp, misionesHoy: estadoMisiones(H), misionesTot, diasPerfectos, jefe, jefesTot, rachaKm, rachaMaxKm, perg, sigPerg, pergTot, rivales, logros, rutasComp, st };
  }
  function metricas(o) {
    const { c, H, meta } = o;
    const st = Object.assign({}, o);
    const dias = Object.entries(S.dias).sort((a, b) => a[0].localeCompare(b[0]));
    let seriesTot = 0, minFuerzaTot = 0, sesionesDiez = 0, diasForja = 0, retosComidaTot = 0, semanasFuerza = 0, kmDiaMax = 0, pasosDiaMax = 0, diasMeta = 0, diasEspalda = 0, dias55 = 0, diasPlatos = 0, sellosEpicos = 0, sesiones = 0;
    const tipos = new Set(), fechas = {};
    let pesoIni = null, pesoFin = null, cinIni = null, cinFin = null;
    dias.forEach(([f, d]) => {
      const k = kmDia(d);
      kmDiaMax = Math.max(kmDiaMax, k); pasosDiaMax = Math.max(pasosDiaMax, Number(d.pasos) || 0);
      if (k >= meta) { diasMeta++; fechas[f.slice(5)] = true; }
      if (d.espalda != null) diasEspalda++;
      if (LS.CHECKS_COMIDA.every(x => comOn(d, x.id))) dias55++;
      if (d.platos && Object.values(d.platos).some(v => v && String(v).trim())) diasPlatos++;
      Object.values(d.sellos || {}).forEach(v => { if (v === 'epico') sellosEpicos++; });
      (d.ejercicio || []).forEach(e => { sesiones++; tipos.add(e.id); const s = sesPor(e.id); if (s) { if (TIPO_FUERZA[s.tipo]) minFuerzaTot += s.minutos; if (e.id === 'diez') sesionesDiez++; s.ej.forEach(x => seriesTot += x.series || 1); } });
      if ((d.ejercicio || []).length) diasForja++;
      if (d.retoComida) retosComidaTot++;
      if (d.peso) { if (pesoIni == null) pesoIni = Number(d.peso); pesoFin = Number(d.peso); }
      if (d.cintura) { if (cinIni == null) cinIni = Number(d.cintura); cinFin = Number(d.cintura); }
    });
    let kmSemanaMax = 0, finesActivos = 0, semanasLegumbre = 0, semanasPescado = 0;
    if (c.inicio <= H) for (let l = lunesDe(c.inicio); l <= H; l = addDias(l, 7)) {
      let km = 0, leg = 0, pes = 0, fz = 0;
      for (let i = 0; i < 7; i++) {
        const f = addDias(l, i), d = S.dias[f]; if (!d) continue;
        km += kmDia(d);
        if ((d.ejercicio || []).some(e => { const s = sesPor(e.id); return s && TIPO_FUERZA[s.tipo]; })) fz++;
        const an = LS.analizarDia(d.platos || {});
        if (an.grupos.includes('legumbre')) leg++;
        if (an.grupos.includes('pescado')) pes++;
      }
      kmSemanaMax = Math.max(kmSemanaMax, km);
      if (kmDia(S.dias[addDias(l, 5)]) >= meta && kmDia(S.dias[addDias(l, 6)]) >= meta) finesActivos++;
      if (leg >= 4) semanasLegumbre++;
      if (fz >= 2) semanasFuerza++;
      if (pes >= 3) semanasPescado++;
    }
    const hist = c.historialRutas || [];
    let hitosTot = 0;
    o.rutas.forEach(r => { const p = r.id === o.ruta.id ? o.prog : ((hist.find(x => x.id === r.id) || {}).prog || 0); hitosTot += r.hitos.filter((h, i) => i > 0 && h.km <= p + 1e-9).length; });
    Object.assign(st, {
      kmDiaMax, pasosDiaMax, diasMeta, diasEspalda, dias55, diasPlatos, sellosEpicos, sesiones, sesionesTipos: tipos.size, taiForma: LS.taiAprendidos ? LS.taiAprendidos() : 0, fechas,
      kmSemanaMax, finesActivos, semanasLegumbre, semanasPescado, hitosTot,
      totalSobrio: o.total, euros: o.euros, victorias: c.victorias || 0,
      recetas: Object.keys(c.hechas || {}).length, favs: Object.values(c.favs || {}).filter(Boolean).length,
      verduras: (() => { const p = verdurasProbadas(); return LS.VERDURAS.filter(v => p.has(v.id)).length; })(), frutas: (() => { const p = verdurasProbadas(); return LS.FRUTAS.filter(v => p.has(v.id)).length; })(),
      seriesTot, minFuerzaTot, sesionesDiez, diasForja, retosComidaTot, semanasFuerza, retosSemTot: o.retosSemTot || 0,
      gremioMax: (() => { const E = conteoEjercicios(); return Math.max(0, ...Object.values(E.cat).map(v => nivelEj(v).i)); })(), lecciones: Object.keys(c.lecciones || {}).length,
      lecturas: Object.keys(c.lecturas || {}).length, terminos: Object.keys(c.terminos || {}).length,
      batch: Object.values(c.batch || {}).filter(b => b && b.hecho).length,
      regalos: o.recibidos.length, retos: S.items.filter(retoCumplido).length,
      actual: (() => { let kmSem = 0; const l = lunesDe(H); for (let i = 0; i < 7; i++) kmSem += kmDia(S.dias[addDias(l, i)]); const d = S.dias[H] || {}; return { kmSemana: kmSem, kmDia: kmDia(d), pasos: Number(d.pasos) || 0 }; })(),
      kilosMenos: pesoIni != null ? Math.max(0, pesoIni - pesoFin) : 0, cinturaMenos: cinIni != null ? Math.max(0, cinIni - cinFin) : 0
    });
    return st;
  }
  function logrosCercanos(G, n) {
    const porFam = {};
    G.logros.filter(l => !l.ok && l.fam !== 'fechas').forEach(l => { if (!porFam[l.fam] || l.meta < porFam[l.fam].meta) porFam[l.fam] = l; });
    const act = (G.st && G.st.actual) || {};
    return Object.values(porFam).map(l => { const v = act[l.fam] != null ? act[l.fam] : l.valor; return Object.assign({}, l, { valor: v, ratio: Math.min(0.99, v / l.meta), periodo: act[l.fam] != null ? (l.fam === 'kmSemana' ? ' esta semana' : ' hoy') : '' }); }).filter(l => l.ratio > 0).sort((a, b) => b.ratio - a.ratio).slice(0, n || 3);
  }
  function falta(l) {
    const r = l.meta - l.valor;
    const unidad = { km: 'km', kmSemana: 'km', kmDia: 'km', euros: '€', kilos: 'kg', cintura: 'cm', pasos: 'pasos' }[l.fam];
    if (l.fam === 'pasos') return `${Math.ceil(r).toLocaleString('es-ES')} pasos`;
    return unidad ? `${fmtKm(r)} ${unidad}` : `${Math.ceil(r)}`;
  }


  /* ================= vistas comunes ================= */
  function cabecera(titulo, sub, extra) {
    const p = LS.FAMILIA[ui.perfil] || {};
    return `<div class="top"><div class="who">${p.emoji || '🥾'}</div><div class="grow"><h1>${titulo}</h1><div class="sub">${sub || ''}</div>${extra || ''}</div>
      <button class="iconbtn" data-a="cambiarPerfil" title="Cambiar de persona">${LS.icono('persona')}</button></div>`;
  }
  function nav(tabs, actual) {
    return `<nav class="nav"><div class="in">${tabs.map(t => `<button class="${t.id === actual ? 'on' : ''}" data-a="tab" data-t="${t.id}"><span class="i">${t.e}</span>${t.n}${t.badge ? `<span class="badge">${t.badge}</span>` : ''}</button>`).join('')}</div></nav>`;
  }
  function bannerModo() {
    if (store.modo !== 'local') return '';
    return `<div class="banner">🧪 <b>Modo prueba:</b> los datos se guardan solo en este dispositivo. Cuando conectes Firebase se compartirán entre todos.</div>`;
  }

  /* ---------- mapa ---------- */
  function escenaParada(r, idx, prog, opts) {
    opts = opts || {};
    const P = LS.paradaInfo(r, idx), x = r.hitos[idx], sig = r.hitos[idx + 1];
    const Ps = sig ? LS.paradaInfo(r, idx + 1) : null;
    const lugarMV = LS.ATLAS && LS.ATLAS[r.id] ? (r.id === 'cursos' ? ['Little Whinging', 'Londres', 'el castillo', 'el campo'][LS.regionActual(r, prog)] : LS.ATLAS[r.id][LS.regionActual(r, prog)].n.replace(/^(El|La|Las|Los) /, m => m.toLowerCase())) : 'el camino';
    const feD = LS.fechaEspecial && !opts.sinMundo ? LS.fechaEspecial(ui.perfil) : null;
    let h = `<div class="escenawrap${LS.tienePintura && LS.tienePintura(r, idx) ? ' pintada' + (LS.rotuloAbajo && LS.rotuloAbajo(r, idx) ? ' rot-abajo' : '') : ''}">${LS.escenaSVG(r, idx, { avatar: S.config.avatar || '🥾', alto: opts.alto })}${LS.mundo && !opts.sinMundo ? LS.mundo.capa() : ''}${feD && feD.deco ? LS.decoFechaHTML(feD.deco) : ''}
      <div class="escenacap"><span class="ebioma">📍 Estás en · ${esc(r.id === 'cursos' && LS.ATLAS && LS.regionActual ? LS.ATLAS.cursos[LS.regionActual(r, prog)].n : P.B.n)}</span><b>${esc(x.nombre)}</b></div>
      ${sig && !opts.sinSig ? `<div class="esig" style="--bc:${(Ps.B.suelo || Ps.B.cielo)[1]}">${Ps.icono} Siguiente: <b>${esc(sig.nombre)}</b> · ${fmtKm(Math.max(0, sig.km - prog))} km</div>` : ''}</div>${LS.mundo && !opts.sinMundo ? LS.mundo.linea(lugarMV) : ''}`;
    if (opts.proximas) {
      const prox = r.hitos.slice(idx + 1, idx + 7);
      if (prox.length) h += `<div class="proximas"><span class="small muted">Lo que te espera:</span>${prox.map((y, k) => { const Q = LS.paradaInfo(r, idx + 1 + k); return `<span class="pchip" style="background:linear-gradient(${Q.B.cielo[0]},${(Q.B.suelo || Q.B.cielo)[1]})" title="${k ? '???' : esc(y.nombre)}"><span>${Q.icono}</span>${k ? '' : `<em>${esc(Q.B.n)}</em>`}</span>`; }).join('')}</div>`;
    }
    return h;
  }
  function mapaSVG(ruta, prog, mini, extra) {
    const W = 360, x0 = 48, x1 = 312, r = 40;
    const R = Math.max(3, Math.ceil(ruta.hitos.length / 4));
    const seg = x1 - x0, arc = Math.PI * r, L = R * seg + (R - 1) * arc, H = 80 * R;
    const at = s => {
      s = clamp(s, 0, L);
      for (let i = 0; i < R; i++) {
        const y = 40 + i * 80, par = i % 2 === 0;
        if (s <= seg) return [par ? x0 + s : x1 - s, y];
        s -= seg;
        if (i < R - 1) {
          if (s <= arc) { const t = s / r; return [par ? x1 + r * Math.sin(t) : x0 - r * Math.sin(t), y + r - r * Math.cos(t)]; }
          s -= arc;
        }
      }
      return [R % 2 ? x1 : x0, 40 + (R - 1) * 80];
    };
    let d = `M${x0} 40`;
    for (let i = 0; i < R; i++) {
      const y = 40 + i * 80, par = i % 2 === 0;
      d += `H${par ? x1 : x0}`;
      if (i < R - 1) d += `A${r} ${r} 0 0 ${par ? 1 : 0} ${par ? x1 : x0} ${y + 80}`;
    }
    const hs = ruta.hitos, nH = hs.length;
    const sKm = km => {
      if (nH < 2) return km / ruta.km * L;
      for (let i = 0; i < nH - 1; i++) {
        if (km <= hs[i + 1].km || i === nH - 2) {
          const a = hs[i].km, b = hs[i + 1].km;
          const t = b > a ? clamp((km - a) / (b - a), 0, 1) : 1;
          return (i + t) / (nH - 1) * L;
        }
      }
      return L;
    };
    const frac = sKm(prog) / L;
    let terr = '', segs = '';
    for (let i = 0; i < nH - 1; i++) {
      const B = LS.paradaInfo(ruta, i).B, a = sKm(hs[i].km), b = sKm(hs[i + 1].km), pts = [];
      for (let k = 0; k <= 14; k++) pts.push(at(a + (b - a) * k / 14).map(v => v.toFixed(1)).join(','));
      const col = B.suelo ? B.suelo[1] : B.cielo[1];
      terr += `<polyline points="${pts.join(' ')}" fill="none" stroke="${B.suelo ? B.suelo[0] : B.cielo[0]}" stroke-width="54" stroke-linecap="round" stroke-linejoin="round" opacity=".32"/>`;
      segs += `<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    const deco = ruta.tipo === 'real' ? ['🌾', '⛪', '🌻', '🍇', '🏘️', '🌳'] : ruta.tipo === 'familia' ? ['🌈', '🌸', '⭐', '🦋', '🍭', '🌳'] : ruta.tipo === 'ciencia' ? ['✨', '🌑', '☄️', '⭐', '🛰️', '🌌'] : ruta.tipo === 'scifi' ? ['🛸', '⭐', '🪐', '✨', '🌠', '👾'] : ['🌲', '⛰️', '🏰', '🌳', '🍄', '🗻'];
    let decos = '';
    for (let i = 0; i < R - 1; i++) [110, 180, 250].forEach((x, j) => {
      const hi = Math.min(nH - 1, Math.round((i + .5 + j * .2) / R * (nH - 1))), dB = LS.paradaInfo(ruta, hi).B.deco;
      decos += `<text x="${x + (i % 2) * 18}" y="${40 + i * 80 + 47}" font-size="18" text-anchor="middle" opacity=".8">${(dB || deco)[(i * 3 + j) % (dB || deco).length]}</text>`;
    });
    let marcas = '';
    ruta.hitos.forEach((h, i) => {
      const [x, y] = at(sKm(h.km));
      const ok = h.km <= prog + 1e-9, next = !ok && (i === 0 || ruta.hitos[i - 1].km <= prog + 1e-9);
      const Pi = LS.paradaInfo(ruta, i);
      marcas += `<circle cx="${x}" cy="${y}" r="${mini ? 10 : 13}" fill="${ok ? '#fff' : next ? '#fff6db' : '#e9e2d2'}" stroke="${ok ? '#2f7d5b' : next ? '#e0a526' : '#b9ab8a'}" stroke-width="${next ? 3.5 : 2.5}"/>` +
        `<text x="${x}" y="${y + (mini ? 4 : 5)}" font-size="${mini ? 11 : 14}" text-anchor="middle" opacity="${ok || next ? 1 : .4}">${ok || next ? Pi.icono : '❔'}</text>`;
    });
    const [px, py] = at(frac * L);
    const sigH = ruta.hitos.find(h => h.km > prog + 1e-9);
    let etiqueta = '';
    if (sigH && !mini) {
      const [sx, sy] = at(sKm(sigH.km));
      const txt = esc(sigH.nombre.length > 26 ? sigH.nombre.slice(0, 25) + '…' : sigH.nombre);
      const w = txt.length * 6.4 + 16, lx = clamp(sx - w / 2, 4, W - w - 4);
      etiqueta = `<rect x="${lx}" y="${sy - 34}" width="${w}" height="20" rx="10" fill="#fff" stroke="#e0a526"/><text x="${lx + w / 2}" y="${sy - 20}" font-size="11" font-weight="700" text-anchor="middle" fill="#3a2a05">${txt}</text>`;
    }
    const emo = esc(S.config.avatar || '🥾');
    let riv = '';
    return `<svg class="mapa" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mapa de ${esc(ruta.nombre)}" style="${ruta.tipo === 'ciencia' || ruta.tipo === 'scifi' ? 'background:#1e2440' : ''}">
      ${terr}${decos}
      <path d="${d}" fill="none" stroke="${ruta.tipo === 'ciencia' || ruta.tipo === 'scifi' ? '#9aa6c9' : '#d9cba8'}" stroke-width="12" stroke-linecap="round"/>${segs}
      <path d="${d}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 8" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="#2f7d5b" stroke-width="5" stroke-linecap="round" pathLength="1000" stroke-dasharray="${(frac * 1000).toFixed(1)} 2000"/>
      ${marcas}${etiqueta}${riv}
      <circle cx="${px}" cy="${py}" r="17" fill="#fff" stroke="#2f7d5b" stroke-width="3"/>
      <text x="${px}" y="${py + 6}" font-size="17" text-anchor="middle">${emo}</text>
    </svg>`;
  }

  /* ---------- pegatinas y medallas (taller por capas, v2) ---------- */
  const pegURL = d => d.v === 3 ? LS.pegatinaURL3(d) : d.v === 2 ? LS.pegatinaURL2(d) : LS.pegatinaURL(d.pegatina);
  const medURL = d => d.v === 2 ? LS.medallaURL2(d) : 'data:image/svg+xml;utf8,' + encodeURIComponent(LS.medallaSVG(d));
  const fmtNum = n => Math.round(n * 10) / 10 === Math.round(n) ? String(Math.round(n)) : fmtKm(n);
  function fechaDeTs(t) {
    const ms = typeof t === 'number' ? t : t && t.seconds ? t.seconds * 1000 : Date.now(), x = new Date(ms);
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  }
  // progreso de una medalla con condición: cuenta solo desde el día que se forjó
  const memoMed = new Map();
  function progresoMedalla(it) {
    const d = it.data || {}; if (it.tipo !== 'medalla' || !d.cond || !d.cond.id) return null;
    if (memoMed.has(it.id)) return memoMed.get(it.id);
    const r = progresoMedalla0(it, d); memoMed.set(it.id, r); return r;
  }
  function progresoMedalla0(it, d) { return contarCond(d.cond, d.desde || fechaDeTs(it.creado), hoy()); }
  const medallaGanada = it => { const p = progresoMedalla(it); return !p || p.ok; };
  /* ---------- retos de la Compañía (v2: se mide solo, loco, en familia) ---------- */
  const XP_RETO = { 1: 40, 2: 60, 3: 80 };
  const xpReto = it => (it.data && it.data.v === 2) ? XP_RETO[it.data.dif || 1] || 40 : 40;
  // cuenta una condición (km, fruta, Forja…) entre dos fechas; la usan medallas y retos
  function contarCond(cond, desde, hasta) {
    const n = Number(cond.n) || 1, H = hoy();
    let v = 0, fecha = null, run = 0;
    const sumar = (f, x) => { v += x; if (!fecha && v >= n) fecha = f; };
    for (let f = desde; f <= hasta; f = addDias(f, 1)) {
      const dd = S.dias[f]; const an = () => LS.analizarDia(dd.platos || {});
      switch (cond.id) {
        case 'km': if (dd) sumar(f, kmDia(dd)); break;
        case 'cerveza': if (dd && dd.cerveza) run = 0; else if (f < H || dd) { run++; if (run > v) { v = run; if (!fecha && v >= n) fecha = f; } } break;
        case 'forja': if (dd) sumar(f, (dd.ejercicio || []).length); break;
        case 'fruta': if (dd && ((an().frutas || []).length || an().grupos.includes('fruta'))) sumar(f, 1); break;
        case 'verdura': if (dd && an().verduras.length) sumar(f, 1); break;
        case 'legumbre': case 'pescado': if (dd && an().grupos.includes(cond.id)) sumar(f, 1); break;
        case 'pasos': if (dd && (Number(dd.pasos) || 0) >= 7000) sumar(f, 1); break;
        case 'comida5': if (dd && LS.CHECKS_COMIDA.every(x => comOn(dd, x.id))) sumar(f, 1); break;
      }
    }
    if (cond.id === 'lecturas') Object.values(S.config.lecturas || {}).filter(f => f >= desde && f <= hasta).sort().forEach(f => sumar(f, 1));
    return { v, n, ok: v >= n, r: Math.min(1, v / n), desde, fecha };
  }
  function estadoReto(it) {
    const k = 'r' + it.id; if (memoMed.has(k)) return memoMed.get(k);
    const d = it.data || {}, H = hoy(); let r;
    if (!it.aceptado) r = { e: 'nuevo' };
    else {
      const fin = addDias(it.aceptado, (Number(d.dias) || 7) - 1), quedan = diffDias(H, fin) + 1;
      if (it.completado) r = { e: 'ok', fecha: it.completado, fin };
      else if (d.v === 2 && d.clase === 'medible' && d.cond) {
        const pr = contarCond(d.cond, it.aceptado, H < fin ? H : fin);
        r = pr.ok ? { e: 'ok', fecha: pr.fecha, pr, fin } : { e: H > fin ? 'escapado' : 'activo', pr, fin, quedan };
      } else if (it.hecho) r = { e: 'esperando', fin };
      else r = { e: H > fin ? 'escapado' : 'activo', fin, quedan };
    }
    memoMed.set(k, r); return r;
  }
  const retoCumplido = it => it.tipo === 'reto' && estadoReto(it).e === 'ok';
  const quien = id => (LS.FAMILIA[id] || {}).nombre || '';
  function cartaReto(it) {
    const d = it.data || {}, cl = (LS.CLASES_RETO || {})[d.clase];
    const ico = d.icono ? `<span class="cico${LS.GI[d.icono] ? ' lacre' : ''}">${LS.icono(d.icono)}</span>` : `<span class="cico">${esc(d.emoji || '🎯')}</span>`;
    const dif = d.v === 2 ? `<span class="cdif" title="Dificultad">${[1, 2, 3].map(i => `<span class="${i <= (d.dif || 1) ? 'on' : ''}">${LS.icono('espadas')}</span>`).join('')}</span>` : '';
    return `<div class="carta ${esc(d.clase || '')}"><div class="ccab"><span class="cclase">${cl ? `${cl.gi ? LS.giSVG(cl.gi) : cl.e} ${esc(cl.n)}` : '🎯 Reto'}</span>${dif}</div>${ico}
      <h3 id="prevTitulo">${esc(d.titulo || (d.cond ? LS.textoCond(d.cond) : 'Tu reto'))}</h3><p id="prevDesc">${esc(d.desc || '')}</p>
      ${d.clase === 'medible' && d.cond ? `<div class="ccond">${LS.giSVG('measure-tape')} ${esc(LS.textoCond(d.cond))}</div>` : ''}
      <div class="cpie"><span>${LS.giSVG('hourglass')} ${d.dias || 7} ${Number(d.dias) === 1 ? 'día' : 'días'}</span><span>+${xpReto(it)} XP</span></div>
      ${d.premio ? `<div class="cpremio">${LS.giSVG('present')} Premio: <b>${esc(d.premio)}</b></div>` : ''}<div class="cfirma">— ${esc(quien(it.autor))}</div></div>`;
  }
  function estadoRetoHTML(it, paraPapa) {
    const R = estadoReto(it), au = quien(it.autor), d = it.data || {}, yo = ui.perfil === it.autor;
    const barra = R.pr ? `<div class="progress" style="margin-top:6px"><i style="width:${(R.pr.r * 100).toFixed(0)}%"></i></div><div class="small muted" style="margin-top:3px">${fmtNum(R.pr.v)} de ${R.pr.n}</div>` : '';
    const dq = R.quedan === 1 ? 'último día' : `quedan ${R.quedan} días`;
    switch (R.e) {
      case 'nuevo': return paraPapa ? `<button class="btn block" data-a="aceptarReto" data-id="${it.id}">✋ ¡Acepto el reto!</button>` : '';
      case 'activo':
        if (R.pr) return `<div class="cest">⚔️ En marcha · ${dq}${barra}<div class="small muted">Se marca solo cuando lo consigas.</div></div>`;
        if (!paraPapa) return `<div class="cest">⚔️ Papá está en ello · ${dq}</div>`;
        return d.v === 2 ? `<button class="btn gold block" data-a="retoHecho" data-id="${it.id}">🙋 ¡Hecho!${LS.JUG.id === 'tania' ? '' : ` (${esc(au)} pondrá el sello)`}</button><p class="small muted center">${dq}</p>` : `<button class="btn gold block" data-a="completarReto" data-id="${it.id}">🏆 ¡Conseguido!</button>`;
      case 'esperando':
        if (yo && !paraPapa) return `<div class="cest"><b>Papá dice que lo ha hecho.</b> ¿Le pones el sello?</div><div class="row"><button class="btn gold grow" data-a="retoSello" data-id="${it.id}">✅ ¡Sí, lo ha hecho!</button><button class="btn ghost" data-a="retoNo" data-id="${it.id}">🤔 Aún no</button></div>`;
        return `<div class="cest">⏳ Esperando el sello de ${esc(au)}</div>`;
      case 'ok': return `<div class="cest ok">🏆 Cumplido el ${esc(fmtFecha(R.fecha))}${d.premio && paraPapa ? `<br><span class="small">${esc(au)} te debe: <b>${esc(d.premio)}</b></span>` : ''}</div>`;
      case 'escapado': return paraPapa ? `<div class="cest">🍃 Este reto se escapó. ¡No pasa nada!</div><button class="btn soft block" data-a="retoOtraVez" data-id="${it.id}">🔁 Intentarlo otra vez</button>` : `<div class="cest">🍃 A papá se le escapó este reto</div>`;
    }
    return '';
  }
  function rutaPrevSVG(ic, nombre, n) {
    const p = k => LS.GI[k] ? LS.GI[k].d : '';
    const paradas = Math.max(0, Math.min(4, (n || 1) - 1));
    let marcas = ''; for (let i = 1; i <= paradas; i++) { const t = i / (paradas + 1), x = 20 + t * 270, y = 90 - Math.sin(t * Math.PI * 1.6) * 40; marcas += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="5" fill="#3e6b3a" stroke="#fbf4e2" stroke-width="2"/>`; }
    return `<svg viewBox="0 0 320 130" width="100%"><path d="M22 96 C80 20 150 120 210 56 S286 40 296 36" fill="none" stroke="#8b6a3e" stroke-width="3" stroke-dasharray="7 6"/>${marcas}
      <g transform="translate(4 74) scale(.07)"><path d="${p('walking-boot')}" fill="#5a3f22"/></g><g transform="translate(270 2) scale(.1)"><path d="${p(ic)}" fill="#8b2e1f"/></g>
      <text x="314" y="122" text-anchor="end" font-family="Pinyon Script, cursive" font-size="22" fill="#3a2816">${esc(String(nombre).slice(0, 34))}</text></svg>`;
  }
  function draftReto(D) {
    const cd = D.clase === 'medible' ? (LS.COND_MEDALLA.find(x => x.id === D.cond) || LS.COND_MEDALLA[0]) : null;
    const cond = cd ? { id: cd.id, n: Number(D.condN || cd.ops[0]) } : undefined;
    return { v: 2, clase: D.clase, titulo: (D.titulo || '').trim() || (cond ? LS.textoCond(cond) : ''), desc: D.desc || '', icono: D.icono || 'archery-target', dif: Number(D.dif || 1), dias: Number(D.dias || 7), premio: D.premio || '', cond };
  }
  // sellos que le tocan poner a esta persona (retos locos o en familia que papá dice haber hecho)
  function sellosPendientesHTML() {
    const l = S.items.filter(i => i.tipo === 'reto' && i.autor === ui.perfil && i.estado === 'aprobado' && estadoReto(i).e === 'esperando');
    if (!l.length) return '';
    return `<div class="card gold"><h2>🔏 ¡Te toca poner el sello!</h2>${l.map(i => `<div class="sellopend">${cartaReto(i)}${estadoRetoHTML(i, false)}</div>`).join('')}</div>`;
  }

  /* ---------- previsualización de envíos ---------- */
  function thumb(it) {
    const d = it.data || {};
    if (it.tipo === 'pegatina') return `<img src="${pegURL(d)}" alt="">`;
    if (it.tipo === 'dibujo' || it.tipo === 'foto') return `<img src="${d.img}" alt="">`;
    if (it.tipo === 'medalla') { const pr = progresoMedalla(it); return `<img class="${pr && !pr.ok ? 'porganar' : ''}" src="${medURL(d)}" alt="">`; }
    if (it.tipo === 'cancion' && d.videoId) return `<img src="https://i.ytimg.com/vi/${esc(d.videoId)}/default.jpg" alt="">`;
    if (it.tipo === 'reto') return d.icono ? LS.icono(d.icono) : esc(d.emoji || '🎯');
    if (it.tipo === 'ruta') return d.icono && LS.GI[d.icono] ? LS.giSVG(d.icono, '', 'th-gi') : esc(d.emoji || '🗺️');
    if (it.tipo === 'mensaje') return d.v === 2 ? ((d.sellos || [])[0] ? LS.giSVG(d.sellos[0], '', 'th-gi') : '💌') : esc((d.emojis || [])[0] || '💌');
    return TIPOS[it.tipo] ? TIPOS[it.tipo].e : '🎁';
  }
  function titulo(it) {
    const d = it.data || {};
    if (it.tipo === 'pegatina') return d.v >= 2 ? LS.nombrePegatina(d) : (LS.PEGATINAS[d.pegatina] || {}).nombre || 'Pegatina';
    if (it.tipo === 'medalla') return d.nombre || 'Medalla';
    if (it.tipo === 'reto') return d.titulo || 'Reto';
    if (it.tipo === 'ruta') return d.nombre || 'Ruta';
    if (it.tipo === 'mensaje') return (d.texto || 'Mensaje').slice(0, 40);
    if (it.tipo === 'dibujo') return d.titulo || 'Obra de arte';
    if (it.tipo === 'cancion') return d.texto || 'Canción';
    return TIPOS[it.tipo] ? TIPOS[it.tipo].n : 'Sorpresa';
  }
  /* v66 · cartas: de la Comarca para papá, de lechuza para Tania */
  function cartaTema(it) { return (it.data || {}).para === 'tania' ? 'hp' : 'tm'; }
  function cartaFecha(it) { const f = parse(fechaDeTs(it.creado || Date.now())); return `${f.getDate()} de ${MESES[f.getMonth()]}`; }
  function cartaHTML(it) {
    const d = it.data || {}, hp = cartaTema(it) === 'hp', au = LS.FAMILIA[it.autor] || { nombre: '?' }, ninas = it.autor === 'lucia' || it.autor === 'mar';
    const saludo = hp ? 'Querida tía Tania:' : it.autor === 'lorena' ? 'Mi querido caminante:' : 'Querido papá:';
    const cierre = hp ? (ninas ? 'Tu sobrina que te quiere,' : 'Con cariño,') : it.autor === 'lorena' ? 'Con todo mi amor, desde casa,' : 'Con cariño, desde la Comarca,';
    const sellos = (d.sellos || []).filter(k => LS.GI[k]);
    const marg = sellos.length ? (hp ? `<div class="carta-sellos">${sellos.map(k => `<span>${LS.giSVG(k)}</span>`).join('')}</div>` : `<div class="carta-margen">${sellos.map(k => `<span>${LS.giSVG(k)}</span>`).join('')}</div>`) : '';
    const ll = it.llego ? `<p class="carta-pie">Te llegó ${it.llego.l ? `en ${esc(it.llego.l)}, ` : ''}km ${fmtKm(it.llego.km)}.<br>Guardada en ${hp ? 'tu baúl' : 'el Libro Rojo'}.</p>` : '';
    return `<div class="misiva carta-${hp ? 'hp' : 'tm'}"><div class="carta-hoja">${hp ? '' : '<span class="carta-lacreroto"></span>'}${marg}
      <div class="carta-lugar">${hp ? '' : 'Desde casa, a '}${esc(cartaFecha(it))}</div>
      <div class="carta-saludo">${esc(saludo)}</div>
      ${d.texto ? `<p class="carta-texto">${esc(d.texto)}</p>` : ''}
      <div class="carta-cierre">${esc(cierre)}</div><div class="carta-firma">${esc(au.nombre)}</div>
      ${!hp && LS.runas ? `<div class="carta-runas">${esc(LS.runas(au.nombre, 'futhorc'))}</div>` : ''}
      ${d.pd ? `<div class="carta-pd">P. D.: ${esc(d.pd)}</div>` : ''}</div>${ll}</div>`;
  }
  function cartaCerradaHTML(it, C) {
    const hp = cartaTema(it) === 'hp', au = LS.FAMILIA[it.autor] || { nombre: '?' }, d = it.data || {};
    if (hp) {
      const sig = C && C.ruta.hitos[C.idx + 1];
      return `<div class="carta-llega carta-hp"><p class="carta-rot">Correo de lechuza</p><p class="carta-intro">Una lechuza ha dejado caer un sobre en tu regazo.</p>
        <div class="carta-sobre"><div class="dir"><b>Tía Tania</b>El sillón junto a la ventana<br>Casa de la abuela<br>${sig ? `Camino de ${esc(sig.nombre)}` : 'Al final del camino'}</div>
        <div class="sello">${LS.giSVG((d.sellos || [])[0] && LS.GI[d.sellos[0]] ? d.sellos[0] : 'owl')}</div><div class="lacre"><b>${esc(au.nombre[0])}</b></div></div>
        <button class="btn block carta-btn" data-a="abrirCarta" data-id="${it.id}">Abrir el sobre</button></div>`;
    }
    return `<div class="carta-llega carta-tm"><p class="carta-rot">Alforja de viaje</p><p class="carta-intro">Un mensajero de ${it.autor === 'lorena' ? 'casa' : 'la Comarca'} te ha alcanzado en el camino.</p>
      <div class="carta-doblada"><div class="lacre">${LS.emblemaSVG ? LS.emblemaSVG('hoja') : ''}</div><div class="de">de ${esc(au.nombre)}</div></div>
      <button class="btn block carta-btn" data-a="abrirCarta" data-id="${it.id}">Romper el lacre</button>${C ? `<p class="carta-pie">${LS.JUG && LS.JUG.padre ? 'Estás' : 'Estás'} en ${esc(C.ruta.hitos[C.idx].nombre)}, km ${fmtKm(C.prog)}</p>` : ''}</div>`;
  }
  function contenido(it, paraPapa) {
    const d = it.data || {}, autor = LS.FAMILIA[it.autor] || { nombre: '?', emoji: '' };
    let h = `<div class="reveal stack"><div class="muted small">${autor.emoji} De ${esc(autor.nombre)}</div>`;
    switch (it.tipo) {
      case 'pegatina': h += `<img class="st" src="${pegURL(d)}" alt=""><h2>${esc(titulo(it))}</h2>${d.texto ? `<p>${esc(d.texto)}</p>` : ''}`; break;
      case 'dibujo': h += `<div class="marco"><img src="${d.img}" alt="${esc(d.titulo || 'Obra de arte')}"></div>${d.titulo ? `<h2 style="justify-content:center"><i>${esc(d.titulo)}</i></h2>` : ''}${d.texto ? `<p>${esc(d.texto)}</p>` : ''}`; break;
      case 'foto': h += `<img class="ph" src="${d.img}" alt="Foto">${d.texto ? `<p>${esc(d.texto)}</p>` : ''}`; break;
      case 'mensaje': h += d.v === 2 ? cartaHTML(it) : `<div class="e">${esc((d.emojis || []).join(' ') || '💌')}</div><p style="font-size:20px">${esc(d.texto || '')}</p>`; break;
      case 'voz': h += `<div class="e">🎤</div><audio controls src="${d.audio}" style="width:100%"></audio>`; break;
      case 'cancion': h += `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${esc(d.videoId)}" allow="autoplay; encrypted-media" allowfullscreen title="Canción"></iframe></div>${d.texto ? `<p>${esc(d.texto)}</p>` : ''}<a href="https://www.youtube.com/watch?v=${esc(d.videoId)}" target="_blank" rel="noopener">Abrir en YouTube</a>`; break;
      case 'medalla': {
        const pr = progresoMedalla(it);
        h += `<img class="st med ${pr && !pr.ok ? 'porganar' : ''}" src="${medURL(d)}" alt=""><h2>${esc(d.nombre)}</h2>${d.motivo ? `<p>${esc(d.motivo)}</p>` : ''}`;
        if (pr) h += `<div class="condmed"><div class="small"><b>${pr.ok ? '🏅 ¡Ganada!' : '⚔️ Medalla por ganar'}</b> · ${esc(LS.textoCond(d.cond))}</div>
          <div class="progress" style="margin-top:6px"><i style="width:${(pr.r * 100).toFixed(0)}%"></i></div><div class="small muted" style="margin-top:4px">${pr.ok ? `Conseguida el ${esc(fmtFecha(pr.fecha))}` : `Llevas ${fmtNum(pr.v)} de ${pr.n} · cuenta desde el ${esc(fmtFecha(pr.desde))}`}</div></div>`;
        h += `<div class="firma">Forjada por ${esc(autor.nombre)} · ${esc(fmtFecha(pr ? pr.desde : fechaDeTs(it.creado)))}</div>`;
        break;
      }
      case 'reto': h += cartaReto(it) + (paraPapa ? estadoRetoHTML(it, true) : ''); break;
      case 'ruta': h += `<div class="e">${d.icono && LS.GI[d.icono] ? LS.giSVG(d.icono, '', 'ruta-gi') : esc(d.emoji || '🗺️')}</div><h2>${esc(d.nombre)}</h2><p>${esc(d.intro || '')}</p>
        <ol style="text-align:left">${(d.hitos || []).map(x => `<li><b>${esc(x.nombre)}</b> · ${fmtKm(x.km)} km${x.texto ? `<br><span class="muted small">${esc(x.texto)}</span>` : ''}</li>`).join('')}</ol>`;
        if (paraPapa) {
          const act = (S.config.rutaActiva || {}).id === 'item-' + it.id;
          h += act ? `<span class="tag green">Es tu ruta actual</span>` : `<button class="btn block" data-a="empezarRuta" data-id="item-${it.id}">🚶 Empezar esta ruta</button>`;
        }
        break;
    }
    return h + '</div>';
  }

  /* ================= PAPÁ ================= */
  function vistaPapa() {
    const C = calc();
    const tab = ui.tab || 'hoy';
    const tabs = [
      { id: 'hoy', e: '🏠', n: 'Hoy' }, { id: 'viaje', e: '🗺️', n: 'Viaje' }, { id: 'forja', e: '💪', n: 'Forja' },
      { id: 'cocina', e: '🥗', n: 'Cocina' }, { id: 'nutri', e: '🧪', n: 'Nutrición' }, { id: 'cofre', e: '🎁', n: 'Cofre', badge: C.nuevos.length || '' }
    ];
    if (ui.logrosVista) {
      const sec = ui.logrosVista, ts = LS.SECCIONES[sec] ? sec : null;
      return `<div class="wrap">${cabPapa(C, ts)}<button class="btn ghost sm" data-a="logrosSec" data-s="" style="margin-bottom:12px">‹ Volver</button>${sec === 'todas' || sec === 'global' ? nivelesHTML(C) : ''}${vistaLogros(C.G, sec)}</div>` + nav(tabs, ts || tab);
    }
    const body = { hoy: papaHoy, viaje: papaViaje, forja: papaForja, cocina: papaCocina, nutri: papaNutri, cofre: papaCofre, ajustes: papaAjustes, sobriedad: papaSobriedad }[tab](C);
    return body + nav(tabs, tab);
  }

  function cabPapa(C, sec) {
    const okSec = k => C.G.logros.filter(l => (LS.FAM_SEC[l.fam] || 'global') === k);
    const S2 = sec && C.secs[sec] ? sec : null, X = S2 ? C.secs[S2] : C, D = S2 ? LS.SECCIONES[S2] : null;
    const pct = (X.xp - X.xpNivel) / (X.xpSig - X.xpNivel) * 100;
    const L = S2 ? okSec(S2) : C.G.logros;
    return `<div class="top mini ${S2 ? 'sec-' + S2 : ''}"><button class="who" data-a="logrosSec" data-s="${S2 || 'todas'}" title="Niveles y logros">${LS.icono(S2 ? { viaje: 'mapa', forja: 'yunque', cocina: 'caldero' }[S2] : 'estrella')}</button>
      <button class="grow topbtn" data-a="logrosSec" data-s="${S2 || 'todas'}" title="Ver niveles y logros"><span class="tl1"><b>${esc(X.titulo)}</b><span class="tlv">· lvl ${S2 ? X.nivel : C.nivel}</span></span>
        <span class="tl2"><span class="xpbar"><i style="width:${pct.toFixed(1)}%"></i></span><span class="tlg">🏆 ${L.filter(l => l.ok).length}</span></span></button>
      <button class="iconbtn" data-a="cambiarPerfil" title="Cambiar de persona">${LS.icono('persona')}</button>
      <button class="iconbtn" data-a="tab" data-t="ajustes" title="Ajustes">${LS.icono('engranaje')}</button></div>`;
  }
  function nivelesHTML(C) {
    return `<div class="card"><h2>⭐ Nivel ${C.nivel} · ${esc(C.titulo)}</h2><p class="small muted" style="margin-top:-4px">${C.xp.toLocaleString('es-ES')} XP · ${(C.xpSig - C.xp).toLocaleString('es-ES')} para el nivel ${C.nivel + 1}</p>
      <div class="xpbar"><i style="width:${((C.xp - C.xpNivel) / (C.xpSig - C.xpNivel) * 100).toFixed(1)}%"></i></div>
      <div class="tri" style="margin-top:12px">${['viaje', 'forja', 'cocina'].map(k => { const X = C.secs[k], D = LS.SECCIONES[k], p2 = (X.xp - X.xpNivel) / (X.xpSig - X.xpNivel) * 100; return `<button class="trim sec-${k}" data-a="tab" data-t="${k}"><span class="te">${D.e}</span><span class="tn">${D.n}</span><b>Nivel ${X.nivel}</b><span class="tt">${esc(X.titulo)}</span><span class="minibar"><i style="width:${p2.toFixed(0)}%"></i></span></button>`; }).join('')}</div></div>`;
  }


  /* ---------- semana: contexto, retos semanales e informe ---------- */
  const TIPO_FUERZA = { Fuerza: 1, Espalda: 1, Rodilla: 1 };
  const memoSem = new Map();
  function semanaCtx(lunes) {
    const hit = memoSem.get(lunes); if (hit) return hit;
    const o = semanaCtx0(lunes); memoSem.set(lunes, o); return o;
  }
  function semanaCtx0(lunes) {
    const c = S.config, H = hoy();
    const o = { km: 0, diasForja: 0, diasFuerza: 0, minForja: 0, soja: 0, legumbre: 0, pescado: 0, azul: 0, fruta: 0, frutosSecos: 0, avena: 0, procesado: 0, sinCerveza: 0, dias7000: 0, dias55: 0, retosComida: 0, diasApuntados: 0, transcurridos: 0, metaSemana: Number(c.metaSemana) || 25 };
    const verd = new Set(); let pasosT = 0, nP = 0; const esp = [];
    for (let i = 0; i < 7; i++) {
      const f = addDias(lunes, i); if (f > H) break; o.transcurridos++;
      const d = S.dias[f] || {};
      o.km += kmDia(d);
      const ej = d.ejercicio || []; if (ej.length) o.diasForja++;
      let fz = false; ej.forEach(e => { const s = sesPor(e.id); if (s && TIPO_FUERZA[s.tipo]) { fz = true; o.minForja += s.minutos; } });
      if (fz) o.diasFuerza++;
      if (d.platos && Object.values(d.platos).some(Boolean)) {
        o.diasApuntados++;
        const a = LS.analizarDia(d.platos);
        ['legumbre', 'pescado', 'azul', 'fruta', 'frutosSecos', 'avena', 'procesado', 'soja'].forEach(g => { if (a.grupos.includes(g)) o[g]++; });
        a.verduras.forEach(v => verd.add(v));
      }
      if (f >= c.inicio && !d.cerveza) o.sinCerveza++;
      if ((Number(d.pasos) || 0) >= 7000) o.dias7000++;
      if (d.pasos) { pasosT += Number(d.pasos); nP++; }
      if (LS.CHECKS_COMIDA.every(x => comOn(d, x.id))) o.dias55++;
      if (d.retoComida) o.retosComida++;
      if (d.espalda != null) esp.push(d.espalda);
    }
    o.verduras = verd.size;
    o.lecturas = Object.values(c.lecturas || {}).filter(f => typeof f === 'string' && f >= lunes && f <= addDias(lunes, 6)).length;
    o.pasosMed = nP ? pasosT / nP : 0;
    o.espalda = esp.length ? esp.reduce((a, b) => a + b, 0) / esp.length : null;
    return o;
  }
  function retosSemana(lunes) {
    const ctx = semanaCtx(lunes);
    return LS.retosSemanaDe(lunes).map(r => { const v = r.v(ctx), m = r.meta(ctx); return { r, t: r.t(ctx), v, m, ok: v >= m }; });
  }
  function fmtN(v) { return Number.isInteger(v) ? String(v) : fmtKm(v); }

  /* ================= HOY ================= */
  function papaHoy(C) {
    const f = ui.fecha, d = S.dias[f] || {}, H = hoy(), esHoy = f === H;
    let h = cabPapa(C);
    if (!C.empezado) h += `<div class="banner">🌄 Tu viaje empieza el <b>${fmtFecha(S.config.inicio)}</b>. Mientras tanto puedes curiosear y probar todo.</div>`;
    h += `<div class="row" style="margin-bottom:12px"><button class="btn ghost sm" data-a="dia" data-n="-1">◀</button>
      <div class="grow center"><b>${esHoy ? 'Hoy' : f === addDias(H, -1) ? 'Ayer' : ''}</b> <span class="muted">${fmtFecha(f)}</span></div>
      <button class="btn ghost sm" data-a="dia" data-n="1" ${esHoy ? 'disabled' : ''}>▶</button></div>`;
    const rt = ui.retosTab || 'dia';
    h += `<div class="card retos"><div class="tabs2"><button class="${rt === 'dia' ? 'on' : ''}" data-a="retosTab" data-v="dia">🎯 Retos del día</button><button class="${rt === 'semana' ? 'on' : ''}" data-a="retosTab" data-v="semana">📅 Retos de la semana</button></div>
      ${rt === 'dia' ? retosDiaHTML(C, f, d, esHoy) : retosSemanaHTML(C, f)}</div>`;
    h += tuDiaHTML(C, f, d, esHoy);
    h += comerBienHTML(C, f, d, esHoy);
    if (esHoy) h += tarjetaLectura() + archivoHoyHTML();
    return `<div class="wrap">${h}</div>`;
  }
  function retosDiaHTML(C, f, d, esHoy) {
    const M = estadoMisiones(f), n = M.filter(x => x.ok).length, km = kmDia(d);
    let h = `<div class="row" style="margin:4px 0 6px"><b class="grow">Misiones ${esHoy ? 'de hoy' : 'del día'}</b><span class="tag ${n === 3 ? 'green' : ''}">${n}/3${n === 3 ? ' ⭐' : ''}</span></div>
      ${M.map(x => `<div class="misi ${x.ok ? 'ok' : ''}"><span class="me">${x.ok ? '✅' : x.m.e}</span><span class="grow">${esc(x.t)}</span><span class="tag ${x.ok ? 'green' : ''}">+20</span></div>`).join('')}
      <p class="small muted" style="margin:4px 0 10px">${n === 3 ? '¡Día perfecto! +30 XP extra.' : 'Las 3 juntas dan +30 XP extra.'}</p>`;
    h += retoComidaHTML(f, d);
    return h;
  }
  function retoComidaHTML(f, d) {
    const R = LS.retoComidaDe(f), hecho = d.retoComida === R.id;
    let extra = '';
    if (R.id === 'nuevaVerdura') {
      const mes = parse(f).getMonth(), A30 = analisis(addDias(f, -29), f);
      const v = LS.VERDURAS.find(x => x.temp.includes(mes) && x.temp.length < 12 && !A30.verd[x.id]);
      if (v) extra = `<button class="chip" data-a="verdura" data-v="${v.id}">${v.e} Te propongo: ${esc(v.n)}</button>`;
    } else if (R.id === 'frutaNueva') {
      const mes = parse(f).getMonth(), A30 = analisis(addDias(f, -29), f);
      const v = LS.FRUTAS.find(x => x.temp.includes(mes) && x.temp.length < 12 && !A30.frut[x.id] && x.id !== 'pomelo');
      if (v) extra = `<button class="chip" data-a="verdura" data-v="${v.id}">${v.e} Te propongo: ${esc(v.n)}</button>`;
    } else if (R.id === 'recetaNueva') extra = `<button class="chip" data-a="irRecetasNuevas">📖 Ver recetas sin probar</button>`;
    return `<div class="retocom ${hecho ? 'ok' : ''} ${R.nuevo ? 'nuevo' : ''}"><div class="row"><span class="rce">${R.e}</span><div class="grow"><div class="small"><b>${R.nuevo ? '✨ Novedad · reto del día' : '🎯 Reto de comida del día'}</b> · +15 XP</div><b>${esc(R.t)}</b></div>
      <button class="btn ${hecho ? 'soft' : 'gold'} sm" data-a="retoComida" data-id="${R.id}">${hecho ? '✓ Hecho' : '¡Hecho!'}</button></div>
      <p class="small" style="margin:6px 0 0">${LS.linkify(esc(R.txt))}</p>${extra ? `<div class="chips" style="margin-top:6px">${extra}</div>` : ''}</div>`;
  }
  function tuDiaHTML(C, f, d, esHoy) {
    const km = kmDia(d);

    let h = `<div class="card tudia marca"><h2>🥾 Tu día</h2><div class="basicos">
      <div class="bas"><span class="be">🥾</span><div class="grow"><b>${fmtKm(km)} km</b> <span class="small muted">${esHoy ? 'hoy' : ''}</span>
        <div class="kmrow" style="margin-top:4px"><div><label class="f">Pasos del móvil</label><input type="number" inputmode="numeric" min="0" data-dia="pasos" value="${d.pasos || ''}" placeholder="p. ej. 6500"></div>
        <div><label class="f">Km en la cinta</label><input type="number" inputmode="decimal" step="0.1" min="0" data-dia="kmCinta" value="${d.kmCinta || ''}" placeholder="sin móvil"></div></div>
        <button class="linkbtn small" data-a="tab" data-t="viaje">${LS.paradaInfo(C.ruta, C.idx).icono} ${esc(C.ruta.hitos[C.idx].nombre)}${C.sig ? ` · faltan <b>${fmtKm(C.sig.km - C.prog)} km</b> para ${esc(C.sig.nombre)}` : ''} ›</button></div></div>
      ${LS.JUG.habito ? `      <div class="bas"><span class="be">🍺</span><div class="grow"><b>${C.racha} ${C.racha === 1 ? 'día' : 'días'} sin cerveza</b><div class="small muted">${C.sigMedalla ? `Medalla ${C.sigMedalla.emoji} en ${C.sigMedalla.dias - C.racha} ${C.sigMedalla.dias - C.racha === 1 ? 'día' : 'días'} · ` : ''}${fmtEur(C.euros)} ahorrados · <a href="#" data-a="tab" data-t="sobriedad">ver medallas</a></div></div></div>
      <div class="row" style="gap:6px;margin:-2px 0 10px">${d.cerveza ? `<span class="grow small">Este día está marcado con cerveza. Mañana empieza otra racha 💚</span><button class="btn ghost sm" data-a="cerveza" data-v="0">Deshacer</button>` : `<button class="btn soft sm grow" data-a="modal" data-m="ganas">🌊 Tengo ganas</button><button class="btn ghost sm" data-a="modal" data-m="beber">Hoy he bebido</button>`}</div>
` : ''}
      </div>`;
    if (esHoy && LS.CRONICA[C.ruta.id]) { const K = cronicaEstado(C); if (K.e) h += `<button class="linkbtn" style="margin-top:6px" data-a="tab" data-t="viaje">📜 ${esc(LS.CRONISTA.corto)} te ha dejado una nota: <b>${esc(K.e.t)}</b> ›</button>`; }
    if (C.nuevos.length && esHoy) h += `<button class="linkbtn" style="margin-top:6px" data-a="tab" data-t="cofre">🎁 Tienes <b>${C.nuevos.length}</b> ${C.nuevos.length === 1 ? 'sorpresa' : 'sorpresas'} de la Compañía en el cofre ›</button>`;
    if (esHoy) { const I = informe(C); if (I.length) h += `<div class="subinf"><h3>🔍 Tu informe de hoy</h3>${I.map(([e, t]) => `<div class="inf"><span class="ie2">${e}</span><span>${t}</span></div>`).join('')}</div>`; }
    return h + '</div>';
  }
  function retosSemanaHTML(C, f) {
    const lunes = lunesDe(f), RS = retosSemana(lunes), n = RS.filter(x => x.ok).length, dom = addDias(lunes, 6);
    const quedan = Math.max(0, diffDias(hoy(), dom));
    let h = `<div class="row" style="margin:4px 0 6px"><b class="grow">Semana del ${parse(lunes).getDate()} al ${parse(dom).getDate()} de ${MESES[parse(dom).getMonth()]}</b><span class="tag ${n === RS.length ? 'green' : ''}">${n}/${RS.length}${n === RS.length ? ' 🏆' : ''}</span></div>
      <p class="small muted" style="margin:0 0 8px">${quedan ? `Quedan ${quedan} ${quedan === 1 ? 'día' : 'días'}. ` : ''}Cada reto da +50 XP y los 4 juntos, +50 extra.</p>`;
    h += RS.map(x => `<div class="rsem ${x.ok ? 'ok' : ''}"><span class="me">${x.ok ? '✅' : x.r.e}</span><div class="grow"><div class="row"><b class="grow">${esc(x.t)}</b><span class="small">${fmtN(x.v)} / ${x.m} ${x.r.u}</span></div><div class="progress" style="height:8px;margin-top:4px"><i style="width:${Math.min(100, x.v / x.m * 100).toFixed(0)}%"></i></div></div>${x.r.doc ? `<button class="docbtn" data-a="ref" data-id="${x.r.doc}" title="Por qué">📚</button>` : ''}</div>`).join('');
    // jefe de la semana
    const J = C.G.jefe, vida = Math.max(0, J.hp - J.dmg);
    if (lunes === lunesDe(hoy())) { const TJ = LS.TIPOS_JEFE[J.tipo]; h += `<div class="jefemin ${J.vencido ? 'venc' : ''}">${J.img ? `<img class="jefelamina mini ${J.vencido ? 'venc' : ''}" src="${J.img}" alt="">` : `<span class="je">${J.vencido ? (J.tipo === 'vencer' ? '💀' : '✨') : J.e}</span>`}<div class="grow"><b>${TJ.e} ${esc(J.n)}</b>${J.vencido ? ` <span class="tag green">${TJ.gana} +100 XP</span>` : ''}<div class="hp"><i style="width:${(vida / J.hp * 100).toFixed(0)}%"></i></div><span class="small muted">${vidaJefeTxt(J)} · ${J.quedan ? `hasta el ${DIAS[parse(J.hasta).getDay()]} ${parse(J.hasta).getDate()}` : 'último día'}</span></div></div>`; }
    const retos = S.items.filter(i => i.tipo === 'reto' && i.estado === 'aprobado' && i.aceptado && ['activo', 'esperando', 'escapado'].includes(estadoReto(i).e));
    if (retos.length) h += `<div class="pasillo">🎯 Retos de la Compañía</div>${retos.map(r => { const R = estadoReto(r), d = r.data || {};
      return `<div class="retomin ${R.e}" data-a="ver" data-id="${r.id}"><span class="cico">${d.icono ? LS.icono(d.icono) : esc(d.emoji || '🎯')}</span><div class="grow"><b>${esc(d.titulo || '')}</b><div class="small muted">de ${esc(quien(r.autor))} · ${R.e === 'esperando' ? `esperando su sello` : R.e === 'escapado' ? 'se escapó, ¿otra vez?' : R.quedan === 1 ? 'último día' : `quedan ${R.quedan} días`} · +${xpReto(r)} XP</div>${R.pr ? `<div class="progress" style="height:7px;margin-top:4px"><i style="width:${(R.pr.r * 100).toFixed(0)}%"></i></div>` : ''}</div>›</div>`; }).join('')}`;
    if (lunes === lunesDe(hoy())) h += exploraHTML();
    h += informeSemanaHTML(lunes);
    return h;
  }
  function informeSemanaHTML(lunes) {
    const W = semanaCtx(lunes), P = semanaCtx(addDias(lunes, -7));
    const t = (e, v, lbl, sub, ok) => `<div class="stile ${ok ? 'ok' : ''}"><span class="se">${e}</span><b>${v}</b><span class="sl">${lbl}</span>${sub ? `<span class="ss">${sub}</span>` : ''}</div>`;
    const dif = (a, b) => b ? `${a >= b ? '▲' : '▼'} ${fmtKm(Math.abs(a - b))} vs semana pasada` : '';
    let h = `<div class="subinf"><h3>📊 Tu informe de la semana</h3><div class="sgrid">
      ${t('🥾', fmtKm(W.km), 'km', dif(W.km, P.km), W.km >= W.metaSemana)}
      ${t('💪', W.minForja, 'min de fuerza', `${W.diasFuerza} ${W.diasFuerza === 1 ? 'día' : 'días'} · meta 30-60`, W.minForja >= 30)}
      ${t('👣', W.pasosMed ? Math.round(W.pasosMed).toLocaleString('es-ES') : '—', 'pasos de media', 'referencia: 7.000', W.pasosMed >= 7000)}
      ${t('🫘', `${W.legumbre}/4`, 'legumbre', `pescado ${W.pescado}/3`, W.legumbre >= 4)}
      ${LS.JUG.habito ? t('🍺', W.sinCerveza, 'días sin cerveza', '', W.sinCerveza >= W.transcurridos) : t('🥗', W.diasApuntados || 0, 'días con comida apuntada', '', (W.diasApuntados || 0) >= W.transcurridos)}
      ${LS.JUG.espalda ? t('🧍', W.espalda == null ? '—' : W.espalda.toFixed(1), 'espalda media', P.espalda != null && W.espalda != null ? `${W.espalda <= P.espalda ? '▼ mejor' : '▲ peor'} que la pasada` : '', W.espalda != null && W.espalda <= 3) : ''}</div>`;
    const ideas = [];
    if (W.minForja < 30) ideas.push(['oms20', '💪', `Llevas ${W.minForja} minutos de fuerza. La OMS pide fuerza 2 días por semana, y el máximo beneficio se ve con 30-60 minutos semanales.`]);
    if (W.pasosMed && W.pasosMed < 7000) ideas.push(['pasos25', '👣', `Tu media es de ${Math.round(W.pasosMed).toLocaleString('es-ES')} pasos. Pasar de unos 5.000 a 7.000 es donde más se nota en salud.`]);
    if (W.legumbre < 4 && W.diasApuntados) ideas.push(['aesan22', '🫘', `Legumbre ${W.legumbre} de 4 días. La AESAN recomienda al menos 4 raciones a la semana.`]);
    if (W.pescado < 3 && W.diasApuntados) ideas.push(['aesan22', '🐟', `Pescado ${W.pescado} de 3. Una lata de sardinas o caballa cuenta, y es pescado azul.`]);
    if (W.procesado) ideas.push(['hooper20', '🧈', `Han aparecido procesados ${W.procesado} ${W.procesado === 1 ? 'día' : 'días'}. Cambiar grasa saturada por insaturada bajó un 21 % los eventos cardiovasculares.`]);
    if (!ideas.length) ideas.push(['acsm26', '🏆', 'Semana muy completa. Lo que más cuenta a largo plazo es repetirla: la constancia gana a la perfección.']);
    h += `<b class="small">📚 Lo que dicen los documentos</b>${ideas.slice(0, 3).map(([id, e, x]) => `<button class="inf docline" data-a="ref" data-id="${id}"><span class="ie2">${e}</span><span>${esc(x)} <span class="muted">· ${esc(LS.refPorId(id).org.split(',')[0].split('(')[0].trim())}</span></span></button>`).join('')}</div>`;
    return h;
  }
  /* lo que escribes en «¿Qué has comido?» marca solo los checks de Comer bien; tocarlos lo corrige */
  const memoAn = new Map();
  function anDia(d) {
    const P = d && d.platos; if (!P || !Object.values(P).some(v => v && String(v).trim())) return null;
    const k = JSON.stringify(P); let a = memoAn.get(k);
    if (!a) { a = LS.analizarDia(P); a.txt = Object.values(P).join(' ').toLowerCase(); memoAn.set(k, a); }
    return a;
  }
  function comAuto(d, id) {
    const a = anDia(d); if (!a) return false;
    if (id === 'verdura') return a.verduras.length >= 2;
    if (id === 'proteina') return a.grupos.includes('legumbre') || a.grupos.includes('pescado') || /huevo|tortilla|pollo|pavo|conejo/.test(a.txt);
    if (id === 'frutos') return ['avena', 'frutosSecos', 'legumbre'].some(g => a.grupos.includes(g)) || (a.frutas || []).length > 0;
    return false;
  }
  function comOn(d, id) { const v = d && d.comida ? d.comida[id] : undefined; return v === true || (v !== false && comAuto(d, id)); }
  function comerBienHTML(C, f, d, esHoy) {
    const nc = LS.CHECKS_COMIDA.filter(k => comOn(d, k.id)).length;
    const a = anDia(d) || { grupos: [] };
    const P = d.platos || {}, apuntadas = COMIDAS.filter(([k]) => P[k] && String(P[k]).trim());
    const BS = esHoy ? batchSemanaEnCurso() : null;
    const yJunta = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1] : l[0];
    const faltan = COMIDAS.filter(([k]) => !(P[k] && String(P[k]).trim())).map(([, n]) => n.toLowerCase());
    const resumen = !apuntadas.length ? 'Nada apuntado todavía. Toca para escribir.' : `Apuntado: ${yJunta(apuntadas.map(([, n]) => n.toLowerCase()))}${faltan.length ? ` · falta ${yJunta(faltan)}` : ' ✓'}`;
    let h = `<details class="card plg comehoy" data-ab="hoy_comida" ${abre('hoy_comida', false)}><summary><h2>🍽️ Tu comida ${esHoy ? 'de hoy' : 'del día'}</h2><span class="tag ${nc >= 4 ? 'green' : ''}">${nc}/5${nc === 5 ? ' ⭐' : ''}</span></summary>
      <p class="small muted" style="margin:-6px 0 10px">${esc(resumen)}</p>
      ${BS ? `<button class="linkbtn small" style="margin-bottom:8px" data-a="abrirBatch">🥡 De tu batch hoy: <b>${esc(BS.dia[1])}</b> · cena: <b>${esc(BS.dia[2])}</b></button>` : ''}
      <p class="small" style="margin:0 0 6px">Escribe lo que quieras, como lo dirías. La app reconoce verduras, legumbres, pescado, fruta o frutos secos y marca sola lo de abajo.</p>
      ${COMIDAS.map(([k, n, ej]) => `<label class="f" for="pl_${k}">${n}</label><textarea id="pl_${k}" class="platotxt" rows="2" data-dia="platos.${k}" placeholder="Escribe aquí… (${esc(ej)})" maxlength="300">${esc(P[k] || '')}</textarea>`).join('')}
      <h3 style="margin:14px 0 4px;font-size:16px">🥗 Comer bien</h3>
      <p class="small muted" style="margin:0 0 6px">Con 🔎 = lo ha visto en lo que escribiste. Si no es así, tócalo para quitarlo; también puedes marcar a mano.</p>
      <div class="checks">${LS.CHECKS_COMIDA.map(k => { const on = comOn(d, k.id), auto = comAuto(d, k.id) && !(d.comida && k.id in d.comida); const hint = auto ? '🔎 visto en lo que escribiste' : (k.id === 'ultra' && a.grupos.includes('procesado') ? '⚠️ hay algo procesado en lo que escribiste' : ''); return `<button class="check ${on ? 'on' : ''}" data-a="comida" data-k="${k.id}"><span class="box">${on ? '✓' : ''}</span><span class="em">${k.emoji}</span><span class="grow">${esc(k.texto)}${hint ? `<span class="hint ${k.id === 'ultra' ? 'mal' : ''}">${hint}</span>` : ''}</span></button>`; }).join('')}</div>
      <p class="small muted" style="margin-bottom:0">Sin cantidades. Con lo que escribas se calcula tu semana en Cocina.</p></details>`;
    return h;
  }

  const COMIDAS = [['desayuno', 'Desayuno', 'Café con leche y tostada con tomate'], ['comida', 'Comida', 'Lentejas con verduras'], ['cena', 'Cena', 'Merluza con brócoli'], ['picoteo', 'Entre horas', 'Una mandarina y un puñado de nueces']];
  function platosPrevios() {
    const set = new Set();
    Object.keys(S.dias).sort().reverse().forEach(f => Object.values(S.dias[f].platos || {}).forEach(v => { if (v && String(v).trim()) set.add(String(v).trim()); }));
    return [...set].slice(0, 60);
  }
  function diarioComidas(n) {
    const filas = [];
    for (let i = 0; i < n; i++) {
      const f = addDias(hoy(), -i), d = S.dias[f];
      if (!d || !d.platos) continue;
      const pl = COMIDAS.filter(([k]) => d.platos[k]).map(([k, nom]) => `<div><span class="muted">${nom}:</span> ${esc(d.platos[k])}</div>`).join('');
      if (pl) filas.push(`<div class="receta small"><b>${i === 0 ? 'Hoy' : i === 1 ? 'Ayer' : fmtFecha(f)}</b>${pl}</div>`);
    }
    return filas.join('');
  }
  function historialMedidas() {
    const filas = Object.entries(S.dias).filter(([, d]) => d.peso || d.cintura).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 8);
    if (!filas.length) return '';
    return `<table class="small" style="width:100%;margin-top:10px;border-collapse:collapse">${filas.map(([f, d]) => `<tr><td style="padding:4px 0">${f.slice(8)}/${f.slice(5, 7)}</td><td>${d.peso ? d.peso + ' kg' : ''}</td><td>${d.cintura ? d.cintura + ' cm' : ''}</td></tr>`).join('')}</table>`;
  }

  function papaSobriedad(C) {
    let h = cabPapa(C);
    h += `<button class="btn ghost sm" data-a="tab" data-t="hoy" style="margin-bottom:12px">‹ Volver</button>`;
    h += `<div class="card accent center"><div style="font-size:54px">🍺🚫</div><div class="big" style="font-size:72px">${C.racha}</div><div>días seguidos sin cerveza</div>
      <div class="stat"><div><b>${C.record}</b><span>récord</span></div><div><b>${C.total}</b><span>en total</span></div><div><b>${fmtEur(C.euros)}</b><span>ahorrados</span></div></div>
      <p class="small muted">${Math.round(C.total * (Number(S.config.cervezasDia) || 0))} cervezas que no te has bebido. El total de días nunca baja, aunque un día falles.</p></div>`;
    h += `<div class="card"><h2>🏅 Medallas</h2><div class="album">${LS.MEDALLAS_SOBRIEDAD.map(m => {
      const ok = C.record >= m.dias;
      return `<div class="it" style="${ok ? '' : 'opacity:.4;filter:grayscale(1)'}"><span class="e">${m.emoji}</span><b>${esc(m.nombre)}</b><span class="muted">${m.dias} ${m.dias === 1 ? 'día' : 'días'}</span></div>`;
    }).join('')}</div></div>`;
    h += `<div class="card"><h2>🌊 Si aprietan las ganas</h2><ul>${LS.GANAS.map(g => `<li>${esc(g)}</li>`).join('')}</ul>
      <button class="btn soft block" data-a="victoria">💪 Las he superado</button>
      <p class="small muted">Victorias contra las ganas: <b>${(S.config.victorias || 0)}</b></p></div>`;
    return `<div class="wrap">${h}</div>`;
  }

  function lecturaHTML(x, enHoy) {
    const leida = (S.config.lecturas || {})[x.id];
    return `<div class="lect"><div class="row small muted" style="margin-bottom:4px"><span>${esc(LS.TEMAS_LECTURA[x.tema] || '')}</span><span class="grow"></span>${leida ? '<span class="tag green">✓ leída</span>' : '<span class="tag">1 min</span>'}</div>
      <h2 style="font-size:19px;margin:4px 0 8px">${x.e} ${esc(x.t)}</h2>${x.txt.map(t => `<p>${LS.linkify(esc(t))}</p>`).join('')}
      <div class="prueba">💡 <b>Hoy prueba:</b> ${esc(x.prueba)}</div>
      ${x.doc ? `<button class="docline2" data-a="ref" data-id="${x.doc}">📚 Basado en: <b>${esc(LS.refPorId(x.doc).t)}</b> <span class="muted">· ${esc(LS.refPorId(x.doc).org.split(',')[0])}, ${LS.refPorId(x.doc).año}</span> ›</button>` : x.fuente ? `<p class="small muted" style="margin:8px 0 0">Fuente: <a href="${x.fuente[1]}" target="_blank" rel="noopener">${esc(x.fuente[0])}</a></p>` : ''}
      ${LS.tomoDeTema(x.tema) ? `<button class="linkbtn small" style="margin-top:6px" data-a="tomoIr" data-id="${LS.tomoDeTema(x.tema).id}">🏛️ Tomo «${esc(LS.tomoDeTema(x.tema).n)}» del Archivo ›</button>` : ''}
      ${leida ? '' : `<button class="btn block" style="margin-top:12px" data-a="leida" data-id="${x.id}">✓ ${enHoy ? 'Leída (+5 XP)' : 'Marcar como leída'}</button>`}</div>`;
  }
  function tarjetaLectura() {
    const leidas = S.config.lecturas || {};
    let x = LS.lecturaDelDia(hoy(), leidas, S.config.foco);
    if (ui.lecturaExtra) { const fT = S.config.foco ? LS.TOMOS.filter(t => t.ala === S.config.foco).flatMap(t => t.temas) : null; let pend = LS.LECTURAS.filter(y => !leidas[y.id] && (!fT || fT.includes(y.tema))); if (!pend.length) pend = LS.LECTURAS.filter(y => !leidas[y.id]); if (pend.length) x = pend[(ui.lecturaExtra - 1) % pend.length]; }
    const n = Object.keys(leidas).length;
    return `<div class="card lectcard"><div class="row"><b class="grow">📖 Tu lectura de hoy${S.config.foco && LS.ALAS[S.config.foco] ? ` <span class="tag">🎯 ${LS.ALAS[S.config.foco].e}</span>` : ''}</b><span class="small muted">${n}/${LS.LECTURAS.length} leídas</span></div>${lecturaHTML(x, true)}
      ${leidas[x.id] && LS.LECTURAS.some(y => !leidas[y.id]) ? '<button class="btn ghost sm" style="margin-top:10px" data-a="otraLectura">¿Te quedas con ganas? Otra lectura ›</button>' : ''}</div>`;
  }
  function tarjetaCercanos(C) {
    const cerca = logrosCercanos(C.G, 3);
    if (!cerca.length) return '';
    return `<button class="card" style="width:100%;text-align:left;display:block" data-a="tab" data-t="viaje"><h2>🏆 Logros a tu alcance</h2>${cerca.map(l => `<div class="cerca"><span class="ce">${l.e}</span><div class="grow"><b>${esc(l.n)}</b> <span class="small muted">· te faltan ${falta(l)}${l.periodo || ''}</span><div class="progress" style="height:8px;margin-top:4px"><i style="width:${(l.ratio * 100).toFixed(0)}%"></i></div></div></div>`).join('')}</button>`;
  }
  function informe(C) {
    const H = hoy(), out = [], c = S.config, G = C.G;
    const dow = (parse(H).getDay() + 6) % 7;
    let kmEsta = 0, kmPasada = 0;
    for (let i = 0; i <= dow; i++) { kmEsta += kmDia(S.dias[addDias(lunesDe(H), i)]); kmPasada += kmDia(S.dias[addDias(lunesDe(H), i - 7)]); }
    if (kmPasada > 0) { const d = (kmEsta - kmPasada) / kmPasada * 100; out.push(['📊', `Esta semana llevas <b>${fmtKm(kmEsta)} km</b>; la pasada, a estas alturas, ${fmtKm(kmPasada)} km (${d >= 0 ? '+' : ''}${d.toFixed(0)} %).`, 9]); }
    else if (kmEsta > 0) out.push(['📊', `Esta semana llevas <b>${fmtKm(kmEsta)} km</b>.`, 5]);
    let k14 = 0, n14 = 0; for (let i = 1; i <= 14; i++) { const d = S.dias[addDias(H, -i)]; if (d) { k14 += kmDia(d); n14++; } }
    const ritmo = n14 ? k14 / 14 : 0;
    if (ritmo > 0.3 && C.sig) {
      const dias = Math.ceil((C.sig.km - C.prog) / ritmo), diasFin = Math.ceil((C.ruta.km - C.prog) / ritmo);
      out.push(['🔮', `A tu ritmo (${fmtKm(ritmo)} km/día) llegarás a <b>${esc(C.sig.nombre)}</b> hacia el ${fmtFecha(addDias(H, dias))}, y al final de la ruta en unos ${diasFin} días.`, 8]);
    }
    const J = G.jefe, quedan = Math.max(0, J.hp - J.dmg) / 10, dl = J.quedan + 1;
    if (!J.vencido && C.empezado) out.push([J.e, J.tipo === 'resistir' ? `Para resistir a ${esc(J.n)} te faltan <b>${faltaJefe(J)}</b> en ${dl} ${dl === 1 ? 'día' : 'días'}.` : `Para ${J.tipo === 'huir' ? 'escapar de' : 'vencer a'} ${esc(J.n)} te faltan <b>${fmtKm(quedan)} km</b> en ${dl} ${dl === 1 ? 'día' : 'días'}: ${fmtKm(quedan / dl)} km al día.`, 7]);
    if (G.sigPerg && G.sigPerg.km - C.prog <= (Number(c.metaDia) || 4)) out.push(['📜', `Tu próximo pergamino está a solo <b>${fmtKm(Math.max(0, G.sigPerg.km - C.prog))} km</b>: hoy puedes desbloquearlo.`, 9]);
    const conF = [], sinF = [];
    Object.keys(S.dias).forEach(f => { const d = S.dias[f], sg = S.dias[addDias(f, 1)]; if (sg && sg.espalda != null) ((d.ejercicio || []).length ? conF : sinF).push(sg.espalda); });
    if (conF.length >= 3 && sinF.length >= 3) {
      const a = conF.reduce((x, y) => x + y, 0) / conF.length, b = sinF.reduce((x, y) => x + y, 0) / sinF.length;
      out.push(['🧍', a < b ? `Tus datos: el día después de hacer Forja tu espalda está de media en <b>${a.toFixed(1)}</b>/10, y si no la haces, en ${b.toFixed(1)}. La Forja te sienta bien.` : `Tus datos: el día después de la Forja tu espalda puntúa ${a.toFixed(1)}/10 y sin ella ${b.toFixed(1)}. Si notas carga, prueba sesiones más suaves.`, 8]);
    }
    const esp = [], espAnt = [];
    for (let i = 0; i < 7; i++) { const d = S.dias[addDias(H, -i)], e = S.dias[addDias(H, -i - 7)]; if (d && d.espalda != null) esp.push(d.espalda); if (e && e.espalda != null) espAnt.push(e.espalda); }
    if (esp.length >= 3 && espAnt.length >= 3) { const a = esp.reduce((x, y) => x + y, 0) / esp.length, b = espAnt.reduce((x, y) => x + y, 0) / espAnt.length; if (Math.abs(a - b) >= 0.5) out.push(['📉', `Tu espalda esta semana: ${a.toFixed(1)}/10 de media, frente a ${b.toFixed(1)} la anterior. ${a < b ? '¡Mejorando!' : 'Algo peor: prioriza movilidad y caminar suave.'}`, 7]); }
    const A7 = analisis(addDias(H, -6), H);
    const leg = A7.grup.legumbre || 0, pes = A7.grup.pescado || 0;
    if (A7.dias.length >= 3) out.push(['🥗', `En 7 días: legumbre ${leg} de 4, pescado ${pes} de 3 y ${Object.keys(A7.verd).length} verduras distintas.${leg < 4 ? ' Hoy es buen día para unas lentejas.' : pes < 3 ? ' Te falta pescado: ¿unas sardinas?' : ' ¡Semana redonda!'}`, 6]);
    const A30 = analisis(addDias(H, -29), H), top = Object.entries(A30.verd).sort((a, b) => b[1] - a[1])[0];
    if (top) { const v = LS.VERDURAS.find(x => x.id === top[0]); out.push([v.e, `Tu verdura estrella del mes es <b>${esc(v.n.toLowerCase())}</b> (${top[1]} días). ${esc(v.combina)}`, 4]); }
    const pesos = Object.entries(S.dias).filter(([, d]) => d.peso).sort((a, b) => a[0].localeCompare(b[0]));
    if (pesos.length >= 2) { const dd = pesos[0][1].peso - pesos[pesos.length - 1][1].peso; out.push(['⚖️', dd > 0 ? `Desde tu primer registro has bajado <b>${fmtKm(dd)} kg</b>. Solo lo ves tú.` : 'Tu peso está estable desde el primer registro. La tendencia de semanas es lo que cuenta.', 6]); }
    if (LS.JUG.habito && C.sigMedalla && C.empezado) { const f = C.sigMedalla.dias - C.racha; out.push(['🍺', f === 1 ? `Mañana consigues la medalla <b>${C.sigMedalla.emoji} ${esc(C.sigMedalla.nombre)}</b> sin cerveza.` : `Llevas ${C.racha} días sin cerveza y ${fmtEur(C.euros)} ahorrados. Próxima medalla en ${f} días.`, f === 1 ? 9 : 5]); }
    const cerca = logrosCercanos(G, 1)[0];
    if (cerca && cerca.ratio >= 0.7) out.push(['🏆', `Estás a ${falta(cerca)} del logro <b>${esc(cerca.n)}</b>.`, 7]);
    const porDow = [0, 0, 0, 0, 0, 0, 0], cnt = [0, 0, 0, 0, 0, 0, 0];
    Object.entries(S.dias).forEach(([f, d]) => { const w = parse(f).getDay(); porDow[w] += kmDia(d); cnt[w]++; });
    if (cnt.reduce((a, b) => a + b, 0) >= 21) { const med = porDow.map((k, i) => cnt[i] ? k / cnt[i] : 0); const best = med.indexOf(Math.max(...med)); out.push(['📆', `Tu mejor día para caminar es el <b>${DIAS[best]}</b> (${fmtKm(med[best])} km de media).`, 5]); }
    const seed = hashStr(H);
    return out.sort((a, b) => b[2] - a[2] || ((hashStr(a[1]) ^ seed) - (hashStr(b[1]) ^ seed))).slice(0, 4);
  }
  function tarjetaInforme(C) {
    const I = informe(C);
    if (!I.length) return '';
    return `<div class="card informe"><h2>🔍 Tu informe de hoy</h2>${I.map(([e, t]) => `<div class="inf"><span class="ie2">${e}</span><span>${t}</span></div>`).join('')}</div>`;
  }
  function tarjetaMisiones(C, titulo) {
    const M = C.G.misionesHoy, n = M.filter(x => x.ok).length;
    return `<div class="card mis"><h2>🎯 ${titulo || 'Misiones de hoy'} <span class="tag ${n === 3 ? 'green' : ''}">${n}/3${n === 3 ? ' ⭐' : ''}</span></h2>
      ${M.map(x => `<div class="misi ${x.ok ? 'ok' : ''}"><span class="me">${x.ok ? '✅' : x.m.e}</span><span class="grow">${esc(x.t)}</span><span class="tag ${x.ok ? 'green' : ''}">+20</span></div>`).join('')}
      <p class="small muted" style="margin:6px 0 0">${n === 3 ? '¡Día perfecto! +30 XP extra.' : 'Las 3 juntas dan +30 XP extra. Cambian cada día.'}</p></div>`;
  }
  function tarjetaJefe(C, corta) {
    const J = C.G.jefe, TJ = LS.TIPOS_JEFE[J.tipo] || LS.TIPOS_JEFE.vencer, vida = Math.max(0, J.hp - J.dmg), pct = vida / J.hp * 100;
    const hasta = `${DIAS[parse(J.hasta).getDay()]} ${parse(J.hasta).getDate()}`;
    if (corta) {
      const verbo = { vencer: 'lucha contra', huir: 'huye de', resistir: 'aguanta a' }[J.tipo];
      return `<div class="small">${TJ.e} ${J.vencido ? `¡Papá ha ${J.tipo === 'vencer' ? 'derrotado a' : J.tipo === 'huir' ? 'escapado de' : 'resistido a'} <b>${esc(J.n)}</b>!` : `Papá ${verbo} <b>${esc(J.n)}</b> ${J.e}: le faltan ${faltaJefe(J)} hasta el ${hasta}.`}</div>`;
    }
    const img = J.img ? `<img class="jefelamina ${J.vencido ? 'venc' : ''}" src="${J.img}" alt="${esc(J.n)}">` : J.arte ? `<img class="jefeimg ${J.vencido ? 'venc' : ''}" src="${LS.piezaURL(J.arte)}" alt="">` : `<span class="je">${J.vencido ? (J.tipo === 'vencer' ? '💀' : '✨') : J.e}</span>`;
    return `<div class="card jefe jefe-${J.tipo} ${J.vencido ? 'venc' : ''}"><h2>${TJ.e} Jefe del camino <span class="tag">${J.vencido ? TJ.gana : J.quedan === 0 ? 'último día' : `quedan ${J.quedan + 1} días`}</span></h2>
      <div class="row">${img}<div class="grow"><b>${esc(J.n)}</b> <span class="tag tipojefe">${TJ.e} ${TJ.n}</span><div class="hp"><i style="width:${pct.toFixed(0)}%"></i></div><div class="small muted">${vidaJefeTxt(J)} · hasta el ${hasta}</div></div></div>
      ${J.x ? `<p class="jefe-lore">${esc(J.x)}</p>` : ''}
      <p class="small" style="margin-bottom:0">${J.vencido ? `${TJ.gana} +100 XP. Desde que apareció llevas ${fmtKm(J.km)} km.` : `${TJ.regla} Te faltan <b>${faltaJefe(J)}</b>.`}</p></div>`;
  }
  /* ================= VIAJE ================= */
  const TIER = { '🥉': ['#e9a66b', '#a0612b'], '🥈': ['#eef1f5', '#9aa3ae'], '🥇': ['#ffe27a', '#c99a06'], '💎': ['#c9f1ff', '#3aa6d8'], '🎖️': ['#e7d4ff', '#7a4fc2'] };
  let medN = 0;
  function medallaSVG(tier, emoji, size, ok) {
    const id = 'md' + (medN++), c = ok && TIER[tier] ? TIER[tier] : ['#efeae0', '#c9c0ad'], s = size || 44;
    return `<svg class="medsvg" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs>
      <path d="M14 2 L22 18 L16 20 L8 4 Z" fill="${ok ? '#c8473c' : '#d8d0c0'}"/><path d="M34 2 L26 18 L32 20 L40 4 Z" fill="${ok ? '#2f74c9' : '#d8d0c0'}"/>
      <circle cx="24" cy="29" r="17" fill="url(#${id})" stroke="${ok ? c[1] : '#c9c0ad'}" stroke-width="2"/><circle cx="24" cy="29" r="13" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>
      <text x="24" y="35" font-size="16" text-anchor="middle" ${ok ? '' : 'opacity=".35"'}>${ok ? emoji : '🔒'}</text></svg>`;
  }
  /* ---------- Crónicas del camino (Tobías Hojarrasca) ---------- */
  // fecha en la que papá llegó a un km de la ruta activa (o null si aún no)
  function diaLlegada(km) {
    const ra = S.config.rutaActiva || {}, base = Number(ra.desdeKm) || 0; let acc = 0;
    for (const f of Object.keys(S.dias).sort()) { acc += kmDia(S.dias[f]); if (acc - base >= km - 1e-9 && (!ra.desde || f >= ra.desde)) return f; }
    return null;
  }
  function textoTrama(x) {
    const R = S.config.tramaResp || {}, Q = LS.TRAMA_PREGUNTAS || {}, X = LS.TRAMA_EXTRA || {};
    return x.replace(/\{\{extra:(\w+)\}\}/g, (m, k) => (X[k] && R[k] && X[k][R[k]]) || '').replace(/\{\{(\w+)\}\}/g, (m, k) => { const q = Q[k]; if (!q) return ''; const o = q.op.find(z => z[0] === R[k]); return o ? o[2] : q.def; }).replace(/\s{2,}/g, ' ').trim();
  }
  function textoCronica(e) {
    if (e.tipo === 'trama') return textoTrama(e.x);
    if (e.tipo !== 'frodo') return e.x;
    const f = diaLlegada(e.km), ra = S.config.rutaActiva || {};
    const ini = e.desdeKm ? diaLlegada(e.desdeKm) : ra.desde;
    const tu = !e.sinComparar && f && ini ? diffDias(ini, f) + (e.desdeKm ? 0 : 1) : null;
    let t = (e.frodoTxt || e.x) + ' ';
    if (tu != null && e.desdeKm) return t + `Tú has tardado ${tu} ${tu === 1 ? 'día' : 'días'} desde Rivendel. ${tu <= e.frodo ? '¡Vas más rápido que la Compañía, y eso que ellos tenían un mago!' : 'Ellos eran nueve y tenían un mago; tú llevas tu vida a cuestas. Vas de maravilla.'}`;
    if (tu) t += tu <= e.frodo ? `Tú has tardado ${tu} ${tu === 1 ? 'día' : 'días'}. ¡Más rápido que un hobbit perseguido por jinetes! Eso no lo apunto, lo grabo en piedra.` : `Tú has tardado ${tu} días. Frodo iba huyendo y sin trabajar; tú caminas mientras llevas una casa, un trabajo y dos exploradoras. Yo lo llamo empate.`;
    return t;
  }
  function notaTobias(C) {
    if (!LS.CRONICA[C.ruta.id]) return '';
    const H = hoy(), ay = S.dias[addDias(H, -1)], kmAy = ay ? kmDia(ay) : 0, meta = Number(S.config.metaDia) || 4;
    const L = LS.lugaresTramo(C.ruta.id), sig = L.find(l => l.km > C.prog + 1e-9);
    const op = [];
    if (kmAy >= meta * 1.4) op.push(`Ayer hiciste ${fmtKm(kmAy)} km. ¡Se me ha secado la tinta intentando seguirte!`);
    else if (kmAy >= meta) op.push(`Ayer cumpliste tus ${fmtKm(kmAy)} km. Así se camina: paso a paso, sin prisa y sin pausa.`);
    else if (ay && kmAy === 0) op.push(LS.JUG.id === 'tania' ? 'Ayer no salimos. No pasa nada: hasta Harry se pasaba los veranos encerrado en Privet Drive.' : 'Ayer no nos movimos. No pasa nada: hasta Frodo se quedó varios días en Rivendel.');
    if (LS.JUG.habito && C.racha >= 7 && C.racha % 7 === 0) op.push(`Llevas ${C.racha} días sin cerveza. En El Poney Pisador no se lo creerían.`);
    if (LS.JUG.id === 'tania') { op.forEach((t, i) => { op[i] = t.replace('¡Se me ha secado la tinta intentando seguirte!', '¡He tenido que batir las alas el doble para seguirte!').replace('Así se camina: paso a paso, sin prisa y sin pausa.', 'Diez puntos para tu casa.'); }); }
    if (sig && sig.km - C.prog <= 6) op.push(`Estamos a ${fmtKm(sig.km - C.prog)} km de ${sig.n}. Ya casi lo huelo.`);
    if (!op.length) op.push(sig ? `Vamos por el km ${fmtKm(C.prog)}. Lo siguiente en mi mapa: ${sig.n}.` : `Vamos por el km ${fmtKm(C.prog)}. ${LS.JUG.id === 'tania' ? 'Plumas en orden y zapatillas atadas.' : 'Pluma afilada y botas atadas.'}`);
    return op[parse(H).getDate() % op.length];
  }
  function cronicaEstado(C) {
    const L = LS.CRONICA[C.ruta.id] || [], leidas = S.config.cronica || {}, H = hoy();
    const disp = L.filter(e => e.km <= C.prog + 1e-9), pendT = disp.filter(e => !leidas[e.id]);
    const pendA = LS.ALFORJA.filter(e => !leidas[e.id]);
    const hoyLeidas = Object.keys(leidas).filter(k => leidas[k] === H);
    let e = null, modo = '';
    if (pendT.length) { e = pendT[0]; modo = 'tramo'; }
    else if (!hoyLeidas.length || ui.alforjaExtra) { e = pendA[0]; modo = 'alforja'; }
    const ultima = hoyLeidas.length ? [...L, ...LS.ALFORJA].find(x => x.id === hoyLeidas[hoyLeidas.length - 1]) : null;
    return { e, modo, pendT: pendT.length, pendA: pendA.length, ultima, total: L.length, leidasTramo: L.filter(x => leidas[x.id]).length, hay: L.length > 0 };
  }
  function entradaCronicaHTML(e, conBoton) {
    const tp = LS.TIPOS_CRONICA[e.tipo] || LS.TIPOS_CRONICA.camino;
    return `<div class="cron${e.tipo === 'trama' ? ' cron-trama' : ''}${ui.tramaAnim === e.id ? ' trama-desplegar' : ''}"><div class="cronhead"><img src="${LS.piezaURL(LS.CRONISTA.pieza)}" alt=""><div class="grow"><span class="crontipo">${tp.e} ${esc(tp.n)}${e.cap ? ` · capítulo ${e.cap} de ${e.caps}` : ''}</span><h3>${esc(e.t)}</h3>${e.lugar ? `<span class="small muted">${esc(e.lugar)} · km ${fmtKm(e.km)}</span>` : `<span class="small muted">De la alforja de ${esc(LS.CRONISTA.corto)}</span>`}</div>${LS.voz && LS.voz.hay() ? `<button class="vozbtn${ui.vozId === e.id ? ' on' : ''}" data-a="leerVoz" data-id="${e.id}" aria-label="${ui.vozId === e.id ? 'Parar la lectura' : 'Escuchar la nota'}">${ui.vozId === e.id ? '⏹' : '🔊'}</button>` : ''}</div>
      ${e.grab || e.donde ? `<div class="cronfig">${e.grab && LS.grabadoSVG ? LS.grabadoSVG(e.grab) : ''}${e.donde && LS.mapaEspanaSVG ? `<figure class="cronmapa">${LS.mapaEspanaSVG(e.donde)}<figcaption>${esc(e.donde)}</figcaption></figure>` : ''}</div>` : ''}<p class="crontxt">${esc(textoCronica(e))}</p>${e.fuente ? `<p class="cronfuente">📚 ${esc(e.fuente)}</p>` : ''}${e.pregunta && LS.TRAMA_PREGUNTAS && LS.TRAMA_PREGUNTAS[e.pregunta] ? preguntaTramaHTML(e.pregunta) : ''}<p class="${LS.JUG && LS.JUG.id === 'tania' ? 'firma-aurelia' : 'firma-tobias'}">${LS.JUG && LS.JUG.id === 'tania' ? esc(LS.CRONISTA.corto) : '— ' + esc(LS.CRONISTA.corto)}${LS.runasHTML ? ' ' + LS.runasHTML(LS.CRONISTA.corto) : ''}</p>${e.busca ? `<button class="linkbtn" data-a="verRecetas" data-q="${esc(e.busca)}">👨‍🍳 Ver recetas con ${esc(e.busca)} ›</button>` : ''}
      ${conBoton ? `<button class="btn block" data-a="cronicaLeida" data-id="${e.id}">✔ Leída · +3 XP</button>` : ''}</div>`;
  }
  function preguntaTramaHTML(k) {
    const q = LS.TRAMA_PREGUNTAS[k], r = (S.config.tramaResp || {})[k];
    return `<div class="trama-preg"><p>${esc(q.q)}</p><div class="trama-ops">${q.op.map(([v, l]) => `<button class="chip ${r === v ? 'on' : ''}" data-a="tramaResp" data-q="${k}" data-v="${v}">${esc(l)}</button>`).join('')}</div>${r ? '<p class="small muted" style="margin:6px 0 0">Apuntado. Lo recordaré más adelante.</p>' : ''}</div>`;
  }
  function tarjetaCronica(C) {
    if (!LS.CRONICA[C.ruta.id]) return '';
    const K = calcCronica(C);
    let h = `<div class="card cronica"><h2>📜 Crónica del camino <span class="tag">${K.leidasTramo}/${K.total}</span></h2><p class="nota">✒️ ${esc(notaTobias(C))}</p>`;
    if (K.e && K.e.tipo === 'trama' && LS.tramaSobreHTML && !(ui.tramaAbierta || {})[K.e.id]) h += LS.tramaSobreHTML(K.e, ui.perfil === 'tania');
    else if (K.e) h += entradaCronicaHTML(K.e, true) + (K.pendT > 1 ? `<p class="small muted center" style="margin:6px 0 0">Tienes ${K.pendT - 1} ${K.pendT - 1 === 1 ? 'nota más' : 'notas más'} de este tramo esperando.</p>` : '');
    else if (K.ultima) h += entradaCronicaHTML(K.ultima, false) + `<p class="small muted center">Leída hoy. Mañana, otra nota${C.prog < (LS.CRONICA_HASTA[C.ruta.id] || 0) ? ', o antes si caminas hasta el siguiente lugar' : ''}.</p>${K.pendA ? '<button class="btn ghost block" data-a="alforjaExtra">🎒 ¿Te quedas con ganas? Una de la alforja</button>' : ''}`;
    else h += `<p class="small muted">${esc(LS.CRONISTA.corto)} ha vaciado la alforja. ¡Camina un poco más para que escriba!</p>`;
    h += `<button class="linkbtn" data-a="viajeVista" data-v="cronicas">📖 Todas las notas de ${esc(LS.CRONISTA.corto)} ›</button></div>`;
    return h;
  }
  const calcCronica = C => cronicaEstado(C);
  function viajeCronicas(C) {
    const leidas = S.config.cronica || {}, L = LS.CRONICA[C.ruta.id] || [];
    const lt = L.filter(e => leidas[e.id]), la = LS.ALFORJA.filter(e => leidas[e.id]);
    let h = `<div class="card"><h2>📖 El cuaderno de ${esc(LS.CRONISTA.corto)}</h2><p class="small muted" style="margin-top:-4px">${esc(LS.CRONISTA.nombre)}, ${esc(LS.CRONISTA.titulo)}. ${lt.length} de ${L.length} notas del camino y ${la.length} de la alforja.</p></div>`;
    const caps = lt.filter(e => e.tipo === 'trama').sort((a, b) => a.cap - b.cap);
    if (caps.length) h += `<div class="card pagina cron-historia"><div class="pagtit">${esc((LS.TIPOS_CRONICA.trama || {}).e || '📕')} ${esc((LS.TIPOS_CRONICA.trama || {}).n || 'Su historia')} · ${caps.length} de ${caps[0].caps} capítulos</div>${caps.map(e => `<details><summary>${e.cap}. ${esc(e.t)}</summary><p class="crontxt">${esc(textoCronica(e))}</p></details>`).join('')}</div>`;
    const grupos = []; lt.forEach(e => { const g = grupos[grupos.length - 1]; if (g && g.n === e.lugar) g.l.push(e); else grupos.push({ n: e.lugar, l: [e] }); });
    h += grupos.reverse().map(g => `<div class="card pagina"><div class="pagtit">${esc(g.n)}</div>${g.l.map(e => `<details><summary>${(LS.TIPOS_CRONICA[e.tipo] || {}).e || '📜'} ${esc(e.t)}</summary><p class="crontxt">${esc(textoCronica(e))}</p>${e.fuente ? `<p class="cronfuente">📚 ${esc(e.fuente)}</p>` : ''}${e.donde ? `<p class="cronfuente">📍 ${esc(e.donde)}</p>` : ''}</details>`).join('')}</div>`).join('');
    if (la.length) h += `<div class="card pagina"><div class="pagtit">De la alforja</div>${la.map(e => `<details><summary>${(LS.TIPOS_CRONICA[e.tipo] || {}).e || '🎒'} ${esc(e.t)}</summary><p class="crontxt">${esc(e.x)}</p></details>`).join('')}</div>`;
    if (!lt.length && !la.length) h += `<div class="card center"><p>El cuaderno está en blanco. Tu primera nota te espera en la pestaña de Viaje.</p></div>`;
    return h;
  }
  function viajePasaporte(C) {
    const r = C.ruta, ra = S.config.rutaActiva || {};
    const icoParada = i => { const P = LS.paradaInfo(r, i); return (LS.EMOJI_ICONO || {})[P.icono] || ['casa', 'hoja', 'mapa', 'bandera', 'estrella', 'escudo', 'llama', 'luna', 'brujula'][i % 9]; };
    const fmtCorta = f => { if (!f) return ''; const d = parse(f); return `${d.getDate()}·${d.getMonth() + 1}·${String(d.getFullYear()).slice(2)}`; };
    const n = r.hitos.filter(h => h.km <= C.prog + 1e-9).length;
    return `<div class="card pasaporte"><h2>🛂 Sellos del camino: ${esc(r.nombre)}</h2><p class="small muted" style="margin-top:-4px">Un sello por cada lugar al que llegas. Llevas ${n} de ${r.hitos.length}.</p>
      <div class="sellos">${r.hitos.map((h, i) => { const ok = h.km <= C.prog + 1e-9; const f = ok ? (i === 0 ? ra.desde : diaLlegada(h.km)) : null;
        return `<div class="sellocel ${ok ? '' : 'no'}">${LS.selloLugar(ok ? h.nombre : '', icoParada(i), i, fmtCorta(f), { vacio: !ok, k: r.id })}<span>${ok ? esc(h.nombre) : `km ${fmtKm(h.km)}`}</span></div>`; }).join('')}</div></div>`;
  }
  function desviosAlbumHTML(C) {
    if (!LS.desviosDe) return '';
    const r = C.ruta, dv = S.config.desvios || {}, sv = S.config.secretos || {}, DS = LS.desviosDe(r.id), SX = LS.secretosDe(r.id);
    if (!DS.length && !SX.length) return '';
    const fF = f => { const d = parse(f); return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }); };
    const cel = DS.map(d => dv[d.id] ? `<button class="cromo brilla desv" data-a="verDesvio" data-id="${d.id}"><div class="cromo-img dgrab">${LS.grabadoSVG(d.grab)}</div><div class="cromo-pie"><b>${esc(d.t)}</b><small>${fF(dv[d.id])}</small></div></button>` : `<div class="cromo no"><div class="cromo-img"><span>🧭</span></div><div class="cromo-pie"><b>${C.prog > d.hasta ? 'Desvío perdido' : '?'}</b><small>km ${fmtKm(d.desde)}–${fmtKm(d.hasta)}</small></div></div>`).join('');
    const ns = SX.filter(x => sv[x.id]).length;
    const sec = SX.filter(x => sv[x.id]).map(x => `<button class="chip" data-a="verSecreto" data-id="${x.id}">🗝️ ${esc(x.t)}</button>`).join('');
    return `<div class="card cromo-album"><h2>🧭 Desvíos</h2><p class="small muted" style="margin-top:-4px">Sitios que la ruta se salta. Cuando aparece uno, si ese día andas tu meta y unos kilómetros más, vas. Llevas ${DS.filter(d => dv[d.id]).length} de ${DS.length}.</p><div class="cromos">${cel}</div></div>
      <div class="card"><h2>🗝️ Lugares secretos · ${ns} de ${SX.length}</h2><p class="small muted" style="margin-top:-4px">No avisan: aparecen cuando pasas por ellos.</p>${ns ? `<div class="chips" style="flex-wrap:wrap">${sec}</div>` : '<p class="small">Todavía ninguno. Sigue andando y mira bien.</p>'}</div>`;
  }
  function capitulosLibro(r) {
    if (r.id === 'anillo' && LS.ATLAS && LS.ATLAS.anillo) return LS.ATLAS.anillo.map(g => ({ n: g.n, sub: g.sub, desde: g.desde, hasta: g.hasta }));
    if (r.id === 'cursos') {
      const ini = [0, 8, 15, 22, 28, 34, 40], T = ['Primer curso', 'Segundo curso', 'Tercer curso', 'Cuarto curso', 'Quinto curso', 'Sexto curso', 'Séptimo curso'], L = ['La piedra filosofal', 'La cámara secreta', 'El prisionero de Azkaban', 'El cáliz de fuego', 'La Orden del Fénix', 'El misterio del príncipe', 'Las Reliquias de la Muerte'];
      return ini.map((i, k) => ({ n: T[k], sub: L[k], desde: r.hitos[i].km, hasta: k < 6 ? r.hitos[ini[k + 1]].km : r.km }));
    }
    const o = []; for (let i = 0; i < r.hitos.length; i += 5) o.push({ n: 'Capítulo ' + (o.length + 1), sub: r.hitos[i].nombre, desde: r.hitos[i].km, hasta: i + 5 < r.hitos.length ? r.hitos[i + 5].km : r.km });
    return o;
  }
  function libroHTML(C) {
    const r = C.ruta, hp = ui.perfil === 'tania', ra = S.config.rutaActiva || {}, nombre = S.config.nombre || (hp ? 'Tania' : 'Juanjo');
    const leidas = S.config.cronica || {}, L = LS.CRONICA[r.id] || [], dv = S.config.desvios || {}, sv = S.config.secretos || {};
    const fL = f => f ? parse(f).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    const dias = Object.keys(S.dias).sort();
    const rango = (a, b) => { let n = 0, km = 0, mejor = 0, fm = null; dias.forEach(f => { if (f < a || (b && f > b)) return; const k = kmDia(S.dias[f]); if (k > 0) { n++; km += k; if (k > mejor) { mejor = k; fm = f; } } }); return { n, km, mejor, fm }; };
    const caps = capitulosLibro(r);
    let cuerpo = '';
    caps.forEach((c, i) => {
      const ultimo = i === caps.length - 1, empezado = C.prog > c.desde || (c.desde === 0 && C.prog > 0);
      if (!empezado) return;
      const hecho = C.prog >= c.hasta - 1e-9, fI = c.desde === 0 ? ra.desde : diaLlegada(c.desde), fF = hecho ? diaLlegada(c.hasta) : null;
      const R = fI ? rango(fI, fF || hoy()) : { n: 0, km: 0, mejor: 0 };
      const enCap = km => km >= c.desde && (ultimo ? km <= c.hasta : km < c.hasta);
      const paradas = r.hitos.map((h, j) => ({ h, j })).filter(z => enCap(z.h.km) && z.h.km <= C.prog + 1e-9);
      const notas = L.filter(e => enCap(e.km) && leidas[e.id]), trama = notas.filter(e => e.tipo === 'trama').sort((a, b) => a.cap - b.cap);
      const desv = (LS.desviosDe ? LS.desviosDe(r.id) : []).filter(d => dv[d.id] && d.desde < c.hasta && d.hasta >= c.desde);
      const secs = (LS.secretosDe ? LS.secretosDe(r.id) : []).filter(x => sv[x.id] && enCap(x.km));
      const kmCap = Math.min(C.prog, c.hasta) - c.desde;
      cuerpo += `<section class="libro-cap"><div class="libro-num">${hp ? 'Capítulo' : 'Capítulo'} ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][i] || i + 1}</div><h2>${esc(c.n)}</h2><div class="libro-sub">${esc(c.sub)}</div>
        <p class="libro-fechas">${fI ? `Empezado el ${fL(fI)}` : ''}${hecho && fF ? `, terminado el ${fL(fF)}.` : ` · en curso: ${(kmCap / (c.hasta - c.desde) * 100).toFixed(0)} %.`}</p>
        <div class="libro-datos"><span><b>${fmtKm(kmCap)}</b> km</span><span><b>${R.n}</b> ${R.n === 1 ? 'día' : 'días'} andando</span>${R.mejor ? `<span>mejor día: <b>${fmtKm(R.mejor)}</b> km</span>` : ''}<span><b>${notas.length}</b> notas leídas</span></div>
        ${paradas.length ? `<div class="libro-cromos">${paradas.slice(0, 8).map(z => `<figure>${LS.escenaSVG(r, z.j, { alto: 170 })}<figcaption>${esc(z.h.nombre)}</figcaption></figure>`).join('')}</div>${paradas.length > 8 ? `<p class="small muted">Y ${paradas.length - 8} paradas más.</p>` : ''}` : ''}
        ${trama.length ? `<div class="libro-trama"><h3>${esc((LS.TIPOS_CRONICA.trama || {}).n || 'La historia')}</h3>${trama.map(e => `<p><b>${e.cap}. ${esc(e.t)}.</b> ${esc(textoCronica(e))}</p>`).join('')}</div>` : ''}
        ${desv.length || secs.length ? `<p class="libro-extra">${desv.length ? `🧭 Desvíos: ${desv.map(d => esc(d.t)).join(', ')}.` : ''} ${secs.length ? `🗝️ Secretos: ${secs.map(x => esc(x.t)).join(', ')}.` : ''}</p>` : ''}
      </section>`;
    });
    const tot = rango(ra.desde || '0000', hoy()), Q = LS.TRAMA_PREGUNTAS || {}, TR = S.config.tramaResp || {};
    const resp = Object.keys(TR).filter(k => Q[k]).map(k => { const o = Q[k].op.find(z => z[0] === TR[k]); return o ? `<li>${esc(Q[k].q)} <b>${esc(o[1])}</b></li>` : ''; }).join('');
    const titulo = hp ? `Historia de Hogwarts de ${nombre}` : `El Libro Rojo de ${nombre}`;
    const autor = hp ? `según los pasos de ${nombre}, contada por ${LS.CRONISTA.nombre}` : `con los pasos de ${nombre}, escrito por ${LS.CRONISTA.nombre}`;
    return `<div class="libro ${hp ? 'libro-hp' : 'libro-tm'}"><div class="libro-portada"><div class="libro-orla"></div><small>${esc(r.nombre)}</small><h1>${esc(titulo)}</h1>${LS.runasHTML ? `<p class="libro-runas">${LS.runasHTML(titulo, hp ? 'futhark' : 'futhorc')}</p>` : ''}<p>${esc(autor)}</p><p class="libro-datos-p">${ra.desde ? `Desde el ${fL(ra.desde)}` : ''} · ${fmtKm(C.prog)} de ${fmtKm(r.km)} km · ${tot.n} días andando</p></div>
      ${cuerpo || `<p class="center">El libro está en blanco. Empieza a caminar y ${esc(LS.CRONISTA.corto)} escribirá el primer capítulo.</p>`}
      ${resp ? `<section class="libro-cap"><h2>Lo que contestaste</h2><ul class="libro-resp">${resp}</ul></section>` : ''}
      <div class="libro-pie no-print"><button class="btn block" data-a="imprimirLibro">🖨️ Imprimir o guardar en PDF</button><p class="small muted center">Cada vez que terminas una región, se cierra un capítulo. Al final del viaje tendrás el libro entero.</p></div></div>`;
  }
  function fechaCromo(C) {
    const r = C.ruta, ra = S.config.rutaActiva || {};
    return i => { const f = i === 0 ? ra.desde : diaLlegada(r.hitos[i].km); if (!f) return ''; const d = parse(f); return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }); };
  }
  function datosNoche(C) {
    const d = S.dias[hoy()] || {}, ses = d.ejercicio || [];
    const nf = Array.isArray(ses) ? ses.length : 0;
    return { r: C.ruta, prog: C.prog, idx: C.idx, kmHoy: kmDia(d), pasos: Number(d.pasos) || 0, forja: nf ? (nf === 1 ? '1 sesión de forja' : nf + ' sesiones de forja') : '', linea: notaTobias(C), cronista: LS.CRONISTA.corto, nombre: S.config.nombre || '', perfil: ui.perfil };
  }
  function papaViaje(C) {
    const r = C.ruta, G = C.G, vv = ui.viajeVista;
    let h = cabPapa(C, 'viaje');
    if (vv) {
      h += `<button class="btn ghost sm" data-a="viajeVista" data-v="" style="margin-bottom:12px">‹ Volver al viaje</button>`;
      h += vv === 'rutas' ? viajeRutas(C) : vv === 'logros' ? vistaLogros(G) : vv === 'cronicas' ? viajeCronicas(C) : vv === 'libro' ? libroHTML(C) : vv === 'pasaporte' ? (LS.cromosHTML ? `<div class="tabs2" style="margin-bottom:10px"><button class="${ui.selloTab !== 'sellos' ? 'on' : ''}" data-a="selloTab" data-v="cromos">🃏 Cromos</button><button class="${ui.selloTab === 'sellos' ? 'on' : ''}" data-a="selloTab" data-v="sellos">🛂 Sellos</button></div>` + (ui.selloTab === 'sellos' ? viajePasaporte(C) : LS.cromosHTML(r, C.prog, fechaCromo(C)) + desviosAlbumHTML(C)) : viajePasaporte(C)) : vv === 'saberes' ? archivoHTML('viaje') : viajeAvatar(C);
      return `<div class="wrap">${h}</div>`;
    }
    const okL = G.logros.filter(l => l.ok).length;
    h += `<div class="card"><div class="row cabruta"><h2 class="grow" style="margin:0">${esc(r.emoji)} ${esc(r.nombre)}</h2><button class="rutabtn" data-a="viajeVista" data-v="rutas" title="Otras aventuras · ${C.rutas.length} rutas"><span>🧭</span>Otras<br>aventuras</button></div>
      <div class="progress" style="margin-top:10px"><i style="width:${(C.prog / r.km * 100).toFixed(1)}%"></i></div>
      <div class="row small" style="justify-content:space-between;margin:6px 0 10px"><span><b>${fmtKm(C.prog)}</b> de ${fmtKm(r.km)} km · parada ${C.idx + 1} de ${r.hitos.length}</span><span class="muted">${(C.prog / r.km * 100).toFixed(1)} %</span></div>
      <div class="chips"><span class="chip">🥾 ${fmtKm(C.totalKm)} km en total</span><span class="chip">🔥 ${G.rachaKm} ${G.rachaKm === 1 ? 'día' : 'días'} de racha</span><span class="chip">📜 ${G.pergTot} pergaminos</span><span class="chip">⚔️ ${G.jefesTot} jefes</span></div>
      <div class="vbar"><button data-a="logrosSec" data-s="viaje" title="Logros del viaje"><span>🏆</span>Logros<small>${G.logros.filter(l => l.ok && LS.FAM_SEC[l.fam] === 'viaje').length}/${G.logros.filter(l => LS.FAM_SEC[l.fam] === 'viaje').length}</small></button><button data-a="viajeVista" data-v="avatar" title="Personaje, nivel ${C.nivel}"><span>${esc(S.config.avatar || '🥾')}</span>Personaje<small>nv ${C.nivel}</small></button><button data-a="viajeVista" data-v="pasaporte" title="Sellos del camino"><span>🃏</span>Álbum<small>${r.hitos.filter(x => x.km <= C.prog + 1e-9).length} sellos</small></button>${LS.CRONICA[r.id] ? `<button data-a="viajeVista" data-v="cronicas" title="Crónicas"><span>📖</span>Crónicas<small>${Object.keys(S.config.cronica || {}).length} notas</small></button>` : ''}<button data-a="viajeVista" data-v="libro" title="${ui.perfil === 'tania' ? 'Historia de Hogwarts' : 'El Libro Rojo'}"><span>📕</span>Libro<small>${capitulosLibro(r).filter(c => C.prog >= c.hasta - 1e-9).length} cap.</small></button><button data-a="viajeVista" data-v="saberes" title="El Archivo: ala del Camino"><span>🏛️</span>Archivo<small>camino</small></button></div></div>`;
    // ubicación con pestañas
    const ut = ui.ubiTab || 'historia', x = r.hitos[C.idx];
    const datos = (x.datos || []).map((t, j) => ({ t, u: desbloqueoDato(r, C.idx, j) }));
    const nOk = datos.filter(z => z.u <= C.prog + 1e-9).length;
    const feV = LS.fechaEspecial ? LS.fechaEspecial(ui.perfil) : null;
    if (feV) h += `<div class="card fecha-esp"><span class="crontipo">📅 Tal día como hoy</span><h3>${esc(feV.t)}</h3><p style="margin:4px 0 0">${esc(feV.x)}</p></div>`;
    const compa = LS.companiaActual ? LS.companiaActual(r.id, C.prog) : [], idos = LS.encuentrosDe ? LS.encuentrosDe(r.id).filter(e => e.hasta != null && C.prog >= e.hasta) : [];
    const compaHTML = compa.length || idos.length ? `<div class="compania"><span class="compania-tit">${ui.perfil === 'tania' ? 'Con Harry y contigo' : 'Tu compañía'}</span><div class="compania-lista">${compa.map(e => `<button class="compa" data-a="verEncuentro" data-id="${e.id}" title="${esc(e.n)}">${LS.emblemaSVG(e.emb, 'compa-emb')}<small>${esc(e.n)}</small></button>`).join('')}</div>${idos.length ? `<p class="small muted" style="margin:4px 0 0">Se despidieron: ${idos.map(e => `<button class="linkbtn" data-a="verEncuentro" data-id="${e.id}" data-t="desp">${esc(e.n)}</button>`).join(', ')}.</p>` : ''}</div>` : '';
    h += `<div class="card ubic">${escenaParada(r, C.idx, C.prog)}${LS.tiraTramo(r, C.prog, C.idx, { compania: true, emblemas: compa.slice(-4).map(e => e.emb) })}${compaHTML}
      <div class="tabs2 t3"><button class="${ut === 'historia' ? 'on' : ''}" data-a="ubiTab" data-v="historia">📖 Historia</button><button class="${ut === 'perg' ? 'on' : ''}" data-a="ubiTab" data-v="perg">📜 Pergaminos ${datos.length ? `<small>${nOk}/${datos.length}</small>` : ''}</button><button class="${ut === 'prox' ? 'on' : ''}" data-a="ubiTab" data-v="prox">🔭 Lo que viene</button></div>
      <div class="ubibody">${ut === 'historia' ? `<p style="margin:0">${esc(x.texto)}</p>${C.idx === 0 && r.intro ? `<p class="small muted">${esc(r.intro)}</p>` : ''}`
        : ut === 'perg' ? (datos.length ? datos.map(z => z.u <= C.prog + 1e-9 ? `<div class="perg">📜 ${esc(z.t)}</div>` : `<div class="perg lock">🔒 Se desbloquea en el km ${fmtKm(z.u)} <span class="muted">(te faltan ${fmtKm(z.u - C.prog)} km)</span></div>`).join('') : '<p class="small muted">Esta parada no tiene pergaminos. ¡Sigue caminando!</p>')
          : r.hitos.slice(C.idx + 1, C.idx + 6).map((y, k) => { const P = LS.paradaInfo(r, C.idx + 1 + k); return `<div class="prox"><span class="pi" style="background:linear-gradient(${P.B.cielo[0]},${(P.B.suelo || P.B.cielo)[1]})">${P.icono}</span><div class="grow"><b>${k ? '???' : esc(y.nombre)}</b><div class="small muted">${esc(P.B.n)} · km ${fmtKm(y.km)}</div></div><span class="tag">${fmtKm(y.km - C.prog)} km</span></div>`; }).join('') || '<p class="small">🏁 ¡Has llegado al final de la ruta!</p>'}</div></div>`;
    if (LS.resumenNocheHTML) { const hn = new Date().getHours(); h += `<button class="nochebtn${hn >= 19 || hn < 5 ? ' es' : ''}" data-a="verNoche"><span>🌙</span><b>${hn >= 19 || hn < 5 ? 'El resumen de la noche está listo' : 'Resumen del día'}</b><small>${esc(C.ruta.hitos[C.idx].nombre)} · ${fmtKm(kmDia(S.dias[hoy()]))} km hoy</small></button>`; }
    if (LS.desvioDisponible) {
      const dsp = LS.desvioDisponible(r.id, C.prog, S.config.desvios || {});
      if (dsp) { const meta = Number(S.config.metaDia) || 4, kh = kmDia(S.dias[hoy()]), obj = meta + dsp.extra, pc = Math.min(100, kh / obj * 100);
        h += `<div class="card desvio"><div class="desvio-cab">${LS.grabadoSVG ? LS.grabadoSVG(dsp.grab) : ''}<div class="grow"><span class="crontipo">🧭 Desvío posible · hasta el km ${fmtKm(dsp.hasta)}</span><h3>${esc(dsp.t)}</h3><p class="small" style="margin:4px 0 0">${esc(dsp.teaser)}</p></div></div><div class="progress" style="margin-top:10px"><i style="width:${pc.toFixed(0)}%"></i></div><p class="small muted" style="margin:6px 0 0">Para ir hoy: anda <b>${fmtKm(obj)} km</b> (tu meta y ${fmtKm(dsp.extra)} más). Llevas ${fmtKm(kh)}.</p></div>`; }
    }
    h += tarjetaCronica(C);
    // retos de la semana del viaje
    h += tarjetaJefe(C);
    // mapa | diario
    const mt = ui.mapaTab || 'mapa';
    h += `<div class="card"><div class="tabs2"><button class="${mt === 'mapa' ? 'on' : ''}" data-a="mapaTab" data-v="mapa">🗺️ Mapa</button><button class="${mt === 'diario' ? 'on' : ''}" data-a="mapaTab" data-v="diario">📜 Diario de viaje</button></div>
      ${mt === 'mapa' ? (LS.tieneAtlas && LS.tieneAtlas(r) ? LS.atlasHTML(r, C.prog, { sel: (ui.atlasSel || {})[r.id], nombre: S.config.nombre || (ui.perfil === 'tania' ? 'Tania' : 'Juanjo'), perfil: ui.perfil, kmHoy: kmDia(S.dias[hoy()]), paseo: ui.atlasPaseo }) : r.id === 'anillo' && C.prog <= LS.MAPA_TM.hasta ? LS.mapaTierraMedia(r, C.prog) + '<p class="small muted" style="margin:6px 0 0">Desliza el mapa con el dedo. Lo que aún no has recorrido está por descubrir.</p>' : mapaSVG(r, C.prog, false, { rivales: G.rivales })) : diarioCompacto(r, C)}</div>`;
    return `<div class="wrap">${h}</div>`;
  }
  function diarioCompacto(r, C) {
    const maxI = Math.min(r.hitos.length - 1, C.idx + 1);
    const sel = Math.min(maxI, ui.diarioSel == null || ui.diarioRuta !== r.id ? C.idx : ui.diarioSel);
    const x = r.hitos[sel], ok = x.km <= C.prog + 1e-9, P = LS.paradaInfo(r, sel);
    const tot = r.hitos.reduce((a, y) => a + (y.datos || []).length, 0), des = pergaminosRuta(r, C.prog).filter(z => z.ok).length;
    let h = `<p class="small muted" style="margin:0 0 6px">${C.idx + 1} de ${r.hitos.length} paradas · 📜 ${des}/${tot} pergaminos de esta ruta</p>
      <div class="dchips">${r.hitos.map((y, i) => { const P2 = LS.paradaInfo(r, i), vis = i <= maxI; return `<button class="dchip ${i === sel ? 'on' : ''} ${vis ? '' : 'lock'}" ${vis ? `data-a="diarioSel" data-i="${i}"` : 'disabled'} title="${vis ? esc(y.nombre) : '???'}" style="${vis ? `background:linear-gradient(${P2.B.cielo[0]},${(P2.B.suelo || P2.B.cielo)[1]})` : ''}">${vis ? P2.icono : '·'}</button>`; }).join('')}</div>`;
    h += `<div class="dent"><div class="escenawrap" style="margin:8px 0">${LS.escenaSVG(r, sel, { alto: 110, avatar: sel === C.idx ? (S.config.avatar || '🥾') : null })}</div>
      <div class="row"><b class="grow">${sel + 1}. ${esc(x.nombre)}</b><span class="small muted">km ${fmtKm(x.km)} · ${esc(P.B.n)}</span></div>
      ${ok ? `<p class="small">${esc(x.texto)}</p>${(x.datos || []).map((t, j) => { const u = desbloqueoDato(r, sel, j); return u <= C.prog + 1e-9 ? `<div class="perg">📜 ${esc(t)}</div>` : `<div class="perg lock">🔒 Pergamino en el km ${fmtKm(u)}</div>`; }).join('')}` : `<p class="small muted">Te faltan ${fmtKm(x.km - C.prog)} km para llegar y leer su historia.</p>`}</div>`;
    return h;
  }
  function viajeAvatar(C) {
    return `<div class="card"><h2>🧍 Tu personaje en el mapa</h2><div class="emojis">${LS.AVATARES.map(([e, n]) => { const ok = C.nivel >= n, on = (S.config.avatar || '🥾') === e; return `<button class="${on ? 'on' : ''}" ${ok ? `data-a="avatar" data-v="${e}"` : 'disabled'} title="${ok ? '' : 'Nivel ' + n}" style="${ok ? '' : 'opacity:.35'}">${ok ? e : '🔒'}</button>`; }).join('')}</div>
      <p class="small muted">Se desbloquean al subir de nivel (siguiente: ${(LS.AVATARES.find(([, n]) => n > C.nivel) || ['—', '—'])[0]} en el nivel ${(LS.AVATARES.find(([, n]) => n > C.nivel) || ['', '—'])[1]}).</p></div>`;
  }
  function viajeRutas(C) {
    const r = C.ruta;
    let k14 = 0; for (let i = 0; i < 14; i++) k14 += kmDia(S.dias[addDias(hoy(), -i)]);
    const ritmo = Math.max(1, k14 / 14 || Number(S.config.metaDia) || 4);
    const porCat = {};
    C.rutas.forEach(x => { const k = x.tipo === 'familia' ? 'familia' : (x.cat || 'fantasia'); (porCat[k] = porCat[k] || []).push(x); });
    return `<div class="card"><h2>🧭 Elige tu próxima aventura</h2><p class="small muted">Tus km totales nunca se pierden. A tu ritmo actual (${fmtKm(ritmo)} km/día) se indica cuánto tardarías.</p>
      ${Object.entries(LS.CAT_RUTAS).filter(([k]) => porCat[k]).map(([k, nom]) => `<div class="pasillo">${nom}</div>${porCat[k].map(x => {
        const act = x.id === r.id, hist = (S.config.historialRutas || []).find(y => y.id === x.id);
        const nPerg = x.hitos.reduce((a, hh) => a + (hh.datos || []).length, 0);
        const mid = Math.floor(x.hitos.length * .55), iconos = x.hitos.map((_, j) => LS.paradaInfo(x, j).icono);
        return `<div class="rutac"><div class="rbanner">${LS.escenaSVG(x, mid, { alto: 92, icono: false })}<div class="ricos">${iconos.slice(0, 9).join('')}${iconos.length > 9 ? '…' : ''}</div></div><div class="row"><span style="font-size:30px">${esc(x.emoji)}</span><div class="grow"><b>${esc(x.nombre)}</b><div class="small muted">${fmtKm(x.km)} km · ${x.hitos.length} paradas · ${nPerg} pergaminos · ≈ ${Math.ceil(x.km / ritmo)} días${x.autor ? ' · de ' + esc((LS.FAMILIA[x.autor] || {}).nombre || '') : ''}${hist ? ` · ${hist.completada ? 'completada ✅' : 'en pausa en km ' + fmtKm(hist.prog)}` : ''}</div></div>
          ${act ? '<span class="tag green">actual</span>' : `<button class="btn soft sm" data-a="empezarRuta" data-id="${esc(x.id)}">${hist && !hist.completada ? 'Seguir' : 'Empezar'}</button>`}</div>
          ${x.intro ? `<p class="small" style="margin:6px 0 0">${esc(x.intro)}</p>` : ''}</div>`;
      }).join('')}`).join('')}</div>`;
  }
  function vistaLogros(G, sec) {
    const enSec = id => !sec || sec === 'todas' || (LS.FAM_SEC[id] || 'global') === sec;
    const L = G.logros.filter(l => enSec(l.fam)), ok = L.filter(l => l.ok);
    const fams = LS.LOGRO_FAMILIAS.filter(f => enSec(f.id)).map(f => ({ f, l: L.filter(x => x.fam === f.id) })).concat(enSec('fechas') ? [{ f: { id: 'fechas', e: '🎖️', nombre: 'Días especiales' }, l: L.filter(x => x.fam === 'fechas') }] : []);
    const cerca = logrosCercanos(G, 30).filter(l => enSec(l.fam)).slice(0, 4);
    const D = LS.SECCIONES[sec];
    let h = `<div class="card"><h2>🏆 ${D ? 'Logros de ' + D.n : sec === 'global' ? 'Logros generales' : 'Todos los logros'} <span class="tag gold">${ok.length} / ${L.length}</span></h2>
      ${sec === 'todas' ? `<div class="chips" style="margin-bottom:8px">${['viaje', 'forja', 'cocina', 'global'].map(k => `<button class="chip" data-a="logrosSec" data-s="${k}">${k === 'global' ? '⭐ Generales' : LS.SECCIONES[k].e + ' ' + LS.SECCIONES[k].n} · ${G.logros.filter(l => l.ok && (LS.FAM_SEC[l.fam] || 'global') === k).length}/${G.logros.filter(l => (LS.FAM_SEC[l.fam] || 'global') === k).length}</button>`).join('')}</div>` : ''}
      <div class="medrow">${['🥉', '🥈', '🥇', '💎', '🎖️'].map(m => `<div>${medallaSVG(m, m === '🎖️' ? '⭐' : '★', 40, true)}<b>${ok.filter(l => l.medalla === m).length}</b></div>`).join('')}</div>
      <div class="pasillo">A tu alcance</div>${cerca.map(l => `<div class="cerca">${medallaSVG(l.medalla, l.e, 34, false)}<div class="grow"><b>${esc(l.n)}</b> <span class="small muted">· te faltan ${falta(l)}${l.periodo || ''}</span><div class="progress" style="height:7px;margin-top:4px"><i style="width:${(l.ratio * 100).toFixed(0)}%"></i></div></div></div>`).join('')}</div>`;
    const ab = ui.famAbierta;
    h += `<div class="card"><h2>📚 Colecciones</h2><p class="small muted" style="margin-top:-4px">Cada colección sube de bronce a diamante. Aquí ves solo la siguiente de cada una; toca para ver todas.</p><div class="famgrid">${fams.map(({ f, l }) => {
      const n = l.filter(x => x.ok).length, best = l.filter(x => x.ok).slice(-1)[0], sig = l.find(x => !x.ok);
      return `<button class="famtile ${ab === f.id ? 'on' : ''}" data-a="famLogro" data-f="${f.id}">${medallaSVG(best ? best.medalla : '🥉', f.e, 46, !!best)}<b>${esc(f.nombre)}</b><span class="fsig">${sig ? `Siguiente: ${esc(sig.n)}${sig.ratio != null && sig.ratio > 0 ? ` · ${Math.round(sig.ratio * 100)} %` : ''}` : '¡Completa!'}</span><span class="minibar"><i style="width:${(n / Math.max(1, l.length) * 100).toFixed(0)}%"></i></span><span class="small muted">${n} de ${l.length}</span></button>`;
    }).join('')}</div>`;
    if (ab) { const F = fams.find(z => z.f.id === ab); if (F) h += `<div class="famdet"><b>${F.f.e} ${esc(F.f.nombre)}</b><div class="lgrid">${F.l.map(x => `<div class="lbadge ${x.ok ? 'ok' : ''}" title="${esc(x.d)}">${medallaSVG(x.medalla, F.f.e, 38, x.ok)}<span>${esc(x.n)}</span></div>`).join('')}</div></div>`; }
    return h + '</div>';
  }

  /* ---------- Forja 2: armadura, campaña, talentos, sesión adaptada ---------- */
  const semaforo = v => v == null || v === '' ? null : v <= 2 ? 'verde' : v <= 5 ? 'ambar' : 'rojo';
  const SEMA = { verde: ['#3e6b3a', 'Verde', 'Adelante con la sesión normal.'], ambar: ['#b8862b', 'Ámbar', 'Versión suave: cambio lo que más carga esa zona y bajamos un poco.'], rojo: ['#8b2e1f', 'Rojo', 'Hoy, sesión de rescate. Mañana se vuelve a mirar.'] };
  /* ---------- Forja 3: sesiones propias, estrellas, versiones, duración, misiones ---------- */
  function sesPor(id) {
    const s = LS.SESIONES.find(x => x.id === id); if (s) return s;
    if (id === 'estrellas') {
      const st = Object.keys(estrellas()).filter(k => LS.EJERCICIOS[k]).slice(0, 9);
      return { id, nombre: 'Sesión de mis estrellas', xp: 45, minutos: Math.max(5, st.length + 3), tipo: 'Fuerza', para: 'Hecha con tus actividades estrella. Cambia según las vayas marcando.', estrellas: 1,
        ej: [{ id: 'marcha', seg: 90, rep: '1 min 30 s' }].concat(st.map(k => ({ id: k, seg: 60, rep: 'a tu ritmo' })), [{ id: 'relajacion9090', seg: 45, rep: 'respira' }]) };
    }
    const m = (S.config.misSesiones || {})[id]; if (!m) return null;
    const ej = (m.ej || []).filter(x => LS.EJERCICIOS[x.id]).map(x => ({ id: x.id, seg: Number(x.seg) || 60, rep: x.rep || '', series: 1 }));
    return { id, nombre: m.nombre || 'Mi sesión', ej, minutos: Math.max(1, Math.round(ej.reduce((a, x) => a + x.seg, 0) / 60)), xp: Math.min(60, 20 + ej.length * 3), tipo: m.tipo || 'Fuerza', para: 'Tu sesión propia.', propia: 1 };
  }
  const misSes = () => Object.keys(S.config.misSesiones || {}).filter(k => (S.config.misSesiones || {})[k]).map(sesPor).filter(Boolean);
  const todasSesiones = () => LS.SESIONES.concat(misSes(), Object.keys(estrellas()).length >= 3 ? [sesPor('estrellas')] : []);
  function estrellas() { const o = {}; Object.entries(S.config.estrellas || {}).forEach(([k, v]) => { if (v && LS.EJERCICIOS[k]) o[k] = v; }); return o; }
  const versionDe = sem => 'ABC'[((sem || 1) - 1) % 3];
  const DUR = { corta: 'Corta', normal: 'Normal', larga: 'Larga' };
  // alternativas para cambiar un ejercicio: misma familia o rama, estrellas y seguros primero
  function alternativas(id, arm) {
    arm = arm || armaduraHoy(); const ej = LS.EJERCICIOS[id] || {}, st = estrellas();
    const rama = Object.values(LS.TALENTOS).find(T => T.l.includes(id));
    const peso = e => (st[e.id] ? 0 : 10) + ({ ok: 0, cuidado: 3, evitar: 8 }[e.rodilla] || 0) * (arm.rodilla && arm.rodilla !== 'verde' ? 2 : 1) + ({ ok: 0, cuidado: 3, evitar: 8 }[e.espalda] || 0) * (arm.espalda && arm.espalda !== 'verde' ? 2 : 1) + (e.cat === ej.cat || (rama && rama.l.includes(e.id)) ? 0 : 20) + (e.cat === 'peso' && !S.config.mancuernas ? 30 : 0);
    return Object.values(LS.EJERCICIOS).filter(e => e.id !== id).sort((a, b) => peso(a) - peso(b)).slice(0, 14);
  }
  function quedanSemana(f) {
    const lunes = lunesDe(f), plan7 = [], hechas = [];
    for (let i = 0; i < 7; i++) { const g = addDias(lunes, i), p = LS.planDia(g, S.config, parse); if (p.ses !== 'descanso' && p.ses !== 'movilidad') plan7.push(p.ses); if (g <= f) ((S.dias[g] || {}).ejercicio || []).forEach(e => hechas.push(e.id)); }
    const q = plan7.slice(); hechas.forEach(h => { const i = q.indexOf(h); if (i >= 0) q.splice(i, 1); });
    return q;
  }
  function misionesForja(lunes) {
    const mk = 'mf' + lunes; if (memoMed.has(mk)) return memoMed.get(mk);
    const r = misionesForja0(lunes); memoMed.set(mk, r); return r;
  }
  function misionesForja0(lunes) {
    const pool = LS.MISIONES_FORJA.filter(m => (m.id !== 'propia' || misSes().length) && (m.id !== 'estrellas3' || Object.keys(estrellas()).length));
    let h = 0; for (const ch of lunes) h = (h * 31 + ch.charCodeAt(0)) % 9973;
    const el = []; for (let k = 0; el.length < 3 && k < 40; k++) { const m = pool[(h + k * 7) % pool.length]; if (!el.includes(m)) el.push(m); }
    const st = estrellas(), antes = new Set();
    Object.entries(S.dias).forEach(([f, d]) => { if (f < lunes) (d.ejercicio || []).forEach(e => (e.ej || []).forEach(x => antes.add(x))); });
    let fz = 0, rod = 0, hz = 0, arm = 0, nuevo = 0, prop = 0, jefe = 0, est = 0, gom = 0, diez = 0;
    for (let i = 0; i < 7; i++) {
      const d = S.dias[addDias(lunes, i)]; if (!d) continue;
      hz += (d.hechizos || []).length; if (d.rodilla != null || d.espalda != null) arm++;
      (d.ejercicio || []).forEach(e => { const s = sesPor(e.id); if (s && (s.tipo === 'Fuerza' || s.tipo === 'Rodilla')) fz++; if (e.id === 'rodilla') rod++; if (String(e.id).startsWith('mi_')) prop++; if (e.id === 'jefe') jefe++; if (e.id === 'gomas' || e.id === 'cintaFuerza') gom++; if (e.id === 'diez') diez++;
        if ((e.ej || []).some(x => !antes.has(x))) nuevo = 1; if ((e.ej || []).some(x => st[x])) est++; });
    }
    const v = { fuerza3: fz, rodilla2: rod, hechizos10: hz, armadura5: arm, nuevo, propia: prop, jefe, estrellas3: est, gomas2: gom, diez5: diez };
    return el.map(m => ({ m, v: Math.min(m.meta, v[m.id] || 0), ok: (v[m.id] || 0) >= m.meta }));
  }
  const R0lbl = v => v ? SEMA[v][1] : 'sin anotar';
  function armaduraHoy(f) { const d = S.dias[f || hoy()] || {}; return { rodilla: semaforo(d.rodilla), espalda: semaforo(d.espalda), vr: d.rodilla, ve: d.espalda }; }
  const nivelTal = fam => Math.min(LS.TALENTOS[fam].l.length - 1, Number((S.config.talentos || {})[fam]) || 0);
  // la lista real de ejercicios de una sesión: huecos del árbol resueltos y cambios por la armadura
  function sesionEj(s, arm, op) {
    arm = arm || armaduraHoy(); op = op || {};
    const sem = op.semana != null ? op.semana : LS.planDia(hoy(), S.config, parse).semana, st = estrellas();
    const pick = (pool, k) => { const c = pool.slice(); pool.forEach(id => { if (st[id]) c.push(id, id); }); return c[(sem + k) % c.length]; };
    // nunca el mismo ejercicio dos veces en una sesión (salvo calentar, recuperar o la cinta)
    // (el gato sentado y el gato a cuatro patas cuentan como el mismo; tampoco se repite nada dos pasos seguidos)
    const usados = new Set(), libre = id => (LS.EJ_LIBRES || []).includes(id) || id === 'cinta';
    const can = id => (LS.MISMO_EJ || {})[id] || id;
    let prev = null;
    const vale = id => id !== prev && (libre(id) || !usados.has(can(id)));
    const pickLibre = (pool, k) => {
      const c = pool.slice(); pool.forEach(id => { if (st[id]) c.push(id, id); });
      for (let j = 0; j < c.length; j++) { const id = c[(sem + k + j) % c.length]; if (vale(id)) return id; }
      return null;
    };
    const sustituto = id => {
      const g = LS.grupoDe ? LS.grupoDe(id) : null;
      const L2 = g ? LS.GRUPOS_EJ[g] : [];
      return L2.find(n => vale(n) && LS.EJERCICIOS[n] && LS.EJERCICIOS[n].rodilla !== 'evitar') || id;
    };
    let L = s.ej.map((x, k) => {
      let id = x.id, cambio = null;
      if (x.slot) { const T = LS.TALENTOS[x.slot], lv = nivelTal(x.slot); id = pickLibre([T.l[lv], T.l[lv]].concat(lv > 0 ? [T.l[lv - 1]] : []), k) || T.l.slice(0, lv + 1).reverse().find(n => !usados.has(n)) || T.l[lv]; }
      else if (x.opts && x.opts.length) id = pickLibre([x.id].concat(x.opts), k) || x.id;
      const ej = LS.EJERCICIOS[id] || {};
      if (arm.rodilla && arm.rodilla !== 'verde' && ej.rodilla !== 'ok' && LS.ALT_RODILLA[id]) { cambio = 'rodilla'; id = LS.ALT_RODILLA[id]; }
      const ej2 = LS.EJERCICIOS[id] || {};
      if (arm.espalda && arm.espalda !== 'verde' && ej2.espalda !== 'ok' && LS.ALT_ESPALDA[id]) { cambio = 'espalda'; id = LS.ALT_ESPALDA[id]; }
      if (!vale(id) && !(libre(id) && id !== prev)) id = sustituto(id);
      usados.add(can(id)); prev = id;
      return { id, seg: x.seg, rep: x.rep, series: x.series || 1, cambio };
    });
    const dur = op.dur || 'normal';
    if (dur === 'corta' && L.length > 4) L = L.filter((x, i) => i === 0 || i === L.length - 1 || i % 2 === 1);
    if (dur === 'larga' && L.length > 3) L = L.slice(0, -1).concat(L.slice(1, -1).map(x => Object.assign({}, x, { rep: (x.rep ? x.rep + ' · ' : '') + '2.ª vuelta' })), L.slice(-1));
    return L;
  }
  LS._taiHechas = () => Object.values(S.dias || {}).reduce((a, d) => a + (d.ejercicio || []).filter(e => e.id === 'taichi').length, 0);
  LS._sesionEj = (s, op) => sesionEj(s, { rodilla: null, espalda: null }, op); // para las pruebas
  function recomendacion(f) {
    f = f || hoy();
    const plan = LS.planDia(f, S.config, parse), arm = armaduraHoy(f), d = S.dias[f] || {}, quedan = quedanSemana(f);
    const hoyHechas = (d.ejercicio || []).map(e => e.id);
    let id = plan.ses === 'descanso' ? 'movilidad' : plan.ses, motivo = '', recolocada = false;
    if (plan.ses !== 'descanso' && !hoyHechas.includes(plan.ses) && !quedan.includes(plan.ses) && quedan.length) { id = quedan[0]; recolocada = true; }
    const elegida = d.sesionHoy && sesPor(d.sesionHoy) ? d.sesionHoy : null;
    if (elegida) id = elegida;
    if (arm.rodilla === 'rojo' && !(elegida && sesPor(elegida).rescate)) { id = 'rescateRodilla'; motivo = 'Rodilla en rojo: hoy, rescate.'; }
    else if (arm.espalda === 'rojo' && !(elegida && sesPor(elegida).rescate)) { id = 'rescateEspalda'; motivo = 'Espalda en rojo: hoy, rescate.'; }
    const ses = sesPor(id) || sesPor('movilidad');
    const suave = !motivo && (arm.rodilla === 'ambar' || arm.espalda === 'ambar' || plan.descarga);
    return { plan, ses, motivo, suave, descanso: plan.ses === 'descanso' && !elegida, arm, quedan, recolocada, elegida };
  }
  function sesionesConSlot(fam, desde) {
    let n = 0;
    Object.entries(S.dias).forEach(([f, d]) => { if (f < desde) return; (d.ejercicio || []).forEach(e => { const s = sesPor(e.id); if (s && s.ej.some(x => x.slot === fam || (LS.TALENTOS[fam].l[nivelTal(fam)] === x.id))) n++; }); });
    return n;
  }
  function puedeSubir(fam) {
    const T = LS.TALENTOS[fam], lv = nivelTal(fam); if (lv >= T.l.length - 1) return false;
    const desde = (S.config.talentosDesde || {})[fam] || S.config.inicio || '2000-01-01';
    return sesionesConSlot(fam, desde) >= 3 && armaduraHoy().rodilla !== 'rojo' && armaduraHoy().espalda !== 'rojo';
  }
  let vozOk = null;
  function hablar(t) {
    if (S.config.voz === false || !('speechSynthesis' in window)) return;
    try { const u = new SpeechSynthesisUtterance(t); u.lang = 'es-ES'; u.rate = 1; speechSynthesis.cancel(); speechSynthesis.speak(u); vozOk = true; } catch (e) { vozOk = false; }
  }
  /* silueta delante/detrás con las zonas que trabaja un ejercicio (sale del texto de ej.musc) */
  function zonasMusc(t) {
    t = t.toLowerCase(); const z = new Set();
    const si = (re, ...k) => { if (re.test(t)) k.forEach(x => z.add(x)); };
    si(/columna|estabilizadores/, 'columna', 'lumbar');
    si(/lumbar|espalda baja/, 'lumbar');
    si(/dorsal|espalda alta|espalda y hombros/, 'dorsal'); si(/, espalda \(/, 'lumbar'); si(/tobillo/, 'gemelo', 'cuad');
    si(/glúte/, 'gluteo'); si(/isquio|trasera del muslo/, 'isquio');
    si(/cuádriceps/, 'cuad'); si(/piernas/, 'cuad', 'isquio', 'gemelo', 'gluteo'); si(/gemelo/, 'gemelo');
    si(/abdomen/, 'abs'); si(/oblicuo/, 'oblic'); si(/hombro/, 'hombro'); si(/pecho/, 'pecho');
    si(/tríceps/, 'triceps'); si(/bíceps/, 'biceps'); si(/agarre/, 'antebrazo'); si(/cadera/, 'cadera');
    si(/cardio/, 'corazon');
    si(/aductor/, 'cuad'); si(/parte alta de la espalda|postura/, 'dorsal'); si(/^espalda,/, 'dorsal', 'lumbar'); si(/movilidad de rodilla/, 'cuad', 'isquio');
    return z;
  }
  function siluetaSVG(musc) {
    const z = zonasMusc(musc || ''); if (!z.size) return '';
    const on = k => z.has(k) ? 'class="zon"' : '';
    const fig = (dx, delante) => {
      const R = (k, x, y, w, h, r) => `<rect ${on(k)} x="${x + dx}" y="${y}" width="${w}" height="${h}" rx="${r == null ? 3 : r}"/>`;
      const par = (k, x, y, w, h, r) => R(k, x, y, w, h, r) + R(k, 200 - x - w, y, w, h, r);
      let g = `<circle cx="${100 + dx}" cy="13" r="9"/><rect x="${96 + dx}" y="21" width="8" height="6" rx="2"/>`;
      g += par('hombro', 79, 27, 13, 10, 5);
      g += par(delante ? 'biceps' : 'triceps', 77, 38, 8, 22) + par('antebrazo', 76, 62, 7, 22);
      if (delante) {
        g += R('pecho', 88, 28, 24, 17) + R('abs', 92, 47, 16, 25) + par('oblic', 87, 48, 5, 22, 2) + par('cadera', 89, 74, 9, 7, 2);
        g += par('cuad', 88, 83, 11, 32) + par('gemelo', 89, 119, 9, 26);
        if (z.has('corazon')) g += `<path class="cor" d="M${104 + dx} 33c2-4 8-3 8 1 0 4-8 9-8 9s-8-5-8-9c0-4 6-5 8-1z"/>`;
      } else {
        g += R('dorsal', 88, 28, 24, 24) + R('lumbar', 91, 53, 18, 19) + par('oblic', 87, 53, 4, 18, 2) + R('gluteo', 88, 73, 24, 12, 5);
        g += par('isquio', 88, 87, 11, 28) + par('gemelo', 89, 119, 9, 26);
        if (z.has('columna')) g += `<line class="col" x1="${100 + dx}" y1="24" x2="${100 + dx}" y2="72"/>`;
      }
      return `<g>${g}</g><text x="${100 + dx}" y="160" text-anchor="middle">${delante ? 'delante' : 'detrás'}</text>`;
    };
    return `<figure class="silueta"><svg viewBox="24 0 172 166" role="img" aria-label="Zonas que trabaja: ${esc(musc)}">${fig(-40, true)}${fig(60, false)}</svg></figure>`;
  }

  function badgesEj(ej) {
    const b = [];
    if (ej.rodilla === 'evitar') b.push('<span class="tag red">🦵 evitar por la rodilla</span>'); else if (ej.rodilla === 'cuidado') b.push('<span class="tag gold">🦵 con cuidado</span>');
    if (ej.espalda === 'evitar') b.push('<span class="tag red">🧍 evitar por la espalda</span>'); else if (ej.espalda === 'cuidado') b.push('<span class="tag gold">🧍 con cuidado</span>');
    if (ej.rodilla === 'ok' && ej.espalda === 'ok') b.push('<span class="tag green">✓ amable con rodilla y espalda</span>');
    return b.join('');
  }
  function sesionDeHoy() {
    const dow = new Date().getDay();
    const p = LS.PLAN_SEMANA.find(x => x.d === dow);
    const semana = diffDias(S.config.inicio, hoy());
    const id = p.ses === 'pesas' && semana < 14 ? p.alt : p.ses;
    return { plan: p, ses: sesPor(id) };
  }
  function tarjetaEj(id, extra) {
    const ej = LS.EJERCICIOS[id];
    return `<button class="ejcard" data-a="verEj" data-e="${id}">${LS.figuraSVG(id)}<b>${esc(ej.nombre)}</b>${extra ? `<span class="small muted">${esc(extra)}</span>` : `<span class="small muted">${esc(ej.musc)}</span>`}${ej.nivel === 2 ? '<span class="tag gold">nivel 2</span>' : ''}</button>`;
  }
  /* ================= FORJA ================= */
  const NIV_EJ = [[0, 'Novato'], [10, 'Aprendiz'], [30, 'Constante'], [60, 'Fuerte'], [100, 'Veterano'], [160, 'Maestro'], [250, 'Leyenda']];
  function conteoEjercicios() {
    const cat = {}; Object.keys(LS.CATEGORIAS).forEach(k => cat[k] = 0);
    let total = 0;
    Object.values(S.dias).forEach(d => (d.ejercicio || []).forEach(e => {
      const s = sesPor(e.id); if (!s) return;
      s.ej.forEach(x => { const ej = LS.EJERCICIOS[x.slot ? LS.TALENTOS[x.slot].l[0] : x.id]; if (ej) { cat[ej.cat] = (cat[ej.cat] || 0) + (x.series || 1); total += x.series || 1; } });
    }));
    return { cat, total };
  }
  function nivelEj(n) { let i = 0; NIV_EJ.forEach(([m], k) => { if (n >= m) i = k; }); return { i, n: NIV_EJ[i][1], desde: NIV_EJ[i][0], hasta: (NIV_EJ[i + 1] || [null])[0] }; }
  function papaForja(C) {
    if (ui.forja) return vistaSesion();
    const fv = ui.forjaVista, H = hoy();
    let h = cabPapa(C, 'forja');
    if (fv) {
      h += `<button class="btn ghost sm" data-a="forjaVista" data-v="" style="margin-bottom:12px">‹ Volver a la Forja</button>`;
      if (fv === 'sesiones') {
        const semana = diffDias(S.config.inicio, H), hechas = (S.dias[H] || {}).ejercicio || [];
        h += `<h2 style="margin:0 4px 10px;font-size:18px">📋 Sesiones</h2><button class="btn block" style="margin-bottom:10px" data-a="nuevaSes">➕ Crear mi propia sesión</button><div class="stack">${todasSesiones().map(s => {
          const aviso = s.mancuernas ? `<div class="small" style="color:#8a6410">Opcional, si tienes mancuernas</div>` : s.rescate ? `<div class="small" style="color:#8b2e1f">Para los días en rojo</div>` : '';
          const n = hechas.filter(x => x.id === s.id).length;
          const L0 = sesionEj(s, {}); if (!L0.length) return '';
          const pie = s.propia ? `<div class="row" style="gap:6px;margin:-4px 0 4px 8px"><button class="btn ghost sm" data-a="nuevaSes" data-id="${s.id}">✏️ Editar</button><button class="btn ghost sm" data-a="borrarSes" data-id="${s.id}">🗑️ Borrar</button></div>` : '';
          return `<button class="ses" data-a="verSesion" data-s="${s.id}">${LS.figuraSVG(L0[Math.min(2, L0.length - 1)].id, { frame: 'B', cls: 'mini' })}<span class="grow"><b>${s.propia ? '📝 ' : s.estrellas ? '⭐ ' : s.rescate ? '🩹 ' : ''}${esc(s.nombre)}</b> <span class="tag">${s.minutos} min</span>${n ? ' <span class="tag green">✓ hoy</span>' : ''}<div class="small muted">${esc(s.para)}</div>${aviso}</span>›</button>${pie}`;
        }).join('')}</div>`;
      } else if (fv === 'nueva') {
        const N = ui.nueva || { nombre: '', ej: [] }, st = estrellas();
        h += `<div class="card"><h2>📝 ${N.id ? 'Editar mi sesión' : 'Forjar mi sesión'}</h2><label class="f">Nombre</label><input type="text" data-nv="nombre" maxlength="40" value="${esc(N.nombre)}" placeholder="Mi ronda de la terraza">
          <p class="small muted">Elige ejercicios del Grimorio. La app te avisa si alguno no le conviene a tu rodilla o tu espalda, pero decides tú. En los días ámbar, la armadura también adapta tus sesiones.</p>
          <ol class="ejlist">${N.ej.map((x, i) => { const ej = LS.EJERCICIOS[x.id]; return `<li class="editando"><div class="nvrow">${LS.figuraSVG(x.id, { frame: 'B', cls: 'mini' })}<div class="grow"><b>${st[x.id] ? '⭐ ' : ''}${esc(ej.nombre)}</b>${(ej.rodilla === 'evitar' || ej.espalda === 'evitar') ? '<div class="small" style="color:#8b2e1f">⚠️ no conviene ahora</div>' : ''}
            <div class="row" style="gap:4px;margin-top:4px"><select data-a2="nvSeg" data-i="${i}">${[30, 45, 60, 90, 120, 180].map(v => `<option value="${v}" ${Number(x.seg) === v ? 'selected' : ''}>${v < 60 ? v + ' s' : v / 60 + ' min'}</option>`).join('')}</select><input type="text" data-nv="rep" data-i="${i}" value="${esc(x.rep || '')}" placeholder="10-12" style="flex:1;min-width:0"></div></div></div>
            <div class="ajbtns"><button data-a="nvMover" data-i="${i}" data-d="-1" ${i ? '' : 'disabled'}>↑</button><button data-a="nvMover" data-i="${i}" data-d="1" ${i < N.ej.length - 1 ? '' : 'disabled'}>↓</button><button data-a="nvQuitar" data-i="${i}">✕</button></div></li>`; }).join('')}</ol>
          <button class="btn ghost block" data-a="nvAnadir">➕ Añadir ejercicio</button>
          <p class="small muted">${N.ej.length} ejercicios · unos ${Math.max(1, Math.round(N.ej.reduce((a, x) => a + (Number(x.seg) || 60), 0) / 60))} min</p>
          <button class="btn block" data-a="nvGuardar">💾 Guardar sesión</button></div>`;
      } else if (fv === 'talentos') {
        h += `<div class="card"><h2>🌳 Árbol de talentos</h2><p class="small muted" style="margin-top:-4px">Cada rama va de lo más amable a lo más exigente. Las sesiones usan tu nivel actual. Para subir: 3 sesiones en ese nivel, sin días en rojo, y que te resulte fácil (dolor 0-2). Bajar un escalón no es fallar: es ajustar la armadura.</p></div>`;
        h += `<div class="ramas">${Object.entries(LS.TALENTOS).map(([k, T]) => { const lv = nivelTal(k), sube = puedeSubir(k);
          return `<div class="card rama"><h3>${T.e} ${esc(T.n)} <span class="tag">${lv + 1}/${T.l.length}</span></h3><div class="nodos">${T.l.map((id, i) => { const ej = LS.EJERCICIOS[id]; return `<button class="nodo ${i < lv ? 'ok' : i === lv ? 'on' : 'lock'}" data-a="verEj" data-e="${id}">${LS.figuraSVG(id, { frame: 'B', cls: 'mini' })}<span>${esc(ej.nombre)}</span></button>`; }).join('<i class="enlace"></i>')}</div>
            <div class="row" style="margin-top:8px">${sube ? `<button class="btn gold sm grow" data-a="talento" data-f="${k}" data-d="1">⬆ ¡Subir de nivel!</button>` : lv < T.l.length - 1 ? `<span class="small muted grow">${Math.min(3, sesionesConSlot(k, (S.config.talentosDesde || {})[k] || S.config.inicio || '2000-01-01'))}/3 sesiones en este nivel</span>` : '<span class="small grow">🏆 Rama completada</span>'}${lv > 0 ? `<button class="btn ghost sm" data-a="talento" data-f="${k}" data-d="-1">⬇ Bajar</button>` : ''}</div></div>`; }).join('')}</div>`;
      } else if (fv === 'hoja') {
        const P0 = S.config.pruebas || {}, fechas = Object.keys(P0).sort(), ult = fechas.length ? P0[fechas[fechas.length - 1]] : null, ant = fechas.length > 1 ? P0[fechas[fechas.length - 2]] : null;
        const toca = !fechas.length || diffDias(fechas[fechas.length - 1], H) >= 28;
        h += `<div class="card hoja"><h2>📜 Hoja de personaje</h2><div class="row" style="gap:12px;align-items:center"><img src="${LS.piezaURL(LS.JUG.id === 'tania' ? 'tania' : 'papa')}" alt="" style="width:86px;height:86px"><div class="grow"><b style="font-size:18px">Papá, el Caminante</b><div class="small muted">Nivel ${C.secs.forja.nivel} de Forja · ${C.secs.forja.titulo || ''}</div><div class="small">Armadura hoy: 🦵 ${R0lbl(armaduraHoy().rodilla)} · 🧍 ${R0lbl(armaduraHoy().espalda)}</div></div></div>
          <div class="attrs">${LS.PRUEBAS.map(p => { const v = ult ? ult[p.id] : null, n = v != null ? LS.nivelPrueba(p, v) : 0, va = ant ? ant[p.id] : null;
            return `<div class="attr"><span class="ae">${p.e}</span><div class="grow"><div class="row"><b class="grow">${esc(p.st)}</b><span class="anum">${n || '—'}</span></div><div class="pips">${Array.from({ length: 9 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div><span class="small muted">${v != null ? `${v} ${p.u}${va != null && v !== va ? ` (${v > va ? '+' : ''}${v - va} desde la anterior)` : ''}` : 'sin medir'}</span></div></div>`; }).join('')}</div></div>`;
        const ST = estrellas();
        h += `<div class="card"><h2>⭐ Mis actividades estrella <span class="tag">${Object.keys(ST).length}</span></h2><p class="small muted" style="margin-top:-4px">Las que sientes que te aprovechan o con las que notas que avanzas. Salen más en las versiones que rotan, primero al cambiar un ejercicio y forman tu propia sesión.</p>
          ${Object.keys(ST).length ? `<div class="stack">${Object.entries(ST).map(([k, v]) => `<button class="ses" data-a="modal" data-m="estrella" data-id="${k}">${LS.figuraSVG(k, { frame: 'B', cls: 'mini' })}<span class="grow"><b>${esc(LS.EJERCICIOS[k].nombre)}</b><div class="small muted">${(LS.MOTIVOS_ESTRELLA[v.m] || ['⭐', ''])[0]} ${esc((LS.MOTIVOS_ESTRELLA[v.m] || ['', ''])[1])} · desde el ${esc(fmtFecha(v.f))}</div></span>›</button>`).join('')}</div>${Object.keys(ST).length >= 3 ? '<button class="btn block" style="margin-top:8px" data-a="empezarSesion" data-s="estrellas">▶ Hacer la sesión de mis estrellas</button>' : '<p class="small muted">Con 3 estrellas se desbloquea tu «Sesión de mis estrellas».</p>'}` : '<p class="small">Aún no tienes. Márcalas con ☆ en el Grimorio, durante una sesión o al terminarla.</p>'}</div>`;
        h += `<div class="card ${toca ? 'gold' : ''}"><h2>⚔️ Prueba del Gremio</h2><p class="small">${toca ? 'Toca prueba: cinco retos sencillos para medir tus atributos. Hazla en un día verde, con calma. +60 XP.' : `La próxima, en ${28 - diffDias(fechas[fechas.length - 1], H)} días. Puedes repetirla antes si quieres.`}</p>
          ${LS.PRUEBAS.map(p => `<div class="prueba"><div class="row"><span style="font-size:22px">${p.e}</span><b class="grow">${esc(p.n)}</b><button class="linkbtn" data-a="verEj" data-e="${p.ej}">ver</button></div><p class="small muted" style="margin:2px 0 4px">${esc(p.c)}</p><input type="number" inputmode="numeric" min="0" id="pr_${p.id}" placeholder="${esc(p.u)}" value="${ult && toca ? '' : ult ? ult[p.id] ?? '' : ''}"></div>`).join('')}
          <button class="btn block" data-a="guardarPrueba">📜 Apuntar la prueba</button></div>`;
        if (fechas.length) h += `<div class="card"><h2>📈 Historial</h2><table class="tabla"><tr><th></th>${LS.PRUEBAS.map(p => `<th>${p.e}</th>`).join('')}</tr>${fechas.slice().reverse().map(f => `<tr><td>${esc(fmtFecha(f))}</td>${LS.PRUEBAS.map(p => `<td>${P0[f][p.id] ?? '—'}</td>`).join('')}</tr>`).join('')}</table></div>`;
      } else if (fv === 'saberes') {
        h += archivoHTML('forja');
      } else if (fv === 'informe') {
        const dd = []; for (let i = 29; i >= 0; i--) { const f = addDias(H, -i), x = S.dias[f] || {}; dd.push({ f, r: x.rodilla, e: x.espalda, s: (x.ejercicio || []).map(z => (sesPor(z.id) || {}).nombre).filter(Boolean) }); }
        const P0 = S.config.pruebas || {}, fechas = Object.keys(P0).sort();
        const barras = k => `<svg viewBox="0 0 300 60" class="mini-graf">${dd.map((x, i) => x[k] != null ? `<rect x="${i * 10 + 1}" y="${60 - x[k] * 5.5}" width="8" height="${Math.max(1, x[k] * 5.5)}" fill="${SEMA[semaforo(x[k])][0]}"/>` : `<rect x="${i * 10 + 1}" y="58" width="8" height="2" fill="#d6c39c"/>`).join('')}</svg>`;
        h += `<div class="card informe"><h2>🩺 Informe para el fisio</h2><p class="small muted">Un resumen de los últimos 30 días por si quieres enseñárselo a un profesional. Solo tú decides si lo usas.</p>
          <div class="row"><button class="btn sm" data-a="imprimir">🖨️ Imprimir o guardar en PDF</button></div>
          <h3>Dolor diario (0-10)</h3><div class="small">🦵 ${LS.JUG.rodilla}</div>${barras('r')}${LS.JUG.espalda ? `<div class="small">🧍 Zona lumbar</div>${barras('e')}` : ''}
          <h3>Sesiones (30 días): ${dd.reduce((a, x) => a + x.s.length, 0)}</h3><p class="small">${Object.entries(dd.flatMap(x => x.s).reduce((o, n) => (o[n] = (o[n] || 0) + 1, o), {})).map(([n, k]) => `${esc(n)} ×${k}`).join(' · ') || '—'}</p>
          <h3>Nivel actual en cada rama</h3><ul class="small">${Object.entries(LS.TALENTOS).map(([k, T]) => `<li><b>${esc(T.n)}:</b> ${esc(LS.EJERCICIOS[T.l[nivelTal(k)]].nombre)}</li>`).join('')}</ul>
          ${fechas.length ? `<h3>Pruebas</h3><table class="tabla"><tr><th></th>${LS.PRUEBAS.map(p => `<th>${esc(p.st)}</th>`).join('')}</tr>${fechas.map(f => `<tr><td>${esc(fmtFecha(f))}</td>${LS.PRUEBAS.map(p => `<td>${P0[f][p.id] ?? '—'}</td>`).join('')}</tr>`).join('')}</table>` : ''}
          <h3>Pautas que sigue la app</h3><p class="small">Sin impacto, sin sentadilla profunda, sin arrodillarse sin cojín, sin flexión lumbar con carga. Regla de dolor: 0-2 adelante, 3-5 aceptable si al día siguiente vuelve a su nivel, 6 o más sesión de rescate. Fuerza 2-3 días por semana (gomas, silla, pared) y caminar a diario.</p></div>`;
      } else {
        const cat = ui.cat || 'core';
        h += `<h2 style="margin:0 4px 10px;font-size:18px">📚 Grimorio de movimientos</h2><p class="small muted" style="margin:-4px 4px 10px">Cada ejercicio indica si es amable con tu rodilla y tu espalda. El arco verde marca hasta dónde se dobla la rodilla; el rojo, lo que no conviene.</p>
          <div class="seg" style="margin-bottom:12px">${Object.entries(LS.CATEGORIAS).map(([k, n]) => `<button class="${cat === k ? 'on' : ''}" data-a="cat" data-c="${k}">${n}</button>`).join('')}</div>
          <div class="ejgrid">${Object.values(LS.EJERCICIOS).filter(e => e.cat === cat).map(e => tarjetaEj(e.id)).join('')}</div>`;
      }
      return `<div class="wrap">${h}</div>`;
    }
    // 1. la campaña y la semana
    const lunes = lunesDe(H), W = semanaCtx(lunes), R0 = recomendacion(H), Pl = R0.plan;
    let rachaSem = 0; for (let l = addDias(lunes, -7); l >= lunesDe(S.config.inicio); l = addDias(l, -7)) { if (semanaCtx(l).diasFuerza >= 2) rachaSem++; else break; }
    if (W.diasFuerza >= 2) rachaSem++;
    {
      const r1 = R0.ses, dd = S.dias[H] || {}, hecha1 = (dd.ejercicio || []).some(x => x.id === r1.id);
      const min1 = Math.max(3, Math.round(sesionEj(r1, R0.arm, { dur: ui.dur || S.config.duracion || 'normal' }).reduce((a, x) => a + (x.seg || 60), 0) / 60));
      h += `<div class="card arranque marca ${hecha1 ? 'ok' : ''}"><div class="row" style="gap:12px"><span class="ae">⚒️</span><div class="grow"><span class="small muted">Hoy te toca${hecha1 ? ' · ✓ hecha' : ''}</span><b class="an">${esc(r1.nombre)}</b><span class="small">unos ${min1} min${R0.motivo ? ` · <span style="color:#8b2e1f">${esc(R0.motivo)}</span>` : ''}</span></div>
        <button class="btn" data-a="empezarSesion" data-s="${r1.id}">▶ Empezar</button></div><button class="linkbtn small" data-a="irHoyToca">Ver los ejercicios, ajustar o cambiar ›</button></div>`;
    }
    h += `<div class="card accent campana"><div class="row"><span class="actoe">${Pl.A.e}</span><div class="grow"><span class="small muted">La Campaña${Pl.temporada > 1 ? ` · temporada ${Pl.temporada}` : ''} · semana ${Pl.sem12} de 12${Pl.descarga ? ' · <b>semana de descarga</b>' : ''}</span><h2 style="margin:2px 0">${esc(Pl.A.n)}</h2></div></div>
      <p class="small" style="margin:2px 0 8px">${esc(Pl.A.d)}${Pl.descarga ? ' Esta semana, todo un poco más suave: el cuerpo se fortalece al descansar.' : ''}</p>
      <div class="actos">${LS.ACTOS.map((A, i) => `<span class="${i < Pl.acto ? 'ok' : i === Pl.acto ? 'on' : ''}">${A.e} ${esc(A.n.split('·')[0].trim())}</span>`).join('')}</div>
      <div class="wdays">${[0, 1, 2, 3, 4, 5, 6].map(i => { const f = addDias(lunes, i), ej = (S.dias[f] || {}).ejercicio || [], pd = LS.planDia(f, S.config, parse), s = sesPor((pd.ses === 'descanso' ? 'movilidad' : pd.ses)); const esH = f === H, fut = f > H;
        return `<div class="wd ${ej.length ? 'ok' : ''} ${esH ? 'hoy' : ''} ${fut ? 'fut' : ''}" title="${esc(pd.ses === 'descanso' ? 'Descanso activo' : s.nombre)}"><span class="wl">${DIAS[parse(f).getDay()].slice(0, 2)}</span><span class="wi">${LS.icono(ej.length ? 'check' : pd.ses === 'descanso' || (s && s.tipo === 'Movilidad') ? 'figura' : s && s.tipo === 'Cardio' ? 'corazon' : s && s.tipo === 'Rodilla' ? 'escudo' : 'yunque')}</span><span class="wt">${esc(pd.ses === 'descanso' ? 'Paseo' : (w => w.charAt(0).toUpperCase() + w.slice(1))(s.nombre.split(/[:(]/)[0].replace('Fuerza con ', '').replace('Taller de la ', '').trim().split(' ')[0]))}</span></div>`; }).join('')}</div>
      <div class="sgrid s3" style="margin-top:10px">
        <div class="stile ${W.diasForja >= 3 ? 'ok' : ''}"><span class="se">🔥</span><b>${W.diasForja}</b><span class="sl">${W.diasForja === 1 ? 'día' : 'días'} de Forja</span></div>
        <div class="stile ${W.minForja >= 60 ? 'ok' : ''}"><span class="se">⏱️</span><b>${W.minForja}</b><span class="sl">min de fuerza</span><span class="ss">meta 30-60</span></div>
        <div class="stile ${rachaSem >= 2 ? 'ok' : ''}"><span class="se">📆</span><b>${rachaSem}</b><span class="sl">${rachaSem === 1 ? 'semana' : 'semanas'} con 2+ días de fuerza</span></div></div></div>`;
    // 2. botones
    const pr = Object.keys(S.config.pruebas || {}).sort(), ultP = pr[pr.length - 1], tocaPrueba = !ultP || diffDias(ultP, H) >= 28;
    const subir = Object.keys(LS.TALENTOS).filter(puedeSubir).length;
    h += `<div class="vbar"><button data-a="forjaVista" data-v="talentos" title="Árbol de talentos"><span>🌳</span>Talentos${subir ? `<i class="vdot">${subir}</i>` : ''}<small>${subir ? '¡sube!' : 'ramas'}</small></button><button data-a="forjaVista" data-v="hoja" title="Hoja de personaje"><span>📜</span>Hoja${tocaPrueba ? '<i class="vdot">!</i>' : ''}<small>${tocaPrueba ? 'prueba' : 'atributos'}</small></button><button data-a="logrosSec" data-s="forja" title="Logros de la Forja"><span>🏆</span>Logros<small>${C.G.logros.filter(l => l.ok && LS.FAM_SEC[l.fam] === 'forja').length}/${C.G.logros.filter(l => LS.FAM_SEC[l.fam] === 'forja').length}</small></button><button data-a="forjaVista" data-v="sesiones" title="Sesiones"><span>📋</span>Sesiones<small>${LS.SESIONES.length}</small></button><button data-a="forjaVista" data-v="biblio" title="Grimorio de movimientos"><span>📚</span>Grimorio<small>${Object.keys(LS.EJERCICIOS).length}</small></button><button data-a="forjaVista" data-v="saberes" title="El Archivo: ala del Cuerpo"><span>🏛️</span>Archivo<small>cuerpo</small></button></div>`;
    // 3. misiones de la Forja
    const MF = misionesForja(lunes);
    h += `<div class="card"><h2>🎯 Misiones de la Forja <span class="tag">${MF.filter(m => m.ok).length}/3</span></h2><p class="small muted" style="margin-top:-4px">Cambian cada lunes. +40 XP cada una.</p>${MF.map(({ m, v, ok }) => `<div class="mforja ${ok ? 'ok' : ''}"><span class="me">${ok ? '✅' : m.e}</span><div class="grow"><div class="row"><b class="grow">${esc(m.t)}</b><span class="small">${v}/${m.meta}</span></div><div class="progress" style="height:6px"><i style="width:${(v / m.meta * 100).toFixed(0)}%"></i></div></div></div>`).join('')}</div>`;
    // 4. estado de la armadura
    const d = S.dias[H] || {}, A0 = R0.arm;
    const escala = (k, v, nom, e) => `<div class="armp"><div class="row"><b class="grow">${e} ${nom}</b>${semaforo(v) ? `<span class="tag" style="background:${SEMA[semaforo(v)][0]};color:#fbf4e2">${SEMA[semaforo(v)][1]}</span>` : '<span class="small muted">sin anotar</span>'}</div>
      <div class="dolor">${Array.from({ length: 11 }, (_, x) => `<button class="${v === x ? 'on' : ''}" style="${v === x ? 'background:' + SEMA[semaforo(x)][0] : ''}" data-a="armadura" data-k="${k}" data-v="${x}" aria-label="${nom}: dolor ${x} de 10" aria-pressed="${v === x}"><span class="dz dz-${semaforo(x)}"></span>${x}</button>`).join('')}</div></div>`;
    h += `<div class="card armadura"><h2>🛡️ Estado de la armadura</h2><p class="small muted" style="margin-top:-4px">Dolor de 0 a 10 ahora mismo (o cómo amaneció tras la sesión de ayer). La Forja adapta la sesión.</p>
      ${escala('rodilla', d.rodilla, LS.JUG.rodilla, '🦵')}${LS.JUG.espalda ? escala('espalda', d.espalda, 'Zona lumbar', '🧍') : ''}
      <div class="regla"><span style="color:#3e6b3a">● 0-2 <b>leve</b>: adelante</span><span style="color:#7d5a0c">● 3-5 <b>vigila</b>: versión suave (vale si mañana está igual)</span><span style="color:#8b2e1f">● 6-10 <b>para</b>: rescate</span></div>
      ${(d.espalda >= 6 || d.rodilla >= 6) ? `<div class="alarma" role="alert"><b>⚠️ Hoy, rescate.</b> ${esc(LS.ALARMAS_ESPALDA)} Y si la rodilla se bloquea, se hincha de repente o cede.</div>` : ''}
      <button class="btn ghost sm" style="margin-top:8px" data-a="forjaVista" data-v="informe">🩺 Informe para el fisio (30 días)</button>
      <details style="margin-top:10px"><summary class="small"><b>⚖️ Medidas</b> <span class="muted">(solo las ves tú)</span></summary>
      <div class="kmrow"><div><label class="f">Peso (kg)</label><input type="number" step="0.1" inputmode="decimal" data-dia="peso" value="${d.peso || ''}"></div>
      <div><label class="f">Cintura (cm)</label><input type="number" step="0.5" inputmode="decimal" data-dia="cintura" value="${d.cintura || ''}"></div></div>
      <label class="f">Nota del día</label><textarea data-dia="nota" placeholder="Cómo te has sentido, qué ha costado...">${esc(d.nota || '')}</textarea>${historialMedidas()}</details></div>`;
    // 5. hoy te toca (la app propone, tú decides)
    const recom = R0.ses, st = estrellas(), dur = ui.dur || S.config.duracion || 'normal';
    const aj = ui.ajuste && ui.ajuste.ses === recom.id && ui.ajuste.f === H ? ui.ajuste : null;
    const lista = aj ? aj.ej : sesionEj(recom, A0, { dur }), hechaHoy = (d.ejercicio || []).some(x => x.id === recom.id);
    const conVersion = !recom.propia && !recom.estrellas && recom.ej.some(x => x.slot || (x.opts && x.opts.length));
    const minutos = Math.max(3, Math.round(lista.reduce((a, x) => a + (x.seg || 60), 0) / 60));
    const jefeHecho = (() => { for (let i = 0; i < 7; i++) if (((S.dias[addDias(lunes, i)] || {}).ejercicio || []).some(e => e.id === 'jefe')) return true; return false; })();
    h += `<div class="card hoyforja" id="hoytoca"><h2>📅 Hoy te toca ${hechaHoy ? '<span class="tag green">✓ hecha</span>' : ''}</h2>
      ${R0.motivo ? `<p class="small" style="color:#8b2e1f;margin-top:-4px"><b>${esc(R0.motivo)}</b></p>` : R0.elegida ? '<p class="small muted" style="margin-top:-4px">Elegida por ti para hoy. <button class="linkbtn" data-a="preferir" data-s="">Volver a la propuesta</button></p>' : R0.recolocada ? '<p class="small muted" style="margin-top:-4px">La de hoy ya la hiciste esta semana: te propongo la siguiente pendiente.</p>' : R0.descanso ? '<p class="small muted" style="margin-top:-4px">Día de descanso activo: movilidad y un paseo en familia.</p>' : ''}
      <div class="row"><div class="grow"><b style="font-size:18px">${esc(recom.nombre)}</b>${conVersion ? ` <span class="tag">versión ${versionDe(Pl.semana)}</span>` : ''}${R0.suave ? ' <span class="tag gold">suave</span>' : ''}${aj ? ' <span class="tag purple">ajustada por ti</span>' : ''}<div class="small muted">${minutos} min · ${lista.length} ejercicios · +${recom.xp} XP</div></div></div>
      <div class="seg durseg">${Object.entries(DUR).map(([k, n]) => `<button class="${dur === k ? 'on' : ''}" data-a="durSes" data-v="${k}">${n}</button>`).join('')}</div>
      ${R0.suave ? `<p class="small" style="margin:6px 0 0;color:#8a6410">${Pl.descarga && !(A0.rodilla === 'ambar' || A0.espalda === 'ambar') ? 'Semana de descarga: haz unas dos tercios de las repeticiones.' : 'Armadura en ámbar: cambio lo que más carga esa zona; haz unas dos tercios de las repeticiones.'}</p>` : ''}
      <ol class="ejlist">${lista.map((x, i) => { const ej = LS.EJERCICIOS[x.id]; const aviso = ej.rodilla === 'evitar' || ej.espalda === 'evitar';
        return `<li class="${aj ? 'editando' : ''}"><button data-a="verEj" data-e="${x.id}"><span class="en">${i + 1}</span>${LS.figuraSVG(x.id, { frame: 'B', cls: 'mini' })}<span class="grow"><b>${st[x.id] ? '⭐ ' : ''}${esc(ej.nombre)}</b><span class="small muted">${aviso ? '<span style="color:#8b2e1f">⚠️ no conviene ahora</span>' : x.cambio ? `🔄 cambiado por tu ${x.cambio}` : esc(ej.musc)}</span></span><span class="tag">${esc(String(x.rep))}</span></button>
          ${aj ? `<div class="ajbtns"><button data-a="ajMover" data-i="${i}" data-d="-1" ${i ? '' : 'disabled'} title="Subir">↑</button><button data-a="ajMover" data-i="${i}" data-d="1" ${i < lista.length - 1 ? '' : 'disabled'} title="Bajar">↓</button><button data-a="ajCambiar" data-i="${i}" title="Cambiar">🔄</button><button data-a="ajQuitar" data-i="${i}" title="Quitar">✕</button></div>` : ''}</li>`; }).join('')}</ol>
      ${aj ? `<div class="row wrapr" style="gap:6px"><button class="btn ghost sm" data-a="ajAnadir">➕ Añadir ejercicio</button><button class="btn ghost sm" data-a="ajGuardar">💾 Guardar como sesión mía</button><button class="btn ghost sm" data-a="ajuste" data-v="0">↺ Deshacer cambios</button></div>` : ''}
      <div class="row" style="margin-top:10px"><button class="btn grow" data-a="empezarSesion" data-s="${recom.id}">▶ Empezar</button><button class="btn ghost" data-a="marcarSesion" data-s="${recom.id}">✔ Ya la hice</button></div>
      <div class="row wrapr" style="gap:6px;margin-top:8px">${aj ? '' : '<button class="btn ghost sm" data-a="ajuste" data-v="1">✏️ Ajustar ejercicios</button>'}<button class="btn ghost sm" data-a="modal" data-m="preferir">🔀 Hoy prefiero…</button>${jefeHecho ? '' : `<button class="btn ghost sm" data-a="empezarSesion" data-s="jefe">⚔️ Asalto al jefe</button>`}</div>
      ${R0.quedan.length ? `<p class="small muted" style="margin:8px 0 0">Esta semana aún te ${R0.quedan.length === 1 ? 'queda' : 'quedan'}: ${R0.quedan.map(q => `<b>${esc((sesPor(q) || {}).nombre || q)}</b>`).join(', ')}. Sin prisa: la Campaña se recoloca sola.</p>` : '<p class="small" style="margin:8px 0 0;color:#3e6b3a">✓ Plan de la semana completado.</p>'}
      <p class="small muted" style="margin-bottom:0">Y además, cada día: <button class="linkbtn" data-a="empezarSesion" data-s="diez">el Botón de 10 minutos para la espalda</button>.</p></div>`;
    // 6. hechizos de bolsillo
    const hz = d.hechizos || [];
    h += `<div class="card hechizos"><h2>✨ Hechizos de bolsillo <span class="tag">${Math.min(hz.length, LS.MAX_HECHIZOS)}/${LS.MAX_HECHIZOS}</span></h2><p class="small muted" style="margin-top:-4px">Mini rutinas de 1-3 minutos para repartir por el día. +5 XP cada una.</p>
      <div class="hzgrid">${LS.HECHIZOS.map(x => { const n = hz.filter(y => y === x.id).length; return `<div class="hzw"><button class="hz ${n ? 'ok' : ''}" data-a="hechizo" data-id="${x.id}" title="Apuntar uno más"><span class="hze">${x.e}</span><b>${esc(x.n)}</b><small>${esc(x.d)}</small>${n ? `<span class="hzn">×${n}</span>` : ''}</button>${n ? `<button class="hzmenos" data-a="hechizoMenos" data-id="${x.id}" aria-label="Quitar uno" title="Quitar uno">−</button>` : ''}</div>`; }).join('')}</div>
      <p class="small muted" style="margin:6px 0 0">Toca para sumar uno; si te equivocas, el botón − lo quita.</p></div>`;
    const E = conteoEjercicios();
    h += `<div class="card" style="margin-top:14px"><h2>🏅 Tus gremios de la Forja <span class="tag">${E.total} series</span></h2><p class="small muted" style="margin-top:-4px">Cada serie que haces sube de nivel su grupo de ejercicios.</p>
      ${Object.entries(LS.CATEGORIAS).filter(([k]) => k !== 'peso' || E.cat[k]).map(([k, nom]) => { const n = E.cat[k] || 0, N = nivelEj(n); return `<div class="gremio"><span class="gn">${'⭐'.repeat(Math.max(1, N.i)) || '·'}</span><div class="grow"><div class="row"><b class="grow">${esc(nom)}</b><span class="small"><b>${N.n}</b> · ${n}</span></div><div class="progress" style="height:6px"><i style="width:${N.hasta ? ((n - N.desde) / (N.hasta - N.desde) * 100).toFixed(0) : 100}%"></i></div></div></div>`; }).join('')}</div>`;
    h += `<div class="card" style="margin-top:14px"><h2>⚠️ Para y consulta</h2><p class="small">${esc(LS.ALARMAS_ESPALDA)} Y si la rodilla se bloquea, se hincha de repente o cede.</p>
      <p class="small muted">Técnica antes que intensidad: para antes de que la postura se rompa.</p></div>`;
    return `<div class="wrap">${h}</div>`;
  }

  function taiAprendidoHTML(id) {
    const F = LS.FORMA_TAI, k = F.indexOf(id) + 1, n = F.length;
    return `<div class="taisello"><div class="small muted">☯️ Sello de la forma</div><b>Has aprendido «${esc(LS.EJERCICIOS[id].nombre.replace('Tai chi: ', ''))}»</b>
      <div class="taidots">${F.map((x, i) => `<i class="${i < k ? 'on' : ''}" title="${esc(LS.EJERCICIOS[x].nombre.replace('Tai chi: ', ''))}"></i>`).join('')}</div>
      <div class="small">${k < n ? `Llevas ${k} de ${n}. El próximo día: «${esc(LS.EJERCICIOS[F[k]].nombre.replace('Tai chi: ', ''))}».` : '¡Ya sabes la forma entera! A partir de ahora la harás seguida, de principio a fin.'}</div></div>`;
  }
  function vistaSesion() {
    const F = ui.forja, s = sesPor(F.id);
    if (F.fin) {
      const vistos = Array.from(new Set((F.ej || []).map(x => x.id))), st = estrellas();
      return `<div class="wrap"><div class="card accent center player"><div style="font-size:70px">🏅</div><h1>¡Sesión completada!</h1><p>${esc(F.nombre || s.nombre)} · +${s.xp} XP</p>${F.tai ? taiAprendidoHTML(F.tai) : ''}
        <h3 style="margin:14px 0 4px">⭐ ¿Alguna estrella hoy?</h3><p class="small muted" style="margin:0 0 8px">Toca los ejercicios que sientes que te aprovechan o con los que notas que avanzas. La Forja los tendrá en cuenta.</p>
        <div class="estrchips">${vistos.map(k => `<button class="${st[k] ? 'on' : ''}" data-a="modal" data-m="estrella" data-id="${k}">${st[k] ? '★' : '☆'} ${esc(LS.EJERCICIOS[k].nombre)}</button>`).join('')}</div>
        <button class="btn block" style="margin-top:14px" data-a="salirSesion">Volver</button></div></div>`;
    }
    const L = F.ej || sesionEj(s), item = L[F.i], ej = LS.EJERCICIOS[item.id];
    const sig = L[F.i + 1];
    const m = Math.floor(F.rest / 60), sec = F.rest % 60;
    return `<div class="wrap"><div class="row" style="margin-bottom:10px"><button class="btn ghost sm" data-a="salirSesion">✕ Salir</button><div class="grow center"><b>${esc(s.nombre)}</b></div><button class="iconbtn" data-a="voz" title="Voz">${S.config.voz === false ? '🔇' : '🔊'}</button><span class="tag">${F.i + 1}/${L.length}</span></div>
      <div class="dots">${L.map((_, i) => `<i class="${i === F.i ? 'on' : i < F.i ? 'done' : ''}"></i>`).join('')}</div>
      <div class="card player">${LS.figuraSVG(item.id, { cls: 'big' })}
      <h2 style="justify-content:center;margin:6px 0 2px">${esc(ej.nombre)} <button class="estrellabtn ${estrellas()[item.id] ? 'on' : ''}" data-a="modal" data-m="estrella" data-id="${item.id}" title="Actividad estrella">${estrellas()[item.id] ? '★' : '☆'}</button></h2><div class="tag green" style="display:inline-block">${esc(item.rep)}</div>${item.cambio ? `<div class="small" style="margin-top:4px;color:#8a6410">🔄 Cambiado por ${item.cambio === 'rodilla' ? 'tu rodilla' : 'tu espalda'} de hoy</div>` : ''}
      <div class="t" id="tmr">${m}:${pad2(sec)}</div>
      <div class="row"><button class="btn ghost" data-a="sesionPaso" data-n="-1" ${F.i === 0 ? 'disabled' : ''}>◀</button>
      <button class="btn grow ${F.run ? 'gold' : ''}" data-a="sesionPlay">${F.run ? '⏸ Pausa' : '▶ Empezar'}</button>
      <button class="btn ghost" data-a="sesionPaso" data-n="1">▶▶</button></div>
      <ol class="pasos">${ej.pasos.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${LS.tieneLamina && LS.tieneLamina(item.id) ? LS.laminaErrorHTML(item.id) : ''}
      <p class="small ojo">${/(nunca|dolor|si duele|o duele|molest|para[:.,]| para o|si notas|no es para ti|no lo hagas|pierdes el equilibrio)/i.test(ej.ojo) ? '⚠️' : '💡'} ${esc(ej.ojo)}</p>${ej.ciencia && LS.CIENCIA[ej.ciencia] ? `<button class="ciencia" data-a="verLectura" data-id="${ej.ciencia}"><span class="ce">🔬</span><span class="grow"><b>Por qué funciona</b><br>${esc(LS.CIENCIA[ej.ciencia])}</span><span class="cv">Leer ›</span></button>` : ''}${ej.nota ? `<p class="small muted">${esc(ej.nota)}</p>` : ''}</div>
      ${sig ? `<div class="card row small"><span class="muted">Siguiente:</span>${LS.figuraSVG(sig.id, { frame: 'B', cls: 'mini' })}<b class="grow">${esc(LS.EJERCICIOS[sig.id].nombre)}</b><span>${esc(sig.rep)}</span></div>` : ''}
      <p class="small muted center">${esc(LS.ALARMAS_ESPALDA)}</p></div>`;
  }

  /* ================= COCINA ================= */
  function analisis(desde, hasta) {
    const verd = {}, grup = {}, frut = {}, dias = [];
    for (let f = desde; f <= hasta; f = addDias(f, 1)) {
      const d = S.dias[f]; if (!d || !d.platos) continue;
      const r = LS.analizarDia(d.platos); dias.push(f);
      r.verduras.forEach(v => verd[v] = (verd[v] || 0) + 1);
      (r.frutas || []).forEach(v => frut[v] = (frut[v] || 0) + 1);
      r.grupos.forEach(g => grup[g] = (grup[g] || 0) + 1);
    }
    return { verd, grup, frut, dias };
  }
  function verdurasProbadas() {
    const set = new Set();
    Object.values(S.dias).forEach(d => { if (d.platos) { const a = LS.analizarDia(d.platos); a.verduras.forEach(v => set.add(v)); (a.frutas || []).forEach(v => set.add(v)); } });
    return set;
  }
  function papaCocina(C) {
    const sub = ui.coc || 'diario';
    let h = cabPapa(C, 'cocina');
    const nL = compraPendientes();
    h += `<div class="solapas">${[['diario', '🗓️', 'Semana'], ['recetas', '📖', 'Recetas'], ['plato', '🍽️', 'Plato'], ['batch', '🥡', 'Batch'], ['verduras', '🥦', 'Verduras'], ['aprende', '🎓', 'Aprende']].map(([k, e, n]) => `<button class="${sub === k ? 'on' : ''}" data-a="coc" data-c="${k}"><span>${e}</span>${n}</button>`).join('')}<button class="solista" data-a="modal" data-m="compra" title="Lista de la compra"><span>🛒</span>Lista${nL ? `<i class="badge">${nL}</i>` : ''}</button></div>`;
    h += { diario: cocinaDiario, verduras: cocinaVerduras, aprende: cocinaAprende, recetas: cocinaRecetas, batch: cocinaBatch, plato: cocinaPlato }[sub]();
    return `<div class="wrap">${h}</div>`;
  }
  function recetasCon(g, n, usadas) {
    const hechas = S.config.hechas || {}, favs = S.config.favs || {};
    const l = LS.RECETAS.filter(rc => !(usadas && usadas.has(rc.id))).filter(rc => { const a = LS.analizarDia({ x: rc.n + ' · ' + rc.ing.map(i => i[1]).join(' · ') }); return g.startsWith('v:') ? a.verduras.includes(g.slice(2)) : a.grupos.includes(g); });
    return l.sort((a, b) => (favs[b.id] ? 2 : 0) + (hechas[b.id] ? 0 : 1) - ((favs[a.id] ? 2 : 0) + (hechas[a.id] ? 0 : 1))).slice(0, n || 2).map(rc => { if (usadas) usadas.add(rc.id); return rc; });
  }
  const META_SEM = [['legumbre', 4, 'días con legumbre'], ['pescado', 3, 'días con pescado'], ['azul', 2, 'de ellos, pescado azul'], ['fruta', 7, 'días con fruta'], ['frutosSecos', 3, 'días con frutos secos'], ['avena', 5, 'días con avena o integral']];
  function cocinaDiario() {
    const H = hoy(), lunes = lunesDe(H), W = semanaCtx(lunes), quedan = 7 - W.transcurridos;
    const G = {}; META_SEM.forEach(([g]) => G[g] = W[g] || 0);
    // la Cartera: un solo marcador (metas AESAN + piezas Portfolio + checks de Hoy)
    const fila = (e, n, sub, v, m, cls) => `<div class="cfila ${cls || ''}"><span class="ce">${e}</span><span class="grow"><b>${n}</b> <span class="small muted">${sub}</span></span><span class="pips">${m ? Array.from({ length: m }, (_, i) => `<i class="${i < v ? 'on' : ''}"></i>`).join('') : ''}</span><b class="cv">${m ? `${v}/${m}` : v}</b></div>`;
    const cuenta = {}; LS.CHECKS_COMIDA.forEach(k => cuenta[k.id] = 0);
    for (let i = 0; i < W.transcurridos; i++) { const d = S.dias[addDias(lunes, i)] || {}; LS.CHECKS_COMIDA.forEach(k => { if (comOn(d, k.id)) cuenta[k.id]++; }); }
    let h = `<div class="card cartera"><h2>🧺 La Cartera de la semana <span class="tag">${W.diasApuntados}/${W.transcurridos} días apuntados</span></h2>
      <p class="small muted" style="margin-top:-4px">Lo que apuntas en Hoy, contado de lunes a domingo. ${quedan ? `Quedan ${quedan} ${quedan === 1 ? 'día' : 'días'}.` : 'Último día de la semana.'}</p>
      <div class="pasillo">Las piezas que bajan el colesterol</div>
      ${fila('🌾', 'Avena e integrales', 'fibra soluble', G.avena, 5)}${fila('🫘', 'Legumbre', 'fibra + proteína', G.legumbre, 4)}${fila('🥜', 'Frutos secos', 'un puñado', G.frutosSecos, 3)}${fila('🫛', 'Soja', 'pieza opcional', W.soja || 0, 0)}
      <div class="pasillo">El resto del plato</div>
      ${fila('🐟', 'Pescado', `${G.azul} de ellos azul`, G.pescado, 3)}${fila('🍊', 'Fruta', 'días con fruta', G.fruta, 7)}${fila('🥦', 'Verduras distintas', 'variedad', Math.min(10, W.verduras), 10)}
      ${fila('⚠️', 'Procesados', 'cuantos menos mejor', W.procesado, 0, W.procesado ? 'mal' : 'bien')}
      <div class="pasillo">El escudo: músculo, tendones y hueso</div>
      ${(() => { const ce = cuentaEscudo(), SUB = { lacteo: 'calcio', vitc: 'para el colágeno', hoja: 'vitamina K y calcio', sol: 'vitamina D' }; return LS.CESTA.filter(c => SUB[c.id]).map(c => fila(c.e, c.n, SUB[c.id], Math.min(ce[c.id], c.meta), c.meta)).join(''); })()}
      <div class="row small wrapr" style="gap:8px;margin-top:8px"><span class="tag green">⭐ ${W.dias55} ${W.dias55 === 1 ? 'día' : 'días'} de 5/5</span><span class="tag gold">🎯 ${W.retosComida} retos de comida</span><span class="grow"></span><button class="linkbtn small" data-a="ref" data-id="aesan22">📚 Metas AESAN</button><button class="linkbtn small" data-a="ref" data-id="portfolio18">📚 Portfolio</button></div>
      <button class="btn soft block" style="margin-top:8px" data-a="irNutri" data-v="escudo">🛡️ Por qué cuenta cada pieza y qué comprar ›</button>
      <details class="mini"><summary class="small">Los 5 de cada día en Hoy</summary>${LS.CHECKS_COMIDA.map(k => `<div class="barra"><span class="bn">${k.emoji} ${esc(k.corto || k.texto)}</span><span class="bb"><i style="width:${(cuenta[k.id] / Math.max(1, W.transcurridos) * 100).toFixed(0)}%"></i></span><b>${cuenta[k.id]}/${W.transcurridos}</b></div>`).join('')}</details></div>`;
    h += tuPlatoMini();
    // lo que te falta
    const nec = [];
    META_SEM.forEach(([g, m]) => { const falta = m - G[g]; if (falta > 0 && g !== 'azul') nec.push({ g, falta, imposible: falta > quedan + (W.transcurridos - W.diasApuntados) }); });
    if (G.pescado >= 1 && G.azul < 2) nec.push({ g: 'azul', falta: 2 - G.azul });
    nec.sort((a, b) => b.falta / ({ legumbre: 4, pescado: 3, azul: 2, fruta: 7, frutosSecos: 3, avena: 5 }[b.g]) - a.falta / ({ legumbre: 4, pescado: 3, azul: 2, fruta: 7, frutosSecos: 3, avena: 5 }[a.g]));
    const TXT = {
      legumbre: f => `Te ${f === 1 ? 'falta 1 día' : `faltan ${f} días`} de legumbre. Un bote de garbanzos o lentejas está listo en 10 minutos.`,
      pescado: f => `Te ${f === 1 ? 'falta 1 día' : `faltan ${f} días`} de pescado. Las latas (sardinas, caballa, atún) cuentan.`,
      azul: f => `Mete pescado azul ${f === 1 ? 'una vez más' : `${f} veces`}: omega-3 para los triglicéridos.`,
      fruta: f => `Fruta: ${f === 1 ? 'te falta 1 día' : `te faltan ${f} días`}. Deja la del tiempo a la vista en la cocina.`,
      frutosSecos: f => `Frutos secos: ${f === 1 ? '1 día más' : `${f} días más`}. Un puñado de nueces es de los alimentos que bajan el LDL.`,
      avena: f => `Avena o integral: ${f === 1 ? '1 día más' : `${f} días más`}. La avena es la fibra soluble más fácil.`
    };
    const mes = new Date().getMonth(), A30 = analisis(addDias(H, -29), H);
    const vNueva = LS.VERDURAS.find(v => v.temp.includes(mes) && v.temp.length < 12 && !A30.verd[v.id]);
    h += `<div class="card gold"><h2>💡 Para completar tu semana</h2>`;
    if (!W.diasApuntados) h += `<p style="margin:0">Apunta lo que comes en Hoy y aquí verás qué te falta y qué recetas lo completan.</p>`;
    else if (!nec.length && !W.procesado) h += `<p style="margin:0">¡Semana redonda! Si quieres un extra, prueba algo nuevo de temporada.</p>`;
    const usadas = new Set();
    nec.slice(0, 3).forEach(n => { const rs = recetasCon(n.g, 1, usadas); h += `<div class="need"><p><b>${LS.GRUPOS[n.g].e}</b> ${esc(TXT[n.g](n.falta))}</p>${rs.map(rc => filaReceta(rc)).join('')}</div>`; });
    if (W.procesado) { const cb = LS.CAMBIOS[(W.procesado + lunes.length) % LS.CAMBIOS.length]; h += `<div class="need"><p><b>⚠️</b> Esta semana han aparecido procesados ${W.procesado} ${W.procesado === 1 ? 'día' : 'días'}. Un cambio fácil: <b>${esc(cb[0])}</b> → <b>${esc(cb[1])}</b>.</p></div>`; }
    if (vNueva) { const rs = recetasCon('v:' + vNueva.id, 2, usadas); h += `<div class="need"><p><b>${vNueva.e}</b> Para variar: <b>${esc(vNueva.n.toLowerCase())}</b> está de temporada y no la has comido este mes. ${esc(vNueva.combina)}</p>${rs.slice(0, 1).map(rc => filaReceta(rc)).join('')}</div>`; }
    h += `</div>`;
    // la semana día a día
    h += `<div class="card"><h2>🗓️ Lo que has comido esta semana</h2>${Array.from({ length: 7 }, (_, i) => {
      const f = addDias(lunes, i), d = S.dias[f] || {}, P = d.platos || {}, a = LS.analizarDia(P), fut = f > H;
      const ic = [a.grupos.includes('legumbre') ? '🫘' : '', a.grupos.includes('pescado') ? '🐟' : '', a.verduras.length ? '🥦' + (a.verduras.length > 1 ? a.verduras.length : '') : '', (a.frutas || []).length ? '🍎' : '', a.grupos.includes('procesado') ? '⚠️' : ''].filter(Boolean).join(' ');
      return `<div class="sdia ${fut ? 'fut' : ''} ${f === H ? 'hoy' : ''}"><b>${DIAS[parse(f).getDay()].slice(0, 3)} ${parse(f).getDate()}</b><div class="grow small">${fut ? '<span class="muted">—</span>' : COMIDAS.filter(([k]) => P[k]).map(([k, n]) => `<div><span class="muted">${n}:</span> ${esc(P[k])}</div>`).join('') || '<span class="muted">Sin apuntar</span>'}</div><span class="sico">${ic}</span></div>`;
    }).join('')}<button class="btn soft sm" style="margin-top:8px" data-a="irHoyComida">✍️ Apuntar lo de hoy</button></div>`;
    return h;
  }
  /* ---- Mi plato: raciones con peso y mano, proteína del día y medidas ---- */
  function platoSVG(cls) {
    const T = '#4a3526';
    return `<svg class="platosvg ${cls || ''}" viewBox="0 0 252 200" aria-hidden="true">
      <ellipse cx="112" cy="104" rx="96" ry="88" fill="#f6ecd6" stroke="${T}" stroke-width="2.2"/><ellipse cx="112" cy="104" rx="78" ry="71" fill="#fbf4e4" stroke="${T}" stroke-width="1.2" stroke-dasharray="3 3"/>
      <path d="M112 33 A78 71 0 0 0 112 175 Z" fill="#a9c48a" fill-opacity=".75" stroke="${T}" stroke-width="1.4"/>
      <path d="M112 33 A78 71 0 0 1 190 104 L112 104 Z" fill="#d9a083" fill-opacity=".8" stroke="${T}" stroke-width="1.4"/>
      <path d="M190 104 A78 71 0 0 1 112 175 L112 104 Z" fill="#e2c27a" fill-opacity=".8" stroke="${T}" stroke-width="1.4"/>
      <g font-family="Cardo,serif" fill="${T}" text-anchor="middle"><text x="74" y="98" font-size="15" font-weight="700">½ verdura</text><text x="74" y="115" font-size="11">sin límite</text>
      <text x="146" y="74" font-size="12.5" font-weight="700">¼ proteína</text><text x="146" y="88" font-size="10">⚖️ por peso</text>
      <text x="146" y="134" font-size="12.5" font-weight="700">¼ hidrato</text><text x="146" y="148" font-size="10">✋ a puñados</text></g>
      <g transform="translate(216 30)"><path d="M10 0 C10 0 0 14 0 21 a10 10 0 0 0 20 0 C20 14 10 0 10 0Z" fill="#b5b04a" stroke="${T}" stroke-width="1.6"/><text x="10" y="46" font-family="Cardo,serif" font-size="10" text-anchor="middle" fill="${T}">1 cda</text><text x="10" y="57" font-family="Cardo,serif" font-size="10" text-anchor="middle" fill="${T}">AOVE</text></g>
    </svg>`;
  }
  function medidasPapa() {
    const f = Object.keys(S.dias).sort(), alt = Number(S.config.altura) || 180;
    let p0 = null, p1 = null, c1 = null, fp = null, fc = null;
    f.forEach(k => { const d = S.dias[k]; if (d.peso) { if (p0 == null) p0 = Number(d.peso); p1 = Number(d.peso); fp = k; } if (d.cintura) { c1 = Number(d.cintura); fc = k; } });
    const bL = LS.JUG.mujer ? 23 : 25, bH = LS.JUG.mujer ? 25 : 27, refLo = Math.round(bL * (alt / 100) ** 2), refHi = Math.round(bH * (alt / 100) ** 2);
    return { alt, p0, p1, c1, fp, fc, ratio: c1 ? c1 / alt : null, cmax: Math.round(alt / 2), refLo, refHi, protLo: Math.round(1.1 * refHi / 5) * 5, protHi: Math.round(1.3 * refHi / 5) * 5 };
  }
  function tuPlatoMini() {
    const M = medidasPapa();
    return `<button class="card platomini" data-a="coc" data-c="plato">${platoSVG('mini')}<span class="grow"><b>Tu plato</b><span class="small">Proteína por peso (${esc(LS.racionPor('ave').txt)}), arroz a puñados, aceite con cuchara y medio plato de verdura.</span><span class="small muted">Proteína del día: ${M.protLo}-${M.protHi} g · ${M.c1 ? `cintura ${M.c1} cm (meta &lt; ${M.cmax})` : `meta de cintura: &lt; ${M.cmax} cm`}</span></span>›</button>`;
  }
  function cocinaPlato() {
    const M = medidasPapa(), d = S.dias[hoy()] || {};
    let h = `<div class="card plato"><h2>🍽️ Tu plato</h2>${platoSVG()}
      <p class="small" style="margin-bottom:4px">Sin contar calorías. Cada cosa se mide con lo más cómodo: <b>la proteína por peso</b> (así se compra y se compara en la etiqueta), <b>el arroz y la pasta a puñados</b> (sin sacar la báscula), <b>el aceite con cuchara</b> (es lo que más se cuela) y <b>la verdura, sin medir</b>.</p>
      <p class="small muted" style="margin:0">Cantidades para ti: ${LS.JUG.edad} años, ${M.alt} cm${LS.JUG.mujer ? '' : ', complexión grande'}. Basadas en las raciones de la AESAN, en la parte alta para la proteína y en la media o baja para los hidratos mientras bajas de peso.</p></div>`;
    const grupos = [...new Set(LS.RACIONES.map(r => r.grupo))];
    h += `<details class="card plg" data-ab="pl_rac" ${abre('pl_rac', false)}><summary><h2>⚖️ Tus raciones</h2></summary>${grupos.map(g => `<div class="pasillo">${esc(g)}</div>${LS.RACIONES.filter(r => r.grupo === g).map(r => `<div class="racrow"><span class="re">${r.e}</span><span class="grow"><b>${esc(r.n)}</b><span class="small muted">${r.mano ? esc(r.mano) : ''}${r.aesan ? `${r.mano ? ' · ' : ''}AESAN: ${esc(r.aesan)}` : ''}</span></span><span class="rv"><span class="rm">${LS.MEDIDA_E[r.m]}</span>${esc(r.txt)}${r.cena ? `<small>cena: ${esc(r.cena)}</small>` : ''}</span></div>`).join('')}`).join('')}
      <p class="small muted" style="margin-bottom:0">Pesos en crudo y en limpio, como los da la AESAN. <button class="linkbtn small" data-a="ref" data-id="aesan22">📚 AESAN</button> <button class="linkbtn small" data-a="ref" data-id="manos">📚 Raciones con la mano</button></p></details>`;
    h += `<div class="card accent"><h2>💪 Proteína del día <span class="tag">${M.protLo}-${M.protHi} g</span></h2>
      <p class="small" style="margin-top:-4px">Mientras bajas de peso y haces Forja, algo más de proteína ayuda a conservar el músculo. Repártela: <b>25-35 g en cada comida</b>.</p>
      <div class="protlist">${LS.PROTE_EJ.map(([e, t, g]) => `<div class="pl"><span>${e}</span><span class="grow">${esc(t)}</span><b>≈ ${g} g</b></div>`).join('')}</div>
      <p class="small muted" style="margin-bottom:0">Valores aproximados. <button class="linkbtn small" data-a="ref" data-id="kim16">📚 Proteína y pérdida de peso</button></p></div>`;
    h += `<details class="card plg gold" data-ab="pl_bajar" ${abre('pl_bajar', false)}><summary><h2>📉 Para bajar poco a poco</h2></summary><ul class="lec">
      <li><b>No toques</b> la verdura ni la proteína: son las que sacian y protegen el músculo.</li>
      <li><b>El margen está en 2-3 raciones al día</b> de hidrato o grasa: un puñado de arroz menos, una rebanada de pan menos, la cucharada de aceite medida en vez de a chorro.</li>
      <li><b>Cena con el hidrato en la parte baja</b> (o sin él si la comida fue fuerte).</li>
      <li><b>Frutos secos sí</b>, pero lo que cabe en la palma, no la bolsa.</li>
      <li><b>Si un plato te deja con hambre</b>, repite verdura o añade un yogur, no más pan.</li></ul></details>`;
    const R = M.ratio, zona = R == null ? null : R < 0.5 ? ['verde', 'sin riesgo añadido', 'var(--green)'] : R < 0.6 ? ['ámbar', 'riesgo aumentado', '#b8862b'] : ['roja', 'riesgo alto', 'var(--red)'];
    const pos = R == null ? 0 : Math.max(0, Math.min(100, (R - 0.4) / 0.3 * 100));
    if (!SP.invitado) h += `<details class="card plg" data-ab="pl_med" ${abre('pl_med', false)}><summary><h2>📏 Tus medidas <span class="tag">solo las ves tú</span></h2></summary>
      <p class="small" style="margin-top:-4px">La app no te pide pesarte a diario. Lo que más dice de tu salud es la <b>cintura</b>: menos de la mitad de tu altura, es decir, <b>menos de ${M.cmax} cm</b>.</p>
      <div class="whtr"><div class="zbar"><i class="z1"></i><i class="z2"></i><i class="z3"></i>${R != null ? `<b style="left:${pos}%"></b>` : ''}</div><div class="row small"><span>0,40</span><span class="grow center">0,50</span><span>0,60</span><span>0,70</span></div></div>
      <p class="small">${R != null ? `Cintura ${M.c1} cm / altura ${M.alt} cm = <b style="color:${zona[2]}">${R.toFixed(2).replace('.', ',')}</b>, zona ${zona[0]} (${zona[1]}). ${M.c1 > M.cmax ? `Te quedan ${Math.round(M.c1 - M.cmax)} cm para la meta.` : '¡Meta cumplida!'}` : 'Apunta tu cintura para ver en qué zona estás.'}</p>
      ${M.p0 ? `<p class="small"><b>Primeros hitos</b> desde tu peso de partida (${String(M.p0).replace('.', ',')} kg): −5 % = <b>${(M.p0 * 0.95).toFixed(1).replace('.', ',')} kg</b> · −10 % = <b>${(M.p0 * 0.9).toFixed(1).replace('.', ',')} kg</b>. Con un 5-10 % menos ya mejoran la tensión, los triglicéridos y el colesterol.${M.p1 ? ` Ahora: ${String(M.p1).replace('.', ',')} kg.` : ''}</p>` : ''}
      <p class="small muted">A largo plazo, para tu altura y complexión, una zona razonable está en torno a ${M.refLo}-${M.refHi} kg. Es una orientación: con mucho hueso y músculo, la cintura manda más que la báscula.</p>
      <div class="kmrow"><div><label class="f">Peso hoy (kg)</label><input type="number" step="0.1" inputmode="decimal" data-medida="peso" value="${d.peso || ''}"></div><div><label class="f">Cintura hoy (cm)</label><input type="number" step="0.5" inputmode="decimal" data-medida="cintura" value="${d.cintura || ''}"></div><div><label class="f">Altura (cm)</label><input type="number" step="1" inputmode="numeric" data-cfg="altura" value="${M.alt}"></div></div>
      <p class="small muted" style="margin-bottom:0">Una vez al mes basta, por la mañana. La cintura, entre la última costilla y la cadera, tras soltar el aire. <button class="linkbtn small" data-a="ref" data-id="nice22">📚 NICE</button> <button class="linkbtn small" data-a="ref" data-id="wing11">📚 El 5-10 %</button></p>
      <p class="small muted" style="margin:6px 0 0">No soy tu médico: si tu médico te ha dado otras cifras, mandan las suyas.</p></details>`;
    h += `<details class="card plg" data-ab="pl_super" ${abre('pl_super', false)}><summary><h2>🛒 La Cartera en tu súper</h2></summary><p class="small muted" style="margin-top:-4px">Todo esto lo tienes en Mercadona y en Consum.</p>
      <div class="cambio"><span class="de">🌾 Fibra soluble</span><span class="a">copos de avena · botes de lentejas, garbanzos y alubias · berenjena · manzana</span></div>
      <div class="cambio"><span class="de">🥜 Frutos secos</span><span class="a">nueces y almendras naturales, sin sal</span></div>
      <div class="cambio"><span class="de">🫛 Soja</span><span class="a">bebida de soja 0 % azúcar · tofu · edamame congelado</span></div>
      <div class="cambio"><span class="de">🧪 Esteroles</span><span class="a">opcional: margarina o leche fermentada con esteroles. ${LS.JUG.mujer ? 'Si tomas alguna medicación para el colesterol' : 'Con tu pastilla'}, coméntalo antes con el médico.</span></div>
      <button class="linkbtn small" data-a="leccion" data-l="l11">🎓 Lección: la Cartera ›</button></details>`;
    return h;
  }
  /* ================= NUTRICIÓN ================= */
  function evChip(ev) { const E = LS.EVIDENCIA[ev]; return E ? `<span class="evchip ev-${ev}" title="${esc(E.x)}">${E.e} ${esc(E.n)}</span>` : ''; }
  function papaNutri(C) {
    const sub = ui.nut || 'escudo';
    let h = cabPapa(C, 'cocina');
    const T = [['escudo', '🛡️', 'Escudo'], ['potenciar', '🎯', 'Potenciar'], ['alimentos', '🥫', 'Alimentos'], ['cocinar', '🔥', 'Cocinar'], ['sinergias', '🧩', 'Sinergias'], ['archivo', '🏛️', 'Archivo']];
    h += `<div class="solapas" style="grid-template-columns:repeat(${T.length},1fr)">${T.map(([k, e, n]) => `<button class="${sub === k ? 'on' : ''}" data-a="nut" data-v="${k}"><span>${e}</span>${n}</button>`).join('')}</div>`;
    h += sub === 'alimentos' && ui.ficha ? nutriFicha(ui.ficha) : { escudo: nutriEscudo, sinergias: nutriSinergias, potenciar: nutriPotenciar, alimentos: nutriAlimentos, cocinar: nutriCocinar, archivo: () => archivoHTML('nutri') }[sub]();
    return `<div class="wrap">${h}</div>`;
  }
  /* días de esta semana en los que se cumple cada cosa de la cesta, según lo apuntado en Hoy */
  function cuentaEscudo() {
    const l = lunesDe(hoy()), H = hoy(), r = {}; LS.CESTA.forEach(c => r[c.id] = 0);
    const vcIds = new Set((LS.ALIMENTOS || []).filter(a => (LS.nutVal(a, 'vc') || 0) >= 30).map(a => a.id));
    for (let i = 0; i < 7; i++) {
      const f = addDias(l, i); if (f > H) break;
      const d = S.dias[f] || {}, a = LS.analizarDia(d.platos || {}), ids = a.verduras.concat(a.frutas || []);
      LS.CESTA.forEach(c => { const q = c.cuenta;
        if ((q.g && a.grupos.includes(q.g)) || (q.vc && ids.some(x => vcIds.has(x))) || (q.v && a.verduras.some(x => q.v.includes(x))) || (q.paseo && kmDia(d) > 0)) r[c.id]++; });
    }
    return r;
  }
  function escudoSVG(prog) {
    const n = prog.length, T = '#4a3526', y0 = 18, alto = 132, h = alto / n;
    const bandas = prog.map((p, i) => `<rect x="0" y="${(y0 + i * h).toFixed(1)}" width="${(160 * Math.min(1, p)).toFixed(1)}" height="${(h - 1.2).toFixed(1)}" fill="${['#7f9c5a', '#c9a24b', '#d98b5f', '#7aa0a8', '#9c8bb5', '#b8874f', '#e2c27a'][i % 7]}" fill-opacity=".85"/><rect x="0" y="${(y0 + i * h).toFixed(1)}" width="160" height="${(h - 1.2).toFixed(1)}" fill="none" stroke="${T}" stroke-opacity=".18" stroke-width=".6"/>`).join('');
    return `<svg class="escudosvg" viewBox="0 0 160 170" aria-hidden="true"><defs><clipPath id="clipEsc"><path d="M80 6 L150 22 L150 78 C150 124 118 150 80 164 C42 150 10 124 10 78 L10 22 Z"/></clipPath></defs>
      <path d="M80 6 L150 22 L150 78 C150 124 118 150 80 164 C42 150 10 124 10 78 L10 22 Z" fill="#f6ecd6"/>
      <g clip-path="url(#clipEsc)">${bandas}</g>
      <path d="M80 6 L150 22 L150 78 C150 124 118 150 80 164 C42 150 10 124 10 78 L10 22 Z" fill="none" stroke="${T}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M80 14 L142 28 L142 78 C142 119 113 142 80 155 C47 142 18 119 18 78 L18 28 Z" fill="none" stroke="${T}" stroke-width=".9" stroke-dasharray="3 3"/></svg>`;
  }
  function pctTxt(p) { return p >= 100 ? '100 %+' : `${Math.round(p)} %`; }
  function cantTxt(q, N) { const v = N.dec ? q.toFixed(N.dec).replace('.', ',') : Math.round(q).toLocaleString('es-ES'); return `${v} ${N.u}`; }
  function objNut(k) { return k === 'prot' ? medidasPapa().protLo : LS.NUTRIENTES[k].obj; }
  function fuenteFila(x, N, obj) {
    return `<div class="fuente" data-a="ficha" data-id="${x.a.id}"><span class="fe">${x.a.e}</span><span class="grow"><b>${esc(x.a.n)}</b><small>${esc(x.a.racT)} · ${cantTxt(x.r.q, N)}</small></span><span class="fb"><i style="width:${Math.min(100, x.r.pct).toFixed(0)}%"></i></span><b class="fp">${pctTxt(x.r.pct)}</b></div>`;
  }
  function nutriEscudo() {
    const cnt = cuentaEscudo(), l = lunesDe(hoy()), tengo = (S.config.escudo || {})[l] || {};
    const prog = LS.CESTA.map(c => cnt[c.id] / c.meta), hechos = prog.filter(p => p >= 1).length;
    let h = `<div class="card escudo"><div class="row" style="gap:14px;align-items:center">${escudoSVG(prog)}<div class="grow"><h2 style="margin:0 0 4px">🛡️ Tu escudo</h2>
      <p class="small" style="margin:0 0 6px">Lo que necesitan tus músculos, tendones, rodilla, espalda y huesos, explicado pieza a pieza. Cada franja se llena con lo que apuntas en Hoy.</p>
      <span class="tag ${hechos === LS.CESTA.length ? 'green' : ''}">${hechos}/${LS.CESTA.length} completas</span></div></div>
      <button class="btn soft block" style="margin-top:10px" data-a="irCocina" data-v="diario">📊 Cómo vas esta semana: Cocina › Semana ›</button></div>`;
    h += caminoEscudo(cnt);
    h += `<div class="card"><h2>🧺 Qué comprar para el escudo</h2><p class="small muted" style="margin-top:-4px">Por qué cuenta cada pieza, qué alimentos la cubren y qué recetas la llevan. Marca ✓ lo que ya tienes en casa; el + lo añade a tu lista. Lo que llevas comido esta semana se cuenta en Cocina › Semana.</p>
      ${LS.CESTA.map((c, i) => { const n = cnt[c.id], ok = n >= c.meta;
        return `<details class="cesta" data-ab="ces_${c.id}" ${abre('ces_' + c.id, false)}><summary><span class="ce">${c.e}</span><span class="grow"><b>${esc(c.n)}</b><span class="pips">${Array.from({ length: c.meta }, (_, j) => `<i class="${j < n ? 'on' : ''}" style="${j < n ? `background:${['#7f9c5a', '#c9a24b', '#d98b5f', '#7aa0a8', '#9c8bb5', '#b8874f', '#e2c27a'][i % 7]}` : ''}"></i>`).join('')}</span></span><b class="cv ${ok ? 'ok' : ''}">${n}/${c.meta}</b>${c.compra.length ? `<button class="tengo ${tengo[c.id] ? 'on' : ''}" data-a="escudoTengo" data-id="${c.id}" title="Lo tengo en casa">✓</button>` : ''}</summary>
          <p class="small" style="margin:6px 0">${esc(c.x)}</p>
          <div class="chips" style="margin-bottom:6px">${c.zonas.map(z => { const Z = LS.ZONAS.find(x => x.id === z); return `<span class="tag">${Z.e} ${esc(Z.n.split(',')[0])}</span>`; }).join('')}</div>
          ${c.compra.map(id => { const a = LS.alimento(id); if (!a) return ''; const parts = c.nut.map(k => { const N = LS.NUTRIENTES[k], r = LS.nutRacion(a, k, objNut(k)); return r && r.q > 0 ? `${N.e} ${pctTxt(r.pct)}` : ''; }).filter(Boolean).join(' · ');
            const it = { n: a.n, q: a.racT, pas: { pescado: 'Pescadería', lacteo: 'Lácteos y huevos', fruta: 'Fruta y verdura', verdura: 'Fruta y verdura', legumbre: 'Conservas', fsecos: 'Despensa' }[a.cat] || 'Despensa', o: '🛡️ Escudo' };
            return `<div class="ing small"><span class="iq" data-a="ficha" data-id="${a.id}">${a.e}</span><span class="grow" data-a="ficha" data-id="${a.id}"><b>${esc(a.n)}</b> <span class="muted">· ${esc(a.racT)}</span><br><span class="muted">${parts} de lo que necesitas al día</span></span>${btnMas(it)}</div>`; }).join('')}
          ${c.id !== 'sol' ? `<div class="pasillo" style="margin:8px 0 4px">🍳 Recetas que lo cubren</div><div class="rlist">${LS.recetasCesta(c.id, 3).map(rc => filaReceta(rc)).join('')}</div>` : `<button class="btn soft sm" style="margin-top:6px" data-a="tab" data-t="viaje">🗺️ Ir al Viaje</button>`}
        </details>`; }).join('')}
      <p class="small muted" style="margin:8px 0 0">Los % son de una ración sobre lo que necesitas al día. Datos por 100 g de la tabla Ciqual; cantidades de referencia de la EFSA. <button class="linkbtn small" data-a="ref" data-id="ciqual20">📚 Ciqual</button> <button class="linkbtn small" data-a="ref" data-id="efsaDRV">📚 EFSA</button></p></div>`;
    h += `<div class="pasillo" style="margin:14px 4px 6px">🧭 Por zonas del cuerpo</div>`;
    h += LS.ZONAS.map(Z => `<details class="card zona" data-ab="zona_${Z.id}" ${abre('zona_' + Z.id, false)}><summary><span class="ze">${Z.e}</span><span class="grow"><b>${esc(Z.n)}</b><span class="small muted">${Z.nut.map(k => LS.NUTRIENTES[k].n).join(' · ')}</span></span></summary>
        <p class="small"><b>Lo que más pesa:</b> ${esc(Z.manda)}</p><p class="small">${esc(Z.x)} ${evChip(Z.ev)}</p>
        ${Z.nut.map(k => { const N = LS.NUTRIENTES[k], obj = objNut(k); return `<div class="nutblk"><div class="row"><b class="grow">${N.e} ${esc(N.n)}</b><span class="small muted">${cantTxt(obj, N)} al día</span></div><p class="small muted" style="margin:2px 0 6px">${esc(N.txt)}</p>${LS.topFuentes(k, obj, 5).map(x => fuenteFila(x, N, obj)).join('')}${recetasNutHTML(k, 3)}<p class="small muted" style="margin:4px 0 0">${esc(N.fuente)}.</p></div>`; }).join('')}
        ${Z.id === 'conectivo' ? `<p class="small">🔬 Gelatina + vitamina C antes del ejercicio: en investigación. <button class="linkbtn small" data-a="irNutri" data-v="sinergias">Ver la sinergia ›</button> <button class="linkbtn small" data-a="ref" data-id="vitcTej">📚 Vitamina C y lesiones</button></p>` : ''}
        ${Z.id === 'columna' ? `<p class="small">Tu cintura y tu peso están en <button class="linkbtn small" data-a="irCocina" data-v="plato">Cocina › Mi plato</button>; la fuerza del tronco, en la Forja.</p>` : ''}
      </details>`).join('');
    return h;
  }
  function recetasNutHTML(k, n) {
    const T = LS.nutTodos(), N = T[k], obj = objNut(k), L = LS.recetasPor(k, n);
    if (!L.length) return '';
    return `<div class="recnut"><div class="small muted" style="margin:6px 0 2px">🍳 Recetas que más te dan</div>${L.map(x => `<button class="rnrow" data-a="receta" data-r="${x.rc.id}"><span class="fe">${x.rc.e}</span><span class="grow">${esc(x.rc.n)}<small>${cantTxt(x.q, N)} por plato</small></span><span class="fb"><i style="width:${Math.min(100, x.q / obj * 100).toFixed(0)}%"></i></span><b class="fp">${pctTxt(x.q / obj * 100)}</b></button>`).join('')}</div>`;
  }
  function caminoEscudo(cnt) {
    const B = batchActual(), cob = LS.coberturaPlan(B.plan), D = LS.desayunosEscudo().slice(0, 2);
    const ico = id => LS.CESTA.find(c => c.id === id).e;
    const mejores = LS.BATCH_PLANES.filter(p => p.id !== B.plan.id && (!p.meses || !p.meses.length || p.meses.includes(new Date().getMonth()))).sort((x, y) => LS.coberturaPlan(y).punt - LS.coberturaPlan(x).punt).slice(0, 3);
    const pip = (id, n) => { const m = LS.CESTA.find(c => c.id === id).meta; return `<span class="cpip ${n >= m ? 'ok' : ''}">${ico(id)} ${n}/${m}</span>`; };
    return `<div class="card camino"><h2>🧭 El camino: tres hábitos llenan el escudo</h2>
      <p class="small" style="margin-top:-4px">No hace falta pensar en nutrientes cada día. Con estas tres costumbres, seis de las siete franjas se llenan casi solas.</p>
      <div class="paso"><div class="pn">1</div><div class="grow"><b>Un desayuno escudo cada día</b><p class="small muted">Lácteo + fruta con vitamina C + frutos secos. Ya tienes recetas que lo cumplen:</p>
        <div class="rlist">${D.map(x => filaReceta(x.rc, 'llena ' + ['lacteo', 'vitc', 'fsecos'].filter(id => x.s.has(id)).map(ico).join(' '))).join('')}</div></div></div>
      <div class="paso"><div class="pn">2</div><div class="grow"><b>El batch del domingo</b><p class="small muted">Tu plan «${esc(B.plan.n)}» trae en la semana:</p>
        <div class="row wrapr" style="gap:6px;margin-bottom:6px">${cob.claves.map(id => pip(id, cob.cnt[id])).join('')}${cob.cnt.vitc ? pip('vitc', cob.cnt.vitc) : ''}</div>
        ${cob.punt >= 3 ? '<p class="small">✓ Este plan llena el pescado azul, la legumbre y la hoja verde.</p>' : `<p class="small">Planes de temporada que lo llenan mejor:</p>${mejores.map(p => { const c = LS.coberturaPlan(p); return `<div class="planmini"><span class="rvin" style="--rc:${LS.tonoCuaderno(p.color)}"><span>${p.e}</span></span><span class="grow"><b>${esc(p.n)}</b><span class="row wrapr" style="gap:4px">${c.claves.map(id => pip(id, c.cnt[id])).join('')}</span></span><button class="btn soft sm" data-a="batchPlan" data-p="${p.id}">Usar</button></div>`; }).join('')}`}
        <button class="linkbtn small" data-a="irCocina" data-v="batch">🥡 Ver el plan en Cocina ›</button></div></div>
      <div class="paso"><div class="pn">3</div><div class="grow"><b>Un paseo de día</b><p class="small muted">Para la vitamina D. Los kilómetros del Viaje cuentan.</p><div class="row wrapr" style="gap:6px">${pip('sol', cnt.sol)}<button class="linkbtn small" data-a="tab" data-t="viaje">🗺️ Al Viaje ›</button></div></div></div>
      <p class="small muted" style="margin:6px 0 0">¿Quieres reforzar algo concreto, como el omega‑3 o la vitamina C? Mira la solapa <button class="linkbtn small" data-a="nut" data-v="potenciar">🎯 Potenciar</button>.</p></div>`;
  }
  function platoEscudoHTML(rc) {
    const P = LS.perfilReceta(rc), p = P.p, ces = [...LS.cestaReceta(rc)];
    const ks = ['prot', 'o3', 'vd', 'ca', 'vc', 'vk', 'mg', 'fib', 'k'];
    const filas = ks.map(k => { const N = LS.NUTRIENTES[k], obj = objNut(k); return { k, N, q: p[k] || 0, pct: (p[k] || 0) / obj * 100 }; }).filter(x => x.pct >= 1).sort((a, b) => b.pct - a.pct);
    return `<div class="card platoesc"><h2>🛡️ Lo que te da este plato</h2>
      ${ces.length ? `<div class="row wrapr" style="gap:6px;margin:-4px 0 8px">${ces.map(id => { const c = LS.CESTA.find(x => x.id === id); return `<span class="cpip ok">${c.e} ${esc(c.n.split(' (')[0])}</span>`; }).join('')}</div>` : ''}
      ${filas.map(x => `<div class="fuente"><span class="fe">${x.N.e}</span><span class="grow"><b>${esc(x.N.n)}</b><small>${cantTxt(x.q, x.N)} por plato</small></span><span class="fb"><i style="width:${Math.min(100, x.pct).toFixed(0)}%"></i></span><b class="fp">${pctTxt(x.pct)}</b></div>`).join('')}
      <p class="small muted" style="margin:6px 0 0">% de lo que necesitas al día, por plato. Calculado con los ingredientes y la tabla Ciqual, sin contar lo que se pierde al cocinar (mira <button class="linkbtn small" data-a="irNutriRet" data-v="otras">🔥 Cocinar sin perder</button>). ≈ ${Math.round(p.kcal)} kcal por plato, solo como dato.${P.sin.length ? ` Sin datos para: ${esc(P.sin.join(', '))}.` : ''}</p>
      <div class="row wrapr small" style="gap:6px;margin-top:4px">${P.ali.filter((x, i, a) => a.findIndex(y => y.a.id === x.a.id) === i).slice(0, 8).map(x => `<button class="chip" data-a="ficha" data-id="${x.a.id}">${x.a.e} ${esc(x.a.n)}</button>`).join('')}</div></div>`;
  }
  function nutriPotenciar() {
    const T = LS.NUTRIENTES, k = ui.pot || 'o3', N = T[k], obj = objNut(k);
    let h = `<div class="card"><h2>🎯 ¿Qué quieres reforzar?</h2><div class="potgrid">${Object.entries(T).map(([kk, x]) => `<button class="${kk === k ? 'on' : ''}" data-a="potNut" data-v="${kk}"><span>${x.e}</span>${esc(x.n.replace('Omega‑3 EPA + DHA', 'Omega‑3'))}</button>`).join('')}</div></div>`;
    const zonas = LS.ZONAS.filter(z => z.nut.includes(k)).map(z => `${z.e} ${esc(z.n.split(',')[0])}`).join(' · ');
    h += `<div class="card accent"><h2>${N.e} ${esc(N.n)} <span class="tag">${cantTxt(obj, N)} al día</span></h2><p class="small" style="margin-top:-4px">${esc(N.txt)}</p>${zonas ? `<p class="small muted">Protege: ${zonas}</p>` : ''}<p class="small muted" style="margin:0">${esc(N.fuente)}.</p>
      ${k === 'o3' ? `<p class="small" style="margin:8px 0 0">💡 Una sola ración de pescado azul suele cubrir varios días: con <b>2 a la semana</b> llegas de sobra a la media diaria.</p>` : ''}
      ${k === 'vd' ? `<p class="small" style="margin:8px 0 0">💡 Con la comida es difícil llegar: la mayor parte se fabrica con el sol. Pescado azul 2-3 veces y huevos ayudan; en invierno, si te preocupa, pídela en la analítica.</p>` : ''}
      ${k === 'vc' ? `<p class="small" style="margin:8px 0 0">💡 Se pierde con el calor y el agua: crudo o poco cocinado. Un kiwi o medio pimiento rojo crudo ya cubren el día.</p>` : ''}
      ${k === 'ca' ? `<p class="small" style="margin:8px 0 0">💡 Lácteos y sardinas en lata con espina son lo más fácil. El calcio de espinacas y acelgas apenas se absorbe.</p>` : ''}</div>`;
    const R = LS.recetasPor(k, 8);
    h += `<div class="card"><h2>🍳 Recetas que más te dan <span class="tag">por plato</span></h2>${R.map(x => `<button class="rnrow big" data-a="receta" data-r="${x.rc.id}"><span class="rvin" style="--rc:${LS.tonoCuaderno(x.rc.color)}"><span>${x.rc.e}</span></span><span class="grow"><b>${esc(x.rc.n)}</b><small>${cantTxt(x.q, N)} · ⏱ ${x.rc.min}′ · ${esc(LS.TIPOS_RECETA[x.rc.tipo])}</small></span><span class="fb"><i style="width:${Math.min(100, x.q / obj * 100).toFixed(0)}%"></i></span><b class="fp">${pctTxt(x.q / obj * 100)}</b></button>`).join('')}</div>`;
    h += `<div class="card"><h2>🥫 Alimentos que más te dan <span class="tag">por ración</span></h2>${LS.topFuentes(k, obj, 8).map(x => fuenteFila(x, N, obj)).join('')}</div>`;
    const S2 = { o3: ['omega3', 'vitd_calcio'], vd: ['vitd_calcio'], ca: ['vitd_calcio', 'espinaca_calcio'], vc: ['vitc_hierro', 'colageno'], fib: ['fibra_soluble', 'remojo'], prot: ['proteina_musculo', 'legumbre_cereal'], vk: ['liposolubles'], mg: ['grasa_buena'], k: ['potasio'] }[k] || [];
    if (S2.length) h += `<div class="card purple"><h2>🧩 Para aprovecharlo mejor</h2>${S2.map(id => LS.SINERGIAS[id]).filter(Boolean).map(s => `<div class="sin"><span class="se">${s.e}</span><div><b>${esc(s.t)}</b> ${evChip(s.ev)}<p>${LS.linkify(esc(s.x))}</p></div></div>`).join('')}</div>`;
    return h;
  }
  function nutriAlimentos() {
    const cat = ui.alimCat;
    let h = `<input type="search" data-buscaal="1" value="${esc(ui.buscaAl || '')}" placeholder="Busca un alimento: caballa, kiwi, lentejas…" style="margin-bottom:10px">`;
    h += `<div class="chips hscroll" style="margin:0 0 10px">${LS.CAT_ALIM.filter(([k]) => LS.ALIMENTOS.some(a => a.cat === k)).map(([k, e, n]) => `<button class="chip ${cat === k ? 'on' : ''}" data-a="alimCat" data-v="${k}">${e} ${esc(n)}</button>`).join('')}</div>`;
    h += `<div id="aliLista">${listaAlimentosHTML()}</div>`;
    h += `<p class="small muted" style="margin-top:12px">Datos por 100 g de la tabla Ciqual 2020 (Anses). <button class="linkbtn small" data-a="ref" data-id="ciqual20">📚 Ciqual</button></p>`;
    return h;
  }
  function listaAlimentosHTML() {
    const q = LS.norm(ui.buscaAl || '').trim(), cat = ui.alimCat;
    const L = LS.ALIMENTOS.filter(a => (!q || LS.norm(a.n).includes(q)) && (!cat || a.cat === cat));
    let h = '';
    LS.CAT_ALIM.forEach(([k, e, n]) => { const G = L.filter(a => a.cat === k); if (!G.length) return;
      h += `<details class="alcat" data-ab="al_${k}" ${(q || cat) ? 'open' : abre('al_' + k, false)}><summary class="pasillo" style="margin:10px 4px 6px">${e} ${esc(n)} <span class="muted">· ${G.length}</span></summary><div class="aligrid">${G.map(a => { const top = destacados(a, 1)[0]; return `<button class="alim" data-a="ficha" data-id="${a.id}"><span class="ae">${a.e}</span><b>${esc(a.n)}</b>${top ? `<small>${top.N.e} ${pctTxt(top.pct)} ${esc(top.N.n.replace('Omega‑3 EPA + DHA', 'omega‑3').replace('Vitamina ', 'vit. '))}</small>` : ''}</button>`; }).join('')}</div></details>`; });
    if (!L.length) h += '<p class="small muted center">Ningún alimento con ese nombre.</p>';
    return h;
  }
  function destacados(a, n) {
    const T = LS.nutTodos();
    return Object.entries(T).map(([k, N]) => { const obj = k === 'prot' ? objNut('prot') : N.obj, r = LS.nutRacion(a, k, obj); return r && r.q > 0 ? { k, N, q: r.q, pct: r.pct } : null; })
      .filter(x => x && x.pct >= 5).sort((x, y) => y.pct - x.pct).slice(0, n || 6);
  }
  function fmtN(v, dec) { if (v == null) return '—'; if (v < 0) return '< ' + String(-v).replace('.', ','); return (dec ? v.toFixed(dec) : Math.round(v)).toString().replace('.', ','); }
  function nutriFicha(id) {
    const a = LS.alimento(id); if (!a) return '<p>No encontrado.</p>';
    const d = a.d, X = Object.assign({}, LS.FICHA_CAT[a.cat] || {}), O = LS.FICHA_TXT[a.id] || {};
    const hv = LS.VERDURAS.find(v => v.id === a.id) || (LS.FRUTAS || []).find(v => v.id === a.id);
    if (hv) { if (hv.cocina) X.prep = hv.cocina; if (hv.combina) X.comb = hv.combina; }
    Object.assign(X, O);
    const r = a.rac / 100, kc = d.kcal;
    const fila = (n, k, u, dec, sub) => `<tr${sub ? ' class="sub"' : ''}><td>${n}</td><td>${fmtN(d[k], dec)} ${u}</td><td>${d[k] == null ? '—' : d[k] < 0 ? '—' : fmtN(d[k] * r, dec) + ' ' + u}</td></tr>`;
    const o3 = LS.nutVal(a, 'o3'), Dst = destacados(a, 6), Sg = LS.sinergiasAlimento(a), Rc = LS.recetasConAlimento(a.id).slice(0, 6);
    const ces = LS.CESTA.filter(c => c.compra.includes(a.id) || (c.id === 'vitc' && (LS.nutVal(a, 'vc') || 0) >= 30) || (c.id === 'azul' && ['salmon', 'sardina', 'sardinaL', 'caballa', 'boqueron', 'jurel', 'bonito', 'atunL'].includes(a.id)) || (c.id === 'legumbre' && a.cat === 'legumbre') || (c.id === 'fsecos' && a.cat === 'fsecos') || (c.id === 'lacteo' && a.cat === 'lacteo') || (c.id === 'hoja' && c.cuenta.v.includes(a.id)));
    const it = { n: a.n, q: a.racT, pas: { pescado: 'Pescadería', lacteo: 'Lácteos y huevos', huevo: 'Lácteos y huevos', fruta: 'Fruta y verdura', verdura: 'Fruta y verdura', legumbre: 'Conservas', fsecos: 'Despensa', carne: 'Carne', hidrato: 'Despensa', grasa: 'Despensa', proteina: 'Refrigerados' }[a.cat] || 'Despensa', o: '🥫 Fichas' };
    let h = `<button class="btn ghost sm" data-a="ficha" data-id="" style="margin-bottom:10px">‹ Alimentos</button>`;
    h += `<div class="card ficha"><div class="row" style="gap:12px"><span class="rvin grande"><span>${a.e}</span></span><div class="grow"><h1 style="margin:0;font-size:22px">${esc(a.n)}</h1><div class="small muted">${esc(a.est)} · ración: ${esc(a.racT)} (${a.rac} g)</div></div>${btnMas(it)}</div>
      ${kc != null ? `<div class="kcalinfo">≈ ${fmtN(kc)} kcal por 100 g · ≈ ${fmtN(kc * r)} por ración${a.kc ? ' <span title="Calculadas con los factores del Reglamento UE 1169/2011">(calculadas)</span>' : ''} <span class="muted">· solo como dato, la app no las suma</span></div>` : ''}
      ${X.aviso ? `<div class="aviso">⚠️ ${esc(X.aviso)}</div>` : ''}
      ${ces.length ? `<div class="row wrapr" style="gap:6px;margin-top:8px">${ces.map(c => `<span class="cpip ok">${c.e} ${esc(c.n.split(' (')[0])}</span>`).join('')}</div>` : ''}</div>`;
    if (Dst.length) h += `<div class="card"><h2>⭐ Lo que más te aporta <span class="tag">por ración</span></h2>${Dst.map(x => `<div class="fuente"><span class="fe">${x.N.e}</span><span class="grow"><b>${esc(x.N.n)}</b><small>${cantTxt(x.q, x.N)} de ${cantTxt(x.k === 'prot' ? objNut('prot') : x.N.obj, x.N)} al día</small></span><span class="fb"><i style="width:${Math.min(100, x.pct).toFixed(0)}%"></i></span><b class="fp">${pctTxt(x.pct)}</b></div>`).join('')}</div>`;
    h += `<div class="card"><h2>📋 Composición</h2><table class="comp"><tr><th></th><th>100 g</th><th>Ración</th></tr>
      ${fila('Proteína', 'prot', 'g', 1)}${fila('Hidratos', 'hc', 'g', 1)}${fila('· azúcares', 'azu', 'g', 1, 1)}${fila('Fibra', 'fib', 'g', 1)}${fila('Grasa', 'gra', 'g', 1)}${fila('· saturada', 'sat', 'g', 1, 1)}${fila('· monoinsaturada', 'mono', 'g', 1, 1)}${fila('· poliinsaturada', 'poly', 'g', 1, 1)}
      <tr class="sub"><td>· omega‑3 EPA + DHA</td><td>${o3 == null ? '—' : fmtN(o3)} mg</td><td>${o3 == null ? '—' : fmtN(o3 * r)} mg</td></tr>${fila('· omega‑3 vegetal (ALA)', 'ala', 'g', 2, 1)}
      ${fila('Colesterol', 'col', 'mg', 0)}${fila('Sal', 'sal', 'g', 2)}</table>
      <details class="mini"><summary class="small">Vitaminas y minerales por 100 g</summary><table class="comp">${[['Calcio', 'ca', 'mg'], ['Hierro', 'fe', 'mg', 1], ['Magnesio', 'mg', 'mg'], ['Potasio', 'k', 'mg'], ['Zinc', 'zn', 'mg', 1], ['Selenio', 'se', 'µg'], ['Yodo', 'iod', 'µg'], ['Vitamina C', 'vc', 'mg', 1], ['Vitamina D', 'vd', 'µg', 1], ['Vitamina E', 've', 'mg', 1], ['Vitamina K', 'vk', 'µg'], ['Folatos', 'b9', 'µg'], ['Vitamina B12', 'b12', 'µg', 1], ['Betacaroteno', 'bcar', 'µg']].map(([n, k, u, dc]) => `<tr><td>${n}</td><td colspan="2">${fmtN(d[k], dc)} ${d[k] == null ? '' : u}</td></tr>`).join('')}</table></details></div>`;
    h += `<div class="card"><h2>🍳 Cómo trabajarlo</h2>${X.prep ? `<div class="sin"><span class="se">🔪</span><div><b>Preparación</b><p>${LS.linkify(esc(X.prep))}</p></div></div>` : ''}${X.comb ? `<div class="sin"><span class="se">🤝</span><div><b>Combinación</b><p>${LS.linkify(esc(X.comb))}</p></div></div>` : ''}${X.evita ? `<div class="sin"><span class="se">🚫</span><div><b>Mejor evitar</b><p>${LS.linkify(esc(X.evita))}</p></div></div>` : ''}</div>`;
    const GR = LS.grupoRet(a.id);
    if (GR) h += `<div class="card"><h2>🔥 Cómo conservar más <span class="tag">${esc(GR.n.split(' (')[0].toLowerCase())}</span></h2>${retTabla(GR, 5)}<p class="small muted" style="margin:6px 0 0">${esc(GR.nota)}</p><button class="linkbtn small" data-a="irNutriRet" data-v="${GR.id}">🔥 Ver todos los métodos ›</button></div>`;
    if (Sg.length) h += `<div class="card purple"><h2>🧩 Sinergias</h2>${Sg.map(s => `<div class="sin"><span class="se">${s.e}</span><div><b>${esc(s.t)}</b> ${evChip(s.ev)}<p>${LS.linkify(esc(s.x))}</p></div></div>`).join('')}</div>`;
    if (Rc.length) h += `<div class="card"><h2>📖 En tus recetas <span class="tag">${LS.recetasConAlimento(a.id).length}</span></h2><div class="rlist">${Rc.map(rc => filaReceta(rc)).join('')}</div></div>`;
    h += `<p class="small muted" style="margin:4px 4px 12px">Fuente: tabla Ciqual 2020 (Anses), código ${a.cod}, «${esc(a.ciq.replace(' -> ARCHIVE', ''))}».${a.fb.length ? ' Algunos valores se completaron con una variante del mismo alimento.' : ''} «< x» significa por debajo de lo que se puede medir. <button class="linkbtn small" data-a="ref" data-id="ciqual20">📚 Ciqual</button></p>`;
    return h;
  }
  function retColor(v) { return v >= 90 ? 'r1' : v >= 80 ? 'r2' : v >= 70 ? 'r3' : v >= 55 ? 'r4' : 'r5'; }
  function retTabla(G, max) {
    const ms = max ? G.met.filter(m => !/Recalent|congelad/i.test(m.m)).slice().sort((x, y) => sumRet(y, G) - sumRet(x, G)).slice(0, max) : G.met;
    const best = {}; G.nut.forEach(k => best[k] = Math.max(...G.met.filter(m => !/Recalent/i.test(m.m)).map(m => m.f[k] || 0)));
    return `<div class="rettab" style="--n:${G.nut.length}"><div class="rh"><span></span>${G.nut.map(k => `<b title="${esc(LS.NUT_RET[k][0])}">${LS.NUT_RET[k][1]}<small>${esc(LS.NUT_RET[k][0].replace('Vitamina ', 'Vit. '))}</small></b>`).join('')}</div>
      ${ms.map(m => `<div class="rr${/Recalent/i.test(m.m) ? ' recal' : ''}"><span class="rm">${esc(m.m)}</span>${G.nut.map(k => { const v = m.f[k]; return v == null ? '<i>—</i>' : `<i class="${retColor(v)}">${v}${v === best[k] && !/Recalent/i.test(m.m) ? '★' : ''}</i>`; }).join('')}</div>`).join('')}</div>`;
  }
  function sumRet(m, G) { return G.nut.reduce((s, k) => s + (m.f[k] || 0), 0); }
  function nutriCocinar() {
    const gid = ui.retG || 'otras', G = LS.RETENCION.find(g => g.id === gid) || LS.RETENCION[0];
    let h = `<div class="card accent"><h2>🔥 Cocinar sin perder</h2><p class="small" style="margin-top:-4px">Cuánto queda de cada vitamina y mineral según cómo cocines, frente al alimento crudo. Datos de la tabla de retención del USDA. ★ = el método que más conserva ese nutriente.</p>
      <div class="row small wrapr" style="gap:5px"><span class="leg r1">90-100 %</span><span class="leg r2">80-89</span><span class="leg r3">70-79</span><span class="leg r4">55-69</span><span class="leg r5">&lt; 55</span></div></div>`;
    h += `<div class="card"><h2>📜 Las reglas que salen de los datos</h2>${LS.REGLAS_COCCION.map(r => `<div class="sin"><span class="se">${r.e}</span><div><b>${esc(r.t)}</b><p>${LS.linkify(esc(r.x))} ${r.ref ? `<button class="linkbtn small" data-a="ref" data-id="${r.ref}">📚</button>` : ''}</p></div></div>`).join('')}</div>`;
    h += `<div class="card"><h2>🍳 Por tipo de alimento</h2><div class="retgrid">${LS.RETENCION.map(g => `<button class="${g.id === G.id ? 'on' : ''}" data-a="retG" data-v="${g.id}"><span>${g.e}</span>${esc(g.n.split(' (')[0])}</button>`).join('')}</div>
      <h3 style="margin:12px 0 6px">${G.e} ${esc(G.n)}</h3>${retTabla(G)}
      <p class="small" style="margin:8px 0 4px">${esc(G.nota)}</p>
      <div class="row wrapr small" style="gap:5px">${G.ali.map(id => LS.alimento(id)).filter(Boolean).map(a => `<button class="chip" data-a="ficha" data-id="${a.id}">${a.e} ${esc(a.n)}</button>`).join('')}</div>
      <p class="small muted" style="margin:8px 0 0">«Recalentado» se mide sobre lo ya cocinado. Son valores medios del USDA: cada pieza y cada cocina varían. <button class="linkbtn small" data-a="ref" data-id="usda07">📚 USDA</button></p></div>`;
    return h;
  }
  function nutriSinergias() {
    const L = Object.values(LS.SINERGIAS), f = ui.sinEv;
    let h = `<div class="card"><h2>🧩 Sinergias y su evidencia</h2><p class="small" style="margin-top:-4px">No todas las combinaciones valen lo mismo. Cada una lleva su etiqueta: si mejora la salud de verdad, si solo se absorbe mejor, si se complementan, si aún está en estudio… o si es un mito.</p>
      <div class="evfiltros">${LS.SIN_ORDEN.map(k => { const E = LS.EVIDENCIA[k], n = L.filter(s => s.ev === k).length; return n ? `<button class="${f === k ? 'on' : ''}" data-a="sinEv" data-v="${k}"><span>${E.e}</span>${esc(E.n)}<small>${n}</small></button>` : ''; }).join('')}</div></div>`;
    LS.SIN_ORDEN.filter(k => !f || f === k).forEach(k => {
      const E = LS.EVIDENCIA[k], G = L.filter(s => s.ev === k); if (!G.length) return;
      h += `<div class="pasillo" style="margin:14px 4px 4px">${E.e} ${esc(E.n)}</div><p class="small muted" style="margin:0 4px 8px">${esc(E.x)}</p>`;
      h += G.map(s => { const rs = LS.RECETAS.filter(rc => (rc.sin || []).includes(s.id)).slice(0, 3);
        return `<div class="card sinc ev-${k}"><div class="row"><span class="se">${s.e}</span><b class="grow">${esc(s.t)}</b></div><p class="small">${LS.linkify(esc(s.x))}</p>${s.nota ? `<p class="small muted">${esc(s.nota)}</p>` : ''}
          <div class="row small wrapr" style="gap:6px">${rs.map(rc => `<button class="chip" data-a="receta" data-r="${rc.id}">${rc.e} ${esc(rc.n)}</button>`).join('')}${s.ref ? `<button class="linkbtn small" data-a="ref" data-id="${s.ref}">📚 fuente</button>` : ''}</div></div>`; }).join('');
    });
    return h;
  }
  function cocinaVerduras() {
    const H = hoy(), A30 = analisis(addDias(H, -29), H), A7 = analisis(addDias(H, -6), H);
    const prob = verdurasProbadas(), mes = new Date().getMonth();
    const vt = ui.vtab || 'verduras', esF = vt === 'frutas', LIST = esF ? LS.FRUTAS : LS.VERDURAS, C30 = esF ? A30.frut : A30.verd, C7 = esF ? A7.frut : A7.verd;
    let h = `<div class="tabs2" style="margin-bottom:12px"><button class="${!esF ? 'on' : ''}" data-a="vtab" data-v="verduras">🥦 Verduras (${LS.VERDURAS.length})</button><button class="${esF ? 'on' : ''}" data-a="vtab" data-v="frutas">🍊 Frutas (${LS.FRUTAS.length})</button></div>`;
    const ord = LIST.slice().sort((a, b) => (b.temp.includes(mes) && b.temp.length < 12) - (a.temp.includes(mes) && a.temp.length < 12) || a.n.localeCompare(b.n));
    h += `<div class="card"><h2>📚 Fichas de ${esF ? 'frutas' : 'verduras'}</h2>
      <div class="leyenda small"><span><i class="lg ${esF ? 'f' : 'v'}"></i>de temporada en ${MESES[mes]}</span><span><i class="lg t"></i>todo el año</span><span><i class="lg n"></i>fuera de temporada</span><span>✓ ya probada</span></div>
      <div class="vgrid">${ord.map(v => { const t = v.temp.length === 12 ? 't' : v.temp.includes(mes) ? (esF ? 'f' : 'v') : 'n'; return `<button class="vcard s${t} ${prob.has(v.id) ? 'ok' : ''}" data-a="verdura" data-v="${v.id}"><span class="ve">${v.e}</span><span>${esc(v.n)}</span>${prob.has(v.id) ? '<span class="vok">✓</span>' : ''}</button>`; }).join('')}</div>
      ${!esF ? '<p class="small muted" style="margin-bottom:0">Lechuga, rúcula, canónigos, escarola y endibia están juntas en «Lechuga y hojas verdes».</p>' : ''}</div>`;
    const top = Object.entries(C30).sort((a, b) => b[1] - a[1]), max = top.length ? top[0][1] : 1;
    h += `<div class="card"><h2>📈 Las que más comes <span class="tag">30 días</span></h2>${top.length ? top.slice(0, 10).map(([id, n]) => { const v = LS.fichaAlimento(id); return `<div class="barra" data-a="verdura" data-v="${id}"><span class="bn">${v.e} ${esc(v.n)}</span><span class="bb"><i style="width:${(n / max * 100).toFixed(0)}%"></i></span><b>${n}</b></div>`; }).join('') : `<p class="small muted">Cuando apuntes tus platos, aquí verás qué ${esF ? 'frutas' : 'verduras'} comes más. Se detectan solas a partir de lo que escribes.</p>`}</div>`;
    const nProb = LIST.filter(v => prob.has(v.id)).length, niveles = [[5, '🌱 Brote'], [10, '🌿 Hortelano'], [15, '🧺 Recolector'], [20, '🏅 Maestro huertano'], [LIST.length, '👑 Colección completa']];
    const nv = niveles.filter(([m]) => nProb >= m).slice(-1)[0], sig = niveles.find(([m]) => nProb < m);
    h += `<div class="card accent"><h2>🏆 Tu colección</h2><div class="row"><div class="big">${nProb}</div><div class="grow small">de ${LIST.length} ${esF ? 'frutas' : 'verduras'} probadas desde que empezaste.<br><b>${Object.keys(C7).length}</b> distintas esta semana.<br>${nv ? `Rango: <b>${nv[1]}</b>` : 'Aún sin rango'}${sig ? ` · siguiente: ${sig[1]} con ${sig[0]}` : ''}</div></div>
      <div class="progress" style="margin-top:8px"><i style="width:${(nProb / LIST.length * 100).toFixed(0)}%"></i></div></div>`;
    const tempNo = LIST.filter(v => v.temp.includes(mes) && v.temp.length < 12 && !C30[v.id] && v.id !== 'pomelo');
    if (tempNo.length) h += `<div class="card gold"><h2>🌱 De temporada y no la has comido este mes</h2><div class="chips">${tempNo.map(v => `<button class="chip" data-a="verdura" data-v="${v.id}">${v.e} ${esc(v.n)}</button>`).join('')}</div></div>`;
    return h;
  }
  function planPorId(id) {
    if (id === 'custom') {
      const ids = ((S.config.batchCustom || {}).elab || []).filter(x => LS.BATCH_ELAB[x]);
      return { id: 'custom', n: 'Mi batch', e: '🧩', color: '#5a4fcf', meses: [], tags: [], resumen: ids.length ? 'Tu propia combinación: ' + ids.length + ' elaboraciones elegidas por ti.' : 'Elige tus elaboraciones abajo.', elab: ids, semana: null, frescos: [], sin: [] };
    }
    return LS.BATCH_PLANES.find(x => x.id === id);
  }
  function batchActual() {
    const dom = LS.domingoBatch(hoy());
    const reg = (S.config.batch || {})[dom] || {};
    const plan = (reg.plan && planPorId(reg.plan)) || LS.planSugerido(dom);
    return { dom, plan, hecho: !!reg.hecho, elegido: !!reg.plan };
  }
  function batchSemanaEnCurso() {
    const H = hoy(), dow = parse(H).getDay();
    if (dow === 0 || dow === 6) return null;
    const dom = addDias(H, -dow), reg = (S.config.batch || {})[dom];
    if (!reg || !reg.hecho) return null;
    const plan = planPorId(reg.plan);
    return plan && plan.semana ? { plan, dia: plan.semana[dow - 1] } : null;
  }
  /* ---- lista de la compra unificada ---- */
  function compraObj() { const c = S.config.compra || {}; return { recetas: c.recetas || [], tachados: c.tachados || [], extra: c.extra || [] }; }
  function compraItems() {
    const c = compraObj(), items = {};
    const add = (q, n, pas, o) => { const k = LS.norm(n); if (!items[k]) items[k] = { n, pas, q: [], o: new Set() }; if (q) items[k].q.push(q); if (o) items[k].o.add(o); };
    c.recetas.forEach(id => { const rc = LS.RECETAS.find(x => x.id === id); if (rc) rc.ing.forEach(([q, n, pas]) => add(q, n, pas, rc.n)); });
    c.extra.forEach(x => add(x.q, x.n, x.pas, x.o));
    return Object.values(items);
  }
  function compraPendientes() { const t = compraObj().tachados; return compraItems().filter(i => !t.includes(i.n)).length; }
  function enCompra(n, o) { return compraObj().extra.some(x => x.n === n && x.o === o); }
  function itemsPlan(p) {
    const l = [];
    p.elab.forEach(id => { const e = LS.BATCH_ELAB[id]; if (e) e.ing.forEach(([q, n, pas]) => l.push({ q, n, pas, o: '🥡 ' + p.n })); });
    (p.frescos || []).forEach(([q, n, pas]) => l.push({ q: q + ' (semana)', n, pas, o: '🥡 ' + p.n }));
    return l;
  }
  function btnMas(i) {
    const ya = enCompra(i.n, i.o);
    return `<button class="mas ${ya ? 'on' : ''}" title="${ya ? 'Quitar de' : 'Añadir a'} la lista" data-a="compraAdd" data-n="${esc(i.n)}" data-q="${esc(i.q || '')}" data-pas="${esc(i.pas)}" data-o="${esc(i.o)}">${ya ? '✓' : '+'}</button>`;
  }
  function botonLista() {
    const n = compraPendientes();
    return `<button class="btn ghost sm listabtn" data-a="modal" data-m="compra">🛒 Lista${n ? ` <span class="badge">${n}</span>` : ''}</button>`;
  }
  /* ---- temporada en color ---- */
  const FRUTA_E = { naranja: '🍊', mandarina: '🍊', kiwi: '🥝', pomelo: '🍊', manzana: '🍎', pera: '🍐', limon: '🍋', limón: '🍋', fresa: '🍓', fresas: '🍓', cereza: '🍒', cerezas: '🍒', melocoton: '🍑', melocotón: '🍑', albaricoque: '🍑', nectarina: '🍑', melon: '🍈', melón: '🍈', sandia: '🍉', sandía: '🍉', uva: '🍇', uvas: '🍇', higo: '🫐', higos: '🫐', ciruela: '🫐', ciruelas: '🫐', platano: '🍌', plátano: '🍌', granada: '🔴', caqui: '🟠', chirimoya: '🍏', nispero: '🟡', níspero: '🟡', aguacate: '🥑', frambuesa: '🍓', moras: '🫐', piña: '🍍' };
  function tiraTemporada(compacta) {
    const mes = new Date().getMonth(), t = LS.TEMPORADA[mes];
    const vs = t.v.split(',').map(s => s.trim()).filter(Boolean), fs = t.f.split(',').map(s => s.trim()).filter(Boolean);
    const vv = vs.map(n => { const k = LS.norm(n); let v = null, mejor = 0; LS.VERDURAS.forEach(x => [].concat(x.kw).forEach(w => { w = LS.norm(w); if (k.includes(w) && w.length > mejor) { mejor = w.length; v = x; } })); return { n, v }; });
    const chV = vv.map(({ n, v }) => v ? `<button class="tchip v" data-a="verdura" data-v="${v.id}"><span>${v.e}</span>${esc(n)}</button>` : `<span class="tchip v">🥬 ${esc(n)}</span>`).join('');
    const chF = fs.map(n => { const k = LS.norm(n); let fr = null, mj = 0; LS.FRUTAS.forEach(x => x.kw.concat([LS.norm(x.n)]).forEach(w => { w = LS.norm(w); if (w && k.includes(w) && w.length > mj) { mj = w.length; fr = x; } })); return fr ? `<button class="tchip f" data-a="verdura" data-v="${fr.id}"><span>${fr.e}</span>${esc(n)}</button>` : `<span class="tchip f"><span>${FRUTA_E[k] || '🍏'}</span>${esc(n)}</span>`; }).join('');
    return `<div class="temporada ${compacta ? 'compacta' : ''}"><div class="th"><b>🌱 De temporada en ${MESES[mes]}</b><span class="small">más sabor, mejor precio</span></div><div class="tscroll">${chV}${chF}</div></div>`;
  }
  function cocinaBatch() {
    if (ui.bcrear) return batchCreador();
    const B = batchActual(), p = B.plan;
    const esDom = parse(hoy()).getDay() === 0, mes = new Date().getMonth();
    const O = LS.ordenBatch(p.elab), its = itemsPlan(p), yaTodo = its.length && its.every(i => enCompra(i.n, i.o));
    const durac = O.total >= 60 ? `${Math.floor(O.total / 60)} h${O.total % 60 ? ' ' + (O.total % 60) + ' min' : ''}` : O.total + ' min';
    const paso = ui.bpaso || (esDom && !B.hecho ? 'domingo' : B.hecho ? 'taperes' : 'plan');
    const PASOS = [['plan', '①', 'Plan'], ['compra', '②', 'Compra'], ['domingo', '③', 'Domingo'], ['taperes', '④', 'Táperes']];
    let h = `<div class="card bhero2"><div class="small muted">${esDom ? 'Hoy domingo' : 'Este domingo, ' + fmtFecha(B.dom)}${B.elegido ? '' : ' · plan sugerido'}${p.meses && p.meses.length && p.meses.length < 12 && p.meses.includes(mes) ? ' · 🌱 de temporada' : ''}</div>
      <div class="row"><span class="rvin grande" style="--rc:${LS.tonoCuaderno(p.color)}"><span>${p.e}</span></span><div class="grow"><h2 style="margin:0">${esc(p.n)}</h2><div class="small">${esc(p.resumen)}</div></div></div>
      <div class="bstats dark"><span>⏱ ${p.elab.length ? durac : '—'}</span><span>🍳 ${p.elab.length} elaboraciones</span><span>🛒 ${its.length}</span></div>
      <div class="bpasos">${PASOS.map(([k, n, t]) => `<button class="${paso === k ? 'on' : ''}" data-a="bpaso" data-p="${k}"><b>${n}</b>${t}</button>`).join('')}</div></div>`;
    h += batchPlanes(p.id);
    if (paso === 'plan') {
      if (p.nota) h += `<div class="card gold small">💡 ${esc(p.nota)}</div>`;
      if (p.id === 'custom') h += `<button class="btn soft block" style="margin-bottom:12px" data-a="bcrear">🧩 Editar mi batch</button>`;
      if (p.semana) h += `<div class="card"><h2>🗓️ Tu semana</h2><table class="menu"><tr><th></th><th>Comida</th><th>Cena</th></tr>${p.semana.map(([d, c, n]) => `<tr><td><b>${d.slice(0, 3)}</b></td><td>${esc(c)}</td><td>${esc(n)}</td></tr>`).join('')}</table>
        <p class="small muted" style="margin-bottom:0">Desayunos: avena, yogur o tostada integral (en Recetas). Sábado y domingo, libre. El arroz y la pasta, cuécelos el día que toquen: 10 minutos.</p></div>`;
      if (p.sin && p.sin.length) h += `<details class="card purple" data-ab="bsin" ${abre('bsin', false)}><summary><h2 style="display:inline-flex;margin:0">✨ Lo que ganas con este plan</h2></summary>${p.sin.map(k => { const x = LS.SINERGIAS[k]; return x ? `<div class="sin"><span class="se">${x.e}</span><div><b>${esc(x.t)}</b><p>${LS.linkify(esc(x.x))}</p></div></div>` : ''; }).join('')}</details>`;
      h += `<div class="row wrapr" style="margin-bottom:12px"><button class="btn grow" data-a="bpaso" data-p="compra">Siguiente: la compra ›</button></div>`;
      h += `<details class="card purple" data-ab="bpq" ${abre('bpq', !Object.keys(S.config.batch || {}).length)}><summary><h2 style="display:inline-flex;margin:0">💡 ¿Por qué hacer batch cooking?</h2></summary>${LS.BATCH_BENEFICIOS.map(([e, t, x]) => `<div class="sin"><span class="se">${e}</span><div><b>${esc(t)}</b><p>${esc(x)}</p></div></div>`).join('')}</details>`;
    } else if (paso === 'compra') {
      const pas = {}; its.forEach(i => (pas[i.pas] = pas[i.pas] || []).push(i));
      h += `<div class="card"><h2>🛒 La compra del plan <span class="tag">${its.length}</span></h2>
        ${p.elab.length ? `<button class="btn block addall ${yaTodo ? 'hecho' : ''}" style="margin-bottom:8px" data-a="${yaTodo ? 'modal' : 'compraAddPlan'}" data-m="compra" data-p="${p.id}">${yaTodo ? '✓ Todo en tu lista · ver la lista' : `🛒 Añadir todo a la lista (${its.length})`}</button>` : ''}
        ${(LS.PASILLOS || Object.keys(pas)).filter(k => pas[k]).map(k => `<div class="pasillo">${esc(k)}</div>${pas[k].map(i => `<div class="ing small"><span class="iq">${esc(i.q)}</span><span class="grow">${esc(i.n)}</span>${btnMas(i)}</div>`).join('')}`).join('')}
        <p class="small muted" style="margin-bottom:0">Todo de Mercadona o Consum. Lo marcado «(semana)» es fresco para comprar entre semana.</p></div>`;
      h += `<button class="btn block" data-a="bpaso" data-p="domingo">Siguiente: el domingo ›</button>`;
    } else if (paso === 'domingo') {
      if (p.elab.length) {
        h += `<div class="card"><h2>⏱️ El domingo, en este orden</h2><div class="tline">${O.pasos.map(([t, x]) => `<div class="tl"><span class="tt">${t}</span><span>${esc(x)}</span></div>`).join('')}</div></div>`;
        h += `<div class="card"><h2>🍳 Las elaboraciones</h2>${p.elab.map(id => LS.BATCH_ELAB[id]).filter(Boolean).map(e => `<details class="elab" data-k="${e.id}" ${(ui.abiertos || []).includes(e.id) ? 'open' : ''}><summary class="row"><span style="font-size:24px">${e.e}</span><span class="grow"><b>${esc(e.n)}</b><br><span class="small muted">${TIPO_B[e.tipo]} · ${e.min} min · ${e.raciones} raciones${e.alMomento ? ' · ⏱️ mejor al momento' : ''}</span></span></summary>
          <div class="small">${e.ing.map(x => { const i = { q: x[0], n: x[1], pas: x[2], o: '🥡 ' + p.n }; return `<div class="ing"><span class="iq">${esc(x[0])}</span><span class="grow">${esc(x[1])}</span>${btnMas(i)}</div>`; }).join('')}</div>
          <ol class="pasos small">${e.pasos.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${e.receta ? `<button class="btn ghost sm" data-a="receta" data-r="${e.receta}">Ver la receta y por qué sienta bien ›</button>` : ''}</details>`).join('')}</div>`;
      }
      if (p.frescos && p.frescos.length) h += `<details class="card" data-ab="bfres" ${abre('bfres', false)}><summary><h2 style="display:inline-flex;margin:0">🐟 Para hacer en el momento entre semana</h2></summary>${p.frescos.map(x => { const i = { q: x[0] + ' (semana)', n: x[1], pas: x[2], o: '🥡 ' + p.n }; return `<div class="ing small"><span class="iq">${esc(x[0])}</span><span class="grow">${esc(x[1])} <span class="muted">· ${esc(x[2])}</span></span>${btnMas(i)}</div>`; }).join('')}</details>`;
      h += `<div class="row wrapr">${p.elab.length ? `<button class="btn ${B.hecho ? 'soft' : 'gold'} grow" data-a="batchHecho" data-dom="${B.dom}" data-p="${p.id}">${B.hecho ? '✓ Batch hecho' : '✅ ¡Lo he cocinado! +40 XP'}</button>` : ''}<button class="btn ghost" data-a="bpaso" data-p="taperes">Táperes ›</button></div>`;
    } else {
      const E = p.elab.map(id => LS.BATCH_ELAB[id]).filter(Boolean);
      const DS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
      h += `<div class="card"><h2>🧊 Calendario de táperes</h2><p class="small muted" style="margin-top:-4px">Hasta qué día aguanta cada cosa en la nevera y qué conviene congelar desde el domingo.</p>
        <div class="tapcal"><div class="tch"><span></span>${DS.map(d => `<b>${d}</b>`).join('')}</div>${E.map(e => {
          const dias = e.dias || 3; return `<div class="tcr"><span class="tcn">${e.e} ${esc(e.n)}</span>${DS.map((_, k) => { const n = k + 1; const c = e.alMomento ? (k === 0 ? 'n' : 'm') : n <= Math.min(dias, 3) ? 'n' : e.congela ? 'c' : n <= dias ? 'n' : 'x'; return `<i class="${c}" title="${{ n: 'nevera', c: 'congelador', x: 'mejor ya no', m: 'cuécelo ese día' }[c]}">${{ n: '🧊', c: '❄️', x: '·', m: '⏱️' }[c]}</i>`; }).join('')}</div>`; }).join('')}</div>
        <div class="row small wrapr" style="gap:10px;margin-top:8px"><span>🧊 nevera</span><span>❄️ congélalo el domingo y sácalo la noche anterior</span><span>⏱️ mejor recién hecho</span><span>· mejor ya no</span></div></div>`;
      h += `<div class="card gold"><h2>🛡️ Conservar bien</h2><ul class="lec">${LS.BATCH_SEGURIDAD.map(x => `<li>${esc(x)}</li>`).join('')}</ul><button class="linkbtn small" data-a="ref" data-id="batchSeg">📚 Batch cooking y seguridad</button> <button class="linkbtn small" data-a="ref" data-id="almidon15">📚 Arroz enfriado</button></div>`;
    }
    return h;
  }
  function abre(k, def) { const v = (ui.abre || {})[k]; return (v != null ? v : def) ? 'open' : ''; }
  const TIPO_B = { horno: '🔥 Horno', olla: '🍲 Olla', fuego: '🍳 Sartén', vapor: '♨️ Vapor', frio: '🧊 En frío' };
  function batchPlanes(actual) {
    const f = ui.bfil || 'todos', mes = new Date().getMonth();
    const hechos = Object.values(S.config.batch || {}).filter(b => b && b.hecho).map(b => b.plan);
    const pasa = p => f === 'todos' ? true : f === 'temporada' ? (p.meses.length < 12 && p.meses.includes(mes)) : p.tags.includes(f);
    const l = LS.BATCH_PLANES.filter(pasa);
    let h = `<details class="card bplanes" id="planes" data-ab="bplanes" ${abre('bplanes', false)}><summary><span>📚</span><b class="grow">Elegir otro batch cooking</b><span class="tag">${LS.BATCH_PLANES.length} planes</span></summary>
      <p class="small muted" style="margin-top:-4px">Todos con productos de Mercadona y Consum. Toca uno para usarlo este domingo.</p>
      <div class="chips" style="margin-bottom:10px">${LS.BATCH_FILTROS.map(([k, n]) => `<button class="chip ${f === k ? 'on' : ''}" data-a="bfil" data-f="${k}">${n}</button>`).join('')}</div>
      <button class="pcard crear" data-a="bcrear"><span class="pe">🧩</span><span class="grow"><b>Crea tu propio batch</b><br><span class="small muted">Elige entre ${Object.keys(LS.BATCH_ELAB).length} elaboraciones; el orden y la lista se hacen solos</span></span>›</button>`;
    LS.BATCH_GRUPOS.forEach(g => {
      const lg = l.filter(p => p.grupo === g); if (!lg.length) return;
      h += `<div class="pasillo">${esc(g)}</div><div class="pgrid">${lg.map(p => {
        const temp = p.meses.length < 12 && p.meses.includes(mes), veces = hechos.filter(x => x === p.id).length;
        return `<button class="pcard ${p.id === actual ? 'on' : ''}" style="--pc:${p.color}" data-a="batchPlan" data-p="${p.id}"><span class="pe">${p.e}</span><span class="grow"><b>${esc(p.n)}</b><span class="pr small">${esc(p.resumen)}</span><span class="ptags">${temp ? '<span class="tag green">🌱 temporada</span>' : ''}${p.tags.includes('rapido') ? '<span class="tag">⚡</span>' : ''}${p.tags.includes('pescado') ? '<span class="tag">🐟</span>' : ''}${p.tags.includes('vegetal') ? '<span class="tag">🌿</span>' : ''}${veces ? `<span class="tag gold">✓ ×${veces}</span>` : ''}${p.id === actual ? '<span class="tag purple">este domingo</span>' : ''}</span></span></button>`;
      }).join('')}</div>`;
    });
    if (!l.length) h += '<p class="small muted">Ningún plan con ese filtro.</p>';
    return h + '</details>';
  }
  function batchCreador() {
    const sel = (S.config.batchCustom || {}).elab || [];
    const O = LS.ordenBatch(sel);
    let h = `<button class="btn ghost sm" data-a="bcrearSalir" style="margin-bottom:10px">‹ Volver al batch</button>
      <div class="card accent"><h2>🧩 Crea tu batch</h2><p class="small" style="margin-top:-4px">Elige 4-7 elaboraciones. Una buena fórmula: <b>2 legumbres o proteínas</b> + <b>2 verduras</b> + <b>1 cereal</b> + <b>1 extra</b> (salsa, desayuno o picoteo).</p>
      <div class="bstats dark"><span>✅ ${sel.length} elegidas</span><span>⏱ ${sel.length ? O.total + ' min' : '—'}</span><span>🍽️ ${sel.reduce((a, id) => a + (LS.BATCH_ELAB[id] ? LS.BATCH_ELAB[id].raciones : 0), 0)} raciones</span></div>
      <div class="row wrapr" style="margin-top:10px"><button class="btn ${sel.length ? '' : 'ghost'}" data-a="bcustomUsar" ${sel.length ? '' : 'disabled'}>Usar mi batch este domingo</button>${sel.length ? '<button class="btn ghost sm" data-a="bcustomVaciar">Vaciar</button>' : ''}</div></div>`;
    Object.entries(LS.BATCH_CATS).forEach(([cat, nom]) => {
      const l = Object.values(LS.BATCH_ELAB).filter(e => e.cat === cat);
      h += `<div class="pasillo">${nom}</div><div class="egrid">${l.map(e => { const on = sel.includes(e.id); return `<button class="ecard ${on ? 'on' : ''}" data-a="bcustomToggle" data-id="${e.id}"><span class="ee">${e.e}</span><span class="grow"><b>${esc(e.n)}</b><br><span class="small muted">${TIPO_B[e.tipo]} · ${e.min} min · ${e.raciones} rac.${e.congela ? ' · ❄️' : ''}</span></span><span class="eck">${on ? '✓' : '+'}</span></button>`; }).join('')}</div>`;
    });
    if (sel.length) h += `<div class="bsticky"><span class="grow"><b>✅ ${sel.length} elegidas</b> · ${O.total} min</span><button class="btn sm" data-a="bcustomUsar">Usar mi batch</button></div>`;
    return h;
  }
  /* ---------- El Archivo: repasos, exploraciones y diario ---------- */
  function datosSemana(lunes) {
    const c = S.config, dom = addDias(lunes, 6), D = { km: 0, kmAnt: 0, ses: 0, cerv: 0, diasReg: 0, comBien: 0, lect: 0, sellos: 0, rep: 0, expl: false };
    for (let i = 0; i < 7; i++) {
      const f = addDias(lunes, i), d = S.dias[f], da = S.dias[addDias(f, -7)];
      if (da) D.kmAnt += kmDia(da);
      if (!d) continue;
      D.diasReg++; D.km += kmDia(d); D.ses += (d.ejercicio || []).length; if (d.cerveza) D.cerv++;
      if (LS.CHECKS_COMIDA.every(x => comOn(d, x.id))) D.comBien++;
      D.rep += (c.replog || {})[f] || 0;
    }
    const enRango = v => v >= lunes && v <= dom;
    D.lect = Object.values(c.lecturas || {}).filter(enRango).length;
    D.sellos = Object.values(c.sellos || {}).filter(enRango).length;
    const E = LS.exploraSemana(lunes, c); D.expl = E.n >= E.r.n;
    return D;
  }
  function semanasDiario(max) {
    const c = S.config, H = hoy(), out = []; if (!c.inicio) return out;
    for (let l = addDias(lunesDe(H), -7); l >= lunesDe(c.inicio) && out.length < max; l = addDias(l, -7)) out.push(l);
    return out;
  }
  function diarioHTML(lunes, abierto) {
    const L = LS.diarioTobias(datosSemana(lunes), lunes), dom = addDias(lunes, 6);
    return `<details class="diario" ${abierto ? 'open' : ''}><summary>📓 <b>Semana del ${parse(lunes).getDate()} al ${parse(dom).getDate()} de ${MESES[parse(dom).getMonth()]}</b></summary><div class="dtxt">${L.map(x => `<p>${esc(x)}</p>`).join('')}<p class="firma">— Tobías Hojarrasca, cronista</p></div></details>`;
  }
  function repasoHTML() {
    const H = hoy(), R = LS.repasoHoy(S.config, H), fb = ui.repFb;
    let h = `<div class="row" style="margin:2px 0 6px"><b class="grow">🔁 Repaso del día</b><span class="tag">${R.hechos}/${R.hechos + R.pend.length || 3}</span></div>`;
    if (fb) {
      h += `<div class="repfb ${fb.ok ? 'ok' : 'ko'}"><b>${fb.ok ? '✓ ¡Bien! +3 XP' : '✗ No era esa'}</b><p>${esc(fb.x)}</p></div>
        <button class="btn block sm" data-a="repSig">${R.pend.length ? 'Siguiente ›' : 'Terminar'}</button>`;
      return h;
    }
    if (!R.total) return h + `<p class="small muted">Lee una lectura o haz una lección del Archivo y empezarán a aparecer repasos aquí.</p>`;
    if (!R.pend.length) return h + `<p class="small">✓ Repasos de hoy hechos. Lo que aciertas vuelve cada vez más tarde: ${R.aprendidos} de ${R.total} ya están bien asentados.</p>`;
    const it = R.pend[0], t = it.tomo && LS.tomoPorId(it.tomo);
    h += `<div class="repq">${t ? `<div class="small muted">${t.e} ${esc(t.n)}</div>` : ''}`;
    if (it.tipo === 'q') h += `<p><b>${esc(it.q)}</b></p><div class="stack">${it.o.map((o, i) => `<button class="btn ghost block sm" data-a="repResp" data-k="${esc(it.k)}" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
    else h += `<p class="small muted" style="margin:0">¿Verdad o mito?</p><p><b>«${esc(it.txt)}»</b></p><div class="row" style="gap:8px"><button class="btn ghost grow sm" data-a="repResp" data-k="${esc(it.k)}" data-i="1">✔️ Verdad</button><button class="btn ghost grow sm" data-a="repResp" data-k="${esc(it.k)}" data-i="0">🚫 Mito</button></div>`;
    return h + `</div>`;
  }
  function exploraHTML() {
    const H = hoy(), lunes = lunesDe(H), E = LS.exploraSemana(lunes, S.config), r = E.r, ok = E.n >= r.n, t = LS.tomoPorId(r.tomo);
    return `<div class="row" style="margin:14px 0 6px"><b class="grow">🧭 Exploración de la semana</b><span class="tag ${ok ? 'green' : ''}">${ok ? '✓ +25 XP' : '+25 XP'}</span></div>
      <div class="explora ${ok ? 'ok' : ''}"><div class="row" style="align-items:flex-start;gap:10px"><span class="xe">${r.e}</span><div class="grow"><b>${esc(r.t)}</b><p class="small" style="margin:2px 0 6px">${esc(r.x)}</p>
        <div class="progress" style="height:8px"><i style="width:${Math.min(100, E.n / r.n * 100).toFixed(0)}%"></i></div>
        <div class="row" style="margin-top:6px;gap:6px"><span class="grow small">${E.n} / ${r.n} ${esc(r.u)}</span><button class="btn ghost sm" data-a="explN" data-n="-1" ${E.n ? '' : 'disabled'} aria-label="Quitar uno">−</button><button class="btn sm" data-a="explN" data-n="1" ${ok ? 'disabled' : ''}>+1</button></div></div></div>
        <div class="row small" style="margin-top:6px;gap:8px">${t ? `<button class="linkbtn small grow" data-a="tomoIr" data-id="${t.id}">${t.e} Tomo «${esc(t.n)}» ›</button>` : '<span class="grow"></span>'}${!E.n && !E.cambiada ? `<button class="linkbtn small" data-a="explCambia">🔀 Cambiar</button>` : ''}</div></div>`;
  }
  function archivoHoyHTML() {
    const sem = semanasDiario(1);
    return `<div class="card archhoy"><h2>🏛️ El Archivo hoy</h2>${repasoHTML()}${sem.length ? `<div style="margin-top:14px">${diarioHTML(sem[0], false)}</div>` : ''}</div>`;
  }

  /* ---------- El Archivo de Minas Tirith ---------- */
  function lomoHTML(t) {
    const E = LS.estadoTomo(t, S.config), tot = E.tl + E.tc, pr = tot ? Math.round(100 * (E.nl + E.nc) / tot) : 0;
    return `<button class="lomo ${E.ok ? 'sellado' : ''}" style="--lc:${t.c}" data-a="tomo" data-id="${t.id}" title="${esc(t.n)}"><span class="le">${t.e}</span><span class="ln">${esc(t.n)}</span><span class="lp"><i style="width:${pr}%"></i></span>${E.ok ? '<span class="lacre" aria-label="sellado">✦</span>' : ''}</button>`;
  }
  function archivoHTML(sec) {
    if (ui.leccion) return vistaLeccion();
    if (ui.tomo && LS.tomoPorId(ui.tomo)) return vistaTomo(LS.tomoPorId(ui.tomo));
    const alaSec = LS.SEC_ALA[sec] || 'cocina', foco = S.config.foco || '';
    const alas = ui.archTodo ? [alaSec].concat(Object.keys(LS.ALAS).filter(k => k !== alaSec)) : [alaSec];
    const sell = LS.TOMOS.filter(t => LS.estadoTomo(t, S.config).ok).length;
    const corto = k => LS.ALAS[k].n.replace(/^Ala del? (la )?/, '');
    let h = `<div class="card archivo"><h2>🏛️ El Archivo de Minas Tirith <span class="tag">${sell}/${LS.TOMOS.length} ✦</span></h2>
      <p class="small" style="margin-top:-4px">${esc(LS.CRONISTA.nombre)}, ${LS.JUG.id === 'tania' ? 'la lechuza del correo' : 'el cronista'}, guarda aquí lo que se sabe de tu camino. Lee las lecturas de un tomo y acierta su lección para sellarlo con lacre: +30 XP.</p>
      <div class="foco"><b class="small">🎯 Foco de la semana</b><span class="small muted"> · la lectura del día sale de aquí</span><div class="chips">${[['', '🌐 Todo']].concat(Object.keys(LS.ALAS).map(k => [k, `${LS.ALAS[k].e} ${corto(k)}`])).map(([k, n]) => `<button class="chip ${foco === k ? 'on' : ''}" data-a="archFoco" data-v="${k}">${esc(n)}</button>`).join('')}</div></div></div>`;
    alas.forEach(k => { const A = LS.ALAS[k];
      h += `<div class="pasillo">${A.e} ${A.n}</div><p class="small muted" style="margin:-2px 4px 8px">${esc(A.x)}</p><div class="estante">${LS.TOMOS.filter(t => t.ala === k).map(lomoHTML).join('')}</div>`; });
    const sem = semanasDiario(8), RR = LS.repasoHoy(S.config, hoy());
    h += `<div class="card"><h2>📓 Diario de ${esc(LS.CRONISTA.corto)}</h2>${sem.length ? sem.map((l, i) => diarioHTML(l, i === 0)).join('') : '<p class="small muted">' + esc(LS.CRONISTA.corto) + ' escribe una página cada lunes sobre tu semana anterior. La primera llegará tras tu primera semana completa.</p>'}
      <p class="small muted" style="margin:8px 0 0">🔁 Repasos: ${RR.aprendidos} de ${RR.total} ideas bien asentadas.</p></div>`;
    h += `<button class="btn ghost block" style="margin:4px 0 12px" data-a="archTodo">${ui.archTodo ? `‹ Solo el ${LS.ALAS[alaSec].n.toLowerCase()}` : `🏛️ Ver todo el Archivo · ${LS.TOMOS.length} tomos`}</button>`;
    return h;
  }
  function vistaTomo(t) {
    const E = LS.estadoTomo(t, S.config), L = LS.lecturasTomo(t), R = LS.refsTomo(t), le = S.config.lecturas || {}, lc = S.config.lecciones || {}, A = LS.ALAS[t.ala];
    let h = `<button class="btn ghost sm" data-a="tomo" data-id="" style="margin-bottom:12px">‹ Volver al Archivo</button>
      <div class="card tomoport" style="--lc:${t.c}"><div class="row" style="align-items:flex-start"><div class="grow"><div class="small muted">${A.e} ${A.n}</div><h2 style="font-size:21px;margin:2px 0 6px">${t.e} ${esc(t.n)}</h2></div>${E.ok ? '<span class="sellotomo" title="Tomo sellado">✦</span>' : ''}</div>
        <p class="tfrase">${esc(t.frase)}</p><div class="pesa">⚖️ <b>Lo que más pesa:</b> ${esc(t.pesa)}</div>
        <div class="small muted" style="margin-top:8px">📜 ${E.nl}/${E.tl} lecturas · ❓ ${E.nc}/${E.tc} ${E.tc === 1 ? 'lección' : 'lecciones'}${E.ok ? ' · <b>sellado</b>' : ' · completa ambas para sellarlo'}</div></div>`;
    h += `<div class="card"><h2>🗝️ Ideas clave</h2>${t.ideas.map(([ev, x]) => `<div class="idea">${evChip(ev)}<p>${LS.linkify(esc(x))}</p></div>`).join('')}</div>`;
    if (L.length) h += `<div class="card"><h2>📜 Lecturas <span class="tag">${E.nl}/${E.tl}</span></h2>${L.map(x => `<button class="docrow" data-a="verLectura" data-id="${x.id}"><span class="le">${x.e}</span><span class="grow"><b>${esc(x.t)}</b></span>${le[x.id] ? '<span class="tag green">✓</span>' : '›'}</button>`).join('')}</div>`;
    if (t.serie && LS.SERIES[t.serie]) {
      const SE = LS.SERIES[t.serie], ent = LS.LECTURAS.filter(x => x.serie === t.serie).sort((x, y) => x.n - y.n), disp = LS.serieDisponibles(S.config, hoy()), hechas = ent.filter(x => le[x.id]).length;
      h += `<div class="card serie"><h2>${SE.e} Serie: ${esc(SE.n)} <span class="tag">${hechas}/${ent.length}</span></h2><p class="small" style="margin-top:-4px">${esc(SE.x)}</p>
        ${!S.config.serieEsp ? `<button class="btn block" data-a="serieEmpezar">▶ Empezar la serie esta semana</button>` : ent.map(x => x.n <= disp
          ? `<button class="docrow" data-a="verLectura" data-id="${x.id}"><span class="le">${x.e}</span><span class="grow"><b>${esc(x.t)}</b></span>${le[x.id] ? '<span class="tag green">✓</span>' : '›'}</button>`
          : `<div class="docrow bloq"><span class="le">🔒</span><span class="grow"><b>Semana ${x.n}</b><span class="small muted">Se abre en ${(x.n - 1) * 7 - Math.floor((Date.parse(hoy()) - Date.parse(S.config.serieEsp)) / 864e5)} días</span></span></div>`).join('')}</div>`;
    }
    if (t.lecc.length) h += `<div class="card gold"><h2>❓ ${t.lecc.length === 1 ? 'Lección para sellar' : 'Lecciones para sellar'} <span class="tag">${E.nc}/${E.tc}</span></h2><div class="casillas">${t.lecc.map((id, i) => { const l = LS.LECCIONES.find(z => z.id === id); return l ? `<button class="casilla ${lc[id] ? 'ok' : ''}" data-a="leccion" data-l="${id}"><span class="cn">${lc[id] ? '✓' : i + 1}</span><span class="ce2">${l.e}</span><span class="ct">${esc(l.t)}</span></button>` : ''; }).join('')}</div></div>`;
    if (R.length) h += `<div class="card"><h2>📚 Documentos <span class="tag">${R.length}</span></h2>${R.map(x => { const I = LS.INSIGNIAS[LS.insignia(x)]; return `<button class="docrow" data-a="ref" data-id="${x.id}"><span class="le" title="${esc(I[1])}">${I[0]}</span><span class="grow"><b>${esc(x.t)}</b><span class="small muted">${esc(String(x.org).split(',')[0])} · ${x.año}${x.es ? ' · 🇪🇸' : ''}</span></span>›</button>`; }).join('')}
      <p class="small muted" style="margin:6px 0 0">Se leen enteros aquí dentro. ${Object.values(LS.INSIGNIAS).map(([e, n]) => `${e} ${n.toLowerCase()}`).join(' · ')}</p></div>`;
    if (t.con.length) h += `<div class="card"><h2>🔗 Llévalo a la práctica</h2><div class="stack">${t.con.map(([k, v, n]) => `<button class="btn ghost block" data-a="archIr" data-k="${k}" data-v="${v}">${esc(n)} ›</button>`).join('')}</div></div>`;
    if (t.mitos.length) h += `<div class="card"><h2>🚫 Mitos</h2>${t.mitos.map(([m, v]) => `<div class="mito"><s>${esc(m)}</s><p>${esc(v)}</p></div>`).join('')}</div>`;
    if (t.preg.length) h += `<div class="card"><h2>🩺 Para tu médico o fisio</h2><ul class="small">${t.preg.map(q => `<li>${esc(q)}</li>`).join('')}</ul></div>`;
    return h;
  }
  async function revisarSellos() {
    const sel = S.config.sellos || {}, nuevos = LS.TOMOS.filter(t => !sel[t.id] && LS.estadoTomo(t, S.config).ok);
    if (!nuevos.length) return;
    const p = {}; nuevos.forEach(t => p[t.id] = hoy()); await store.setConfig({ sellos: p });
    confeti(['✦', '📜', '🏛️']); toast(`Tomo «${nuevos[0].n}» sellado con lacre: +30 XP`);
  }
  function cocinaAprende() {
    const hechas = S.config.lecciones || {};
    if (ui.leccion) return vistaLeccion();
    if (ui.tomo) return archivoHTML('cocina');
    const LEC = LS.LECCIONES.filter(l => LS.TOMOS.some(t => t.ala === 'cocina' && t.lecc.includes(l.id))), n = LEC.filter(l => hechas[l.id]).length, vistos = S.config.saberes || {}, nS = LS.SABERES.filter(x => vistos[x.id]).length;
    let h = `<div class="card accent"><h2>🎓 Escuela de la cocina <span class="tag">${n}/${LEC.length}</span></h2><p class="small" style="margin-top:-4px">Lecciones de 2 minutos con una pregunta al final. +15 XP cada una.</p>
      <div class="casillas">${LEC.map((l, i) => `<button class="casilla ${hechas[l.id] ? 'ok' : ''}" data-a="leccion" data-l="${l.id}"><span class="cn">${hechas[l.id] ? '✓' : i + 1}</span><span class="ce2">${l.e}</span><span class="ct">${esc(l.t)}</span></button>`).join('')}</div></div>`;
    h += `<details class="card saber" data-ab="sabcoc" ${abre('sabcoc', false)}><summary><h2 style="display:inline-flex;margin:0">🧠 Saberes de cocina <span class="tag">${nS}/${LS.SABERES.length}</span></h2></summary>
      <p class="small muted">Aparecen en cada receta y mientras cocinas paso a paso. Los que ya has descubierto:</p>
      ${LS.SABERES.filter(x => vistos[x.id]).map(x => `<div class="sin"><span class="se">${x.e}</span><div><b>${esc(x.t)}</b><p>${LS.linkify(esc(x.x))}${x.ref ? ` <button class="linkbtn small" data-a="ref" data-id="${x.ref}">📚</button>` : ''}</p></div></div>`).join('') || '<p class="small">Abre una receta para descubrir los primeros.</p>'}
      ${nS < LS.SABERES.length ? `<p class="small muted" style="margin-bottom:0">Quedan ${LS.SABERES.length - nS} por descubrir cocinando.</p>` : ''}</details>`;
    h += `<div style="margin-top:14px"></div>${archivoHTML('cocina')}`;
    h += `<details class="card" data-ab="dicc" ${abre('dicc', false)}><summary><h2 style="display:inline-flex;margin:0">📖 Diccionario <span class="tag">${LS.GLOSARIO.length}</span></h2></summary><p class="small muted">Toca cualquier palabra subrayada de la app para ver qué es.</p><div class="chips">${LS.GLOSARIO.slice().sort((a, b) => a.t.localeCompare(b.t)).map(g => `<button class="chip" data-a="term" data-t="${g.id}">${esc(g.t)}</button>`).join('')}</div></details>`;
    h += `<details class="card" data-ab="camb" ${abre('camb', false)}><summary><h2 style="display:inline-flex;margin:0">🔁 Cambios fáciles</h2></summary>${LS.CAMBIOS.map(([a, b]) => `<div class="cambio"><span class="de">${esc(a)}</span><span class="fl">→</span><span class="a">${esc(b)}</span></div>`).join('')}</details>`;
    h += `<details class="card" data-ab="etiq" ${abre('etiq', false)}><summary><h2 style="display:inline-flex;margin:0">🏷️ Chuleta de etiquetas</h2></summary><table class="eti"><tr><th>por 100 g</th><th>Poco</th><th>Mucho</th></tr>
      <tr><td>Grasas saturadas</td><td class="bien">≤ 1,5 g</td><td class="mal">&gt; 5 g</td></tr>
      <tr><td>Azúcares</td><td class="bien">≤ 5 g</td><td class="mal">&gt; 22,5 g</td></tr>
      <tr><td>Sal</td><td class="bien">≤ 0,3 g</td><td class="mal">&gt; 1,5 g</td></tr></table>
      <p class="small muted">Si la etiqueta da sodio, multiplícalo por 2,5 para tener la sal. Y en los ingredientes, evita «aceite de palma» y «grasa parcialmente hidrogenada».</p></details>`;
    h += `<details class="card" data-ab="fuen" ${abre('fuen', false)}><summary><h2 style="display:inline-flex;margin:0">📎 Fuentes</h2></summary><ul class="small">${LS.FUENTES_NUTRI.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>
      <p class="small muted">Información educativa. No sustituye a tu médico ni a tu medicación.</p></details>`;
    return h;
  }
  function vistaLeccion() {
    const l = LS.LECCIONES.find(x => x.id === ui.leccion), r = ui.resp, tT = ui.tomo && LS.tomoPorId(ui.tomo);
    const lista = tT ? tT.lecc.map(id => LS.LECCIONES.find(x => x.id === id)).filter(Boolean) : LS.LECCIONES;
    const i = lista.indexOf(l), sig = lista[i + 1];
    let h = `<button class="btn ghost sm" data-a="leccion" data-l="" style="margin-bottom:12px">‹ ${tT ? `Volver al tomo ${esc(tT.n)}` : 'Todas las lecciones'}</button>
      <div class="card"><div style="font-size:46px">${l.e}</div><h2 style="font-size:20px">${esc(l.t)}</h2><ul class="lec">${l.p.map(x => `<li>${LS.linkify(esc(x))}</li>`).join('')}</ul></div>
      <div class="card gold"><h2>❓ ${esc(l.q)}</h2><div class="stack">${l.o.map((o, k) => {
        const cls = r == null ? '' : k === l.c ? 'on' : k === r ? 'mal' : '';
        return `<button class="check ${cls}" data-a="responder" data-k="${k}" ${r != null ? 'disabled' : ''}><span class="box">${r != null && k === l.c ? '✓' : r === k ? '✕' : ''}</span><span class="grow">${esc(o)}</span></button>`;
      }).join('')}</div>
      ${r != null ? `<p style="margin-bottom:0"><b>${r === l.c ? '¡Correcto! +15 XP' : 'Casi.'}</b> ${LS.linkify(esc(l.x))}</p>` : ''}</div>`;
    if (r != null && sig) h += `<button class="btn block" data-a="leccion" data-l="${sig.id}">Siguiente lección: ${esc(sig.t)} ›</button>`;
    return h;
  }
  function recetasParaTi() {
    const H = hoy(), A7 = analisis(addDias(H, -6), H), A30 = analisis(addDias(H, -29), H), mes = new Date().getMonth();
    const hechas = S.config.hechas || {};
    const out = [], usados = new Set();
    const add = (filtro, motivo, max) => {
      const lista = LS.RECETAS.filter(rc => !usados.has(rc.id) && filtro(rc)).sort((a, b) => (hechas[a.id] ? 1 : 0) - (hechas[b.id] ? 1 : 0));
      const rot = lista.length ? diffDias('2026-01-01', H) % lista.length : 0;
      lista.slice(rot).concat(lista.slice(0, rot)).slice(0, max || 1).forEach(rc => { usados.add(rc.id); out.push({ rc, motivo }); });
    };
    const g = k => A7.grup[k] || 0;
    if (g('legumbre') < 4) add(rc => LS.infoReceta(rc).grupos.includes('legumbre'), `Te faltan legumbres esta semana (${g('legumbre')} de 4)`, 2);
    if (g('pescado') < 3) add(rc => LS.infoReceta(rc).grupos.includes('pescado'), `Poco pescado esta semana (${g('pescado')} de 3)`);
    if (g('azul') < 2) add(rc => LS.infoReceta(rc).grupos.includes('azul'), 'Toca pescado azul: omega-3 para el corazón');
    if (g('frutosSecos') < 3) add(rc => LS.infoReceta(rc).grupos.includes('frutosSecos'), 'Pocos frutos secos esta semana');
    const temp = LS.VERDURAS.filter(v => v.temp.includes(mes) && !A30.verd[v.id]);
    temp.slice(0, 3).forEach(v => add(rc => LS.infoReceta(rc).verduras.includes(v.id), `${v.e} ${v.n}: de temporada y no la has comido este mes`));
    add(rc => !hechas[rc.id], 'Nunca la has probado', 2);
    return out.slice(0, 6);
  }
  function vineta(rc, cls) {
    return `<span class="rvin ${cls || ''}" style="--rc:${LS.tonoCuaderno(rc.color)}"><span>${rc.e}</span></span>`;
  }
  function filaReceta(rc, motivo) {
    const inf = LS.infoReceta(rc), fav = (S.config.favs || {})[rc.id], h = (S.config.hechas || {})[rc.id];
    const ic = inf.grupos.filter(x => x !== 'azul' && x !== 'procesado').map(x => LS.GRUPOS[x].e).concat(inf.verduras.map(id => LS.VERDURAS.find(v => v.id === id).e)).slice(0, 3).join('');
    return `<button class="rrow" data-a="receta" data-r="${rc.id}">${vineta(rc)}<span class="grow"><b>${esc(rc.n)}</b>${motivo ? `<span class="rmot">${esc(motivo)}</span>` : ''}<span class="rmeta">⏱ ${rc.min}′ · ${esc(LS.TIPOS_RECETA[rc.tipo])}${h ? ` · ✓ ${h.n} ${h.n === 1 ? 'vez' : 'veces'}` : ''} <span class="ric">${ic}</span></span></span>${fav ? '<span class="rfav2">❤️</span>' : ''}</button>`;
  }
  const tarjetaReceta = filaReceta;
  function filtrarRecetas() {
    const f = ui.rfiltro || 'todas', q = LS.norm(ui.busca || '').trim(), favs = S.config.favs || {}, hechas = S.config.hechas || {};
    return LS.RECETAS.filter(rc => {
      const inf = LS.infoReceta(rc);
      if (q && !LS.norm(rc.n + ' ' + rc.ing.map(i => i[1]).join(' ') + ' ' + inf.verduras.map(id => LS.VERDURAS.find(v => v.id === id).n).join(' ')).includes(q)) return false;
      if (f === 'favs') return favs[rc.id];
      if (f === 'nuevas') return !hechas[rc.id];
      if (f === 'rapidas') return rc.min <= 15;
      if (LS.TIPOS_RECETA[f]) return rc.tipo === f;
      if (f === 'legumbre' || f === 'pescado') return inf.grupos.includes(f);
      if (f === 'verdura') return inf.verduras.length >= 3;
      return true;
    });
  }
  function listaRecetasHTML() {
    const l = filtrarRecetas();
    if (!l.length) return '<p class="small muted center">No hay recetas con ese filtro.</p>';
    if ((ui.rfiltro && ui.rfiltro !== 'todas') || ui.busca) return `<div class="rlist">${l.map(rc => filaReceta(rc)).join('')}</div>`;
    const ab = ui.rgrupo || {};
    return Object.entries(LS.TIPOS_RECETA).map(([k, nom], i) => { const lg = l.filter(rc => rc.tipo === k); if (!lg.length) return '';
      const open = ab[k] != null ? ab[k] : i < 2;
      return `<details class="rgrupo" data-g="${k}" ${open ? 'open' : ''}><summary><b>${esc(nom)}</b> <span class="tag">${lg.length}</span></summary><div class="rlist">${lg.map(rc => filaReceta(rc)).join('')}</div></details>`; }).join('');
  }
  function cocinaRecetas() {
    if (ui.receta) return vistaReceta();
    const pt = recetasParaTi().slice(0, 3);
    let h = `<input type="search" id="busca" data-busca="1" value="${esc(ui.busca || '')}" placeholder="Busca: alcachofa, salmón, lentejas…" style="margin-bottom:10px">`;
    const filtros = [['todas', '📖', 'Todas'], ['favs', '❤️', 'Favoritas'], ['nuevas', '🆕', 'Sin probar'], ['rapidas', '⚡', '≤ 15 min'], ['legumbre', '🫘', 'Legumbre'], ['pescado', '🐟', 'Pescado'], ['verdura', '🥦', 'Verdura'], ['cena', '🌙', 'Cenas']];
    h += `<div class="rfiltros">${filtros.map(([k, e, n]) => `<button class="${((ui.rfiltro || 'todas') === k) ? 'on' : ''}" data-a="rfiltro" data-f="${k}"><span>${e}</span>${n}</button>`).join('')}</div>`;
    if (!ui.busca && (!ui.rfiltro || ui.rfiltro === 'todas') && pt.length) h += `<div class="card paralti" id="paraTi"><h2>✨ Para ti esta semana</h2><div class="rlist">${pt.map(x => filaReceta(x.rc, x.motivo)).join('')}</div></div>`;
    h += `<div id="recLista">${listaRecetasHTML()}</div>`;
    h += `<p class="small muted center" style="margin-top:10px">🛒 Todas con productos que encuentras en Mercadona y Consum.</p>`;
    return h;
  }
  function marcaSaber(id) { const v = S.config.saberes || {}; if (!v[id]) { v[id] = hoy(); S.config.saberes = v; clearTimeout(marcaSaber.t); marcaSaber.t = setTimeout(() => store.setConfig({ saberes: v }), 800); } }
  function saberesHTML(rc) {
    const L = LS.saberesReceta(rc), k = ui.saberN || 0, sel = [L[k % L.length], L[(k + 1) % L.length]].filter((x, i, a) => a.indexOf(x) === i);
    sel.forEach(x => marcaSaber(x.id));
    return `<div class="card saber"><h2>🧠 Mientras cocinas <span class="tag">${L.length} saberes</span></h2>${sel.map(x => `<div class="sin"><span class="se">${x.e}</span><div><b>${esc(x.t)}</b><p>${LS.linkify(esc(x.x))}${x.ref ? ` <button class="linkbtn small" data-a="ref" data-id="${x.ref}">📚</button>` : ''}</p></div></div>`).join('')}
      ${L.length > 2 ? '<button class="btn ghost sm" data-a="otroSaber">🔄 Otros dos</button>' : ''}</div>`;
  }
  function racionHTML(rc) {
    const L = LS.racionReceta(rc), P = L.filter(x => x.tipo === 'p'), Hh = L.filter(x => x.tipo === 'h'), inf = LS.infoReceta(rc);
    const R = id => LS.racionPor(id); P.slice(1).forEach(x => { x.ref = null; }); const linea = x => `<div class="rac"><span class="rq">${esc(x.q)}</span><span class="grow">${esc(x.n)}${x.ref ? `<span class="small muted"> · tu ración: ${esc(x.ref.txt)}</span>` : ''}</span></div>`;
    const tips = [];
    if (rc.tipo === 'comida' && !Hh.length) tips.push(`🍚 Si es tu plato principal, añade ${R('arroz').txt.split(' (')[0]} de arroz, 1 patata o ${R('pan').txt.split(' (')[0]} de pan.`);
    if (rc.tipo === 'cena' && Hh.length) tips.push('🌙 En la cena, el hidrato en la parte baja: ' + R('arroz').cena + '.');
    if (inf.verduras.length < 2 && rc.tipo !== 'desayuno' && rc.tipo !== 'picoteo') tips.push('🥦 Completa con ensalada o verdura hasta medio plato.');
    if (rc.ing.some(i => LS.norm(i[1]).includes('aceite'))) tips.push('🥄 Aceite: 1 cucharada sopera por plato, medida.');
    return `<div class="card racion"><h2>🍽️ Tu ración <span class="tag">${rc.raciones} ${rc.raciones === 1 ? 'plato' : 'platos'}</span></h2>
      ${P.length || Hh.length ? `<p class="small muted" style="margin-top:-4px">Lo que lleva cada plato:</p>${P.concat(Hh).map(linea).join('')}` : ''}
      ${tips.length ? `<ul class="lec small">${tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      <button class="linkbtn small" data-a="coc" data-c="plato">⚖️ Ver todas tus raciones ›</button></div>`;
  }
  function vistaReceta() {
    const rc = LS.RECETAS.find(x => x.id === ui.receta); if (!rc) { ui.receta = null; return cocinaRecetas(); }
    const inf = LS.infoReceta(rc), fav = (S.config.favs || {})[rc.id], h0 = (S.config.hechas || {})[rc.id];
    const enCompraR = compraObj().recetas.includes(rc.id);
    const nota = (S.config.notasRecetas || {})[rc.id] || '';
    if (ui.paso != null) {
      const hechos = ui.pasosHechos || {};
      const n = rc.pasos.length, nh = rc.pasos.filter((_, k) => hechos[k]).length;
      const actual = rc.pasos.findIndex((_, k) => !hechos[k]);
      return `<div class="row" style="margin-bottom:10px"><button class="btn ghost sm" data-a="cocinar" data-p="">✕ Salir</button><b class="grow center">${esc(rc.n)}</b><span class="tag">${nh}/${n}</span></div>
        <p class="small muted center" style="margin-top:0">Toca cada paso cuando lo termines. La pantalla no se apagará mientras cocinas.</p>
        <div class="card"><h2>🧾 Ten a mano</h2>${rc.ing.map((x, k) => { const t = (ui.ingHechos || {})[k]; return `<button class="check ${t ? 'on' : ''}" style="margin-bottom:6px" data-a="ingHecho" data-k="${k}"><span class="box">${t ? '✓' : ''}</span><span class="grow"><b>${esc(x[0])}</b> ${esc(x[1])}</span></button>`; }).join('')}</div>
        <div class="stack">${rc.pasos.map((p, k) => `<button class="cpaso ${hechos[k] ? 'ok' : k === actual ? 'act' : ''}" data-a="pasoHecho" data-k="${k}"><span class="cnum" style="background:${hechos[k] ? 'var(--green)' : rc.color}">${hechos[k] ? '✓' : k + 1}</span><span class="ctxt">${esc(p)}</span></button>`).join('')}</div>
        ${(() => { const L = LS.saberesReceta(rc), x = L[(Math.max(0, actual) + (ui.saberN || 0)) % L.length]; marcaSaber(x.id); return `<div class="card saber" style="margin-top:14px"><div class="row"><span class="sbe">${x.e}</span><b class="grow">🧠 Mientras se hace: ${esc(x.t)}</b></div><p>${LS.linkify(esc(x.x))}</p><div class="row small"><button class="linkbtn" data-a="otroSaber">Otro saber ›</button><span class="grow"></span>${x.ref ? `<button class="linkbtn" data-a="ref" data-id="${x.ref}">📚 fuente</button>` : ''}</div></div>`; })()}
        <div class="card small">${rc.sin.map(k => LS.SINERGIAS[k]).map(x => `<div>${x.e} <b>${esc(x.t)}</b></div>`).join('')}</div>
        <button class="btn gold block" style="padding:16px" data-a="comiReceta" data-r="${rc.id}" data-fin="1">🍽️ ¡Listo! Apuntar que la he comido</button>`;
    }
    let h = `<button class="btn ghost sm" data-a="receta" data-r="" style="margin-bottom:10px">‹ Recetario</button>
      <div class="rcab">${vineta(rc, 'grande')}<div class="grow"><h1>${esc(rc.n)}</h1></div><button class="rheart2" data-a="fav" data-r="${rc.id}" aria-label="Favorita">${fav ? '❤️' : '🤍'}</button></div>
      <div class="small muted">⏱ ${rc.min} min · 👥 ${rc.raciones} ${rc.raciones === 1 ? 'ración' : 'raciones'} · ${esc(LS.TIPOS_RECETA[rc.tipo])}${h0 ? ` · ✓ la has hecho ${h0.n} ${h0.n === 1 ? 'vez' : 'veces'}` : ' · 🆕 sin probar (+10 XP la primera vez)'}</div>
      <div class="chips" style="margin:10px 0">${inf.verduras.map(id => { const v = LS.VERDURAS.find(x => x.id === id); return `<button class="chip" data-a="verdura" data-v="${id}">${v.e} ${esc(v.n)}</button>`; }).join('')}${inf.grupos.filter(x => x !== 'azul' || true).map(x => `<span class="chip">${LS.GRUPOS[x].e} ${esc(LS.GRUPOS[x].n)}</span>`).join('')}</div>
      <div class="row" style="margin-bottom:14px"><button class="btn grow" data-a="cocinar" data-p="0">👨‍🍳 Cocinar paso a paso</button></div>
      ${racionHTML(rc)}
      ${platoEscudoHTML(rc)}
      ${saberesHTML(rc)}
      <div class="card purple"><h2>✨ Por qué esta combinación te sienta bien</h2>${rc.sin.map(k => { const s = LS.SINERGIAS[k]; return `<div class="sin"><span class="se">${s.e}</span><div><b>${esc(s.t)}</b> ${evChip(s.ev)}<p>${LS.linkify(esc(s.x))}</p>${s.nota ? `<p class="small muted">${esc(s.nota)}</p>` : ''}</div></div>`; }).join('')}<button class="linkbtn small" data-a="irNutri" data-v="sinergias">🧩 Todas las sinergias y su evidencia ›</button></div>
      <div class="card accent"><h2>🫀 Lo que hace en tu cuerpo</h2><ul class="lec">${rc.cuerpo.map(x => `<li>${LS.linkify(esc(x))}</li>`).join('')}</ul></div>
      <div class="card"><h2>🧾 Ingredientes <span class="tag">${rc.raciones} ${rc.raciones === 1 ? 'ración' : 'raciones'}</span></h2>${rc.ing.map(x => `<div class="ing"><span class="iq">${esc(x[0])}</span><span class="grow">${esc(x[1])}</span><span class="ip">${esc(x[2])}</span></div>`).join('')}
        <button class="btn ${enCompraR ? 'soft' : 'ghost'} sm" style="margin-top:10px" data-a="compraReceta" data-r="${rc.id}">${enCompraR ? '✓ En la lista de la compra' : '🛒 Añadir a la compra'}</button></div>
      <div class="card"><h2>👨‍🍳 Pasos</h2><ol class="pasos">${rc.pasos.map(p => `<li>${esc(p)}</li>`).join('')}</ol></div>
      <div class="card"><h2>📝 Mi nota</h2><textarea data-nota="${rc.id}" placeholder="Me salió mejor con más limón…">${esc(nota)}</textarea></div>
      <div class="row"><button class="btn gold grow" data-a="comiReceta" data-r="${rc.id}">🍽️ La he comido hoy</button><button class="btn ghost" data-a="fav" data-r="${rc.id}">${fav ? '❤️ Favorita' : '🤍 Favorita'}</button></div>`;
    return h;
  }

  function papaCofre(C) {
    let h = cabPapa(C);
    if (C.nuevos.length) {
      h += `<div class="card gold"><h2>🎁 Sorpresas sin abrir</h2><div class="cofres">${C.nuevos.map(it => `<button class="cofre" data-a="abrir" data-id="${it.id}">🎁<small>de ${esc((LS.FAMILIA[it.autor] || {}).nombre || '')}</small></button>`).join('')}</div></div>`;
    } else {
      h += `<div class="card center"><div style="font-size:48px">🧰</div><p>No hay cofres nuevos. Cuando ${LS.JUG.padre ? 'Lucía, Mar o Lorena' : 'Lucía o Mar'} te manden algo, aparecerá aquí.</p></div>`;
    }
    if (LS.JUG.padre) h += aventurasFamiliaHTML();
    const abiertos = C.recibidos.filter(i => i.abierto).sort((a, b) => (b.abiertoEn || 0) - (a.abiertoEn || 0));
    h += vitrinaHTML(abiertos, true) + galeriaHTML(abiertos) + albumHTML(abiertos);
    const misiones = abiertos.filter(i => i.tipo === 'reto').sort((a, b) => ({ activo: 0, esperando: 1, escapado: 2, ok: 3 }[estadoReto(a).e] || 0) - ({ activo: 0, esperando: 1, escapado: 2, ok: 3 }[estadoReto(b).e] || 0));
    if (misiones.length) h += `<div class="card"><h2>🎯 Misiones de la Compañía <span class="tag">${misiones.filter(retoCumplido).length}/${misiones.length}</span></h2>${misiones.map(r => { const R = estadoReto(r), d = r.data || {};
      const txt = { nuevo: 'sin aceptar', activo: R.quedan === 1 ? 'último día' : `quedan ${R.quedan} días`, esperando: 'esperando su sello', escapado: 'se escapó', ok: R.e === 'ok' ? `cumplido el ${fmtFecha(R.fecha)}` : '' }[R.e];
      return `<div class="retomin ${R.e}" data-a="ver" data-id="${r.id}"><span class="cico">${d.icono ? LS.icono(d.icono) : esc(d.emoji || '🎯')}</span><div class="grow"><b>${esc(d.titulo || '')}</b><div class="small muted">de ${esc(quien(r.autor))} · ${esc(txt)}</div></div>${R.e === 'ok' ? '🏆' : '›'}</div>`; }).join('')}</div>`;
    const resto = abiertos.filter(i => !['medalla', 'pegatina', 'dibujo', 'reto'].includes(i.tipo));
    h += `<div class="card"><h2>📚 Diario de la Compañía <span class="tag">${resto.length}</span></h2>${resto.length ? `<div class="album">${resto.map(i => {
      const th = thumb(i); const isImg = th.startsWith('<img');
      return `<div class="it" data-a="ver" data-id="${i.id}">${isImg ? th : `<span class="e">${th}</span>`}<span>${esc(titulo(i))}</span><span class="muted">${esc((LS.FAMILIA[i.autor] || {}).emoji || '')}</span></div>`;
    }).join('')}</div>` : '<p class="small muted">Aquí se guarda todo lo que te manden.</p>'}</div>`;
    return `<div class="wrap">${h}</div>`;
  }

  /* vitrina de medallas (las ganadas en baldas, las que están en juego con su barra) */
  function vitrinaHTML(items, paraPapa) {
    const meds = items.filter(i => i.tipo === 'medalla');
    if (!meds.length) return paraPapa ? '' : `<div class="card center"><h2>🏅 La vitrina de papá</h2><p class="small muted">Todavía está vacía. ¡Fórjale la primera medalla!</p></div>`;
    const juego = meds.filter(i => !medallaGanada(i)), ganadas = meds.filter(medallaGanada);
    const fam = i => LS.FAMILIA[i.autor] || {};
    let h = '';
    if (juego.length) h += `<div class="card"><h2>⚔️ Medallas en juego <span class="tag">${juego.length}</span></h2><p class="small muted" style="margin-top:-4px">${paraPapa ? 'Te las han forjado, pero hay que ganarlas.' : 'Las que papá todavía tiene que ganar.'}</p>
      ${juego.map(i => { const pr = progresoMedalla(i); return `<div class="enjuego" data-a="ver" data-id="${i.id}"><img class="porganar" src="${medURL(i.data)}" alt=""><div class="grow"><b>${esc(i.data.nombre)}</b> <span class="small muted">· de ${esc(fam(i).nombre || '')}</span>
        <div class="small">${esc(LS.textoCond(i.data.cond))}</div><div class="progress" style="height:8px;margin-top:5px"><i style="width:${(pr.r * 100).toFixed(0)}%"></i></div><div class="small muted">${fmtNum(pr.v)} de ${pr.n}</div></div></div>`; }).join('')}</div>`;
    if (ganadas.length) {
      const filas = []; for (let i = 0; i < ganadas.length; i += 4) filas.push(ganadas.slice(i, i + 4));
      h += `<div class="card"><h2>🏅 ${paraPapa ? 'Vitrina de la Compañía' : 'La vitrina de papá'} <span class="tag">${ganadas.length}</span></h2><div class="vitrina">${filas.map(f => `<div class="balda">${f.map(i => `<button class="vmed" data-a="ver" data-id="${i.id}"><img src="${medURL(i.data)}" alt=""><span>${esc(i.data.nombre || 'Medalla')}</span><small>${esc(fam(i).emoji || '')} ${esc(fam(i).nombre || '')}</small></button>`).join('')}</div>`).join('')}</div></div>`;
    }
    return h;
  }
  /* galería: cada obra en su marco, por fecha, sin agrupar por autora */
  function galeriaHTML(items) {
    const obras = items.filter(i => i.tipo === 'dibujo' && (i.data || {}).img).sort((a, b) => (b.abiertoEn || 0) - (a.abiertoEn || 0)); if (!obras.length) return '';
    return `<div class="card"><h2>🖼️ Galería de la Compañía <span class="tag">${obras.length}</span></h2><div class="galeria">${obras.map(i => `<button class="cuadro" data-a="ver" data-id="${i.id}"><span class="marco"><img src="${i.data.img}" alt="" loading="lazy"></span><b>${esc(titulo(i))}</b><small>${esc((LS.FAMILIA[i.autor] || {}).nombre || '')}</small></button>`).join('')}</div></div>`;
  }
  /* álbum de pegatinas por meses, pegadas un poco torcidas como en un cuaderno */
  function albumHTML(items) {
    const pegs = items.filter(i => i.tipo === 'pegatina'); if (!pegs.length) return '';
    const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    const grupos = {};
    pegs.forEach(i => { const f = fechaDeTs(i.abiertoEn || i.creado).slice(0, 7); (grupos[f] = grupos[f] || []).push(i); });
    const giro = id => { let x = 0; for (const c of String(id)) x = (x * 31 + c.charCodeAt(0)) % 997; return (x % 15) - 7; };
    return `<div class="card"><h2>📒 Álbum de pegatinas <span class="tag">${pegs.length}</span></h2>${Object.keys(grupos).sort().reverse().map(k => `<div class="albpag"><div class="albmes">${MES[Number(k.slice(5)) - 1]} ${k.slice(0, 4)}</div><div class="albpegs">${grupos[k].map(i => `<button data-a="ver" data-id="${i.id}" style="transform:rotate(${giro(i.id)}deg)" title="${esc(titulo(i))}"><img src="${pegURL(i.data || {})}" alt=""><small>${esc((LS.FAMILIA[i.autor] || {}).emoji || '')}</small></button>`).join('')}</div></div>`).join('')}</div>`;
  }

  /* la libreta de Tania vista desde los ajustes de papá */
  function taniaAjustesHTML() {
    const em = (SP.acceso && SP.acceso.tania) || '', pinT = ST.config.pins && ST.config.pins.tania;
    return `<div class="card"><h2>🦉 Tania</h2><p class="small" style="margin-top:-4px">Tania tiene su propia libreta: su camino de Hogwarts, sus logros y su comida. Lucía y Mar le mandan pegatinas sin que Lorena tenga que revisarlas.</p>
      ${store.modo === 'local' ? '<p class="small muted">Con Firebase conectado, aquí pondrás su correo de Google para que entre desde su móvil.</p>' : `<label class="f" for="taniaMail">Correo de Google de Tania</label><div class="row" style="gap:8px"><input type="email" id="taniaMail" class="grow" value="${esc(em)}" placeholder="tania@gmail.com" autocomplete="off" autocapitalize="off"><button class="btn sm" data-a="taniaMail">Guardar</button></div>
      <p class="small muted">Con ese correo, en su móvil solo verá su perfil: puede escribir en su libreta y mirar lo de la familia, sin cambiarlo.</p>`}
      ${pinT ? '<button class="btn ghost sm" data-a="borrarPinTania">Borrar la clave de Tania</button><p class="small muted" style="margin:6px 0 0">Si la olvida, bórrala y creará otra al entrar.</p>' : '<p class="small muted" style="margin:0">Tania aún no ha creado su clave: la creará la primera vez que entre en su perfil.</p>'}</div>`;
  }
  /* comprobar que la app está instalada y que la conexión con Firebase funciona */
  function conexionHTML() {
    const inst = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    const sw = 'serviceWorker' in navigator && navigator.serviceWorker.controller;
    const R = ui.prueba;
    const fila = (bien, t, extra) => `<li class="cx ${bien ? 'ok' : 'mal'}"><span>${bien ? '✅' : '❌'}</span><span class="grow"><b>${esc(t)}</b>${extra ? `<br><span class="small muted">${esc(extra)}</span>` : ''}</span></li>`;
    return `<div class="card"><h2>📡 Comprobar conexión</h2><ul class="cxlist">
      ${fila(inst, 'App instalada en la pantalla de inicio', inst ? 'Se abre como app' : 'Ahora mismo estás en el navegador. Menú ⋮ › Añadir a pantalla de inicio')}
      ${fila(!!sw, 'Funciona sin conexión', sw ? 'Guardada en el móvil (versión ' + (LS.VERSION_APP || '') + ')' : 'Recarga una vez la página para que se guarde')}
      ${fila(navigator.onLine, 'Internet', navigator.onLine ? 'Conectado' : 'Sin conexión: lo que apuntes se subirá al volver')}
      ${R ? R.map(r => fila(r.bien, r.t, r.extra)).join('') : ''}</ul>
      <button class="btn block" data-a="probarConexion" ${ui.probando ? 'disabled' : ''}>${ui.probando ? 'Comprobando…' : R ? 'Volver a comprobar' : 'Comprobar la conexión con Firebase'}</button>
      ${R && R.some(r => !r.bien) ? '<p class="small muted" style="margin-bottom:0">Busca el error en la tabla «Si algo falla» de la guía, o mándame una captura de esta tarjeta.</p>' : R ? '<p class="small" style="margin-bottom:0">Todo bien: lo que apuntes se verá en los otros móviles en unos segundos.</p>' : ''}</div>`;
  }
  function invitadosHTML() {
    const L = (SP.acceso && SP.acceso.invitados) || [];
    if (store.modo === 'local') return `<div class="card"><h2>👪 Invitados</h2><p class="small muted">Cuando la app esté conectada a Firebase, aquí añadirás el correo de Google de quien quieras que pueda mirar (tu madre, por ejemplo). Los invitados lo ven todo pero no pueden cambiar nada.</p></div>`;
    return `<div class="card"><h2>👪 Invitados <span class="tag">${L.length}</span></h2><p class="small" style="margin-top:-4px">Pueden mirarlo todo, pero no cambiar nada. Entran con su cuenta de Google.</p>
      ${L.length ? L.map(e => `<div class="row invi"><span class="grow">👀 ${esc(e)}<input class="invnombre" data-invnombre="${esc(String(e).toLowerCase())}" value="${esc(((SP.acceso.nombres || {})[String(e).toLowerCase()]) || '')}" placeholder="Nombre en las cartas (p. ej. Abuela Teresa)" maxlength="30"></span><button class="btn ghost sm" data-a="invQuitar" data-e="${esc(e)}" aria-label="Quitar a ${esc(e)}">Quitar</button></div>`).join('') : '<p class="small muted">Aún no hay invitados.</p>'}
      <label class="f" for="invNuevo">Correo de Google del invitado</label><div class="row" style="gap:8px"><input type="email" id="invNuevo" class="grow" placeholder="nombre@gmail.com" autocomplete="off" autocapitalize="off"><button class="btn sm" data-a="invAnadir">Añadir</button></div>
      <p class="small muted" style="margin-bottom:0">Tú y Lorena no hacéis falta aquí: sois administradores desde las reglas de Firebase.</p></div>`;
  }
  function papaAjustes(C) {
    const c = S.config;
    let h = cabPapa(C);
    h += `<button class="btn ghost sm" data-a="tab" data-t="hoy" style="margin-bottom:12px">‹ Volver</button>`;
    if (SP.invitado) {
      h += `<div class="card"><h2>👀 Estás de visita</h2><p class="small">Has entrado como <b>${esc((usuario && usuario.email) || '')}</b>. Puedes mirar todo lo que hace la familia, pero los ajustes y los datos solo los cambian papá y Lorena.</p>
        <div class="row wrapr"><button class="btn ghost sm" data-a="cambiarPerfil">Cambiar de persona</button><button class="btn ghost sm" data-a="salir">Cerrar sesión</button></div></div>`;
      return `<div class="wrap">${h}</div>`;
    }
    if (LS.mundo) h += `<div class="card"><h2>🌦️ El mundo vivo</h2><p class="small" style="margin-top:-4px">La viñeta del sitio donde estás sigue tu hora: amanece, atardece y se hace de noche contigo. Si quieres, también el tiempo: si llueve donde estás tú, llueve en ${LS.JUG && LS.JUG.id === 'tania' ? 'Hogwarts' : 'la Comarca'}.</p><p class="small muted">La ubicación se guarda solo en este móvil, nunca en la nube. El tiempo viene de Open-Meteo.</p>${LS.mundo.activo() ? '<button class="btn ghost sm" data-a="mundoQuitar">Quitar el tiempo real</button>' : '<button class="btn sm" data-a="mundoActivar">Activar el tiempo real</button>'}</div>`;
    h += `<div class="card"><h2>⚙️ Ajustes</h2>
      <label class="f">Día de inicio del viaje</label><input type="date" data-cfg="inicio" value="${esc(c.inicio)}">
      ${LS.JUG.habito ? `<div class="kmrow"><div><label class="f">Precio de una cerveza (€)</label><input type="number" step="0.1" data-cfg="precioCerveza" value="${esc(c.precioCerveza)}"></div>
      <div><label class="f">Cervezas al día antes</label><input type="number" step="0.5" data-cfg="cervezasDia" value="${esc(c.cervezasDia)}"></div></div>` : `<label class="f">Tu altura (cm) · para tus raciones y tu cintura</label><input type="number" step="1" data-cfg="altura" value="${esc(c.altura || 166)}">`}
      <div class="kmrow"><div><label class="f">Meta de km al día (racha y misiones)</label><input type="number" step="0.5" data-cfg="metaDia" value="${esc(c.metaDia || 4)}"></div>
      <div><label class="f">Km para vencer al jefe semanal</label><input type="number" step="1" data-cfg="metaSemana" value="${esc(c.metaSemana || 25)}"></div></div>
      <label class="f">Largo de tu paso (m) · para pasar pasos a km</label><input type="number" step="0.01" data-cfg="zancada" value="${esc(c.zancada)}">
      <p class="small muted">Con 0,72 m, 7.000 pasos ≈ 5 km.</p></div>`;
    if (LS.JUG.padre) h += `<div class="card"><h2>🔑 Código de papá</h2><p class="small">${c.pins && c.pins.papa ? 'Tienes código. Con él, o con la clave de Lorena, se confirman los bocaditos de las niñas.' : 'Crea un código de 4 números para confirmar los bocaditos de Lucía y Mar. También vale la clave de Lorena.'}</p>
      <button class="btn ghost sm" data-a="modalPinPapa">${c.pins && c.pins.papa ? 'Cambiar mi código' : 'Crear mi código'}</button></div>`;
    if (LS.JUG.padre) h += taniaAjustesHTML();
    if (LS.JUG.padre) h += `<div class="card"><h2>🛡️ Clave de Lorena</h2><p class="small">${S.config.pins && S.config.pins.lorena ? 'Lorena tiene clave. Si la olvida, bórrala y creará otra al entrar.' : 'Lorena aún no ha creado su clave: la inventará la primera vez que entre en su perfil.'}</p>
      ${S.config.pins && S.config.pins.lorena ? '<button class="btn ghost sm" data-a="borrarPin" data-k="lorena">Borrar la clave de Lorena</button>' : ''}</div>`;
    h += `<div class="card"><h2>💾 Copia de seguridad</h2><div class="row wrapr"><button class="btn ghost sm" data-a="exportar">Descargar copia</button>
      <label class="btn ghost sm">Restaurar copia<input type="file" accept="application/json" data-a2="importar" hidden></label></div></div>`;
    h += conexionHTML();
    h += `<div class="card"><h2>👤 Sesión</h2><p class="small">${store.modo === 'local' ? 'Modo prueba en este dispositivo.' : 'Conectado como ' + esc((usuario && usuario.email) || '')}</p>
      <div class="row wrapr"><button class="btn ghost sm" data-a="cambiarPerfil">Cambiar de persona</button>
      ${store.modo !== 'local' ? '<button class="btn ghost sm" data-a="salir">Cerrar sesión</button>' : ''}</div></div>`;
    if (LS.JUG.padre) h += invitadosHTML();
    h += LS.JUG.padre ? `<div class="card"><h2>🌱 Empezar de cero</h2><p class="small">Para cuando acabe la semana de prueba. Borra kilómetros, comidas, sesiones, logros, lecturas y los sellos de las niñas, y pone la fecha de inicio del viaje.</p>
      <p class="small muted">Se conservan los códigos, la clave de Lorena, los invitados, tus sesiones propias, tus favoritos y estos ajustes. La libreta de Tania no se toca. Antes descarga una copia por si acaso.</p>` : `<div class="card"><h2>🌱 Empezar de cero</h2><p class="small">Para cuando acabe la semana de prueba. Borra tus kilómetros, comidas, sesiones, logros, lecturas y pegatinas, y pone la fecha de inicio de tus siete cursos.</p>
      <p class="small muted">Se conservan tu clave, tus sesiones propias, tus favoritos y estos ajustes. Lo de papá no se toca. Antes descarga una copia por si acaso.</p>`;
    h += `
      <button class="btn red sm" data-a="modal" data-m="reiniciar">Empezar de cero…</button></div>`;
    h += `<div class="card creditos"><h2>📜 Créditos</h2><p class="small" style="margin:0">Sellos de las cartas, pegatinas e iconos: <a href="https://game-icons.net" target="_blank" rel="noopener">game-icons.net</a>, por ${esc((LS.GI_AUTORES || []).map(a => ({ lorc: 'Lorc', delapouite: 'Delapouite', skoll: 'Skoll', sbed: 'Sbed', 'caro-asercion': 'Caro Asercion', 'pepijn-poolman': 'Pepijn Poolman', rihlsul: 'Rihlsul', sparker: 'Sparker', 'carl-olsen': 'Carl Olsen', darkzaitzev: 'DarkZaitzev' })[a] || a).join(', '))}, con licencia CC BY 3.0.<br>Tipografías con licencia SIL OFL. Mapas, textos, viñetas y runas: hechos para La Senda.</p></div>`;
    if (store.modo === 'local') h += `<div class="card"><h2>🧪 Modo prueba</h2><div class="row wrapr"><button class="btn soft sm" data-a="ejemplo">Cargar datos de ejemplo</button><button class="btn red sm" data-a="borrarTodo">Borrar todo</button></div></div>`;
    return `<div class="wrap">${h}</div>`;
  }

  /* ================= RINCÓN (Lucía, Mar) y GUARDIANA (Lorena) ================= */
  /* v63 · las niñas (y mamá) ven el mismo mapa que papá y Tania: la viñeta de la parada y el atlas */
  function mapaFamiliaHTML(r, prog, idx, quien, kmHoy) {
    const atlas = LS.tieneAtlas && LS.tieneAtlas(r)
      ? LS.atlasHTML(r, prog, { sel: (ui.atlasSel || {})[r.id], nombre: quien, perfil: ui.perfil, kmHoy: kmHoy || 0, paseo: kmHoy ? ui.atlasPaseo : null })
      : mapaSVG(r, prog, true);
    return `<div class="mapafam">${escenaParada(r, idx, prog, { sinMundo: true })}<div class="mapafam-atlas">${atlas}</div></div>`;
  }
  /* de la libreta de Tania solo se enseña por dónde va: ni comidas, ni ejercicios, ni diario */
  function mapaTaniaHTML() {
    if (!ST || !ST.config) return '';
    const s0 = S; S = ST; LS.usarJugador('tania');
    try {
      const ra = S.config.rutaActiva || { id: 'cursos', desdeKm: 0 };
      const r = LS.RUTAS.find(x => x.id === ra.id) || LS.RUTAS.find(x => x.id === 'cursos');
      if (!r) return '';
      let tot = 0; for (const d of Object.values(S.dias || {})) tot += kmDia(d);
      const prog = clamp(tot - (Number(ra.desdeKm) || 0), 0, r.km);
      let idx = 0; r.hitos.forEach((h, i) => { if (h.km <= prog + 1e-9) idx = i; });
      const sig = r.hitos[idx + 1];
      return `<div class="card accent mapatania"><h2>🦉 ¿Por dónde va la tía Tania?</h2>
        <p class="small" style="margin-bottom:6px">${esc(r.emoji || '🦉')} Está en <b>${esc(r.hitos[idx].nombre)}</b>${sig ? `, de camino a <b>${esc(sig.nombre)}</b>` : ''} · ${fmtKm(prog)} km de ${fmtKm(r.km)}</p>
        ${mapaFamiliaHTML(r, prog, idx, 'Tania', 0)}</div>`;
    } catch (e) { console.error('mapa de Tania', e); return ''; }
    finally { S = s0; activar(); }
  }
  function resumenPapa(C) {
    const d = S.dias[hoy()] || {};
    const nc = LS.CHECKS_COMIDA.filter(k => comOn(d, k.id)).length;
    return `<div class="card accent"><h2>🥾 ¿Cómo va papá hoy?</h2>
      <div class="stat"><div><b>${fmtKm(kmDia(d))}</b><span>km hoy</span></div><div><b>${(d.ejercicio || []).length}</b><span>ejercicios</span></div><div><b>${nc}/5</b><span>comida sana</span></div></div>
      <div class="stat"><div><b>${C.racha}</b><span>días sin cerveza</span></div><div><b>${C.nivel}</b><span>nivel</span></div><div><b>${fmtKm(C.totalKm)}</b><span>km en total</span></div></div>
      <p class="small" style="margin-bottom:6px">${esc(C.ruta.emoji)} Está en <b>${esc(C.ruta.hitos[C.idx].nombre)}</b>${C.sig ? `, de camino a <b>${esc(C.sig.nombre)}</b>` : ''}</p>
      ${mapaFamiliaHTML(C.ruta, C.prog, C.idx, 'Papá', kmDia(d))}
      <div style="margin-top:8px">${tarjetaJefe(C, true)}</div>
      <div class="small">🎯 Misiones de hoy: ${C.G.misionesHoy.filter(x => x.ok).length} de 3 ${C.G.misionesHoy.map(x => x.ok ? '✅' : '⬜').join('')}</div>
      ${d.platos && COMIDAS.some(([k]) => d.platos[k]) ? `<div class="small" style="margin-top:10px"><b>🍽️ Hoy papá ha comido:</b>${COMIDAS.filter(([k]) => d.platos[k]).map(([k, n]) => `<div>${n}: ${esc(d.platos[k])}</div>`).join('')}</div>` : ''}</div>`;
  }
  function sellar() {
    const d = S.dias[hoy()] || {}, mio = (d.sellos || {})[ui.perfil];
    return `<div class="card"><h2>✨ Sella el día de papá</h2><div class="sellos">${Object.entries(SELLOS).map(([k, s]) => `<button class="sello ${mio === k ? 'on' : ''}" data-a="sellar" data-v="${k}"><span class="e">${s.e}</span>${s.n}</button>`).join('')}</div></div>`;
  }
  function tilesCrear() {
    // v71 · tarjetas de pergamino con icono grabado; la carta, la primera y a todo el ancho
    const guardiana = ui.perfil === 'lorena', aT = ui.para === 'tania' && !guardiana;
    const q = quedanDibujos();
    const SUB = { mensaje: aT ? 'Por lechuza, con sellos de correos' : 'Con lacre, sellos y tu firma en runas', pegatina: 'Troquelada, lacre, parche…', medalla: 'Fórjasela en oro o mithril', reto: 'Una misión con premio', ruta: 'Inventa un camino nuevo', cancion: 'Una para caminar' };
    const orden = ['mensaje', 'pegatina', 'dibujo', 'medalla', 'reto', 'ruta', 'cancion'].filter(k => TIPOS[k] && !TIPOS[k].oculto);
    return `<div class="tiles tiles3">${orden.map(k => {
      const t = TIPOS[k], agot = k === 'dibujo' && q === 0;
      const sub = k === 'dibujo' ? (q != null ? (q ? `Te ${q === 1 ? 'queda 1 obra' : `quedan ${q} obras`} esta semana` : 'El lunes, 2 obras nuevas') : 'Pinta lo que quieras') : SUB[k];
      return `<button class="tile ${k === 'mensaje' ? 'grande' : ''} ${agot ? 'agotado' : ''}" data-a="${agot ? 'sinDibujos' : 'crear'}" data-t="${k}">${LS.giSVG(LS.GI_TIPOS[k] || 'present', '', 'tgi')}<span class="ttx"><b>${esc(t.n)}</b><i>${esc(sub)}</i>${NECESITA_OK[k] && !guardiana && !aT ? '<em>mamá lo revisa</em>' : ''}</span></button>`;
    }).join('')}</div>`;
  }
  // las obras de arte ocupan: cada niña tiene 2 por semana (de lunes a domingo)
  const DIBUJOS_SEMANA = 2;
  function quedanDibujos(perfil) {
    perfil = perfil || ui.perfil; if (perfil !== 'lucia' && perfil !== 'mar') return null;
    const lunes = lunesDe(hoy());
    return Math.max(0, DIBUJOS_SEMANA - S.items.filter(i => i.tipo === 'dibujo' && i.autor === perfil && fechaDeTs(i.creado) >= lunes).length);
  }
  function misEnvios() {
    const mios = S.items.filter(i => i.autor === ui.perfil).sort((a, b) => b.creado - a.creado);
    if (!mios.length) return `<div class="card center"><div style="font-size:44px">📭</div><p>Todavía no has enviado nada. ¡Crea algo bonito!</p></div>`;
    return `<div class="card"><h2>📬 Lo que has enviado</h2>${mios.map(i => {
      const th = thumb(i);
      const est = i.estado === 'pendiente' ? '<span class="tag gold">⏳ Mamá lo está mirando</span>'
        : i.estado === 'devuelto' ? `<span class="tag red">↩️ Para mejorar</span>${i.nota ? `<div class="small">“${esc(i.nota)}”</div>` : ''}`
          : i.abierto ? '<span class="tag green">👀 ¡Papá lo ha visto!</span>' : '<span class="tag purple">🎁 En el cofre de papá</span>';
      const er = i.tipo === 'reto' && i.estado === 'aprobado' ? estadoReto(i).e : '';
      const extra = er === 'ok' ? ' <span class="tag green">🏆 ¡Cumplido!</span>' : er === 'esperando' ? ' <span class="tag gold">🔏 Te toca el sello</span>' : er === 'activo' ? ' <span class="tag">⚔️ Papá está en ello</span>' : er === 'escapado' ? ' <span class="tag">🍃 Se escapó</span>' : '';
      return `<div class="envio"><div class="th">${th}</div><div class="grow"><b>${esc(titulo(i))}</b><div>${est}${extra}</div></div>${i.estado !== 'aprobado' ? `<button class="iconbtn" data-a="borrarItem" data-id="${i.id}" title="Borrar">🗑️</button>` : ''}</div>`;
    }).join('')}</div>`;
  }

  // v82 · las niñas escriben también a los invitados (abuela, tías…) desde Crear: va por el buzón
  function parafamiliaHTML() {
    const inv = invitadosBuzon(); if (!inv.length || !LS.buzon) return '';
    return `<div class="parafam"><span class="small muted">o escríbele una carta a…</span><div class="parafam-b">${inv.map(i => `<button data-a="buzEscribirA" data-v="${i.k}">${LS.giSVG('love-letter')}<span>${esc(i.n)}</span></button>`).join('')}</div></div>`;
  }
  function vistaRincon() {
    const C = calc(), p = LS.FAMILIA[ui.perfil];
    if (ui.crear) return `<div class="wrap">${vistaCrear()}</div>`;
    const tab = ui.tab || 'aventura';
    let h = cabecera(`¡Hola, ${esc(p.nombre)}!`, `${p.papel} de la Compañía`);
    if (tab === 'aventura') h += aventuraHTML(ui.perfil);
    if (tab === 'inicio') { const ab = C.recibidos.filter(i => i.abierto); h += sellosPendientesHTML() + resumenPapa(C) + mapaTaniaHTML() + sellar() + vitrinaHTML(ab, false) + galeriaHTML(ab) + albumHTML(ab); }
    if (tab === 'crear') { const pa = ui.para || 'papa'; h += `<h2 style="margin:4px 0 8px">¿A quién se lo mandas?</h2><div class="tabs2 parapicker"><button class="${pa === 'papa' ? 'on' : ''}" data-a="para" data-v="papa">🥾 Papá</button><button class="${pa === 'tania' ? 'on' : ''}" data-a="para" data-v="tania">🦉 Tía Tania</button></div>${parafamiliaHTML()}
      <h2 style="margin:12px 0 12px">¿Qué le mandas a ${pa === 'tania' ? 'la tía Tania' : 'papá'}?</h2>` + tilesCrear(); }
    if (tab === 'envios') h += misEnvios();
    const pend = S.items.filter(i => i.autor === ui.perfil && i.estado === 'devuelto').length;
    return `<div class="wrap">${h}</div>` + nav([{ id: 'aventura', e: '🗺️', n: 'Mi aventura' }, { id: 'inicio', e: '🏡', n: 'Papá' }, { id: 'crear', e: '✨', n: 'Crear' }, { id: 'envios', e: '📬', n: 'Enviados', badge: pend || '' }], tab);
  }

  /* pinta los puntos del código sin repintar toda la pantalla: así el teclado no parpadea */
  function pintaPin(v, mal) {
    const P = document.querySelector('.pin'); if (!P) return render();
    [...P.children].forEach((x, i) => x.classList.toggle('on', v.length > i));
    if (mal) { P.classList.remove('mal'); void P.offsetWidth; P.classList.add('mal'); }
  }
  function modalCodigoPadres(M) {
    const pins = S.config.pins || {}, hay = pins.lorena || pins.papa, E = LS.estadoPas(S.config, M.p);
    const txt = M.retoFin ? `¡Último paso del reto de la semana! Que papá o mamá lo revisen y pongan su código para ganar las estrellas.${E.pendientes ? ` También se confirmarán ${E.pendientes} ${E.pendientes === 1 ? 'bocadito pendiente' : 'bocaditos pendientes'}.` : ''}`
      : `${E.pendientes} ${E.pendientes === 1 ? 'bocadito espera' : 'bocaditos esperan'} para convertirse en ${E.pendientes === 1 ? 'sello' : 'sellos'}. Que papá o mamá pongan su código.`;
    if (!hay) return `<div class="reveal stack"><div class="e">🔑</div><h2>Falta el código</h2><p>Para guardar los bocaditos y cerrar los retos, papá o mamá tienen que tener un código. Papá lo crea en <b>Ajustes</b> y mamá al entrar en su perfil.</p>
      <p class="small">Mientras tanto, el bocadito se queda guardado como ⏳ pendiente.</p><button class="btn block" data-a="cerrarModal">Entendido</button></div>`;
    return `<div class="reveal stack"><div class="e">🔑</div><h2>Código de papá o mamá</h2><p>${txt}</p>
      <div class="pin">${[0, 1, 2, 3].map(i => `<i class="${(ui.pasPin || '').length > i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-a="pasPinN" data-v="${n}">${n}</button>`).join('')}<span></span><button data-a="pasPinN" data-v="0">0</button><button data-a="pasPinN" data-v="x">⌫</button></div>
      <button class="btn ghost block" data-a="cerrarModal">${M.retoFin ? 'Luego' : 'Luego (se queda ⏳ pendiente)'}</button></div>`;
  }

  /* ---------- Mi aventura: pasaporte de sabores, reto semanal y trofeos ---------- */
  function pasaporteHTML(perfil) {
    const E = LS.estadoPas(S.config, perfil), cat = ui.pasCat || 'todos';
    const lista = LS.PASAPORTE.filter(a => cat === 'todos' || a.cat === cat);
    return `<div class="card pasaporte"><h2>🗺️ ${perfil === 'papa' ? 'Mi pasaporte' : 'Pasaporte de sabores'} <span class="tag">${E.probados.length}/${LS.PASAPORTE.length}</span></h2>
      <p class="small" style="margin-top:-4px">Cada bocadito es un sello. Con ${LS.CONQUISTA} sellos, el alimento queda <b>conquistado</b>, ¡aunque todavía no te guste!</p>
      <div class="chips pascats">${[['todos', '🌍', 'Todos']].concat(Object.entries(LS.CAT_PAS).map(([k, [e, n]]) => [k, e, n])).map(([k, e, n]) => `<button class="chip ${cat === k ? 'on' : ''}" data-a="pasCat" data-v="${k}">${e} ${n}</button>`).join('')}</div>
      <div class="pasgrid">${lista.map(a => { const b = (E.B[a.id] || []), nb = b.length, cq = nb >= LS.CONQUISTA, ult = b[nb - 1];
        const pend = (E.B0[a.id] || []).length - nb;
        return `<button class="pasali ${nb ? 'prob' : ''} ${cq ? 'conq' : ''}" data-a="pasVer" data-id="${a.id}" data-p="${perfil}"><span class="pe">${a.e}</span><span class="pn">${esc(a.n)}</span>
          ${cq ? '<span class="pnum">🏰 ¡conquistado!</span>' : `<span class="pbar" aria-hidden="true"><i style="width:${Math.min(nb, LS.CONQUISTA) / LS.CONQUISTA * 100}%"></i></span><span class="pnum">${nb} de ${LS.CONQUISTA}</span>`}${ult ? `<span class="pcara">${{ si: '😋', mas: '😐', aun: '🙂' }[ult.c] || ''}</span>` : ''}${pend ? `<span class="ppend">⏳${pend > 1 ? pend : ''}</span>` : ''}</button>`; }).join('')}</div>
      ${E.pendientes && perfil !== 'papa' ? `<button class="btn soft block" style="margin-top:10px" data-a="pasCodigo" data-p="${perfil}">⏳ ${E.pendientes} ${E.pendientes === 1 ? 'bocadito espera' : 'bocaditos esperan'} el código de papá o mamá</button>` : ''}</div>`;
  }
  function aventuraHTML(perfil) {
    const E = LS.estadoPas(S.config, perfil), H = hoy(), lunes = lunesDe(H), Rt = LS.retoNinaSemana(lunes), rp = E.RT[lunes] || {}, n = rp.n || 0, ok = n >= Rt.n;
    const pr = E.sig ? Math.round((E.estrellas - E.rango[0]) / (E.sig[0] - E.rango[0]) * 100) : 100;
    let h = `<div class="card rangonina"><div class="row" style="gap:12px"><span class="rne">${E.rango[1]}</span><div class="grow"><b style="font-size:18px">${E.rango[2]}</b><div class="small">⭐ ${E.estrellas} estrellas${E.sig ? ` · ${E.sig[0] - E.estrellas} para ${E.sig[1]} ${E.sig[2]}` : ' · ¡rango máximo!'}</div>
      <div class="progress" style="height:8px;margin-top:6px"><i style="width:${pr}%"></i></div></div></div>
      <div class="row small" style="margin-top:10px;gap:14px;justify-content:space-around"><span>👅 <b>${E.probados.length}</b> probados</span><span>🏰 <b>${E.conq.length}</b> conquistados</span><span>😋 <b>${E.gusta}</b> me gustan</span></div></div>`;
    h += `<div class="card retonina marca ${ok ? 'ok' : ''}"><div class="row"><h2 class="grow" style="margin:0">🎯 Reto de la semana</h2><span class="tag ${ok ? 'green' : ''}">${ok ? '✓ +15 ⭐' : '+15 ⭐'}</span></div>
      <div class="row" style="gap:12px;margin-top:8px;align-items:flex-start"><span style="font-size:34px;line-height:1">${Rt.e}</span><div class="grow"><b>${esc(Rt.t)}</b><p class="small" style="margin:2px 0 8px">${esc(Rt.x)}</p>
      <div class="progress" style="height:10px"><i style="width:${Math.min(100, n / Rt.n * 100).toFixed(0)}%"></i></div>
      <div class="row" style="margin-top:8px;gap:8px"><span class="grow">${n} de ${Rt.n}</span><button class="btn ghost sm" data-a="retoNina" data-n="-1" data-p="${perfil}" ${n ? '' : 'disabled'} aria-label="Quitar uno">−</button><button class="btn sm" data-a="retoNina" data-n="1" data-p="${perfil}" ${ok ? 'disabled' : ''}>¡Hecho! +1</button></div></div></div>
      <p class="small muted" style="margin:8px 0 0">Tienes toda la semana. Si no sale, el lunes llega otro.</p></div>`;
    const TR = Object.entries(S.config.trofeos || {}).filter(([, t]) => t && !t.borrado && t.para === perfil);
    if (TR.length) h += `<div class="card trofeos"><h2>🏆 Mis trofeos</h2>${TR.map(([id, t]) => { const st = LS.trofeoEstado(S.config, t), au = (LS.FAMILIA[t.por] || {}).nombre || 'Papá';
      return `<div class="trofeo ${st.ok ? 'ok' : ''}"><span class="te">${esc(t.e || '🏆')}</span><div class="grow"><b>${esc(t.nombre)}</b><div class="small">${esc(LS.trofeoTexto(t))} · de ${esc(au)}</div>
        <div class="progress" style="height:8px;margin-top:4px"><i style="width:${(st.v / st.n * 100).toFixed(0)}%"></i></div><div class="small" style="margin-top:2px">${st.ok ? `🎉 ¡Conseguido!${t.premio ? ` Premio: <b>${esc(t.premio)}</b>` : ''}` : `${st.v} de ${st.n}${t.premio ? ` · Premio: ${esc(t.premio)}` : ''}`}</div></div></div>`; }).join('')}</div>`;
    const cd = LS.PASAPORTE[Math.abs(Math.round(Date.parse(H) / 864e5)) % LS.PASAPORTE.length];
    h += `<button class="card curiosidad" data-a="pasVer" data-id="${cd.id}" data-p="${perfil}"><span class="ce">${cd.e}</span><span class="grow"><b>🔍 ¿Sabías que…? · ${esc(cd.n)}</b><span class="small">${esc((LS.EDAD[perfil] || 9) < 8 ? cd.c6 : cd.c9)}</span></span></button>`;
    h += pasaporteHTML(perfil);
    h += `<div class="card"><h2>🎖️ Mis medallas <span class="tag">${E.medallas.filter(m => m[2]).length}/${E.medallas.length}</span></h2><div class="medninas">${E.medallas.map(([e, n, ok]) => `<div class="mn ${ok ? 'ok' : ''}"><span>${ok ? e : '🔒'}</span><small>${esc(n)}</small></div>`).join('')}</div></div>`;
    return h;
  }
  function aventurasFamiliaHTML() {
    const per = ['lucia', 'mar'];
    let h = `<div class="card"><h2>🗺️ Las aventuras de Lucía y Mar</h2>`;
    per.forEach(pf => { const E = LS.estadoPas(S.config, pf), F = LS.FAMILIA[pf], lunes = lunesDe(hoy()), Rt = LS.retoNinaSemana(lunes), rn = (E.RT[lunes] || {}).n || 0;
      const ultimos = [];
      E.probados.forEach(k => E.B[k].forEach(x => ultimos.push([x.f, k, x.c]))); ultimos.sort((a, b) => b[0] < a[0] ? -1 : 1);
      h += `<div class="avfam"><div class="row"><b class="grow">${F.emoji} ${F.nombre} · ${E.rango[1]} ${E.rango[2]}</b><span class="tag">⭐ ${E.estrellas}</span></div>
        <div class="small">👅 ${E.probados.length} probados · 🏰 ${E.conq.length} conquistados · 🎯 reto: ${rn}/${Rt.n}${E.pendientes ? ` · ⏳ ${E.pendientes} sin confirmar` : ''}</div>
        ${ultimos.length ? `<div class="small muted">Lo último: ${ultimos.slice(0, 3).map(([f, k, c]) => `${(LS.pasAli(k) || {}).e || ''} ${{ si: '😋', mas: '😐', aun: '🙂' }[c] || ''}`).join(' · ')}</div>` : ''}</div>`; });
    const TR = Object.entries(S.config.trofeos || {}).filter(([, t]) => t && !t.borrado);
    h += TR.length ? `<div class="pasillo" style="margin:10px 0 4px">🏆 Trofeos en juego</div>${TR.map(([id, t]) => { const st = LS.trofeoEstado(S.config, t);
      return `<div class="trofeo ${st.ok ? 'ok' : ''}"><span class="te">${esc(t.e || '🏆')}</span><div class="grow"><b>${esc(t.nombre)}</b> <span class="small">para ${esc(LS.FAMILIA[t.para].nombre)}</span><div class="small">${esc(LS.trofeoTexto(t))} · ${st.ok ? '🎉 ¡conseguido!' : `${st.v} de ${st.n}`}${t.premio ? ` · ${esc(t.premio)}` : ''}</div></div><button class="iconbtn" data-a="trofeoBorrar" data-id="${id}" title="Quitar trofeo">✕</button></div>`; }).join('')}` : '';
    h += `<div class="row" style="gap:8px;margin-top:10px"><button class="btn grow" data-a="modal" data-m="trofeo">🏆 Ponerles un trofeo</button>${ui.perfil === 'papa' ? `<button class="btn ghost" data-a="pasPapa">🗺️ Mi pasaporte</button>` : ''}</div>
      <p class="small muted" style="margin:8px 0 0">Se premia probar un bocadito, nunca acabarse el plato. Ellas marcan sus bocaditos.</p></div>`;
    if (ui.pasPapa && ui.perfil === 'papa') h += pasaporteHTML('papa');
    return h;
  }

  function vistaGuardiana() {
    const C = calc();
    if (ui.crear) return `<div class="wrap">${vistaCrear()}</div>`;
    const pend = S.items.filter(i => i.estado === 'pendiente').sort((a, b) => a.creado - b.creado);
    const tab = ui.tab || (pend.length ? 'revisar' : 'inicio');
    let h = cabecera('¡Hola, Lorena!', 'Guardiana de la Compañía');
    if (tab === 'revisar') {
      h += pend.length ? `<p class="small muted">Lo que aprobéis le llega a papá como un cofre sorpresa.</p>` + pend.map(i => `<div class="card"><div class="row" style="margin-bottom:8px"><span class="tag purple">${TIPOS[i.tipo].e} ${TIPOS[i.tipo].n}</span><span class="small muted">de ${esc((LS.FAMILIA[i.autor] || {}).nombre)}</span></div>
        ${contenido(i, false)}<div class="row" style="margin-top:12px"><button class="btn grow" data-a="aprobar" data-id="${i.id}">✅ Aprobar</button><button class="btn ghost" data-a="modal" data-m="devolver" data-id="${i.id}">↩️ Devolver</button></div></div>`).join('')
        : `<div class="card center"><div style="font-size:48px">✅</div><p>No hay nada pendiente de revisar.</p></div>`;
    }
    if (tab === 'inicio') h += sellosPendientesHTML() + aventurasFamiliaHTML() + resumenPapa(C) + mapaTaniaHTML() + sellar();
    if (tab === 'crear') h += `<h2 style="margin:4px 0 12px">Mandar algo a papá</h2>` + tilesCrear() + `<div style="height:14px"></div>` + misEnvios();
    if (tab === 'ajustes') {
      h += `<div class="card"><h2>🔑 Tu clave</h2><p class="small">Lucía y Mar entran sin clave. Tu clave protege la revisión de lo que envían.</p>
        <button class="btn ghost sm" data-a="cambiarPin">Cambiar mi clave</button></div>
        <div class="card"><h2>📜 Ya revisado</h2>${S.items.filter(i => i.estado !== 'pendiente' && NECESITA_OK[i.tipo]).slice(-15).reverse().map(i => `<div class="envio"><div class="th">${thumb(i)}</div><div class="grow"><b>${esc(titulo(i))}</b><div class="small muted">${esc((LS.FAMILIA[i.autor] || {}).nombre)} · ${i.estado === 'aprobado' ? 'aprobado' : 'devuelto'}</div></div></div>`).join('') || '<p class="small muted">Nada aún.</p>'}</div>`;
    }
    return `<div class="wrap">${h}</div>` + nav([{ id: 'revisar', e: '✅', n: 'Revisar', badge: pend.length || '' }, { id: 'inicio', e: '🏡', n: 'Papá' }, { id: 'crear', e: '✨', n: 'Crear' }, { id: 'ajustes', e: '⚙️', n: 'Ajustes' }], tab);
  }

  /* ---------- crear ---------- */
  function vistaCrear() {
    const t = ui.crear, D = ui.draft, T = TIPOS[t];
    let h = `<div class="row" style="margin-bottom:12px"><button class="btn ghost sm" data-a="cerrarCrear">‹ Volver</button><h2 class="grow" style="margin:0">${T.e} ${T.n}</h2></div><div class="card">`;
    const pie = (txt) => `<label class="f">${txt || 'Mensaje (opcional)'}</label><input type="text" data-d="texto" value="${esc(D.texto || '')}" maxlength="120" placeholder="¡Ánimo, papi!">`;
    switch (t) {
      case 'pegatina': {
        // v66 · pegatinas v3: iconos de game-icons y formas con tema
        const C = calc(), P = draftPeg(D), paso = D.paso || 'dibujo', aT = ui.para === 'tania' && ui.perfil !== 'lorena';
        const U = o => LS.pegatinaURL3(Object.assign({}, P, o));
        const bloqDe = k => { const b = LS.PEG_BLOQUEOS[LS.PEG3_BLOQUEO[k] || (LS.PEG_DIBUJOS[k] || {}).bloqueo]; return b && !b.ok(C) ? b : null; };
        const comp = !LS.GI[P.dibujo];
        const pasos = [['dibujo', 'oak-leaf', 'Dibujo'], ['forma', 'present', 'Forma'], ['color', 'quill-ink', 'Color']].concat(comp ? [['acces', 'pointy-hat', 'Accesorio']] : []).concat([['palabra', 'love-letter', 'Palabra'], ['acabado', 'sparkles', 'Acabado']]);
        h += `<div class="taller"><div class="tprev"><img id="prevTaller" src="${LS.pegatinaURL3(P)}" alt="Tu pegatina"><button class="btn ghost sm" data-a="pegAzar">🎲 Sorpréndeme</button></div>
          <div class="tpasos">${pasos.map(([k, ic, n]) => `<button class="${paso === k ? 'on' : ''}" data-a="draft" data-k="paso" data-v="${k}"><span>${LS.giSVG(LS.GI[ic] ? ic : 'sparkles')}</span>${n}</button>`).join('')}</div><div class="tpanel">`;
        if (paso === 'dibujo') {
          const cat = LS.PEG3_CATS[D.cat] ? D.cat : (comp ? 'compania' : LS.peg3Cat(P.dibujo));
          const lista = cat === 'compania' ? Object.keys(LS.PEG_DIBUJOS).filter(k => LS.PEG_DIBUJOS[k].cat === 'compania') : LS.PEG3_GRUPOS[cat];
          const orden = aT ? ['magia', 'bosque', 'corazon', 'fuerza', 'comarca', 'compania'] : ['comarca', 'bosque', 'corazon', 'fuerza', 'magia', 'compania'];
          h += `<div class="chips tcats">${orden.map(k => `<button class="chip ${cat === k ? 'on' : ''}" data-a="draft" data-k="cat" data-v="${k}">${LS.giSVG(LS.PEG3_CAT_ICONO[k])} ${esc(LS.PEG3_CATS[k])}</button>`).join('')}</div>
            <div class="stickers">${lista.map(k => { const b = bloqDe(k), n = LS.GI[k] ? LS.GI[k].n : LS.PEG_DIBUJOS[k].n; return b
              ? `<button class="bloq" data-a="pegBloq" data-t="${esc(b.txt)}" title="${esc(n)}"><img src="${LS.pegatinaURL3({ v: 3, dibujo: k, forma: 'troquel' })}" alt=""><span class="cand">${LS.icono('candado')}</span></button>`
              : `<button class="${P.dibujo === k ? 'on' : ''}" data-a="pegDibujo" data-v="${k}" title="${esc(n)}"><img src="${LS.pegatinaURL3({ v: 3, dibujo: k, forma: 'troquel', color: P.color })}" alt="${esc(n)}"></button>`; }).join('')}</div>`;
        }
        if (paso === 'forma') h += `<div class="stickers">${Object.entries(LS.PEG3_FORMAS).map(([k, n]) => `<button class="${P.forma === k ? 'on' : ''}" data-a="draft" data-k="forma" data-v="${k}" title="${esc(n)}"><img src="${U({ forma: k })}" alt=""><span class="small">${esc(n)}</span></button>`).join('')}</div>`;
        if (paso === 'color') h += `<label class="f">${P.forma === 'parche' ? 'Color del bordado' : P.forma === 'lacre' ? 'Color de la cera' : 'Color del dibujo'}</label><div class="colores grandes">${(P.forma === 'parche' ? ['#f3e3bf', '#f0d28a'].concat(LS.PEG3_TINTAS) : LS.PEG3_TINTAS).map(c => `<button class="${P.color === c ? 'on' : ''}" style="background:${c}" data-a="draft" data-k="color" data-v="${c}"></button>`).join('')}</div>
          ${P.forma === 'troquel' && !comp || P.forma === 'lacre' ? '' : `<label class="f">Color del fondo</label><div class="colores grandes">${LS.PEG3_FONDOS.map(c => `<button class="${P.fondo === c ? 'on' : ''}" style="background:${c}" data-a="draft" data-k="fondo" data-v="${c}"></button>`).join('')}</div>`}`;
        if (paso === 'acces') h += `<div class="stickers">${Object.entries(LS.PEG_ACCES).map(([k, v]) => { const b = v.bloqueo && LS.PEG_BLOQUEOS[v.bloqueo] && !LS.PEG_BLOQUEOS[v.bloqueo].ok(C) ? LS.PEG_BLOQUEOS[v.bloqueo] : null; return b
          ? `<button class="bloq" data-a="pegBloq" data-t="${esc(b.txt)}" title="${esc(v.n)}"><img src="${U({ acces: k, palabra: '' })}" alt=""><span class="cand">${LS.icono('candado')}</span><span class="small">${esc(v.n)}</span></button>`
          : `<button class="${(P.acces || 'nada') === k ? 'on' : ''}" data-a="draft" data-k="acces" data-v="${k}" title="${esc(v.n)}"><img src="${U({ acces: k, palabra: '' })}" alt="${esc(v.n)}"><span class="small">${esc(v.n)}</span></button>`; }).join('')}</div>`;
        if (paso === 'palabra') { const W = LS.PEG3_PALABRAS; h += `<div class="chips"><button class="chip ${!P.palabra ? 'on' : ''}" data-a="draft" data-k="palabra" data-v="">Sin palabra</button>${(aT ? W.tania : W.papa).concat(W.todos).map(w => `<button class="chip ${P.palabra === w ? 'on' : ''}" data-a="draft" data-k="palabra" data-v="${esc(w)}">${esc(w)}</button>`).join('')}</div>
          <label class="f">O escribe la tuya</label><input type="text" data-d="palabra" maxlength="20" value="${esc(D.palabra || '')}" placeholder="${aT ? '¡Tía bruja!' : '¡Papi rey!'}">`; }
        if (paso === 'acabado') h += `<div class="stickers">${Object.entries(LS.PEG3_ACABADOS).map(([k, n]) => `<button class="${P.acabado === k ? 'on' : ''}" data-a="draft" data-k="acabado" data-v="${k}"><img src="${U({ acabado: k })}" alt=""><span class="small">${esc(n)}</span></button>`).join('')}</div>`;
        h += `</div></div>${pie()}`;
        break;
      }
      case 'dibujo': {
        const q = quedanDibujos();
        h += `<div id="artePlace"></div><label class="f">¿Cómo se llama tu obra?</label><input type="text" data-d="titulo" value="${esc(D.titulo || '')}" maxlength="50" placeholder="Papá y el dragón">
          ${q != null ? `<p class="small muted" style="margin:8px 0 0">${q === 2 ? 'Esta semana puedes mandar 2 obras.' : 'Esta es tu última obra de la semana. ¡Que sea especial!'}</p>` : ''}`;
        break;
      }
      case 'mensaje': {
        // v66 · carta con sellos de game-icons: Tierra Media si va a papá, mundo mágico si va a Tania
        const aT = ui.para === 'tania' && ui.perfil !== 'lorena', tema = aT ? 'cursos' : 'anillo', pest = D.pest === tema ? tema : 'comun', sel = D.sellos || [];
        h += `<label class="f">${aT ? 'Escribe a la tía Tania' : 'Escribe a papá'}</label><textarea data-d="texto" maxlength="400" placeholder="${aT ? 'Hoy me he acordado de ti…' : 'Te quiero mucho…'}">${esc(D.texto || '')}</textarea>
          <label class="f">Elige hasta 3 sellos <span class="muted">· ${sel.length} de 3</span></label>
          <div class="tabs2 sellotabs"><button class="${pest === 'comun' ? 'on' : ''}" data-a="draft" data-k="pest" data-v="comun">${LS.giSVG('hearts')} Sentimientos</button><button class="${pest === tema ? 'on' : ''}" data-a="draft" data-k="pest" data-v="${tema}">${LS.giSVG(aT ? 'owl' : 'oak-leaf')} ${aT ? 'Mundo mágico' : 'Tierra Media'}</button></div>
          <div class="sellosel">${LS.SELLOS_CARTA[pest].map(k => `<button class="${sel.includes(k) ? 'on' : ''}" data-a="sello" data-v="${k}">${LS.giSVG(k)}<span>${esc(LS.GI[k].n)}</span></button>`).join('')}</div>
          ${sel.length ? `<div class="small muted center" style="margin-top:8px">Elegidos: ${sel.map(k => esc(LS.GI[k].n.toLowerCase())).join(' · ')}</div>` : ''}
          <label class="f">P. D. <span class="muted">(opcional)</span></label><input type="text" data-d="pd" maxlength="90" value="${esc(D.pd || '')}" placeholder="${aT ? 'La lechuza tiene hambre, dale una galleta.' : 'Guárdame un trozo de pan de viaje.'}">`;
        break;
      }
      case 'foto':
        h += `<label class="btn soft block">📷 Hacer o elegir foto<input type="file" accept="image/*" data-a2="foto" hidden></label>
          ${D.img ? `<img src="${D.img}" style="margin-top:10px;border-radius:14px" alt="">` : ''}${pie('Qué es (opcional)')}`;
        break;
      case 'cancion':
        h += `<label class="f">Pega el enlace de YouTube</label><input type="url" data-d="url" value="${esc(D.url || '')}" placeholder="https://youtu.be/...">
          ${ytId(D.url) ? `<img src="https://i.ytimg.com/vi/${ytId(D.url)}/hqdefault.jpg" style="margin-top:10px;border-radius:14px" alt="">` : D.url ? '<p class="small" style="color:var(--red)">Ese enlace no parece de YouTube.</p>' : ''}
          ${pie('¿Por qué esta canción? (opcional)')}`;
        break;
      case 'medalla': {
        const m = draftMed(D), paso = D.paso || 'forma';
        const pasos = [['forma', 'crossed-swords', 'Forma'], ['metal', 'anvil', 'Metal'], ['cinta', 'hearts', 'Cinta'], ['icono', 'sparkles', 'Símbolo'], ['cond', 'archery-target', 'Cómo se gana']];
        h += `<div class="taller"><div class="tprev med"><img id="prevTaller" src="${LS.medallaURL2(m)}" alt="Tu medalla"></div>
          <label class="f">Nombre grabado</label><input type="text" data-d="nombre" maxlength="28" value="${esc(D.nombre || '')}" placeholder="Orden del brócoli valiente">
          <div class="tpasos">${pasos.map(([k, e, n]) => `<button class="${paso === k ? 'on' : ''}" data-a="draft" data-k="paso" data-v="${k}"><span>${LS.GI[e] ? LS.giSVG(e) : e}</span>${n}</button>`).join('')}</div><div class="tpanel">`;
        if (paso === 'forma') h += `<div class="stickers">${Object.entries(LS.MED_FORMAS).map(([k, n]) => `<button class="${m.forma === k ? 'on' : ''}" data-a="draft" data-k="forma" data-v="${k}"><img src="${LS.medallaURL2(Object.assign({}, m, { forma: k }))}" alt=""><span class="small">${esc(n)}</span></button>`).join('')}</div>`;
        if (paso === 'metal') h += `<div class="stickers">${Object.entries(LS.MED_METALES).map(([k, v]) => `<button class="${m.metal === k ? 'on' : ''}" data-a="draft" data-k="metal" data-v="${k}"><img src="${LS.medallaURL2(Object.assign({}, m, { metal: k }))}" alt=""><span class="small">${esc(v.n)}</span></button>`).join('')}</div>`;
        if (paso === 'cinta') h += `<label class="f">Color de la cinta</label><div class="colores grandes">${LS.MED_CINTAS.map(c => `<button class="${m.cinta[0] === c ? 'on' : ''}" style="background:${LS.tonoCuaderno(c)}" data-a="draft" data-k="cinta1" data-v="${c}"></button>`).join('')}</div>
          <label class="f">Color de la raya</label><div class="colores grandes">${LS.MED_CINTAS.map(c => `<button class="${m.cinta[1] === c ? 'on' : ''}" style="background:${LS.tonoCuaderno(c)}" data-a="draft" data-k="cinta2" data-v="${c}"></button>`).join('')}</div>`;
        if (paso === 'icono') h += `<div class="iconos-med">${LS.MED_ICONOS.map(k => `<button class="${m.icono === k ? 'on' : ''}" data-a="draft" data-k="icono" data-v="${k}" title="${k}">${LS.icono(k)}</button>`).join('')}</div>`;
        if (paso === 'cond') {
          const cid = D.cond || 'regalo', cd = LS.COND_MEDALLA.find(x => x.id === cid);
          h += `<p class="small muted" style="margin-top:0">¿Se la das ya, o papá tiene que ganársela? Si tiene que ganarla, la verá en su vitrina con una barra y, cuando lo consiga, ¡ceremonia!</p>
            <div class="conds"><button class="${cid === 'regalo' ? 'on' : ''}" data-a="draft" data-k="cond" data-v="regalo"><span>${LS.giSVG('present')}</span>Se la doy ya</button>${LS.COND_MEDALLA.map(c => `<button class="${cid === c.id ? 'on' : ''}" data-a="draft" data-k="cond" data-v="${c.id}"><span>${c.gi ? LS.giSVG(c.gi) : c.e}</span>${esc(c.c)}</button>`).join('')}</div>
            ${cd ? `<label class="f">¿Cuántos?</label><div class="seg">${cd.ops.map(n => `<button class="${Number(D.condN || cd.ops[1] || cd.ops[0]) === n ? 'on' : ''}" data-a="draft" data-k="condN" data-v="${n}">${n}</button>`).join('')}</div><p class="small"><b>Papá tendrá que:</b> ${esc(cd.t(Number(D.condN || cd.ops[1] || cd.ops[0])).toLowerCase())}, a partir de hoy.</p>` : ''}`;
        }
        h += `</div></div><label class="f">¿Por qué se la das? (opcional)</label><input type="text" data-d="motivo" maxlength="120" value="${esc(D.motivo || '')}" placeholder="Por ser el más valiente comiendo verdura">`;
        break;
      }
      case 'reto': {
        if (!D.clase) {
          h += `<p class="small muted" style="margin-top:0">¿Qué clase de reto le mandas a papá?</p><div class="clases">${Object.entries(LS.CLASES_RETO).map(([k, c]) => `<button data-a="draft" data-k="clase" data-v="${k}"><span class="ce">${c.gi ? LS.giSVG(c.gi) : c.e}</span><b>${esc(c.n)}</b><small>${esc(c.d)}</small></button>`).join('')}</div>`;
          break;
        }
        const R = draftReto(D), ideas = LS.IDEAS_RETO.map((x, i) => [x, i]).filter(([x]) => x.clase === D.clase);
        h += cartaReto({ data: R, autor: ui.perfil }) + `<div class="row" style="margin:12px 0 4px"><button class="btn ghost sm" data-a="draft" data-k="clase" data-v="">‹ Otra clase</button><button class="btn soft sm grow" data-a="retoDado">🎲 Tirar el dado de retos</button></div>
          <label class="f">Ideas (toca una)</label><div class="ideas">${ideas.map(([x, i]) => `<button class="${D.idea == i ? 'on' : ''}" data-a="retoIdea" data-i="${i}">${LS.icono(x.i)}<span>${esc(x.t)}</span></button>`).join('')}</div>`;
        if (D.clase === 'medible') {
          const cd = LS.COND_MEDALLA.find(x => x.id === (D.cond || LS.COND_MEDALLA[0].id));
          h += `<label class="f">¿Qué tiene que conseguir?</label><div class="conds">${LS.COND_MEDALLA.map(c => `<button class="${cd.id === c.id ? 'on' : ''}" data-a="draft" data-k="cond" data-v="${c.id}"><span>${c.gi ? LS.giSVG(c.gi) : c.e}</span>${esc(c.c)}</button>`).join('')}</div>
            <label class="f">¿Cuántos?</label><div class="seg">${cd.ops.map(n => `<button class="${Number(D.condN || cd.ops[0]) === n ? 'on' : ''}" data-a="draft" data-k="condN" data-v="${n}">${n}</button>`).join('')}</div>`;
        }
        h += `<label class="f">El reto${D.clase === 'medible' ? ' (si no lo escribes, se pone solo)' : ''}</label><input type="text" data-d="titulo" maxlength="60" value="${esc(D.titulo || '')}" placeholder="${D.clase === 'familia' ? 'Paseo al parque los cuatro' : D.clase === 'loco' ? 'Día pirata' : 'Camina 5 km'}">
          <label class="f">Explícalo (opcional)</label><textarea data-d="desc" maxlength="300" placeholder="Cuéntale a papá cómo es el reto">${esc(D.desc || '')}</textarea>
          <label class="f">Símbolo</label><div class="iconos-med">${LS.ICONOS_RETO.map(k => `<button class="${R.icono === k ? 'on' : ''}" data-a="draft" data-k="icono" data-v="${k}">${LS.icono(k)}</button>`).join('')}</div>
          <label class="f">¿Cómo de difícil?</label><div class="seg dificultad">${[[1, 'Fácil'], [2, 'Medio'], [3, 'Épico']].map(([n, t]) => `<button class="${R.dif === n ? 'on' : ''}" data-a="draft" data-k="dif" data-v="${n}">${LS.giSVG('crossed-swords').repeat(n)} ${t} · +${XP_RETO[n]}</button>`).join('')}</div>
          <label class="f">¿Cuánto tiempo tiene?</label><div class="seg">${[1, 3, 7, 14].map(n => `<button class="${R.dias === n ? 'on' : ''}" data-a="draft" data-k="dias" data-v="${n}">${n} ${n === 1 ? 'día' : 'días'}</button>`).join('')}</div>
          <label class="f">Premio si lo cumple (opcional)</label><div class="chips">${[''].concat(LS.PREMIOS_RETO).map(p => `<button class="chip ${(D.premio || '') === p ? 'on' : ''}" data-a="draft" data-k="premio" data-v="${esc(p)}">${p ? esc(p) : 'Sin premio'}</button>`).join('')}</div>`;
        break;
      }
      case 'ruta': {
        const hitos = D.hitos || [{ nombre: '', texto: '' }];
        const largo = Number(D.largo || 50);
        h += `<label class="f">¿A dónde va papá?</label><input type="text" data-d="nombre" maxlength="50" value="${esc(D.nombre || '')}" placeholder="El castillo de las galletas">
          <label class="f">Dibujo de la ruta</label><div class="iconos-med rutagi">${LS.GI_RUTA.map(k => `<button class="${(D.icono || 'castle') === k ? 'on' : ''}" data-a="draft" data-k="icono" data-v="${k}" title="${esc(LS.GI[k].n)}">${LS.giSVG(k)}</button>`).join('')}</div>
          <label class="f">Así la verá papá</label><div class="rutaprev">${rutaPrevSVG(D.icono || 'castle', D.nombre || 'Tu destino', (D.hitos || []).length)}</div>
          <label class="f">¿Cómo de larga?</label><div class="seg">${[[20, 'Cortita · 20 km'], [50, 'Media · 50 km'], [100, 'Larga · 100 km'], [200, 'Enorme · 200 km']].map(([v, n]) => `<button class="${largo === v ? 'on' : ''}" data-a="draft" data-k="largo" data-v="${v}">${n}</button>`).join('')}</div>
          <label class="f">¿Cómo empieza la historia?</label><textarea data-d="intro" maxlength="300" placeholder="Papá sale de casa con una mochila llena de...">${esc(D.intro || '')}</textarea>
          <hr><b>Paradas del camino</b><p class="small muted">La última parada es el destino. Se reparten solas a lo largo de la ruta.</p>
          ${hitos.map((x, i) => `<div class="card" style="background:#fff"><div class="row"><b class="grow">Parada ${i + 1}${i === hitos.length - 1 ? ' · destino' : ''} <span class="muted small">km ${fmtKm(largo * (i + 1) / hitos.length)}</span></b>${hitos.length > 1 ? `<button class="iconbtn" data-a="quitarParada" data-i="${i}">✕</button>` : ''}</div>
            <input type="text" data-d="hitos.${i}.nombre" maxlength="40" value="${esc(x.nombre || '')}" placeholder="${i === hitos.length - 1 ? 'El castillo' : 'El bosque de chuches'}" style="margin-top:6px">
            <textarea data-d="hitos.${i}.texto" maxlength="200" placeholder="¿Qué pasa aquí?" style="margin-top:6px;min-height:60px">${esc(x.texto || '')}</textarea></div>`).join('')}
          ${hitos.length < 10 ? '<button class="btn ghost block" data-a="anadirParada">+ Añadir parada</button>' : ''}`;
        break;
      }
    }
    const listo = puedeEnviar();
    const aTania = ui.para === 'tania' && ui.perfil !== 'lorena';
    const revisa = NECESITA_OK[t] && ui.perfil !== 'lorena' && !aTania;
    h += `</div><button class="btn block ${ui.perfil === 'lorena' ? 'purple' : ''}" style="padding:16px;font-size:18px" data-a="enviar" ${listo ? '' : 'disabled'}>${revisa ? '📨 Enviar a mamá para revisar' : aTania ? '🎁 Enviar a la tía Tania' : '🎁 Enviar a papá'}</button>`;
    return h;
  }
  function ytId(u) {
    if (!u) return '';
    const m = String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/);
    return m ? m[1] : '';
  }
  function draftPeg(D) { const aT = ui.para === 'tania' && ui.perfil !== 'lorena', dib = D.dibujo || (aT ? 'owl' : 'oak-leaf'), comp = !LS.GI[dib]; return { v: 3, dibujo: dib, forma: D.forma || 'troquel', color: D.color || '', fondo: D.fondo || '', acces: comp ? (D.acces || 'nada') : 'nada', palabra: D.palabra || '', acabado: D.acabado || 'papel' }; }
  function draftMed(D) {
    const cd = LS.COND_MEDALLA.find(x => x.id === D.cond);
    return { v: 2, forma: D.forma || 'redonda', metal: D.metal || 'oro', cinta: [D.cinta1 || LS.MED_CINTAS[0], D.cinta2 || LS.MED_CINTAS[8]], icono: D.icono || 'star-medal', nombre: D.nombre || '',
      cond: cd ? { id: cd.id, n: Number(D.condN || cd.ops[1] || cd.ops[0]) } : null, desde: cd ? hoy() : undefined };
  }
  function previewTaller() {
    const img = document.getElementById('prevTaller'); if (!img) return;
    img.src = ui.crear === 'pegatina' ? LS.pegatinaURL3(draftPeg(ui.draft)) : LS.medallaURL2(draftMed(ui.draft));
  }
  function puedeEnviar() {
    const D = ui.draft;
    switch (ui.crear) {
      case 'pegatina': return true;
      case 'dibujo': return LS.arte.tieneAlgo() && quedanDibujos() !== 0;
      case 'mensaje': return !!((D.texto || '').trim() || (D.sellos || []).length);
      case 'foto': return !!D.img;
      case 'cancion': return !!ytId(D.url);
      case 'medalla': return !!(D.nombre || '').trim();
      case 'reto': return !!D.clase && (D.clase === 'medible' || !!(D.titulo || '').trim());
      case 'ruta': return !!(D.nombre || '').trim() && (D.hitos || []).some(x => (x.nombre || '').trim());
    }
    return false;
  }

  /* ================= acceso ================= */
  function vistaLogin() {
    return `<div class="wrap center" style="padding-top:40px"><div style="font-size:72px">🥾</div><h1>La Senda</h1><p class="muted">El viaje de papá, con la Compañía</p>
      <div class="card" style="text-align:left;margin-top:24px"><button class="btn block" data-a="google">Entrar con Google</button>
      <p class="small muted" style="margin:10px 0 0">Solo entran las cuentas de la familia. Se entra una vez en cada móvil y se queda abierta.</p></div></div>`;
  }
  function vistaSinAcceso() {
    const em = (usuario && usuario.email) || '';
    return `<div class="wrap center" style="padding-top:40px"><div style="font-size:64px">🔒</div><h1>Aún no tienes acceso</h1>
      <div class="card" style="text-align:left;margin-top:18px"><p>Has entrado como <b>${esc(em)}</b>, pero esta cuenta no está en la lista de la familia.</p>
      <p class="small">Pídele a papá que te añada como invitado en <b>Ajustes › Invitados</b>. Cuando lo haga, cierra la app y vuelve a abrirla.</p>
      <button class="btn ghost block" data-a="salir">Entrar con otra cuenta</button></div></div>`;
  }
  /* en el móvil de Tania solo sale su perfil; en los demás, todos */
  function perfilesVisibles() { return SP && SP.esTania ? ['tania'] : Object.keys(LS.FAMILIA); }
  function vistaPerfiles() {
    return `<div class="wrap" style="padding-top:28px"><div class="center"><div style="font-size:56px">🥾</div><h1 style="margin:6px 0">¿Quién eres?</h1><p class="muted">La Senda · el viaje de la familia</p></div>
      <div class="perfiles" style="margin-top:20px">${perfilesVisibles().map(k => LS.FAMILIA[k]).map(p => `<button class="perfil" data-a="perfil" data-p="${p.id}"><span class="e">${p.emoji}</span><b>${p.nombre}</b><span>${p.papel}</span></button>`).join('')}</div>
      ${store.modo === 'local' ? `<p class="small muted center" style="margin-top:20px">Modo prueba: los datos se quedan en este dispositivo.</p>` : ''}</div>`;
  }
  function vistaPin() {
    const p = LS.FAMILIA[ui.perfil];
    const tiene = S.config.pins && S.config.pins[ui.perfil];
    const msg = tiene ? 'Escribe tu clave' : ui.pin1 ? 'Repítela para comprobarla' : 'Es tu primera vez: inventa una clave de 4 números';
    return `<div class="wrap center" style="padding-top:30px"><div style="font-size:64px">${p.emoji}</div><h1>${p.nombre}</h1><p>${msg}</p>
      <div class="pin">${[0, 1, 2, 3].map(i => `<i class="${ui.pin.length > i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-a="pin" data-v="${n}">${n}</button>`).join('')}<button data-a="cambiarPerfil">↩</button><button data-a="pin" data-v="0">0</button><button data-a="pin" data-v="x">⌫</button></div>
      ${tiene ? '<p class="small muted" style="margin-top:18px">¿La has olvidado? Papá puede borrarla en sus Ajustes y crearás otra.</p>' : ''}</div>`;
  }

  /* ================= modales ================= */
  /* ================= BUZÓN (v81) ================= */
  function yoBuzon() {
    if (!LS.buzon) return null;
    if (SP && SP.invitado) return LS.claveInvitado((usuario && usuario.email) || '');
    if ((SP && SP.esTania) || ui.perfil === 'tania') return 'tania';
    if (ui.perfil === 'lucia' || ui.perfil === 'mar') return ui.perfil;
    try { const f = localStorage.getItem('la-senda-buzon-yo'); if (f) return f; } catch (e) {} // solo para pruebas
    return null;
  }
  function invitadosBuzon() {
    let A = (SP && SP.acceso) || {};
    if (storeP.modo === 'local') { try { A = JSON.parse(localStorage.getItem('la-senda-prueba-acceso') || 'null') || A; } catch (e) {} } // solo modo prueba
    const N = A.nombres || {};
    return (A.invitados || []).map(e => ({ k: LS.claveInvitado(e), n: N[String(e).toLowerCase()] || N[e] || String(e).split('@')[0], e: String(e).toLowerCase() }));
  }
  function nombreBuzon(k) {
    if (k === 'lucia') return 'Lucía'; if (k === 'mar') return 'Mar'; if (k === 'tania') return 'Tía Tania';
    const i = invitadosBuzon().find(x => x.k === k); if (i) return i.n;
    try { const f = JSON.parse(localStorage.getItem('la-senda-buzon-nombres') || '{}'); if (f[k]) return f[k]; } catch (e) {}
    return 'Alguien de la familia';
  }
  const esNina = k => k === 'lucia' || k === 'mar';
  function cartasDe(yo) { return (LS.buzon ? LS.buzon.lista() : []).filter(c => c.de === yo || (c.para || []).includes(yo)).sort((a, b) => b.creado - a.creado); }
  function nuevasBuzon(yo) { return cartasDe(yo).filter(c => c.de !== yo && !(c.leida || {})[yo]).length; }
  function buzonBarHTML() {
    const yo = yoBuzon(); if (!yo) return '';
    const n = nuevasBuzon(yo);
    return `<button class="buzonbar ${n ? 'nueva' : ''}" data-a="buzon">${LS.giSVG('love-letter')}<span>${n ? `<b>${n === 1 ? '¡Tienes una carta nueva!' : `¡Tienes ${n} cartas nuevas!`}</b>` : 'Tu buzón de cartas'}</span><i>›</i></button>`;
  }
  function saludoBuzon(c) {
    const p = (c.para || []).map(nombreBuzon);
    if (p.length > 1) return `Queridas ${p.join(' y ')}:`;
    const n = p[0] || ''; return `Querida ${/^t[ií]a |^abuel/i.test(n) ? n.charAt(0).toLowerCase() + n.slice(1) : n}:`;
  }
  function cierreBuzon(c) { return esNina(c.de) ? 'Un abrazo muy fuerte,' : c.de === 'tania' ? 'Tu tía que te quiere,' : 'Con mucho cariño,'; }
  function cartaBuzonHTML(c) {
    const hp = c.de === 'tania', f = new Date(c.creado);
    const sellos = (c.sellos || []).filter(k => LS.GI[k]);
    return `<div class="misiva carta-${hp ? 'hp' : 'casa'}"><div class="carta-hoja">
      ${sellos.length ? `<div class="carta-sellos">${sellos.map(k => `<span>${LS.giSVG(k)}</span>`).join('')}</div>` : ''}
      <div class="carta-lugar">${f.getDate()} de ${MESES[f.getMonth()]}</div>
      <div class="carta-saludo">${esc(saludoBuzon(c))}</div>
      ${c.texto ? `<p class="carta-texto">${esc(c.texto)}</p>` : ''}
      <div class="carta-cierre">${esc(cierreBuzon(c))}</div><div class="carta-firma">${esc(c.deNombre || nombreBuzon(c.de))}</div>
      ${c.pd ? `<div class="carta-pd">P. D.: ${esc(c.pd)}</div>` : ''}</div></div>`;
  }
  function destinosBuzon(yo) {
    if (esNina(yo)) return [{ k: 'tania', n: 'Tía Tania' }].concat(invitadosBuzon().map(i => ({ k: i.k, n: i.n })));
    return [{ k: 'lucia', n: 'Lucía' }, { k: 'mar', n: 'Mar' }, { k: 'ambas', n: 'Las dos' }];
  }
  function modalBuzon(M) {
    const yo = yoBuzon(); if (!yo) return '';
    const tab = ui.buzTab || 'rec', todas = cartasDe(yo), favs = todas.filter(c => (c.fav || []).includes(yo));
    const t = (k, n) => `<button class="${tab === k ? 'on' : ''}" data-a="buzTab" data-v="${k}">${n}</button>`;
    let h = `<h2 class="buz-tit">${LS.giSVG('love-letter')} Buzón de ${esc(nombreBuzon(yo))}</h2>
      <div class="tabs2 buz-tabs">${t('rec', 'Últimos 15 días')}${t('fav', `★ Favoritas ${favs.length}/${MAX_FAVB}`)}${t('esc', '✎ Escribir')}</div>`;
    const fila = c => {
      const mia = c.de === yo, nueva = !mia && !(c.leida || {})[yo], f = new Date(c.creado);
      const quien = mia ? `Para ${(c.para || []).map(nombreBuzon).join(' y ')}` : `De ${esc(c.deNombre || nombreBuzon(c.de))}`;
      return `<button class="buz-fila ${nueva ? 'nueva' : ''}" data-a="buzVer" data-id="${c.id}"><span class="buz-ico">${LS.giSVG((c.sellos || [])[0] && LS.GI[c.sellos[0]] ? c.sellos[0] : 'love-letter')}</span>
        <span class="grow"><b>${quien}</b>${(c.fav || []).includes(yo) ? ' <span class="buz-estrella">★</span>' : ''}<span class="buz-txt">${esc((c.texto || '').slice(0, 70))}${(c.texto || '').length > 70 ? '…' : ''}</span></span>
        <span class="buz-fecha">${nueva ? '<i class="buz-punto"></i>' : ''}${f.getDate()} ${MESES[f.getMonth()].slice(0, 3)}</span></button>`;
    };
    if (tab === 'rec') {
      const t0 = Date.now() - LS.BUZON.DIAS * 864e5, L = todas.filter(c => c.creado >= t0);
      h += L.length ? L.map(fila).join('') : `<p class="small muted center" style="margin:18px 0">Aún no hay cartas en los últimos ${LS.BUZON.DIAS} días.<br>¡Escribe tú la primera!</p>`;
      h += `<p class="small muted center" style="margin:10px 0 0">Las cartas duran ${LS.BUZON.DIAS} días. Si una te gusta mucho, márcala con ★ y se guarda en Favoritas.</p>`;
    } else if (tab === 'fav') {
      h += favs.length ? favs.map(fila).join('') : `<p class="small muted center" style="margin:18px 0">Aquí se guardan las cartas que marques con ★.<br>Caben ${MAX_FAVB}.</p>`;
    } else {
      const D = ui.buzD || (ui.buzD = { para: '', texto: '', sellos: [], pd: '' }), dest = destinosBuzon(yo);
      if (!D.para && dest.length === 1) D.para = dest[0].k;
      h += `<label class="f">¿A quién le escribes?</label><div class="chips">${dest.length ? dest.map(x => `<button class="chip ${D.para === x.k ? 'on' : ''}" data-a="buzPara" data-v="${x.k}">${esc(x.n)}</button>`).join('') : '<span class="small muted">Aún no hay nadie a quien escribir.</span>'}</div>
        <label class="f">Tu carta <span class="muted">· ${(D.texto || '').length}/${LS.BUZON.MAX_TXT}</span></label><textarea data-buz="texto" maxlength="${LS.BUZON.MAX_TXT}" rows="5" placeholder="${esNina(yo) ? 'Hoy he hecho…' : 'Hola, cariño…'}">${esc(D.texto || '')}</textarea>
        <label class="f">Elige hasta 3 sellos <span class="muted">· ${D.sellos.length} de 3</span></label>
        <div class="sellosel">${LS.SELLOS_CARTA.comun.concat(yo === 'tania' ? ['owl', 'star-swirl', 'magic-potion', 'cat'] : ['oak-leaf', 'mushrooms', 'sun', 'campfire'].filter(k => !LS.SELLOS_CARTA.comun.includes(k))).map(k => `<button class="${D.sellos.includes(k) ? 'on' : ''}" data-a="buzSello" data-v="${k}">${LS.giSVG(k)}<span>${esc(LS.GI[k].n)}</span></button>`).join('')}</div>
        <label class="f">P. D. <span class="muted">(opcional)</span></label><input type="text" data-buz="pd" maxlength="${LS.BUZON.MAX_PD}" value="${esc(D.pd || '')}">
        <button class="btn block" style="margin-top:14px" data-a="buzEnviar" ${D.para && (D.texto || '').trim() ? '' : 'disabled'}>Enviar la carta</button>`;
    }
    return h + `<button class="btn ghost block" style="margin-top:12px" data-a="cerrarModal">Cerrar</button>`;
  }
  function modalBuzonCarta(M) {
    const yo = yoBuzon(), c = (LS.buzon ? LS.buzon.lista() : []).find(x => x.id === M.id); if (!c || !yo) return '';
    const fav = (c.fav || []).includes(yo), puedeContestar = c.de !== yo;
    return cartaBuzonHTML(c) + `<div class="row" style="gap:8px;margin-top:14px">
      <button class="btn ${fav ? 'gold' : 'ghost'} grow" data-a="buzFav" data-id="${c.id}">${fav ? '★ En favoritas' : '☆ Guardar en favoritas'}</button>
      ${puedeContestar ? `<button class="btn grow" data-a="buzContestar" data-id="${c.id}">✎ Contestar</button>` : ''}</div>
      <button class="btn ghost block" style="margin-top:8px" data-a="buzon">‹ Volver al buzón</button>`;
  }
  const MAX_FAVB = 20;
  function vistaModal() {
    const M = ui.modal; if (!M) return '';
    let h = '';
    if (M.m === 'buzon') h = modalBuzon(M);
    else if (M.m === 'buzCarta') h = modalBuzonCarta(M);
    else if (M.m === 'abrir' || M.m === 'ver') {
      const it = S.items.find(i => i.id === M.id); if (!it) return '';
      if (M.m === 'abrir' && it.tipo === 'mensaje' && (it.data || {}).v === 2 && !M.leida) h = cartaCerradaHTML(it, calc());
      else h = contenido(it, true) + `<button class="btn ghost block" style="margin-top:14px" data-a="cerrarModal">Cerrar</button>`;
    } else if (M.m === 'ej') {
      const ej = LS.EJERCICIOS[M.id];
      h = `<div class="player">${LS.figuraSVG(M.id, { cls: 'big' })}</div><h2>${esc(ej.nombre)}</h2>
        <div class="row wrapr" style="margin-bottom:8px"><span class="tag green">${esc(LS.CATEGORIAS[ej.cat])}</span>${ej.nivel === 2 ? '<span class="tag gold">nivel 2</span>' : ''}<span class="small muted">${esc(ej.musc)}</span></div>
        <div class="row wrapr" style="margin-bottom:8px">${badgesEj(ej)}<button class="tag ${estrellas()[M.id] ? 'gold' : ''}" style="cursor:pointer" data-a="modal" data-m="estrella" data-id="${M.id}">${estrellas()[M.id] ? '★ Estrella' : '☆ Marcar como estrella'}</button></div>${ej.nota ? `<p class="small" style="color:#8a6410">${esc(ej.nota)}</p>` : ''}
        ${siluetaSVG(ej.musc)}${ej.ciencia && LS.CIENCIA[ej.ciencia] ? `<button class="ciencia" data-a="verLectura" data-id="${ej.ciencia}"><span class="ce">🔬</span><span class="grow"><b>Por qué funciona</b><br>${esc(LS.CIENCIA[ej.ciencia])}</span><span class="cv">Leer ›</span></button>` : ''}<ol class="pasos">${ej.pasos.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${LS.tieneLamina && LS.tieneLamina(M.id) ? LS.laminaErrorHTML(M.id) : ''}<p class="small ojo">${/(nunca|dolor|si duele|o duele|molest|para[:.,]| para o|si notas|no es para ti|no lo hagas|pierdes el equilibrio)/i.test(ej.ojo) ? '⚠️' : '💡'} ${esc(ej.ojo)}</p>
        <button class="btn ghost block" data-a="cerrarModal">Cerrar</button>`;
    } else if (M.m === 'estrella') {
      const ej = LS.EJERCICIOS[M.id], cur = estrellas()[M.id];
      h = `<div class="center">${LS.figuraSVG(M.id, { cls: 'big' })}</div><h2>${cur ? '★' : '☆'} ${esc(ej.nombre)}</h2><p class="small muted">Tus actividades estrella salen más a menudo en las versiones que rotan, aparecen primero al cambiar un ejercicio y forman tu «Sesión de mis estrellas».</p>
        <div class="stack">${Object.entries(LS.MOTIVOS_ESTRELLA).map(([k, [e, n]]) => `<button class="btn ${cur && cur.m === k ? '' : 'ghost'} block" data-a="estrella" data-id="${M.id}" data-v="${k}">${e} ${n}</button>`).join('')}</div>
        ${cur ? `<button class="btn ghost block" style="margin-top:8px" data-a="estrella" data-id="${M.id}" data-v="">Quitar de estrellas</button>` : ''}<button class="btn ghost block" style="margin-top:8px" data-a="cerrarModal">Cerrar</button>`;
    } else if (M.m === 'preferir') {
      const R = recomendacion(), arm = R.arm;
      h = `<h2>🔀 Hoy prefiero…</h2><p class="small muted">La Campaña se recoloca sola: lo que no hagas hoy te lo propondrá otro día de la semana.</p>
        <div class="stack">${todasSesiones().map(s => `<button class="ses" data-a="preferir" data-s="${s.id}"><span class="grow"><b>${s.propia ? '📝 ' : s.estrellas ? '⭐ ' : s.rescate ? '🩹 ' : ''}${esc(s.nombre)}</b> <span class="tag">${s.minutos} min</span><div class="small muted">${esc(s.para || '')}</div></span>›</button>`).join('')}</div>
        ${(arm.rodilla === 'rojo' || arm.espalda === 'rojo') ? '<p class="small" style="color:#8b2e1f">Con la armadura en rojo, la Forja seguirá proponiendo el rescate, aunque puedes empezar la que quieras desde aquí.</p>' : ''}
        <button class="btn ghost block" style="margin-top:8px" data-a="cerrarModal">Cerrar</button>`;
    } else if (M.m === 'cambiarEj' || M.m === 'pickEj') {
      const base = M.m === 'cambiarEj' ? (ui.ajuste.ej[Number(M.p)] || {}).id : null, st = estrellas(), arm = armaduraHoy();
      const cat = ui.pickCat || (base ? LS.EJERCICIOS[base].cat : 'estrellas');
      const lista = base && !ui.pickCat ? alternativas(base, arm) : cat === 'estrellas' ? Object.keys(st).map(k => LS.EJERCICIOS[k]) : Object.values(LS.EJERCICIOS).filter(e => e.cat === cat);
      h = `<h2>${base ? `🔄 Cambiar «${esc(LS.EJERCICIOS[base].nombre)}»` : '➕ Añadir ejercicio'}</h2>
        <div class="chips" style="flex-wrap:wrap;margin-bottom:8px">${base ? `<button class="chip ${!ui.pickCat ? 'on' : ''}" data-a="pickCat" data-c="">Sugeridos</button>` : ''}<button class="chip ${cat === 'estrellas' && (ui.pickCat || !base) ? 'on' : ''}" data-a="pickCat" data-c="estrellas">⭐ Estrellas</button>${Object.entries(LS.CATEGORIAS).map(([k, n]) => `<button class="chip ${ui.pickCat === k ? 'on' : ''}" data-a="pickCat" data-c="${k}">${esc(n)}</button>`).join('')}</div>
        <div class="stack">${lista.length ? lista.map(e => `<button class="ses pickej" data-a="pickPoner" data-e="${e.id}" data-i="${M.p == null ? '' : M.p}">${LS.figuraSVG(e.id, { frame: 'B', cls: 'mini' })}<span class="grow"><b>${st[e.id] ? '⭐ ' : ''}${esc(e.nombre)}</b><div class="small">${(e.rodilla === 'evitar' || e.espalda === 'evitar') ? '<span style="color:#8b2e1f">⚠️ no conviene ahora</span>' : (e.rodilla === 'cuidado' || e.espalda === 'cuidado') ? '<span style="color:#8a6410">con cuidado</span>' : '<span style="color:#3e6b3a">amable</span>'} · <span class="muted">${esc(e.musc)}</span></div></span></button>`).join('') : '<p class="small muted">Aún no tienes estrellas. Márcalas desde el Grimorio o al terminar una sesión.</p>'}</div>
        <button class="btn ghost block" style="margin-top:8px" data-a="cerrarModal">Cerrar</button>`;
    } else if (M.m === 'term') {
      const g = LS.termino(M.id);
      const ev = ['', 'preliminar: sobre todo estudios de laboratorio u observacionales', 'moderada: varios estudios en personas apuntan en la misma dirección', 'sólida: hay ensayos y consenso'][g.ev];
      h = `${M.prev ? '<button class="btn ghost sm" data-a="volverModal" style="margin-bottom:8px">‹ Volver</button>' : ''}<div class="tag purple" style="display:inline-block">📖 Diccionario</div><h2 style="font-size:22px;margin:8px 0 4px">${esc(g.t)}</h2>
        <div class="ev">Lo que sabe la ciencia: ${'●'.repeat(g.ev)}${'○'.repeat(3 - g.ev)} <span class="muted">${esc(ev)}</span></div>
        <div class="ficha"><b>🔎 Qué es</b><p>${esc(g.que)}</p><b>🫀 Qué hace en tu cuerpo</b><p>${LS.linkify(esc(g.cuerpo)).replace(/data-t="${g.id}"/g, '')}</p><b>🛒 Dónde está</b><p>${esc(g.donde)}</p><b>💡 Cómo aprovecharlo</b><p>${LS.linkify(esc(g.truco))}</p></div>
        <button class="btn ghost block" style="margin-top:14px" data-a="cerrarModal">Cerrar</button>`;
    } else if (M.m === 'compra') {
      const c = compraObj(), items = compraItems();
      const grupos = LS.PASILLOS.map(p => [p, items.filter(i => i.pas === p)]).filter(x => x[1].length);
      const origen = new Set(); items.forEach(i => i.o.forEach(o => origen.add(o)));
      const pend = items.filter(i => !c.tachados.includes(i.n)).length;
      h = `<h2>🛒 Lista de la compra <span class="tag">${pend} por comprar</span></h2><p class="small muted">${origen.size ? 'Para: ' + [...origen].map(esc).join(' · ') : 'Vacía. Añade desde una receta, desde el batch o a mano aquí abajo.'}</p>
        <div class="row" style="gap:6px;margin-bottom:6px"><input id="compraNueva" placeholder="Añadir a mano: papel de horno, pan…" style="flex:1"><select id="compraPas">${LS.PASILLOS.map(p => `<option>${esc(p)}</option>`).join('')}</select><button class="btn sm" data-a="compraManual">+</button></div>
        ${grupos.map(([p, l]) => `<div class="pasillo">${esc(p)}</div>${l.map(i => { const t = c.tachados.includes(i.n); return `<button class="check ${t ? 'on' : ''}" style="margin-bottom:6px" data-a="tachar" data-i="${esc(i.n)}"><span class="box">${t ? '✓' : ''}</span><span class="grow ${t ? 'tachado' : ''}">${esc(i.n)}${i.q.length ? ` <span class="muted small">(${esc(i.q.join(' + '))})</span>` : ''}</span></button>`; }).join('')}`).join('')}
        <p class="small muted">Aceite de oliva, sal y especias no están en la lista: mira si te quedan.</p>
        <div class="row wrapr" style="margin-top:12px">${items.length ? `<button class="btn ghost sm" data-a="compraLimpiar">Quitar lo tachado</button><button class="btn ${ui.vaciarSeguro ? 'red' : 'ghost'} sm" data-a="vaciarCompra">${ui.vaciarSeguro ? '¿Seguro? Toca otra vez' : 'Vaciar lista'}</button><button class="btn ghost sm" data-a="compraCopiar">📋 Copiar</button>` : ''}<button class="btn ghost grow" data-a="cerrarModal">Cerrar</button></div>`;
    } else if (M.m === 'ref') {
      const R = LS.refPorId(M.id), lec = LS.LECTURAS.filter(x => x.doc === R.id);
      h = `${M.prev ? '<button class="btn ghost sm" data-a="volverModal" style="margin-bottom:8px">‹ Volver</button>' : ''}<div class="tag purple" style="display:inline-block">📚 Documento de referencia</div>
        <h2 style="font-size:20px;margin:8px 0 2px">${R.e} ${esc(R.t)}</h2><p class="small muted" style="margin:0 0 10px">${esc(R.org)} · ${R.año}</p><p style="margin:0 0 10px"><span class="insig">${LS.INSIGNIAS[LS.insignia(R)][0]} ${esc(LS.INSIGNIAS[LS.insignia(R)][1])}</span> <span class="small muted">${esc(R.tipo)}</span></p>
        <div class="pergamino"><div class="pg"><b>🔎 Qué estudiaron</b><p>${esc(R.res)}</p></div>
        <div class="pg"><b>🔑 Qué encontraron</b><ul class="lec">${R.claves.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        ${R.para ? `<div class="pg para"><b>🧭 Qué significa para ti</b><p>${esc(R.para)}</p></div>` : ''}
        ${R.lim ? `<div class="pg"><b>⚖️ Sus límites</b><p>${esc(R.lim)}</p></div>` : ''}</div>
        <p class="small muted">Resumen propio en lenguaje sencillo; no sustituye al consejo de tu médico.</p>
        <p class="small muted fuenteorig">Fuente para comprobar${R.es ? ' (en español)' : ' (en inglés)'}: <a href="${R.url}" target="_blank" rel="noopener">${esc(String(R.org).split(',')[0])} ↗</a></p>
        ${lec.length ? `<div class="pasillo">Lecturas basadas en este documento</div>${lec.map(x => `<button class="ses" style="padding:9px;margin-bottom:6px" data-a="verLectura" data-id="${x.id}"><span class="le">${x.e}</span><span class="grow"><b>${esc(x.t)}</b></span>${(S.config.lecturas || {})[x.id] ? '<span class="tag green">✓</span>' : ''}</button>`).join('')}` : ''}
        <button class="btn ghost block" style="margin-top:10px" data-a="cerrarModal">Cerrar</button>`;
    } else if (M.m === 'verdura') {
      const v = LS.fichaAlimento(M.id), mes = new Date().getMonth(), esF = LS.FRUTAS.includes(v);
      const A30m = analisis(addDias(hoy(), -29), hoy()), n30 = (esF ? A30m.frut : A30m.verd)[v.id] || 0;
      h = `<div class="center"><div style="font-size:72px">${v.e}</div><h2 style="justify-content:center">${esc(v.n)}</h2>
        <div class="chips" style="justify-content:center">${v.destaca.map(x => `<span class="tag green">${esc(x)}</span>`).join('')}${v.temp.includes(mes) ? '<span class="tag gold">de temporada</span>' : ''}</div></div>
        <div class="chips" style="justify-content:center;margin-top:6px">${v.destaca.map(x => LS.linkify(esc(x))).filter(x => x.includes('term')).join('')}</div>
        <div class="ficha"><b>🫀 Para tu colesterol</b><p>${LS.linkify(esc(v.col))}</p><b>🤝 Mejor con…</b><p>${LS.linkify(esc(v.combina))}</p><b>👨‍🍳 ${esF ? 'Cómo tomarla' : 'Cómo cocinarla'}</b><p>${LS.linkify(esc(v.cocina))}</p>
        <b>📅 Temporada</b><p>${v.temp.length === 12 ? 'Todo el año' : v.temp.map(m => MESES[m]).join(', ')}</p></div>
        <p class="small muted">La has comido ${n30} ${n30 === 1 ? 'día' : 'días'} en los últimos 30.</p>
        ${(() => { const rs = esF ? LS.RECETAS.filter(rc => (LS.analizarDia({ x: rc.n + ' ' + rc.ing.map(i => i[1]).join(' ') }).frutas || []).includes(v.id)) : LS.RECETAS.filter(rc => LS.infoReceta(rc).verduras.includes(v.id)); return rs.length ? `<b>👨‍🍳 Recetas con ${esc(v.n.toLowerCase())}</b><div class="stack" style="margin:8px 0 12px">${rs.map(rc => `<button class="ses" data-a="receta" data-r="${rc.id}"><span class="le">${rc.e}</span><span class="grow"><b>${esc(rc.n)}</b><div class="small muted">${rc.min} min</div></span>›</button>`).join('')}</div>` : ''; })()}
        <button class="btn ghost block" data-a="cerrarModal">Cerrar</button>`;
    } else if (M.m === 'sesion') {
      const s = sesPor(M.id);
      h = `<h2>${esc(s.nombre)}</h2><p class="small muted">${s.minutos} min · +${s.xp} XP · ${esc(s.para)}</p>
        <div class="stack">${sesionEj(s).map((x, i) => `<div class="row small" data-a="verEj" data-e="${x.id}" style="cursor:pointer">${LS.figuraSVG(x.id, { frame: 'B', cls: 'mini' })}<span class="grow"><b>${i + 1}. ${esc(LS.EJERCICIOS[x.id].nombre)}</b><br><span class="muted">${esc(x.rep)}</span></span></div>`).join('')}</div>
        <button class="btn block" style="margin-top:14px" data-a="empezarSesion" data-s="${s.id}">▶ Empezar sesión</button>
        <button class="btn ghost sm" style="margin-top:8px" data-a="marcarSesion" data-s="${s.id}">✔ La hice sin la app</button>
        <button class="btn ghost block" style="margin-top:8px" data-a="cerrarModal">Cerrar</button>`;
    } else if (M.m === 'jefeNuevo') {
      const J = calc().G.jefe, TJ = LS.TIPOS_JEFE[J.tipo], hasta = `${DIAS[parse(J.hasta).getDay()]} ${parse(J.hasta).getDate()} de ${MESES[parse(J.hasta).getMonth()]}`;
      const A0 = M.antes, TA = A0 && LS.TIPOS_JEFE[A0.tipo];
      h = `<div class="reveal stack jefe-modal jefe-${J.tipo}">${A0 ? `<div class="small jefe-antes">${A0.ok ? `${TA.e} ${TA.gana} <b>${esc(A0.n)}</b> ya es historia. +100 XP` : `${TA.e} ${esc(A0.n)}: ${esc(TA.pierde)}`}</div>` : ''}
        <div class="muted small">${M.primero ? '⚔️ Los jefes ahora van con la historia: cada uno dura 7 días desde que aparece' : '⚠️ Algo se acerca por el camino'}</div>
        <div class="jefe-modal-img">${J.img ? `<img class="jefelamina grande" src="${J.img}" alt="">` : J.arte ? `<img src="${LS.piezaURL(J.arte)}" alt="">` : `<span>${J.e}</span>`}</div>
        <h2 style="justify-content:center">${esc(J.n)}</h2><div class="center"><span class="tag tipojefe">${TJ.e} ${TJ.n}</span></div>
        ${J.x ? `<p class="jefe-lore">${esc(J.x)}</p>` : ''}
        <p class="small">${J.vencido ? `Con lo que ya has caminado estos días, <b>${TJ.gana.toLowerCase()}</b> +100 XP.` : `${esc(TJ.regla)} Tienes hasta el <b>${hasta}</b>: te faltan ${faltaJefe(J)}.`}</p>
        <button class="btn block" data-a="cerrarModal">${J.vencido ? '¡Seguimos camino!' : { vencer: '¡A por él!', huir: '¡A correr!', resistir: 'Aguantaré' }[J.tipo]}</button></div>`;
    } else if (M.m === 'hito') {
      const Rh = rutasDisponibles().find(x => x.id === M.rid), Ph = Rh ? LS.paradaInfo(Rh, M.i) : null;
      h = `<div class="reveal stack">${Rh ? `<div class="escenawrap">${LS.escenaSVG(Rh, M.i, { avatar: S.config.avatar || '🥾' })}</div><div class="tag" style="align-self:center">${Ph.icono} ${esc(Ph.B.n)}</div>` : `<div class="e">${esc(M.emoji || '📍')}</div>`}<div class="muted small">¡Has llegado a la parada ${M.n}!</div><h2>${esc(M.nombre)}</h2><p style="font-size:18px">${esc(M.texto)}</p><button class="btn block" data-a="cerrarModal">¡A seguir caminando!</button></div>`;
    } else if (M.m === 'cromo') {
      h = LS.cromoModalHTML(calc().ruta, M.i, M.f);
    } else if (M.m === 'noche') {
      h = LS.resumenNocheHTML(datosNoche(calc()));
    } else if (M.m === 'encuentro') {
      const e = LS.encuentrosDe(M.rid).find(z => z.id === M.id) || {}, une = M.tipo === 'une';
      h = `<div class="reveal stack desvio-modal encuentro-modal ${une ? '' : 'adios'}"><div class="muted small">${une ? '🤝 Se une a tu compañía' : '🕯️ Se despide de la compañía'}</div><div class="desvio-grab">${LS.emblemaSVG(e.emb)}</div><h2 style="justify-content:center">${esc(e.n || '')}</h2><p class="crontxt" style="text-align:left">${esc((une ? e.une : e.desp) || '')}</p><p class="${ui.perfil === 'tania' ? 'firma-aurelia' : 'firma-tobias'}">${ui.perfil === 'tania' ? esc(LS.CRONISTA.corto) : '— ' + esc(LS.CRONISTA.corto)}</p><button class="btn block" data-a="cerrarModal">${une ? 'Seguir juntos' : 'Adiós'}</button></div>`;
    } else if (M.m === 'desvio' || M.m === 'secreto') {
      const lista = M.m === 'desvio' ? LS.desviosDe(M.rid) : LS.secretosDe(M.rid), x = lista.find(z => z.id === M.id) || {};
      h = `<div class="reveal stack desvio-modal"><div class="muted small">${M.m === 'desvio' ? '🧭 Desvío cumplido · cromo especial para tu álbum' : '🗝️ Has encontrado un lugar secreto'}</div><div class="desvio-grab">${LS.grabadoSVG ? LS.grabadoSVG(x.grab) : ''}</div><h2 style="justify-content:center">${esc(x.t || '')}</h2><p class="crontxt" style="text-align:left">${esc(x.x || '')}</p><p class="${ui.perfil === 'tania' ? 'firma-aurelia' : 'firma-tobias'}">${ui.perfil === 'tania' ? esc(LS.CRONISTA.corto) : '— ' + esc(LS.CRONISTA.corto)}</p><button class="btn block" data-a="cerrarModal">${M.m === 'desvio' ? 'Volver a la ruta' : 'Guardar el secreto'}</button></div>`;
    } else if (M.m === 'perg') {
      h = `<div class="reveal stack"><div class="e">📜</div><div class="muted small">Pergamino desbloqueado · ${esc(M.hito)}</div><p style="font-size:19px;line-height:1.45">${esc(M.t)}</p>${M.mas > 0 ? `<p class="small muted">Y ${M.mas} ${M.mas === 1 ? 'pergamino más' : 'pergaminos más'} en tu Diario de viaje.</p>` : ''}<button class="btn block" data-a="cerrarModal">¡Qué interesante!</button><button class="btn ghost block" data-a="tab" data-t="viaje">Ver el Diario de viaje</button></div>`;
    } else if (M.m === 'logro') {
      h = `<div class="reveal stack"><div class="muted small">🏆 ¡Logro conseguido! +15 XP ${LS.SECCIONES[M.sec] ? 'de ' + LS.SECCIONES[M.sec].e + ' ' + LS.SECCIONES[M.sec].n : ''}</div><div class="e">${M.e}<span style="font-size:44px">${M.med || ''}</span></div><h2 style="justify-content:center">${esc(M.n)}</h2><p>${esc(M.d)}</p>
        ${M.mas > 0 ? `<p class="small"><b>¡Y ${M.mas} ${M.mas === 1 ? 'logro más' : 'logros más'}!</b> Míralos con el botón 🏆 de cada sección.</p>` : ''}${M.sig ? `<p class="small muted">Siguiente de esta familia: ${esc(M.sig)}</p>` : ''}
        <button class="btn gold block" data-a="cerrarModal">¡Vamos!</button></div>`;
    } else if (M.m === 'ceremonia') {
      const it = S.items.find(i => i.id === M.id); if (!it) return '';
      const d = it.data || {}, pr = progresoMedalla(it), au = LS.FAMILIA[it.autor] || { nombre: '' };
      h = `<div class="reveal stack ceremonia"><div class="muted small">🎺 Ceremonia de la Compañía · +50 XP</div><div class="halo"><img class="st med" src="${medURL(d)}" alt=""></div>
        <h2 style="justify-content:center">¡Medalla ganada!</h2><p style="font-size:21px;margin:0"><b>${esc(d.nombre)}</b></p>
        <p>${esc(au.nombre)} te la forjó con una condición: <i>${esc(LS.textoCond(d.cond).toLowerCase())}</i>. ${pr && pr.fecha ? `Lo conseguiste el ${esc(fmtFecha(pr.fecha))}.` : ''}</p>${d.motivo ? `<p class="small muted">“${esc(d.motivo)}”</p>` : ''}
        <button class="btn gold block" data-a="cerrarModal">¡Gracias, ${esc(au.nombre)}!</button><button class="btn ghost block" data-a="tab" data-t="cofre">Verla en la vitrina</button></div>`;
    } else if (M.m === 'retoOk') {
      const it = S.items.find(i => i.id === M.id); if (!it) return '';
      const d = it.data || {}, au = quien(it.autor);
      h = `<div class="reveal stack ceremonia"><div class="muted small">🏆 ¡Reto cumplido! +${xpReto(it)} XP</div><div class="cartasello">${cartaReto(it)}<span class="lacre">${LS.icono('check')}</span></div>
        ${it.selladoPor ? `<p class="small">${esc(quien(it.selladoPor))} le ha puesto el sello.</p>` : ''}${d.premio ? `<p style="font-size:18px">${esc(au)} te debe: <b>${esc(d.premio)}</b> 🎁</p>` : ''}
        <button class="btn gold block" data-a="cerrarModal">¡Gracias, ${esc(au)}!</button></div>`;
    } else if (M.m === 'pas' && M.paso === 'codigo') {
      h = modalCodigoPadres(M);
    } else if (M.m === 'pas') {
      const a = LS.pasAli(M.id), pf = M.p, E = LS.estadoPas(S.config, pf), b = E.B[a.id] || [], nb = b.length, cq = nb >= LS.CONQUISTA, edad = LS.EDAD[pf] || 9, pend = (E.B0[a.id] || []).length - nb;
      h = `<div class="reveal stack pasmodal"><div class="e" style="font-size:72px">${a.e}</div><h2>${esc(a.n)}</h2>
        <div class="card accent" style="text-align:left"><b>🔍 ¿Sabías que…?</b><p style="margin:4px 0 0;font-size:${edad < 8 ? 19 : 16}px">${esc(edad < 8 ? a.c6 : a.c9)}</p></div>
        <div class="sellos">${Array.from({ length: LS.CONQUISTA }, (_, i) => `<span class="${i < nb ? 'on' : ''}">${i < nb ? ({ si: '😋', mas: '😐', aun: '🙂' }[b[i].c] || '✔️') : '○'}</span>`).join('')}</div>
        <p class="small">${cq ? `🏰 ¡Conquistado! Llevas ${nb} bocaditos.` : nb ? `Llevas ${nb} ${nb === 1 ? 'sello' : 'sellos'}: te ${LS.CONQUISTA - nb === 1 ? 'falta 1' : `faltan ${LS.CONQUISTA - nb}`} para conquistarlo.` : 'Todavía sin sellos. ¿Te atreves con un bocadito?'}</p>`;
      if (M.paso === 'cara') h += `<p><b>¿Qué tal estaba?</b></p><div class="caras"><button class="cara" data-a="pasCara" data-c="si">😋<small>¡Me gusta!</small></button><button class="cara" data-a="pasCara" data-c="mas">😐<small>Más o menos</small></button><button class="cara" data-a="pasCara" data-c="aun">🙂<small>Todavía no</small></button></div>`;
      else h += `${pend ? `<button class="btn soft block" data-a="pasCodigo" data-p="${pf}">⏳ ${pend} ${pend === 1 ? 'bocadito espera' : 'bocaditos esperan'} el código</button><button class="linkbtn small" data-a="pasQuitar">↩️ Me he equivocado, quitar el último sin confirmar</button>` : ''}<button class="btn gold block big" data-a="pasBocado">👅 ¡He probado un bocadito!</button>`;
      h += `<button class="btn ghost block" data-a="cerrarModal">Cerrar</button></div>`;
    } else if (M.m === 'reiniciar') {
      h = `<h2>🌱 Empezar de cero</h2><p class="small">Se borra todo lo apuntado hasta hoy, en todos los móviles. No se puede deshacer, salvo con una copia descargada.</p>
        <label class="f" for="riFecha">El viaje empieza el</label><input type="date" id="riFecha" value="2026-12-25">
        <label class="f" for="riPal">Para confirmar, escribe EMPEZAR</label><input type="text" id="riPal" autocomplete="off" autocapitalize="characters">
        <button class="btn red block" style="margin-top:12px" data-a="reiniciar">Borrar y empezar</button><button class="btn ghost block" style="margin-top:8px" data-a="exportar">Antes, descargar copia</button><button class="btn ghost block" style="margin-top:8px" data-a="cerrarModal">Cancelar</button>`;
    } else if (M.m === 'pinPapa') {
      h = `<h2>🔑 Código de papá</h2><p class="small">4 números. Sirve para confirmar los bocaditos de Lucía y Mar. No lo compartas con ellas.</p>
        <label class="f">Código</label><input type="password" id="pp1" inputmode="numeric" maxlength="4" autocomplete="off">
        <label class="f">Repítelo</label><input type="password" id="pp2" inputmode="numeric" maxlength="4" autocomplete="off">
        <button class="btn gold block" style="margin-top:12px" data-a="guardarPinPapa">Guardar</button><button class="btn ghost block" style="margin-top:8px" data-a="cerrarModal">Cancelar</button>`;
    } else if (M.m === 'trofeo') {
      const k = M.k || 'bocados';
      h = `<h2>🏆 Un trofeo para…</h2>
        <div class="row" style="gap:8px">${['lucia', 'mar'].map(pf => `<button class="btn ${(M.para || 'lucia') === pf ? '' : 'ghost'} grow" data-a="trofeoSet" data-f="para" data-v="${pf}">${LS.FAMILIA[pf].emoji} ${LS.FAMILIA[pf].nombre}</button>`).join('')}</div>
        <label class="f">Nombre del trofeo</label><input type="text" id="trNombre" maxlength="40" placeholder="La copa del brócoli valiente" value="${esc(M.nombre || '')}">
        <label class="f">Icono</label><div class="chips">${['🏆', '🥇', '👑', '⭐', '🦄', '🐬', '🥦', '🍓', '🐉', '🚀'].map(e => `<button class="chip ${(M.e || '🏆') === e ? 'on' : ''}" data-a="trofeoSet" data-f="e" data-v="${e}">${e}</button>`).join('')}</div>
        <label class="f">Condición (sin plazo: cuenta desde hoy)</label><div class="stack">${Object.entries(LS.COND_TROFEO).map(([kk, [e, n]]) => `<button class="btn ${k === kk ? '' : 'ghost'} block sm" data-a="trofeoSet" data-f="k" data-v="${kk}">${e} ${n}</button>`).join('')}</div>
        ${k === 'alimento' ? `<label class="f">¿Qué alimento?</label><select id="trAli">${LS.PASAPORTE.map(a => `<option value="${a.id}" ${M.ali === a.id ? 'selected' : ''}>${a.e} ${esc(a.n)}</option>`).join('')}</select>` : ''}
        <label class="f">¿Cuántos?</label><input type="number" id="trN" min="1" max="100" inputmode="numeric" value="${esc(String(M.n || ({ bocados: 10, nuevos: 3, conquista: 1, retos: 3, alimento: 5 }[k])))}">
        <label class="f">Premio (opcional, mejor que no sea comida)</label><input type="text" id="trPremio" maxlength="60" placeholder="Elegir la peli del viernes" value="${esc(M.premio || '')}">
        <button class="btn gold block" style="margin-top:12px" data-a="trofeoCrear">Ponerle el trofeo</button><button class="btn ghost block" style="margin-top:8px" data-a="cerrarModal">Cancelar</button>`;
    } else if (M.m === 'lectura') {
      const x = LS.LECTURAS.find(y => y.id === M.id);
      h = lecturaHTML(x, false) + `<button class="btn ghost block" style="margin-top:10px" data-a="cerrarModal">Cerrar</button>`;
    } else if (M.m === 'ganas') {
      const g = LS.GANAS[Math.floor(Math.random() * LS.GANAS.length)];
      h = `<div class="reveal stack"><div class="e">🌊</div><h2>Las ganas son como una ola</h2><p>Suben, llegan arriba y bajan. En unos 10 minutos bajan solas.</p><div class="card accent"><b>Prueba esto:</b><br>${esc(g)}</div>
        <button class="btn block" data-a="victoria">💪 ¡Superadas!</button><button class="btn ghost block" data-a="cerrarModal">Cerrar</button></div>`;
    } else if (M.m === 'beber') {
      h = `<div class="reveal stack"><div class="e">💚</div><h2>No pasa nada</h2><p>Marcamos este día, tu racha vuelve a empezar mañana. Tu récord y tu total de días se quedan guardados.</p>
        <button class="btn red block" data-a="cerveza" data-v="1">Marcar el día</button><button class="btn ghost block" data-a="cerrarModal">Cancelar</button></div>`;
    } else if (M.m === 'devolver') {
      h = `<h2>↩️ Devolver para mejorar</h2><label class="f">Nota para ella (opcional)</label><input type="text" id="notaDev" maxlength="120" placeholder="Cámbiale el nombre a la medalla">
        <button class="btn block" style="margin-top:12px" data-a="devolver" data-id="${M.id}">Devolver</button><button class="btn ghost block" style="margin-top:8px" data-a="cerrarModal">Cancelar</button>`;
    }
    return `<div class="modal" data-a="fondoModal"><div class="sheet">${h}</div></div>`;
  }

  /* ================= render ================= */
  let renderPendiente = false;
  function render() {
    activar();
    memoSem.clear(); memoMed.clear();
    renderPendiente = false;
    let h;
    if (!listo) h = `<div class="wrap center" style="padding-top:80px"><div style="font-size:60px">🥾</div><p class="muted">Preparando el camino…</p></div>`;
    else if (store.modo !== 'local' && !usuario) h = vistaLogin();
    else if (store.modo !== 'local' && SP.sinPermiso) h = vistaSinAcceso();
    else if (!ui.perfil || !LS.FAMILIA[ui.perfil] || !perfilesVisibles().includes(ui.perfil)) h = vistaPerfiles();
    else if ((ui.perfil === 'lorena' || ui.perfil === 'tania') && !ui.desbloqueado[ui.perfil]) h = vistaPin();
    else if (esJugador(ui.perfil)) h = vistaPapa();
    else if (ui.perfil === 'lorena') h = vistaGuardiana();
    else h = vistaRincon();
    const y = window.scrollY;
    const B = document.body;
    B.dataset.perfil = ui.perfil || '';
    const deVisita = !!(SP && SP.invitado);
    B.dataset.visita = deVisita ? '1' : '';
    if (listo && ui.perfil && !h.includes('class="pin') && yoBuzon()) h = buzonBarHTML() + h;
    if (deVisita && listo && ui.perfil) h = `<div class="visitabar" role="status">👀 De visita · puedes mirarlo todo; no se cambia nada</div>` + h;
    B.dataset.sesion = ui.forja ? '1' : '';
    try { B.dataset.ruta = esJugador(ui.perfil) && listo ? (calc().ruta || {}).id || '' : ''; } catch (e) { B.dataset.ruta = ''; }
    B.dataset.tab = esJugador(ui.perfil) ? (ui.logrosVista && LS.SECCIONES[ui.logrosVista] ? ui.logrosVista : ui.tab || 'hoy') : (ui.tab || '');
    B.classList.toggle('con-nav', h.includes('class="nav"'));
    if (esJugador(ui.perfil) && ['hoy', 'viaje', 'forja', 'cocina', 'nutri'].includes(ui.tab) && !ui.forja && !ui.viajeVista && !ui.forjaVista && !ui.logrosVista && !(ui.tab === 'cocina' && (ui.receta || ui.bcrear))) h = h.replace('<div class="wrap">', '<div class="wrap cols">');
    $app.innerHTML = LS.iconizar(h + vistaModal());
    window.scrollTo(0, y);
    const mtm = document.querySelector('.mapatm');
    if (mtm && !mtm.dataset.ok) { mtm.dataset.ok = 1; const k = (mtm.querySelector('svg').getBoundingClientRect().width || 1000) / 1000; mtm.scrollLeft = Number(mtm.dataset.x) * k - mtm.clientWidth / 2; mtm.scrollTop = Number(mtm.dataset.y) * k - mtm.clientHeight / 2; }
    if (ui.crear === 'dibujo') { const pl = document.getElementById('artePlace'); if (pl) { const C = calc(); LS.arte.montar(pl, { bloqueado: k => { const b = LS.PEG_BLOQUEOS[k]; return !!(b && !b.ok(C)); }, onCambio: actualizarBotonEnviar }); } }
    // v72 · el papel del pergamino y el trazo se ponen a la vez que se dibuja el mapa (antes, 40 ms después: se veía un parpadeo)
    if (LS.atlasAnimar) try { LS.atlasAnimar(); } catch (e) { console.error(e); }
    comprobarHito();
  }
  const escribiendo = () => { const a = document.activeElement; return !!(a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA') && a.type !== 'range' && $app.contains(a)); };
  // v73 · se espera un instante: al saltar de casilla, el foco pasa un momento por «ninguna» y se redibujaba justo ahí
  let tSeguro = null;
  function renderSeguro() {
    if (escribiendo()) { renderPendiente = true; return; }
    if (tSeguro) return;
    tSeguro = setTimeout(() => { tSeguro = null; if (escribiendo()) { renderPendiente = true; return; } render(); }, 0);
  }
  // v73 · al saltar de una casilla a otra no se redibuja (se perdía el foco y el teclado se cerraba)
  document.addEventListener('focusout', () => setTimeout(() => { if (renderPendiente && !escribiendo()) { renderPendiente = false; render(); } }, 0));
  LS.alCambiarMundo = () => renderSeguro();

  function comprobarHito() {
    if (!esJugador(ui.perfil) || ui.modal || ui.forja || ui.paso != null) return;
    if (S.cargado === false) return; // con Firebase, esperar a tener todos los datos
    const C = calc();
    if (!C.empezado && C.totalKm === 0) return;
    // v64 · se guarda la ventana del jefe nuevo (y el resultado del anterior) y se presenta
    const JN = C.G.jefe;
    if (JN.nuevo && ui._jefeGuard !== JN.desde + JN.n) {
      ui._jefeGuard = JN.desde + JN.n;
      const old = S.config.jefeVentana, nv = { desde: JN.v.desde, hasta: JN.v.hasta, rid: JN.v.rid, k: JN.v.k, j: JN.v.j };
      const patch = { jefeVentana: nv };
      if (!S.config.jefeDesde) patch.jefeDesde = nv.desde;
      let antes = null;
      if (old && old.j && old.desde !== nv.desde) { const od = jefeDatos(old, hoy()); antes = { n: old.j.n, tipo: old.j.tipo || 'vencer', ok: od.vencido }; patch.jefesHist = { [old.desde]: antes }; }
      store.setConfig(patch);
      if (C.empezado) { ui.modal = { m: 'jefeNuevo', antes, primero: !old }; setTimeout(render, 50); return; }
    }
    const vistos = S.config.vistos || {};
    const v = vistos[C.ruta.id];
    if (v == null) { guardarVistos(C.ruta.id, C.idx); guardarAvisos(C, true); return; }
    if (C.idx > v) {
      const x = C.ruta.hitos[C.idx];
      ui.modal = { m: 'hito', nombre: x.nombre, texto: x.texto, n: C.idx + 1, emoji: C.ruta.emoji, rid: C.ruta.id, i: C.idx };
      guardarVistos(C.ruta.id, C.idx);
      setTimeout(() => { render(); confeti(['⭐', '📍', '🥾', '✨']); }, 50);
      return;
    }
    // pergaminos nuevos
    const pv = (S.config.pergVistos || {})[C.ruta.id];
    const okP = C.G.perg.filter(p => p.ok);
    if (pv == null) { guardarAvisos(C, true); return; }
    if (okP.length > pv) {
      const nuevo = okP[okP.length - 1];
      ui.modal = { m: 'perg', t: nuevo.t, hito: nuevo.hito, mas: okP.length - pv - 1 };
      guardarAvisos(C, false);
      setTimeout(() => { render(); confeti(['📜', '✨']); }, 50);
      return;
    }
    // desvíos cumplidos y lugares secretos
    if (LS.desviosDe) {
      const rid = C.ruta.id, dv = S.config.desvios || {}, sv = S.config.secretos || {};
      const meta = Number(S.config.metaDia) || 4, kh = kmDia(S.dias[hoy()]);
      const dsp = LS.desvioDisponible(rid, C.prog, dv);
      if (dsp && kh >= meta + dsp.extra) {
        ui.modal = { m: 'desvio', id: dsp.id, rid };
        setTimeout(() => store.setConfig({ desvios: { [dsp.id]: hoy() } }), 0);
        setTimeout(() => { render(); confeti(['🧭', '🗺️', '✨']); }, 50);
        return;
      }
      const SX = LS.secretosDe(rid);
      if (SX.length && !sv['_' + rid]) { const p = { ['_' + rid]: hoy() }; SX.filter(x => x.km <= C.prog).forEach(x => p[x.id] = hoy()); setTimeout(() => store.setConfig({ secretos: p }), 0); }
      else {
        const nuevo = SX.find(x => x.km <= C.prog + 1e-9 && !sv[x.id]);
        if (nuevo) {
          ui.modal = { m: 'secreto', id: nuevo.id, rid };
          setTimeout(() => store.setConfig({ secretos: { [nuevo.id]: hoy() } }), 0);
          setTimeout(() => { render(); confeti(['🗝️', '✨']); }, 50);
          return;
        }
      }
    }
    // encuentros: quién se une a tu compañía y quién se despide
    if (LS.encuentrosDe) {
      const rid = C.ruta.id, ev = S.config.encuentros || {}, EN = LS.encuentrosDe(rid);
      if (EN.length && !ev['_' + rid]) { const p = { ['_' + rid]: hoy() }; EN.forEach(e => { if (e.km <= C.prog) p[e.id] = hoy(); if (e.hasta != null && e.hasta <= C.prog) p['x_' + e.id] = hoy(); }); setTimeout(() => store.setConfig({ encuentros: p }), 0); }
      else {
        const une = EN.find(e => e.km <= C.prog + 1e-9 && !ev[e.id]);
        const desp = !une && EN.find(e => e.hasta != null && e.desp && e.hasta <= C.prog + 1e-9 && !ev['x_' + e.id]);
        if (une || desp) {
          const e = une || desp, k = une ? e.id : 'x_' + e.id;
          ui.modal = { m: 'encuentro', id: e.id, rid, tipo: une ? 'une' : 'desp' };
          setTimeout(() => store.setConfig({ encuentros: { [k]: hoy() } }), 0);
          setTimeout(() => { render(); if (une) confeti(['🤝', '✨']); }, 50);
          return;
        }
      }
    }
    // medallas de la Compañía ganadas: ceremonia
    const mv = S.config.medallasVistas || {};
    const ganada = C.recibidos.find(i => i.tipo === 'medalla' && i.abierto && (i.data || {}).cond && !mv[i.id] && medallaGanada(i));
    if (ganada) {
      ui.modal = { m: 'ceremonia', id: ganada.id };
      const p = {}; p[ganada.id] = hoy(); setTimeout(() => store.setConfig({ medallasVistas: p }), 0);
      setTimeout(() => { render(); confeti(['🏅', '⭐', '✨', '🎺']); vibrar([40, 60, 40]); }, 50);
      return;
    }
    // retos cumplidos: carta sellada
    const cumplidos = C.recibidos.filter(retoCumplido), rv = S.config.retosVistos;
    if (!rv) { const p = { _: hoy() }; cumplidos.forEach(i => p[i.id] = hoy()); setTimeout(() => store.setConfig({ retosVistos: p }), 0); }
    else {
      const r = cumplidos.find(i => !rv[i.id]);
      if (r) {
        ui.modal = { m: 'retoOk', id: r.id };
        const p = {}; p[r.id] = hoy(); setTimeout(() => store.setConfig({ retosVistos: p }), 0);
        setTimeout(() => { render(); confeti(['🏆', '🎯', '⭐', '🔏']); }, 50);
        return;
      }
    }
    // logros nuevos
    // los vistos se guardan en la nube y, por si acaso, también en este móvil
    const kLoc = 'la-senda-logros-' + ui.perfil;
    let loc = []; try { loc = JSON.parse(lsGet(kLoc) || '[]'); } catch (e) { }
    const lv = Array.from(new Set((S.config.logrosVistos || []).concat(loc)));
    const nuevos = C.G.logros.filter(l => l.ok && !lv.includes(l.id));
    if (!nuevos.length && loc.length < lv.length) lsSet(kLoc, JSON.stringify(lv));
    if (nuevos.length) {
      const L1 = nuevos[nuevos.length - 1];
      const sig = C.G.logros.find(x => x.fam === L1.fam && !x.ok);
      ui.modal = { m: 'logro', sec: LS.FAM_SEC[L1.fam] || 'global', e: L1.e, med: L1.medalla, n: L1.n, d: L1.d, mas: nuevos.length - 1, sig: sig ? `${sig.n} (te faltan ${falta(sig)})` : '' };
      const todos = lv.concat(nuevos.map(x => x.id)); lsSet(kLoc, JSON.stringify(todos));
      setTimeout(() => store.setConfig({ logrosVistos: todos }), 0);
      setTimeout(() => { render(); confeti(['🏆', L1.e, L1.medalla, '⭐']); }, 50);
    }
  }
  function guardarAvisos(C, inicial) {
    const p = {}; p[C.ruta.id] = C.G.perg.filter(x => x.ok).length;
    const upd = { pergVistos: p };
    if (inicial && !S.config.logrosVistos) upd.logrosVistos = C.G.logros.filter(l => l.ok).map(l => l.id);
    if (upd.logrosVistos) lsSet('la-senda-logros-' + ui.perfil, JSON.stringify(upd.logrosVistos));
    setTimeout(() => store.setConfig(upd), 0);
  }
  function guardarVistos(id, idx) { const p = {}; p[id] = idx; setTimeout(() => store.setConfig({ vistos: p }), 0); }

  /* ================= acciones ================= */
  const A = {
    logrosSec(d) { ui.logrosVista = d.s || null; ui.famAbierta = null; window.scrollTo(0, 0); render(); },
    tab(d) { ui.tab = d.t; ui.tomo = null; ui.leccion = null; ui.crear = null; ui.modal = null; ui.viajeVista = null; ui.forjaVista = null; ui.logrosVista = null; window.scrollTo(0, 0); render(); },
    retosTab(d) { ui.retosTab = d.v; render(); },
    ubiTab(d) { ui.ubiTab = d.v; render(); },
    async cronicaLeida(d) { const p = {}; p[d.id] = hoy(); ui.alforjaExtra = false; await store.setConfig({ cronica: p }); confeti(['📜', '✒️']); toast('Nota leída: +3 XP de Viaje'); },
    alforjaExtra() { ui.alforjaExtra = true; render(); },
    verRecetas(d) { ui.tab = 'cocina'; ui.coc = 'recetas'; ui.busca = d.q; ui.receta = null; ui.modal = null; ui.viajeVista = null; window.scrollTo(0, 0); render(); },
    atlasReg(d, el) { const at = el && el.closest('.atlas'), rid = (at && at.dataset.ruta) || calc().ruta.id; ui.atlasSel = Object.assign({}, ui.atlasSel, { [rid]: d.v === 'mundo' ? 'mundo' : +d.v }); render(); },
    atlasPaseo() { ui.atlasPaseo = kmDia(S.dias[hoy()]); render(); ui.atlasPaseo = null; },
    leerVoz(d) {
      if (ui.vozId === d.id) { LS.voz.parar(); ui.vozId = null; render(); return; }
      const L = (LS.CRONICA[calc().ruta.id] || []).concat(LS.ALFORJA || []), e = L.find(x => x.id === d.id); if (!e) return;
      ui.vozId = d.id; render();
      LS.voz.leer(e.t + '. ' + textoCronica(e), () => { if (ui.vozId === d.id) { ui.vozId = null; render(); } });
    },
    mundoQuitar() { LS.mundo.desactivar(); toast('Listo: la viñeta solo seguirá la hora.'); render(); },
    mundoActivar() { LS.mundo.activar(ok => { toast(ok ? 'Tiempo real activado: la viñeta seguirá el tiempo que hace donde estés.' : 'No se pudo saber dónde estás. Revisa el permiso de ubicación.'); render(); }); },
    selloTab(d) { ui.selloTab = d.v; render(); },
    verCromo(d) { const C = calc(); ui.modal = { m: 'cromo', i: +d.i, f: fechaCromo(C)(+d.i) }; render(); },
    verNoche() { ui.modal = { m: 'noche' }; render(); },
    nocheImagen() { const C = calc(); toast('Preparando la imagen…'); LS.imagenNoche(datosNoche(C)).then(r => { if (r === 'descargada') toast('Imagen guardada en descargas.'); }).catch(() => toast('No se pudo crear la imagen en este móvil.')); },
    abrirTrama(d) { ui.tramaAbierta = Object.assign({}, ui.tramaAbierta, { [d.id]: 1 }); ui.tramaAnim = d.id; if (LS.sonido && LS.sonido.papel) LS.sonido.papel(6); render(); setTimeout(() => { ui.tramaAnim = null; }, 50); },
    async tramaResp(d) { await store.setConfig({ tramaResp: { [d.q]: d.v } }); },
    verDesvio(d) { ui.modal = { m: 'desvio', id: d.id, rid: calc().ruta.id }; render(); },
    verSecreto(d) { ui.modal = { m: 'secreto', id: d.id, rid: calc().ruta.id }; render(); },
    imprimirLibro() { document.body.classList.add('imprimiendo'); setTimeout(() => { try { window.print(); } catch (e) { } setTimeout(() => document.body.classList.remove('imprimiendo'), 500); }, 60); },
    verEncuentro(d) { ui.modal = { m: 'encuentro', id: d.id, rid: calc().ruta.id, tipo: d.t === 'desp' ? 'desp' : 'une' }; render(); },
    mapaTab(d) { ui.mapaTab = d.v; render(); },
    diarioSel(d) { ui.diarioSel = Number(d.i); ui.diarioRuta = (calc().ruta || {}).id; render(); },
    viajeVista(d) { ui.viajeVista = d.v || null; ui.famAbierta = null; window.scrollTo(0, 0); render(); },
    forjaVista(d) { ui.forjaVista = d.v || null; window.scrollTo(0, 0); render(); },
    vtab(d) { ui.vtab = d.v; render(); },
    ref(d) { ui.modal = { m: 'ref', id: d.id, prev: ui.modal }; render(); },
    irRecetasNuevas() { ui.tab = 'cocina'; ui.coc = 'recetas'; ui.receta = null; ui.rfiltro = 'nuevas'; window.scrollTo(0, 0); render(); },
    irHoyComida() { ui.tab = 'hoy'; ui.fecha = hoy(); render(); setTimeout(() => { const el = document.querySelector('[data-dia="platos.comida"]'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60); },
    async retoComida(d) {
      const cur = (S.dias[ui.fecha] || {}).retoComida, v = cur === d.id ? null : d.id;
      await store.setDia(ui.fecha, { retoComida: v });
      if (v) { confeti(['🎯', '🥦', '⭐']); toast('¡Reto de comida conseguido! +15 XP'); }
    },
    dia(d) { const n = addDias(ui.fecha, Number(d.n)); if (n <= hoy()) { ui.fecha = n; render(); } },
    para(d) { ui.para = d.v; render(); },
    perfil(d) { ui.perfil = d.p; ui.tab = null; ui.pin = ''; ui.pin1 = null; lsSet('la-senda-perfil', d.p); render(); },
    cambiarPerfil() { ui.perfil = null; ui.tab = null; ui.crear = null; ui.forja = null; ui.desbloqueado = {}; ui.modal = null; lsSet('la-senda-perfil', null); render(); },
    async pin(d) {
      if (d.v === 'x') { ui.pin = ui.pin.slice(0, -1); pintaPin(ui.pin); return; }
      if (ui.pin.length >= 4) return;
      ui.pin += d.v; pintaPin(ui.pin);
      if (ui.pin.length < 4) return;
      const hsh = await hashPin(ui.pin);
      const actual = S.config.pins && S.config.pins[ui.perfil];
      if (actual) {
        if (hsh === actual) { ui.desbloqueado[ui.perfil] = true; ui.pin = ''; render(); }
        else { vibrar(200); toast('Esa no es. ¡Prueba otra vez!'); ui.pin = ''; setTimeout(() => pintaPin('', true), 250); }
      } else if (!ui.pin1) { ui.pin1 = hsh; ui.pin = ''; render(); }
      else if (ui.pin1 === hsh) {
        const p = {}; p[ui.perfil] = hsh; await store.setConfig({ pins: p });
        ui.desbloqueado[ui.perfil] = true; ui.pin = ''; ui.pin1 = null; toast('¡Clave guardada! 🔒'); render();
      } else { toast('No coinciden. Empezamos otra vez.'); ui.pin = ''; ui.pin1 = null; render(); }
    },
    async cambiarPin() { await store.setConfig({ pins: { lorena: null } }); ui.desbloqueado = {}; ui.pin = ''; ui.pin1 = null; toast('Crea tu clave nueva'); render(); },
    async probarConexion() {
      ui.probando = true; ui.prueba = null; render();
      let R = [];
      try { R = await storeP.probar(); if (store !== storeP || (SP.esTania)) { const T = await storeT.probar(); R = R.concat(T.slice(2)); } }
      catch (e) { R.push({ t: 'Comprobación', bien: false, extra: e.code || e.message }); }
      ui.probando = false; ui.prueba = R; render();
    },
    async borrarPinTania() { await storeT.setConfig({ pins: { tania: null } }); toast('Clave de Tania borrada'); },
    async taniaMail() {
      const el = document.getElementById('taniaMail'), e = ((el && el.value) || '').trim().toLowerCase();
      if (e && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) { toast('Escribe un correo completo, como tania@gmail.com'); return; }
      await storeP.setAcceso({ tania: e }); toast(e ? 'Correo de Tania guardado 🦉' : 'Correo de Tania quitado');
    },
    async borrarPin(d) { const p = {}; p[d.k] = null; await store.setConfig({ pins: p }); toast('Clave borrada'); },
    modal(d) { ui.modal = { m: d.m, id: d.id, p: d.p }; render(); },
    cerrarModal() { ui.modal = null; render(); },
    fondoModal(d, el, e) { if (e.target === el) { ui.modal = null; render(); } },
    async cerveza(d) { await store.setDia(ui.fecha, { cerveza: d.v === '1' }); ui.modal = null; render(); },
    async victoria() { await store.setConfig({ victorias: (S.config.victorias || 0) + 1 }); ui.modal = null; confeti(['💪', '🌊', '💚']); toast('¡Ola superada! 💪'); },
    async comida(d) {
      const dia = S.dias[ui.fecha] || {};
      const v = !comOn(dia, d.k); const p = {}; p[d.k] = v;
      await store.setDia(ui.fecha, { comida: p });
      const n = LS.CHECKS_COMIDA.filter(k => comOn(S.dias[ui.fecha] || {}, k.id)).length;
      if (n === 5 && v) { confeti(['🥦', '🥕', '🍎', '⭐']); toast('¡5 de 5! +25 XP'); }
    },
    async espalda(d) { await store.setDia(ui.fecha, { espalda: Number(d.v) }); },
    durSes(d) { ui.dur = d.v; ui.ajuste = null; store.setConfig({ duracion: d.v }); render(); },
    ajuste(d) {
      if (d.v === '1') { const R = recomendacion(); ui.ajuste = { ses: R.ses.id, f: hoy(), ej: sesionEj(R.ses, R.arm, { dur: ui.dur || S.config.duracion || 'normal' }) }; }
      else ui.ajuste = null;
      render();
    },
    ajMover(d) { const L = ui.ajuste.ej, i = Number(d.i), j = i + Number(d.d); if (j < 0 || j >= L.length) return; [L[i], L[j]] = [L[j], L[i]]; render(); },
    ajQuitar(d) { if (ui.ajuste.ej.length <= 1) return toast('Deja al menos un ejercicio'); ui.ajuste.ej.splice(Number(d.i), 1); render(); },
    ajCambiar(d) { ui.pickCat = null; ui.pickPara = 'ajuste'; ui.modal = { m: 'cambiarEj', p: d.i }; render(); },
    ajAnadir() { ui.pickCat = null; ui.pickPara = 'ajuste'; ui.modal = { m: 'pickEj' }; render(); },
    pickCat(d) { ui.pickCat = d.c || null; render(); },
    pickPoner(d) {
      const e = LS.EJERCICIOS[d.e];
      if ((e.rodilla === 'evitar' || e.espalda === 'evitar') && !confirm(`«${e.nombre}» está marcado como «evitar» por ${e.rodilla === 'evitar' ? 'tu rodilla' : 'tu espalda'}. ${e.nota || ''} ¿Lo añades igualmente?`)) return;
      const nuevo = { id: d.e, seg: 60, rep: 'a tu ritmo', series: 1 };
      if (ui.pickPara === 'nueva') { ui.nueva.ej.push({ id: d.e, seg: 60, rep: '10-12' }); }
      else if (d.i !== '' && d.i != null) { const L = ui.ajuste.ej, i = Number(d.i); L[i] = Object.assign({}, L[i], { id: d.e, cambio: null }); }
      else ui.ajuste.ej.push(nuevo);
      ui.modal = null; render();
    },
    async ajGuardar() {
      const n = prompt('¿Cómo se llama tu sesión?', 'Mi ' + recomendacion().ses.nombre.toLowerCase()); if (!n) return;
      const id = 'mi_' + Date.now().toString(36), p = {}; p[id] = { nombre: n.slice(0, 40), ej: ui.ajuste.ej.map(x => ({ id: x.id, seg: x.seg, rep: x.rep })), creada: hoy() };
      await store.setConfig({ misSesiones: p }); toast('📝 Guardada en tus sesiones');
    },
    async preferir(d) { ui.ajuste = null; ui.modal = null; await store.setDia(hoy(), { sesionHoy: d.s || null }); render(); toast(d.s ? '🔀 Hecho: la de hoy es tuya' : 'Vuelta a la propuesta de la Campaña'); },
    async estrella(d) {
      ui.modal = null; const p = {}; p[d.id] = d.v ? { m: d.v, f: hoy() } : null; await store.setConfig({ estrellas: p });
      if (d.v) { confeti(['⭐', LS.MOTIVOS_ESTRELLA[d.v][0]]); toast(`⭐ ${LS.EJERCICIOS[d.id].nombre}: actividad estrella`); } else toast('Quitada de tus estrellas');
      ui.modal = null; render();
    },
    nuevaSes(d) {
      const m = d.id ? (S.config.misSesiones || {})[d.id] : null;
      ui.nueva = m ? { id: d.id, nombre: m.nombre, ej: (m.ej || []).map(x => Object.assign({}, x)) } : { id: null, nombre: '', ej: [] };
      ui.forjaVista = 'nueva'; window.scrollTo(0, 0); render();
    },
    nvAnadir() { ui.pickCat = null; ui.pickPara = 'nueva'; ui.modal = { m: 'pickEj' }; render(); },
    nvMover(d) { const L = ui.nueva.ej, i = Number(d.i), j = i + Number(d.d); if (j < 0 || j >= L.length) return; [L[i], L[j]] = [L[j], L[i]]; render(); },
    nvQuitar(d) { ui.nueva.ej.splice(Number(d.i), 1); render(); },
    nvSeg(d) { ui.nueva.ej[Number(d.i)].seg = Number(d.v); render(); },
    async nvGuardar() {
      const N = ui.nueva; if (!N.nombre.trim()) return toast('Ponle un nombre a tu sesión');
      if (!N.ej.length) return toast('Añade al menos un ejercicio');
      const id = N.id || 'mi_' + Date.now().toString(36), p = {}; p[id] = { nombre: N.nombre.trim().slice(0, 40), ej: N.ej, creada: hoy() };
      await store.setConfig({ misSesiones: p }); confeti(['📝', '⚒️']); toast('📝 Sesión guardada'); ui.forjaVista = 'sesiones'; ui.nueva = null; render();
    },
    async borrarSes(d) { if (!confirm('¿Borrar esta sesión tuya?')) return; const p = {}; p[d.id] = null; await store.setConfig({ misSesiones: p }); toast('Sesión borrada'); },
    async armadura(d) { const p = {}; p[d.k] = Number(d.v); await store.setDia(hoy(), p); const s = semaforo(Number(d.v)); if (s === 'rojo') toast('Anotado. Hoy toca la sesión de rescate 💚'); },
    async hechizo(d) {
      const x = LS.HECHIZOS.find(y => y.id === d.id), hz = ((S.dias[hoy()] || {}).hechizos || []).concat(d.id);
      await store.setDia(hoy(), { hechizos: hz }); vibrar(30);
      if (hz.length <= LS.MAX_HECHIZOS) { confeti([x.e, '✨']); toast(`✨ ${x.n}: +5 XP de Forja`); } else toast(`✨ ${x.n} apuntado (ya tienes el máximo de XP de hoy)`);
    },
    async hechizoMenos(d) {
      const hz = ((S.dias[hoy()] || {}).hechizos || []).slice(), i = hz.lastIndexOf(d.id); if (i < 0) return;
      hz.splice(i, 1); await store.setDia(hoy(), { hechizos: hz }); vibrar(15);
      const x = LS.HECHIZOS.find(y => y.id === d.id); toast(`↩️ ${x ? x.n : 'Hechizo'}: quitado uno`);
    },
    async talento(d) {
      const k = d.f, T = LS.TALENTOS[k], lv = nivelTal(k), n = Math.max(0, Math.min(T.l.length - 1, lv + Number(d.d)));
      if (Number(d.d) > 0 && !confirm(`¿Subir ${T.n} a «${LS.EJERCICIOS[T.l[n]].nombre}»? Hazlo solo si el nivel actual te resulta fácil y la rodilla y la espalda están en verde.`)) return;
      const t = {}, ds = {}; t[k] = n; ds[k] = hoy();
      await store.setConfig({ talentos: t, talentosDesde: ds });
      if (n > lv) { confeti([T.e, '⬆', '⭐']); toast(`🌳 ${T.n}: nuevo talento desbloqueado (+30 XP)`); } else toast(`${T.n}: un escalón más amable. Bien ajustado 💚`);
    },
    async guardarPrueba() {
      const r = {}; let n = 0;
      LS.PRUEBAS.forEach(p => { const el = document.getElementById('pr_' + p.id); if (el && el.value !== '') { r[p.id] = Number(el.value); n++; } });
      if (!n) { toast('Apunta al menos un resultado'); return; }
      const p = {}; p[hoy()] = r; await store.setConfig({ pruebas: p }); confeti(['📜', '⚔️', '⭐']); toast('¡Prueba del Gremio apuntada! +60 XP'); window.scrollTo(0, 0);
    },
    imprimir() { window.print(); },
    async marcarSesion(d) { await guardarSesion(d.s, ui.ajuste && ui.ajuste.ses === d.s ? ui.ajuste.ej.map(x => x.id) : null); ui.modal = null; toast('¡Apuntado! 💪'); render(); },
    empezarSesion(d) {
      const s = sesPor(d.s);
      const ej = ui.ajuste && ui.ajuste.ses === d.s && ui.ajuste.f === hoy() ? ui.ajuste.ej.slice() : sesionEj(s, null, { dur: ui.dur || S.config.duracion || 'normal' }); if (!ej.length) return toast('Esta sesión no tiene ejercicios'); ui.forja = { id: d.s, ej, i: 0, rest: ej[0].seg, run: false, nombre: s.nombre, tai: d.s === 'taichi' && LS.taiAprendidos() < LS.FORMA_TAI.length ? LS.FORMA_TAI[LS.taiAprendidos()] : null }; ui.modal = null;
      ui.tab = 'forja'; window.scrollTo(0, 0); render();
    },
    cat(d) { ui.cat = d.c; render(); },
    famLogro(d) { ui.famAbierta = ui.famAbierta === d.f ? null : d.f; render(); },
    async leida(d) { const p = {}; p[d.id] = hoy(); await store.setConfig({ lecturas: p }); confeti(['📖', '✨']); toast('Lectura completada: +5 XP'); await revisarSellos(); },
    otraLectura() { ui.lecturaExtra = (ui.lecturaExtra || 0) + 1; render(); },
    verLectura(d) { ui.modal = { m: 'lectura', id: d.id }; render(); },
    avatar(d) { store.setConfig({ avatar: d.v }); toast('¡Nuevo aspecto en el mapa!'); },
    abrirBatch() { ui.tab = 'cocina'; ui.coc = 'batch'; ui.receta = null; window.scrollTo(0, 0); render(); },
    coc(d) { ui.coc = d.c; ui.bcrear = false; ui.leccion = null; ui.receta = null; ui.paso = null; window.scrollTo(0, 0); render(); },
    verdura(d) { ui.modal = { m: 'verdura', id: d.v }; render(); },
    leccion(d) { ui.leccion = d.l || null; if (d.l && ui.tab === 'cocina') ui.coc = 'aprende'; ui.resp = null; window.scrollTo(0, 0); render(); },
    async responder(d) {
      const l = LS.LECCIONES.find(x => x.id === ui.leccion); ui.resp = Number(d.k);
      if (ui.resp === l.c) { confeti(['🎓', '⭐', '🥦']); }
      const p = {}; p[l.id] = hoy(); await store.setConfig({ lecciones: p }); await revisarSellos(); render();
    },
    async comiReceta(d) {
      const r = LS.RECETAS.find(x => x.id === d.r), pl = (S.dias[hoy()] || {}).platos || {};
      const k = new Date().getHours() < 11 && r.tipo === 'desayuno' ? 'desayuno' : r.tipo === 'picoteo' ? 'picoteo' : new Date().getHours() < 17 ? 'comida' : 'cena';
      const p = {}; p[k] = pl[k] ? pl[k] + ' + ' + r.n : r.n;
      const antes = verdurasProbadas();
      const hh = (S.config.hechas || {})[r.id]; const primera = !hh;
      const hp = {}; hp[r.id] = { n: (hh ? hh.n : 0) + 1, ult: hoy() };
      await store.setDia(hoy(), { platos: p }); await store.setConfig({ hechas: hp });
      const nuevas = LS.infoReceta(r).verduras.filter(v => !antes.has(v));
      confeti([r.e, '⭐', '💚']);
      toast(primera ? `¡Receta nueva! +10 XP. Apuntada en ${k === 'picoteo' ? 'entre horas' : 'la ' + k}` : `Apuntada en ${k === 'picoteo' ? 'entre horas' : 'la ' + k} de hoy 🍽️`);
      if (nuevas.length) setTimeout(() => toast('¡Verduras nuevas en tu colección: ' + nuevas.map(v => LS.VERDURAS.find(x => x.id === v).n).join(', ') + '!'), 1500);
      if (d.fin) { ui.paso = null; despierto(false); }
      render();
    },
    receta(d) { ui.receta = d.r || null; ui.paso = null; ui.coc = 'recetas'; ui.tab = 'cocina'; ui.modal = null; window.scrollTo(0, 0); render(); },
    rfiltro(d) { ui.rfiltro = d.f; render(); },
    irNutriRet(d) { ui.tab = 'nutri'; ui.nut = 'cocinar'; ui.retG = d.v; ui.ficha = null; window.scrollTo(0, 0); render(); },
    irCocina(d) { ui.tab = 'cocina'; ui.coc = d.v || 'diario'; window.scrollTo(0, 0); render(); },
    irNutri(d) { ui.tab = 'nutri'; ui.nut = d.v || 'escudo'; ui.modal = null; window.scrollTo(0, 0); render(); },
    nut(d) { ui.nut = d.v; ui.ficha = null; window.scrollTo(0, 0); render(); },
    ficha(d) { ui.tab = 'nutri'; ui.nut = 'alimentos'; ui.ficha = d.id || null; ui.modal = null; window.scrollTo(0, 0); render(); },
    potNut(d) { ui.pot = d.v; render(); },
    retG(d) { ui.retG = d.v; render(); },
    alimCat(d) { ui.alimCat = ui.alimCat === d.v ? null : d.v; render(); },
    sinEv(d) { ui.sinEv = ui.sinEv === d.v ? null : d.v; render(); },
    escudoTengo(d) { const l = lunesDe(hoy()), e = Object.assign({}, S.config.escudo || {}); e[l] = Object.assign({}, e[l] || {}); e[l][d.id] = !e[l][d.id]; store.setConfig({ escudo: e }); },
    otroSaber() { ui.saberN = (ui.saberN || 0) + (ui.paso != null ? 1 : 2); render(); },
    bpaso(d) { ui.bpaso = d.p; window.scrollTo(0, 0); render(); },
    async repResp(d) {
      const H = hoy(), it = LS.poolRepaso(S.config).find(x => x.k === d.k); if (!it) return;
      const ok = it.tipo === 'q' ? Number(d.i) === it.c : (d.i === '1') === it.v;
      const p = {}; p[it.k] = LS.siguienteRepaso((S.config.repaso || {})[it.k], ok, H, addDias);
      const patch = { repaso: p }; if (ok) patch.replog = { [H]: ((S.config.replog || {})[H] || 0) + 1 };
      await store.setConfig(patch);
      ui.repFb = { ok, x: it.tipo === 'q' ? it.x : (it.v ? (ok ? it.x : 'Es verdad: ' + it.txt) : (ok ? 'Es un mito. ' + it.x : 'Es un mito. ' + it.x)) };
      if (ok) confeti(['🔁', '✨']); render();
    },
    repSig() { ui.repFb = null; render(); },
    irHoyToca() {
      if (!ui.ajuste) A.ajuste({ v: '1' });
      requestAnimationFrame(() => { const el = document.getElementById('hoytoca'); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 8, behavior: 'auto' }); });
    },
    pasCat(d) { ui.pasCat = d.v; render(); },
    pasVer(d) { ui.modal = { m: 'pas', id: d.id, p: d.p || ui.perfil }; render(); },
    pasPapa() { ui.pasPapa = !ui.pasPapa; render(); },
    pasBocado() { ui.modal.paso = 'cara'; render(); },
    async pasCara(d) {
      const M = ui.modal, pf = M.p, B = (((S.config.pas || {})[pf] || {}).b || {}), papa = pf === 'papa';
      const arr = (B[M.id] || []).concat([papa ? { f: hoy(), c: d.c } : { f: hoy(), c: d.c, p: true }]);
      await store.setConfig({ pas: { [pf]: { b: { [M.id]: arr } } } });
      if (papa) { M.paso = null; confeti([LS.pasAli(M.id).e, '⭐']); toast('¡Sello conseguido!'); render(); return; }
      ui.pasPin = ''; M.paso = 'codigo'; toast(d.c === 'aun' ? '¡Valiente! Ahora, el código de papá o mamá' : '¡Bien! Ahora, el código de papá o mamá'); render();
    },
    pasCodigo(d) { ui.pasPin = ''; ui.modal = Object.assign(ui.modal && ui.modal.m === 'pas' ? ui.modal : { m: 'pas', p: d.p }, { paso: 'codigo', p: d.p }); render(); },
    async pasPinN(d) {
      if (d.v === 'x') { ui.pasPin = (ui.pasPin || '').slice(0, -1); pintaPin(ui.pasPin); return; }
      if ((ui.pasPin || '').length >= 4) return;
      ui.pasPin = (ui.pasPin || '') + d.v; pintaPin(ui.pasPin);
      if (ui.pasPin.length < 4) return;
      const hsh = await hashPin(ui.pasPin), pins = S.config.pins || {}; ui.pasPin = '';
      if (hsh !== pins.lorena && hsh !== pins.papa) { vibrar(200); toast('Ese código no es. ¡Otra vez!'); setTimeout(() => pintaPin('', true), 250); return; }
      const M = ui.modal, pf = M.p, antes = LS.estadoPas(S.config, pf), B0 = (((S.config.pas || {})[pf] || {}).b || {}), patch = {};
      Object.entries(B0).forEach(([k, arr]) => { if ((arr || []).some(x => x.p)) patch[k] = arr.map(x => ({ f: x.f, c: x.c })); });
      const pp = { b: patch };
      if (M.retoFin) pp.r = { [M.retoFin]: { n: LS.retoNinaSemana(M.retoFin).n, ok: hoy() } };
      await store.setConfig({ pas: { [pf]: pp } });
      if (M.retoFin) { ui.modal = null; confeti(['🎯', '⭐', '🎉']); toast('¡Reto de la semana cumplido! +15 ⭐'); render(); return; }
      const ahora = LS.estadoPas(S.config, pf), nuevasConq = ahora.conq.filter(k => !antes.conq.includes(k));
      M.paso = null; if (!M.id) ui.modal = null;
      if (nuevasConq.length) { confeti(['🏰', '⭐', '🎉']); toast(`¡${LS.pasAli(nuevasConq[0]).n} conquistado! +10 ⭐`); }
      else { confeti(['⭐', '✨']); toast(`¡${ahora.bocadosTot - antes.bocadosTot} ${ahora.bocadosTot - antes.bocadosTot === 1 ? 'sello guardado' : 'sellos guardados'}! ⭐`); }
      if (ahora.rango !== antes.rango) setTimeout(() => toast(`¡Nuevo rango: ${ahora.rango[1]} ${ahora.rango[2]}!`), 1600);
      render();
    },
    async pasQuitar() {
      const M = ui.modal, pf = M.p, B = (((S.config.pas || {})[pf] || {}).b || {}), arr = (B[M.id] || []).slice();
      for (let i = arr.length - 1; i >= 0; i--) if (arr[i].p) { arr.splice(i, 1); break; }
      await store.setConfig({ pas: { [pf]: { b: { [M.id]: arr } } } }); render();
    },
    modalPinPapa() { ui.modal = { m: 'pinPapa' }; render(); },
    async invAnadir() {
      const el = document.getElementById('invNuevo'), e = ((el && el.value) || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) { toast('Escribe un correo completo, como nombre@gmail.com'); return; }
      const L = ((SP.acceso && SP.acceso.invitados) || []).slice();
      if (L.includes(e)) { toast('Ya estaba en la lista'); return; }
      L.push(e); await store.setInvitados(L); toast('Invitado añadido 👪');
    },
    async invQuitar(d) {
      if (!confirm(`¿Quitar a ${d.e} de los invitados? Dejará de ver la app.`)) return;
      await store.setInvitados(((SP.acceso && SP.acceso.invitados) || []).filter(x => x !== d.e)); toast('Invitado quitado');
    },
    async reiniciar() {
      const f = (document.getElementById('riFecha').value || '').trim(), pal = (document.getElementById('riPal').value || '').trim().toUpperCase();
      if (pal !== 'EMPEZAR') { toast('Escribe EMPEZAR para confirmar'); return; }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(f)) { toast('Elige la fecha de inicio'); return; }
      const c = S.config, cons = { inicio: f, rutaActiva: { id: LS.JUG.id === 'tania' ? 'cursos' : 'anillo', desdeKm: 0, desde: f }, historialRutas: [] };
      ['pins', 'avatar', 'altura', 'precioCerveza', 'cervezasDia', 'zancada', 'metaDia', 'metaSemana', 'duracion', 'voz', 'misSesiones', 'batchCustom', 'favs', 'notasRecetas'].forEach(k => { if (c[k] !== undefined) cons[k] = c[k]; });
      try { await store.reiniciar(JSON.parse(JSON.stringify(cons))); }
      catch (e) { console.error(e); toast('No se pudo borrar: ' + (e.code || e.message)); return; }
      ui.modal = null; ui.fecha = hoy(); ui.tab = 'hoy'; toast('Todo listo. El viaje empieza el ' + fmtFecha(f) + ' 🥾'); render();
    },
    async guardarPinPapa() {
      const a = (document.getElementById('pp1').value || '').trim(), b = (document.getElementById('pp2').value || '').trim();
      if (!/^\d{4}$/.test(a)) { toast('Tienen que ser 4 números'); return; }
      if (a !== b) { toast('No coinciden. Escríbelo igual dos veces'); return; }
      await store.setConfig({ pins: { papa: await hashPin(a) } }); ui.modal = null; toast('Código de papá guardado 🔑'); render();
    },
    async retoNina(d) {
      const pf = d.p, l = lunesDe(hoy()), Rt = LS.retoNinaSemana(l), cur = ((((S.config.pas || {})[pf] || {}).r || {})[l]) || {}, n = Math.max(0, Math.min(Rt.n, (cur.n || 0) + Number(d.n)));
      if (n >= Rt.n && (cur.n || 0) < Rt.n && pf !== 'papa') { ui.pasPin = ''; ui.modal = { m: 'pas', p: pf, paso: 'codigo', retoFin: l }; render(); return; }
      await store.setConfig({ pas: { [pf]: { r: { [l]: { n, ok: n >= Rt.n ? (cur.ok || hoy()) : null } } } } });
      if (n >= Rt.n && (cur.n || 0) < Rt.n) { confeti(['🎯', '⭐', '🎉']); toast('¡Reto de la semana cumplido! +15 ⭐'); }
      render();
    },
    trofeoSet(d) { const M = ui.modal; M.nombre = (document.getElementById('trNombre') || {}).value || M.nombre; M.premio = (document.getElementById('trPremio') || {}).value || M.premio; M.n = (document.getElementById('trN') || {}).value || M.n; const al = document.getElementById('trAli'); if (al) M.ali = al.value; if (d.f === 'k') M.n = null; M[d.f] = d.v; render(); },
    async trofeoCrear() {
      const M = ui.modal, nombre = (document.getElementById('trNombre').value || '').trim() || 'Trofeo explorador', k = M.k || 'bocados';
      const al = document.getElementById('trAli'), n = Math.max(1, Math.min(100, Number(document.getElementById('trN').value) || 1));
      const t = { para: M.para || 'lucia', nombre, e: M.e || '🏆', cond: { k, n, ali: k === 'alimento' ? (al ? al.value : 'brocoli') : null }, premio: (document.getElementById('trPremio').value || '').trim(), desde: hoy(), por: ui.perfil };
      await store.setConfig({ trofeos: { ['t' + Date.now().toString(36)]: t } });
      ui.modal = null; toast(`Trofeo para ${LS.FAMILIA[t.para].nombre} creado 🏆`); render();
    },
    async trofeoBorrar(d) { if (!confirm('¿Quitar este trofeo?')) return; await store.setConfig({ trofeos: { [d.id]: { borrado: true } } }); render(); },
    async serieEmpezar() { await store.setConfig({ serieEsp: lunesDe(hoy()) }); toast('Serie empezada: una entrega nueva cada lunes'); render(); },
    async explN(d) {
      const l = lunesDe(hoy()), E = LS.exploraSemana(l, S.config), n = Math.max(0, Math.min(E.r.n, E.n + Number(d.n)));
      await store.setConfig({ explora: { [l]: { id: E.r.id, n } } });
      if (n >= E.r.n && E.n < E.r.n) { confeti(['🧭', '⭐']); toast(`Exploración completada: +25 XP`); }
      render();
    },
    async explCambia() {
      const l = lunesDe(hoy()), E = LS.exploraSemana(l, S.config), i = LS.EXPLORA.indexOf(E.r);
      const r = LS.EXPLORA[(i + 1 + (Date.now() % (LS.EXPLORA.length - 1))) % LS.EXPLORA.length];
      await store.setConfig({ explora: { [l]: { id: r.id, n: 0, cambio: true } } }); render();
    },
    tomo(d) { ui.tomo = d.id || null; ui.leccion = null; window.scrollTo(0, 0); render(); },
    tomoIr(d) { const t = LS.tomoPorId(d.id); if (!t) return; const sec = LS.ALAS[t.ala].sec; ui.modal = null; ui.tab = sec; ui.leccion = null; ui.tomo = t.id;
      if (sec === 'forja') ui.forjaVista = 'saberes'; else if (sec === 'viaje') ui.viajeVista = 'saberes'; else ui.coc = 'aprende';
      window.scrollTo(0, 0); render(); },
    archTodo() { ui.archTodo = !ui.archTodo; render(); },
    async archFoco(d) { await store.setConfig({ foco: d.v || '' }); toast(d.v ? `Foco: ${LS.ALAS[d.v].n}` : 'Sin foco: lecturas de todo el Archivo'); render(); },
    archIr(d) { const k = d.k; ui.tomo = null; ui.modal = null;
      if (k === 'forjaVista') { ui.tab = 'forja'; ui.forjaVista = d.v; }
      else if (k === 'viajeVista') { ui.tab = 'viaje'; ui.viajeVista = d.v; }
      else if (k === 'irNutriPot') { ui.tab = 'nutri'; ui.nut = 'potenciar'; ui.pot = d.v; ui.ficha = null; }
      else if (A[k]) return A[k]({ v: d.v, t: d.v });
      window.scrollTo(0, 0); render(); },
    cocinar(d) { ui.paso = d.p === '' ? null : 0; ui.pasosHechos = {}; ui.ingHechos = {}; despierto(ui.paso != null); window.scrollTo(0, 0); render(); },
    pasoHecho(d) { ui.pasosHechos = ui.pasosHechos || {}; ui.pasosHechos[d.k] = !ui.pasosHechos[d.k]; render(); },
    ingHecho(d) { ui.ingHechos = ui.ingHechos || {}; ui.ingHechos[d.k] = !ui.ingHechos[d.k]; render(); },
    term(d) { if (!(S.config.terminos || {})[d.t]) { const p = {}; p[d.t] = true; setTimeout(() => store.setConfig({ terminos: p }), 0); } const prev = ui.modal && ui.modal.m !== 'term' ? ui.modal : (ui.modal && ui.modal.prev) || null; ui.modal = { m: 'term', id: d.t, prev }; render(); },
    volverModal() { ui.modal = ui.modal && ui.modal.prev ? ui.modal.prev : null; render(); },
    async batchPlan(d) { ui.abre = Object.assign(ui.abre || {}, { bplanes: false }); ui.bpaso = 'plan'; const dom = LS.domingoBatch(hoy()); const p = {}; p[dom] = { plan: d.p, hecho: false }; await store.setConfig({ batch: p }); window.scrollTo({ top: 0, behavior: 'smooth' }); const pl = planPorId(d.p); if (pl) toast(`${pl.e} ${pl.n}: plan de este domingo`); },
    async batchHecho(d) { const dom = d.dom; const cur = (S.config.batch || {})[dom] || {}; const p = {}; p[dom] = { plan: d.p, hecho: !cur.hecho }; await store.setConfig({ batch: p }); if (!cur.hecho) { confeti(['🥡', '⭐', '💚']); toast('¡Batch cooking hecho! +40 XP. Tu semana está lista'); } },
    async fav(d) { const f = (S.config.favs || {})[d.r]; const p = {}; p[d.r] = f ? null : true; await store.setConfig({ favs: p }); if (!f) toast('❤️ Añadida a favoritas'); },
    verEj(d) { ui.modal = { m: 'ej', id: d.e }; render(); },
    verSesion(d) { ui.modal = { m: 'sesion', id: d.s }; render(); },
    sesionPlay() { const F = ui.forja; F.run = !F.run; if (F.run) { const x = F.ej[F.i]; hablar(`${LS.EJERCICIOS[x.id].nombre}. ${x.rep}`); arrancarTimer(); } else pararTimer(); render(); },
    voz() { store.setConfig({ voz: S.config.voz === false }); toast(S.config.voz === false ? '🔊 Voz activada' : '🔇 Voz apagada'); },
    sesionPaso(d) { pasoSesion(Number(d.n)); },
    salirSesion() { pararTimer(); ui.forja = null; render(); },
    compraReceta(d) {
      const c = compraObj();
      const recetas = c.recetas.includes(d.r) ? c.recetas.filter(x => x !== d.r) : c.recetas.concat(d.r);
      ui.verReceta = d.r;
      store.setConfig({ compra: Object.assign(c, { recetas }) });
      if (!c.recetas.includes(d.r) && recetas.includes(d.r)) toast('🛒 Ingredientes añadidos a la lista');
    },
    tachar(d) {
      const c = compraObj();
      c.tachados = c.tachados.includes(d.i) ? c.tachados.filter(x => x !== d.i) : c.tachados.concat(d.i);
      store.setConfig({ compra: c });
    },
    vaciarCompra() { if (!ui.vaciarSeguro) { ui.vaciarSeguro = true; render(); setTimeout(() => { ui.vaciarSeguro = false; }, 4000); return; } ui.vaciarSeguro = false; store.setConfig({ compra: { recetas: [], tachados: [], extra: [] } }); },
    compraLimpiar() {
      const c = compraObj(), t = new Set(c.tachados.map(LS.norm));
      c.extra = c.extra.filter(x => !t.has(LS.norm(x.n)));
      c.recetas = c.recetas.filter(id => { const rc = LS.RECETAS.find(x => x.id === id); return rc && rc.ing.some(i => !t.has(LS.norm(i[1]))); });
      c.tachados = [];
      store.setConfig({ compra: c });
    },
    compraAdd(d) {
      ui.abiertos = [...document.querySelectorAll('details[open][data-k]')].map(x => x.dataset.k);
      const c = compraObj(), i = c.extra.findIndex(x => x.n === d.n && x.o === d.o);
      if (i >= 0) c.extra.splice(i, 1); else { c.extra.push({ n: d.n, q: d.q || '', pas: d.pas, o: d.o }); toast(`🛒 ${d.n} → lista`); }
      store.setConfig({ compra: c });
    },
    compraAddPlan(d) {
      const p = planPorId(d.p); if (!p) return;
      const c = compraObj(); let n = 0;
      itemsPlan(p).forEach(i => { if (!c.extra.some(x => x.n === i.n && x.o === i.o)) { c.extra.push(i); n++; } });
      store.setConfig({ compra: c });
      confeti(['🛒', '🥦', '🫘', '🐟']); toast(`🛒 ${n} productos añadidos a tu lista`);
    },
    compraManual() {
      const inp = document.getElementById('compraNueva'), sel = document.getElementById('compraPas');
      const n = (inp && inp.value || '').trim(); if (!n) return;
      const c = compraObj(); c.extra.push({ n, q: '', pas: sel ? sel.value : 'Despensa', o: '✍️ A mano' });
      inp.value = '';
      store.setConfig({ compra: c });
    },
    compraCopiar() {
      const c = compraObj(), items = compraItems().filter(i => !c.tachados.includes(i.n));
      const txt = '🛒 Lista de la compra\n' + LS.PASILLOS.map(p => { const l = items.filter(i => i.pas === p); return l.length ? `\n${p}:\n` + l.map(i => `- ${i.n}${i.q.length ? ' (' + i.q.join(' + ') + ')' : ''}`).join('\n') : ''; }).join('');
      try { navigator.clipboard.writeText(txt).then(() => toast('📋 Lista copiada: pégala en WhatsApp'), () => toast('No se pudo copiar')); } catch (e) { toast('No se pudo copiar'); }
    },
    bfil(d) { ui.bfil = d.f; render(); },
    bcrear() { ui.bcrear = true; window.scrollTo(0, 0); render(); },
    bcrearSalir() { ui.bcrear = false; window.scrollTo(0, 0); render(); },
    bcustomToggle(d) { const sel = ((S.config.batchCustom || {}).elab || []).slice(); const i = sel.indexOf(d.id); if (i >= 0) sel.splice(i, 1); else sel.push(d.id); store.setConfig({ batchCustom: { elab: sel } }); },
    bcustomVaciar() { store.setConfig({ batchCustom: { elab: [] } }); },
    async bcustomUsar() { const dom = LS.domingoBatch(hoy()); const p = {}; p[dom] = { plan: 'custom', hecho: false }; await store.setConfig({ batch: p }); ui.bcrear = false; window.scrollTo(0, 0); toast('🧩 Tu batch es el plan de este domingo'); render(); },
    abrir(d) {
      const it = S.items.find(i => i.id === d.id), carta = it && it.tipo === 'mensaje' && (it.data || {}).v === 2;
      ui.modal = { m: 'abrir', id: d.id };
      // la carta guarda dónde estaba el caminante cuando le llegó
      const C = calc(), patch = { abierto: true, abiertoEn: Date.now() };
      if (carta && C.empezado) patch.llego = { l: C.ruta.hitos[C.idx].nombre, km: Math.round(C.prog * 10) / 10 };
      store.updateItem(d.id, patch);
      if (!carta) confeti(['🎁', '💜', '⭐', '✨']);
      vibrar(60); render();
    },
    buzon() { ui.modal = { m: 'buzon' }; render(); },
    buzTab(d) { ui.buzTab = d.v; render(); },
    buzVer(d) {
      const yo = yoBuzon(), c = LS.buzon.lista().find(x => x.id === d.id);
      if (c && yo && c.de !== yo && !(c.leida || {})[yo]) { LS.buzon.leida(c.id, yo); vibrar(30); }
      ui.modal = { m: 'buzCarta', id: d.id }; render();
    },
    async buzFav(d) {
      const yo = yoBuzon(), c = LS.buzon.lista().find(x => x.id === d.id); if (!c || !yo) return;
      const on = !(c.fav || []).includes(yo);
      if (on && cartasDe(yo).filter(x => (x.fav || []).includes(yo)).length >= MAX_FAVB) { toast(`Ya tienes ${MAX_FAVB} favoritas: quita una para guardar esta`); return; }
      try { await LS.buzon.favorita(c.id, yo, on); toast(on ? '★ Guardada en favoritas' : 'Quitada de favoritas'); } catch (e) { console.error(e); toast('No se ha podido guardar'); }
    },
    buzContestar(d) {
      const yo = yoBuzon(), c = LS.buzon.lista().find(x => x.id === d.id); if (!c) return;
      ui.buzD = { para: esNina(yo) ? c.de : (esNina(c.de) ? c.de : ''), texto: '', sellos: [], pd: '' };
      ui.buzTab = 'esc'; ui.modal = { m: 'buzon' }; render();
    },
    buzEscribirA(d) { ui.buzD = { para: d.v, texto: '', sellos: [], pd: '' }; ui.buzTab = 'esc'; ui.modal = { m: 'buzon' }; render(); },
    buzPara(d) { ui.buzD.para = d.v; render(); },
    buzSello(d) { const s = ui.buzD.sellos; if (!s.includes(d.v) && s.length >= 3) { toast('Caben 3 sellos por carta'); return; } ui.buzD.sellos = s.includes(d.v) ? s.filter(x => x !== d.v) : s.concat(d.v); render(); },
    async buzEnviar() {
      const yo = yoBuzon(), D = ui.buzD; if (!yo || !D || !D.para || !(D.texto || '').trim()) return;
      const para = D.para === 'ambas' ? ['lucia', 'mar'] : [D.para];
      const em = SP && SP.invitado ? ((usuario && usuario.email) || '').toLowerCase() : '';
      try {
        await LS.buzon.enviar({ de: yo, deNombre: nombreBuzon(yo), deEmail: em, para, texto: D.texto, sellos: D.sellos, pd: D.pd });
        ui.buzD = null; ui.buzTab = 'rec'; vibrar(40); confeti(['💌', '✨']); toast('¡Carta enviada! 💌'); render();
      } catch (e) { console.error(e); toast('No se ha podido enviar. ¿Hay conexión?'); }
    },
    abrirCarta() {
      if (!ui.modal) return;
      ui.modal = Object.assign({}, ui.modal, { leida: true });
      try { if (LS.sonido && LS.sonido.activo()) LS.sonido[cartaTema(S.items.find(i => i.id === ui.modal.id) || {}) === 'hp' ? 'papel' : 'lacre'](); } catch (e) {}
      vibrar(40); render();
    },
    ver(d) { ui.modal = { m: 'ver', id: d.id }; render(); },
    async aceptarReto(d) { await store.updateItem(d.id, { aceptado: hoy() }); toast('¡Reto aceptado! Aparece en tu pantalla de Hoy'); ui.modal = null; render(); },
    retoIdea(d) {
      const x = LS.IDEAS_RETO[Number(d.i)]; if (!x) return; const D = ui.draft;
      Object.assign(D, { idea: d.i, titulo: x.t, desc: x.d, icono: x.i, dif: x.dif, dias: x.dias });
      if (x.cond) { D.cond = x.cond.id; D.condN = x.cond.n; }
      render();
    },
    retoDado() {
      const l = LS.IDEAS_RETO.map((x, i) => [x, i]).filter(([x]) => x.clase === ui.draft.clase);
      const [, i] = l[Math.floor(Math.random() * l.length)]; vibrar(30); confeti(['🎲']); A.retoIdea({ i });
    },
    async retoHecho(d) {
      const it = S.items.find(i => i.id === d.id);
      // los retos de Tania no esperan sello: las niñas no ven su libreta
      if (LS.JUG.id === 'tania') { await store.updateItem(d.id, { hecho: hoy(), completado: hoy(), selladoPor: 'tania' }); confeti(['🏆', '⭐', '🦉']); toast('¡Reto conseguido! 🏆'); ui.modal = null; render(); return; }
      await store.updateItem(d.id, { hecho: hoy() }); toast(`¡Bien! Ahora ${quien(it && it.autor)} tiene que ponerle el sello 🔏`); ui.modal = null; render(); },
    async retoSello(d) { await store.updateItem(d.id, { completado: hoy(), selladoPor: ui.perfil }); confeti(['🔏', '🏆', '⭐']); vibrar(40); toast('¡Sellado! Papá se lleva sus puntos'); },
    async retoNo(d) { await store.updateItem(d.id, { hecho: null }); toast('Vale. Papá tendrá que esforzarse un poco más 😉'); },
    async retoOtraVez(d) { const it = S.items.find(i => i.id === d.id); await store.updateItem(d.id, { aceptado: hoy(), hecho: null, reintentos: ((it && it.reintentos) || 0) + 1 }); toast('¡Otra oportunidad! El plazo empieza hoy'); ui.modal = null; render(); },
    async completarReto(d) { await store.updateItem(d.id, { completado: hoy() }); confeti(['🏆', '🎯', '⭐']); ui.modal = null; render(); },
    async empezarRuta(d) {
      const C = calc();
      const hist = (S.config.historialRutas || []).filter(x => x.id !== C.ruta.id);
      hist.push({ id: C.ruta.id, prog: C.prog, completada: C.prog >= C.ruta.km, fecha: hoy() });
      const vistos = {}; vistos[d.id] = 0;
      const prev = (S.config.historialRutas || []).find(x => x.id === d.id && !x.completada);
      if (prev) vistos[d.id] = null;
      await store.setConfig({ rutaActiva: { id: d.id, desdeKm: C.totalKm - (prev ? prev.prog : 0), desde: prev ? addDias(hoy(), -Math.round(prev.prog / 5)) : hoy() }, historialRutas: hist, vistos });
      ui.modal = null; ui.tab = 'viaje'; toast('¡Nueva ruta! 🧭'); render();
    },
    async sellar(d) {
      const cur = ((S.dias[hoy()] || {}).sellos || {})[ui.perfil];
      const p = {}; p[ui.perfil] = cur === d.v ? null : d.v;
      await store.setDia(hoy(), { sellos: p });
      if (cur !== d.v) { confeti([SELLOS[d.v].e, '✨']); toast(`${SELLOS[d.v].e} ¡Día sellado!`); }
    },
    sinDibujos() { toast('🎨 Ya has mandado tus 2 obras de esta semana. ¡El lunes puedes hacer más!'); },
    crear(d) { if (d.t === 'dibujo') { if (quedanDibujos() === 0) return A.sinDibujos(); LS.arte.reset(); } ui.crear = d.t; ui.draft = d.t === 'ruta' ? { hitos: [{ nombre: '', texto: '' }, { nombre: '', texto: '' }], largo: 50, emoji: '🏰' } : {}; window.scrollTo(0, 0); render(); },
    cerrarCrear() { ui.crear = null; ui.draft = {}; render(); },
    draft(d) { ui.draft[d.k] = d.v; render(); },
    pegBloq(d) { toast('🔒 Se desbloquea ' + d.t); },
    pegAzar() {
      const C = calc(), r = a => a[Math.floor(Math.random() * a.length)], D = ui.draft, aT = ui.para === 'tania' && ui.perfil !== 'lorena';
      const libre = k => { const b = LS.PEG_BLOQUEOS[LS.PEG3_BLOQUEO[k]]; return !b || b.ok(C); };
      D.cat = r(aT ? ['magia', 'magia', 'bosque', 'corazon'] : ['comarca', 'comarca', 'bosque', 'corazon', 'fuerza']);
      D.dibujo = r(LS.PEG3_GRUPOS[D.cat].filter(libre)); D.forma = r(Object.keys(LS.PEG3_FORMAS));
      D.color = r(LS.PEG3_TINTAS); D.fondo = D.forma === 'parche' ? r(['#3e6b3a', '#2f5577', '#3a2c4f', '#6a2016']) : r(LS.PEG3_FONDOS.slice(0, 9));
      if (D.forma === 'parche') D.color = r(['#f3e3bf', '#f0d28a']);
      D.acces = 'nada'; D.palabra = Math.random() < .5 ? r((aT ? LS.PEG3_PALABRAS.tania : LS.PEG3_PALABRAS.papa).concat(LS.PEG3_PALABRAS.todos)) : '';
      D.acabado = r(['papel', 'papel', 'oro', 'mithril', 'tinta']);
      vibrar(20); render();
    },
    pegDibujo(d) { const D = ui.draft; D.dibujo = d.v; if (LS.GI[d.v]) D.acces = 'nada'; render(); },

    sello(d) { const e = ui.draft.sellos || []; if (!e.includes(d.v) && e.length >= 3) { toast('Caben 3 sellos por carta'); return; } ui.draft.sellos = e.includes(d.v) ? e.filter(x => x !== d.v) : e.concat(d.v); render(); },
    emoji(d) { const e = ui.draft.emojis || []; ui.draft.emojis = e.includes(d.v) ? e.filter(x => x !== d.v) : e.concat(d.v); render(); },
    anadirParada() { ui.draft.hitos = (ui.draft.hitos || []).concat({ nombre: '', texto: '' }); render(); },
    quitarParada(d) { ui.draft.hitos.splice(Number(d.i), 1); render(); },
    async enviar() {
      if (!puedeEnviar()) return;
      const t = ui.crear, D = ui.draft;
      let data = {};
      if (t === 'pegatina') data = Object.assign(draftPeg(D), { texto: D.texto || '' });
      if (t === 'dibujo') { data = { img: await LS.arte.exportar(), titulo: (D.titulo || '').trim(), modo: LS.arte.modo() }; }
      if (t === 'mensaje') data = { v: 2, texto: (D.texto || '').trim(), sellos: D.sellos || [], pd: (D.pd || '').trim(), para: ui.para === 'tania' && ui.perfil !== 'lorena' ? 'tania' : 'papa' };
      if (t === 'foto') data = { img: D.img, texto: D.texto || '' };
      if (t === 'cancion') data = { url: D.url, videoId: ytId(D.url), texto: D.texto || '' };
      if (t === 'medalla') { const m = draftMed(D); data = Object.assign(m, { nombre: (D.nombre || '').trim(), motivo: D.motivo || '', cond: m.cond }); }
      if (t === 'reto') data = draftReto(D);
      if (t === 'ruta') {
        const hs = (D.hitos || []).filter(x => (x.nombre || '').trim());
        const largo = Number(D.largo || 50);
        data = { nombre: D.nombre, icono: D.icono || 'castle', emoji: LS.GI_RUTA_EMOJI[D.icono || 'castle'] || '🏰', intro: D.intro || '', hitos: hs.map((x, i) => ({ nombre: x.nombre, texto: x.texto || '', km: Math.round(largo * (i + 1) / hs.length * 10) / 10 })) };
      }
      data = JSON.parse(JSON.stringify(data)); // Firestore no admite campos undefined
      // a la tía Tania le llega directo, sin pasar por Lorena
      const aTania = ui.para === 'tania' && ui.perfil !== 'lorena';
      const revisa = NECESITA_OK[t] && ui.perfil !== 'lorena' && !aTania;
      try {
        await (aTania ? storeT : store).addItem({ tipo: t, autor: ui.perfil, estado: revisa ? 'pendiente' : 'aprobado', abierto: false, data });
      } catch (e) { console.error(e); toast('No se ha podido enviar. ¿Es muy grande?'); return; }
      confeti(revisa ? ['📨', '💜', '✨'] : ['🎁', '💜', '⭐', '✨']);
      toast(revisa ? 'Enviado. Mamá lo mirará y se lo dará a papá' : aTania ? '¡Enviado al cofre de la tía Tania! 🦉' : '¡Enviado al cofre de papá! 🎁');
      if (t === 'dibujo') LS.arte.reset();
      ui.crear = null; ui.draft = {}; ui.tab = ui.perfil === 'lorena' ? 'crear' : 'envios'; render();
    },
    async borrarItem(d) { if (confirm('¿Borrar este envío?')) await store.deleteItem(d.id); },
    async aprobar(d) { await store.updateItem(d.id, { estado: 'aprobado', revisado: Date.now() }); confeti(['✅', '💜']); toast('Aprobado. ¡Ya está en el cofre de papá!'); },
    async devolver(d) { const n = (document.getElementById('notaDev') || {}).value || ''; await store.updateItem(d.id, { estado: 'devuelto', nota: n, revisado: Date.now() }); ui.modal = null; toast('Devuelto con tu nota'); render(); },
    async google() { try { await store.entrarGoogle(); } catch (e) { toast('No se pudo entrar: ' + (e.code || e.message)); } },
    async loginEmail() { try { await store.entrarEmail(document.getElementById('lemail').value, document.getElementById('lpass').value); } catch (e) { toast('Correo o contraseña incorrectos'); } },
    async salir() { await store.salir(); A.cambiarPerfil(); },
    exportar() {
      const blob = new Blob([store.exportar()], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `la-senda-copia-${hoy()}.json`; a.click();
    },
    async ejemplo() { await cargarEjemplo(); toast('Datos de ejemplo cargados'); ui.tab = 'hoy'; render(); },
    async borrarTodo() { if (confirm('¿Borrar todos los datos de prueba de este dispositivo?')) { await store.borrarTodo(); toast('Borrado'); } }
  };

  let wakeLock = null;
  async function despierto(on) {
    try {
      if (on && 'wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
      else if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
    } catch (e) { }
  }
  async function guardarSesion(id, ejs) {
    const d = S.dias[ui.fecha] || {}, s = sesPor(id);
    ejs = ejs || (s ? sesionEj(s).map(x => x.id) : []);
    await store.setDia(ui.fecha, { ejercicio: (d.ejercicio || []).concat({ id, t: Date.now(), ej: Array.from(new Set(ejs)) }) });
  }

  /* ---------- temporizador Forja ---------- */
  let timer = null;
  function arrancarTimer() {
    pararTimer();
    timer = setInterval(() => {
      const F = ui.forja; if (!F) return pararTimer();
      F.rest--;
      if (F.rest <= 0) { vibrar([120, 80, 120]); pitido(); pasoSesion(1); return; }
      if (F.rest <= 3) hablar(String(F.rest));
      const el = document.getElementById('tmr'); if (el) el.textContent = `${Math.floor(F.rest / 60)}:${pad2(F.rest % 60)}`;
    }, 1000);
  }
  function pararTimer() { if (timer) clearInterval(timer); timer = null; }
  function pasoSesion(n) {
    const F = ui.forja, L = F.ej;
    const i = F.i + n;
    if (i >= L.length) {
      pararTimer(); F.fin = true; guardarSesion(F.id, F.ej.map(x => x.id)); confeti(['💪', '🏅', '🔥']); render(); return;
    }
    F.i = clamp(i, 0, L.length - 1); F.rest = L[F.i].seg; if (F.run) { const e = LS.EJERCICIOS[L[F.i].id]; hablar(`${e.nombre}. ${L[F.i].rep}`); } render();
  }
  function pitido() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain(); o.connect(g); g.connect(ctx.destination);
      o.frequency.value = 880; g.gain.value = .08; o.start(); o.stop(ctx.currentTime + .25);
    } catch (e) { }
  }

  function actualizarBotonEnviar() {
    const b = document.querySelector('[data-a="enviar"]'); if (b) b.disabled = !puedeEnviar();
  }

  /* ---------- foto ---------- */
  function comprimir(file, max, cb) {
    const fr = new FileReader();
    fr.onload = () => {
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, max / Math.max(im.width, im.height));
        const cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k);
        cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
        cb(cv.toDataURL('image/jpeg', .72));
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(file);
  }

  /* ---------- datos de ejemplo (modo prueba) ---------- */
  async function cargarEjemplo() {
    const H = hoy(), ini = addDias(H, -12);
    const pr = {}; pr[addDias(H, -10)] = { silla30: 9, plancha: 18, flex: 14, equil: 12, marcha2: 58 };
    await store.setConfig({ pruebas: pr, talentos: { rodilla: 1, cadera: 1 }, talentosDesde: { rodilla: addDias(H, -9), cadera: addDias(H, -9) } });
    await store.setConfig({ inicio: ini, rutaActiva: { id: 'anillo', desdeKm: 0, desde: ini }, vistos: { anillo: 0 } });
    for (let i = 0; i <= 12; i++) {
      const f = addDias(ini, i);
      const comida = {}; LS.CHECKS_COMIDA.forEach((k, j) => comida[k.id] = (i + j) % 3 !== 0);
      await store.setDia(f, {
        pasos: 5000 + ((i * 1371) % 4000), kmCinta: i % 2 ? 2.5 : 0, comida,
        ejercicio: i % 3 === 2 ? [] : [{ id: i % 4 === 1 ? 'pared' : 'diez', t: Date.now() }],
        espalda: Math.max(1, 5 - Math.floor(i / 3)), rodilla: [4, 3, 3, 2, 4, 2, 2, 1, 3, 2, 1, 2, 1][i], hechizos: i % 2 ? ['levanta', 'pausa'] : ['sofa'], cerveza: i === 4,
        sellos: i > 8 ? { lucia: 'epico', mar: 'bien' } : {},
        platos: { desayuno: 'Avena con kiwi y nueces', comida: ['Lentejas rápidas con verduras', 'Garbanzos con espinacas y huevo', 'Pollo con ensalada'][i % 3], cena: ['Merluza al horno con brócoli', 'Tortilla francesa con champiñones', 'Crema de calabaza y puerro'][i % 3] }
      });
    }
    await store.setDia(ini, { peso: 98.4, cintura: 112 });
    await store.setDia(addDias(ini, 7), { peso: 97.1, cintura: 110 });
    await store.addItem({ tipo: 'pegatina', autor: 'lucia', estado: 'aprobado', abierto: false, data: { v: 2, dibujo: 'brocoli', forma: 'escudo', fondo: '#dfe5c6', acces: 'casco', palabra: '¡Fuerza!', acabado: 'brillo', texto: '¡Come verdura, papi!' } });
    await store.addItem({ tipo: 'mensaje', autor: 'mar', estado: 'aprobado', abierto: false, data: { texto: 'Te quiero mucho papá, eres el mejor caminante', emojis: ['❤️', '🐬', '🥾'] } });
    await store.addItem({ tipo: 'medalla', autor: 'lucia', estado: 'aprobado', abierto: false, data: { v: 2, forma: 'redonda', metal: 'oro', cinta: ['#3e6b3a', '#efe2c4'], icono: 'hoja', nombre: 'Orden del brócoli valiente', motivo: 'Por comer verdura', cond: { id: 'verdura', n: 5 }, desde: addDias(hoy(), -6) } });
    await store.addItem({ tipo: 'reto', autor: 'mar', estado: 'aprobado', abierto: true, abiertoEn: Date.now() - 5e6, aceptado: addDias(H, -1), hecho: H, data: { v: 2, clase: 'loco', titulo: 'Baila 5 minutos', desc: 'Con nuestra canción favorita, ¡bien alto!', icono: 'rayo', dif: 1, dias: 3, premio: 'Un abrazo gordo' } });
    await store.addItem({ tipo: 'reto', autor: 'lucia', estado: 'aprobado', abierto: true, abiertoEn: Date.now() - 6e6, aceptado: addDias(H, -2), data: { v: 2, clase: 'medible', titulo: 'La gran caminata: 15 km', desc: 'Una semana de caminante de verdad.', icono: 'mapa', dif: 2, dias: 7, premio: 'Te forjo una medalla', cond: { id: 'km', n: 15 } } });
    await store.addItem({ tipo: 'reto', autor: 'lucia', estado: 'aprobado', abierto: false, data: { v: 2, clase: 'familia', titulo: 'Cocinamos juntos', desc: 'Una receta del Recetario, entre todos.', icono: 'sarten', dif: 2, dias: 7 } });
    await store.addItem({ tipo: 'ruta', autor: 'lucia', estado: 'pendiente', abierto: false, data: { nombre: 'El castillo de las galletas', emoji: '🍪', intro: 'Papá sale de casa con una mochila vacía para llenarla de galletas sanas.', hitos: [{ nombre: 'El bosque de chuches', km: 16.7, texto: 'Aquí no se puede comer ninguna chuche. ¡Sigue!' }, { nombre: 'El río de agua con limón', km: 33.3, texto: 'Bebe un vaso de agua y cruza el puente.' }, { nombre: 'El castillo de las galletas', km: 50, texto: '¡Lo conseguiste! Las galletas son de avena.' }] } });
    await store.addItem({ tipo: 'pegatina', autor: 'mar', estado: 'aprobado', abierto: true, abiertoEn: Date.now() - 1e6, data: { pegatina: 'corazon' } });
    await store.addItem({ tipo: 'pegatina', autor: 'lucia', estado: 'aprobado', abierto: true, abiertoEn: Date.now() - 2e6, data: { v: 2, dibujo: 'd20', forma: 'estrella', fondo: '#c9d3e3', acces: 'mago', palabra: '¡Crítico!', acabado: 'holo' } });
    await store.addItem({ tipo: 'medalla', autor: 'mar', estado: 'aprobado', abierto: true, abiertoEn: Date.now() - 3e6, data: { v: 2, forma: 'alas', metal: 'mithril', cinta: ['#2f5577', '#efe2c4'], icono: 'bota', nombre: 'Caminante de leyenda', motivo: '¡Para el mejor andarín!' } });
    await store.addItem({ tipo: 'medalla', autor: 'lucia', estado: 'aprobado', abierto: true, abiertoEn: Date.now() - 4e6, data: { v: 2, forma: 'escudo', metal: 'plata', cinta: ['#8b2e1f', '#3a2816'], icono: 'yunque', nombre: 'Forjador de hierro', cond: { id: 'forja', n: 10 }, desde: addDias(hoy(), -10) } });
  }

  /* ================= eventos ================= */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-a]');
    if (!el || !$app.contains(el)) return;
    const fn = A[el.dataset.a];
    if (!fn) return;
    if (el.tagName === 'LABEL') return;
    if (el.dataset.a === 'fondoModal' && e.target !== el) return;
    if (el.tagName === 'BUTTON' && el.closest('summary')) e.preventDefault();
    e.preventDefault();
    try { const r = fn(el.dataset, el, e); if (r && r.catch) r.catch(err => { console.error(err); toast('Algo ha fallado: ' + (err.message || err)); }); }
    catch (err) { console.error(err); toast('Algo ha fallado'); }
  });
  /* v73 · lo que se escribe en el día (lo que has comido, notas…) se guarda mientras escribes,
     no solo al salir de la casilla: si bloqueabas el móvil con la casilla abierta, no se guardaba nunca */
  const pendDia = new Map(); let tPendDia = null;
  function patchDia(el) {
    const k = el.dataset.dia, v = el.type === 'number' ? (el.value === '' ? null : Number(el.value)) : el.value;
    const p = {}, parts = k.split('.');
    if (parts.length === 2) { p[parts[0]] = {}; p[parts[0]][parts[1]] = v; } else p[k] = v;
    return p;
  }
  function guardarPendDia() {
    clearTimeout(tPendDia); tPendDia = null;
    pendDia.forEach(({ el, fecha }) => { try { store.setDia(fecha, patchDia(el)); el.dataset.guardado = el.value; } catch (e) { console.error(e); } });
    pendDia.clear();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) guardarPendDia(); });
  window.addEventListener('pagehide', guardarPendDia);
  // v81 · nombre con el que firma cada invitado sus cartas
  document.addEventListener('change', e => {
    const el = e.target; if (!el.dataset || !el.dataset.invnombre) return;
    storeP.setAcceso({ nombres: { [el.dataset.invnombre]: el.value.trim().slice(0, 30) } }).then(() => toast('Nombre guardado ✉️')).catch(err => { console.error(err); toast('No se ha podido guardar'); });
  });
  document.addEventListener('input', e => {
    const el = e.target;
    if (el.dataset && el.dataset.buz && ui.buzD) { ui.buzD[el.dataset.buz] = el.value; const b = document.querySelector('[data-a=buzEnviar]'); if (b) b.disabled = !(ui.buzD.para && (ui.buzD.texto || '').trim()); const l = el.previousElementSibling; if (l && el.dataset.buz === 'texto') { const m = l.querySelector('.muted'); if (m) m.textContent = `· ${el.value.length}/${LS.BUZON.MAX_TXT}`; } return; }
    if (el.dataset && el.dataset.dia && el.type !== 'number' && (el.tagName === 'TEXTAREA' || el.type === 'text')) {
      if (el._antes == null && String(el.dataset.dia).startsWith('platos.')) el._antes = verdurasProbadas();
      pendDia.set(el.dataset.dia, { el, fecha: ui.fecha });
      clearTimeout(tPendDia); tPendDia = setTimeout(guardarPendDia, 700);
    }
    if (el.dataset && el.dataset.buscaal) { ui.buscaAl = el.value; const l = document.getElementById('aliLista'); if (l) l.innerHTML = LS.iconizar ? LS.iconizar(listaAlimentosHTML()) : listaAlimentosHTML(); return; }
    if (el.dataset && el.dataset.busca) { ui.busca = el.value; const l = document.getElementById('recLista'); if (l) l.innerHTML = listaRecetasHTML(); const pt = document.getElementById('paraTi'); if (pt) pt.style.display = el.value ? 'none' : ''; return; }
    if (el.dataset && el.dataset.nv && ui.nueva) { if (el.dataset.nv === 'nombre') ui.nueva.nombre = el.value; else ui.nueva.ej[Number(el.dataset.i)].rep = el.value; return; }
    if (el.dataset && el.dataset.d) {
      const path = el.dataset.d.split('.');
      let o = ui.draft;
      for (let i = 0; i < path.length - 1; i++) { const k = isNaN(path[i]) ? path[i] : Number(path[i]); if (o[k] == null) o[k] = {}; o = o[k]; }
      o[path[path.length - 1]] = el.value;
      actualizarBotonEnviar();
      if ((ui.crear === 'pegatina' && el.dataset.d === 'palabra') || (ui.crear === 'medalla' && el.dataset.d === 'nombre')) previewTaller();
      if (ui.crear === 'reto' && (el.dataset.d === 'titulo' || el.dataset.d === 'desc')) { const pv = document.getElementById(el.dataset.d === 'titulo' ? 'prevTitulo' : 'prevDesc'); if (pv) pv.textContent = el.value || (el.dataset.d === 'titulo' ? draftReto(ui.draft).titulo || 'Tu reto' : ''); }
      if (ui.crear === 'cancion' && el.dataset.d === 'url') { clearTimeout(A._yt); A._yt = setTimeout(render, 500); }
    }
  });
  document.addEventListener('change', e => {
    const el = e.target;
    if (el.dataset && el.dataset.dia) {
      const k = el.dataset.dia, v = el.type === 'number' ? (el.value === '' ? null : Number(el.value)) : el.value;
      const parts = k.split('.');
      const antes = parts[0] === 'platos' ? (el._antes || verdurasProbadas()) : null; el._antes = null;
      const pd = pendDia.get(k); pendDia.delete(k);
      store.setDia(pd ? pd.fecha : ui.fecha, patchDia(el));
      if (parts[0] === 'platos' && v) {
        const vs = LS.analizarDia({ x: v }).verduras.map(id => LS.VERDURAS.find(x => x.id === id));
        const nuevas = vs.filter(x => !antes.has(x.id));
        if (nuevas.length) { confeti(nuevas.map(x => x.e).concat('⭐')); toast(`¡Verdura nueva en tu colección: ${nuevas.map(x => x.n).join(', ')}!`); }
        else toast(vs.length ? `Apuntado: ${vs.map(x => x.e).join(' ')}` : 'Apuntado 🍽️');
      }
      if (k === 'pasos' || k === 'kmCinta') toast('¡Kilómetros sumados al viaje! 🥾');
    }
    if (el.dataset && el.dataset.medida) { const p = {}; p[el.dataset.medida] = el.value === '' ? null : Number(el.value); store.setDia(hoy(), p); toast('Medida guardada · solo la ves tú'); }
    if (el.dataset && el.dataset.nota) { const p = {}; p[el.dataset.nota] = el.value; store.setConfig({ notasRecetas: p }); toast('Nota guardada'); }
    if (el.dataset && el.dataset.cfg) {
      const k = el.dataset.cfg, v = el.type === 'number' ? Number(el.value) : el.value;
      const p = {}; p[k] = v; store.setConfig(p); toast('Guardado');
    }
    if (el.dataset && el.dataset.a2 === 'nvSeg' && ui.nueva) { A.nvSeg({ i: el.dataset.i, v: el.value }); return; }
    if (el.dataset && el.dataset.a2 === 'foto' && el.files[0]) comprimir(el.files[0], 900, url => { ui.draft.img = url; render(); });
    if (el.dataset && el.dataset.a2 === 'importar' && el.files[0]) {
      const fr = new FileReader(); fr.onload = async () => { try { await store.importar(fr.result); toast('Copia restaurada'); } catch (err) { toast('Ese archivo no es una copia válida'); } }; fr.readAsText(el.files[0]);
    }
  });
  document.addEventListener('toggle', e => {
    const d = e.target; if (!d || !d.dataset) return;
    if (d.dataset.g) { ui.rgrupo = ui.rgrupo || {}; ui.rgrupo[d.dataset.g] = d.open; }
    if (d.dataset.ab) { ui.abre = ui.abre || {}; ui.abre[d.dataset.ab] = d.open; }
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && ui.modal) { ui.modal = null; render(); }
    if ((ui.perfil === 'lorena' || ui.perfil === 'tania') && !ui.desbloqueado[ui.perfil] && /^[0-9]$/.test(e.key)) A.pin({ v: e.key });
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && ui.fecha !== hoy() && esJugador(ui.perfil) && ui.fecha === addDias(hoy(), -1)) { ui.fecha = hoy(); render(); } });

  /* ================= arranque ================= */
  (async function () {
    render();
    try { await storeP.init(); }
    catch (e) {
      console.error(e);
      $app.innerHTML = `<div class="wrap"><div class="card"><h2>⚠️ No se pudo conectar</h2><p>Revisa la configuración de Firebase en <code>firebase-config.js</code> y tu conexión.</p><p class="small muted">${esc(e.message || e)}</p></div></div>`;
      return;
    }
    try { await storeT.init(); } catch (e) { console.error('libreta de Tania', e); }
    storeP.onAuth(u => { usuario = u; render(); });
    let listoP = false, listoT = false;
    try { LS.buzon = LS.crearBuzon(storeP); LS.buzon.escuchar(() => renderSeguro()); LS.buzon.init(); setTimeout(() => { try { LS.buzon.depurar(); } catch (e) {} }, 8000); } catch (e) { console.error('buzón', e); }
    storeP.subscribe(st => { SP = st; listoP = true; memoSem.clear(); memoMed.clear(); listo = listoP && listoT; activar(); renderSeguro(); });
    storeT.subscribe(st => { ST = st; listoT = true; memoSem.clear(); memoMed.clear(); listo = listoP && listoT; activar(); renderSeguro(); });
    if ('serviceWorker' in navigator && location.protocol === 'https:' && !window.LS_SIN_SW) {
      navigator.serviceWorker.register('sw.js').catch(() => { });
    }
  })();
})();
