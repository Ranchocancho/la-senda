/* La Senda · comer bien (colesterol), retos de comida del día y retos semanales */
(function () {
  const LS = window.LS;

  /* Los 5 básicos de cada día. Se mantienen los id para no perder lo ya apuntado. */
  LS.CHECKS_COMIDA = [
    { id: 'verdura', corto: 'Verdura', emoji: '🥦', texto: 'Medio plato de verdura en comida y cena', por: 'Fibra, potasio y saciedad con pocas calorías.' },
    { id: 'proteina', corto: 'Proteína buena', emoji: '🫘', texto: 'Proteína buena: legumbre, pescado, huevo o ave. Sin embutido', por: 'Cambiar carne procesada por estas proteínas baja la grasa saturada.' },
    { id: 'frutos', corto: 'Baja el LDL', emoji: '🌾', texto: 'Algo que baja el LDL: avena, legumbre, fruta entera o un puñado de frutos secos', por: 'Fibra soluble y frutos secos: los alimentos de la dieta Portfolio.' },
    { id: 'ultra', corto: 'Grasa buena', emoji: '🫒', texto: 'Grasa buena: solo AOVE. Ni mantequilla, ni bollería, ni ultraprocesados', por: 'Cambiar grasa saturada por insaturada redujo un 21 % los eventos cardiovasculares.' },
    { id: 'cena', corto: 'Cena ligera', emoji: '🌙', texto: 'Cena ligera antes de las 21:30 y sin repetir', por: 'Duermes mejor y llegas con menos hambre de picoteo.' }
  ];

  /* Reto de comida del día. Los marcados como «nuevo» son novedades que salen de vez en cuando. */
  LS.RETOS_COMIDA = [
    { id: 'avena', e: '🥣', t: 'Desayuno de avena', txt: 'El beta-glucano de la avena baja el LDL. Con 40 g ya llevas más de la mitad de la dosis diaria.' },
    { id: 'azul', e: '🐟', t: 'Pescado azul hoy', txt: 'Sardina, caballa, boquerón, salmón o atún: omega-3 para los triglicéridos. En lata también vale.' },
    { id: 'legumbreCena', e: '🫘', t: 'Legumbre en la cena', txt: 'Una ensalada de garbanzos, hummus con verdura o lentejas: proteína y fibra que sacian hasta mañana.' },
    { id: 'fruta3', e: '🍊', t: '3 piezas de fruta entera', txt: 'Entera, no en zumo: la fibra se queda y frena el azúcar.' },
    { id: 'nueces', e: '🌰', t: 'Un puñado de nueces', txt: 'Grasas insaturadas, omega-3 vegetal y esteroles. Un puñado = lo que cabe en la mano cerrada.' },
    { id: 'cruciferas', e: '🥦', t: 'Una crucífera', txt: 'Brócoli, coliflor, col, lombarda o coles de Bruselas. Córtala 40 minutos antes de cocinarla.' },
    { id: 'colores', e: '🌈', t: '3 colores de verdura en un plato', txt: 'Cada color trae compuestos distintos: rojo, naranja, verde, morado…' },
    { id: 'aove', e: '🫒', t: 'Solo AOVE para cocinar y aliñar', txt: 'Lo que se usó en PREDIMED. Un chorrito por plato, no un charco.' },
    { id: 'integral', e: '🍞', t: 'Cereal 100 % integral', txt: 'Pan, pasta o arroz integral de verdad: mira que el primer ingrediente sea harina o grano integral.' },
    { id: 'sinSal', e: '🧂', t: 'Sin salero en la mesa', txt: 'Limón, vinagre, ajo y especias para dar sabor. El paladar se adapta en 2-3 semanas.' },
    { id: 'tomate', e: '🍅', t: 'Tomate cocinado con aceite', txt: 'El licopeno se absorbe mejor con calor y un poco de grasa: un sofrito, una salsa casera, tomate asado.' },
    { id: 'ajo', e: '🧄', t: 'Ajo picado y reposado', txt: 'Pícalo o cháfalo y espera 10 minutos antes de cocinarlo: así se forma la alicina.' },
    { id: 'yogur', e: '🥛', t: 'Un yogur natural sin azúcar', txt: 'Proteína y calcio. Añade tú la fruta o la canela.' },
    { id: 'picoteo', e: '🥕', t: 'Picoteo inteligente', txt: 'Si te entra hambre entre horas: fruta, bastones de zanahoria o frutos secos. Nada de galletas.' },
    { id: 'curcuma', e: '🟡', t: 'Cúrcuma con pimienta negra', txt: 'En un guiso o crema. La pimienta multiplica la absorción de la curcumina.' },
    { id: 'agua', e: '💧', t: 'Agua con las comidas', txt: 'Agua, agua con gas o infusión. Ni refrescos ni cerveza.' },
    { id: 'nuevaVerdura', e: '✨', t: 'Prueba una verdura de temporada nueva', txt: 'Una que no hayas comido este mes. Mira la tira de temporada en Cocina.', nuevo: 1 },
    { id: 'legumbreNueva', e: '✨', t: 'Una legumbre distinta', txt: 'Alubia roja, lenteja roja, azuki, judión o edamame: cada una trae su fibra y sus minerales.', nuevo: 1 },
    { id: 'soja', e: '✨', t: 'Proteína de soja', txt: 'Edamame, tofu o bebida de soja: uno de los cuatro pilares de la dieta Portfolio.', nuevo: 1 },
    { id: 'recetaNueva', e: '✨', t: 'Cocina una receta que no hayas probado', txt: 'Abre el Recetario, filtra por «Sin probar» y elige la que más te llame.', nuevo: 1 },
    { id: 'frutaNueva', e: '✨', t: 'Una fruta que nunca compras', txt: 'Caqui, granada, chirimoya, níspero, frutos rojos… la que toque en temporada.', nuevo: 1 },
    { id: 'berenjena', e: '✨', t: 'Fibra viscosa poco habitual', txt: 'Berenjena, okra o cebada: forman un gel que arrastra colesterol.', nuevo: 1 },
    { id: 'especias', e: '✨', t: 'Cocina con una especia nueva', txt: 'Comino, pimentón de la Vera, garam masala o za’atar: sabor sin sal.', nuevo: 1 }
  ];
  LS.retoComidaDe = function (fecha) {
    let h = 0; for (const ch of 'rc' + fecha) h = (h * 31 + ch.charCodeAt(0)) | 0; h = Math.abs(h);
    const dia = Math.round(Date.parse(fecha) / 864e5);
    const nov = LS.RETOS_COMIDA.filter(r => r.nuevo), base = LS.RETOS_COMIDA.filter(r => !r.nuevo);
    return dia % 3 === 0 ? nov[h % nov.length] : base[h % base.length];
  };

  /* Retos semanales: siempre el de km + 3 que rotan cada semana */
  LS.RETOS_SEMANA = [
    { id: 'km', e: '🥾', t: c => `Camina ${c.metaSemana} km`, v: c => c.km, meta: c => c.metaSemana, u: 'km' },
    { id: 'forja2', e: '💪', t: () => 'Fuerza 2 días esta semana', v: c => c.diasForja, meta: () => 2, u: 'días', doc: 'oms20' },
    { id: 'forja3', e: '🔥', t: () => 'Forja 3 días', v: c => c.diasForja, meta: () => 3, u: 'días' },
    { id: 'minFuerza', e: '⏱️', t: () => '60 minutos de Forja', v: c => c.minForja, meta: () => 60, u: 'min', doc: 'momma22' },
    { id: 'legumbre', e: '🫘', t: () => 'Legumbre 4 días', v: c => c.legumbre, meta: () => 4, u: 'días', doc: 'aesan22' },
    { id: 'pescado', e: '🐟', t: () => 'Pescado 3 días', v: c => c.pescado, meta: () => 3, u: 'días', doc: 'aesan22' },
    { id: 'sinCerveza', e: '🍺', t: () => '7 días sin cerveza', v: c => c.sinCerveza, meta: () => 7, u: 'días' },
    { id: 'pasos', e: '👣', t: () => '7.000 pasos 5 días', v: c => c.dias7000, meta: () => 5, u: 'días', doc: 'pasos25' },
    { id: 'verduras', e: '🥦', t: () => '10 verduras distintas', v: c => c.verduras, meta: () => 10, u: '' },
    { id: 'lecturas', e: '📖', t: () => 'Lee 5 lecturas', v: c => c.lecturas, meta: () => 5, u: '' },
    { id: 'comida5', e: '⭐', t: () => '3 días de 5/5 comiendo bien', v: c => c.dias55, meta: () => 3, u: 'días' },
    { id: 'retoComida', e: '🎯', t: () => '4 retos de comida del día', v: c => c.retosComida, meta: () => 4, u: '' },
    { id: 'fruta', e: '🍎', t: () => 'Fruta 5 días', v: c => c.fruta, meta: () => 5, u: 'días', doc: 'aesan22' }
  ];
  LS.retosSemanaDe = function (lunes) {
    let h = 0; for (const ch of 'rs' + lunes) h = (h * 31 + ch.charCodeAt(0)) | 0; h = Math.abs(h);
    const resto = LS.RETOS_SEMANA.slice(1), out = [LS.RETOS_SEMANA[0]];
    for (let k = 0; out.length < 4 && k < 60; k++) { const r = resto[(h + k * 5) % resto.length]; if (!out.includes(r) && !(r.id === 'forja3' && out.some(x => x.id === 'forja2')) && !(r.id === 'forja2' && out.some(x => x.id === 'forja3'))) out.push(r); }
    return out;
  };
})();

