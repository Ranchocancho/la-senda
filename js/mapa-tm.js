/* La Senda · El camino a plumilla
   Escenas de parada, mapa dibujado de Eriador, tira del tramo y sellos del pasaporte,
   todo en el estilo «cuaderno de aventuras» (tinta + acuarela). Dibujos propios:
   la geografía es la del libro (qué está al lado de qué), el dibujo es nuestro. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS, T = '#3a2816';
  const tono = s => LS.tonoCuaderno ? LS.tonoCuaderno(s) : s;
  const tinta = (s, w) => `<g stroke="${T}" stroke-width="${w || 1.3}" stroke-linejoin="round" stroke-linecap="round">${tono(s)}</g>`;
  let rs = 1; const rnd = () => { rs = (rs * 9301 + 49297) % 233280; return rs / 233280; };
  const semilla = n => { rs = n * 7919 % 233280 || 1; };

  /* ---------------- piezas de paisaje ---------------- */
  const P = {
    arbol: (x, y, s, c) => `<path d="M${x - 1.5 * s} ${y}h${3 * s}l${-.5 * s} ${-9 * s}h${-2 * s}z" fill="#8d6e63"/><circle cx="${x}" cy="${y - 13 * s}" r="${8 * s}" fill="${c || '#6aa86b'}"/><circle cx="${x - 5 * s}" cy="${y - 9 * s}" r="${5 * s}" fill="${c || '#6aa86b'}"/><circle cx="${x + 5 * s}" cy="${y - 10 * s}" r="${5.5 * s}" fill="${c || '#6aa86b'}"/>`,
    pino: (x, y, s, c) => `<path d="M${x} ${y - 26 * s}l${7 * s} ${11 * s}h${-3 * s}l${6 * s} ${9 * s}h${-4 * s}l${6 * s} ${6 * s}H${x - 7 * s}l${6 * s} ${-6 * s}h${-4 * s}l${6 * s} ${-9 * s}h${-3 * s}z" fill="${c || '#3f7a4c'}"/><path d="M${x - 1.3 * s} ${y}h${2.6 * s}v${-4 * s}h${-2.6 * s}z" fill="#6d4c41"/>`,
    torcido: (x, y, s) => `<path d="M${x - 2 * s} ${y}c${-1 * s} ${-8 * s} ${4 * s} ${-12 * s} ${1 * s} ${-20 * s}l${3 * s} 0c${2 * s} ${8 * s} ${-3 * s} ${12 * s} ${2 * s} ${20 * s}z" fill="#5d4a3a"/><path d="M${x - 14 * s} ${y - 20 * s}c${2 * s} ${-12 * s} ${24 * s} ${-14 * s} ${28 * s} ${-2 * s}c${2 * s} ${6 * s} ${-6 * s} ${8 * s} ${-12 * s} ${6 * s}c${-6 * s} ${2 * s} ${-16 * s} ${2 * s} ${-16 * s} ${-4 * s}z" fill="#3d5a3f"/>`,
    sauce: (x, y, s) => `<path d="M${x - 4 * s} ${y}c0 ${-14 * s} ${-4 * s} ${-22 * s} ${2 * s} ${-30 * s}c${6 * s} ${8 * s} ${2 * s} ${16 * s} ${4 * s} ${30 * s}z" fill="#6d5a4a"/><path d="M${x - 22 * s} ${y - 6 * s}c${-2 * s} ${-22 * s} ${10 * s} ${-36 * s} ${24 * s} ${-36 * s}s${26 * s} ${14 * s} ${24 * s} ${36 * s}c${-6 * s} ${-10 * s} ${-12 * s} ${-14 * s} ${-14 * s} ${-14 * s}c${-2 * s} ${6 * s} ${-6 * s} ${10 * s} ${-10 * s} ${12 * s}c${-4 * s} ${-2 * s} ${-8 * s} ${-6 * s} ${-10 * s} ${-12 * s}c${-6 * s} ${2 * s} ${-10 * s} ${6 * s} ${-14 * s} ${14 * s}z" fill="#7d9a5c"/><circle cx="${x - 6 * s}" cy="${y - 18 * s}" r="${1.6 * s}" fill="#2b2233"/><circle cx="${x + 4 * s}" cy="${y - 18 * s}" r="${1.6 * s}" fill="#2b2233"/>`,
    roca: (x, y, s, c) => `<path d="M${x - 8 * s} ${y}l${2 * s} ${-7 * s} ${6 * s} ${-3 * s} ${7 * s} ${3 * s} ${3 * s} ${7 * s}z" fill="${c || '#a39b8b'}"/>`,
    colina: (x, y, w, h, c) => `<path d="M${x - w / 2} ${y}C${x - w / 4} ${y - h} ${x + w / 4} ${y - h} ${x + w / 2} ${y}z" fill="${c}"/>`,
    hierba: (x, y, s) => `<path d="M${x} ${y}l${-2 * s} ${-6 * s}M${x} ${y}l0 ${-7 * s}M${x} ${y}l${2 * s} ${-6 * s}" fill="none" stroke-width=".9"/>`,
    casaHobbit: (x, y, s, puerta) => `<path d="M${x - 34 * s} ${y}c${4 * s} ${-26 * s} ${60 * s} ${-26 * s} ${68 * s} 0z" fill="#8bc068"/><path d="M${x - 10 * s} ${y}v${-8 * s}a${10 * s} ${10 * s} 0 0 1 ${20 * s} 0v${8 * s}z" fill="#efe2c4"/><path d="M${x - 7.5 * s} ${y}v${-7 * s}a${7.5 * s} ${7.5 * s} 0 0 1 ${15 * s} 0v${7 * s}z" fill="${puerta || '#3e7a3a'}"/><circle cx="${x}" cy="${y - 7 * s}" r="${1.2 * s}" fill="#e3b23c"/><circle cx="${x + 20 * s}" cy="${y - 8 * s}" r="${4 * s}" fill="#f3e3bf"/><path d="M${x + 16 * s} ${y - 8 * s}h${8 * s}M${x + 20 * s} ${y - 12 * s}v${8 * s}" stroke-width=".8"/><rect x="${x - 22 * s}" y="${y - 24 * s}" width="${4 * s}" height="${8 * s}" fill="#a1887f"/>`,
    molino: (x, y, s) => `<rect x="${x - 12 * s}" y="${y - 22 * s}" width="${24 * s}" height="${22 * s}" fill="#c9a98a"/><path d="M${x - 15 * s} ${y - 22 * s}l${15 * s} ${-10 * s} ${15 * s} ${10 * s}z" fill="#9a6a4a"/><rect x="${x + 4 * s}" y="${y - 40 * s}" width="${6 * s}" height="${12 * s}" fill="#c9a98a"/><path d="M${x + 3 * s} ${y - 40 * s}l${4 * s} ${-5 * s} ${4 * s} ${5 * s}z" fill="#9a6a4a"/><circle cx="${x - 16 * s}" cy="${y - 8 * s}" r="${9 * s}" fill="#8d6e63"/><path d="M${x - 25 * s} ${y - 8 * s}h${18 * s}M${x - 16 * s} ${y - 17 * s}v${18 * s}M${x - 22 * s} ${y - 14 * s}l${12 * s} ${12 * s}M${x - 22 * s} ${y - 2 * s}l${12 * s} ${-12 * s}" stroke-width=".8"/><rect x="${x - 3 * s}" y="${y - 9 * s}" width="${6 * s}" height="${9 * s}" fill="#6d4c41"/>`,
    casa: (x, y, s, c, techo) => `<rect x="${x - 14 * s}" y="${y - 16 * s}" width="${28 * s}" height="${16 * s}" fill="${c || '#e9d6b8'}"/><path d="M${x - 17 * s} ${y - 16 * s}l${17 * s} ${-12 * s} ${17 * s} ${12 * s}z" fill="${techo || '#a1765a'}"/><rect x="${x - 3 * s}" y="${y - 9 * s}" width="${6 * s}" height="${9 * s}" fill="#6d4c41"/><rect x="${x - 11 * s}" y="${y - 12 * s}" width="${5 * s}" height="${4 * s}" fill="#f3d36b"/><rect x="${x + 6 * s}" y="${y - 12 * s}" width="${5 * s}" height="${4 * s}" fill="#f3d36b"/>`,
    posada: (x, y, s) => `<rect x="${x - 22 * s}" y="${y - 30 * s}" width="${44 * s}" height="${30 * s}" fill="#e9d6b8"/><path d="M${x - 22 * s} ${y - 15 * s}h${44 * s}" stroke-width=".8"/><path d="M${x - 26 * s} ${y - 30 * s}l${26 * s} ${-14 * s} ${26 * s} ${14 * s}z" fill="#8b4a3a"/>${[-14, -2, 10].map(k => `<rect x="${x + k * s}" y="${y - 26 * s}" width="${5 * s}" height="${6 * s}" fill="#f3d36b"/>`).join('')}<rect x="${x - 4 * s}" y="${y - 11 * s}" width="${8 * s}" height="${11 * s}" fill="#6d4c41"/><path d="M${x + 22 * s} ${y - 20 * s}h${8 * s}" stroke-width="1"/><rect x="${x + 24 * s}" y="${y - 20 * s}" width="${10 * s}" height="${8 * s}" fill="#f3e3bf"/><path d="M${x + 26 * s} ${y - 14 * s}l${2 * s} ${-3 * s} ${3 * s} 0 ${1 * s} ${3 * s}" fill="none" stroke-width=".7"/>`,
    tumulo: (x, y, s) => `<path d="M${x - 18 * s} ${y}c${4 * s} ${-12 * s} ${32 * s} ${-12 * s} ${36 * s} 0z" fill="#9fae86"/><path d="M${x - 3 * s} ${y - 8 * s}l${1 * s} ${-12 * s} ${4 * s} ${-1 * s} ${1 * s} ${13 * s}z" fill="#b8b0a0"/>`,
    torre: (x, y, s) => `<path d="M${x - 10 * s} ${y}l${2 * s} ${-26 * s} ${3 * s} ${3 * s} ${2 * s} ${-5 * s} ${3 * s} ${4 * s} ${3 * s} ${-6 * s} ${3 * s} ${30 * s}z" fill="#b8b0a0"/><path d="M${x - 2 * s} ${y}v${-6 * s}a${2 * s} ${2 * s} 0 0 1 ${4 * s} 0v${6 * s}z" fill="#5d4a3a"/>`,
    puente: (x, y, w, h) => `<path d="M${x - w / 2} ${y - h}h${w}v${h}h${-w * .12}a${w * .38} ${h * .8} 0 0 0 ${-w * .76} 0h${-w * .12}z" fill="#b8b0a0"/><path d="M${x - w / 2} ${y - h}h${w}" stroke-width="1.6"/>`,
    juncos: (x, y, s) => `<path d="M${x} ${y}q${-2 * s} ${-8 * s} ${-1 * s} ${-14 * s}M${x + 2 * s} ${y}q${1 * s} ${-9 * s} ${3 * s} ${-12 * s}M${x + 4 * s} ${y}q${2 * s} ${-5 * s} ${5 * s} ${-7 * s}" fill="none" stroke="#6d7a4a" stroke-width="1.3"/><ellipse cx="${x - 1 * s}" cy="${y - 14 * s}" rx="${1 * s}" ry="${3 * s}" fill="#8d6e4a"/>`,
    seta: (x, y, s) => `<path d="M${x - 2 * s} ${y}h${4 * s}l${-.5 * s} ${-6 * s}h${-3 * s}z" fill="#f1e3c8"/><path d="M${x - 7 * s} ${y - 6 * s}c0 ${-6 * s} ${14 * s} ${-6 * s} ${14 * s} 0z" fill="#c8453a"/><circle cx="${x - 2 * s}" cy="${y - 9 * s}" r="${1 * s}" fill="#fff"/><circle cx="${x + 3 * s}" cy="${y - 8 * s}" r="${.8 * s}" fill="#fff"/>`,
    jinete: (x, y, s) => `<path d="M${x - 12 * s} ${y}l${2 * s} ${-10 * s}c${-4 * s} ${-2 * s} ${-4 * s} ${-8 * s} 0 ${-10 * s}h${14 * s}l${6 * s} ${-6 * s} ${2 * s} ${6 * s}c${2 * s} ${4 * s} 0 ${8 * s} ${-3 * s} ${8 * s}l${1 * s} ${12 * s}h${-3 * s}l${-1 * s} ${-9 * s}h${-12 * s}l${-1 * s} ${9 * s}z" fill="#2b2530"/><path d="M${x - 2 * s} ${y - 20 * s}l${2 * s} ${-14 * s} ${4 * s} ${-2 * s} ${4 * s} ${4 * s} ${-1 * s} ${12 * s}z" fill="#1f1b24"/>`,
    cascada: (x, y, w, h) => `<path d="M${x - w / 2} ${y - h}h${w}l${w * .1} ${h}h${-w * 1.2}z" fill="#bfe0ef"/><path d="M${x - w * .25} ${y - h}v${h}M${x} ${y - h}v${h}M${x + w * .25} ${y - h}v${h}" stroke="#fff" stroke-width="1.2"/><ellipse cx="${x}" cy="${y}" rx="${w * .9}" ry="${w * .2}" fill="#fff" opacity=".8"/>`,
    pabellon: (x, y, s) => `<path d="M${x - 20 * s} ${y}v${-16 * s}M${x - 8 * s} ${y}v${-16 * s}M${x + 8 * s} ${y}v${-16 * s}M${x + 20 * s} ${y}v${-16 * s}" stroke-width="2"/><path d="M${x - 24 * s} ${y - 16 * s}c${8 * s} ${-14 * s} ${40 * s} ${-14 * s} ${48 * s} 0z" fill="#d9c7a0"/><path d="M${x - 20 * s} ${y - 16 * s}a${6 * s} ${6 * s} 0 0 1 ${12 * s} 0M${x - 6 * s} ${y - 16 * s}a${6 * s} ${6 * s} 0 0 1 ${12 * s} 0M${x + 8 * s} ${y - 16 * s}a${6 * s} ${6 * s} 0 0 1 ${12 * s} 0" fill="none" stroke-width="1"/><path d="M${x - 26 * s} ${y}h${52 * s}" stroke-width="2"/>`,
    trollPiedra: (x, y, s) => `<path d="M${x - 12 * s} ${y}c${-4 * s} ${-14 * s} ${-2 * s} ${-30 * s} ${12 * s} ${-32 * s}c${14 * s} ${2 * s} ${16 * s} ${18 * s} ${12 * s} ${32 * s}z" fill="#a8a294"/><circle cx="${x - 4 * s}" cy="${y - 22 * s}" r="${1.4 * s}" fill="#2b2233"/><circle cx="${x + 4 * s}" cy="${y - 22 * s}" r="${1.4 * s}" fill="#2b2233"/><path d="M${x - 4 * s} ${y - 15 * s}q${4 * s} ${2 * s} ${8 * s} 0" fill="none" stroke-width="1"/><path d="M${x + 6 * s} ${y - 30 * s}c${3 * s} ${-3 * s} ${6 * s} ${-1 * s} ${5 * s} ${2 * s}" fill="#c9a98a"/>`,
    balsa: (x, y, s) => `<rect x="${x - 20 * s}" y="${y - 4 * s}" width="${40 * s}" height="${5 * s}" fill="#a1765a"/><path d="M${x + 12 * s} ${y - 4 * s}l${8 * s} ${-26 * s}" stroke-width="1.6"/><circle cx="${x - 8 * s}" cy="${y - 10 * s}" r="${4 * s}" fill="#f2c9a0"/><rect x="${x - 11 * s}" y="${y - 7 * s}" width="${6 * s}" height="${4 * s}" fill="#3e6b3a"/><circle cx="${x + 2 * s}" cy="${y - 10 * s}" r="${4 * s}" fill="#f2c9a0"/><rect x="${x - 1 * s}" y="${y - 7 * s}" width="${6 * s}" height="${4 * s}" fill="#7b5ea7"/>`,
    luna: (x, y, r) => `<path d="M${x} ${y - r}a${r} ${r} 0 1 0 ${r * .9} ${r * 1.4}a${r * .8} ${r * .8} 0 1 1 ${-r * .9} ${-r * 1.4}z" fill="#f3e3bf"/>`,
    sol: (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f6d77a"/>`
  };
  const cielo = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="360" height="170" fill="url(#${id})" stroke="none"/>`;
  const suelo = (y, c) => `<path d="M0 ${y}C90 ${y - 8} 250 ${y + 6} 360 ${y - 4}V170H0z" fill="${c}"/>`;
  const montes = (y, c, nieve) => `<path d="M0 ${y}l30 -30 22 18 34 -44 30 30 26 -20 40 46 34 -36 30 22 28 -30 40 44 26 -16V${y + 20}H0z" fill="${c}"/>` + (nieve ? `<path d="M74 ${y - 40}l12 -16 12 12-6-2-6 6zM248 ${y - 30}l10 -14 10 10-5-2-5 5z" fill="#fff"/>` : '');
  const niebla = (y, o) => `<path d="M-10 ${y}c40 -8 80 6 120 0s80 -10 120 -2 80 8 140 0v14H-10z" fill="#fff" opacity="${o || .5}" stroke="none"/>`;

  /* ---------------- escenas del tramo Comarca–Rivendel ---------------- */
  const ESC = [
    () => cielo('c0', '#cfe6f2', '#f6f0dc') + P.sol(300, 34, 14) + tinta(P.colina(70, 120, 220, 70, '#a7cf8a') + P.colina(260, 124, 260, 60, '#98c47d') + P.molino(300, 112, .9) + suelo(122, '#8bc068') + P.casaHobbit(110, 140, 1.4, '#3e7a3a') + P.arbol(118, 98, 1.6, '#5f9e5f') + P.arbol(220, 140, 1.1) + P.casaHobbit(250, 142, .8, '#c2413c') + `<path d="M150 170c10-14 40-22 56-30" fill="none" stroke="#e8d3a8" stroke-width="10"/>` + P.hierba(40, 160, 1) + P.hierba(330, 158, 1.2)),
    () => cielo('c1', '#b8d4c4', '#eef3e2') + tinta(montes(110, '#a9c4a0') + suelo(118, '#6f9e5e') + [20, 52, 86, 290, 322, 350].map((x, i) => P.pino(x, 150 - (i % 2) * 8, 1.4 + (i % 3) * .2)).join('') + P.arbol(120, 132, 1.3, '#4c8a52') + P.arbol(250, 134, 1.4, '#4c8a52') + `<path d="M140 170c10-20 40-34 70-46" fill="none" stroke="#d9c49c" stroke-width="12"/>` + P.jinete(206, 124, .9) + P.torcido(170, 160, 1) + `<circle cx="80" cy="96" r="3" fill="#fff5c0"/><circle cx="96" cy="88" r="2.5" fill="#fff5c0"/><circle cx="270" cy="92" r="3" fill="#fff5c0"/>`) + niebla(140, .35),
    () => cielo('c2', '#d6e8ef', '#f6eed6') + P.sol(60, 30, 12) + tinta(P.colina(250, 116, 260, 50, '#b8cf8a') + suelo(116, '#9fc47d') + [0, 1, 2, 3].map(i => `<path d="M${180 + i * 40} 116l-30 54" stroke="#7f9a5a" stroke-width="2" fill="none"/>`).join('') + P.casa(268, 112, 1.3, '#efe2c4', '#8d5a3b') + `<rect x="300" y="94" width="26" height="18" fill="#a1765a"/><path d="M296 94l17-10 17 10z" fill="#8b4a3a"/>` + P.arbol(220, 112, 1.1) + P.seta(70, 158, 2.2) + P.seta(100, 162, 1.5) + P.seta(48, 164, 1.2) + P.hierba(130, 160, 1.2)),
    () => cielo('c3', '#d3dde2', '#efe9da') + tinta(`<path d="M0 74C80 68 240 80 360 72V82H0z" fill="#9fb88a"/>` + P.colina(110, 76, 150, 34, '#a7c48a') + [72, 92, 112, 132, 152].map(x => `<rect x="${x}" y="64" width="5" height="5" fill="#f3d36b"/>`).join('') + `<path d="M0 82h360v52H0z" fill="#7fa6b8"/>` + [94, 104, 116].map((y, i) => `<path d="M${20 + i * 30} ${y}q10 -4 20 0t20 0M${200 + i * 30} ${y + 4}q10 -4 20 0t20 0" fill="none" stroke="#fff" stroke-width="1"/>`).join('') + P.balsa(190, 112, 1.3) + suelo(140, '#8bb06b') + P.juncos(40, 150, 1.3) + P.juncos(320, 148, 1.2) + P.jinete(330, 82, .55)) + niebla(84, .55),
    () => cielo('c4', '#7f9c88', '#c8d8c4') + tinta(suelo(110, '#4e6e4a') + P.torcido(40, 120, 1.6) + P.torcido(320, 118, 1.7) + P.torcido(90, 104, 1.1) + P.torcido(270, 104, 1.1) + `<path d="M120 170c30-22 90-22 130-46" fill="none" stroke="#7fa6b8" stroke-width="12"/>` + P.sauce(190, 140, 1.5) + P.juncos(140, 162, 1)) + niebla(120, .5) + niebla(150, .35),
    () => cielo('c5', '#c4cbc8', '#ecebe2') + tinta(P.colina(80, 120, 220, 60, '#9fae86') + P.colina(270, 122, 240, 70, '#94a47e') + suelo(128, '#8a9b74') + P.tumulo(80, 100, 1.2) + P.tumulo(250, 92, 1) + P.tumulo(170, 136, 1.6) + P.tumulo(320, 132, .9) + P.roca(40, 160, 1.4) + P.hierba(120, 162, 1)) + niebla(110, .6) + niebla(140, .45),
    () => cielo('c6', '#e3d1b0', '#f6ecd6') + tinta(P.colina(180, 110, 300, 70, '#a7b88a') + [60, 100, 290, 330].map((x, i) => P.casa(x, 112 - i % 2 * 4, .8, '#efe2c4', i % 2 ? '#8b4a3a' : '#a1765a')).join('') + suelo(118, '#9fb88a') + P.posada(180, 140, 1.5) + `<path d="M0 158c80 -6 280 -6 360 0" fill="none" stroke="#d9c49c" stroke-width="10"/>` + P.arbol(30, 150, 1.2) + P.arbol(340, 150, 1.1)),
    () => cielo('c7', '#a9b8a2', '#e2e6d6') + P.luna(290, 36, 14) + tinta(suelo(104, '#7d8a58') + [[60, 128, 60], [200, 140, 80], [310, 120, 50]].map(([x, y, w]) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w / 6}" fill="#8fa89a"/>`).join('') + [20, 100, 140, 180, 260, 330].map((x, i) => P.juncos(x, 150 + (i % 2) * 8, 1.2)).join('') + P.roca(240, 112, 1)) + niebla(110, .5) + [40, 120, 220, 300].map((x, i) => `<circle cx="${x}" cy="${70 + i * 7}" r="1.2" fill="#3a2816"/>`).join(''),
    () => cielo('c8', '#c7a8a0', '#f0dcc4') + tinta(montes(120, '#b9a493') + `<path d="M100 170c20-60 50-100 80-110s70 50 90 110z" fill="#a89a7a"/>` + P.torre(180, 66, 1) + `<path d="M160 66c6-4 34-4 40 0" fill="none" stroke-width="1.2"/>` + suelo(146, '#9a9a72') + P.roca(60, 160, 1.5) + P.roca(300, 162, 1.3) + `<path d="M40 150l6 -4 4 3" stroke="#e98a3a" stroke-width="2" fill="none"/><path d="M44 148c-2-6 2-8 4-12 1 4 4 5 3 9" fill="#e98a3a"/>`),
    () => cielo('c9', '#c9d7dc', '#efeadc') + tinta(montes(96, '#a3b0a6') + suelo(100, '#7da068') + `<path d="M0 118h360v28H0z" fill="#7fa6b8"/>` + P.puente(110, 126, 120, 22) + [260, 290, 320].map((x, i) => P.trollPiedra(x, 160 - i * 2, 1.1 + (i === 1 ? .2 : 0))).join('') + suelo(150, '#7da068') + P.pino(220, 150, 1.4) + P.pino(350, 140, 1.2) + `<circle cx="110" cy="100" r="2.5" fill="#9fd49a"/>`),
    () => cielo('c10', '#cfdbe2', '#f2efe4') + tinta(montes(80, '#9aa6b8', 1) + suelo(96, '#8bab76') + `<path d="M0 108c120 -4 240 6 360 0v34c-120 6-240-4-360 0z" fill="#7fb0c8"/>` + [60, 120, 180, 240, 300].map((x, i) => { const y = 132 + (i % 2) * 4; return `<path d="M${x - 16} ${y}c0-10 4-20 10-26l4-8 3 5c5 1 10 5 12 10l-3 4c-3-1-6-2-8-1-1 5 0 10 2 16z" fill="#fff"/><path d="M${x - 8} ${y - 24}c-6 4-8 10-9 16M${x - 4} ${y - 26}c-5 5-6 10-6 14" fill="none" stroke="#bcd6e2" stroke-width="1.2"/><circle cx="${x + 3}" cy="${y - 27}" r="1.2" fill="#2b2233"/>`; }).join('') + suelo(150, '#7d9a5c') + P.roca(70, 162, 1.2) + P.pino(330, 156, 1.3)),
    () => cielo('c11', '#f3d9b8', '#fbf0de') + tinta(`<path d="M0 0h70l-10 170H0z" fill="#b8a993"/><path d="M360 0h-70l10 170h60z" fill="#b8a993"/>` + P.cascada(52, 120, 16, 110) + P.cascada(312, 110, 12, 96) + suelo(130, '#9fd07a') + P.pabellon(180, 120, 1.6) + P.pino(110, 140, 1.5) + P.pino(260, 142, 1.6) + `<path d="M90 160c60-12 120-12 180 0" fill="none" stroke="#7fb0c8" stroke-width="6"/>` + P.arbol(150, 158, 1, '#8bc068')) + `<circle cx="170" cy="94" r="2" fill="#fff5c0"/><circle cx="196" cy="92" r="2" fill="#fff5c0"/>`,
    () => cielo('c12', '#dfe2e8', '#f3ecdc') + tinta(`<path d="M150 104l44-70 40 50 30-36 50 56z" fill="#b39a90"/><path d="M182 54l12-20 12 16-6-2-6 6z" fill="#fff"/>` + montes(110, '#b5aea6', 1) + suelo(112, '#8fae78') + [30, 70, 290, 330].map((x, i) => `<path d="M${x} ${150 - (i % 2) * 6}l14 -36 14 36z" fill="#3f6b4a"/><path d="M${x + 13} ${150 - (i % 2) * 6}v8" stroke-width="2"/>` + [0, 1, 2].map(k => `<circle cx="${x + 8 + k * 5}" cy="${132 - k * 6}" r="1.8" fill="#c8453a"/>`).join('')).join('') + [130, 150, 170].map((x, i) => `<rect x="${x}" y="${112 - (i % 2) * 8}" width="8" height="${30 + (i % 2) * 8}" fill="#d6cbb4"/><rect x="${x - 2}" y="${110 - (i % 2) * 8}" width="12" height="4" fill="#c9bea5"/>`).join('') + P.roca(220, 150, 1.4)) + [[80, 30], [96, 24], [110, 34], [124, 26], [140, 36], [100, 40]].map(([x, y]) => `<path d="M${x - 5} ${y}q5 -4 10 0q-5 -1 -10 0" fill="#2b2233" stroke="#2b2233" stroke-width="1"/>`).join(''),
    () => cielo('c13', '#c9d2dc', '#eef2f6') + tinta(`<path d="M-10 170L120 40l50 44 40-60 160 146z" fill="#e9eef2"/><path d="M210 24l20 -10 16 14z" fill="#b8826a"/><path d="M0 150c60-20 140-10 200-28s110-4 160-14V170H0z" fill="#fbfdff"/>` + P.roca(80, 120, 1.4, '#b8a39a') + P.roca(260, 96, 1.2, '#b8a39a') + P.roca(180, 70, .9, '#b8a39a')) + Array.from({ length: 70 }, (_, k) => `<circle cx="${(k * 53) % 360}" cy="${(k * 37) % 170}" r="${1 + (k % 3) * .6}" fill="#fff" opacity=".9"/>`).join('') + `<path d="M0 40l360 -10M0 80l360 -14M0 120l360 -12" stroke="#fff" stroke-width=".8" opacity=".5"/>`,
    () => cielo('c14', '#2f3b5a', '#5d6b88') + P.luna(300, 30, 11) + tinta(`<path d="M0 30h360v100H0z" fill="#6f6a76"/><path d="M140 128V70a40 40 0 0 1 80 0v58" fill="none" stroke="#e9eef2" stroke-width="2"/><path d="M180 72v40M168 86h24M180 60l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="none" stroke="#e9eef2" stroke-width="1.4"/><circle cx="150" cy="96" r="5" fill="none" stroke="#e9eef2" stroke-width="1.2"/><circle cx="210" cy="96" r="5" fill="none" stroke="#e9eef2" stroke-width="1.2"/>` + [110, 250].map(x => `<path d="M${x} 128l14 -40 14 40z" fill="#355a44"/>`).join('') + `<path d="M0 128h360v42H0z" fill="#3b4f5a"/><path d="M40 160c10-20 20-30 34-24M300 156c-8-18-20-26-30-20" fill="none" stroke="#5a7a5a" stroke-width="3"/>` + P.roca(180, 136, 1.2, '#7b7682')),
    () => `<rect width="360" height="170" fill="#1c1a22"/>` + tinta([30, 100, 170, 240, 310].map(x => `<path d="M${x - 10} 170V40c0-8 20-8 20 0v130z" fill="#3b3742"/><path d="M${x - 16} 40h32" stroke-width="2"/>`).join('') + `<path d="M0 150h360v20H0z" fill="#2b2833"/>`) + `<path d="M190 0l-40 150h70z" fill="#fff4cc" opacity=".16"/><circle cx="185" cy="150" r="40" fill="#fff4cc" opacity=".06"/><circle cx="66" cy="114" r="18" fill="#ffd166" opacity=".18"/>`,
    () => `<rect width="360" height="170" fill="#1c1418"/><defs><radialGradient id="c16f" cx=".85" cy=".6" r=".5"><stop offset="0" stop-color="#e98a3a" stop-opacity=".7"/><stop offset="1" stop-color="#e98a3a" stop-opacity="0"/></radialGradient></defs><rect width="360" height="170" fill="url(#c16f)"/>` + tinta(`<path d="M0 100h110v70H0zM250 100h110v70H250z" fill="#3b3138"/><path d="M110 100c40 4 100 4 140 0v6c-40 4-100 4-140 0z" fill="#6a5a5c"/><path d="M110 170c10-30 20-50 30-60M250 170c-10-30-20-50-30-60" fill="none" stroke="#5a2a22" stroke-width="1.5"/><path d="M300 100c-14-20-6-48 8-60 2 14 10 18 14 22 2-12 8-20 16-24 0 16 6 24 4 34 6-4 8-12 8-18 6 14 6 34-6 46z" fill="#e98a3a"/><path d="M306 100c0-16 10-28 20-34 0 10 4 14 6 18 4 6 4 12 0 16z" fill="#3a2826"/><circle cx="318" cy="74" r="2" fill="#ffd166"/><circle cx="326" cy="74" r="2" fill="#ffd166"/>`) + `<path d="M150 104l-4-50" stroke="#e9eef2" stroke-width="2"/><circle cx="146" cy="52" r="5" fill="#fff8e0"/><circle cx="146" cy="52" r="14" fill="#fff8e0" opacity=".25"/><path d="M144 104c-6-10-6-26 2-34 8 8 8 24 2 34z" fill="#bcbcc4" stroke="#3a2816" stroke-width="1"/>` + Array.from({ length: 18 }, (_, k) => `<circle cx="${120 + (k * 31) % 120}" cy="${160 - (k * 17) % 40}" r="1.3" fill="#ffb366" opacity=".8"/>`).join('')

  ];
  const escenaVieja = LS.escenaSVG;
  LS.escenaSVG = function (ruta, i, opts) {
    opts = opts || {};
    if (!ruta || ruta.id !== 'anillo' || !ESC[i]) return escenaVieja(ruta, i, opts);
    semilla(i + 1);
    const alto = opts.alto || 170, conPapa = opts.avatar;
    const papa = conPapa && LS.piezaURL ? `<image href="${LS.piezaURL('papa')}" x="20" y="${170 - 66}" width="56" height="56"/>` : '';
    return `<svg class="escena tinta" viewBox="0 ${170 - Math.min(170, alto * 360 / 360)} 360 ${Math.min(170, alto)}" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${(ruta.hitos[i] || {}).nombre || ''}">${ESC[i]()}${papa}<rect x=".5" y=".5" width="359" height="169" fill="none" stroke="${T}" stroke-width="1.2"/></svg>`;
  };

  /* ---------------- mapa a plumilla de Eriador (ruta del Anillo, km 0–735) ---------------- */
  const PTS = [[0, 120, 300], [10, 140, 312], [18, 175, 322], [30, 210, 336], [50, 250, 350], [62, 278, 348], [70, 290, 340], [92, 304, 330], [105, 322, 322], [115, 346, 318], [130, 362, 322], [138, 380, 330], [152, 404, 344], [158, 424, 352], [168, 440, 340], [183, 462, 322], [195, 482, 302], [212, 505, 290], [234, 526, 282], [270, 556, 282], [285, 576, 290], [315, 606, 290], [330, 628, 284], [362, 650, 278], [385, 665, 280], [405, 690, 290], [420, 710, 296], [480, 750, 302], [520, 776, 302], [545, 795, 300], [560, 806, 300], [575, 824, 290], [590, 838, 276], [605, 850, 268], [630, 866, 274], [648, 880, 286], [680, 900, 292], [700, 914, 292], [720, 926, 290], [736, 946, 276], [760, 940, 300], [800, 925, 340], [850, 905, 400], [900, 890, 460], [950, 880, 520], [1000, 874, 560], [1030, 892, 580], [1060, 918, 598], [1085, 940, 612], [1100, 952, 626], [1120, 938, 650], [1140, 914, 676], [1160, 902, 712], [1170, 908, 744], [1190, 934, 754], [1215, 960, 762], [1235, 982, 770], [1256, 1004, 776]];
  const enKm = km => { for (let i = 0; i < PTS.length - 1; i++) { const [a, x1, y1] = PTS[i], [b, x2, y2] = PTS[i + 1]; if (km <= b) { const t = b > a ? Math.max(0, (km - a) / (b - a)) : 1; return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]; } } const l = PTS[PTS.length - 1]; return [l[1], l[2]]; };
  const linea = (a, b) => { const out = [enKm(a)]; PTS.forEach(([k, x, y]) => { if (k > a && k < b) out.push([x, y]); }); out.push(enKm(b)); return out.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '); };
  LS.MAPA_TM = { hasta: 1256, enKm };
  let mapaFondo = null;
  function fondoMapa() {
    if (mapaFondo) return mapaFondo;
    semilla(42);
    let s = '';
    // la Comarca, lavado verde
    s += `<path d="M40 250c30-40 120-60 200-40s80 50 70 100-40 90-120 90S30 380 30 330s-10-50 10-80z" fill="#c9dca8" opacity=".75" stroke="none"/>`;
    // montañas Nubladas al este
    for (let y = 40; y < 880; y += 34) { const x = 965 + (y % 3) * 8; s += `<path d="M${x - 16} ${y + 14}l16-${24 + (y % 5) * 2} 16 ${24 + (y % 5) * 2}z" fill="#a9a39a"/><path d="M${x - 5} ${y - 4}l5-${6 + (y % 5)} 5 ${6 + (y % 5)}-3-1-2 2z" fill="#fff" stroke="none"/>`; }
    for (let y = 520; y < 880; y += 30) { const x = 1002 + (y % 4) * 6; s += `<path d="M${x - 15} ${y + 14}l15-${22 + (y % 3) * 3} 15 ${22 + (y % 3) * 3}z" fill="#9f998f"/><path d="M${x - 4} ${y - 4}l4-${5 + (y % 3)} 4 ${5 + (y % 3)}-3-1z" fill="#fff" stroke="none"/>`; }
    s += `<path d="M926 650l30-58 30 58z" fill="#b8826a"/><path d="M946 612l10-20 10 20-5-3-5 5-5-4z" fill="#fff"/>`;
    for (let k = 0; k < 16; k++) { const x = 846 + (k % 6) * 12 + (k % 2) * 4, y = 540 + Math.floor(k / 6) * 16; s += `<path d="M${x} ${y - 9}l5 9h-10z" fill="#3f6b4a"/><circle cx="${x + 2}" cy="${y - 3}" r="1.4" fill="#c8453a" stroke="none"/>`; }
    s += [0, 1, 2].map(k => `<rect x="${822 + k * 8}" y="${592 - (k % 2) * 4}" width="4" height="${12 + (k % 2) * 4}" fill="#d6cbb4"/>`).join('');
    s += `<ellipse cx="900" cy="756" rx="18" ry="7" fill="#5f7f86"/><path d="M884 760c-20 6-40 18-70 26" fill="none" stroke="#c9b893" stroke-width="3" stroke-dasharray="3 3"/>`;
    s += `<ellipse cx="1046" cy="800" rx="14" ry="6" fill="#8fb3c4"/>`;
    // colinas de los Vientos
    for (let k = 0; k < 7; k++) { const y = 150 + k * 18, x = 652 + (k % 2) * 10; s += `<path d="M${x - 14} ${y + 8}c6-12 22-12 28 0" fill="#c9b893"/>`; }
    s += `<path d="M648 290c4-26 30-26 34 0z" fill="#b9a47a"/><path d="M658 268l2-7 3 3 2-4 3 3 2-4 2 9z" fill="#a89a88"/>`;
    // landas de Etten y colinas de los trolls
    for (let k = 0; k < 9; k++) { const x = 820 + (k % 3) * 22, y = 150 + Math.floor(k / 3) * 18; s += `<path d="M${x - 10} ${y + 6}c4-9 16-9 20 0" fill="#c2b088"/>`; }
    // bosques: Bosque Viejo, Chet, Trolls, bosque del Este de la Comarca
    const bosque = (cx, cy, rx, ry, n, c) => { let b = ''; for (let k = 0; k < n; k++) { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()); const x = cx + Math.cos(a) * rx * r, y = cy + Math.sin(a) * ry * r; b += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(5 + rnd() * 3).toFixed(1)}" fill="${c}"/>`; } return b; };
    s += bosque(405, 345, 40, 26, 34, '#6f9467') + bosque(540, 262, 26, 16, 16, '#7aa36f') + bosque(860, 262, 34, 22, 22, '#6f9467') + bosque(215, 345, 22, 12, 10, '#8bb27a');
    // quebradas: túmulos
    for (let k = 0; k < 7; k++) { const x = 440 + (k % 4) * 16, y = 360 + Math.floor(k / 4) * 18; s += `<path d="M${x - 7} ${y}c2-7 12-7 14 0z" fill="#b8c49a"/><path d="M${x} ${y - 5}v-6" stroke-width="1.6"/>`; }
    // pantanos de Moscagua
    for (let k = 0; k < 14; k++) { const x = 566 + (k % 7) * 9, y = 300 + Math.floor(k / 7) * 12; s += `<path d="M${x} ${y}l-2-6M${x} ${y}v-7M${x} ${y}l2-6" fill="none" stroke="#6d7a4a" stroke-width="1"/>`; }
    s += `<ellipse cx="596" cy="312" rx="26" ry="7" fill="#a9c2b4" stroke="none" opacity=".7"/>`;
    // ríos: Brandivino, Fontegrís y Sonorona
    const rio = d => `<path d="${d}" fill="none" stroke="#8fb3c4" stroke-width="7"/><path d="${d}" fill="none" stroke="#5f8aa0" stroke-width="1.4"/>`;
    s += rio('M300 20C316 120 290 220 318 322S332 480 360 600') + rio('M790 20C800 120 786 210 805 300S812 460 830 600S850 800 858 900') + rio('M968 120C950 190 940 250 926 290S880 380 840 470') + rio('M380 330c10 12 20 20 44 22');
    // Camino del Este
    s += `<path d="M60 296C150 300 220 320 320 322S470 300 505 290 640 280 700 292 860 290 946 276" fill="none" stroke="#b39a74" stroke-width="2.2" stroke-dasharray="1 5"/>`;
    // Bree y Rivendel
    s += `<path d="M500 292c2-12 16-12 18 0z" fill="#b8c49a"/>` + P.casa(510, 292, .55, '#efe2c4', '#8b4a3a') + P.pabellon(946, 272, .45);
    // rosa de los vientos
    s += `<g transform="translate(70 520)"><circle r="26" fill="none" stroke-width="1"/><path d="M0-34l6 28-6 6-6-6zM0 34l6-28-6-6-6 6z" fill="#8b2e1f"/><path d="M-34 0l28 6 6-6-6-6zM34 0l-28 6-6-6 6-6z" fill="#efe2c4"/><text y="-38" text-anchor="middle" font-size="12" font-family="Cardo, Georgia, serif" font-weight="700" fill="#3a2816" stroke="none">N</text></g>`;
    const ink = tinta(s, 1.1);
    const lb = (x, y, t, sz, it, op) => `<text x="${x}" y="${y}" font-family="Cardo, Georgia, serif" ${it ? 'font-style="italic"' : 'letter-spacing="3"'} font-size="${sz}" fill="#3a2816" fill-opacity="${op || .85}" text-anchor="middle">${t}</text>`;
    const labels = lb(150, 250, 'LA COMARCA', 18) + lb(410, 304, 'Bosque Viejo', 13, 1) + lb(470, 402, 'Quebradas de los Túmulos', 12, 1) + lb(540, 238, 'Bosque de Chet', 11, 1) + lb(598, 334, 'Moscagua', 12, 1) + lb(652, 136, 'Colinas de los Vientos', 12, 1) + lb(720, 352, 'TIERRAS SOLITARIAS', 13) + lb(860, 136, 'Landas de Etten', 12, 1) + lb(860, 226, 'Bosque de los Trolls', 11, 1)
      + lb(300, 14 + 8, 'Brandivino', 12, 1) + lb(780, 22, 'Fontegrís', 12, 1) + lb(930, 110, 'Sonorona', 12, 1) + lb(986, 30, 'MONTAÑAS NUBLADAS', 11, 0, .7).replace('<text', '<text transform="rotate(90 986 30)"') + lb(36, 300, '← Puertos Grises', 11, 1, .6) + lb(866, 516, 'ACEBEDA', 13) + lb(956, 580, 'Caradhras', 12, 1) + lb(880, 792, 'Puertas de Durin', 11, 1) + lb(990, 744, 'Khazad-dûm', 12, 1) + lb(1050, 826, 'Lothlórien →', 12, 1, .7) + lb(840, 880, 'Aguada Gris', 11, 1, .7);
    mapaFondo = ink + labels;
    return mapaFondo;
  }
  LS.mapaTierraMedia = function (ruta, prog, opts) {
    opts = opts || {};
    const HT = LS.MAPA_TM.hasta, pos = enKm(Math.min(prog, HT)), H = ruta.hitos.filter(h => h.km <= HT);
    const recorrido = linea(0, Math.max(.01, Math.min(prog, HT))), resto = linea(Math.min(prog, HT), HT);
    let marcas = '';
    const ult = H.filter(h => h.km <= prog + 1e-9).length - 1;
    H.forEach((h, i) => {
      const [x, y] = enKm(h.km), ok = h.km <= prog + 1e-9, sig = !ok && (i === 0 || H[i - 1].km <= prog + 1e-9);
      marcas += `<circle cx="${x}" cy="${y}" r="${ok ? 6 : 5}" fill="${ok ? '#8b2e1f' : sig ? '#f3d36b' : '#efe2c4'}" stroke="#3a2816" stroke-width="1.4"/>`;
      marcas += `<title>${h.nombre.replace(/[<&>]/g, '')}</title>`;
      if (i === ult || sig) marcas += `<text x="${x}" y="${y + (sig ? 22 : -12)}" text-anchor="middle" font-family="Cardo, Georgia, serif" font-weight="700" font-size="11" fill="#3a2816" paint-order="stroke" stroke="#f6ead0" stroke-width="3">${h.nombre.replace(/[<&>]/g, '').replace(/^(.{22}).+$/, '$1…')}</text>`;
    });
    // niebla de lo no explorado: todo velado salvo lo cercano a lo recorrido
    const velo = `<mask id="mtmVelo"><rect width="1100" height="900" fill="#fff"/><polyline points="${recorrido}" fill="none" stroke="#000" stroke-width="150" stroke-linecap="round" stroke-linejoin="round" filter="url(#mtmBlur)"/><circle cx="${pos[0]}" cy="${pos[1]}" r="120" fill="#000" filter="url(#mtmBlur)"/></mask>`;
    const papa = LS.piezaURL ? `<image href="${LS.piezaURL('papa')}" x="${pos[0] - 26}" y="${pos[1] - 58}" width="52" height="52"/>` : '';
    return `<div class="mapatm" data-x="${pos[0].toFixed(0)}" data-y="${pos[1].toFixed(0)}"><svg viewBox="0 0 1100 900" width="1100" height="900" role="img" aria-label="Mapa del camino">
      <defs><filter id="mtmBlur"><feGaussianBlur stdDeviation="28"/></filter><pattern id="mtmTrama" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 0v7" stroke="#7a5a3a" stroke-width="1" opacity=".22"/></pattern>${velo}
      <radialGradient id="mtmViñeta" cx=".5" cy=".5" r=".7"><stop offset=".6" stop-color="#fbf4e2" stop-opacity="0"/><stop offset="1" stop-color="#b89a70" stop-opacity=".45"/></radialGradient></defs>
      <rect width="1100" height="900" fill="#f6ead0"/>${fondoMapa()}
      <polyline points="${resto}" fill="none" stroke="#8b2e1f" stroke-width="2.4" stroke-dasharray="2 6" stroke-linecap="round" opacity=".55"/>
      <polyline points="${recorrido}" fill="none" stroke="#8b2e1f" stroke-width="4" stroke-dasharray="7 5" stroke-linecap="round"/>
      ${marcas}
      <g mask="url(#mtmVelo)"><rect width="1100" height="900" fill="#e9dcc0" opacity=".88"/><rect width="1100" height="900" fill="url(#mtmTrama)"/></g>
      <circle cx="${pos[0]}" cy="${pos[1]}" r="9" fill="#8b2e1f" stroke="#3a2816" stroke-width="1.6"/><circle cx="${pos[0]}" cy="${pos[1]}" r="4" fill="#f3dcb4"/>${papa}
      <rect width="1100" height="900" fill="url(#mtmViñeta)"/><rect x="4" y="4" width="1092" height="892" fill="none" stroke="#3a2816" stroke-width="2"/><rect x="10" y="10" width="1080" height="880" fill="none" stroke="#3a2816" stroke-width=".8"/>
    </svg></div>`;
  };

  /* ---------------- tira del tramo ---------------- */
  LS.tiraTramo = function (ruta, prog, idx, opts) {
    opts = opts || {};
    const a = ruta.hitos[idx], b = ruta.hitos[idx + 1]; if (!b) return '';
    const W = 360, x0 = 28, x1 = 332, X = km => x0 + (x1 - x0) * Math.max(0, Math.min(1, (km - a.km) / Math.max(1, b.km - a.km)));
    // v50: sin nombres repetidos ni pisados: cada fila deja 84 px entre rótulos
    const vistos = new Set([a.nombre, b.nombre]), ult = [-1e9, -1e9];
    const L = (LS.lugaresTramo ? LS.lugaresTramo(ruta.id) : []).filter(l => l.km > a.km && l.km < b.km).filter(l => { if (vistos.has(l.n)) return false; vistos.add(l.n); return true; })
      .filter(l => { const x = X(l.km), f = x - ult[0] >= 84 ? 0 : x - ult[1] >= 84 ? 1 : -1; if (f < 0 || x < x0 + 30 || x > x1 - 30) return false; ult[f] = x; l._f = f; return true; });
    const px = X(prog);
    let s = `<path d="M0 66c60-6 120 4 180 0s120-8 180 0v54H0z" fill="#cfdcae"/><path d="M${x0} 78C${x0 + 80} 72 ${x1 - 80} 84 ${x1} 78" fill="none" stroke="#e8d3a8" stroke-width="9"/>`;
    s += `<path d="M${x0} 78C${x0 + 80} 72 ${x1 - 80} 84 ${x1} 78" fill="none" stroke="#8b2e1f" stroke-width="2" stroke-dasharray="2 4"/>`;
    let txt = '';
    L.forEach((l, i) => {
      const x = X(l.km), ok = l.km <= prog;
      s += `<circle cx="${x.toFixed(1)}" cy="78" r="3.2" fill="${ok ? '#8b2e1f' : '#efe2c4'}"/>`;
      const y = l._f ? 104 : 54;
      txt += `<text x="${x.toFixed(1)}" y="${y}" text-anchor="middle" font-family="Cardo, Georgia, serif" font-size="9.5" font-style="italic" fill="#3a2816" fill-opacity="${ok ? .9 : .55}">${l.n.replace(/[<&>]/g, '')}</text><path d="M${x.toFixed(1)} ${l._f ? 84 : 72}V${l._f ? 96 : 58}" stroke="#3a2816" stroke-width=".5" opacity=".4"/>`;
    });
    for (let x = x0 + 10, k = 0; x < px - 14; x += 9, k++) { const y = 78 + (k % 2 ? 2.6 : -2.6) + Math.sin((x - x0) / 60) * 1.2; s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="2" ry="1.1" fill="#5a3e22" fill-opacity=".55" stroke="none"/>`; }
    s += `<circle cx="${x0}" cy="78" r="6" fill="#8b2e1f"/><circle cx="${x1}" cy="78" r="6" fill="${prog >= b.km ? '#8b2e1f' : '#f3d36b'}"/>`;
    const fig = (k, dx, sz) => LS.piezaURL ? `<image href="${LS.piezaURL(k)}" x="${(px + dx - sz / 2).toFixed(1)}" y="${80 - sz}" width="${sz}" height="${sz}"/>` : '';
    const emb = (opts.emblemas || []).map((n, k, a) => { const x = px - 40 - (a.length - 1 - k) * 17, inner = LS.emblemaInterno ? LS.emblemaInterno(n) : ''; return inner ? `<g transform="translate(${(x - 8).toFixed(1)} 62) scale(.25)"><circle cx="32" cy="32" r="31" fill="#f6ecd4" stroke="#3a2816" stroke-width="3"/><g stroke="#2a1d14" stroke-width="2" stroke-linejoin="round">${inner}</g></g>` : ''; }).join('');
    const comp = emb + (opts.compania ? fig('mar', -26, 26) + fig('lucia', -14, 28) : '') + fig('papa', 0, 34);
    return `<svg class="tira" viewBox="0 0 ${W} 120" role="img" aria-label="Tramo actual">${tinta(s, 1)}${txt}
      <text x="${x0}" y="16" font-family="Cardo, Georgia, serif" font-size="10" font-weight="700" fill="#3a2816">${a.nombre.replace(/[<&>]/g, '').slice(0, 30)}</text><text x="${x1}" y="16" text-anchor="end" font-family="Cardo, Georgia, serif" font-size="10" font-weight="700" fill="#3a2816">${b.nombre.replace(/[<&>]/g, '').slice(0, 30)}</text>
      <text x="${W / 2}" y="30" text-anchor="middle" font-family="Cardo, Georgia, serif" font-size="9" fill="#7a5a3a">km ${Math.round(a.km)} → ${Math.round(b.km)} · te faltan ${Math.max(0, b.km - prog).toFixed(1).replace('.', ',')} km</text>${comp}</svg>`;
  };

  /* ---------------- sellos del pasaporte ---------------- */
  const COL_SELLO = ['#8b2e1f', '#3e6b3a', '#2f5577', '#5e3d74', '#a8741a'];
  LS.selloLugar = function (nombre, icono, n, fecha, opts) {
    opts = opts || {};
    const c = COL_SELLO[n % COL_SELLO.length], rot = ((n * 37) % 25) - 12, id = 'sl' + n + (opts.k || '');
    const ico = (LS.ICONOS || {})[icono] || (LS.ICONOS || {}).estrella || '';
    const nom = String(nombre).toUpperCase().replace(/[<&>"]/g, '').slice(0, 30);
    return `<svg viewBox="0 0 120 120" class="sello${opts.vacio ? ' vacio' : ''}"><defs><path id="${id}" d="M60 101A41 41 0 0 1 60 19A41 41 0 0 1 60 101"/><filter id="${id}f"><feTurbulence baseFrequency=".9" numOctaves="1" seed="${n}"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.25"/><feComposite in="SourceGraphic" operator="in"/></filter></defs>
      ${opts.vacio ? `<circle cx="60" cy="60" r="48" fill="none" stroke="#b89a70" stroke-width="2" stroke-dasharray="5 5"/><text x="60" y="68" text-anchor="middle" font-size="26" fill="#b89a70" font-family="Cardo, Georgia, serif">?</text>`
        : `<g transform="rotate(${rot} 60 60)" filter="url(#${id}f)" opacity=".9"><circle cx="60" cy="60" r="52" fill="none" stroke="${c}" stroke-width="4"/><circle cx="60" cy="60" r="31" fill="none" stroke="${c}" stroke-width="1.6"/>
        <text font-family="Cardo, Georgia, serif" font-weight="700" font-size="${Math.min(10.5, 230 / Math.max(8, nom.length))}" letter-spacing="1" fill="${c}"><textPath href="#${id}" startOffset="50%" text-anchor="middle">${nom}</textPath></text>
        <g transform="translate(44 40) scale(1)" fill="${c}" style="color:${c}">${ico}</g>${fecha ? `<text x="60" y="84" text-anchor="middle" font-family="Cardo, Georgia, serif" font-size="8" fill="${c}">${fecha}</text>` : ''}</g>`}</svg>`;
  };
})();
