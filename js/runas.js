/* La Senda · Runas (v57)
   Escribe en runas, como el señor Tolkien en el mapa de Thror: según suena en español, no letra a letra.
   - Tobías usa las runas anglosajonas (futhorc), las mismas que eligió Tolkien para El hobbit.
   - Aurelia usa el futhark antiguo, el de la asignatura de Runas Antiguas de Hogwarts.
   La fuente de runas está dibujada para la app (dominio público). Al tocar o pasar por encima, se lee en castellano. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;
  const T = {
    futhorc: { a: 'ᚪ', b: 'ᛒ', v: 'ᚠ', k: 'ᚳ', d: 'ᛞ', e: 'ᛖ', f: 'ᚠ', g: 'ᚷ', j: 'ᚻ', i: 'ᛁ', y: 'ᚣ', l: 'ᛚ', m: 'ᛗ', n: 'ᚾ', o: 'ᚩ', p: 'ᛈ', r: 'ᚱ', s: 'ᛋ', t: 'ᛏ', u: 'ᚢ', w: 'ᚹ', x: 'ᛉ', z: 'ᚦ', ch: 'ᚳᚻ', ng: 'ᛝ' },
    futhark: { a: 'ᚨ', b: 'ᛒ', v: 'ᛒ', k: 'ᚲ', d: 'ᛞ', e: 'ᛖ', f: 'ᚠ', g: 'ᚷ', j: 'ᚺ', i: 'ᛁ', y: 'ᛃ', l: 'ᛚ', m: 'ᛗ', n: 'ᚾ', o: 'ᛟ', p: 'ᛈ', r: 'ᚱ', s: 'ᛊ', t: 'ᛏ', u: 'ᚢ', w: 'ᚹ', x: 'ᚲᛊ', z: 'ᚦ', ch: 'ᚲᚺ', ng: 'ᛜ' }
  };
  LS.runas = function (texto, sistema) {
    const M = T[sistema || (LS.JUG && LS.JUG.id === 'tania' ? 'futhark' : 'futhorc')] || T.futhorc;
    let s = String(texto).toLowerCase().normalize('NFD').replace(/ñ/g, 'ny').replace(/[\u0300-\u036f]/g, '');
    s = s.replace(/ch/g, '§').replace(/qu([ei])/g, 'k$1').replace(/gu([ei])/g, 'Ğ$1').replace(/c([ei])/g, 'z$1').replace(/g([ei])/g, 'j$1').replace(/Ğ/g, 'g').replace(/c/g, 'k').replace(/q/g, 'k').replace(/ll/g, 'y').replace(/rr/g, 'r').replace(/h/g, '').replace(/y(?![aeiou])/g, 'i').replace(/ng/g, '¤');
    let o = '';
    for (const c of s) {
      if (c === '§') o += M.ch; else if (c === '¤') o += M.ng;
      else if (M[c]) o += M[c];
      else if (/\s/.test(c)) o += o.endsWith('᛫') ? '' : '᛫';
      else if (/[.,;:!?¡¿—-]/.test(c)) o += o.endsWith('᛬') ? '' : '᛬';
    }
    return o.replace(/^᛫|᛫$/g, '');
  };
  LS.runasHTML = (texto, sistema, cls) => `<span class="runas ${cls || ''}" title="${String(texto).replace(/"/g, '')}" aria-label="${String(texto).replace(/"/g, '')} (en runas)">${LS.runas(texto, sistema)}</span>`;
})();
