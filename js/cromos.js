/* La Senda · Álbum de cromos y resumen de la noche (v50)
   Cada parada a la que llegas deja un cromo ilustrado en el álbum.
   Por la noche, el resumen del día: el trozo de mapa que has andado, la viñeta del sitio, una línea del cronista
   y una imagen para guardar o mandar a la familia. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const km = v => (Math.round(v * 10) / 10).toLocaleString('es-ES');
  // un cromo brilla si abre región en el atlas, o si es la primera o la última parada
  function brillante(r, i) {
    if (i === 0 || i === r.hitos.length - 1) return true;
    if (r.id === 'cursos') return [8, 15, 22, 28, 34, 40].includes(i); // el primer capítulo de cada curso
    if (!LS.regionActual || !LS.tieneAtlas || !LS.tieneAtlas(r)) return i % 7 === 0;
    const a = LS.regionActual(r, r.hitos[i - 1].km), b = LS.regionActual(r, r.hitos[i].km);
    return a !== b;
  }
  LS.cromoBrilla = brillante;
  LS.cromosHTML = function (r, prog, fechaDe) {
    const n = r.hitos.filter(h => h.km <= prog + 1e-9).length;
    const cel = r.hitos.map((h, i) => {
      const ok = h.km <= prog + 1e-9, br = brillante(r, i);
      if (!ok) return `<div class="cromo no"><div class="cromo-img"><span>${i + 1}</span></div><div class="cromo-pie"><b>?</b><small>km ${km(h.km)}</small></div></div>`;
      const f = fechaDe ? fechaDe(i) : '';
      return `<button class="cromo${br ? ' brilla' : ''}" data-a="verCromo" data-i="${i}"><div class="cromo-img">${LS.escenaSVG(r, i, { alto: 170 })}<span class="cromo-n">${i + 1}</span></div><div class="cromo-pie"><b>${esc(h.nombre)}</b><small>${f ? esc(f) : 'km ' + km(h.km)}</small></div></button>`;
    }).join('');
    return `<div class="card cromo-album"><h2>🃏 Álbum de cromos · ${esc(r.nombre)}</h2><p class="small muted" style="margin-top:-4px">Un cromo ilustrado por cada parada a la que llegas. ${r.id === 'cursos' ? 'Los dorados abren un curso nuevo.' : 'Los dorados abren una región nueva del mapa.'} Llevas ${n} de ${r.hitos.length}.</p><div class="cromos">${cel}</div></div>`;
  };
  LS.cromoModalHTML = function (r, i, fecha) {
    const h = r.hitos[i]; if (!h) return '';
    return `<div class="reveal stack cromo-grande${brillante(r, i) ? ' brilla' : ''}"><div class="escenawrap">${LS.escenaSVG(r, i, {})}</div><div class="muted small">Cromo ${i + 1} de ${r.hitos.length}${fecha ? ' · conseguido el ' + esc(fecha) : ''}</div><h2 style="justify-content:center">${esc(h.nombre)}</h2><p>${esc(h.texto || '')}</p><button class="btn block" data-a="cerrarModal">Guardar en el álbum</button></div>`;
  };

  /* ---------- resumen de la noche ---------- */
  LS.resumenNocheHTML = function (o) {
    // o: { r, prog, idx, kmHoy, pasos, forja, linea, cronista, nombre, perfil }
    const mapa = LS.tieneAtlas && LS.tieneAtlas(o.r) ? LS.atlasHTML(o.r, o.prog, { nombre: o.nombre, perfil: o.perfil + '-noche', kmHoy: o.kmHoy, paseo: o.kmHoy > 0 ? o.kmHoy : null, soloMapa: true }) : '';
    const capa = LS.mundo ? LS.mundo.capa(Object.assign(LS.mundo.estado(), { fase: 'noche' })) : '';
    const datos = [o.kmHoy > 0 ? `🥾 ${km(o.kmHoy)} km` : '', o.pasos ? `👣 ${o.pasos.toLocaleString('es-ES')} pasos` : '', o.forja ? `💪 ${o.forja}` : ''].filter(Boolean);
    return `<div class="noche stack"><div class="noche-cab"><span class="muted small">🌙 Resumen de la noche</span><h2>${o.kmHoy > 0 ? 'Hoy has llegado más lejos' : 'Hoy el camino ha descansado'}</h2></div>
      <div class="escenawrap">${LS.escenaSVG(o.r, o.idx, {})}${capa}<div class="escenacap"><span class="ebioma">Esta noche duermes en</span><b>${esc(o.r.hitos[o.idx].nombre)}</b></div></div>
      ${datos.length ? `<div class="chips" style="justify-content:center">${datos.map(d => `<span class="chip">${d}</span>`).join('')}</div>` : ''}
      ${mapa}
      <p class="noche-linea">✒️ ${esc(o.linea)}</p><p class="${o.perfil === 'tania' ? 'firma-aurelia' : 'firma-tobias'}">${o.perfil === 'tania' ? esc(o.cronista) : '— ' + esc(o.cronista)}</p>
      <div class="row" style="gap:8px"><button class="btn ghost grow" data-a="cerrarModal">Buenas noches</button><button class="btn grow" data-a="nocheImagen">🖼️ Guardar imagen</button></div></div>`;
  };

  // la imagen: viñeta + texto en un lienzo de 1080×1350, lista para guardar o compartir
  function svgAImagen(svg) {
    return new Promise((ok, mal) => {
      let s = svg.replace(/<image [^>]*>/g, '');
      if (!/xmlns=/.test(s)) s = s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
      s = s.replace(/preserveAspectRatio="[^"]*"/, '').replace('<svg ', '<svg width="1080" height="510" ');
      const im = new Image(); im.onload = () => ok(im); im.onerror = mal;
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
    });
  }
  function envolver(ctx, texto, x, y, ancho, alto) {
    const pal = String(texto).split(/\s+/); let lin = '', yy = y;
    for (const p of pal) { const t = lin ? lin + ' ' + p : p; if (ctx.measureText(t).width > ancho && lin) { ctx.fillText(lin, x, yy); lin = p; yy += alto; } else lin = t; }
    if (lin) ctx.fillText(lin, x, yy); return yy + alto;
  }
  LS.imagenNoche = async function (o) {
    const hp = o.perfil === 'tania', cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350;
    const c = cv.getContext('2d');
    c.fillStyle = hp ? '#f3ead6' : '#f4e9cf'; c.fillRect(0, 0, 1080, 1350);
    c.strokeStyle = hp ? '#6e1a26' : '#5a3e22'; c.lineWidth = 6; c.strokeRect(30, 30, 1020, 1290); c.lineWidth = 2; c.strokeRect(44, 44, 992, 1262);
    const tit = hp ? '"Cinzel", Georgia, serif' : '"Almendra SC", "Almendra", Georgia, serif', cuerpo = hp ? '"EB Garamond", Georgia, serif' : '"Almendra", Georgia, serif';
    try { await document.fonts.ready; } catch (e) { }
    c.fillStyle = hp ? '#6e1a26' : '#3a2816'; c.textAlign = 'center';
    c.font = `34px ${cuerpo}`; c.fillText(new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }), 540, 120);
    c.font = `64px ${tit}`; envolver(c, o.r.hitos[o.idx].nombre, 540, 200, 940, 70);
    try {
      const sv = LS.escenaSVG(o.r, o.idx, {}), pin = /class="escena tinta pintada"[\s\S]*?href="([^"]+)"/.exec(sv);
      if (pin) { const im = await new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = pin[1]; }); const r = 960 / 453, ri = im.width / im.height; let sw = im.width, sh = im.height, sx = 0, sy = 0; if (ri > r) { sw = im.height * r; sx = (im.width - sw) / 2; } else { sh = im.width / r; sy = (im.height - sh) / 2; } c.drawImage(im, sx, sy, sw, sh, 60, 290, 960, 453); }
      else { const im = await svgAImagen(sv); c.drawImage(im, 0, 0, im.width, im.height, 60, 290, 960, 453); }
    } catch (e) { }
    c.strokeStyle = '#3a2816'; c.lineWidth = 3; c.strokeRect(60, 290, 960, 453);
    c.fillStyle = '#3a2816'; c.font = `44px ${cuerpo}`;
    const d = [o.kmHoy > 0 ? km(o.kmHoy) + ' km' : '', o.pasos ? o.pasos.toLocaleString('es-ES') + ' pasos' : '', o.forja || ''].filter(Boolean).join('  ·  ');
    if (d) c.fillText(d, 540, 820);
    c.font = `italic 40px ${cuerpo}`; const y2 = envolver(c, '«' + o.linea + '»', 540, 910, 900, 54);
    c.font = `${hp ? 52 : 40}px ${hp ? '"Pinyon Script", cursive' : cuerpo}`; c.fillStyle = hp ? '#6e1a26' : '#8c2a1a'; c.fillText((hp ? '' : '— ') + o.cronista, 540, Math.min(1180, y2 + 50));
    c.font = `30px ${tit}`; c.fillStyle = '#7a6a54'; c.fillText(`La Senda · ${o.r.nombre} · km ${km(o.prog)}`, 540, 1270);
    const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
    const nombre = `la-senda-${new Date().toISOString().slice(0, 10)}.png`;
    try {
      const file = new File([blob], nombre, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'La Senda' }); return 'compartida'; }
    } catch (e) { if (e && e.name === 'AbortError') return 'cancelada'; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    return 'descargada';
  };
})();
