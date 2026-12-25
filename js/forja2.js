/* La Senda · Forja 2: rodilla, gomas, Campaña en slow burn, árbol de talentos,
   Pruebas del Gremio, hechizos de bolsillo y lecturas.
   Pensado para: protrusión lumbar, menisco degenerativo en la rodilla derecha y
   sobrepeso. Sin impactos, sin sentadillas profundas, sin arrodillarse sin cojín,
   sin flexión lumbar cargada. Material: esterilla, cojín, gomas, silla y pared. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS, E = LS.EJERCICIOS, def = LS.defEj, { DE_PIE, TUMBADO_RODILLAS, SENTADO, P } = LS.POSES;
  const TUMBADO = { H: [104, 116], t: -90, ua1: 90, fa1: 90, ua2: 90, fa2: 90, th1: 90, sh1: 90, th2: 90, sh2: 90 };
  const DE_LADO = { H: [104, 113], t: -90, w1: [76, 110], b1: 1, ua2: 90, fa2: 90, th1: 90, sh1: 90, th2: 90, sh2: 90 };

  /* ---------------- ejercicios nuevos ---------------- */
  // Rodilla (como en las hojas de fisioterapia del NHS)
  def('cuadToalla', { nombre: 'Cuádriceps con toalla', cat: 'rodilla', props: ['mat', 'cojin'], cojinX: 132, musc: 'Cuádriceps (sin mover la rodilla)', tempo: 4, modo: 'hold', rodilla: 'ok', espalda: 'ok',
    A: TUMBADO, B: P(TUMBADO, { th1: 89, sh1: 91, ft1: 150 }),
    pasos: ['Tumbado o sentado con la pierna estirada y una toalla enrollada bajo la rodilla.', 'Tira de la punta del pie hacia ti y aprieta el muslo, empujando la toalla con la parte de atrás de la rodilla.', 'Mantén 5 segundos y suelta.', '10 veces con cada pierna.'],
    ojo: 'No duele ni mueve la rodilla: es el primer escalón y se puede hacer cada día, incluso en los días malos.' });
  def('arcoCorto', { nombre: 'Extensión de rodilla sobre rollo', cat: 'rodilla', props: ['mat', 'cojin'], cojinX: 128, musc: 'Cuádriceps (último tramo)', tempo: 3, rodilla: 'ok', espalda: 'ok', arco: 'verde',
    A: P(TUMBADO, { th1: 98, sh1: 62 }), B: P(TUMBADO, { th1: 98, sh1: 98, ft1: 175 }),
    pasos: ['Tumbado, con un cojín o una toalla gruesa enrollada bajo la rodilla.', 'Estira la rodilla despegando el talón del suelo; el muslo no se mueve del cojín.', 'Aguanta 3 segundos arriba y baja despacio.', '10-15 veces con cada pierna.'],
    ojo: 'Solo el tramo final: así la rodilla trabaja sin doblarse mucho.' });
  def('elevPiernaRecta', { nombre: 'Elevación de pierna recta', cat: 'rodilla', props: ['mat'], musc: 'Cuádriceps, cadera, abdomen', tempo: 3.2, rodilla: 'ok', espalda: 'ok',
    A: P(TUMBADO, { a2: [131, 121], k2: -1, th2: null, sh2: null }), B: P(TUMBADO, { a2: [131, 121], k2: -1, th2: null, sh2: null, th1: 122, sh1: 122, ft1: 210 }),
    pasos: ['Boca arriba, una rodilla doblada y la otra pierna estirada.', 'Aprieta el muslo de la pierna estirada y tira de la punta del pie hacia ti.', 'Súbela hasta la altura de la otra rodilla, aguanta 2 segundos y baja despacio.', '10 veces con cada pierna.'],
    ojo: 'La zona lumbar no se despega del suelo. La rodilla, siempre estirada.' });
  def('extRodillaSentado', { nombre: 'Extensión de rodilla sentado', cat: 'rodilla', props: ['silla'], musc: 'Cuádriceps', tempo: 3.2, rodilla: 'ok', espalda: 'ok', arco: 'verde',
    A: P(SENTADO, { t: 0, ua1: 6, fa1: 20, ua2: 4, fa2: 18, a1: null, th1: 88, sh1: 8 }), B: P(SENTADO, { t: 0, ua1: 6, fa1: 20, ua2: 4, fa2: 18, a1: null, th1: 88, sh1: 92 }),
    pasos: ['Sentado en una silla firme con la espalda apoyada.', 'Estira una rodilla hasta dejar la pierna recta.', 'Aguanta 2-3 segundos y baja despacio.', '12 con cada pierna. Más adelante, con una goma en el tobillo.'],
    ojo: 'Perfecto para hacer mientras ves la tele.' });
  def('extRodillaGoma', { nombre: 'Rodilla atrás con goma (de pie)', cat: 'rodilla', props: ['paredDer'], musc: 'Cuádriceps, control de rodilla', tempo: 2.6, rodilla: 'ok', espalda: 'ok', arco: 'verde',
    A: P(DE_PIE, { H: [100, 72], w1: [140, 66], w2: [138, 68], b1: 1, b2: 1, a1: [104, 121], k1: -1, th1: null, sh1: null }), B: P(DE_PIE, { w1: [140, 66], w2: [138, 68], b1: 1, b2: 1 }),
    pasos: ['De pie, con una goma pasada por detrás de la rodilla y atada a algo firme delante (pata de una mesa pesada, barandilla).', 'Dobla un poco la rodilla dejando que la goma tire de ella.', 'Estírala del todo apretando el muslo, sin bloquearla de golpe.', '12-15 con cada pierna.'],
    ojo: 'Es pequeño y suave: enseña a la rodilla a estirarse del todo con fuerza.' });
  def('abduccionLado', { nombre: 'Elevación lateral de pierna', cat: 'rodilla', props: ['mat'], musc: 'Glúteo medio (estabiliza la rodilla)', tempo: 3, rodilla: 'ok', espalda: 'ok',
    A: DE_LADO, B: P(DE_LADO, { th1: 112, sh1: 112 }),
    pasos: ['Tumbado de lado, la pierna de abajo un poco doblada para estar estable.', 'Sube la pierna de arriba estirada, con el talón un poco por detrás.', 'Baja despacio sin dejar caer la cadera hacia atrás.', '10-12 por lado. Con la goma en las rodillas, más difícil.'],
    ojo: 'Un glúteo fuerte hace que la rodilla no se vaya hacia dentro.' });
  def('equilibrioApoyo', { nombre: 'Equilibrio con apoyo', cat: 'rodilla', props: ['paredDer'], musc: 'Equilibrio, tobillo, rodilla', tempo: 5, modo: 'hold', rodilla: 'ok', espalda: 'ok',
    A: P(DE_PIE, { w1: [140, 66], w2: [138, 68], b1: 1, b2: 1 }), B: P(DE_PIE, { w1: [140, 66], w2: [138, 68], b1: 1, b2: 1, th2: 30, sh2: -50 }),
    pasos: ['De pie, una mano rozando la pared o una silla.', 'Levanta un pie del suelo y aguanta.', '20-30 segundos con cada pierna.', 'Cuando sea fácil, suelta la mano (sin alejarla).'],
    ojo: 'La rodilla de apoyo un pelín flexionada, no bloqueada.' });
  // Piernas sin hundir la rodilla
  def('sentarseAlta', { nombre: 'Levantarse de una silla alta', cat: 'pared', props: ['silla', 'cojin'], cojinX: 74, musc: 'Piernas y glúteos', tempo: 3, rodilla: 'ok', espalda: 'ok', arco: 'verde',
    A: P(SENTADO, { H: [82, 88], ua1: 78, fa1: 86, ua2: 76, fa2: 84 }), B: { H: [100, 71], t: 0, ua1: 78, fa1: 86, ua2: 76, fa2: 84, a1: [106, 121], a2: [103, 121], k1: -1, k2: -1 },
    pasos: ['Silla firme con un cojín grueso encima: cuanto más alta, más fácil para la rodilla.', 'Pies a la anchura de la cadera, un poco por detrás de las rodillas.', 'Inclínate y levántate empujando por igual con las dos piernas.', 'Siéntate despacio. 8-12 veces.'],
    ojo: 'El primer escalón de las piernas. Cuando sea fácil, quita el cojín.' });
  def('sentarseLento', { nombre: 'Sentarse a cámara lenta', cat: 'pared', props: ['silla'], musc: 'Piernas, glúteos (control)', tempo: 5, rodilla: 'ok', espalda: 'ok', arco: 'verde',
    A: E.sentarseLevantarse.B, B: E.sentarseLevantarse.A,
    pasos: ['De pie delante de la silla.', 'Siéntate contando hasta 4, sin dejarte caer.', 'Levántate a ritmo normal.', '8-10 veces.'],
    ojo: 'La bajada lenta es la que más fortalece y la que más protege la rodilla.' });
  def('sentadillaParedAlta', { nombre: 'Sentadilla alta en pared', cat: 'estatico', props: ['paredIzq'], musc: 'Cuádriceps y glúteos', tempo: 5, modo: 'hold', rodilla: 'ok', espalda: 'ok', arco: 'verde',
    A: P(DE_PIE, { H: [74, 70], ua1: 0, fa1: 0, ua2: 0, fa2: 0, th1: 6, sh1: 0, th2: 6, sh2: 0 }), B: P(DE_PIE, { H: [76, 80], ua1: 0, fa1: 0, ua2: 0, fa2: 0, a1: [94, 121], a2: [92, 121], k1: -1, k2: -1, th1: null, sh1: null, th2: null, sh2: null }),
    pasos: ['Espalda apoyada en la pared, pies un paso por delante.', 'Desliza la espalda hacia abajo solo un poco: lo justo para notar los muslos.', 'Mantén 20-30 segundos.', 'Si la rodilla protesta, sube un poco más.'],
    ojo: 'Nunca hasta muslos paralelos: con el menisco, mejor alto que heroico.' });
  // Gomas
  def('remoGomaSentado', { nombre: 'Remo con goma sentado', cat: 'goma', props: ['silla', 'anclaje'], musc: 'Espalda alta, postura', tempo: 3, rodilla: 'ok', espalda: 'ok',
    A: P(SENTADO, { t: 0, w1: [128, 62], w2: [126, 64], b1: 1, b2: 1 }), B: P(SENTADO, { t: 0, w1: [96, 70], w2: [94, 72], b1: -1, b2: -1 }),
    pasos: ['Sentado, la goma atada a algo firme delante a la altura del pecho.', 'Tira llevando los codos hacia atrás y juntando los omóplatos.', 'Vuelve despacio. 12-15 veces.'],
    ojo: 'Espalda alta, hombros lejos de las orejas. El tronco no se balancea.' });
  def('pressGomaPecho', { nombre: 'Press de pecho con goma', cat: 'goma', props: ['anclajeIzq'], musc: 'Pecho, hombros, tríceps', tempo: 3, rodilla: 'ok', espalda: 'ok',
    A: P(DE_PIE, { w1: [110, 54], w2: [108, 56], b1: -1, b2: -1, a1: [112, 121], a2: [88, 121] }), B: P(DE_PIE, { w1: [138, 52], w2: [136, 54], b1: 1, b2: 1, a1: [112, 121], a2: [88, 121] }),
    pasos: ['De espaldas al anclaje, un pie un poco adelantado, la goma por debajo de los brazos.', 'Empuja hacia delante hasta estirar los brazos.', 'Vuelve despacio. 12-15 veces.'],
    ojo: 'Abdomen firme: no arquees la zona lumbar al empujar.' });
  def('jalonGoma', { nombre: 'Jalón con goma', cat: 'goma', props: ['silla', 'anclajeAlto'], musc: 'Dorsales, espalda', tempo: 3, rodilla: 'ok', espalda: 'ok',
    A: P(SENTADO, { t: 0, ua1: 172, fa1: 176, ua2: 170, fa2: 174 }), B: P(SENTADO, { t: 0, w1: [96, 46], w2: [94, 48], b1: -1, b2: -1 }),
    pasos: ['Sentado bajo una goma atada en alto (parte de arriba de una puerta con anclaje).', 'Tira hacia abajo llevando los codos a los costados.', 'Sube despacio. 12-15 veces.'],
    ojo: 'Pecho alto, sin echar el tronco hacia atrás.' });
  def('curlGoma', { nombre: 'Curl de bíceps con goma', cat: 'goma', props: ['goma'], musc: 'Bíceps, agarre', tempo: 2.6, rodilla: 'ok', espalda: 'ok', A: E.curlBiceps.A, B: E.curlBiceps.B,
    pasos: ['De pie, pisando la goma con los dos pies.', 'Dobla los codos subiendo las manos sin mover los hombros.', 'Baja despacio. 12-15 veces.'], ojo: 'Los codos pegados al cuerpo.' });
  def('puenteGoma', { nombre: 'Puente con goma en las rodillas', cat: 'core', props: ['mat'], musc: 'Glúteos (y rodillas alineadas)', tempo: 3.2, rodilla: 'ok', espalda: 'ok', A: E.puente.A, B: E.puente.B,
    pasos: ['Boca arriba, rodillas dobladas y la goma corta justo por encima de las rodillas.', 'Empuja un poco las rodillas hacia fuera contra la goma.', 'Sube la cadera apretando glúteos, aguanta 2 segundos y baja.', '12-15 veces.'], ojo: 'Las rodillas no se cierran: la goma te lo recuerda.' });
  def('flexionesEncimera', { nombre: 'Flexiones en la encimera', cat: 'pared', props: ['encimera'], musc: 'Pecho, hombros, tríceps', tempo: 3, rodilla: 'ok', espalda: 'ok',
    A: { H: [92, 82], t: 46, w1: [146, 72], w2: [144, 74], b1: 1, b2: 1, a1: [64, 121], a2: [62, 121] }, B: { H: [98, 90], t: 58, w1: [146, 72], w2: [144, 74], b1: 1, b2: 1, a1: [64, 121], a2: [62, 121] },
    pasos: ['Manos en el borde de la encimera o de una mesa firme.', 'Cuerpo recto de cabeza a talones.', 'Baja el pecho hacia el borde y empuja.', '8-12 veces.'], ojo: 'El siguiente paso después de la pared.' });
  // Espalda amable
  def('birdDogPie', { nombre: 'Bird-dog de pie', cat: 'core', props: ['paredDer'], musc: 'Glúteos, espalda (sin arrodillarse)', tempo: 3.4, rodilla: 'ok', espalda: 'ok',
    A: { H: [102, 74], t: 24, w1: [146, 54], w2: [144, 56], b1: 1, b2: 1, a1: [104, 121], a2: [100, 121] }, B: { H: [102, 74], t: 24, w1: [146, 54], w2: [144, 56], b1: 1, b2: 1, a1: [104, 121], th2: -70, sh2: -76 },
    pasos: ['Manos en la pared, cuerpo un poco inclinado y espalda recta.', 'Lleva una pierna estirada hacia atrás sin arquear la espalda.', 'Aguanta 3 segundos y vuelve. 8 por pierna.'], ojo: 'La versión sin rodillas en el suelo del bird-dog.' });
  def('relajacion9090', { nombre: 'Descanso con piernas en la silla', cat: 'movilidad', props: ['mat', 'sillaDer'], musc: 'Descarga la zona lumbar', tempo: 6, modo: 'hold', rodilla: 'ok', espalda: 'ok',
    A: P(TUMBADO, { th1: 180, sh1: 90, th2: 178, sh2: 92, ft1: 180, ft2: 182 }),
    pasos: ['Tumbado boca arriba con las pantorrillas apoyadas en el asiento de una silla.', 'Caderas y rodillas en ángulo recto.', 'Respira lento: 4 segundos dentro, 6 fuera.', '1-3 minutos.'],
    ojo: 'La postura que más descansa un disco cargado. También para los días malos.' });
  def('esfinge', { nombre: 'Esfinge (si alivia)', cat: 'movilidad', props: ['mat'], musc: 'Extensión suave de la zona lumbar', tempo: 6, modo: 'hold', rodilla: 'ok', espalda: 'cuidado',
    A: { H: [84, 117], t: 90, hn: 90, ua1: 180, fa1: 90, ua2: 180, fa2: 92, th1: -90, sh1: -90, th2: -90, sh2: -90, ft1: 0, ft2: 0 },
    B: { H: [84, 117], t: 62, hn: 70, w1: [112, 121], w2: [110, 121], b1: 1, b2: 1, th1: -90, sh1: -90, th2: -90, sh2: -90, ft1: 0, ft2: 0 },
    pasos: ['Boca abajo, apóyate en los antebrazos con los codos bajo los hombros.', 'Deja la zona lumbar relajada, la cadera en el suelo.', 'Mantén 20-30 segundos respirando.', 'Solo si te alivia o el dolor se concentra en la espalda.'],
    ojo: 'Si el dolor baja por la pierna o aumenta, para: no es para ti ahora.' });
  def('extensionDePie', { nombre: 'Extensión de pie (pausa del sentado)', cat: 'movilidad', props: [], musc: 'Zona lumbar (contrarresta estar sentado)', tempo: 3, rodilla: 'ok', espalda: 'cuidado',
    A: P(DE_PIE, { w1: [94, 74], w2: [92, 76], b1: -1, b2: -1 }), B: P(DE_PIE, { t: -14, hn: 6, w1: [92, 76], w2: [90, 78], b1: -1, b2: -1 }),
    pasos: ['De pie, manos en la parte baja de la espalda.', 'Echa el tronco suavemente hacia atrás, sin forzar.', 'Vuelve. 5-8 veces.'],
    ojo: 'Pequeño y cómodo. Si molesta o baja a la pierna, no lo hagas.' });
  def('rotacionSuave', { nombre: 'Balanceo suave de rodillas', cat: 'movilidad', props: ['mat'], musc: 'Movilidad lumbar suave', tempo: 4, rodilla: 'ok', espalda: 'ok',
    A: TUMBADO_RODILLAS, B: P(TUMBADO_RODILLAS, { a1: [132, 118], a2: [129, 119] }),
    pasos: ['Boca arriba, rodillas dobladas y juntas, pies en el suelo.', 'Deja caer las rodillas un poco hacia un lado y luego al otro.', 'Pequeño y lento. 10 por lado.'], ojo: 'Solo hasta donde sea cómodo.' });
  def('flexorDePie', { nombre: 'Flexor de cadera de pie', cat: 'movilidad', props: ['paredDer'], musc: 'Parte delantera de la cadera', tempo: 5, modo: 'hold', rodilla: 'ok', espalda: 'ok',
    A: { H: [96, 70], t: 0, w1: [140, 66], w2: [138, 68], b1: 1, b2: 1, a1: [118, 121], a2: [70, 121], k1: -1 }, B: { H: [99, 73], t: -3, w1: [140, 66], w2: [138, 68], b1: 1, b2: 1, a1: [118, 121], a2: [70, 121], k1: -1 },
    pasos: ['De pie, un paso corto hacia atrás con una pierna, mano en la pared.', 'Aprieta el glúteo de la pierna de atrás y mete un poco la pelvis.', 'Notarás estirar la parte delantera de la cadera. 30 segundos por lado.'],
    ojo: 'Sustituye al estiramiento de rodillas en el suelo: tu menisco lo agradece.' });
  def('marchaSentado', { nombre: 'Marcha sentado', cat: 'cardio', props: ['silla'], musc: 'Cardio suave sin carga', tempo: 1.2, rodilla: 'ok', espalda: 'ok',
    A: P(SENTADO, { t: 0, ua1: -25, fa1: 20, ua2: 30, fa2: 70, a1: null, th1: 110, sh1: 8 }), B: P(SENTADO, { t: 0, ua1: 30, fa1: 70, ua2: -25, fa2: 20, a2: null, th2: 110, sh2: 8 }),
    pasos: ['Sentado al borde de la silla, espalda recta.', 'Levanta una rodilla y luego la otra, moviendo los brazos.', '1-2 minutos a ritmo vivo.'], ojo: 'Cardio para los días de rodilla o espalda sensibles.' });

  /* ---------------- banderas de seguridad en los de siempre ---------------- */
  const flag = (id, o) => { if (E[id]) Object.assign(E[id], o); };
  ['gato', 'birdDog', 'planchaRod', 'planchaLatRod'].forEach(id => flag(id, { rodilla: 'cuidado', nota: 'Con un cojín grueso bajo las rodillas.' }));
  flag('nino', { rodilla: 'evitar', arco: 'rojo', nota: 'Dobla mucho la rodilla y obliga a arrodillarse. Mejor: descanso con piernas en la silla.' });
  flag('zancada', { rodilla: 'evitar', arco: 'rojo', nota: 'Carga mucho la rodilla doblada. Mejor: levantarse de la silla.' });
  flag('goblet', { rodilla: 'evitar', espalda: 'cuidado', arco: 'rojo', nota: 'Sentadilla profunda con peso: no por ahora.' });
  flag('talones', { rodilla: 'evitar', arco: 'rojo', nota: 'Dobla la rodilla del todo y con ritmo. Mejor: marcha.' });
  flag('sentadillaPared', { rodilla: 'cuidado', arco: 'rojo', nota: 'La versión profunda carga mucho el menisco. Usa la sentadilla alta.' });
  flag('subirEscalon', { rodilla: 'cuidado', arco: 'verde', nota: 'Solo escalón bajo y al final del árbol de piernas.' });
  flag('rodillasAltas', { rodilla: 'cuidado' });
  flag('flexorCadera', { rodilla: 'cuidado', nota: 'Hay que arrodillarse: mejor la versión de pie.' });
  flag('rodillasPecho', { espalda: 'cuidado', nota: 'Flexión lumbar: si tienes la espalda sensible, mejor el balanceo suave.' });
  flag('pesoMuerto', { espalda: 'evitar', nota: 'Con la protrusión, mejor el puente. Quizá más adelante, con un fisio delante.' });
  flag('bisagra', { espalda: 'cuidado' });
  flag('pressHombro', { espalda: 'cuidado' });
  flag('isquiosToalla', { espalda: 'cuidado', nota: 'Si notas hormigueo o tirón en la pierna, afloja.' });
  Object.values(E).forEach(e => { e.rodilla = e.rodilla || 'ok'; e.espalda = e.espalda || 'ok'; });
  LS.CATEGORIAS = { core: 'Core y espalda', rodilla: 'Rodilla', pared: 'Pared y silla', goma: 'Con gomas', estatico: 'Estáticos', movilidad: 'Movilidad', cardio: 'Cardio suave', peso: 'Con mancuernas' };
  // alternativas para los días ámbar
  LS.ALT_RODILLA = { birdDog: 'birdDogPie', gato: 'rotacionSuave', planchaRod: 'planchaPared', planchaLatRod: 'planchaPared', sentadillaParedAlta: 'cuadToalla', sentarseLevantarse: 'sentarseAlta', sentarseLento: 'sentarseAlta', subirEscalon: 'sentarseAlta', marcha: 'marchaSentado', escaladorPared: 'marchaSentado', equilibrioApoyo: 'cuadToalla', extRodillaGoma: 'arcoCorto', flexorCadera: 'flexorDePie', nino: 'relajacion9090' };
  LS.ALT_ESPALDA = { esfinge: 'relajacion9090', extensionDePie: 'relajacion9090', isquiosToalla: 'relajacion9090', curlUp: 'deadBug', planchaLatRod: 'planchaPared', rodillasPecho: 'rotacionSuave', remo: 'remoGomaSentado' };

  /* ---------------- árbol de talentos ---------------- */
  LS.TALENTOS = {
    rodilla: { n: 'Rodilla', e: '🦵', l: ['cuadToalla', 'arcoCorto', 'elevPiernaRecta', 'extRodillaSentado', 'extRodillaGoma'] },
    piernas: { n: 'Piernas', e: '🪑', l: ['sentarseAlta', 'sentarseLevantarse', 'sentarseLento', 'sentadillaParedAlta', 'subirEscalon'] },
    cadera: { n: 'Cadera', e: '🍑', l: ['puente', 'puenteGoma', 'abduccionLado', 'puenteUna'] },
    empuje: { n: 'Empuje', e: '🛡️', l: ['flexionesPared', 'pressGomaPecho', 'flexionesEncimera'] },
    tiron: { n: 'Tirón', e: '🏹', l: ['remoGomaSentado', 'jalonGoma'] },
    core: { n: 'Núcleo', e: '⚙️', l: ['deadBug', 'birdDogPie', 'birdDog', 'planchaLatRod', 'planchaLat'] }
  };

  /* ---------------- sesiones ---------------- */
  const it = (id, seg, rep, series) => ({ id, seg, rep: rep || '', series: series || 1 });
  const sl = (slot, seg, rep) => ({ slot, seg, rep: rep || '', series: 1 });
  const S = (id, o) => { const i = LS.SESIONES.findIndex(x => x.id === id); if (i >= 0) LS.SESIONES[i] = Object.assign({ id }, o); else LS.SESIONES.push(Object.assign({ id }, o)); };
  S('diez', { nombre: 'Botón de 10 minutos', xp: 30, minutos: 10, tipo: 'Espalda', para: 'Cada día. El mínimo innegociable: los «tres grandes» de McGill y descanso.', ej: [
    it('gato', 50, '8 lentos · con cojín'), sl('core', 75, '5 por lado, 8 s'), it('deadBug', 60, '6 por lado'), sl('cadera', 60, '12'),
    it('planchaLatRod', 45, '3 × 10 s, lado derecho'), it('planchaLatRod', 45, '3 × 10 s, lado izquierdo'), it('curlUp', 60, '5 × 8 s'), it('relajacion9090', 60, 'respira')] });
  S('rodilla', { nombre: 'Taller de la rodilla', xp: 40, minutos: 13, tipo: 'Rodilla', para: '2-3 días por semana. La base para que el menisco se calle.', ej: [
    it('marchaSentado', 60, '1 min'), it('cuadToalla', 60, '10 × 5 s'), it('arcoCorto', 60, '12 por pierna'), it('elevPiernaRecta', 75, '10 por pierna'),
    it('extRodillaSentado', 60, '12 por pierna'), it('abduccionLado', 75, '10 por lado'), sl('cadera', 60, '12'), it('extRodillaGoma', 60, '12 por pierna'), it('equilibrioApoyo', 60, '20 s por pierna')] });
  S('pared', { nombre: 'Fuerza: pared y silla', xp: 45, minutos: 18, tipo: 'Fuerza', para: '1-2 días por semana. Sin material.', ej: [
    it('marcha', 90, '1 min 30 s'), sl('piernas', 60, '10'), sl('empuje', 60, '12'), it('sentadillaParedAlta', 40, '25 s'), it('elevacionTalones', 45, '15'),
    it('planchaPared', 40, '30 s'), sl('cadera', 60, '12'), it('birdDogPie', 60, '8 por pierna'), sl('piernas', 60, '10'), sl('empuje', 60, '12'), it('flexorDePie', 60, '30 s por lado'), it('relajacion9090', 45, 'respira')] });
  S('gomas', { nombre: 'Fuerza con gomas', xp: 55, minutos: 22, tipo: 'Fuerza', para: '2 días por semana desde el Acto II. Todo el cuerpo, sin cargar la rodilla.', ej: [
    it('marcha', 90, '1 min 30 s'), sl('piernas', 60, '10'), sl('tiron', 60, '12'), sl('empuje', 60, '12'), sl('cadera', 60, '12'), it('jalonGoma', 60, '12'),
    sl('piernas', 60, '10'), sl('tiron', 60, '12'), sl('empuje', 60, '12'), it('curlGoma', 50, '12'), it('extRodillaGoma', 60, '12 por pierna'),
    it('planchaLatRod', 40, '3 × 10 s derecho'), it('planchaLatRod', 40, '3 × 10 s izquierdo'), it('relajacion9090', 45, 'respira')] });
  S('cardio', { nombre: 'Cardio suave en casa', xp: 45, minutos: 15, tipo: 'Cardio', para: '1-2 días por semana. Cero saltos, cero giros con el pie plantado.', ej: [
    it('marcha', 120, '2 min suave'), it('boxeo', 40, '40 s'), it('marchaSentado', 60, '1 min'), it('escaladorPared', 30, '30 s'), it('elevacionTalones', 40, '40 s'),
    it('marcha', 60, 'recupera'), it('boxeo', 40, '40 s'), it('marchaSentado', 60, '1 min'), it('escaladorPared', 30, '30 s'), it('marcha', 90, 'vuelta a la calma'), it('flexorDePie', 60, '30 s por lado')] });
  S('iso', { nombre: 'Estáticos (isométricos)', xp: 40, minutos: 12, tipo: 'Fuerza', para: '1 día por semana. Fuerza sin movimiento: amable con espalda y rodilla.', ej: [
    it('marcha', 60, '1 min'), it('sentadillaParedAlta', 35, '25 s'), it('planchaPared', 35, '30 s'), it('puente', 40, 'sube y aguanta 30 s'), it('planchaLatRod', 30, '20 s derecho'),
    it('planchaLatRod', 30, '20 s izquierdo'), it('cuadToalla', 60, '10 × 5 s'), it('birdDogPie', 50, '3 × 10 s por pierna'), it('curlUp', 50, '4 × 10 s'), it('relajacion9090', 45, 'respira')] });
  S('movilidad', { nombre: 'Movilidad y descanso activo', xp: 25, minutos: 9, tipo: 'Movilidad', para: 'Días de descanso, de espalda cargada o después de mucho rato sentado.', ej: [
    it('gato', 60, '10 lentos · con cojín'), it('rotacionSuave', 60, '10 por lado'), it('flexorDePie', 60, '30 s por lado'), it('isquiosToalla', 75, '30 s por pierna'),
    it('esfinge', 45, '2 × 20 s, solo si alivia'), it('relajacion9090', 90, 'respira')] });
  S('pesas', { nombre: 'Fuerza con mancuernas', xp: 60, minutos: 24, tipo: 'Fuerza', para: 'Opcional, en el Acto III si tienes mancuernas. Ligero y con técnica.', mancuernas: 1, ej: [
    it('marcha', 90, '1 min 30 s'), it('sentarseLevantarse', 60, '10 con una mancuerna al pecho'), it('remo', 60, '10 lado derecho'), it('remo', 60, '10 lado izquierdo'), it('pressSuelo', 60, '12'),
    sl('cadera', 60, '12'), it('curlBiceps', 45, '12'), it('farmer', 45, '40 s'), it('planchaLatRod', 50, '3 × 10 s por lado'), it('relajacion9090', 45, 'respira')] });
  S('rescateRodilla', { nombre: 'Rescate: rodilla gruñona', xp: 30, minutos: 12, tipo: 'Rescate', para: 'Para los días en rojo de rodilla. Todo sentado o tumbado.', rescate: 1, ej: [
    it('cuadToalla', 60, '10 × 5 s, suave'), it('remoGomaSentado', 60, '12'), it('jalonGoma', 60, '12'), it('curlGoma', 50, '12'), it('deadBug', 60, '6 por lado'),
    it('curlUp', 60, '5 × 8 s'), it('marchaSentado', 60, 'solo si no molesta'), it('relajacion9090', 90, 'respira')] });
  S('rescateEspalda', { nombre: 'Rescate: espalda cargada', xp: 25, minutos: 10, tipo: 'Rescate', para: 'Para los días en rojo de espalda. Descarga, movimiento suave y caminar un poco.', rescate: 1, ej: [
    it('relajacion9090', 120, '2 min respirando'), it('cuadToalla', 60, '10 × 5 s'), it('deadBug', 45, '4 por lado, muy suave'), it('extensionDePie', 45, 'solo si alivia'),
    it('marcha', 120, 'paseo tranquilo por casa'), it('relajacion9090', 60, 'respira')] });
  // ordenar como aparecen en la lista
  const orden = ['diez', 'rodilla', 'pared', 'gomas', 'cardio', 'cintaInt', 'iso', 'movilidad', 'rescateRodilla', 'rescateEspalda', 'pesas'];
  LS.SESIONES.sort((a, b) => orden.indexOf(a.id) - orden.indexOf(b.id));

  /* ---------------- la Campaña (12 semanas en tres actos) ---------------- */
  LS.ACTOS = [
    { n: 'Acto I · Cimientos', e: '🧱', d: 'Despertar la rodilla, sostener la espalda y caminar. Poco y cada día.', plan: { 1: 'rodilla', 2: 'pared', 3: 'rodilla', 4: 'cardio', 5: 'rodilla', 6: 'movilidad', 0: 'descanso' } },
    { n: 'Acto II · Las gomas', e: '🏹', d: 'Fuerza de todo el cuerpo con gomas, sin cargar la rodilla.', plan: { 1: 'gomas', 2: 'cardio', 3: 'rodilla', 4: 'gomas', 5: 'cintaInt', 6: 'movilidad', 0: 'descanso' } },
    { n: 'Acto III · El temple', e: '⚒️', d: 'Más volumen, intervalos suaves y las pruebas del gremio.', plan: { 1: 'gomas', 2: 'cintaInt', 3: 'rodilla', 4: 'gomas', 5: 'cardio', 6: 'iso', 0: 'movilidad' } }
  ];
  LS.planDia = function (fecha, cfg, parse) {
    const ini = (cfg.campana && cfg.campana.inicio) || cfg.inicio || fecha;
    const dias = Math.max(0, Math.round((parse(fecha) - parse(ini)) / 864e5));
    const semana = Math.floor(dias / 7) + 1, temporada = Math.floor((semana - 1) / 12) + 1, sem12 = ((semana - 1) % 12) + 1;
    const acto = Math.min(2, Math.floor((sem12 - 1) / 4)), A = LS.ACTOS[acto];
    let ses = A.plan[parse(fecha).getDay()];
    if (ses === 'gomas' && acto === 2 && parse(fecha).getDay() === 4 && cfg.mancuernas) ses = 'pesas';
    return { ses, acto, A, semana, sem12, temporada, descarga: sem12 % 4 === 0 };
  };

  /* ---------------- Pruebas del Gremio (cada 4 semanas) ---------------- */
  LS.PRUEBAS = [
    { id: 'silla30', st: 'Fuerza', e: '🪑', n: 'Levantarse de la silla en 30 s', u: 'veces', ej: 'sentarseLevantarse', c: 'Silla normal (o con cojín si hace falta, siempre la misma). Cuenta cuántas veces te levantas del todo en 30 segundos, brazos cruzados.', t: [6, 8, 10, 12, 14, 16, 18, 20] },
    { id: 'plancha', st: 'Núcleo', e: '⚙️', n: 'Plancha lateral sobre rodillas', u: 's', ej: 'planchaLatRod', c: 'Segundos aguantando con buena postura, del lado que más cuesta. Con cojín bajo la rodilla.', t: [10, 20, 30, 40, 50, 60, 75, 90] },
    { id: 'flex', st: 'Empuje', e: '🛡️', n: 'Flexiones en pared en 30 s', u: 'veces', ej: 'flexionesPared', c: 'Pies siempre a la misma distancia de la pared (por ejemplo, un paso largo).', t: [8, 12, 16, 20, 24, 28, 32, 36] },
    { id: 'equil', st: 'Equilibrio', e: '🦩', n: 'Equilibrio a una pierna', u: 's', ej: 'equilibrioApoyo', c: 'Mano cerca de la pared sin tocarla. Segundos con la pierna que peor va (máximo 60).', t: [5, 10, 15, 20, 30, 40, 50, 60] },
    { id: 'marcha2', st: 'Aguante', e: '🥾', n: 'Marcha de 2 minutos', u: 'pasos', ej: 'marcha', c: 'Marcha en el sitio 2 minutos subiendo la rodilla a media altura. Cuenta las veces que sube la rodilla derecha.', t: [40, 50, 60, 70, 80, 90, 100, 110] }
  ];
  LS.nivelPrueba = (p, v) => 1 + p.t.filter(x => v >= x).length;

  /* ---------------- hechizos de bolsillo ---------------- */
  LS.HECHIZOS = [
    { id: 'levanta', e: '🪑', n: 'Cinco levantadas', d: 'Levántate de la silla 5 veces, despacio, cada vez que te acuerdes.', ej: 'sentarseLevantarse' },
    { id: 'pausa', e: '⏸️', n: 'Pausa del sentado', d: 'Después de 45 minutos sentado: de pie, 5 extensiones suaves de espalda y 1 minuto caminando.', ej: 'extensionDePie' },
    { id: 'sofa', e: '🛋️', n: 'Rodilla en el sofá', d: '10 extensiones de rodilla sentado con cada pierna mientras ves algo.', ej: 'extRodillaSentado' },
    { id: 'pasillo', e: '🚶', n: 'Paseo del pasillo', d: '2 minutos caminando por casa o por la terraza.', ej: 'marcha' },
    { id: 'talones', e: '🍳', n: 'Talones en la cocina', d: '15 elevaciones de talones junto a la encimera mientras se hace la comida.', ej: 'elevacionTalones' },
    { id: 'respira', e: '🌬️', n: 'Respiración de la Comarca', d: 'Piernas en la silla, 6 respiraciones lentas: 4 segundos dentro, 6 fuera.', ej: 'relajacion9090' }
  ];
  LS.MAX_HECHIZOS = 6;

  /* ---------------- referencias y lecturas nuevas ---------------- */
  LS.TEMAS_LECTURA.rodilla = '🦵 Rodilla';
  LS.REFERENCIAS.push(
    { id: 'kise16', e: '🦵', tema: 'rodilla', t: 'Ejercicio o cirugía para el menisco degenerativo', org: 'Kise y col., BMJ', año: 2016, tipo: 'Ensayo clínico aleatorizado (140 personas, 2 años)', url: 'https://pubmed.ncbi.nlm.nih.gov/27440192/',
      res: 'Comparó 12 semanas de ejercicio supervisado con la cirugía artroscópica en adultos de 36 a 60 años con rotura degenerativa del menisco interno.',
      claves: ['A los dos años, la diferencia entre ejercicio y cirugía en la función de la rodilla fue mínima.', 'No hubo efectos adversos graves con el ejercicio.', 'Los autores animan a considerar el ejercicio supervisado como tratamiento.'] },
    { id: 'lopes19', e: '🏹', tema: 'musculo', t: 'Gomas elásticas frente a pesas', org: 'Lopes y col., SAGE Open Medicine', año: 2019, tipo: 'Revisión sistemática y metaanálisis', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6383082',
      res: 'Comparó entrenar con gomas y tubos elásticos con entrenar con máquinas y mancuernas.',
      claves: ['Las gomas consiguen ganancias de fuerza similares a las pesas.', 'Funcionan en perfiles de personas y programas muy distintos.', 'Son baratas, caben en un cajón y se pueden usar en la terraza.'] },
    { id: 'binm25', e: '⚖️', tema: 'peso', t: 'Fuerza mientras bajas de peso', org: 'Binmahfoz y col., BMJ Open Sport & Exercise Medicine', año: 2025, tipo: 'Revisión sistemática y metaanálisis (25 ensayos)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12406911/',
      res: 'Estudió qué pasa al añadir ejercicio de fuerza a una dieta para perder peso en adultos con sobrepeso u obesidad.',
      claves: ['La fuerza no cambia cuántos kilos pierdes.', 'Sí protege la masa libre de grasa (el músculo) durante la pérdida de peso.', 'Alrededor de una cuarta parte del peso que se pierde con dieta sola puede ser tejido magro.'] },
    { id: 'mgh-disco', e: '🧍', tema: 'espalda', t: 'Protocolo conservador de la hernia discal lumbar', org: 'Mass General Brigham Sports Medicine', año: 's. f.', tipo: 'Protocolo clínico de rehabilitación', url: 'https://www.massgeneral.org/assets/MGH/pdf/orthopaedics/sports-medicine/physical-therapy/rehabilitation-protocol-conservative-management-of-lumbar-spine-disc-displacement.pdf',
      res: 'Guía para el tratamiento sin cirugía de la hernia o protrusión discal lumbar en adultos de 25 a 55 años.',
      claves: ['Limitar el tiempo sentado y evitar las posturas que empeoran los síntomas, sobre todo la flexión.', 'Cardio de bajo impacto: caminar en cinta, elíptica y agua.', 'Fuerza del tronco y piernas en posturas neutras, progresando poco a poco.'] }
  );
  const L = LS.LECTURAS;
  const p = (id, e, tema, t, txt, prueba, doc) => { const r = LS.refPorId(doc); L.push({ id, e, tema, t, txt, prueba, doc, fuente: r ? [`${r.org} (${r.año})`, r.url] : null }); };
  p('ro1', '🦵', 'rodilla', 'El menisco se entrena', ['En un ensayo noruego, 140 personas de unos 50 años con el menisco desgastado hicieron 12 semanas de ejercicio o se operaron.', 'Dos años después, la rodilla funcionaba prácticamente igual en los dos grupos.', 'Por eso tu Forja tiene un Taller de la rodilla: es tratamiento, no un extra.'], 'Diferencia mínima entre ejercicio y cirugía a los 2 años.', 'kise16');
  p('ro2', '🚦', 'rodilla', 'La regla del semáforo', ['Durante el ejercicio, un dolor de 0 a 2 sobre 10 es verde: adelante.', 'De 3 a 5 es ámbar: aceptable si al día siguiente por la mañana ha vuelto a como estaba.', 'Más de 5, o si al día siguiente estás peor, es rojo: ese día toca la sesión de rescate y la siguiente vez, un escalón más fácil.', 'Doler un poco no es romperse. Lo que importa es la tendencia de las semanas.'], 'Verde 0-2, ámbar 3-5, rojo más de 5.', null);
  p('ro3', '🪑', 'rodilla', 'Por qué no hay zancadas', ['Las zancadas, las sentadillas profundas, arrodillarse y los giros con el pie plantado son lo que más aprieta un menisco desgastado.', 'Por eso tu Forja usa sillas altas, sentadillas cortas y extensiones de rodilla: el músculo trabaja igual de duro con la rodilla en un ángulo cómodo.', 'Con el tiempo, el árbol de talentos te irá acercando a movimientos más exigentes, siempre a tu ritmo.'], 'Músculo fuerte, rodilla en ángulo amable.', null);
  p('mu20', '🏹', 'musculo', 'Una goma vale (casi) una mancuerna', ['Una revisión de estudios comparó entrenar con gomas elásticas y con pesas.', 'La fuerza que se gana es parecida.', 'Las gomas, además, protegen las articulaciones al principio del movimiento y caben en un cajón.'], 'Ganancias de fuerza similares.', 'lopes19');
  p('pe20', '⚖️', 'peso', 'La fuerza protege lo que no quieres perder', ['Cuando se baja de peso con dieta, una parte de lo que se pierde es músculo.', 'Una revisión de 25 ensayos vio que añadir fuerza no cambia los kilos que bajas, pero protege el músculo.', 'Para tu rodilla y tu espalda, ese músculo es oro: menos peso y más fuerza a la vez.'], 'Protege la masa libre de grasa.', 'binm25');
  p('pe21', '🌍', 'peso', 'Los números de la OMS', ['La Organización Mundial de la Salud recomienda entre 150 y 300 minutos a la semana de actividad moderada, como caminar a buen ritmo.', 'Y fuerza dos o más días por semana.', 'Con tus paseos y dos sesiones de gomas ya estás ahí. Lo demás es premio.'], '150-300 min semanales y fuerza 2 días.', 'oms20');
  p('e20', '🪑', 'espalda', 'Sentado, el disco trabaja de más', ['Los protocolos de hospital para la protrusión discal piden limitar el tiempo sentado y evitar lo que empeora los síntomas, sobre todo doblarse hacia delante.', 'Por eso existen los hechizos de bolsillo: levantarte cada 45 minutos y moverte un poco.', 'Y por eso caminar en la cinta es uno de tus mejores ejercicios.'], 'Menos tiempo sentado, más pausas.', 'mgh-disco');
})();

