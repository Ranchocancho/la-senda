/* La Senda · pack de pegatinas originales (SVG) */
window.LS = window.LS || {};

(function () {
  const face = (cx, cy, s = 1) =>
    `<circle cx="${cx - 7 * s}" cy="${cy}" r="${3 * s}" fill="#2b2233"/>` +
    `<circle cx="${cx + 7 * s}" cy="${cy}" r="${3 * s}" fill="#2b2233"/>` +
    `<circle cx="${cx - 12 * s}" cy="${cy + 6 * s}" r="${3 * s}" fill="#ff8fa3" opacity=".6"/>` +
    `<circle cx="${cx + 12 * s}" cy="${cy + 6 * s}" r="${3 * s}" fill="#ff8fa3" opacity=".6"/>` +
    `<path d="M${cx - 6 * s} ${cy + 7 * s}q${6 * s} ${6 * s} ${12 * s} 0" fill="none" stroke="#2b2233" stroke-width="${2.4 * s}" stroke-linecap="round"/>`;

  const base = (tint, inner) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">` +
    `<circle cx="60" cy="62" r="56" fill="#000" opacity=".12"/>` +
    `<circle cx="60" cy="60" r="56" fill="#fff"/>` +
    `<circle cx="60" cy="60" r="50" fill="${tint}"/>` + inner + `</svg>`;

  const S = {};

  S.bota = { nombre: '¡Bota valiente!', svg: base('#dff5ea',
    `<path d="M42 26h26v44h18q14 0 14 15v9H42z" fill="#2f9d6a"/>` +
    `<rect x="42" y="88" width="58" height="8" rx="3" fill="#1d6b47"/>` +
    `<path d="M48 38h14M48 48h14M48 58h14" stroke="#bff0d6" stroke-width="3" stroke-linecap="round"/>` + face(70, 76, .8)) };

  S.brocoli = { nombre: 'Brócoli feliz', svg: base('#fde9df',
    `<rect x="52" y="62" width="16" height="32" rx="7" fill="#9fd49a"/>` +
    `<circle cx="40" cy="50" r="17" fill="#3e9a48"/><circle cx="80" cy="50" r="17" fill="#3e9a48"/>` +
    `<circle cx="60" cy="36" r="19" fill="#4caf50"/><circle cx="60" cy="58" r="18" fill="#4caf50"/>` + face(60, 50)) };

  S.garbanzo = { nombre: 'Supergarbanzo', svg: base('#e6eefc',
    `<path d="M40 60L80 60L94 98L26 98Z" fill="#e0453a"/>` +
    `<circle cx="60" cy="54" r="26" fill="#f2c477"/><path d="M60 30q8 6 2 12" stroke="#d9a650" stroke-width="3" fill="none"/>` +
    `<text x="60" y="94" font-size="18" font-weight="800" text-anchor="middle" fill="#ffe07a" font-family="Arial">S</text>` + face(60, 52)) };

  S.estrella = { nombre: 'Estrella del día', svg: base('#fdf3d6',
    `<polygon points="60,16 72,46 104,47 79,67 88,98 60,80 32,98 41,67 16,47 48,46" fill="#f5b82e" stroke="#e09b12" stroke-width="3" stroke-linejoin="round"/>` + face(60, 58)) };

  S.vaso = { nombre: 'Vaso de agua campeón', svg: base('#e1effd',
    `<path d="M36 26h48l-7 72H43z" fill="#fff" stroke="#2f74c9" stroke-width="4" stroke-linejoin="round"/>` +
    `<path d="M39.5 56h41l-4.2 42H43.7z" fill="#7fb6f0"/>` +
    `<circle cx="70" cy="70" r="3" fill="#fff" opacity=".8"/><circle cx="52" cy="84" r="2" fill="#fff" opacity=".8"/>` + face(60, 40)) };

  S.corazon = { nombre: '¡Ánimo, papá!', svg: base('#efe7fb',
    `<path d="M60 98C14 70 24 22 60 44C96 22 106 70 60 98Z" fill="#e0457b"/>` + face(60, 60)) };

  S.sol = { nombre: '¡Buenos días!', svg: base('#fff2cc',
    `<g stroke="#f5a524" stroke-width="6" stroke-linecap="round">` +
    `<path d="M60 14v12M60 94v12M14 60h12M94 60h12M27 27l9 9M84 84l9 9M27 93l9-9M84 36l9-9"/></g>` +
    `<circle cx="60" cy="60" r="27" fill="#ffc83d"/>` + face(60, 58)) };

  S.zanahoria = { nombre: 'Zanahoria campeona', svg: base('#e3f4e4',
    `<path d="M48 18q12 10 12 22q0-14 16-22q-6 14-12 22" fill="#4caf50"/>` +
    `<path d="M40 42q20-10 40 0L64 104q-4 6-8 0Z" fill="#f28b30"/>` +
    `<path d="M50 62h8M62 76h8M54 90h6" stroke="#d96d14" stroke-width="3" stroke-linecap="round"/>` + face(60, 54, .85)) };

  S.mancuerna = { nombre: '¡Fuerte!', svg: base('#ece8f7',
    `<rect x="34" y="55" width="52" height="10" rx="5" fill="#8f8aa3"/>` +
    `<rect x="18" y="38" width="14" height="44" rx="5" fill="#5b4b8a"/><rect x="88" y="38" width="14" height="44" rx="5" fill="#5b4b8a"/>` +
    `<rect x="30" y="44" width="8" height="32" rx="3" fill="#7a68b5"/><rect x="82" y="44" width="8" height="32" rx="3" fill="#7a68b5"/>` +
    `<text x="60" y="34" font-size="15" font-weight="800" text-anchor="middle" fill="#5b4b8a" font-family="Arial">¡FUERTE!</text>` +
    face(60, 86, .8)) };

  S.luna = { nombre: 'A dormir bien', svg: base('#e4e6f8',
    `<path d="M74 22a38 38 0 1 0 22 62a30 30 0 1 1-22-62z" fill="#f3d36b"/>` +
    `<circle cx="88" cy="30" r="3" fill="#fff"/><circle cx="98" cy="48" r="2" fill="#fff"/>` +
    `<path d="M40 56q4 3 8 0M56 56q4 3 8 0" stroke="#2b2233" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
    `<path d="M48 68q4 3 8 0" stroke="#2b2233" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
    `<text x="80" y="66" font-size="14" font-weight="800" fill="#6c63b5" font-family="Arial">z z</text>`) };

  S.trofeo = { nombre: '¡Campeón!', svg: base('#fff0d9',
    `<path d="M38 24h44v18q0 26-22 30q-22-4-22-30z" fill="#f5b82e"/>` +
    `<path d="M38 30H24q0 20 18 22M82 30h14q0 20-18 22" fill="none" stroke="#f5b82e" stroke-width="5"/>` +
    `<rect x="54" y="70" width="12" height="14" fill="#e09b12"/><rect x="40" y="84" width="40" height="12" rx="3" fill="#8a5a1c"/>` + face(60, 42, .9)) };

  S.manzana = { nombre: 'Manzana mágica', svg: base('#fde4e4',
    `<path d="M60 36q-4-12 6-18" stroke="#7a4b20" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `<path d="M64 24q14-6 18 4q-12 4-18-4z" fill="#4caf50"/>` +
    `<path d="M60 38c-12-8-34-4-34 22c0 24 18 40 34 34c16 6 34-10 34-34c0-26-22-30-34-22z" fill="#e53e3e"/>` +
    `<ellipse cx="42" cy="54" rx="5" ry="9" fill="#fff" opacity=".35"/>` + face(60, 64)) };

  LS.PEGATINAS = S;
  LS.pegatinaSVG = id => (S[id] ? S[id].svg : '');
  LS.pegatinaURL = id => 'data:image/svg+xml;utf8,' + encodeURIComponent(LS.pegatinaSVG(id));

  /* Medalla creada por las niñas */
  LS.medallaSVG = ({ forma = 'circulo', color = '#e0a526', emoji = '⭐', nombre = '' }) => {
    const shape = forma === 'estrella'
      ? `<polygon points="60,6 74,40 112,42 82,66 92,104 60,84 28,104 38,66 8,42 46,40" fill="${color}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`
      : forma === 'escudo'
        ? `<path d="M60 8l42 14v30c0 30-20 50-42 60C38 102 18 82 18 52V22z" fill="${color}" stroke="#fff" stroke-width="5"/>`
        : `<circle cx="60" cy="58" r="48" fill="${color}" stroke="#fff" stroke-width="6"/><circle cx="60" cy="58" r="38" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="4 4"/>`;
    const cinta = forma === 'circulo'
      ? `<path d="M40 96l-8 22 14-6 8 10 6-22zM80 96l8 22-14-6-8 10-6-22z" fill="${color}" opacity=".75"/>` : '';
    const esc = String(nombre).replace(/[<&>"]/g, '');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 124">${cinta}${shape}` +
      `<text x="60" y="${forma === 'escudo' ? 70 : 72}" font-size="38" text-anchor="middle">${emoji}</text>` +
      `<title>${esc}</title></svg>`;
  };
})();
