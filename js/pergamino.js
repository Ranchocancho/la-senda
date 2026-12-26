/* La Senda · El pergamino vivo (v51)
   El mapa deja de ser una imagen y se comporta como un papel de verdad:
   - cada día se abre con un ritual: el lacre de Tobías se rompe, o la tinta dormida de Aurelia despierta al tocarla;
   - se despliega por sus pliegues, que quedan marcados;
   - se inclina con el móvil (o con el ratón) y la luz resbala por el papel;
   - de noche lo alumbra una vela que sigue tu dedo;
   - suena: papel, pluma, viento en las montañas, una lechuza de noche. Todo sintetizado aquí, sin archivos de nadie. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;
  const ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } } };
  const quieto = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hoyStr = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const esNoche = () => { const f = LS.mundo ? LS.mundo.estado().fase : null; if (f) return f === 'noche'; const h = new Date().getHours(); return h >= 21 || h < 7; };

  /* ---------------- sonido: todo sintetizado con Web Audio ---------------- */
  let ctx = null, ruido = null, gFx = null, gAmb = null;
  // dos volúmenes, de 0 a 100: los efectos (papel, pluma, lacre…) y el ambiente de cada región
  const VOLDEF = { fx: 70, amb: 40 };
  const vol = k => { const v = ls.get('la-senda-vol-' + k); if (v != null) return Math.max(0, Math.min(100, +v || 0)); return ls.get('la-senda-sonido') === 'no' ? 0 : VOLDEF[k]; };
  const curva = v => Math.pow(v / 100, 1.6);
  const sonidoOn = () => vol('fx') > 0 || vol('amb') > 0;
  function audio() {
    if (!sonidoOn()) return null;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    if (!ctx) {
      try { ctx = new AC(); } catch (e) { return null; }
      gFx = ctx.createGain(); gFx.gain.value = curva(vol('fx')) * 1.4; gFx.connect(ctx.destination);
      gAmb = ctx.createGain(); gAmb.gain.value = curva(vol('amb')); gAmb.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => { });
    if (!ruido) { const n = ctx.sampleRate * 2; ruido = ctx.createBuffer(1, n, ctx.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; }
    return ctx;
  }
  const fx = () => gFx;
  function ponerVolumen(k, v) {
    ls.set('la-senda-vol-' + k, String(v));
    const c = audio();
    if (c) { const g = k === 'fx' ? gFx : gAmb; g.gain.setTargetAtTime(curva(v) * (k === 'fx' ? 1.4 : 1), c.currentTime, .08); }
    if (k === 'amb') AMB.revisar();
  }
  // el navegador solo deja sonar tras un toque: preparamos el audio con el primero
  document.addEventListener('pointerdown', () => { if (sonidoOn() && !ctx) { audio(); AMB.revisar(); } }, { capture: true });
  function fuenteRuido(c, t0, dur) { const s = c.createBufferSource(); s.buffer = ruido; s.loop = true; s.start(t0, Math.random()); s.stop(t0 + dur + .05); return s; }
  function filtro(c, tipo, f, q) { const b = c.createBiquadFilter(); b.type = tipo; b.frequency.value = f; if (q) b.Q.value = q; return b; }
  const SON = {
    // crujido de papel: ráfagas cortas de ruido agudo
    papel(n) {
      const c = audio(); if (!c || !vol('fx')) return; const t = c.currentTime;
      for (let k = 0; k < (n || 7); k++) {
        const t0 = t + k * .045 + Math.random() * .03, d = .03 + Math.random() * .06;
        const s = fuenteRuido(c, t0, d), b = filtro(c, 'bandpass', 1800 + Math.random() * 2600, .9), g = c.createGain();
        g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.18 + Math.random() * .12, t0 + .004); g.gain.exponentialRampToValueAtTime(.001, t0 + d);
        s.connect(b).connect(g).connect(fx());
      }
    },
    // pluma rasgando: ruido muy agudo con trémolo irregular
    pluma(dur) {
      const c = audio(); if (!c || !vol('fx')) return; const t = c.currentTime; dur = dur || 2.6;
      const s = fuenteRuido(c, t, dur), b = filtro(c, 'highpass', 4200), b2 = filtro(c, 'peaking', 6500, 2), g = c.createGain();
      b2.gain.value = 6; g.gain.setValueAtTime(0, t);
      for (let x = 0; x < dur; x += .07) g.gain.linearRampToValueAtTime((Math.random() < .2 ? .005 : .05 + Math.random() * .05) * Math.min(1, (dur - x) * 2), t + x);
      g.gain.linearRampToValueAtTime(0, t + dur);
      s.connect(b).connect(b2).connect(g).connect(fx());
    },
    // viento: ruido grave que sube y baja
    viento(dur) {
      const c = audio(); if (!c || !vol('fx')) return; const t = c.currentTime; dur = dur || 4.5;
      const s = fuenteRuido(c, t, dur), b = filtro(c, 'bandpass', 420, 1.4), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
      lfo.frequency.value = .35; lg.gain.value = 260; lfo.connect(lg).connect(b.frequency); lfo.start(t); lfo.stop(t + dur);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + 1.2); g.gain.linearRampToValueAtTime(.1, t + dur - 1.2); g.gain.linearRampToValueAtTime(0, t + dur);
      s.connect(b).connect(g).connect(fx());
    },
    // ulular de lechuza: dos notas graves con un poco de vibrato
    lechuza() {
      const c = audio(); if (!c || !vol('fx')) return; const t = c.currentTime + .1;
      [[0, .32, 410, 380], [.55, .9, 420, 360]].forEach(([a, d, f1, f2]) => {
        const o = c.createOscillator(), g = c.createGain(), v = c.createOscillator(), vg = c.createGain(), b = filtro(c, 'lowpass', 900);
        o.type = 'sine'; o.frequency.setValueAtTime(f1, t + a); o.frequency.linearRampToValueAtTime(f2, t + a + d);
        v.frequency.value = 6; vg.gain.value = 7; v.connect(vg).connect(o.frequency);
        g.gain.setValueAtTime(0, t + a); g.gain.linearRampToValueAtTime(.12, t + a + .06); g.gain.linearRampToValueAtTime(.09, t + a + d - .1); g.gain.linearRampToValueAtTime(0, t + a + d);
        o.connect(b).connect(g).connect(fx()); o.start(t + a); v.start(t + a); o.stop(t + a + d + .05); v.stop(t + a + d + .05);
      });
    },
    // el lacre al partirse: chasquido seco y un golpe sordo
    lacre() {
      const c = audio(); if (!c || !vol('fx')) return; const t = c.currentTime;
      const s = fuenteRuido(c, t, .08), b = filtro(c, 'bandpass', 2400, 3), g = c.createGain();
      g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(.001, t + .07); s.connect(b).connect(g).connect(fx());
      const o = c.createOscillator(), go = c.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(60, t + .15);
      go.gain.setValueAtTime(.3, t); go.gain.exponentialRampToValueAtTime(.001, t + .18); o.connect(go).connect(fx()); o.start(t); o.stop(t + .2);
    },
    // tinta que despierta: un barrido suave, casi un suspiro
    tinta() {
      const c = audio(); if (!c || !vol('fx')) return; const t = c.currentTime;
      const s = fuenteRuido(c, t, 1.6), b = filtro(c, 'bandpass', 900, 2), g = c.createGain();
      b.frequency.setValueAtTime(500, t); b.frequency.exponentialRampToValueAtTime(3200, t + 1.4);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .4); g.gain.linearRampToValueAtTime(0, t + 1.6);
      s.connect(b).connect(g).connect(fx());
    }
  };
  
  /* ---------------- el ambiente de cada región: un fondo suave mientras miras el mapa ---------------- */
  // receta de cada sitio: capas de ruido filtrado (agua, viento, ciudad, fuego) y sucesos sueltos (pájaros, grillos, campanillas…)
  const RECETAS = {
    comarca: { capas: [['arroyo', .5], ['brisa', .25]], dia: ['pajaro'], noche: ['grillo'] },
    eriador: { capas: [['brisa', .55]], dia: ['pajaro'], noche: ['grillo', 'buho'] },
    montanas: { capas: [['viento', .9]], dia: [], noche: [] },
    lorien: { capas: [['hojas', .5], ['arroyo', .25]], dia: ['campana', 'pajaro'], noche: ['campana'] },
    anduin: { capas: [['rio', .8]], dia: ['pajaro'], noche: ['grillo'] },
    muil: { capas: [['viento', .45], ['cienaga', .3]], dia: ['rana'], noche: ['rana'] },
    ithilien: { capas: [['arroyo', .35], ['hojas', .35]], dia: ['pajaro'], noche: ['grillo', 'buho'] },
    mordor: { capas: [['retumbo', .9], ['fuego', .35]], dia: ['chispa'], noche: ['chispa'] },
    whinging: { capas: [['brisa', .3]], dia: ['pajaro'], noche: ['grillo'] },
    londres: { capas: [['ciudad', .7]], dia: [], noche: [] },
    hogwarts: { capas: [['brisa', .35], ['fuego', .3]], dia: ['pajaro'], noche: ['buho'] },
    campo: { capas: [['brisa', .45]], dia: ['pajaro'], noche: ['grillo', 'buho'] },
    mundo: { capas: [['brisa', .3]], dia: [], noche: [] }
  };
  function capa(c, sal, tipo, nivel) {
    const src = c.createBufferSource(); src.buffer = ruido; src.loop = true; src.start(0, Math.random() * 2);
    const g = c.createGain(); g.gain.value = 0; const nodos = [src, g];
    const lfo = (rate, dest, prof) => { const o = c.createOscillator(), og = c.createGain(); o.frequency.value = rate; og.gain.value = prof; o.connect(og).connect(dest); o.start(); nodos.push(o); };
    let b;
    switch (tipo) {
      case 'arroyo': b = filtro(c, 'bandpass', 1600, .6); lfo(.23, b.frequency, 500); lfo(3.1, g.gain, .015); break;
      case 'rio': b = filtro(c, 'lowpass', 700, .4); lfo(.08, b.frequency, 220); break;
      case 'brisa': b = filtro(c, 'bandpass', 520, .8); lfo(.07, b.frequency, 260); lfo(.11, g.gain, .02); break;
      case 'viento': b = filtro(c, 'bandpass', 420, 1.3); lfo(.13, b.frequency, 300); lfo(.05, g.gain, .03); break;
      case 'hojas': b = filtro(c, 'highpass', 2600, .5); lfo(.17, g.gain, .02); break;
      case 'cienaga': b = filtro(c, 'lowpass', 260, .6); lfo(.09, g.gain, .02); break;
      case 'retumbo': b = filtro(c, 'lowpass', 90, .7); lfo(.04, g.gain, .05); break;
      case 'fuego': b = filtro(c, 'bandpass', 900, .5); lfo(7, g.gain, .01); break;
      case 'ciudad': b = filtro(c, 'lowpass', 420, .5); lfo(.05, b.frequency, 120); break;
      default: b = filtro(c, 'lowpass', 500);
    }
    src.connect(b).connect(g).connect(sal); nodos.push(b);
    g.gain.setTargetAtTime(nivel * .09, c.currentTime, 1.2);
    return { parar(t) { g.gain.setTargetAtTime(0, c.currentTime, t || .8); setTimeout(() => nodos.forEach(n => { try { n.stop && n.stop(); n.disconnect(); } catch (e) { } }), 4000); } };
  }
  const SUCESO = {
    pajaro(c, sal) { const t = c.currentTime, n = 2 + Math.floor(Math.random() * 4), f0 = 2400 + Math.random() * 1800; for (let k = 0; k < n; k++) { const o = c.createOscillator(), g = c.createGain(), a = t + k * (.09 + Math.random() * .06); o.frequency.setValueAtTime(f0, a); o.frequency.exponentialRampToValueAtTime(f0 * (1.2 + Math.random() * .5), a + .06); g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.025, a + .01); g.gain.exponentialRampToValueAtTime(.0005, a + .08); o.connect(g).connect(sal); o.start(a); o.stop(a + .1); } },
    grillo(c, sal) { const t = c.currentTime, o = c.createOscillator(), am = c.createOscillator(), ag = c.createGain(), g = c.createGain(); o.frequency.value = 4300 + Math.random() * 300; am.type = 'square'; am.frequency.value = 28; ag.gain.value = .5; g.gain.value = .5; am.connect(ag).connect(g.gain); const e = c.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(.012, t + .05); e.gain.setValueAtTime(.012, t + .5); e.gain.linearRampToValueAtTime(0, t + .6); o.connect(g).connect(e).connect(sal); o.start(t); am.start(t); o.stop(t + .65); am.stop(t + .65); },
    buho(c, sal) { const t = c.currentTime; [[0, .3, 400, 370], [.5, .7, 410, 350]].forEach(([a, d, f1, f2]) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f1, t + a); o.frequency.linearRampToValueAtTime(f2, t + a + d); g.gain.setValueAtTime(0, t + a); g.gain.linearRampToValueAtTime(.03, t + a + .06); g.gain.linearRampToValueAtTime(0, t + a + d); o.connect(g).connect(sal); o.start(t + a); o.stop(t + a + d + .05); }); },
    campana(c, sal) { const t = c.currentTime, esc = [880, 990, 1175, 1320, 1480, 1760]; for (let k = 0; k < 1 + Math.floor(Math.random() * 3); k++) { const a = t + k * .35, o = c.createOscillator(), g = c.createGain(); o.frequency.value = esc[Math.floor(Math.random() * esc.length)]; g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.018, a + .01); g.gain.exponentialRampToValueAtTime(.0003, a + 2.4); o.connect(g).connect(sal); o.start(a); o.stop(a + 2.5); } },
    rana(c, sal) { const t = c.currentTime; for (let k = 0; k < 2 + Math.floor(Math.random() * 3); k++) { const a = t + k * .22, o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(180 + Math.random() * 40, a); o.frequency.linearRampToValueAtTime(140, a + .12); g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.03, a + .02); g.gain.linearRampToValueAtTime(0, a + .13); o.connect(g).connect(sal); o.start(a); o.stop(a + .15); } },
    chispa(c, sal) { const t = c.currentTime; for (let k = 0; k < 3 + Math.floor(Math.random() * 6); k++) { const a = t + Math.random() * .8, s = c.createBufferSource(), b = filtro(c, 'highpass', 2500), g = c.createGain(); s.buffer = ruido; g.gain.setValueAtTime(.06 + Math.random() * .06, a); g.gain.exponentialRampToValueAtTime(.0005, a + .02 + Math.random() * .03); s.connect(b).connect(g).connect(sal); s.start(a, Math.random()); s.stop(a + .06); } }
  };
  const AMB = (function () {
    let actual = null, capas = [], temporizadores = [], objetivo = null;
    function parar() { capas.forEach(k => k.parar()); capas = []; temporizadores.forEach(clearTimeout); temporizadores = []; actual = null; }
    function programar(c, nombre, ev) {
      const una = () => { if (actual !== nombre) return; try { SUCESO[ev](c, gAmb); } catch (e) { } temporizadores.push(setTimeout(una, (ev === 'grillo' ? 900 : ev === 'chispa' ? 2500 : 5000) + Math.random() * (ev === 'grillo' ? 2500 : 9000))); };
      temporizadores.push(setTimeout(una, 1500 + Math.random() * 4000));
    }
    function empezar(nombre) {
      const c = audio(); if (!c || !gAmb) return;
      const r = RECETAS[nombre] || RECETAS.mundo; parar(); actual = nombre;
      capas = r.capas.map(([t, n]) => capa(c, gAmb, t, n));
      (esNoche() ? r.noche : r.dia).forEach(ev => programar(c, nombre, ev));
    }
    function revisar() {
      const quiere = objetivo && vol('amb') > 0 && !document.hidden && ctx && ctx.state !== 'closed' ? objetivo : null;
      if (quiere === actual) return;
      if (!quiere) parar(); else empezar(quiere);
    }
    document.addEventListener('visibilitychange', revisar);
    return { poner(n) { objetivo = n; revisar(); }, revisar, parar, get actual() { return actual; } };
  })();
  // mira si hay un mapa visible y de qué región es
  let io = null;
  function vigilarAmbiente() {
    const m = document.querySelector('.atlas:not(.atl-solo) .atl-mapa') || document.querySelector('.atlas .atl-mapa');
    if (!m) { AMB.poner(null); return; }
    const at = m.closest('.atlas'), sel = at.dataset.sel, ruta = at.dataset.ruta;
    const reg = sel === 'mundo' ? 'mundo' : ((LS.ATLAS[ruta] || [])[+sel] || {}).id || 'mundo';
    if (io) io.disconnect();
    if (!('IntersectionObserver' in window)) { AMB.poner(m.classList.contains('pg-cerrado') ? null : reg); return; }
    io = new IntersectionObserver(es => { const v = es.some(e => e.isIntersecting); AMB.poner(v && !m.classList.contains('pg-cerrado') ? reg : null); }, { threshold: .25 });
    io.observe(m);
  }
  LS.sonido = Object.assign({ activo: sonidoOn, vol, ponerVolumen, ambiente: AMB }, SON);

  /* ---------------- inclinación: giroscopio en el móvil, ratón en el ordenador ---------------- */
  const raiz = document.documentElement;
  let base = null, gx = 0, gy = 0, giroPedido = false, rafPend = false;
  function ponerInclinacion(x, y) {
    gx = Math.max(-1, Math.min(1, x)); gy = Math.max(-1, Math.min(1, y));
    if (rafPend) return; rafPend = true;
    requestAnimationFrame(() => { rafPend = false; raiz.style.setProperty('--pgx', gx.toFixed(3)); raiz.style.setProperty('--pgy', gy.toFixed(3)); });
  }
  function alOrientar(e) {
    if (e.beta == null || quieto()) return;
    if (base == null) base = e.beta;
    base += (e.beta - base) * .01; // la postura de referencia se adapta despacio a cómo sujetas el móvil
    ponerInclinacion((e.gamma || 0) / 22, (e.beta - base) / 22);
  }
  function pedirGiroscopio() {
    if (giroPedido || quieto() || !window.DeviceOrientationEvent) return; giroPedido = true;
    const DOE = window.DeviceOrientationEvent;
    if (typeof DOE.requestPermission === 'function') DOE.requestPermission().then(r => { if (r === 'granted') window.addEventListener('deviceorientation', alOrientar); }).catch(() => { });
    else window.addEventListener('deviceorientation', alOrientar);
  }
  if (window.DeviceOrientationEvent && typeof window.DeviceOrientationEvent.requestPermission !== 'function') pedirGiroscopio();
  document.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('.atl-mapa')) pedirGiroscopio(); }, true);
  // ratón y dedo sobre el mapa: inclinación (ratón) y posición de la vela (ambos)
  document.addEventListener('pointermove', e => {
    const m = e.target.closest && e.target.closest('.pg-hoja'); if (!m) return;
    const r = m.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    if (e.pointerType === 'mouse' && !quieto()) ponerInclinacion((x - .5) * 2, (y - .5) * 2);
    m.style.setProperty('--vx', (x * 100).toFixed(1) + '%'); m.style.setProperty('--vy', (y * 100).toFixed(1) + '%');
  }, { passive: true });
  document.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') ponerInclinacion(0, 0); }, true);

  /* ---------------- el ritual de cada día y el pergamino ---------------- */
  const abiertoHoy = {}; // ruta|perfil → ya abierto en esta sesión hoy
  let ultimaVista = '';
  const claveRitual = (ruta, perfil) => 'la-senda-ritual-' + ruta + '-' + perfil;
  const claveRegion = (ruta, perfil) => 'la-senda-pg-region-' + ruta + '-' + perfil;
  function pendiente(at) {
    const ruta = at.dataset.ruta, perfil = at.dataset.perfil, actual = +at.dataset.actual;
    const k = ruta + '|' + perfil; if (abiertoHoy[k]) return null;
    const reg = Number(ls.get(claveRegion(ruta, perfil)));
    const nueva = ls.get(claveRegion(ruta, perfil)) != null && actual > reg;
    if (ls.get(claveRegion(ruta, perfil)) == null) ls.set(claveRegion(ruta, perfil), String(actual));
    if (!nueva && ls.get(claveRitual(ruta, perfil)) === hoyStr()) { abiertoHoy[k] = 1; return null; }
    return { nueva, ruta, perfil, actual, nombre: at.dataset.regn, regid: at.dataset.regid };
  }
  const LACRE = `<svg viewBox="0 0 120 120" class="pg-lacre-svg" aria-hidden="true"><defs><radialGradient id="pgl" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#c8463a"/><stop offset=".6" stop-color="#9c2a20"/><stop offset="1" stop-color="#6e1810"/></radialGradient></defs>
    <path class="pg-mitad a" d="M60 6c14 2 20-3 30 6s6 16 14 24 4 18 8 26-6 16-4 26-12 14-20 18-16 8-28 8V6z" fill="url(#pgl)" stroke="#5a1208" stroke-width="1"/>
    <path class="pg-mitad b" d="M60 6c-14 2-20-3-30 6s-6 16-14 24-4 18-8 26 6 16 4 26 12 14 20 18 16 8 28 8V6z" fill="url(#pgl)" stroke="#5a1208" stroke-width="1"/>
    <g class="pg-mitad a" fill="none" stroke="#5a1208" stroke-width="2" opacity=".75"><circle cx="60" cy="62" r="30"/><path d="M60 40c10 8 12 20 0 44"/><path d="M60 52l9-6M60 62l11-5M60 72l8-6"/></g>
    <g class="pg-mitad b" fill="none" stroke="#5a1208" stroke-width="2" opacity=".75"><path d="M60 40c-10 8-12 20 0 44"/><path d="M60 52l-9-6M60 62l-11-5M60 72l-8-6"/></g>
    <path d="M60 10v100" stroke="#3a0a04" stroke-width="1.4" class="pg-grieta"/></svg>`;
  function ritualHTML(p) {
    const hp = p.ruta === 'cursos';
    if (hp) return `<div class="pg-ritual pg-hp" data-pg="abrir"><div class="pg-ritual-txt"><span class="pg-tit">${p.nueva ? 'Un rincón nuevo del mapa' : 'El pergamino duerme'}</span><span>${p.nueva ? 'Aurelia ha guardado aquí tinta de ' + p.nombre + '.' : 'Aurelia dejó la tinta dormida.'}</span><b>Toca el papel para despertarla</b>${LS.runasHTML ? LS.runasHTML('Aurelia', 'futhark', 'pg-runas') : ''}</div></div>`;
    return `<div class="pg-ritual pg-tm" data-pg="abrir"><div class="pg-ritual-txt"><span class="pg-tit">${p.nueva ? 'Región nueva: ' + p.nombre : 'El mapa de Tobías'}</span>${LACRE}<b>Rompe el lacre</b>${LS.runasHTML ? LS.runasHTML('Tobías Hojarrasca', 'futhorc', 'pg-runas') : ''}</div></div>`;
  }
  const icoVol = () => { const v = Math.max(vol('fx'), vol('amb')); return v === 0 ? '🔇' : v < 40 ? '🔉' : '🔊'; };
  const refrescarIco = () => document.querySelectorAll('[data-pg="sonido"]').forEach(b => { b.textContent = icoVol(); });
  const panelVol = () => `<div class="pg-vol" role="group" aria-label="Volumen del mapa"><label><span>🖋️ Efectos</span><input type="range" min="0" max="100" step="5" value="${vol('fx')}" data-pgvol="fx" aria-label="Volumen de los efectos"><b>${vol('fx')}</b></label><label><span>🌿 Ambiente</span><input type="range" min="0" max="100" step="5" value="${vol('amb')}" data-pgvol="amb" aria-label="Volumen del ambiente"><b>${vol('amb')}</b></label><button class="linkbtn" data-pg="silencio">${vol('fx') + vol('amb') > 0 ? 'Silenciar todo' : 'Volver a activar el sonido'}</button></div>`;
  document.addEventListener('input', e => {
    const r = e.target.closest && e.target.closest('[data-pgvol]'); if (!r) return;
    const k = r.dataset.pgvol, v = +r.value; ponerVolumen(k, v);
    const lb = r.parentNode.querySelector('b'); if (lb) lb.textContent = v; refrescarIco();
    const sb = r.closest('.pg-vol').querySelector('[data-pg="silencio"]'); if (sb) sb.textContent = vol('fx') + vol('amb') > 0 ? 'Silenciar todo' : 'Volver a activar el sonido';
  });
  document.addEventListener('change', e => { const r = e.target.closest && e.target.closest('[data-pgvol="fx"]'); if (r && +r.value > 0) SON.papel(4); });
  // decora todos los mapas de la pantalla tras cada render
  function decorar() {
    document.querySelectorAll('.atl-mapa').forEach(m => {
      if (m.querySelector('.pg-hoja')) return;
      const at = m.closest('.atlas'); if (!at) return;
      const solo = at.classList.contains('atl-solo');
      const svg = m.querySelector('svg'); if (!svg) return;
      const hoja = document.createElement('div'); hoja.className = 'pg-hoja'; m.classList.add('pg');
      m.insertBefore(hoja, svg); hoja.appendChild(svg);
      hoja.insertAdjacentHTML('beforeend', '<i class="pg-pliegues"></i><i class="pg-brillo"></i>' + (esNoche() && ls.get('la-senda-vela') !== 'no' ? '<i class="pg-vela"></i><i class="pg-llama"></i>' : ''));
      // la vela empieza donde estás tú
      const mk = svg.querySelector('.atl-marca');
      if (mk) { requestAnimationFrame(() => { const a = mk.getBoundingClientRect(), b = hoja.getBoundingClientRect(); if (b.width) { hoja.style.setProperty('--vx', ((a.left + a.width / 2 - b.left) / b.width * 100).toFixed(1) + '%'); hoja.style.setProperty('--vy', ((a.top + a.height / 2 - b.top) / b.height * 100).toFixed(1) + '%'); } }); }
      if (solo || !at.dataset.ruta) return;
      // botones de sonido y vela en el pie
      const pie = at.querySelector('.atl-pie');
      if (pie && !pie.querySelector('.pg-ctl')) pie.insertAdjacentHTML('beforeend', `<span class="pg-ctl"><button class="pg-boton" data-pg="sonido" title="Volumen" aria-label="Volumen" aria-expanded="false">${icoVol()}</button>${esNoche() ? `<button class="pg-boton" data-pg="vela" title="Vela" aria-label="Vela">${ls.get('la-senda-vela') !== 'no' ? '🕯️' : '💡'}</button>` : ''}</span>`);
      const p = pendiente(at);
      const vista = at.dataset.ruta + '|' + at.dataset.sel;
      if (p) { m.classList.add('pg-cerrado'); m.insertAdjacentHTML('beforeend', ritualHTML(p)); m._pg = p; }
      else if (vista !== ultimaVista && ultimaVista && !quieto()) { m.classList.add('pg-pasar'); SON.papel(5); setTimeout(() => m.classList.remove('pg-pasar'), 700); }
      ultimaVista = vista;
    });
    vigilarAmbiente();
  }
  function abrir(m, e) {
    const p = m._pg; if (!p || m.classList.contains('pg-abriendo')) return;
    pedirGiroscopio();
    const k = p.ruta + '|' + p.perfil; abiertoHoy[k] = 1;
    ls.set(claveRitual(p.ruta, p.perfil), hoyStr()); ls.set(claveRegion(p.ruta, p.perfil), String(p.actual));
    const r = m.getBoundingClientRect();
    m.style.setProperty('--tx', e ? ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%' : '50%');
    m.style.setProperty('--ty', e ? ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%' : '50%');
    const fin = () => { m.classList.remove('pg-cerrado', 'pg-abriendo', 'pg-desplegar', 'pg-despertar'); const rt = m.querySelector('.pg-ritual'); if (rt) rt.remove(); vigilarAmbiente(); };
    if (quieto()) { fin(); if (animarOrig) animarOrig(); return; }
    m.classList.add('pg-abriendo');
    if (p.ruta === 'cursos') {
      SON.tinta(); if (esNoche()) setTimeout(SON.lechuza, 900);
      m.classList.add('pg-despertar');
      setTimeout(() => { trazo(); }, 900); setTimeout(fin, 2300);
    } else {
      SON.lacre(); setTimeout(() => SON.papel(9), 380);
      if (['montanas', 'muil', 'mordor'].includes(p.regid)) setTimeout(() => SON.viento(5), 1100);
      setTimeout(() => m.classList.add('pg-desplegar'), 420);
      setTimeout(() => { trazo(); }, 1500); setTimeout(fin, 1900);
    }
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-pg]'); if (!b) return;
    const a = b.dataset.pg;
    if (a === 'abrir') { e.stopPropagation(); abrir(b.closest('.atl-mapa'), e); }
    else if (a === 'sonido') {
      e.stopPropagation(); const at = b.closest('.atlas'), ya = at.querySelector('.pg-vol');
      if (ya) { ya.remove(); b.setAttribute('aria-expanded', 'false'); return; }
      b.setAttribute('aria-expanded', 'true'); audio();
      at.querySelector('.atl-pie').insertAdjacentHTML('afterend', panelVol());
    }
    else if (a === 'silencio') { e.stopPropagation(); const at = b.closest('.atlas'), todo = vol('fx') + vol('amb') > 0; ['fx', 'amb'].forEach(k => ponerVolumen(k, todo ? 0 : VOLDEF[k])); const pv = at.querySelector('.pg-vol'); if (pv) pv.outerHTML = panelVol(); refrescarIco(); }
    else if (a === 'vela') {
      e.stopPropagation(); const on = ls.get('la-senda-vela') === 'no'; ls.set('la-senda-vela', on ? 'si' : 'no'); b.textContent = on ? '🕯️' : '💡';
      const hoja = b.closest('.atlas').querySelector('.pg-hoja'); hoja.querySelectorAll('.pg-vela, .pg-llama').forEach(x => x.remove());
      if (on) hoja.insertAdjacentHTML('beforeend', '<i class="pg-vela"></i><i class="pg-llama"></i>');
    }
  }, true);

  // el trazo del camino espera a que el mapa esté abierto, y suena la pluma mientras se dibuja
  let animarOrig = null;
  function trazo() {
    const hay = [...document.querySelectorAll('.atlas .atl-trazo')].some(el => !el.dataset.hecho && Math.abs(+el.dataset.a - +el.dataset.b) > 1e-4);
    if (hay && !quieto()) SON.pluma(2.6);
    if (animarOrig) animarOrig();
  }
  function enganchar() {
    if (!LS.atlasAnimar || LS.atlasAnimar._pg) return;
    animarOrig = LS.atlasAnimar;
    LS.atlasAnimar = function () {
      decorar();
      const cerrado = document.querySelector('.atl-mapa.pg-cerrado:not(.pg-abriendo)');
      if (cerrado) return;
      trazo();
    };
    LS.atlasAnimar._pg = 1;
  }
  enganchar();
  LS.pergamino = { decorar, abrir, enganchar };
})();
