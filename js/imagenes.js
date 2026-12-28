/* La Senda · Viñetas pintadas (v58, en pruebas)
   Si una parada tiene una imagen en img/<ruta>/, la viñeta dibujada se cambia por esa pintura.
   Sirve en todos los sitios donde sale la viñeta: la parada de hoy, la llegada a una parada, el álbum de cromos y el Libro.
   Las imágenes son de la familia, para uso privado. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;
  LS.IMG_PARADA = {
    cursos: { 0: 'img/cursos/00-privet.jpg', 1: 'img/cursos/01-roca.jpg', 2: 'img/cursos/02-diagon.jpg', 3: 'img/cursos/03-anden.jpg', 4: 'img/cursos/04-sombrero.jpg', 5: 'img/cursos/05-vuelo.jpg', 6: 'img/cursos/06-espejo.jpg', 7: 'img/cursos/07-piedra.jpg', 8: 'img/cursos/08-dobby.jpg', 9: 'img/cursos/09-madriguera.jpg', 10: 'img/cursos/10-sauce.jpg', 11: 'img/cursos/11-duelo.jpg', 12: 'img/cursos/12-myrtle.jpg', 13: 'img/cursos/13-diario.jpg', 14: 'img/cursos/14-camara.jpg', 15: 'img/cursos/15-marge.jpg' },
    anillo: { 0: 'img/anillo/a00-bolson.jpg', 1: 'img/anillo/a01-bosque.jpg', 2: 'img/anillo/a02-maggot.jpg', 3: 'img/anillo/a03-balsa.jpg', 4: 'img/anillo/a04-bosqueviejo.jpg', 5: 'img/anillo/a05-tumulos.jpg', 6: 'img/anillo/a06-bree.jpg', 7: 'img/anillo/a07-moscagua.jpg', 11: 'img/anillo/a11-rivendel.jpg', 13: 'img/anillo/a13-caradhras.jpg', 15: 'img/anillo/a15-moria.jpg', 23: 'img/anillo/a23-ithilien.jpg' }
  };
  const anterior = LS.escenaSVG;
  LS.escenaSVG = function (ruta, i, opts) {
    opts = opts || {};
    const src = ruta && LS.IMG_PARADA[ruta.id] && LS.IMG_PARADA[ruta.id][i];
    if (!src) return anterior(ruta, i, opts);
    // la pintura se ve entera (16:9) salvo donde piden una tira más baja
    if (!opts.alto) return `<svg class="escena tinta pintada" viewBox="0 0 360 203" role="img" aria-label="${String((ruta.hitos[i] || {}).nombre || '').replace(/"/g, '')}"><image href="${src}" x="0" y="0" width="360" height="203" preserveAspectRatio="xMidYMid slice"/><rect x=".5" y=".5" width="359" height="202" fill="none" stroke="#3a2816" stroke-width="1.2"/></svg>`;
    const alto = Math.min(170, opts.alto);
    const nom = String((ruta.hitos[i] || {}).nombre || '').replace(/"/g, '');
    return `<svg class="escena tinta pintada" viewBox="0 ${170 - alto} 360 ${alto}" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${nom}"><image href="${src}" x="0" y="0" width="360" height="170" preserveAspectRatio="xMidYMid slice"/><rect x=".5" y=".5" width="359" height="169" fill="none" stroke="#3a2816" stroke-width="1.2"/></svg>`;
  };
  // pinturas cuyo centro de interés está arriba a la izquierda: el rótulo «Estás en» baja a la esquina inferior
  LS.IMG_ROTULO_ABAJO = { cursos: { 8: 1, 15: 1 } };
  LS.rotuloAbajo = (ruta, i) => !!(ruta && LS.IMG_ROTULO_ABAJO[ruta.id] && LS.IMG_ROTULO_ABAJO[ruta.id][i]);
  LS.tienePintura = (ruta, i) => !!(ruta && LS.IMG_PARADA[ruta.id] && LS.IMG_PARADA[ruta.id][i]);
})();