/* ---------- retos que mandan las niñas: clases e ideas para tocar sin escribir ---------- */
(function () {
  const LS = window.LS;
  LS.CLASES_RETO = {
    medible: { e: '📏', n: 'Se mide solo', d: 'La app lo comprueba sola: pasos, fruta, Forja…' },
    loco: { e: '🎭', n: 'Reto loco', d: 'Papá dice «¡hecho!» y tú le pones el sello' },
    familia: { e: '👪', n: 'En familia', d: 'Una misión para hacer todos juntos' }
  };
  LS.ICONOS_RETO = ['diana', 'bota', 'huellas', 'yunque', 'mancuerna', 'fruta', 'zanahoria', 'hoja', 'judia', 'pez', 'jarra', 'libro', 'corazon', 'estrella', 'rayo', 'sol', 'luna', 'bandera', 'espadas', 'corona', 'casa', 'sarten', 'mapa', 'destello'];
  LS.PREMIOS_RETO = ['Un abrazo gordo', 'Te hago una pegatina', 'Te forjo una medalla', 'Elijo yo la peli', 'Desayuno sorpresa', 'Te hago un dibujo', 'Masaje de espalda'];
  const I = (clase, t, d, i, dif, dias, cond) => ({ clase, t, d, i, dif, dias, cond });
  LS.IDEAS_RETO = [
    I('medible', 'Camina 5 km', 'Sumando todos los paseos de estos días.', 'bota', 1, 3, { id: 'km', n: 5 }),
    I('medible', 'La gran caminata: 15 km', 'Una semana de caminante de verdad.', 'mapa', 2, 7, { id: 'km', n: 15 }),
    I('medible', 'Tres días con fruta', 'Una pieza de fruta cada día cuenta.', 'fruta', 1, 7, { id: 'fruta', n: 3 }),
    I('medible', 'Verdura cinco días', 'Comida o cena con verdura.', 'hoja', 2, 7, { id: 'verdura', n: 5 }),
    I('medible', 'Lentejas o garbanzos', 'Dos días con legumbre esta semana.', 'judia', 1, 7, { id: 'legumbre', n: 2 }),
    I('medible', 'Pescado dos veces', 'Mejor si es sardina, caballa o salmón.', 'pez', 1, 7, { id: 'pescado', n: 2 }),
    I('medible', '7.000 pasos tres días', 'Tres días llegando a los 7.000 pasos.', 'huellas', 2, 7, { id: 'pasos', n: 3 }),
    I('medible', 'Dos sesiones de Forja', 'Las que tú elijas, papá.', 'yunque', 1, 7, { id: 'forja', n: 2 }),
    I('medible', 'Semana sin cerveza', 'Siete días seguidos.', 'jarra', 3, 7, { id: 'cerveza', n: 7 }),
    I('medible', 'Dos lecturas del Cuaderno', 'Para aprender algo nuevo.', 'libro', 1, 7, { id: 'lecturas', n: 2 }),
    I('medible', 'Un día comiendo genial', 'Los 5 de 5 en un mismo día.', 'estrella', 2, 3, { id: 'comida5', n: 1 }),
    I('loco', 'Baila 5 minutos', 'Con nuestra canción favorita, ¡bien alto!', 'rayo', 1, 3),
    I('loco', 'Día pirata', 'En la cena solo puedes hablar como un pirata. ¡Arrr!', 'bandera', 1, 3),
    I('loco', 'Solo escaleras', 'Un día entero sin ascensor.', 'huellas', 2, 3),
    I('loco', 'Paseo cantando', 'Camina 10 minutos cantando (bajito vale).', 'sol', 1, 3),
    I('loco', 'Plato arcoíris', 'Una comida con 4 colores en el plato.', 'destello', 2, 3),
    I('loco', 'El chiste más malo', 'Cuenta un chiste malísimo en la cena.', 'estrella', 1, 1),
    I('loco', 'Sentadillas de microondas', '10 sentadillas mientras se calienta algo.', 'mancuerna', 1, 3),
    I('loco', 'Seis vasos de agua', 'Hoy, seis vasos de agua.', 'jarra', 1, 1),
    I('loco', 'Andar como un pingüino', 'Por todo el pasillo, ida y vuelta.', 'huellas', 1, 1),
    I('familia', 'Paseo al parque', 'Los cuatro juntos, con merienda.', 'bota', 1, 7),
    I('familia', 'Cocinamos juntos', 'Una receta del Recetario, entre todos.', 'sarten', 2, 7),
    I('familia', 'Noche de juegos', 'Juegos de mesa después de cenar.', 'corona', 1, 7),
    I('familia', 'Merienda de fruta', 'Cada uno elige una fruta.', 'fruta', 1, 3),
    I('familia', 'Excursión del domingo', 'A la montaña, al río o al bosque.', 'mapa', 2, 14),
    I('familia', 'Baile en el salón', 'Tres canciones, todos bailando.', 'rayo', 1, 3),
    I('familia', 'Andando al cole', 'Un día vamos todos andando.', 'huellas', 1, 7),
    I('familia', 'Plantamos algo', 'Una maceta con semillas para cuidar juntos.', 'hoja', 2, 14)
  ];
})();
