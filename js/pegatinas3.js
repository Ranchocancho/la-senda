/* La Senda · pegatinas v3 (v66)
   El dibujo es un icono de game-icons.net (CC BY 3.0) o un retrato de la Compañía.
   Formas con tema: troquelada, redonda, lacre, sello de correos, parche bordado, escudo y medallón con cinta.
   Las pegatinas v1 y v2 ya enviadas se siguen dibujando con taller.js. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS, TINTA = '#3a2816', PAPEL = '#fbf4e2';
  let uid = 0;
  const limpia = t => String(t || '').replace(/[<&>"]/g, '');

  LS.PEG3_CATS = { comarca: 'Comarca y camino', magia: 'Mundo mágico', bosque: 'Bestiario del bosque', corazon: 'Sentimientos', fuerza: 'Fuerza y despensa', compania: 'La Compañía' };
  LS.PEG3_CAT_ICONO = { comarca: 'oak-leaf', magia: 'fairy-wand', bosque: 'fox', corazon: 'hearts', fuerza: 'biceps', compania: 'campfire' };
  LS.PEG3_FORMAS = { troquel: 'Troquelada', redonda: 'Redonda', lacre: 'Lacre', sello: 'Sello de correos', parche: 'Parche bordado', escudo: 'Escudo', medallon: 'Medallón' };
  // color del dibujo (tintas del cuaderno) y color del fondo
  LS.PEG3_TINTAS = ['#3e6b3a', '#1f5a3a', '#9b3424', '#8b2e1f', '#c77a32', '#b07d1e', '#2f5577', '#5e4b7d', '#6b4a2b', '#3a2816'];
  LS.PEG3_FONDOS = ['#f3e3bf', '#ead2a8', '#dfe5c6', '#c9d8b4', '#bfd3d1', '#c9d3e3', '#ddd0e6', '#ecccc6', '#f0d28a', '#3e6b3a', '#2f5577', '#3a2c4f', '#6a2016', '#3a2816'];
  LS.PEG3_ACABADOS = { papel: 'Papel', oro: 'Oro', mithril: 'Mithril', tinta: 'Tinta de sello' };
  LS.PEG3_TINTA_CAT = { comarca: '#3e6b3a', magia: '#5e4b7d', bosque: '#c77a32', corazon: '#9b3424', fuerza: '#2f5577', compania: '#6b4a2b' };
  LS.PEG3_PALABRAS = {
    papa: ['¡Buen viaje!', 'Paso a paso', 'Que tu bota no se canse', 'Hasta la próxima posada', '¡Por la Comarca!', '¡Caminante!'],
    tania: ['¡Diez puntos para ti!', 'Hechizo conseguido', 'Correo de lechuza', '¡Magia pura!', '¡Sobresaliente!', 'De tu sobrina'],
    todos: ['Te quiero', '¡Campeón!', '¡Tú puedes!', '¡Bravo!', '¡Fuerza!', '¡Misión cumplida!']
  };
  // iconos que se desbloquean (usan los bloqueos de siempre del taller)
  LS.PEG3_BLOQUEO = { 'dragon-head': 'dragon', 'elven-castle': 'castillo', castle: 'castillo', unicorn: 'cohete', ring: 'troll' };

  const esCompania = k => !LS.GI[k] && LS.PEG_DIBUJOS && LS.PEG_DIBUJOS[k];
  LS.peg3Cat = k => esCompania(k) ? 'compania' : (Object.keys(LS.PEG3_GRUPOS).find(c => LS.PEG3_GRUPOS[c].includes(k)) || 'comarca');

  // el dibujo, encajado en una caja (x, y, lado) del lienzo de 512
  let ACC = null; // accesorio de la Compañía (corona, gorro de mago…) de la pegatina que se está dibujando
  function dibujo(k, x, y, lado, fill) {
    if (LS.GI[k]) return `<g transform="translate(${x} ${y}) scale(${lado / 512})"><path d="${LS.GI[k].d}" fill="${fill}"/></g>`;
    if (esCompania(k)) {
      const Dib = LS.PEG_DIBUJOS[k], A = ACC && LS.PEG_ACCES[ACC] && LS.PEG_ACCES[ACC].draw ? LS.PEG_ACCES[ACC] : null;
      const acc = A ? `<g stroke="${TINTA}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${LS.tonoCuaderno(A.draw(Dib))}</g>` : '';
      return `<g transform="translate(${x} ${y}) scale(${lado / 120})">${A && A.detras ? acc : ''}${LS.piezaInner(k)}${A && !A.detras ? acc : ''}</g>`;
    }
    return '';
  }
  function cinta(txt, y) {
    txt = limpia(txt); if (!txt) return '';
    const fs = txt.length > 18 ? 34 : 42, w = Math.min(440, 90 + txt.length * fs * .5);
    return `<g filter="url(#SOM)"><path d="M${256 - w / 2 - 40} ${y - 28}l34 30-34 30h${w + 80}l-34-30 34-30z" fill="#6a2016"/><rect x="${256 - w / 2}" y="${y - 44}" width="${w}" height="88" rx="6" fill="#8b2e1f"/></g>` +
      `<path d="M${256 - w / 2 + 12} ${y - 31}h${w - 24}M${256 - w / 2 + 12} ${y + 31}h${w - 24}" stroke="#f3dcb4" stroke-width="3" stroke-dasharray="8 7" opacity=".7"/>` +
      `<text x="256" y="${y + fs * .36}" text-anchor="middle" font-family="Cardo, Georgia, serif" font-style="italic" font-weight="700" font-size="${fs}" fill="${PAPEL}">${txt}</text>`;
  }

  LS.pegatinaSVG3 = function (p) {
    const id = 'p3' + (uid++), forma = LS.PEG3_FORMAS[p.forma] ? p.forma : 'troquel', cat = LS.peg3Cat(p.dibujo);
    const col = p.color || LS.PEG3_TINTA_CAT[cat] || '#3e6b3a', fondo = p.fondo || '#f3e3bf', ac = p.acabado || 'papel';
    const metal = ac === 'oro' ? `url(#${id}o)` : ac === 'mithril' ? `url(#${id}m)` : null;
    const ink = ac === 'tinta' ? TINTA : (metal || col);
    const pal = limpia(p.palabra);
    ACC = p.acces && p.acces !== 'nada' ? p.acces : null;
    let defs = `<defs><linearGradient id="${id}o" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7e08a"/><stop offset=".45" stop-color="#c8962e"/><stop offset=".6" stop-color="#f3d777"/><stop offset="1" stop-color="#9a6a18"/></linearGradient>` +
      `<linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef3f7"/><stop offset=".3" stop-color="#a9bccc"/><stop offset=".5" stop-color="#f4f0ff"/><stop offset=".7" stop-color="#9fb2c4"/><stop offset="1" stop-color="#dfe8ef"/></linearGradient>` +
      `<radialGradient id="${id}c" cx=".38" cy=".33" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>` +
      `<filter id="SOM" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="7" stdDeviation="7" flood-color="${TINTA}" flood-opacity=".33"/></filter>` +
      `<filter id="${id}r"><feOffset dx="0" dy="-5" in="SourceAlpha" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="b"/><feFlood flood-color="#fff" flood-opacity=".35"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode/></feMerge></filter></defs>`;
    let s = '';
    const conCinta = pal && forma !== 'parche' && forma !== 'sello';
    const dy = conCinta ? -26 : 0;
    if (forma === 'troquel') {
      const d = LS.GI[p.dibujo];
      if (d) s += `<g filter="url(#SOM)"><g transform="translate(66 ${66 + dy}) scale(${380 / 512})"><path d="${d.d}" fill="${PAPEL}" stroke="${PAPEL}" stroke-width="78" stroke-linejoin="round"/></g></g>` + dibujo(p.dibujo, 66, 66 + dy, 380, ink);
      else s += `<g filter="url(#SOM)"><circle cx="256" cy="${246 + dy}" r="220" fill="${PAPEL}"/></g><circle cx="256" cy="${246 + dy}" r="196" fill="${fondo}"/>` + dibujo(p.dibujo, 66, 56 + dy, 380, ink);
    } else if (forma === 'redonda' || forma === 'medallon') {
      const r = forma === 'medallon' ? 206 : 222;
      s += `<g filter="url(#SOM)"><circle cx="256" cy="${250 + dy * .4}" r="${r}" fill="${PAPEL}"/></g><circle cx="256" cy="${250 + dy * .4}" r="${r - 22}" fill="${fondo}"/><circle cx="256" cy="${250 + dy * .4}" r="${r - 22}" fill="url(#${id}c)"/>`;
      if (forma === 'medallon') s += `<circle cx="256" cy="${250 + dy * .4}" r="${r - 34}" fill="none" stroke="${ink}" stroke-width="4" stroke-dasharray="3 9" opacity=".6"/>`;
      s += esCompania(p.dibujo) ? dibujo(p.dibujo, 86, 76 + dy * .7, 340, ink) : dibujo(p.dibujo, 128, 118 + dy * .7, 256, ink);
    } else if (forma === 'lacre') {
      const wax = { '#3e6b3a': '#2f5a2c', '#1f5a3a': '#1f4a30', '#2f5577': '#24425e', '#5e4b7d': '#4a3a66', '#b07d1e': '#a0701a', '#c77a32': '#a65f22', '#3a2816': '#2a1c10' }[p.color] || '#8b2e1f';
      s += `<g filter="url(#SOM)"><path d="M256 24c40 0 52 26 86 34s66-4 86 28 0 58 14 88 44 46 38 86-38 46-52 78-6 66-40 84-56-6-88 4-48 40-90 34-48-38-80-50-64 6-82-30 8-58 2-92-38-52-30-90 44-42 58-72-4-66 28-86 58-2 88-14 32-34 66-34z" transform="translate(0 ${dy * .5})" fill="${wax}"/></g>` +
        `<path d="M256 24c40 0 52 26 86 34s66-4 86 28 0 58 14 88 44 46 38 86-38 46-52 78-6 66-40 84-56-6-88 4-48 40-90 34-48-38-80-50-64 6-82-30 8-58 2-92-38-52-30-90 44-42 58-72-4-66 28-86 58-2 88-14 32-34 66-34z" transform="translate(0 ${dy * .5})" fill="url(#${id}c)"/>` +
        `<circle cx="256" cy="${264 + dy * .5}" r="150" fill="none" stroke="#000" stroke-width="10" opacity=".22"/><circle cx="256" cy="${264 + dy * .5}" r="164" fill="none" stroke="#fff" stroke-width="3" opacity=".2"/>` +
        (metal ? '' : dibujo(p.dibujo, 152, 164 + dy * .5, 208, 'rgba(255,235,220,.28)')) + dibujo(p.dibujo, 152, 160 + dy * .5, 208, metal || 'rgba(20,0,0,.55)');
    } else if (forma === 'sello') {
      let dents = '';
      for (let x = 36; x < 500; x += 40) dents += `<circle cx="${x}" cy="16" r="15" fill="#000"/><circle cx="${x}" cy="496" r="15" fill="#000"/>`;
      for (let y = 56; y < 480; y += 40) dents += `<circle cx="16" cy="${y}" r="15" fill="#000"/><circle cx="496" cy="${y}" r="15" fill="#000"/>`;
      defs = defs.replace('</defs>', `<mask id="${id}k"><rect width="512" height="512" fill="#fff"/>${dents}</mask></defs>`);
      s += `<g filter="url(#SOM)"><rect x="16" y="16" width="480" height="480" fill="${p.fondo ? fondo : '#fbf3df'}" mask="url(#${id}k)"/></g>` +
        `<rect x="62" y="62" width="388" height="388" fill="none" stroke="${ink}" stroke-width="7"/>` + dibujo(p.dibujo, pal ? 136 : 116, pal ? 92 : 96, pal ? 240 : 280, ink) +
        (pal ? `<text x="256" y="414" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-size="${pal.length > 14 ? 30 : 38}" fill="${ink}">${pal}</text>` : '');
    } else if (forma === 'parche') {
      const bg = p.fondo || '#3e6b3a', fg = p.color || '#f3e3bf', fgi = ac === 'tinta' ? PAPEL : (metal || fg);
      s += `<g filter="url(#SOM)"><circle cx="256" cy="256" r="236" fill="${bg}"/></g><circle cx="256" cy="256" r="236" fill="none" stroke="${TINTA}" stroke-width="14"/>` +
        `<circle cx="256" cy="256" r="212" fill="none" stroke="${fgi}" stroke-width="5" stroke-dasharray="14 10"/>` + dibujo(p.dibujo, pal ? 140 : 126, pal ? 92 : 126, pal ? 232 : 260, fgi);
      if (pal) s += `<path id="${id}a" d="M100 318 A170 170 0 0 0 412 318" fill="none"/><text font-family="Cinzel, Georgia, serif" font-weight="700" font-size="${pal.length > 16 ? 30 : 38}" fill="${fgi}" letter-spacing="2"><textPath href="#${id}a" startOffset="50%" text-anchor="middle">${pal.toUpperCase()}</textPath></text>`;
    } else if (forma === 'escudo') {
      const m = metal || `url(#${id}o)`;
      s += `<g filter="url(#SOM)"><path d="M256 20 L460 70 C460 260 400 400 256 492 C112 400 52 260 52 70 Z" transform="translate(0 ${dy * .3})" fill="${m}" stroke="${TINTA}" stroke-width="10"/></g>` +
        `<path d="M256 58 L424 98 C424 258 374 372 256 450 C138 372 88 258 88 98 Z" transform="translate(0 ${dy * .3})" fill="${p.fondo ? fondo : col}"/>` + dibujo(p.dibujo, 146, 112 + dy * .3, 220, p.fondo ? ink : m);
    }
    if (conCinta) s += cinta(pal, forma === 'medallon' ? 440 : 452);
    if (ac === 'tinta' && forma !== 'lacre') s = `<g opacity=".93">${s}</g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-24 -24 560 560">${defs}${s}</svg>`;
  };
  const memo = (fn, max = 300) => { const m = new Map(); return o => { const k = JSON.stringify(o); let v = m.get(k); if (v) return v; if (m.size > max) m.clear(); v = fn(o); m.set(k, v); return v; }; };
  LS.pegatinaURL3 = memo(p => 'data:image/svg+xml;utf8,' + encodeURIComponent(LS.pegatinaSVG3(p)));
  const nombreV2 = LS.nombrePegatina;
  LS.nombrePegatina = p => p && p.v === 3 ? (p.palabra || (LS.GI[p.dibujo] ? LS.GI[p.dibujo].n : (LS.PEG_DIBUJOS[p.dibujo] || {}).n) || 'Pegatina') : nombreV2(p);
})();
