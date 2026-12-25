/* La Senda · biblioteca de ejercicios con figura humana animada (SVG + SMIL)
   Cada ejercicio tiene 1 o 2 posturas (A y B). La figura se mueve de A a B.
   Convenciones de las posturas (vista de perfil, mirando a la derecha):
   - H: cadera [x, y]. Suelo en y = 125.
   - t: ángulo del tronco desde la vertical hacia arriba (+ = inclinado hacia delante).
   - Brazos/piernas: ángulos absolutos desde la vertical hacia abajo (+ = hacia delante),
     o bien un objetivo [x, y] para la muñeca/tobillo (w1, w2, a1, a2) con codo/rodilla doblados (b*, k*).
   - 1 = lado cercano (oscuro), 2 = lado lejano (claro). */
window.LS = window.LS || {};

(function () {
  const LS = window.LS;
  const L = { tr: 38, nk: 11, ua: 19, fa: 18, th: 26, sh: 26, ft: 8, hr: 8.5 };
  const rad = d => d * Math.PI / 180;
  const down = (p, ang, len) => [p[0] + len * Math.sin(rad(ang)), p[1] + len * Math.cos(rad(ang))];
  const angOf = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]) * 180 / Math.PI; // ángulo desde abajo

  function ik(R, T, a, b, bend) {
    let dx = T[0] - R[0], dy = T[1] - R[1];
    let d = Math.hypot(dx, dy) || 0.001;
    const ux = dx / d, uy = dy / d;
    d = Math.max(Math.abs(a - b) + 0.5, Math.min(a + b - 0.01, d));
    const A = Math.acos((a * a + d * d - b * b) / (2 * a * d)) * (bend || 1);
    const c = Math.cos(A), s = Math.sin(A);
    const jx = R[0] + a * (ux * c - uy * s), jy = R[1] + a * (ux * s + uy * c);
    return [[jx, jy], [R[0] + ux * d, R[1] + uy * d]];
  }

  /* Calcula las articulaciones de una postura */
  function joints(P) {
    const H = P.H, t = rad(P.t || 0);
    const u = [Math.sin(t), -Math.cos(t)];
    const N = [H[0] + L.tr * u[0], H[1] + L.tr * u[1]];
    const th = rad((P.t || 0) + (P.hn || 0));
    const Hd = [N[0] + L.nk * Math.sin(th), N[1] - L.nk * Math.cos(th)];
    const J = { H, N, Hd, u };
    // tronco curvo
    const back = [u[1], -u[0]];
    const cv = P.cv || 0;
    J.C = [(H[0] + N[0]) / 2 + back[0] * cv, (H[1] + N[1]) / 2 + back[1] * cv];
    for (const s of [1, 2]) {
      // brazo
      if (P['w' + s]) { const r = ik(N, P['w' + s], L.ua, L.fa, P['b' + s] || 1); J['E' + s] = r[0]; J['W' + s] = r[1]; }
      else { J['E' + s] = down(N, P['ua' + s] ?? 0, L.ua); J['W' + s] = down(J['E' + s], P['fa' + s] ?? 0, L.fa); }
      // pierna
      if (P['a' + s]) { const r = ik(H, P['a' + s], L.th, L.sh, P['k' + s] || 1); J['K' + s] = r[0]; J['A' + s] = r[1]; }
      else { J['K' + s] = down(H, P['th' + s] ?? 0, L.th); J['A' + s] = down(J['K' + s], P['sh' + s] ?? 0, L.sh); }
      const shin = angOf(J['K' + s], J['A' + s]);
      J['T' + s] = down(J['A' + s], P['ft' + s] ?? (shin + 90), L.ft);
    }
    return J;
  }

  /* ---------- posturas base ---------- */
  const DE_PIE = { H: [100, 70], t: 0, ua1: 4, fa1: 8, ua2: -4, fa2: 2, th1: 0, sh1: 0, th2: 0, sh2: 0 };
  const CUADRUPEDIA = { H: [70, 95], t: 73, w1: [107, 121], w2: [104, 121], th1: 0, sh1: -90, th2: 0, sh2: -90, ft1: -90, ft2: -90 };
  const TUMBADO_RODILLAS = { H: [110, 116], t: -90, ua1: 90, fa1: 90, ua2: 90, fa2: 90, a1: [134, 121], a2: [131, 121], k1: -1, k2: -1, ft1: 95, ft2: 95 };
  const SENTADO = { H: [80, 95], t: 4, a1: [106, 121], a2: [103, 121], k1: -1, k2: -1 };

  const P = (base, extra) => Object.assign({}, base, extra);

  /* ---------- biblioteca ---------- */
  // cat: movilidad, core, pared, peso, cardio, estatico
  const E = {};
  const def = (id, o) => { E[id] = Object.assign({ id }, o); };

  /* Movilidad */
  def('gato', {
    nombre: 'Gato-camello', cat: 'movilidad', props: ['mat'], musc: 'Columna, movilidad suave', tempo: 4,
    A: P(CUADRUPEDIA, { cv: 9, hn: 40 }), B: P(CUADRUPEDIA, { cv: -7, hn: -25 }),
    pasos: ['A cuatro patas: manos bajo los hombros, rodillas bajo la cadera.', 'Redondea la espalda hacia el techo metiendo la barbilla.', 'Después deja caer el abdomen suavemente y mira un poco al frente.', 'Lento, siguiendo la respiración.'],
    ojo: 'Movimiento pequeño y cómodo. Nunca hasta el dolor.'
  });
  def('rodillasPecho', {
    nombre: 'Rodillas al pecho', cat: 'movilidad', props: ['mat'], musc: 'Zona lumbar y glúteos (estiramiento)', tempo: 4,
    A: TUMBADO_RODILLAS,
    B: P(TUMBADO_RODILLAS, { th1: -155, sh1: 95, th2: -150, sh2: 100, a1: null, a2: null, w1: [96, 88], w2: [98, 90], b1: 1, b2: 1, ft1: null, ft2: null }),
    pasos: ['Tumbado boca arriba con las rodillas dobladas.', 'Lleva las rodillas hacia el pecho y abrázalas con las manos.', 'Mantén 20-30 segundos respirando tranquilo.', 'Baja los pies despacio de uno en uno.'],
    ojo: 'Si molesta, lleva una sola rodilla cada vez.'
  });
  def('flexorCadera', {
    nombre: 'Estiramiento del flexor de cadera', cat: 'movilidad', props: ['mat'], musc: 'Parte delantera de la cadera', tempo: 5, modo: 'hold',
    A: { H: [92, 95], t: 0, w1: [118, 92], w2: [116, 93], a1: [130, 121], k1: -1, a2: [56, 121], k2: 1, ft2: -90 },
    B: { H: [99, 97], t: -4, w1: [120, 92], w2: [118, 93], a1: [130, 121], k1: -1, a2: [56, 121], k2: 1, ft2: -90 },
    pasos: ['Rodilla de atrás en el suelo (pon un cojín), pie de delante plantado.', 'Aprieta el glúteo de la pierna de atrás.', 'Lleva la cadera un poco hacia delante sin arquear la espalda.', 'Mantén 30-45 segundos y cambia de lado.'],
    ojo: 'Abdomen firme: la espalda no se arquea.'
  });
  def('isquiosToalla', {
    nombre: 'Isquios con toalla', cat: 'movilidad', props: ['mat', 'toalla'], musc: 'Parte trasera del muslo', tempo: 5, modo: 'hold',
    A: { H: [110, 116], t: -90, w1: [104, 84], w2: [102, 86], b1: -1, b2: -1, th1: 145, sh1: 145, th2: 90, sh2: 90 },
    B: { H: [110, 116], t: -90, w1: [100, 80], w2: [98, 82], b1: -1, b2: -1, th1: 170, sh1: 170, th2: 90, sh2: 90 },
    pasos: ['Tumbado boca arriba, una toalla alrededor de la planta del pie.', 'Sube la pierna estirada tirando suave de la toalla.', 'La otra pierna, estirada en el suelo (o doblada si molesta).', 'Mantén 30 segundos por pierna.'],
    ojo: 'Tirantez sí, dolor no. La zona lumbar pegada al suelo.'
  });
  def('nino', {
    nombre: 'Postura de descanso (niño)', cat: 'movilidad', props: ['mat'], musc: 'Espalda y hombros (relajación)', tempo: 6, modo: 'hold',
    A: { H: [62, 103], t: 78, hn: 20, w1: [134, 121], w2: [132, 121], a1: [58, 121], k1: -1, a2: [56, 121], k2: -1, ft1: -90, ft2: -90 },
    B: { H: [58, 109], t: 94, hn: 20, w1: [134, 121], w2: [132, 121], a1: [56, 121], k1: -1, a2: [54, 121], k2: -1, ft1: -90, ft2: -90 },
    pasos: ['De rodillas, siéntate hacia los talones.', 'Inclina el tronco hacia delante y estira los brazos en el suelo.', 'Respira lento llevando el aire a la espalda.', '30-60 segundos.'],
    ojo: 'Si las rodillas molestan, pon un cojín entre glúteos y talones.'
  });
  def('bisagra', {
    nombre: 'Bisagra de cadera (aprender)', cat: 'movilidad', props: [], musc: 'Glúteos e isquios; técnica para cuidar la espalda', tempo: 3.5,
    A: P(DE_PIE, { w1: [112, 66], w2: [110, 67], b1: -1, b2: -1 }),
    B: { H: [86, 74], t: 62, w1: [112, 82], w2: [110, 83], b1: -1, b2: -1, a1: [100, 121], a2: [98, 121], k1: -1, k2: -1 },
    pasos: ['De pie, manos en la cadera o en los muslos.', 'Lleva el culo hacia atrás como si cerraras una puerta con él.', 'Rodillas un poco flexionadas, espalda recta como una tabla.', 'Vuelve arriba apretando los glúteos.'],
    ojo: 'La espalda no se redondea: el movimiento sale de la cadera.'
  });

  /* Core (suelo) */
  def('birdDog', {
    nombre: 'Bird-dog (brazo y pierna contrarios)', cat: 'core', props: ['mat'], musc: 'Estabilizadores de la columna, glúteos', tempo: 4, modo: 'hold',
    A: CUADRUPEDIA,
    B: P(CUADRUPEDIA, { w1: null, ua1: 96, fa1: 96, th2: -96, sh2: -96, ft2: null }),
    pasos: ['A cuatro patas, espalda neutra.', 'Estira un brazo hacia delante y la pierna contraria hacia atrás.', 'Mantén 8 segundos sin que se mueva la cadera.', 'Vuelve y cambia de lado.'],
    ojo: 'Imagina un vaso de agua en tu espalda: no se puede caer.'
  });
  def('deadBug', {
    nombre: 'Dead bug (bicho muerto)', cat: 'core', props: ['mat'], musc: 'Abdomen profundo', tempo: 4,
    A: { H: [115, 116], t: -90, ua1: 180, fa1: 180, ua2: 178, fa2: 178, th1: 180, sh1: 90, th2: 178, sh2: 88 },
    B: { H: [115, 116], t: -90, ua1: -100, fa1: -100, ua2: 178, fa2: 178, th1: 180, sh1: 90, th2: 98, sh2: 98 },
    pasos: ['Boca arriba, brazos al techo, rodillas dobladas a 90°.', 'Pega la zona lumbar al suelo.', 'Baja despacio un brazo hacia atrás y la pierna contraria hacia delante.', 'Vuelve y cambia de lado.'],
    ojo: 'Si la zona lumbar se despega, baja menos.'
  });
  def('puente', {
    nombre: 'Puente de glúteo', cat: 'core', props: ['mat'], musc: 'Glúteos, isquios', tempo: 3,
    A: TUMBADO_RODILLAS,
    B: { H: [105, 97], t: -119, ua1: 90, fa1: 90, ua2: 90, fa2: 90, a1: [134, 121], a2: [131, 121], k1: -1, k2: -1, ft1: 95, ft2: 95 },
    pasos: ['Boca arriba, rodillas dobladas y pies apoyados.', 'Aprieta glúteos y sube la cadera hasta alinear rodillas, cadera y hombros.', 'Aguanta 2 segundos arriba.', 'Baja despacio.'],
    ojo: 'Sube con los glúteos, no arqueando la espalda.'
  });
  def('puenteUna', {
    nombre: 'Puente a una pierna', cat: 'core', nivel: 2, props: ['mat'], musc: 'Glúteos (más intenso)', tempo: 3,
    A: P(TUMBADO_RODILLAS, { a1: null, th1: 120, sh1: 120, ft1: null }),
    B: { H: [105, 97], t: -119, ua1: 90, fa1: 90, ua2: 90, fa2: 90, th1: 118, sh1: 118, a2: [131, 121], k2: -1, ft2: 95 },
    pasos: ['Como el puente, pero con una pierna estirada en el aire.', 'Sube la cadera con el glúteo de la pierna apoyada.', '8-10 repeticiones por lado.'],
    ojo: 'La cadera no se tuerce hacia un lado.'
  });
  def('curlUp', {
    nombre: 'Curl-up de McGill', cat: 'core', props: ['mat'], musc: 'Abdomen sin cargar la columna', tempo: 4, modo: 'hold',
    A: { H: [112, 116], t: -90, ua1: 90, fa1: 92, ua2: 90, fa2: 92, th1: 90, sh1: 90, a2: [134, 121], k2: -1, ft2: 95 },
    B: { H: [112, 116], t: -82, hn: 4, ua1: 92, fa1: 94, ua2: 92, fa2: 94, th1: 90, sh1: 90, a2: [134, 121], k2: -1, ft2: 95 },
    pasos: ['Boca arriba, una pierna estirada y la otra doblada.', 'Manos debajo de la zona lumbar.', 'Despega solo cabeza y hombros unos centímetros, sin doblar el cuello.', 'Mantén 8-10 segundos.'],
    ojo: 'Es un movimiento muy pequeño. La zona lumbar no se aplana ni se arquea.'
  });

  /* Estáticos (isométricos) */
  def('planchaLatRod', {
    nombre: 'Plancha lateral sobre rodillas', cat: 'estatico', props: ['mat'], musc: 'Oblicuos y cuadrado lumbar', tempo: 5, modo: 'hold',
    A: { H: [84, 119], t: 68, ua1: 0, fa1: 90, ua2: -70, fa2: -70, th1: -88, sh1: -120, th2: -88, sh2: -120 },
    B: { H: [85.4, 112.3], t: 74, ua1: 0, fa1: 90, ua2: -74, fa2: -74, th1: -74, sh1: -120, th2: -74, sh2: -120 },
    pasos: ['De lado, apoyado en el antebrazo (codo bajo el hombro) y en las rodillas.', 'Sube la cadera hasta formar una línea de rodillas a cabeza.', 'Mantén 10 segundos, baja y repite.'],
    ojo: 'No dejes caer la cadera ni gires el tronco.'
  });
  def('planchaLat', {
    nombre: 'Plancha lateral completa', cat: 'estatico', nivel: 2, props: ['mat'], musc: 'Oblicuos, hombro', tempo: 5, modo: 'hold',
    A: { H: [85, 120], t: 65, ua1: 0, fa1: 90, ua2: -70, fa2: -70, th1: -88, sh1: -88, th2: -88, sh2: -88, ft1: 0, ft2: 0 },
    B: { H: [84.8, 109.7], t: 78, ua1: 0, fa1: 90, ua2: -78, fa2: -78, th1: -78, sh1: -78, th2: -78, sh2: -78, ft1: 0, ft2: 0 },
    pasos: ['De lado, piernas estiradas, apoyado en el antebrazo.', 'Sube la cadera: el cuerpo forma una línea recta.', 'Mantén 10-20 segundos.'],
    ojo: 'Si tiembla mucho o duele, vuelve a la versión sobre rodillas.'
  });
  def('planchaRod', {
    nombre: 'Plancha frontal sobre rodillas', cat: 'estatico', props: ['mat'], musc: 'Abdomen, hombros', tempo: 5, modo: 'hold',
    A: { H: [90, 118], t: 70, ua1: 0, fa1: 90, ua2: 0, fa2: 90, th1: -80, sh1: -90, th2: -80, sh2: -90, ft1: -90, ft2: -90 },
    B: { H: [93.3, 112], t: 75, ua1: 0, fa1: 90, ua2: 0, fa2: 90, th1: -75, sh1: -90, th2: -75, sh2: -90, ft1: -90, ft2: -90 },
    pasos: ['Antebrazos en el suelo con los codos bajo los hombros, rodillas apoyadas.', 'Línea recta de rodillas a cabeza.', 'Aprieta abdomen y glúteos. Mantén 15-30 segundos.'],
    ojo: 'La cadera no sube ni se hunde.'
  });
  def('plancha', {
    nombre: 'Plancha frontal', cat: 'estatico', nivel: 2, props: ['mat'], musc: 'Abdomen, hombros, glúteos', tempo: 5, modo: 'hold',
    A: { H: [93, 116], t: 72, ua1: 0, fa1: 90, ua2: 0, fa2: 90, th1: -84, sh1: -82, th2: -84, sh2: -82 },
    B: { H: [92.8, 109.4], t: 78.7, ua1: 0, fa1: 90, ua2: 0, fa2: 90, th1: -78.7, sh1: -78.7, th2: -78.7, sh2: -78.7 },
    pasos: ['Antebrazos y puntas de los pies en el suelo.', 'Cuerpo recto como una tabla.', 'Mantén 15-30 segundos respirando.'],
    ojo: 'Si se hunde la zona lumbar, para o apoya las rodillas.'
  });
  def('sentadillaPared', {
    nombre: 'Sentadilla isométrica en pared', cat: 'estatico', props: ['paredIzq'], musc: 'Cuádriceps, glúteos', tempo: 5, modo: 'hold',
    A: { H: [72, 82], t: 0, ua1: 15, fa1: 40, ua2: 12, fa2: 38, a1: [100, 121], a2: [97, 121], k1: -1, k2: -1 },
    B: { H: [72, 98], t: 0, ua1: 20, fa1: 60, ua2: 18, fa2: 58, a1: [100, 121], a2: [97, 121], k1: -1, k2: -1 },
    pasos: ['Espalda apoyada en la pared, pies un paso por delante.', 'Baja deslizando la espalda hasta donde estés cómodo (como mucho, muslos paralelos al suelo).', 'Mantén 20-45 segundos.'],
    ojo: 'Rodillas por encima de los tobillos, nunca más adelantadas que la punta del pie.'
  });
  def('planchaPared', {
    nombre: 'Plancha en pared', cat: 'estatico', props: ['paredDer'], musc: 'Abdomen, hombros', tempo: 5, modo: 'hold',
    A: { H: [104, 82], t: 38, w1: [146, 44], w2: [144, 46], b1: 1, b2: 1, a1: [74, 121], a2: [72, 121] },
    B: { H: [99.9, 86.6], t: 45.5, w1: [146, 42], w2: [144, 44], b1: 1, b2: 1, a1: [64, 121], a2: [62, 121] },
    pasos: ['Antebrazos apoyados en la pared, cuerpo inclinado y recto.', 'Cuanto más atrás los pies, más difícil.', 'Aprieta abdomen y glúteos. 20-40 segundos.'],
    ojo: 'Buena opción los días de espalda sensible.'
  });

  /* Pared */
  def('flexionesPared', {
    nombre: 'Flexiones contra la pared', cat: 'pared', props: ['paredDer'], musc: 'Pecho, hombros, tríceps', tempo: 3,
    A: { H: [97.8, 73.1], t: 20, w1: [147, 40], w2: [145, 42], b1: 1, b2: 1, a1: [80, 121], a2: [78, 121] },
    B: { H: [107.6, 77.9], t: 32, w1: [147, 40], w2: [145, 42], b1: 1, b2: 1, a1: [80, 121], a2: [78, 121] },
    pasos: ['Manos en la pared a la altura del pecho, un poco más abiertas que los hombros.', 'Cuerpo recto de cabeza a talones.', 'Dobla los codos acercando el pecho a la pared y empuja para volver.', '10-15 repeticiones.'],
    ojo: 'Cuanto más lejos los pies, más difícil.'
  });
  def('elevacionTalones', {
    nombre: 'Elevación de talones', cat: 'pared', props: ['paredDer'], musc: 'Gemelos, equilibrio', tempo: 2.4,
    A: P(DE_PIE, { w1: [138, 66], w2: [136, 68], b1: 1, b2: 1 }),
    B: P(DE_PIE, { H: [100, 64], w1: [138, 62], w2: [136, 64], b1: 1, b2: 1, th1: 0, sh1: 0, th2: 0, sh2: 0, ft1: 30, ft2: 30 }),
    pasos: ['De pie, manos apoyadas en la pared.', 'Sube de puntillas lo más alto que puedas.', 'Baja despacio. 15-20 repeticiones.'],
    ojo: 'Ayuda a la circulación y a caminar mejor.'
  });
  def('sentarseLevantarse', {
    nombre: 'Sentarse y levantarse de la silla', cat: 'pared', props: ['silla'], musc: 'Piernas y glúteos', tempo: 3,
    A: P(SENTADO, { ua1: 78, fa1: 86, ua2: 76, fa2: 84 }),
    B: { H: [100, 71], t: 0, ua1: 78, fa1: 86, ua2: 76, fa2: 84, a1: [106, 121], a2: [103, 121], k1: -1, k2: -1 },
    pasos: ['Sentado al borde de una silla firme, pies separados.', 'Inclínate un poco y levántate sin usar las manos.', 'Siéntate despacio, controlando la bajada.', '10-15 repeticiones.'],
    ojo: 'Es la base de la fuerza de piernas. Si cuesta, usa una silla más alta.'
  });

  /* Con peso (mancuernas) */
  def('goblet', {
    nombre: 'Sentadilla goblet', cat: 'peso', props: ['db1'], musc: 'Piernas, glúteos, abdomen', tempo: 3.4,
    A: P(DE_PIE, { w1: [112, 46], w2: [110, 47], b1: -1, b2: -1 }),
    B: { H: [86, 97], t: 30, w1: [118, 70], w2: [116, 71], b1: -1, b2: -1, a1: [104, 121], a2: [101, 121], k1: -1, k2: -1 },
    pasos: ['Sujeta una mancuerna vertical pegada al pecho.', 'Pies a la anchura de los hombros.', 'Baja como si te sentaras en una silla, pecho alto.', 'Sube empujando el suelo. 8-12 repeticiones.'],
    ojo: 'Baja solo hasta donde mantengas la espalda recta.'
  });
  def('pesoMuerto', {
    nombre: 'Peso muerto rumano', cat: 'peso', props: ['db'], musc: 'Glúteos, isquios, espalda baja (fuerza)', tempo: 3.6,
    A: P(DE_PIE, { ua1: 2, fa1: 2, ua2: 0, fa2: 0 }),
    B: { H: [86, 74], t: 62, ua1: 0, fa1: 0, ua2: -2, fa2: -2, a1: [100, 121], a2: [98, 121], k1: -1, k2: -1 },
    pasos: ['Mancuernas delante de los muslos, rodillas un poco flexionadas.', 'Lleva la cadera atrás y baja las pesas pegadas a las piernas.', 'Hasta media espinilla o donde notes tirantez detrás del muslo.', 'Sube apretando los glúteos. 8-10 repeticiones.'],
    ojo: 'Peso ligero y espalda recta siempre. Si notas la espalda, para.'
  });
  def('remo', {
    nombre: 'Remo a una mano apoyado', cat: 'peso', props: ['silla2', 'db1n'], musc: 'Espalda (dorsales), bíceps', tempo: 3,
    A: { H: [80, 76], t: 78, w1: [118, 112], b1: -1, w2: [136, 92], b2: 1, a1: [62, 121], a2: [98, 121], k2: -1 },
    B: { H: [80, 76], t: 78, w1: [96, 84], b1: -1, w2: [136, 92], b2: 1, a1: [62, 121], a2: [98, 121], k2: -1 },
    pasos: ['Una mano apoyada en una silla, tronco inclinado y espalda recta.', 'La otra mano sujeta la mancuerna colgando.', 'Tira llevando el codo hacia atrás, pegado al cuerpo.', 'Baja despacio. 10 por lado.'],
    ojo: 'El tronco no gira: solo se mueve el brazo.'
  });
  def('pressSuelo', {
    nombre: 'Press de pecho en el suelo', cat: 'peso', props: ['mat', 'db'], musc: 'Pecho, hombros, tríceps', tempo: 3,
    A: P(TUMBADO_RODILLAS, { ua1: 100, fa1: 180, ua2: 98, fa2: 178 }),
    B: P(TUMBADO_RODILLAS, { ua1: 178, fa1: 178, ua2: 176, fa2: 176 }),
    pasos: ['Tumbado boca arriba, rodillas dobladas, una mancuerna en cada mano.', 'Codos apoyados en el suelo y antebrazos verticales.', 'Empuja hasta estirar los brazos.', 'Baja hasta tocar el suelo con los codos. 10-12 repeticiones.'],
    ojo: 'El suelo protege los hombros: más seguro que en banco.'
  });
  def('pressHombro', {
    nombre: 'Press de hombros sentado', cat: 'peso', props: ['silla', 'db'], musc: 'Hombros, tríceps', tempo: 3,
    A: P(SENTADO, { t: 0, ua1: 30, fa1: 178, ua2: 28, fa2: 176 }),
    B: P(SENTADO, { t: 0, ua1: 176, fa1: 178, ua2: 174, fa2: 176 }),
    pasos: ['Sentado con la espalda recta, mancuernas a la altura de los hombros.', 'Empuja hacia arriba sin arquear la espalda.', 'Baja controlando. 8-10 repeticiones.'],
    ojo: 'Peso ligero. Abdomen firme para no arquear la zona lumbar.'
  });
  def('curlBiceps', {
    nombre: 'Curl de bíceps', cat: 'peso', props: ['db'], musc: 'Bíceps', tempo: 2.6,
    A: P(DE_PIE, { ua1: 4, fa1: 4, ua2: 2, fa2: 2 }),
    B: P(DE_PIE, { ua1: 4, fa1: 165, ua2: 2, fa2: 163 }),
    pasos: ['De pie, mancuernas a los lados.', 'Dobla los codos subiendo las pesas sin mover los hombros.', 'Baja despacio. 10-12 repeticiones.'],
    ojo: 'Los codos se quedan pegados al cuerpo.'
  });
  def('zancada', {
    nombre: 'Zancada estática', cat: 'peso', props: ['db'], musc: 'Piernas, glúteos, equilibrio', tempo: 3.2,
    A: { H: [96, 72], t: 0, ua1: 2, fa1: 2, ua2: 0, fa2: 0, a1: [124, 121], a2: [70, 121], k1: -1, k2: 1, ft2: 20 },
    B: { H: [96, 92], t: 0, ua1: 2, fa1: 2, ua2: 0, fa2: 0, a1: [124, 121], a2: [70, 121], k1: -1, k2: 1, ft2: 20 },
    pasos: ['Un pie delante y otro detrás, como un paso largo.', 'Baja la rodilla de atrás hacia el suelo, tronco recto.', 'Sube empujando con la pierna de delante.', '8 por lado. Sin pesas al principio.'],
    ojo: 'Agárrate a una silla o a la pared si pierdes el equilibrio.'
  });
  def('farmer', {
    nombre: 'Paseo del granjero', cat: 'peso', props: ['db'], musc: 'Agarre, abdomen, postura', tempo: 1.4,
    A: { H: [100, 71], t: 0, ua1: 0, fa1: 0, ua2: 0, fa2: 0, th1: 22, sh1: 5, th2: -18, sh2: -32 },
    B: { H: [100, 71], t: 0, ua1: 0, fa1: 0, ua2: 0, fa2: 0, th1: -18, sh1: -32, th2: 22, sh2: 5 },
    pasos: ['Una mancuerna pesada en cada mano.', 'Camina por casa erguido, hombros atrás, pasos cortos.', '30-40 segundos, descansa y repite.'],
    ojo: 'Fortalece todo el tronco sin doblar la espalda.'
  });
  def('subirEscalon', {
    nombre: 'Subir al escalón', cat: 'peso', props: ['escalon'], musc: 'Piernas, glúteos, cardio', tempo: 2.6,
    A: { H: [96, 79], t: 6, ua1: 8, fa1: 10, ua2: -8, fa2: 0, a1: [126, 101], k1: -1, a2: [86, 121], k2: -1 },
    B: { H: [120, 52], t: 2, ua1: -6, fa1: 0, ua2: 6, fa2: 10, a1: [126, 101], k1: -1, a2: [120, 101], k2: -1 },
    pasos: ['Delante de un escalón bajo y firme (el primero de la escalera).', 'Sube con un pie, empuja y sube el otro.', 'Baja de uno en uno. Alterna la pierna que empieza.'],
    ojo: 'Agárrate a la barandilla. Con mancuernas solo cuando sea fácil.'
  });

  /* Cardio suave */
  def('marcha', {
    nombre: 'Marcha en el sitio', cat: 'cardio', props: [], musc: 'Cardio suave', tempo: 1.2,
    A: { H: [100, 70], t: 0, ua1: -30, fa1: -10, ua2: 35, fa2: 70, th1: 75, sh1: 0, th2: 0, sh2: 0 },
    B: { H: [100, 70], t: 0, ua1: 35, fa1: 70, ua2: -30, fa2: -10, th1: 0, sh1: 0, th2: 75, sh2: 0 },
    pasos: ['De pie, levanta una rodilla y luego la otra.', 'Mueve los brazos al ritmo.', 'Empieza suave y sube el ritmo poco a poco.'],
    ojo: 'Es el calentamiento perfecto.'
  });
  def('rodillasAltas', {
    nombre: 'Rodillas arriba con brazos', cat: 'cardio', props: [], musc: 'Cardio, abdomen', tempo: 0.9,
    A: { H: [100, 70], t: 0, ua1: 170, fa1: 175, ua2: 40, fa2: 90, th1: 95, sh1: 5, th2: 0, sh2: 0 },
    B: { H: [100, 70], t: 0, ua1: 40, fa1: 90, ua2: 170, fa2: 175, th1: 0, sh1: 0, th2: 95, sh2: 5 },
    pasos: ['Sube la rodilla a la altura de la cadera.', 'A la vez, sube el brazo contrario.', 'Ritmo vivo pero sin saltar.'],
    ojo: 'Sin impacto: un pie siempre en el suelo.'
  });
  def('talones', {
    nombre: 'Talones al glúteo', cat: 'cardio', props: [], musc: 'Cardio, isquios', tempo: 1,
    A: { H: [100, 70], t: 4, ua1: -20, fa1: 30, ua2: 25, fa2: 80, th1: -10, sh1: -150, th2: 0, sh2: 0 },
    B: { H: [100, 70], t: 4, ua1: 25, fa1: 80, ua2: -20, fa2: 30, th1: 0, sh1: 0, th2: -10, sh2: -150 },
    pasos: ['De pie, lleva un talón hacia el glúteo y luego el otro.', 'Brazos al ritmo.', 'Sin saltar si notas la espalda.'],
    ojo: 'Pasos suaves, apoyando bien el pie.'
  });
  def('boxeo', {
    nombre: 'Boxeo al aire', cat: 'cardio', props: [], musc: 'Cardio, hombros, abdomen', tempo: 1,
    A: { H: [98, 72], t: 6, ua1: 92, fa1: 92, w2: [114, 44], b2: -1, a1: [116, 121], a2: [82, 121], k1: -1, k2: -1 },
    B: { H: [98, 72], t: 6, w1: [116, 44], b1: -1, ua2: 92, fa2: 92, a1: [116, 121], a2: [82, 121], k1: -1, k2: -1 },
    pasos: ['Un pie delante del otro, rodillas sueltas, puños a la altura de la cara.', 'Lanza golpes rectos alternando los brazos.', 'Gira un poco el tronco con cada golpe.'],
    ojo: 'Golpes rápidos pero sin bloquear los codos.'
  });
  def('escaladorPared', {
    nombre: 'Escalador en pared', cat: 'cardio', props: ['paredDer'], musc: 'Cardio, abdomen, piernas', tempo: 1.1,
    A: { H: [104, 80], t: 35, w1: [147, 52], w2: [145, 54], b1: 1, b2: 1, th1: 75, sh1: -10, a2: [74, 121] },
    B: { H: [104, 80], t: 35, w1: [147, 52], w2: [145, 54], b1: 1, b2: 1, a1: [74, 121], th2: 75, sh2: -10 },
    pasos: ['Manos en la pared, cuerpo inclinado.', 'Lleva una rodilla hacia la pared y luego la otra, como si corrieras.', 'Ritmo vivo 30 segundos, descansa.'],
    ojo: 'Abdomen firme: la cadera no sube ni baja.'
  });
  def('cinta', {
    nombre: 'Caminar en la cinta', cat: 'cardio', props: ['cinta'], musc: 'Cardio, piernas', tempo: 1.3,
    A: { H: [96, 64], t: 3, ua1: -25, fa1: -10, ua2: 25, fa2: 50, th1: 22, sh1: 5, th2: -18, sh2: -32 },
    B: { H: [96, 64], t: 3, ua1: 25, fa1: 50, ua2: -25, fa2: -10, th1: -18, sh1: -32, th2: 22, sh2: 5 },
    pasos: ['Erguido, mirando al frente, sin agarrarte a la barra.', 'Ritmo suave: puedes hablar. Ritmo vivo: hablas con frases cortas.', 'Inclinación 1-3 % para trabajar más sin correr.'],
    ojo: 'Mejor caminar rápido con algo de pendiente que correr.'
  });

  /* ---------- sesiones ---------- */
  LS.EJERCICIOS = E;
  LS.defEj = def; LS.POSES = { DE_PIE, CUADRUPEDIA, TUMBADO_RODILLAS, SENTADO, P };
  LS.CATEGORIAS = { movilidad: 'Movilidad', core: 'Core y espalda', estatico: 'Estáticos', pared: 'Pared y silla', peso: 'Con mancuernas', cardio: 'Cardio suave' };

  const it = (id, seg, rep, series) => ({ id, seg, rep: rep || '', series: series || 1 });
  LS.SESIONES = [
    { id: 'diez', nombre: 'Botón de 10 minutos', xp: 30, minutos: 10, tipo: 'Espalda', para: 'Cada día. El mínimo innegociable, también los días malos.', ej: [
      it('gato', 60, '8-10 lentos'), it('birdDog', 75, '5 por lado, 8 s'), it('deadBug', 60, '6 por lado'), it('puente', 60, '12'),
      it('planchaLatRod', 45, '3 × 10 s, lado derecho'), it('planchaLatRod', 45, '3 × 10 s, lado izquierdo'), it('curlUp', 60, '5 × 8 s'), it('rodillasPecho', 45, '30 s'), it('nino', 45, 'respira')] },
    { id: 'pared', nombre: 'Fuerza: pared y silla', xp: 45, minutos: 20, tipo: 'Fuerza', para: '2 días por semana. Sin material.', ej: [
      it('marcha', 90, '1 min 30 s'), it('sentarseLevantarse', 60, '12'), it('flexionesPared', 60, '12'), it('sentadillaPared', 40, '30 s'),
      it('elevacionTalones', 45, '15'), it('planchaPared', 40, '30 s'), it('puente', 60, '12'), it('birdDog', 75, '5 por lado'),
      it('sentarseLevantarse', 60, '12'), it('flexionesPared', 60, '12'), it('flexorCadera', 90, '45 s por lado'), it('rodillasPecho', 45, '30 s')] },
    { id: 'pesas', nombre: 'Fuerza con mancuernas', xp: 60, minutos: 28, tipo: 'Fuerza', para: '2 días por semana, desde la semana 3 si la espalda va bien. Técnica antes que kilos.', ej: [
      it('marcha', 90, '1 min 30 s'), it('bisagra', 45, '10 sin peso'), it('goblet', 60, '10'), it('pesoMuerto', 60, '10'),
      it('remo', 60, '10 lado derecho'), it('remo', 60, '10 lado izquierdo'), it('pressSuelo', 60, '12'), it('zancada', 75, '8 por lado'),
      it('pressHombro', 50, '10'), it('curlBiceps', 45, '12'), it('farmer', 45, '40 s'), it('planchaLatRod', 60, '3 × 10 s por lado'), it('isquiosToalla', 60, '30 s por lado'), it('nino', 45, 'respira')] },
    { id: 'cardio', nombre: 'Cardio suave en casa', xp: 45, minutos: 16, tipo: 'Cardio', para: '1-2 días por semana. Sin saltos.', ej: [
      it('marcha', 120, '2 min suave'), it('rodillasAltas', 40, '40 s'), it('boxeo', 40, '40 s'), it('talones', 40, '40 s'), it('escaladorPared', 30, '30 s'),
      it('sentarseLevantarse', 40, '40 s'), it('marcha', 60, 'recupera'), it('rodillasAltas', 40, '40 s'), it('boxeo', 40, '40 s'), it('talones', 40, '40 s'),
      it('escaladorPared', 30, '30 s'), it('subirEscalon', 60, '1 min'), it('marcha', 90, 'vuelta a la calma'), it('flexorCadera', 60, '30 s por lado')] },
    { id: 'iso', nombre: 'Estáticos (isométricos)', xp: 40, minutos: 12, tipo: 'Fuerza', para: '1-2 días por semana. Fuerza sin movimiento: muy amable con la espalda.', ej: [
      it('marcha', 60, '1 min'), it('sentadillaPared', 40, '30 s'), it('planchaRod', 35, '25 s'), it('puente', 40, 'sube y aguanta 30 s'),
      it('planchaLatRod', 30, '20 s derecho'), it('planchaLatRod', 30, '20 s izquierdo'), it('planchaPared', 40, '30 s'), it('sentadillaPared', 40, '30 s'),
      it('birdDog', 60, '3 × 10 s por lado'), it('curlUp', 50, '4 × 10 s'), it('nino', 45, 'respira')] },
    { id: 'movilidad', nombre: 'Movilidad y estiramientos', xp: 25, minutos: 9, tipo: 'Movilidad', para: 'Los días de descanso o de espalda cargada.', ej: [
      it('gato', 60, '10 lentos'), it('rodillasPecho', 60, '1 min'), it('flexorCadera', 90, '45 s por lado'), it('isquiosToalla', 90, '45 s por lado'),
      it('bisagra', 45, '10 lentas'), it('nino', 60, 'respira'), it('deadBug', 45, '5 por lado suaves')] },
    { id: 'cintaInt', nombre: 'Cinta con intervalos', xp: 50, minutos: 30, tipo: 'Cardio', para: '1 día por semana, además de tus paseos.', ej: [
      it('cinta', 300, '5 min suave'), it('cinta', 120, '2 min rápido'), it('cinta', 120, '2 min suave'), it('cinta', 120, '2 min rápido'), it('cinta', 120, '2 min suave'),
      it('cinta', 120, '2 min rápido · pendiente 3 %'), it('cinta', 120, '2 min suave'), it('cinta', 120, '2 min rápido · pendiente 3 %'), it('cinta', 120, '2 min suave'),
      it('cinta', 300, '5 min suave'), it('flexorCadera', 60, '30 s por lado')] }
  ];

  LS.PLAN_SEMANA = [
    { d: 1, ses: 'pared', txt: 'Fuerza: pared y silla' },
    { d: 2, ses: 'cardio', txt: 'Cardio suave en casa' },
    { d: 3, ses: 'iso', txt: 'Estáticos' },
    { d: 4, ses: 'pesas', alt: 'pared', txt: 'Mancuernas (o pared las 2 primeras semanas)' },
    { d: 5, ses: 'cintaInt', txt: 'Cinta con intervalos' },
    { d: 6, ses: 'movilidad', txt: 'Movilidad + paseo largo' },
    { d: 0, ses: 'movilidad', txt: 'Descanso activo: paseo en familia' }
  ];

  /* ---------- dibujo ---------- */
  const C = { near: '#4a3526', far: '#c4a984', prop: '#c9b48c' };
  const f1 = n => Math.round(n * 10) / 10;

  function prims(J, ej) {
    // devuelve lista de primitivas [tag, attrs] en orden de dibujo
    const out = [];
    const line = (a, b, col, w) => out.push(['line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: col, 'stroke-width': w, 'stroke-linecap': 'round' }]);
    const dbAt = (w, col) => {
      out.push(['line', { x1: w[0] - 6, y1: w[1], x2: w[0] + 6, y2: w[1], stroke: col, 'stroke-width': 3, 'stroke-linecap': 'round' }]);
      out.push(['rect', { x: w[0] - 9, y: w[1] - 4.5, width: 5, height: 9, rx: 1.5, fill: col }]);
      out.push(['rect', { x: w[0] + 4, y: w[1] - 4.5, width: 5, height: 9, rx: 1.5, fill: col }]);
    };
    const props = ej.props || [];
    // lado lejano
    line(J.H, J.K2, C.far, 8.5); line(J.K2, J.A2, C.far, 7.5); line(J.A2, J.T2, C.far, 5);
    line(J.N, J.E2, C.far, 7); line(J.E2, J.W2, C.far, 6);
    if (props.includes('db') || props.includes('db1')) dbAt(J.W2, '#8a8f99');
    // tronco y cabeza
    out.push(['path', { d: `M${f1(J.H[0])} ${f1(J.H[1])}Q${f1(J.C[0])} ${f1(J.C[1])} ${f1(J.N[0])} ${f1(J.N[1])}`, stroke: C.near, 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round' }]);
    out.push(['circle', { cx: J.Hd[0], cy: J.Hd[1], r: L.hr, fill: C.near }]);
    // lado cercano
    line(J.H, J.K1, C.near, 9); line(J.K1, J.A1, C.near, 8); line(J.A1, J.T1, C.near, 5.5);
    line(J.N, J.E1, C.near, 7.5); line(J.E1, J.W1, C.near, 6.5);
    if (props.includes('db') || props.includes('db1n')) dbAt(J.W1, '#3b3f47');
    if (props.includes('toalla')) out.push(['line', { x1: J.W1[0], y1: J.W1[1], x2: J.T1[0], y2: J.T1[1], stroke: '#e0663a', 'stroke-width': 2.5, 'stroke-linecap': 'round' }]);
    return out;
  }

  function fondo(ej) {
    const p = ej.props || [];
    let s = `<line x1="4" y1="125.5" x2="196" y2="125.5" stroke="#8a6a44" stroke-width="1.6"/>` + [12, 40, 70, 120, 150, 182].map(x => `<path d="M${x} 129l4 -3" stroke="#b89a70" stroke-width="1"/>`).join('');
    if (p.includes('mat')) s += `<rect x="28" y="121.5" width="144" height="4.5" rx="2" fill="#9fb88a" stroke="#5f7a4a" stroke-width=".8"/>`;
    if (p.includes('cojin')) s += `<ellipse cx="${ej.cojinX || 68}" cy="121" rx="9" ry="3.2" fill="#d98c7a" stroke="#8b4a3a" stroke-width=".8"/>`;
    if (p.includes('goma')) s += `<path d="M96 124c4-3 8-3 12 0" stroke="#c8453a" stroke-width="2" fill="none"/>`;
    if (p.includes('anclaje')) s += `<rect x="166" y="40" width="8" height="85" fill="#c9b48c" stroke="#8a6a44" stroke-width=".8"/><path d="M166 64C150 64 140 63 128 62" stroke="#c8453a" stroke-width="2" fill="none" stroke-dasharray="3 2"/>`;
    if (p.includes('anclajeIzq')) s += `<rect x="40" y="30" width="8" height="95" fill="#c9b48c" stroke="#8a6a44" stroke-width=".8"/><path d="M48 54C70 54 90 56 108 56" stroke="#c8453a" stroke-width="2" fill="none" stroke-dasharray="3 2"/>`;
    if (p.includes('anclajeAlto')) s += `<rect x="70" y="-12" width="60" height="5" fill="#c9b48c" stroke="#8a6a44" stroke-width=".8"/><path d="M100 -7V20" stroke="#c8453a" stroke-width="2" fill="none" stroke-dasharray="3 2"/>`;
    if (p.includes('sillaDer')) s += `<g fill="none" stroke="#9a6a3a" stroke-width="3.2" stroke-linecap="round"><path d="M122 96H160M126 96V124M156 96V124M160 96V58"/></g>`;
    if (p.includes('encimera')) s += `<rect x="142" y="70" width="54" height="55" fill="#e9d6b8" stroke="#8a6a44" stroke-width=".8"/><rect x="138" y="68" width="58" height="5" fill="#c9b48c" stroke="#8a6a44" stroke-width=".8"/>`;
    if (p.includes('paredIzq')) s += `<rect x="52" y="8" width="10" height="117" fill="#e4dac6"/><line x1="62" y1="8" x2="62" y2="125" stroke="#c9bfa9" stroke-width="1.5"/>`;
    if (p.includes('paredDer')) s += `<rect x="150" y="8" width="10" height="117" fill="#e4dac6"/><line x1="150" y1="8" x2="150" y2="125" stroke="#c9bfa9" stroke-width="1.5"/>`;
    if (p.includes('silla')) s += `<g fill="none" stroke="#9a6a3a" stroke-width="3.2" stroke-linecap="round"><path d="M58 50V124M58 98H92M90 98V124M62 98V124"/></g>`;
    if (p.includes('silla2')) s += `<g fill="none" stroke="#9a6a3a" stroke-width="3.2" stroke-linecap="round"><path d="M128 96H160M132 96V124M158 96V124M160 96V54"/></g>`;
    if (p.includes('escalon')) s += `<rect x="108" y="104" width="52" height="21" rx="2" fill="#d8c29b" stroke="#b9a172"/>`;
    if (p.includes('cinta')) s += `<rect x="40" y="118" width="120" height="7" rx="3.5" fill="#6b7280"/><path d="M150 118L160 70H170" stroke="#6b7280" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="160" y="62" width="18" height="10" rx="2" fill="#4b5563"/>`;
    return s;
  }

  const ATTRS_NUM = ['x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'x', 'y'];
  function serial(tag, a, b, anim) {
    let attrs = '', kids = '';
    for (const [k, v] of Object.entries(a)) {
      const val = typeof v === 'number' ? f1(v) : v;
      attrs += ` ${k}="${val}"`;
      if (anim && b && (ATTRS_NUM.includes(k) || k === 'd')) {
        const vb = typeof b[k] === 'number' ? f1(b[k]) : b[k];
        if (String(vb) !== String(val)) kids += `<animate attributeName="${k}" values="${anim.values(val, vb)}" keyTimes="${anim.kt}" calcMode="spline" keySplines="${anim.ks}" dur="${anim.dur}s" repeatCount="indefinite"/>`;
      }
    }
    return kids ? `<${tag}${attrs}>${kids}</${tag}>` : `<${tag}${attrs}/>`;
  }

  /* SVG de un ejercicio. opts.frame = 'A' | 'B' para una imagen fija. */
  LS.figuraSVG = function (id, opts) {
    const ej = E[id]; if (!ej) return '';
    opts = opts || {};
    const pa = opts.frame === 'B' && ej.B ? ej.B : ej.A;
    const pb = opts.frame ? null : ej.B;
    const A = prims(joints(pa), ej);
    const B = pb ? prims(joints(pb), ej) : null;
    const sp = '.45 0 .55 1';
    const anim = pb ? (ej.modo === 'hold'
      ? { values: (a, b) => `${a};${b};${b};${a}`, kt: '0;.3;.8;1', ks: `${sp};${sp};${sp}`, dur: (ej.tempo || 4) * 1.6 }
      : { values: (a, b) => `${a};${b};${a}`, kt: '0;.5;1', ks: `${sp};${sp}`, dur: ej.tempo || 3 }) : null;
    let body = '';
    A.forEach((pr, i) => { body += serial(pr[0], pr[1], B ? B[i][1] : null, anim); });
    // arco de seguridad de la rodilla: verde hasta donde se dobla en el ejercicio, rojo lo que no conviene
    let arco = '';
    if (ej.arco && opts.cls !== 'mini') {
      const J = joints(ej.B || ej.A), K = J.K1, a1 = Math.atan2(J.H[1] - K[1], J.H[0] - K[0]), a2 = Math.atan2(J.A1[1] - K[1], J.A1[0] - K[0]);
      const r = 13, pt = a => [f1(K[0] + r * Math.cos(a)), f1(K[1] + r * Math.sin(a))];
      let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const p1 = pt(a1), p2 = pt(a1 + d), sw = d > 0 ? 1 : 0;
      const lim = a1 + d * (ej.arco === 'rojo' ? 1 : .55), p3 = pt(lim);
      const op = pb ? `<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.35;.75;1" dur="${anim.dur}s" repeatCount="indefinite"/>` : '';
      arco = ej.arco === 'rojo'
        ? `<g opacity="${pb ? 0 : 1}">${op}<path d="M${K[0]} ${K[1]}L${p1[0]} ${p1[1]}A${r} ${r} 0 0 ${sw} ${p2[0]} ${p2[1]}z" fill="#c8453a" fill-opacity=".28" stroke="#c8453a" stroke-width="1"/></g>`
        : `<g opacity="${pb ? 0 : 1}">${op}<path d="M${K[0]} ${K[1]}L${p1[0]} ${p1[1]}A${r} ${r} 0 0 ${sw} ${p2[0]} ${p2[1]}z" fill="#5aa55f" fill-opacity=".3" stroke="#3e6b3a" stroke-width="1"/></g>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -14 200 146" class="${opts.cls || 'fig'}" role="img" aria-label="${ej.nombre}">${fondo(ej)}${body}${arco}</svg>`;
  };
})();