/* ---------- Forja 3: versiones que rotan, sesiones nuevas y misiones ---------- */
(function () {
  const LS = window.LS;
  // o(): un hueco fijo con alternativas equivalentes que rotan cada semana (versiones A/B/C)
  const it = (id, seg, rep) => ({ id, seg, rep: rep || '', series: 1 });
  const o = (ids, seg, rep) => ({ id: ids[0], opts: ids.slice(1), seg, rep: rep || '', series: 1 });
  const sl = (slot, seg, rep) => ({ slot, seg, rep: rep || '', series: 1 });
  const S = (id, x) => { const i = LS.SESIONES.findIndex(s => s.id === id); const v = Object.assign({ id }, x); if (i >= 0) LS.SESIONES[i] = v; else LS.SESIONES.push(v); };
  const calenta = o(['marcha', 'marchaSentado', 'boxeo'], 90, '1 min 30 s');
  const calma = o(['relajacion9090', 'rotacionSuave'], 45, 'respira');
  S('diez', { nombre: 'Botón de 10 minutos', xp: 30, minutos: 10, tipo: 'Espalda', para: 'Cada día. El mínimo innegociable: los «tres grandes» de McGill y descanso.', ej: [
    o(['gato', 'rotacionSuave'], 50, '8 lentos'), sl('core', 75, '5 por lado, 8 s'), o(['deadBug', 'curlUp'], 60, '6 por lado'), sl('cadera', 60, '12'),
    it('planchaLatRod', 45, '3 × 10 s, lado derecho'), it('planchaLatRod', 45, '3 × 10 s, lado izquierdo'), o(['curlUp', 'deadBug'], 60, '5 × 8 s'), calma] });
  S('rodilla', { nombre: 'Taller de la rodilla', xp: 40, minutos: 13, tipo: 'Rodilla', para: '2-3 días por semana. La base para que el menisco se calle.', ej: [
    o(['marchaSentado', 'marcha'], 60, '1 min'), o(['cuadToalla', 'arcoCorto'], 60, '10 × 5 s'), sl('rodilla', 60, '12 por pierna'), o(['elevPiernaRecta', 'extRodillaSentado'], 75, '10 por pierna'),
    o(['extRodillaSentado', 'arcoCorto', 'elevPiernaRecta'], 60, '12 por pierna'), o(['abduccionLado', 'puenteGoma'], 75, '10 por lado'), sl('cadera', 60, '12'), o(['extRodillaGoma', 'sentarseAlta'], 60, '12'), o(['equilibrioApoyo', 'elevacionTalones'], 60, '20 s por pierna')] });
  S('pared', { nombre: 'Fuerza: pared y silla', xp: 45, minutos: 18, tipo: 'Fuerza', para: '1-2 días por semana. Sin material.', ej: [
    calenta, sl('piernas', 60, '10'), sl('empuje', 60, '12'), o(['sentadillaParedAlta', 'cuadToalla'], 40, '25 s'), o(['elevacionTalones', 'equilibrioApoyo'], 45, '15'),
    o(['planchaPared', 'planchaLatRod'], 40, '30 s'), sl('cadera', 60, '12'), sl('core', 60, '8 por lado'), sl('piernas', 60, '10'), sl('empuje', 60, '12'), o(['flexorDePie', 'isquiosToalla'], 60, '30 s por lado'), calma] });
  S('gomas', { nombre: 'Fuerza con gomas', xp: 55, minutos: 22, tipo: 'Fuerza', para: '2 días por semana desde el Acto II. Todo el cuerpo, sin cargar la rodilla.', ej: [
    calenta, sl('piernas', 60, '10'), sl('tiron', 60, '12'), sl('empuje', 60, '12'), sl('cadera', 60, '12'), o(['jalonGoma', 'remoGomaSentado'], 60, '12'),
    sl('piernas', 60, '10'), sl('tiron', 60, '12'), sl('empuje', 60, '12'), o(['curlGoma', 'abduccionLado'], 50, '12'), o(['extRodillaGoma', 'extRodillaSentado'], 60, '12 por pierna'),
    it('planchaLatRod', 40, '3 × 10 s derecho'), it('planchaLatRod', 40, '3 × 10 s izquierdo'), calma] });
  S('cardio', { nombre: 'Cardio suave en casa', xp: 45, minutos: 15, tipo: 'Cardio', para: '1-2 días por semana. Cero saltos, cero giros con el pie plantado.', ej: [
    it('marcha', 120, '2 min suave'), o(['boxeo', 'marchaSentado'], 40, '40 s'), o(['marchaSentado', 'elevacionTalones'], 60, '1 min'), o(['escaladorPared', 'boxeo'], 30, '30 s'), o(['elevacionTalones', 'marcha'], 40, '40 s'),
    it('marcha', 60, 'recupera'), o(['boxeo', 'escaladorPared'], 40, '40 s'), o(['marchaSentado', 'marcha'], 60, '1 min'), o(['escaladorPared', 'marchaSentado'], 30, '30 s'), it('marcha', 90, 'vuelta a la calma'), o(['flexorDePie', 'rotacionSuave'], 60, '30 s por lado')] });
  S('iso', { nombre: 'Estáticos (isométricos)', xp: 40, minutos: 12, tipo: 'Fuerza', para: '1 día por semana. Fuerza sin movimiento: amable con espalda y rodilla.', ej: [
    it('marcha', 60, '1 min'), o(['sentadillaParedAlta', 'cuadToalla'], 35, '25 s'), it('planchaPared', 35, '30 s'), it('puente', 40, 'sube y aguanta 30 s'), it('planchaLatRod', 30, '20 s derecho'),
    it('planchaLatRod', 30, '20 s izquierdo'), it('cuadToalla', 60, '10 × 5 s'), o(['birdDogPie', 'birdDog'], 50, '3 × 10 s por pierna'), o(['curlUp', 'deadBug'], 50, '4 × 10 s'), calma] });
  S('movilidad', { nombre: 'Movilidad y descanso activo', xp: 25, minutos: 9, tipo: 'Movilidad', para: 'Días de descanso, de espalda cargada o después de mucho rato sentado.', ej: [
    o(['gato', 'rotacionSuave'], 60, '10 lentos'), o(['rotacionSuave', 'gato'], 60, '10 por lado'), it('flexorDePie', 60, '30 s por lado'), it('isquiosToalla', 75, '30 s por pierna'),
    o(['esfinge', 'extensionDePie'], 45, '2 × 20 s, solo si alivia'), it('relajacion9090', 90, 'respira')] });
  S('terraza', { nombre: 'Ronda de la terraza', xp: 50, minutos: 20, tipo: 'Fuerza', para: 'Al aire libre, sin esterilla: barandilla, pared y una silla.', ej: [
    it('marcha', 180, '3 min paseando por la terraza'), sl('piernas', 60, '10'), sl('empuje', 60, '12 en la pared'), sl('tiron', 60, '12 con la goma en la barandilla'), o(['elevacionTalones', 'equilibrioApoyo'], 45, '15'),
    it('birdDogPie', 60, '8 por pierna'), it('equilibrioApoyo', 60, '20 s por pierna'), o(['extRodillaGoma', 'sentarseLento'], 60, '12'), sl('piernas', 60, '10'), it('flexorDePie', 60, '30 s por lado'), it('marcha', 120, '2 min suave')] });
  S('cintaFuerza', { nombre: 'Circuito cinta y gomas', xp: 60, minutos: 28, tipo: 'Fuerza', para: 'Caminar y fuerza alternados. Para los días con más ganas.', ej: [
    it('cinta', 240, '4 min suave'), sl('piernas', 60, '10'), it('cinta', 180, '3 min ritmo vivo'), sl('tiron', 60, '12'), it('cinta', 180, '3 min · pendiente 2 %'), sl('empuje', 60, '12'),
    it('cinta', 180, '3 min ritmo vivo'), sl('cadera', 60, '12'), it('cinta', 240, '4 min suave'), calma] });
  S('expres', { nombre: 'Exprés de 7 minutos', xp: 25, minutos: 7, tipo: 'Fuerza', para: 'Para los días sin tiempo: algo es muchísimo mejor que nada.', ej: [
    sl('piernas', 50, '10'), sl('empuje', 50, '10'), sl('core', 50, '6 por lado'), sl('cadera', 50, '12'), it('marchaSentado', 60, '1 min'), sl('tiron', 50, '12'), calma] });
  S('jefe', { nombre: 'Asalto al jefe', xp: 60, minutos: 20, tipo: 'Fuerza', para: 'Una vez por semana. Dos vueltas de circuito: le quita 40 de vida extra al jefe del Viaje.', jefe: 1, ej: [
    calenta, sl('piernas', 50, 'ronda 1 · 10'), sl('empuje', 50, 'ronda 1 · 12'), sl('tiron', 50, 'ronda 1 · 12'), sl('cadera', 50, 'ronda 1 · 12'), it('marchaSentado', 60, 'recupera'),
    sl('piernas', 50, 'ronda 2 · 10'), sl('empuje', 50, 'ronda 2 · 12'), sl('tiron', 50, 'ronda 2 · 12'), sl('cadera', 50, 'ronda 2 · 12'), sl('core', 60, 'golpe final'), calma] });
  const orden = ['diez', 'rodilla', 'pared', 'gomas', 'terraza', 'cintaFuerza', 'cardio', 'cintaInt', 'iso', 'movilidad', 'expres', 'jefe', 'rescateRodilla', 'rescateEspalda', 'pesas'];
  LS.SESIONES.sort((a, b) => orden.indexOf(a.id) - orden.indexOf(b.id));
  // en el Acto III, el sábado se alterna con la terraza
  LS.ACTOS[2].plan[6] = 'terraza';
  LS.ACTOS[1].plan[6] = 'movilidad';

  LS.MOTIVOS_ESTRELLA = { aprovecha: ['💪', 'Me aprovecha'], avanzo: ['📈', 'Noto que avanzo'], sienta: ['💚', 'Me sienta bien'] };

  /* misiones semanales de la Forja (3 por semana, +40 XP cada una) */
  LS.MISIONES_FORJA = [
    { id: 'fuerza3', e: '⚒️', t: '3 sesiones de fuerza', meta: 3 },
    { id: 'rodilla2', e: '🦵', t: '2 Talleres de la rodilla', meta: 2 },
    { id: 'hechizos10', e: '✨', t: '10 hechizos de bolsillo', meta: 10 },
    { id: 'armadura5', e: '🛡️', t: 'Anota la armadura 5 días', meta: 5 },
    { id: 'nuevo', e: '🧭', t: 'Prueba un ejercicio que nunca hayas hecho', meta: 1 },
    { id: 'propia', e: '📝', t: 'Haz una de tus sesiones propias', meta: 1 },
    { id: 'jefe', e: '⚔️', t: 'Asalto al jefe', meta: 1 },
    { id: 'estrellas3', e: '⭐', t: '3 sesiones con alguna de tus estrellas', meta: 3 },
    { id: 'gomas2', e: '🏹', t: '2 sesiones con gomas', meta: 2 },
    { id: 'diez5', e: '🔟', t: '5 Botones de 10 minutos', meta: 5 }
  ];
})();
