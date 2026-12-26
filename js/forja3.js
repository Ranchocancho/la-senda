/* La Senda · Forja 4: «Suelo amable», bajar y subir del suelo y más variedad.
   Pensado para dos personas con sobrepeso y menisco degenerativo (papá y Tania):
   todo tumbado, de lado, boca abajo, sentado o de pie con apoyo. Sin arrodillarse
   (salvo el paso de bajar/subir, con cojín), sin flexión profunda de rodilla, sin impacto.
   Base: ejercicio terapéutico para la rotura degenerativa de menisco (Kise et al., BMJ 2016)
   y el programa neuromuscular GLA:D; para el suelo, práctica por etapas («encadenamiento hacia atrás»). */
window.LS = window.LS || {};
(function () {
  const LS = window.LS, E = LS.EJERCICIOS, def = LS.defEj, { DE_PIE, TUMBADO_RODILLAS, SENTADO, P } = LS.POSES;
  const TUMBADO = { H: [104, 116], t: -90, ua1: 90, fa1: 90, ua2: 90, fa2: 90, th1: 90, sh1: 90, th2: 90, sh2: 90 };
  const DE_LADO = { H: [104, 113], t: -90, w1: [76, 110], b1: 1, ua2: 90, fa2: 90, th1: 90, sh1: 90, th2: 90, sh2: 90 };
  const LADO_DOBLADO = P(DE_LADO, { th1: 98, sh1: 82, th2: 96, sh2: 84 });
  const PRONO = { H: [80, 117], t: 90, hn: 0, ua1: 100, fa1: -80, ua2: 98, fa2: -82, th1: -90, sh1: -90, th2: -90, sh2: -90, ft1: 0, ft2: 0 };
  const APOYO = { w1: [140, 66], w2: [138, 68], b1: 1, b2: 1 };
  const ok = { rodilla: 'ok', espalda: 'ok' };

  /* ---------------- tumbado boca arriba ---------------- */
  def('bombeoTobillo', Object.assign({ nombre: 'Bombeo de tobillos', cat: 'suelo', props: ['mat'], musc: 'Gemelos y circulación (calentamiento)', tempo: 1.6,
    A: P(TUMBADO, { ft1: 155, ft2: 157 }), B: P(TUMBADO, { ft1: 215, ft2: 217 }),
    pasos: ['Tumbado boca arriba, piernas estiradas.', 'Lleva las puntas de los pies hacia ti y después estíralas como una bailarina.', 'Ritmo tranquilo, 20 veces.'],
    ojo: 'Sirve para calentar la rodilla sin cargarla. También vale sentado.' }, ok));
  def('basculaPelvis', Object.assign({ nombre: 'Basculación de pelvis', cat: 'suelo', props: ['mat'], musc: 'Abdomen profundo, movilidad lumbar', tempo: 3.2,
    A: P(TUMBADO_RODILLAS, { cv: 2 }), B: P(TUMBADO_RODILLAS, { cv: -3, H: [110, 117] }),
    pasos: ['Boca arriba, rodillas dobladas y pies apoyados.', 'Aplana la zona lumbar contra el suelo apretando suave el abdomen.', 'Suelta y deja un pequeño hueco bajo la espalda.', 'Lento, con la respiración: 10-15 veces.'],
    ojo: 'Movimiento pequeño: no levantes el culo del suelo.' }, ok));
  def('cojinRodillas', Object.assign({ nombre: 'Apretar un cojín entre las rodillas', cat: 'suelo', props: ['mat'], musc: 'Aductores (cara interna del muslo)', tempo: 5, modo: 'hold',
    A: TUMBADO_RODILLAS, B: P(TUMBADO_RODILLAS, { a1: [133, 121], a2: [132, 121] }),
    pasos: ['Boca arriba, rodillas dobladas, un cojín o una pelota entre las rodillas.', 'Apriétalo como si quisieras chafarlo.', 'Aguanta 6 segundos y suelta despacio.', '6-8 veces.'],
    ojo: 'Fuerza sin mover la rodilla: ideal en los días en que el menisco protesta.' }, ok));
  def('talonSuelo', Object.assign({ nombre: 'Clavar los talones', cat: 'suelo', props: ['mat'], musc: 'Isquiotibiales (parte trasera del muslo)', tempo: 5, modo: 'hold',
    A: TUMBADO_RODILLAS, B: P(TUMBADO_RODILLAS, { a1: [133, 121], a2: [130, 121], ft1: 100, ft2: 100 }),
    pasos: ['Boca arriba, rodillas dobladas a medio camino (no del todo).', 'Empuja los talones contra el suelo y hacia el culo, sin moverlos.', 'Notarás la parte de atrás del muslo trabajando. Aguanta 6 segundos.', '6-8 veces.'],
    ojo: 'Si da un calambre, estira la pierna y respira: baja la intensidad.' }, ok));
  def('deslizTalon', Object.assign({ nombre: 'Deslizar el talón', cat: 'suelo', props: ['mat'], musc: 'Movilidad de rodilla, isquios', tempo: 3.6,
    A: TUMBADO, B: P(TUMBADO, { a1: [130, 121], k1: -1, th1: null, sh1: null, ft1: 100 }),
    pasos: ['Boca arriba, piernas estiradas. Un trapo o un calcetín bajo el talón ayuda a deslizar.', 'Arrastra el talón hacia el culo doblando la rodilla.', 'Llega solo hasta donde notes la rodilla cómoda y vuelve a estirar.', '10 por pierna.'],
    ojo: 'No fuerces el final: el menisco agradece doblar hasta 90° y no más.', arco: 'verde' }, ok));
  def('puenteMarcha', Object.assign({ nombre: 'Puente con marcha', cat: 'suelo', nivel: 2, props: ['mat'], musc: 'Glúteos y estabilidad de la pelvis', tempo: 3,
    A: { H: [105, 97], t: -119, ua1: 90, fa1: 90, ua2: 90, fa2: 90, a1: [134, 121], a2: [131, 121], k1: -1, k2: -1, ft1: 95, ft2: 95 },
    B: { H: [105, 97], t: -119, ua1: 90, fa1: 90, ua2: 90, fa2: 90, th1: 122, sh1: 45, a2: [131, 121], k2: -1, ft2: 95 },
    pasos: ['Sube a la posición de puente: rodillas, cadera y hombros en línea.', 'Sin bajar la cadera, despega un pie unos centímetros.', 'Bájalo y despega el otro, como si caminaras despacio.', '6-8 por pierna.'],
    ojo: 'La cadera no cae hacia un lado. Si cae, vuelve al puente normal.' }, ok));
  def('anguloSuelo', Object.assign({ nombre: 'Ángel en el suelo', cat: 'suelo', props: ['mat'], musc: 'Hombros y parte alta de la espalda', tempo: 4,
    A: TUMBADO_RODILLAS, B: P(TUMBADO_RODILLAS, { ua1: -92, fa1: -92, ua2: -94, fa2: -94 }),
    pasos: ['Boca arriba, rodillas dobladas, brazos a los lados del cuerpo, en el suelo.', 'Desliza los brazos por el suelo hacia arriba, por encima de la cabeza, como haciendo un ángel en la nieve.', 'Vuelve despacio. 10 veces.'],
    ojo: 'Solo el recorrido que permitan los hombros, sin dolor.' }, ok));

  /* ---------------- tumbado de lado ---------------- */
  def('almeja', Object.assign({ nombre: 'Almeja', cat: 'suelo', props: ['mat'], musc: 'Glúteo medio (estabiliza la rodilla)', tempo: 3,
    A: LADO_DOBLADO, B: P(LADO_DOBLADO, { th1: 130, sh1: 57 }),
    pasos: ['Tumbado de lado, cabeza apoyada en el brazo, caderas y rodillas dobladas.', 'Con los pies juntos, abre la rodilla de arriba como una almeja.', 'Abre sin girar la cadera hacia atrás y baja despacio.', '12 por lado.'],
    ojo: 'De los mejores ejercicios para que la rodilla no se vaya hacia dentro al caminar.' }, ok));
  def('aductorLado', Object.assign({ nombre: 'Aductor tumbado de lado', cat: 'suelo', props: ['mat'], musc: 'Aductores (cara interna del muslo)', tempo: 3,
    A: P(DE_LADO, { th1: 60, sh1: 140, ft1: 200 }), B: P(DE_LADO, { th1: 60, sh1: 140, ft1: 200, th2: 100, sh2: 100 }),
    pasos: ['Tumbado de lado. Dobla la pierna de arriba y apoya ese pie en el suelo delante de la otra rodilla.', 'La pierna de abajo, estirada.', 'Sube la pierna de abajo un palmo y baja despacio.', '10 por lado.'],
    ojo: 'Movimiento corto. La pierna que sube, estirada y con la punta mirando al frente.' }, ok));
  def('planchaLatPared', Object.assign({ nombre: 'Plancha lateral en la pared', cat: 'estatico', props: ['paredDer'], musc: 'Oblicuos, glúteo medio (sin suelo)', tempo: 5, modo: 'hold',
    A: { H: [104, 72], t: 9, w1: [146, 50], b1: -1, ua2: 4, fa2: 8, th1: -9, sh1: -9, th2: -11, sh2: -11 }, B: { H: [108, 72], t: 15, w1: [146, 50], b1: -1, ua2: 4, fa2: 8, th1: -15, sh1: -15, th2: -17, sh2: -17 },
    pasos: ['De lado a la pared, a un paso de ella, apoya el antebrazo a la altura del hombro.', 'Pies juntos, cuerpo recto como una tabla.', 'Acerca un poco la cadera a la pared y aguanta 20-30 segundos.', 'Cambia de lado.'],
    ojo: 'La versión de pie de la plancha lateral: cero rodillas en el suelo.' }, ok));

  /* ---------------- boca abajo ---------------- */
  def('extCaderaProno', Object.assign({ nombre: 'Patada atrás boca abajo', cat: 'suelo', props: ['mat'], musc: 'Glúteo mayor', tempo: 3,
    A: PRONO, B: P(PRONO, { th1: -103, sh1: -103 }),
    pasos: ['Boca abajo, la frente apoyada en las manos o en una toalla.', 'Aprieta el glúteo y sube una pierna estirada un palmo.', 'Sin arquear la espalda: el movimiento es corto.', '10 por pierna.'],
    ojo: 'Si la zona lumbar se queja, pon un cojín bajo la barriga.', espalda: 'cuidado' }, { rodilla: 'ok' }));
  def('curlIsquioProno', Object.assign({ nombre: 'Curl de talón boca abajo', cat: 'suelo', props: ['mat'], musc: 'Isquiotibiales', tempo: 3,
    A: PRONO, B: P(PRONO, { sh1: 178, ft1: 90 }),
    pasos: ['Boca abajo, frente en las manos.', 'Dobla una rodilla llevando el talón hacia el culo hasta que la pierna quede vertical.', 'Baja en tres segundos.', '12 por pierna.'],
    ojo: 'Hasta la vertical y no más allá. Sin peso al principio.', arco: 'verde' }, ok));
  def('nadador', Object.assign({ nombre: 'Nadador alterno', cat: 'suelo', nivel: 2, props: ['mat'], musc: 'Espalda, glúteos y hombros', tempo: 3.4,
    A: P(PRONO, { ua1: 92, fa1: 92, ua2: 90, fa2: 90 }), B: P(PRONO, { ua1: 103, fa1: 103, ua2: 90, fa2: 90, th2: -101, sh2: -101 }),
    pasos: ['Boca abajo, brazos estirados hacia delante por el suelo.', 'Despega un brazo y la pierna contraria un par de dedos.', 'Aguanta 3 segundos, baja y cambia.', '6 por lado.'],
    ojo: 'Mira al suelo: el cuello sigue la línea de la espalda. Cojín bajo la barriga si hace falta.', espalda: 'cuidado' }, { rodilla: 'ok' }));

  /* ---------------- sentado ---------------- */
  def('gatoSilla', Object.assign({ nombre: 'Gato-camello sentado', cat: 'movilidad', props: ['silla'], musc: 'Columna, movilidad suave (sin arrodillarse)', tempo: 4,
    A: P(SENTADO, { cv: 8, hn: 35, t: 10, w1: [104, 92], w2: [101, 93], b1: 1, b2: 1 }), B: P(SENTADO, { cv: -6, hn: -20, t: 2, w1: [104, 92], w2: [101, 93], b1: 1, b2: 1 }),
    pasos: ['Sentado al borde de la silla, manos sobre las rodillas.', 'Redondea la espalda metiendo la barbilla.', 'Después saca pecho y mira un poco al frente.', 'Lento, con la respiración: 10 veces.'],
    ojo: 'El mismo efecto que el gato en el suelo, sin cargar las rodillas.' }, ok));
  def('cojinSilla', Object.assign({ nombre: 'Cojín entre las rodillas, sentado', cat: 'rodilla', props: ['silla'], musc: 'Aductores y cuádriceps', tempo: 5, modo: 'hold',
    A: P(SENTADO, { w1: [92, 86], w2: [90, 87], b1: 1, b2: 1 }), B: P(SENTADO, { w1: [92, 86], w2: [90, 87], b1: 1, b2: 1, a1: [107, 120] }),
    pasos: ['Sentado, rodillas a 90°, un cojín entre las rodillas.', 'Apriétalo 6 segundos sin aguantar la respiración.', 'Suelta despacio. 8 veces.'],
    ojo: 'Perfecto para hacerlo viendo la tele.' }, ok));

  /* ---------------- de pie con apoyo ---------------- */
  def('extCaderaPie', Object.assign({ nombre: 'Patada atrás de pie', cat: 'pared', props: ['paredDer'], musc: 'Glúteo mayor', tempo: 3,
    A: P(DE_PIE, Object.assign({ t: 6 }, APOYO)), B: P(DE_PIE, Object.assign({ t: 10, th2: -26, sh2: -26 }, APOYO)),
    pasos: ['De pie, manos apoyadas en la pared o en el respaldo de una silla.', 'Lleva una pierna estirada hacia atrás apretando el glúteo.', 'Sin arquear la espalda: el movimiento es corto.', '12 por pierna.'],
    ojo: 'La rodilla de apoyo, un pelín flexionada, nunca bloqueada.' }, ok));
  def('curlIsquioPie', Object.assign({ nombre: 'Talón al culo de pie', cat: 'pared', props: ['paredDer'], musc: 'Isquiotibiales', tempo: 3,
    A: P(DE_PIE, APOYO), B: P(DE_PIE, Object.assign({ th2: -4, sh2: -95, ft2: 0 }, APOYO)),
    pasos: ['De pie, manos en la pared.', 'Dobla una rodilla llevando el talón hacia atrás y arriba.', 'Las rodillas, una al lado de la otra. Baja despacio.', '12 por pierna.'],
    ojo: 'Hasta 90° es suficiente: no hace falta tocar el culo.', arco: 'verde' }, ok));
  def('equilibrioTandem', Object.assign({ nombre: 'Equilibrio en línea', cat: 'rodilla', props: ['paredDer'], musc: 'Equilibrio, tobillos, control de rodilla', tempo: 5, modo: 'hold',
    A: P(DE_PIE, Object.assign({ a1: [110, 121], a2: [98, 121] }, APOYO)), B: P(DE_PIE, { a1: [110, 121], a2: [98, 121], ua1: 30, fa1: 60, ua2: -30, fa2: -20 }),
    pasos: ['De pie junto a la pared, pon un pie justo delante del otro, como en una cuerda.', 'Mantén 20-30 segundos con una mano cerca de la pared.', 'Cuando sea fácil, suelta la mano. Cambia el pie de delante.'],
    ojo: 'El equilibrio protege la rodilla de los tropiezos. Siempre con algo cerca a lo que agarrarte.' }, ok));
  def('anguloPared', Object.assign({ nombre: 'Ángel en la pared', cat: 'pared', props: ['paredIzq'], musc: 'Hombros, postura', tempo: 4,
    A: { H: [74, 70], t: -2, ua1: -125, fa1: 178, ua2: -123, fa2: 176, a1: [88, 121], a2: [86, 121] }, B: { H: [74, 70], t: -2, ua1: -172, fa1: -176, ua2: -170, fa2: -174, a1: [88, 121], a2: [86, 121] },
    pasos: ['De espaldas a la pared, pies un palmo separados de ella.', 'Brazos en forma de cactus, tocando la pared si puedes.', 'Desliza los brazos hacia arriba y baja despacio.', '10 veces.'],
    ojo: 'Si los brazos no llegan a la pared, no pasa nada: hazlo en el aire.' }, ok));
  def('pasoAtras', Object.assign({ nombre: 'Paso atrás con brazos', cat: 'cardio', props: [], musc: 'Cardio suave, coordinación', tempo: 1.4,
    A: { H: [100, 70], t: 0, ua1: 4, fa1: 8, ua2: -4, fa2: 2, th1: 0, sh1: 0, th2: 0, sh2: 0 }, B: { H: [102, 72], t: 4, ua1: 160, fa1: 175, ua2: 158, fa2: 173, th1: 0, sh1: 0, th2: -22, sh2: -18, ft2: 60 },
    pasos: ['De pie. Lleva un pie hacia atrás tocando el suelo con la punta mientras subes los brazos.', 'Vuelve y cambia de pierna.', 'Ritmo vivo pero sin saltar: 40 segundos.'],
    ojo: 'Cardio sin impacto: los pies nunca despegan los dos a la vez.' }, ok));
  def('punosTecho', Object.assign({ nombre: 'Puñetazos al techo', cat: 'cardio', props: [], musc: 'Cardio, hombros', tempo: 1,
    A: { H: [100, 70], t: 0, ua1: 175, fa1: 178, w2: [104, 34], b2: -1, th1: 0, sh1: 0, th2: 0, sh2: 0 }, B: { H: [100, 70], t: 0, w1: [104, 34], b1: -1, ua2: 175, fa2: 178, th1: 0, sh1: 0, th2: 0, sh2: 0 },
    pasos: ['De pie (o sentado), rodillas un poco flexionadas.', 'Lanza puñetazos hacia el techo alternando los brazos.', '40 segundos a buen ritmo.'],
    ojo: 'Sube las pulsaciones sin tocar la rodilla: también vale sentado en una silla.' }, ok));

  /* ---------------- bajar y subir del suelo ---------------- */
  def('bajarSuelo', { nombre: 'Bajar al suelo con la silla', cat: 'suelo', props: ['silla2', 'cojin', 'mat'], cojinX: 92, musc: 'Técnica: bajar sin miedo y sin hacerse daño', tempo: 5, rodilla: 'cuidado', espalda: 'ok',
    A: { H: [104, 70], t: 8, w1: [134, 96], b1: 1, ua2: 10, fa2: 20, a1: [110, 121], a2: [98, 121] },
    B: { H: [100, 95], t: 4, w1: [134, 96], b1: 1, w2: [130, 97], b2: 1, a1: [124, 121], k1: -1, a2: [66, 121], k2: -1, ft2: 0 },
    pasos: ['Silla firme a tu lado y un cojín grueso en el suelo. Apoya una mano en el asiento.', 'Da un paso atrás largo y baja la rodilla de atrás hasta el cojín (la rodilla que no duele).', 'Apoya la otra rodilla y las manos: ya estás a cuatro patas.', 'Siéntate de lado sobre una cadera y túmbate de lado. Al revés para levantarte.'],
    ojo: 'Practica por etapas: la primera semana solo el paso 1 y 2. Si una rodilla duele, que baje primero la otra.', nota: 'Es el único momento en que la rodilla toca el suelo: siempre sobre cojín grueso.' });
  def('subirSuelo', { nombre: 'Levantarse del suelo con la silla', cat: 'suelo', props: ['silla2', 'cojin', 'mat'], cojinX: 92, musc: 'Técnica: levantarse con seguridad', tempo: 5, rodilla: 'cuidado', espalda: 'ok',
    A: { H: [100, 95], t: 4, w1: [134, 96], b1: 1, w2: [130, 97], b2: 1, a1: [124, 121], k1: -1, a2: [66, 121], k2: -1, ft2: 0 },
    B: { H: [104, 70], t: 8, w1: [134, 96], b1: 1, ua2: 10, fa2: 20, a1: [110, 121], a2: [98, 121] },
    pasos: ['Desde tumbado, rueda de lado y apóyate en el codo y luego en la mano.', 'Ponte a cuatro patas mirando a la silla, rodillas sobre el cojín.', 'Adelanta el pie de la pierna buena y apoya las dos manos en el asiento.', 'Empuja con la pierna de delante y con los brazos hasta ponerte de pie. Sin prisa.'],
    ojo: 'Levántate siempre con la pierna que menos molesta por delante. Si mareas, quédate un momento sentado en la silla.', nota: 'Saber levantarse del suelo con soltura es una de las mejores medidas de salud: se entrena como cualquier otra cosa.' });

  /* ---------------- contra la pared (v44) ---------------- */
  const SPA = E.sentadillaParedAlta, FP = E.flexionesPared;
  def('empujePared', Object.assign({ nombre: 'Empujar la pared (como un coche)', cat: 'pared', props: ['paredDer'], musc: 'Piernas, glúteos y abdomen (isométrico)', tempo: 5, modo: 'hold',
    A: { H: [96, 76], t: 34, w1: [148, 54], w2: [146, 56], b1: 1, b2: 1, a1: [112, 121], k1: -1, a2: [58, 121] }, B: { H: [98, 77], t: 38, w1: [148, 54], w2: [146, 56], b1: 1, b2: 1, a1: [112, 121], k1: -1, a2: [56, 121] },
    pasos: ['Manos en la pared a la altura de los hombros, un pie delante y el otro atrás, con la pierna de atrás estirada.', 'Empuja la pared con todo el cuerpo como si quisieras mover un coche: brazos firmes, abdomen apretado, empuja con la pierna de atrás.', 'Aguanta 10 segundos respirando y descansa 10.', '5 veces; a mitad, cambia el pie de delante.'],
    ojo: 'Fuerza sin mover las articulaciones: de lo más amable para rodilla y espalda.' }, ok));
  def('deslizPared', Object.assign({ nombre: 'Deslizar por la pared', cat: 'pared', props: ['paredIzq'], musc: 'Cuádriceps y glúteos', tempo: 4,
    A: SPA.A, B: SPA.B, arco: 'verde',
    pasos: ['Espalda apoyada en la pared, pies un paso por delante y separados como la cadera.', 'Baja deslizando la espalda por la pared hasta doblar un poco las rodillas.', 'Sube empujando el suelo. Lento, 10-12 veces.'],
    ojo: 'Poco recorrido: como si fueras a sentarte en un taburete alto. Las rodillas apuntan a los pies.' }, ok));
  def('sentadillaParedCojin', Object.assign({ nombre: 'Sentadilla alta en pared con cojín', cat: 'estatico', props: ['paredIzq'], musc: 'Cuádriceps, aductores y glúteos', tempo: 5, modo: 'hold', arco: 'verde',
    A: SPA.A, B: SPA.B,
    pasos: ['Como la sentadilla alta en la pared, con un cojín entre las rodillas.', 'Baja un poco, aprieta el cojín y aguanta 20-30 segundos.', 'Sube, descansa y repite 3 veces.'],
    ojo: 'Apretar el cojín ayuda a que las rodillas no se vayan hacia dentro.' }, ok));
  def('bisagraPared', Object.assign({ nombre: 'Bisagra tocando la pared', cat: 'pared', props: ['paredIzq'], musc: 'Glúteos e isquios; aprender a agacharse cuidando la espalda', tempo: 3.6,
    A: P(DE_PIE, { H: [82, 70], w1: [96, 70], w2: [94, 71], b1: -1, b2: -1 }), B: { H: [68, 76], t: 52, w1: [102, 86], w2: [100, 87], b1: -1, b2: -1, a1: [88, 121], a2: [86, 121], k1: -1, k2: -1 },
    pasos: ['De espaldas a la pared, a un pie de distancia. Manos en los muslos.', 'Lleva el culo hacia atrás hasta tocar la pared, con la espalda recta y las rodillas un poco flexionadas.', 'Vuelve arriba apretando los glúteos.', 'Cuando sea fácil, da medio paso más lejos de la pared. 10-12 veces.'],
    ojo: 'Es el gesto para coger cosas del suelo sin cargar la zona lumbar.' }, ok));
  def('rodillaPared', Object.assign({ nombre: 'Rodilla contra la pared', cat: 'pared', props: ['paredDer'], musc: 'Flexores de cadera, abdomen y equilibrio', tempo: 5, modo: 'hold',
    A: P(DE_PIE, { H: [120, 70], w1: [148, 50], w2: [146, 52], b1: 1, b2: 1 }), B: P(DE_PIE, { H: [120, 70], w1: [148, 50], w2: [146, 52], b1: 1, b2: 1, th1: 88, sh1: 2 }),
    pasos: ['De cara a la pared, a un palmo largo. Manos apoyadas.', 'Sube una rodilla hasta la altura de la cadera y empuja la pared con ella.', 'Aguanta 10 segundos con la espalda recta. La pierna de apoyo trabaja el equilibrio.', '5 por pierna.'],
    ojo: 'La rodilla que empuja no carga peso: es fuerza sin castigar el menisco.' }, ok));
  def('deadBugPared', Object.assign({ nombre: 'Dead bug empujando la pared', cat: 'core', props: ['mat', 'paredIzq'], musc: 'Abdomen profundo (protege la zona lumbar)', tempo: 4,
    A: { H: [112, 116], t: -90, hn: 0, w1: [63, 104], w2: [63, 106], b1: 1, b2: 1, th1: 180, sh1: 90, th2: 178, sh2: 88 },
    B: { H: [112, 116], t: -90, hn: 0, w1: [63, 104], w2: [63, 106], b1: 1, b2: 1, th1: 104, sh1: 100, th2: 178, sh2: 88 },
    pasos: ['Boca arriba con la cabeza cerca de la pared. Brazos por encima de la cabeza, palmas empujando la pared.', 'Rodillas en el aire dobladas a 90°, como una mesa.', 'Sin dejar de empujar la pared, estira una pierna hacia el suelo y vuelve.', '6 por pierna, lento.'],
    ojo: 'Empujar la pared enciende el abdomen y la zona lumbar se queda pegada al suelo.' }, ok));
  def('puentePared', Object.assign({ nombre: 'Puente con los pies en la pared', cat: 'suelo', props: ['mat', 'paredDer'], musc: 'Glúteos e isquiotibiales', tempo: 3,
    A: { H: [104, 116], t: -90, ua1: 90, fa1: 90, ua2: 90, fa2: 90, a1: [148, 92], a2: [148, 95], k1: -1, k2: -1, ft1: 180, ft2: 180 },
    B: { H: [110, 104], t: -105, ua1: 90, fa1: 90, ua2: 90, fa2: 90, a1: [148, 92], a2: [148, 95], k1: -1, k2: -1, ft1: 180, ft2: 180 },
    pasos: ['Boca arriba, pies apoyados en la pared con las rodillas dobladas a 90°.', 'Empuja la pared con los talones y sube la cadera.', 'Aguanta 2 segundos y baja despacio. 10-12 veces.'],
    ojo: 'Trabaja más la parte de atrás del muslo que el puente normal. Si da calambre, acércate un poco a la pared.' }, ok));
  def('piernasPared', Object.assign({ nombre: 'Piernas en la pared (descanso)', cat: 'movilidad', props: ['mat', 'paredDer'], musc: 'Descarga piernas y zona lumbar; estira isquios', tempo: 6, modo: 'hold',
    A: { H: [138, 116], t: -90, ua1: 90, fa1: 90, ua2: 92, fa2: 92, th1: 178, sh1: 178, th2: 176, sh2: 176, ft1: 90, ft2: 90 },
    B: { H: [138, 116], t: -90, ua1: -94, fa1: -94, ua2: -96, fa2: -96, th1: 178, sh1: 178, th2: 176, sh2: 176, ft1: 90, ft2: 90 },
    pasos: ['Siéntate de lado junto a la pared, túmbate y sube las piernas apoyándolas en ella.', 'El culo, a un palmo de la pared (más cerca si eres flexible).', 'Respira tranquilo 1-3 minutos.', 'Para salir, dobla las rodillas, rueda de lado y levántate despacio.'],
    ojo: 'Un descanso estupendo después de caminar. Si hormiguean los pies, baja las piernas.' }, ok));
  def('gemeloPared', Object.assign({ nombre: 'Estiramiento de gemelo en la pared', cat: 'movilidad', props: ['paredDer'], musc: 'Gemelos y tobillo', tempo: 6, modo: 'hold',
    A: { H: [110, 73], t: 16, w1: [148, 52], w2: [146, 54], b1: 1, b2: 1, a1: [124, 121], k1: -1, a2: [74, 121], ft2: 90 }, B: { H: [114, 74], t: 20, w1: [148, 52], w2: [146, 54], b1: 1, b2: 1, a1: [124, 121], k1: -1, a2: [74, 121], ft2: 90 },
    pasos: ['Manos en la pared, un pie delante y el otro atrás.', 'La pierna de atrás, estirada y con el talón pegado al suelo.', 'Lleva la cadera hacia la pared hasta notar tirantez en el gemelo.', '30 segundos por pierna.'],
    ojo: 'Un tobillo que se mueve bien le quita trabajo a la rodilla.' }, ok));
  def('yPared', Object.assign({ nombre: 'Brazos en Y en la pared', cat: 'pared', props: ['paredDer'], musc: 'Parte alta de la espalda, postura', tempo: 3.6,
    A: P(DE_PIE, { H: [124, 70], w1: [148, 48], w2: [146, 50], b1: 1, b2: 1 }), B: P(DE_PIE, { H: [124, 70], ua1: 158, fa1: 160, ua2: 156, fa2: 158 }),
    pasos: ['De cara a la pared, muy cerca. Antebrazos apoyados en ella.', 'Desliza los brazos hacia arriba abriéndolos en forma de Y.', 'Arriba, separa un poco las manos de la pared apretando las escápulas.', 'Baja despacio. 10 veces.'],
    ojo: 'Contra la espalda encorvada de estar sentado. Hombros lejos de las orejas.' }, ok));
  def('flexionesParedEstrechas', Object.assign({ nombre: 'Flexiones en la pared con codos pegados', cat: 'pared', nivel: 2, props: ['paredDer'], musc: 'Tríceps, pecho y abdomen', tempo: 3,
    A: FP.A, B: FP.B,
    pasos: ['Como las flexiones en la pared, pero con las manos juntas a la altura del pecho.', 'Al bajar, los codos rozan las costillas y apuntan atrás.', 'Cuerpo recto como una tabla. 10-12 veces.'],
    ojo: 'Para más dificultad, aléjate medio paso de la pared.' }, ok));
  def('pallof', Object.assign({ nombre: 'Press Pallof con goma', cat: 'goma', props: ['goma'], musc: 'Abdomen y oblicuos: resistir el giro (protege la espalda)', tempo: 4, modo: 'hold',
    A: { H: [100, 72], t: 0, w1: [116, 56], w2: [114, 57], b1: -1, b2: -1, a1: [112, 121], a2: [92, 121], k1: -1, k2: -1 }, B: { H: [100, 72], t: 0, ua1: 90, fa1: 90, ua2: 88, fa2: 88, a1: [112, 121], a2: [92, 121], k1: -1, k2: -1 },
    pasos: ['Ata la goma a la altura del pecho en el pomo de una puerta o la barandilla. Ponte de lado a ella.', 'Coge la goma con las dos manos pegadas al pecho, rodillas un poco flexionadas.', 'Estira los brazos al frente sin dejar que la goma te gire. Aguanta 5 segundos y vuelve.', '8 por lado.'],
    ojo: 'El trabajo es no moverse: la cadera y los hombros siguen mirando al frente.' }, ok));
  def('jalonToalla', Object.assign({ nombre: 'Jalón con toalla', cat: 'pared', props: [], musc: 'Dorsales y parte alta de la espalda (sin material)', tempo: 3.6, modo: 'hold',
    A: P(DE_PIE, { ua1: 172, fa1: 175, ua2: 170, fa2: 173 }), B: P(DE_PIE, { w1: [106, 30], w2: [104, 31], b1: -1, b2: -1 }),
    pasos: ['De pie o sentado, coge una toalla con las manos separadas por encima de la cabeza.', 'Tira hacia fuera como si quisieras romperla y bájala hasta la altura de la frente.', 'Aguanta 5 segundos apretando las escápulas y vuelve arriba.', '10 veces.'],
    ojo: 'Espalda fuerte sin gomas ni pesas. Si el hombro molesta, baja solo hasta la altura de la cabeza.' }, ok));
  def('remoApoyo', Object.assign({ nombre: 'Remo a una mano apoyado', cat: 'peso', props: ['encimera', 'db1n'], musc: 'Espalda y brazos', tempo: 3,
    A: { H: [92, 72], t: 62, w2: [142, 70], b2: 1, ua1: 0, fa1: 0, a1: [104, 121], a2: [84, 121], k1: -1, k2: -1 }, B: { H: [92, 72], t: 62, w2: [142, 70], b2: 1, w1: [96, 62], b1: -1, a1: [104, 121], a2: [84, 121], k1: -1, k2: -1 },
    pasos: ['Una mano apoyada en la mesa o la encimera, espalda recta y rodillas un poco flexionadas.', 'En la otra mano, una garrafa de agua o una bolsa con peso.', 'Sube el codo hacia el techo, pegado al cuerpo, y baja despacio.', '10-12 por brazo.'],
    ojo: 'La espalda no se gira: solo se mueve el brazo. Con la mano apoyada, la zona lumbar descansa.' }, ok));
  def('maletaCarga', Object.assign({ nombre: 'Paseo con una bolsa (maleta)', cat: 'peso', props: ['db1n'], musc: 'Abdomen lateral, agarre, postura', tempo: 1.4,
    A: { H: [100, 71], t: 0, ua1: 0, fa1: 0, ua2: -14, fa2: -6, th1: 22, sh1: 5, th2: -18, sh2: -32 }, B: { H: [100, 71], t: 0, ua1: 0, fa1: 0, ua2: 14, fa2: 24, th1: -18, sh1: -32, th2: 22, sh2: 5 },
    pasos: ['Coge una bolsa de la compra o una garrafa con una sola mano.', 'Camina 30-40 segundos muy erguido, sin inclinarte hacia el lado del peso.', 'Cambia de mano y vuelve.', '2-3 viajes por mano.'],
    ojo: 'Entrena lo que haces cada día: llevar la compra sin que sufra la espalda.' }, ok));

  /* ---------------- categorías, talentos, grupos ---------------- */
  LS.CATEGORIAS = Object.assign({ suelo: 'Suelo amable' }, LS.CATEGORIAS, { taichi: 'Tai chi' });
  // se añaden al final para no mover los niveles que ya tenía cada uno
  LS.TALENTOS.cadera.l.push('almeja', 'puenteMarcha');
  LS.TALENTOS.core.l.push('nadador');
  LS.TALENTOS.rodilla.l.push('curlIsquioPie');
  LS.ALT_RODILLA = Object.assign(LS.ALT_RODILLA || {}, { gato: 'gatoSilla', planchaLatRod: 'planchaLatPared', nino: 'relajacion9090', bajarSuelo: 'sentarseAlta', subirSuelo: 'sentarseLento' });
  LS.ALT_ESPALDA = Object.assign(LS.ALT_ESPALDA || {}, { nadador: 'deadBug', extCaderaProno: 'puente' });

  // ejercicios que hacen el mismo trabajo: para rotar cada semana y para no repetir dentro de una sesión
  LS.GRUPOS_EJ = {
    movilidad: ['gatoSilla', 'gemeloPared', 'piernasPared', 'rotacionSuave', 'basculaPelvis', 'anguloSuelo', 'bombeoTobillo', 'flexorDePie', 'isquiosToalla', 'esfinge', 'extensionDePie', 'gato', 'rodillasPecho'],
    core: ['deadBug', 'deadBugPared', 'pallof', 'curlUp', 'birdDogPie', 'nadador', 'basculaPelvis', 'planchaLatPared', 'planchaLatRod', 'planchaPared', 'birdDog'],
    cadera: ['puente', 'puentePared', 'bisagraPared', 'almeja', 'abduccionLado', 'extCaderaProno', 'extCaderaPie', 'puenteGoma', 'puenteMarcha', 'aductorLado', 'cojinRodillas', 'puenteUna'],
    rodilla: ['cuadToalla', 'arcoCorto', 'elevPiernaRecta', 'extRodillaSentado', 'extRodillaGoma', 'deslizTalon', 'cojinSilla', 'talonSuelo', 'curlIsquioPie', 'curlIsquioProno'],
    piernas: ['sentarseAlta', 'sentarseLevantarse', 'sentarseLento', 'sentadillaParedAlta', 'deslizPared', 'sentadillaParedCojin', 'empujePared', 'subirEscalon', 'elevacionTalones'],
    equilibrio: ['equilibrioApoyo', 'equilibrioTandem', 'rodillaPared', 'taiPaso', 'elevacionTalones'],
    taichi: ['taiAbrir', 'taiPeso', 'taiNubes', 'taiPaso', 'taiRespira', 'taiCrin', 'taiGrulla', 'taiRodilla', 'taiLaud', 'taiMono', 'taiGorrion', 'taiGallo', 'taiMontana', 'taiCerrar'],
    empuje: ['flexionesPared', 'flexionesParedEstrechas', 'pressGomaPecho', 'flexionesEncimera', 'planchaPared', 'empujePared', 'anguloPared'],
    tiron: ['remoGomaSentado', 'jalonGoma', 'jalonToalla', 'remoApoyo', 'yPared', 'curlGoma', 'anguloPared'],
    carga: ['farmer', 'maletaCarga'],
    cardio: ['boxeo', 'escaladorPared', 'pasoAtras', 'punosTecho', 'marchaSentado', 'elevacionTalones', 'marcha']
  };
  LS.grupoDe = id => Object.keys(LS.GRUPOS_EJ).find(g => LS.GRUPOS_EJ[g].includes(id));
  LS.EJ_LIBRES = ['marcha', 'marchaSentado', 'cinta', 'relajacion9090']; // pueden repetirse (calentar, recuperar)
  // alternativas equivalentes de verdad (mismo trabajo, misma forma de hacerlo) que se suman a cada hueco
  const EQUIV = {
    gato: ['gatoSilla', 'basculaPelvis'], equilibrioApoyo: ['equilibrioTandem', 'rodillaPared', 'taiPaso'], rotacionSuave: ['basculaPelvis', 'anguloSuelo', 'taiNubes'], bisagra: ['bisagraPared'], farmer: ['maletaCarga'], remo: ['remoApoyo'], relajacion9090: ['piernasPared'], rotacionSuave: ['basculaPelvis', 'anguloSuelo', 'taiNubes'], deadBug: ['nadador', 'deadBugPared'], curlUp: ['nadador'],
    planchaLatRod: ['planchaLatPared'], planchaPared: ['planchaLatPared', 'empujePared'], birdDogPie: ['nadador', 'pallof'], birdDog: ['nadador'],
    abduccionLado: ['almeja', 'aductorLado'], puente: ['puenteMarcha', 'extCaderaProno', 'puentePared'], puenteGoma: ['almeja'],
    cuadToalla: ['cojinRodillas', 'talonSuelo'], arcoCorto: ['deslizTalon'], elevPiernaRecta: ['deslizTalon'], extRodillaSentado: ['cojinSilla'],
    extRodillaGoma: ['curlIsquioPie', 'extCaderaPie'], equilibrioApoyo: ['equilibrioTandem', 'rodillaPared', 'taiPaso'], sentadillaParedAlta: ['sentadillaParedCojin', 'deslizPared'],
    boxeo: ['punosTecho', 'pasoAtras'], escaladorPared: ['pasoAtras', 'punosTecho'], jalonGoma: ['jalonToalla', 'yPared'], remoGomaSentado: ['jalonToalla'], flexionesPared: ['flexionesParedEstrechas', 'empujePared'], flexorDePie: ['gemeloPared'],
    isquiosToalla: ['deslizTalon', 'piernasPared']
  };
  LS.MISMO_EJ = { gatoSilla: 'gato', planchaLatPared: 'planchaLatRod', birdDogPie: 'birdDog', cojinSilla: 'cojinRodillas', extCaderaPie: 'extCaderaProno', curlIsquioPie: 'curlIsquioProno' };

  /* ---------------- sesiones ---------------- */
  const it = (id, seg, rep) => ({ id, seg, rep: rep || '', series: 1 });
  const o = (ids, seg, rep) => ({ id: ids[0], opts: ids.slice(1), seg, rep: rep || '', series: 1 });
  const S = (id, x) => { const i = LS.SESIONES.findIndex(s => s.id === id); const v = Object.assign({ id }, x); if (i >= 0) LS.SESIONES[i] = v; else LS.SESIONES.push(v); };
  S('suelo', { nombre: 'Suelo amable', xp: 50, minutos: 20, tipo: 'Rodilla', para: '1-2 días por semana. Todo tumbado: sin arrodillarse (salvo al bajar, con cojín) y sin impacto. Empieza y acaba practicando cómo bajar y subir del suelo.', ej: [
    it('bajarSuelo', 90, '2 veces, despacio'), o(['bombeoTobillo', 'basculaPelvis'], 45, '20'), o(['puente', 'puenteMarcha'], 60, '12'), o(['almeja', 'abduccionLado'], 75, '12 por lado'),
    o(['cojinRodillas', 'talonSuelo'], 50, '6 × 6 s'), o(['deslizTalon', 'elevPiernaRecta'], 60, '10 por pierna'), o(['extCaderaProno', 'curlIsquioProno'], 60, '10 por pierna'), o(['aductorLado', 'abduccionLado'], 60, '10 por lado'),
    o(['nadador', 'deadBug'], 60, '6 por lado'), o(['anguloSuelo', 'rotacionSuave'], 45, '10 lentos'), it('subirSuelo', 90, '2 veces')] });

  S('muro', { nombre: 'La muralla: todo contra la pared', xp: 50, minutos: 18, tipo: 'Fuerza', para: '1 día por semana. Sin suelo y sin material: solo una pared. Piernas, espalda y abdomen.', ej: [
    o(['marcha', 'pasoAtras'], 90, '1 min 30 s'), o(['empujePared', 'sentadillaParedCojin'], 60, '5 × 10 s'), o(['deslizPared', 'sentadillaParedAlta'], 60, '10'), o(['flexionesPared', 'flexionesParedEstrechas'], 60, '12'),
    o(['bisagraPared', 'bisagra'], 60, '12'), o(['rodillaPared', 'equilibrioTandem'], 60, '5 × 10 s por pierna'), o(['yPared', 'anguloPared'], 50, '10'), o(['planchaLatPared', 'planchaPared'], 60, '20 s por lado'),
    o(['extCaderaPie', 'curlIsquioPie'], 60, '12 por pierna'), o(['jalonToalla', 'yPared'], 50, '10'), o(['gemeloPared', 'flexorDePie'], 60, '30 s por pierna')] });
  /* ---------------- tai chi suave (v45) ---------------- */
  const TAI = { H: [100, 74], t: 0, ua1: 40, fa1: 80, ua2: 36, fa2: 76, a1: [114, 121], a2: [86, 121], k1: -1, k2: -1 };
  def('taiAbrir', Object.assign({ nombre: 'Tai chi: subir y bajar los brazos', cat: 'taichi', props: [], musc: 'Respiración, hombros y piernas suaves', tempo: 7,
    A: P(TAI, { H: [100, 75], ua1: 6, fa1: 14, ua2: 4, fa2: 12, a1: [110, 121], a2: [90, 121] }), B: P(TAI, { H: [100, 72], ua1: 88, fa1: 92, ua2: 86, fa2: 90, a1: [110, 121], a2: [90, 121] }),
    pasos: ['De pie, pies separados como la cadera y rodillas sueltas, sin bloquear.', 'Al coger aire, sube los brazos al frente hasta la altura de los hombros, muy despacio.', 'Al soltarlo, bájalos doblando un poco las rodillas.', '8-10 respiraciones lentas.'],
    ojo: 'Más despacio de lo que crees. El movimiento sigue a la respiración, no al revés.' }, ok));
  def('taiPeso', Object.assign({ nombre: 'Tai chi: pasar el peso', cat: 'taichi', props: [], musc: 'Piernas, equilibrio y control de rodilla', tempo: 6,
    A: P(TAI, { H: [92, 75], a1: [118, 121], a2: [80, 121] }), B: P(TAI, { H: [106, 75], a1: [118, 121], a2: [80, 121], ua1: 60, fa1: 96, ua2: 56, fa2: 92 }),
    pasos: ['Un pie delante y otro detrás, como en un paso largo, rodillas suaves.', 'Pasa el peso despacio a la pierna de delante, como si empujaras una puerta con las manos.', 'Vuelve el peso atrás, recogiendo las manos.', '1 minuto por lado.'],
    ojo: 'La rodilla de delante nunca pasa de la punta del pie y apunta al frente.' }, ok));
  def('taiNubes', Object.assign({ nombre: 'Tai chi: manos como nubes', cat: 'taichi', props: [], musc: 'Coordinación, giro suave de tronco, equilibrio', tempo: 7,
    A: P(TAI, { ua1: 70, fa1: 110, ua2: 10, fa2: 40 }), B: P(TAI, { ua1: 10, fa1: 40, ua2: 70, fa2: 110 }),
    pasos: ['De pie, rodillas suaves, pies algo más separados que la cadera.', 'Una mano a la altura de la cara, palma hacia ti; la otra a la altura del ombligo.', 'Gira el tronco despacio a un lado mientras las manos cambian de altura, como si pasaran nubes.', '1-2 minutos, sin prisa.'],
    ojo: 'El giro sale de la cintura y la cadera; los pies no se mueven ni giran sobre la rodilla.' }, ok));
  def('taiPaso', Object.assign({ nombre: 'Tai chi: paso del gato', cat: 'taichi', props: [], musc: 'Equilibrio y fuerza de piernas a cámara lenta', tempo: 8,
    A: P(TAI, { H: [94, 73], a1: [108, 121], a2: [86, 121], ua1: 30, fa1: 60, ua2: 26, fa2: 56 }), B: P(TAI, { H: [104, 74], th1: 26, sh1: 0, ft1: 70, a2: [86, 121], ua1: 50, fa1: 80, ua2: 46, fa2: 76, a1: null, k1: 1 }),
    pasos: ['De pie, peso en una pierna con la rodilla suave.', 'Adelanta la otra pierna y apoya primero el talón, sin peso, como un gato que tantea el suelo.', 'Pasa el peso despacio a ese pie y trae la otra pierna. Avanza así 6-8 pasos.', 'Vuelve caminando hacia atrás igual de lento.'],
    ojo: 'Si pierdes el equilibrio, hazlo junto a una pared o una encimera.' }, ok));
  /* ---------------- la forma de La Senda (v46) ----------------
     Movimientos tradicionales en versión de postura alta (como el estilo Sun adaptado para artritis):
     rodillas poco dobladas, pasos cortos y sin girar nunca sobre un pie cargado. */
  const PESO_ATRAS = { H: [95, 74], a1: [114, 121], a2: [86, 121] }, PESO_DELANTE = { H: [105, 75], a1: [116, 121], a2: [84, 121] };
  const TOQUE = { th1: 28, sh1: 8, ft1: 68, a1: null, k1: 1 }; // pie de delante apoyado solo con el talón, sin peso
  const tai = (id, o) => def(id, Object.assign({ cat: 'taichi', props: [], forma: true }, o, ok));
  tai('taiRespira', { nombre: 'Tai chi: abrazar el árbol', forma: false, musc: 'Respiración, postura y piernas (calentamiento)', tempo: 9,
    A: P(TAI, { ua1: 46, fa1: 104, ua2: 42, fa2: 100, a1: [110, 121], a2: [90, 121] }), B: P(TAI, { H: [100, 72], ua1: 54, fa1: 112, ua2: 50, fa2: 108, a1: [110, 121], a2: [90, 121] }),
    pasos: ['De pie, pies separados como la cadera, rodillas sueltas.', 'Pon los brazos redondos delante del pecho, como si abrazaras un árbol grueso.', 'Coge aire por la nariz en 4 tiempos y suéltalo en 6. Los brazos se abren un poco al coger aire.', '6-8 respiraciones.'],
    ojo: 'Hombros abajo, sin tensión. Si se cansan los brazos, bájalos un poco y sigue respirando.' });
  tai('taiCrin', { nombre: 'Tai chi: separar la crin del caballo', musc: 'Piernas, paso adelante y apertura de pecho', tempo: 8,
    A: P(TAI, Object.assign({ ua1: 40, fa1: 104, ua2: 30, fa2: 70 }, PESO_ATRAS)), B: P(TAI, Object.assign({ ua1: 78, fa1: 86, ua2: -14, fa2: 4 }, PESO_DELANTE)),
    pasos: ['Las manos sostienen una pelota delante del cuerpo, una arriba y otra abajo.', 'Da un paso corto adelante apoyando primero el talón.', 'Al pasar el peso, la mano de delante sube hasta la altura del hombro y la otra baja junto a la cadera, como si peinaras la crin de un caballo.', 'Recoge, cambia de pierna y repite. 4-6 veces por lado.'],
    ojo: 'Paso corto: mejor quedarse corto que doblar mucho la rodilla.' });
  tai('taiGrulla', { nombre: 'Tai chi: la grulla abre las alas', musc: 'Equilibrio sobre la pierna de atrás, hombros', tempo: 7,
    A: P(TAI, Object.assign({ ua1: 50, fa1: 100, ua2: 46, fa2: 96 }, PESO_ATRAS, TOQUE)), B: P(TAI, Object.assign({ ua1: 128, fa1: 160, ua2: 12, fa2: 34 }, PESO_ATRAS, TOQUE)),
    pasos: ['Peso en la pierna de atrás, rodilla suave. El pie de delante solo apoya la punta, sin peso.', 'Cruza las manos delante del pecho.', 'Abre despacio: una mano sube a la altura de la frente y la otra baja junto a la cadera, como una grulla que abre las alas.', 'Vuelve a cruzar. 5 veces y cambia de pierna.'],
    ojo: 'El pie de delante casi no pesa. Si te desequilibras, apoya más ese pie.' });
  tai('taiRodilla', { nombre: 'Tai chi: cepillar la rodilla', musc: 'Piernas, coordinación brazo-pierna', tempo: 8,
    A: P(TAI, Object.assign({ ua1: 100, fa1: 172, ua2: 44, fa2: 30 }, PESO_ATRAS)), B: P(TAI, Object.assign({ ua1: 80, fa1: 90, ua2: 22, fa2: 34 }, PESO_DELANTE)),
    pasos: ['Una mano junto a la oreja, la otra delante del ombligo.', 'Da un paso corto adelante.', 'Al pasar el peso, la mano de abajo «cepilla» por encima de la rodilla hacia el lado y la de la oreja empuja suave hacia delante.', '4-6 veces por lado.'],
    ojo: 'La rodilla de delante apunta a la punta del pie y nunca la pasa.' });
  tai('taiLaud', { nombre: 'Tai chi: tocar el laúd', musc: 'Equilibrio, pierna de atrás, hombros', tempo: 7,
    A: P(TAI, Object.assign({ ua1: 56, fa1: 96, ua2: 30, fa2: 60 }, PESO_ATRAS, TOQUE)), B: P(TAI, Object.assign({ ua1: 74, fa1: 92, ua2: 54, fa2: 84 }, PESO_ATRAS, TOQUE)),
    pasos: ['Peso atrás, el talón de delante apoyado y la punta levantada.', 'Las dos manos delante, la de delante más alta, como si sostuvieras un laúd o una guitarra.', 'Cierra un poco las manos hacia el centro, como si apretaras el instrumento, y vuelve.', '6 veces y cambia de pierna.'],
    ojo: 'Es sobre todo una postura: quieto, respirando, peso en la pierna de atrás.' });
  tai('taiMono', { nombre: 'Tai chi: repeler al mono', musc: 'Caminar hacia atrás con control, equilibrio', tempo: 8,
    A: P(TAI, Object.assign({ ua1: 72, fa1: 84, ua2: 8, fa2: 70 }, PESO_DELANTE)), B: P(TAI, Object.assign({ ua1: 14, fa1: 70, ua2: 76, fa2: 88 }, PESO_ATRAS)),
    pasos: ['Una mano adelante, la otra junto a la cadera con la palma hacia arriba.', 'Da un paso corto hacia atrás apoyando primero la punta del pie.', 'Mientras pasas el peso atrás, la mano de la cadera sube por detrás de la oreja y empuja adelante; la otra se recoge.', '6-8 pasos hacia atrás, en línea recta.'],
    ojo: 'Mira antes que no haya nada detrás. Pasos cortos y con los pies separados como la cadera, nunca en línea.' });
  tai('taiGorrion', { nombre: 'Tai chi: la cola del gorrión', musc: 'Hombros, tronco y paso del peso', tempo: 8,
    A: P(TAI, Object.assign({ ua1: 60, fa1: 128, ua2: 14, fa2: 46 }, PESO_ATRAS)), B: P(TAI, Object.assign({ ua1: 74, fa1: 140, ua2: 46, fa2: 96 }, PESO_DELANTE)),
    pasos: ['El brazo de delante redondo a la altura del pecho, como un escudo; la otra mano detrás, cerca de su muñeca.', 'Pasa el peso adelante «empujando» con el brazo redondo.', 'Vuelve el peso atrás recogiendo las dos manos hacia ti, como si tiraras suavemente de una cola larga.', '5-6 veces por lado.'],
    ojo: 'Todo el movimiento sale de pasar el peso, no de los brazos.' });
  tai('taiGallo', { nombre: 'Tai chi: el gallo dorado', nivel: 2, musc: 'Equilibrio a una pierna, cadera y abdomen', tempo: 7,
    A: P(TAI, { ua1: 16, fa1: 30, ua2: 12, fa2: 26, a1: [104, 121], a2: [96, 121] }), B: P(TAI, { a1: null, k1: 1, th1: 72, sh1: 4, ft1: 90, a2: [98, 121], ua1: 120, fa1: 176, ua2: 10, fa2: 30 }),
    pasos: ['Junto a una pared o una encimera la primera vez.', 'Pasa el peso a una pierna y sube despacio la otra rodilla, solo hasta donde te sea cómodo.', 'La mano de ese lado sube con la rodilla, la otra presiona suave hacia el suelo. Aguanta 2-3 respiraciones.', 'Baja despacio. 3 veces por lado.'],
    ojo: 'No hace falta subir la rodilla alta: un palmo es suficiente. Lo que cuenta es el equilibrio.' });
  tai('taiMontana', { nombre: 'Tai chi: empujar la montaña', musc: 'Piernas, espalda recta y hombros', tempo: 8,
    A: P(TAI, Object.assign({ ua1: 22, fa1: 156, ua2: 18, fa2: 152 }, PESO_ATRAS)), B: P(TAI, Object.assign({ t: 10, ua1: 70, fa1: 78, ua2: 66, fa2: 74 }, PESO_DELANTE)),
    pasos: ['Manos a la altura de los hombros, palmas adelante.', 'Pasa el peso adelante empujando con las dos manos hacia delante y un poco abajo, como si movieras una montaña sin prisa.', 'La espalda va recta, inclinándose solo un poco desde la cadera.', 'Recoge las manos al volver atrás. 6 veces por lado.'],
    ojo: 'La espalda no se arquea: la inclinación sale de la cadera, como en la bisagra.' });
  tai('taiCerrar', { nombre: 'Tai chi: cerrar', forma: false, musc: 'Respiración y vuelta a la calma', tempo: 9,
    A: P(TAI, { ua1: 54, fa1: 120, ua2: 50, fa2: 116, a1: [106, 121], a2: [94, 121] }), B: P(TAI, { H: [100, 71], ua1: 4, fa1: 10, ua2: 2, fa2: 8, a1: [106, 121], a2: [94, 121] }),
    pasos: ['Junta un poco los pies.', 'Cruza las manos delante del pecho al coger aire.', 'Al soltarlo, bájalas despacio a los lados y estira suave las rodillas.', '3 respiraciones y quédate quieto unos segundos notando cómo está el cuerpo.'],
    ojo: 'El cierre forma parte del tai chi: no lo saltes aunque vayas con prisa.' });

  // la forma: un movimiento nuevo en cada sesión de tai chi, repasando los anteriores en orden
  LS.FORMA_TAI = ['taiAbrir', 'taiCrin', 'taiGrulla', 'taiRodilla', 'taiLaud', 'taiMono', 'taiGorrion', 'taiNubes', 'taiGallo', 'taiMontana'];
  LS.taiAprendidos = () => Math.min(LS.FORMA_TAI.length, LS._taiHechas ? LS._taiHechas() : 0);
  LS.taiEj = function (k) {
    const F = LS.FORMA_TAI, n = F.length, rep = k >= 6 ? 75 : 90;
    const L = [it('taiRespira', 150, '6-8 respiraciones lentas'), it('taiPeso', 150, 'Calentar · 1 min por lado'), it('taiPaso', 150, '6-8 pasos, ida y vuelta')];
    if (k < n) {
      F.slice(0, k).forEach((id, i) => L.push(it(id, rep, i === 0 ? 'Repaso · empieza la forma' : 'Repaso · enlaza con el anterior')));
      L.push(it(F[k], 300, `✨ Nuevo · aprende despacio (${k + 1} de ${n})`));
    } else F.forEach((id, i) => L.push(it(id, 120, i === 0 ? 'La forma entera · empieza' : 'Sigue sin parar')));
    L.push(it('taiCerrar', 150, 'Cerrar · 3 respiraciones'));
    return L;
  };
  S('taichi', { nombre: 'Tai chi', xp: 45, minutos: 20, tipo: 'Movilidad', para: '', ej: [] });

  // variedad: cada hueco gana alternativas nuevas de su mismo grupo, que rotan semana a semana
  LS.SESIONES.forEach(s => {
    if (s.id === 'cintaInt') return;
    const L = [];
    s.ej.forEach((x, i) => {
      // «lado derecho» seguido de «lado izquierdo» del mismo ejercicio: un solo paso «por lado»
      const prev = L[L.length - 1];
      if (prev && !prev.slot && !x.slot && prev.id === x.id && /derech/.test(prev.rep) && /izquierd/.test(x.rep)) {
        prev.seg += x.seg; prev.rep = prev.rep.replace(/,?\s*(lado )?derecho/, ' por lado'); return;
      }
      const y = Object.assign({}, x);
      if (!y.slot && !LS.EJ_LIBRES.includes(y.id) && s.id !== 'suelo' && !s.rescate && !/aguanta/.test(y.rep)) {
        const pool = [y.id].concat(y.opts || []);
        (EQUIV[y.id] || []).filter(n => !pool.includes(n)).forEach(n => pool.push(n));
        y.id = pool[0]; y.opts = pool.slice(1);
      }
      L.push(y);
    });
    s.ej = L;
  });
  // el gato de rodillas pasa a ser la alternativa: por defecto, el gato sentado
  LS.SESIONES.forEach(s => s.ej.forEach(x => { if (x.id === 'gato') { x.id = 'gatoSilla'; x.opts = ['gato'].concat((x.opts || []).filter(n => n !== 'gato' && n !== 'gatoSilla')); x.rep = x.rep.replace(' · con cojín', ''); } }));

  const orden = ['diez', 'rodilla', 'suelo', 'pared', 'muro', 'taichi', 'gomas', 'terraza', 'cintaFuerza', 'cardio', 'cintaInt', 'iso', 'movilidad', 'expres', 'jefe', 'rescateRodilla', 'rescateEspalda', 'pesas'];
  LS.SESIONES.sort((a, b) => orden.indexOf(a.id) - orden.indexOf(b.id));
  // la Campaña: un «Suelo amable» por semana en cada acto
  LS.ACTOS[0].plan[3] = 'suelo';
  LS.ACTOS[1].plan[6] = 'suelo';
  LS.ACTOS[2].plan[5] = 'suelo';
  // y una «Muralla» por semana desde el Acto II
  LS.ACTOS[1].plan[2] = 'muro';
  LS.ACTOS[2].plan[2] = 'muro';
  // el domingo de los dos primeros actos, tai chi suave (además del paseo en familia)
  LS.ACTOS[0].plan[0] = 'taichi';
  LS.ACTOS[1].plan[0] = 'taichi';
  LS.ACTOS[2].plan[0] = 'taichi'; // v46: todos los domingos, para que la forma se complete en la temporada

  // la sesión de tai chi crece sola: cada vez trae el siguiente movimiento de la forma
  const sT = LS.SESIONES.find(x => x.id === 'taichi');
  const segs = () => LS.taiEj(LS.taiAprendidos()).reduce((a, x) => a + x.seg, 0);
  Object.defineProperties(sT, {
    ej: { get: () => LS.taiEj(LS.taiAprendidos()), set() { }, enumerable: true, configurable: true },
    minutos: { get: () => Math.max(15, Math.round(segs() / 300) * 5), set() { }, enumerable: true, configurable: true },
    nombre: { get: () => { const k = LS.taiAprendidos(), n = LS.FORMA_TAI.length; return k < n ? `Tai chi · lección ${k + 1} de ${n}` : 'Tai chi · la forma completa'; }, set() { }, enumerable: true, configurable: true },
    para: { get: () => { const k = LS.taiAprendidos(), n = LS.FORMA_TAI.length; return k < n ? `Hoy aprendes «${LS.EJERCICIOS[LS.FORMA_TAI[k]].nombre.replace('Tai chi: ', '')}» y repasas lo anterior. En ${n} sesiones sabrás la forma entera. Postura alta: rodillas poco dobladas y sin girar sobre un pie.` : 'Ya sabes la forma entera: hoy la haces seguida, despacio, de principio a fin. Postura alta y sin girar sobre un pie.'; }, set() { }, enumerable: true, configurable: true }
  });

  // Tania: dos días de tai chi por semana, por su rodilla (sin quitarle los días de rodilla: sustituye movilidad, cinta o terraza)
  const TANIA_2 = [{ 6: 'taichi' }, { 5: 'taichi' }, { 6: 'taichi' }];
  LS.ACTOS_TANIA = LS.ACTOS.map((A, i) => Object.assign({}, A, { plan: Object.assign({}, A.plan, TANIA_2[i]) }));
  LS.ACTOS_PAPA = LS.ACTOS;
})();
