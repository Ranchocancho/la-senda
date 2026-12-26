/* La Senda · El mundo vivo (v50)
   La viñeta del sitio donde estás sigue tu hora (amanecer, día, atardecer, noche) y, si lo activas,
   el tiempo que hace donde tú estás: si llueve en tu ciudad, llueve en la Comarca.
   El tiempo viene de Open-Meteo (gratis, sin clave; datos con licencia CC BY 4.0).
   La ubicación se guarda solo en este móvil, nunca en la nube. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;
  const K = 'la-senda-tiempo', KU = 'la-senda-ubicacion';
  const leer = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const fase = d => { const h = d.getHours() + d.getMinutes() / 60; return h < 6.5 ? 'noche' : h < 8.5 ? 'alba' : h < 18.5 ? 'dia' : h < 20.5 ? 'atardecer' : 'noche'; };
  const tipo = c => c == null ? null : c === 0 ? 'despejado' : c <= 3 ? 'nubes' : c <= 48 ? 'niebla' : c <= 67 || (c >= 80 && c <= 82) ? 'lluvia' : c <= 77 || c === 85 || c === 86 ? 'nieve' : c >= 95 ? 'tormenta' : 'nubes';
  const NOMBRE = { despejado: 'despejado', nubes: 'nublado', niebla: 'con niebla', lluvia: 'lluvioso', nieve: 'con nieve', tormenta: 'tormentoso' };
  const FASE = { alba: 'Amanece', dia: 'Día', atardecer: 'Atardece', noche: 'Noche' };
  let pidiendo = false;
  async function actualizar(forzar) {
    const u = leer(KU); if (!u || pidiendo) return;
    const t = leer(K); if (!forzar && t && Date.now() - t.ts < 45 * 60e3) return;
    pidiendo = true;
    try {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${u.lat.toFixed(2)}&longitude=${u.lon.toFixed(2)}&current=weather_code,temperature_2m,is_day&timezone=auto`);
      const j = await r.json();
      if (j && j.current) { guardar(K, { ts: Date.now(), code: j.current.weather_code, temp: Math.round(j.current.temperature_2m) }); if (LS.alCambiarMundo) LS.alCambiarMundo(); }
    } catch (e) { /* sin conexión: seguimos con la hora */ }
    pidiendo = false;
  }
  LS.mundo = {
    activo: () => !!leer(KU),
    activar(cb) {
      if (!navigator.geolocation) { cb && cb(false); return; }
      navigator.geolocation.getCurrentPosition(p => { guardar(KU, { lat: p.coords.latitude, lon: p.coords.longitude }); actualizar(true).then(() => cb && cb(true)); }, () => cb && cb(false), { timeout: 15000, maximumAge: 6 * 3600e3 });
    },
    desactivar() { try { localStorage.removeItem(KU); localStorage.removeItem(K); } catch (e) { } },
    estado() {
      const d = new Date(), t = leer(K), u = leer(KU);
      if (u) actualizar(false);
      const tp = u && t && Date.now() - t.ts < 6 * 3600e3 ? tipo(t.code) : null;
      return { fase: fase(d), tiempo: tp, temp: tp ? t.temp : null, hora: d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) };
    },
    // capa que se pone encima de la viñeta
    capa(e) {
      e = e || LS.mundo.estado();
      let s = `<div class="mv-capa mv-${e.fase}${e.tiempo ? ' mv-' + e.tiempo : ''}" aria-hidden="true">`;
      if (e.fase === 'noche') s += '<i class="mv-estrellas"></i>';
      const luna = e.fase === 'noche' && LS.lunaSVG && e.tiempo !== 'lluvia' && e.tiempo !== 'tormenta' && e.tiempo !== 'niebla' ? `<b class="mv-luna" aria-hidden="true">${LS.lunaSVG(LS.faseLunar().f, 11)}</b>` : '';
      if (e.tiempo === 'lluvia' || e.tiempo === 'tormenta') s += '<i class="mv-lluvia"></i>';
      if (e.tiempo === 'nieve') s += '<i class="mv-nieve"></i>';
      if (e.tiempo === 'niebla') s += '<i class="mv-niebla"></i>';
      return s + '</div>' + luna;
    },
    linea(lugar, e) {
      e = e || LS.mundo.estado();
      const lu = (e.fase === 'noche' || e.fase === 'atardecer') && LS.faseLunar ? ' · ' + LS.faseLunar().nombre : '';
      const t = e.tiempo ? `${FASE[e.fase]} ${NOMBRE[e.tiempo]} en ${lugar}, como donde estás tú${e.temp != null ? ` (${e.temp} °C)` : ''}` : `${FASE[e.fase]} en ${lugar}`;
      return `<div class="mv-linea"><span>${t}${lu} · ${e.hora}</span>${LS.mundo.activo() ? '' : '<button class="linkbtn" data-a="mundoActivar">Activar el tiempo real</button>'}</div>`;
    }
  };
})();
