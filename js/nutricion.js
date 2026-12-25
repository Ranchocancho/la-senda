/* La Senda · nutrición: fichas de verduras, detección en tus platos, lecciones sobre colesterol */
window.LS = window.LS || {};

(function () {
  const LS = window.LS;
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  LS.norm = norm;

  /* temp: meses de temporada (0 = enero) */
  const T = (...m) => m;
  const TODO = T(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11);
  LS.VERDURAS = [
    { id: 'brocoli', n: 'Brócoli', e: '🥦', kw: ['brocoli'], temp: T(10, 11, 0, 1, 2, 3), destaca: ['Fibra', 'Vitamina C', 'Vitamina K'],
      col: 'Su fibra ayuda a arrastrar colesterol durante la digestión, y llena mucho con muy pocas calorías.',
      combina: 'Con un chorrito de aceite de oliva y limón.', cocina: 'Al vapor 4-5 minutos: queda al dente y conserva mejor sus compuestos protectores que hervido mucho rato.' },
    { id: 'coliflor', n: 'Coliflor', e: '🥬', kw: ['coliflor'], temp: T(9, 10, 11, 0, 1, 2), destaca: ['Fibra', 'Vitamina C'],
      col: 'Fibra y volumen con muy pocas calorías: perfecta para llenar medio plato.',
      combina: 'Asada con cúrcuma y una pizca de pimienta negra: la pimienta mejora la absorción de la cúrcuma.', cocina: 'Al horno a 210 °C 20-25 minutos, o al vapor. Así no huele tanto como hervida.' },
    { id: 'col', n: 'Col, repollo y lombarda', e: '🥬', kw: ['col', 'repollo', 'berza', 'lombarda', 'kale'], temp: T(9, 10, 11, 0, 1, 2), destaca: ['Fibra', 'Vitamina C', 'Vitamina K'],
      col: 'Muy rica en fibra y barata. Un clásico de los potajes de invierno.',
      combina: 'En potaje con legumbres: la vitamina C de la col ayuda a absorber el hierro de las legumbres.', cocina: 'Salteada con ajo y pimentón, o cruda en ensalada (lombarda con manzana).' },
    { id: 'bruselas', n: 'Coles de Bruselas', e: '🥬', kw: ['bruselas'], temp: T(10, 11, 0, 1), destaca: ['Fibra', 'Vitamina C', 'Vitamina K'],
      col: 'Mucha fibra en poco volumen.',
      combina: 'Asadas con aceite de oliva y unas nueces por encima.', cocina: 'Cortadas por la mitad y al horno: quedan dulces y nada amargas.' },
    { id: 'espinaca', n: 'Espinacas', e: '🍃', kw: ['espinaca'], temp: T(9, 10, 11, 0, 1, 2, 3), destaca: ['Folato', 'Vitamina K', 'Hierro vegetal'],
      col: 'Casi sin calorías: llenan el plato y desplazan alimentos más grasos.',
      combina: 'Con algo de vitamina C (pimiento, tomate, limón o una naranja de postre) para absorber mejor su hierro.', cocina: 'Las congeladas valen igual. Salteadas 3 minutos con ajo, o en garbanzos con espinacas.' },
    { id: 'acelga', n: 'Acelgas', e: '🍃', kw: ['acelga'], temp: T(9, 10, 11, 0, 1, 2, 3, 4), destaca: ['Fibra', 'Vitamina K', 'Magnesio'],
      col: 'Ligeras y con fibra; ideales con legumbre.',
      combina: 'Con alubias o garbanzos y un chorrito de limón al servir.', cocina: 'Rehogadas con ajo, o hervidas con patata y un hilo de aceite de oliva en crudo.' },
    { id: 'alcachofa', n: 'Alcachofa', e: '🌿', kw: ['alcachofa'], temp: T(10, 11, 0, 1, 2, 3, 4), destaca: ['Mucha fibra', 'Inulina'],
      col: 'De las verduras con más fibra. Su inulina alimenta a la flora intestinal.',
      combina: 'Con limón (evita que se oscurezca) y ajo.', cocina: 'A la plancha o al horno abiertas por la mitad. En bote al natural también sirven.' },
    { id: 'cardo', n: 'Cardo', e: '🌿', kw: ['cardo'], temp: T(10, 11, 0, 1), destaca: ['Fibra'],
      col: 'Fibra y muy pocas calorías; plato típico de invierno.',
      combina: 'Con almendras picadas en lugar de con jamón.', cocina: 'El de bote ya cocido ahorra mucho trabajo.' },
    { id: 'puerro', n: 'Puerro', e: '🧅', kw: ['puerro', 'porrusalda'], temp: T(8, 9, 10, 11, 0, 1, 2, 3), destaca: ['Fibra prebiótica'],
      col: 'Da cremosidad a las cremas sin necesidad de nata.',
      combina: 'Con patata y zanahoria en porrusalda, o con calabaza en crema.', cocina: 'Pochado a fuego lento en un poco de aceite de oliva.' },
    { id: 'cebolla', n: 'Cebolla', e: '🧅', kw: ['cebolla', 'sofrito', 'cebolleta'], temp: TODO, destaca: ['Fibra prebiótica', 'Quercetina'],
      col: 'Base del sofrito mediterráneo, que con aceite de oliva y tomate es de lo más saludable.',
      combina: 'Con tomate y aceite de oliva en sofrito.', cocina: 'Cruda en ensaladas conserva más compuestos; pochada es más digestiva.' },
    { id: 'ajo', n: 'Ajo', e: '🧄', kw: ['ajo', 'ajillo', 'ajos'], temp: TODO, destaca: ['Sabor sin sal'],
      col: 'Su efecto directo sobre el colesterol es pequeño, pero da mucho sabor sin sal ni grasa.',
      combina: 'Con verduras, legumbres y pescado.', cocina: 'Pícalo o aplástalo y espera unos 10 minutos antes de cocinarlo para que forme alicina.' },
    { id: 'calabaza', n: 'Calabaza', e: '🎃', kw: ['calabaza'], temp: T(8, 9, 10, 11, 0, 1), destaca: ['Betacaroteno', 'Fibra'],
      col: 'Dulce y saciante; en crema sustituye a platos más pesados.',
      combina: 'Con un poco de aceite de oliva: el betacaroteno se absorbe mejor con algo de grasa.', cocina: 'Al horno en dados o en crema con puerro. Pipas de calabaza por encima.' },
    { id: 'zanahoria', n: 'Zanahoria', e: '🥕', kw: ['zanahoria'], temp: TODO, destaca: ['Betacaroteno', 'Fibra'],
      col: 'Fibra soluble (pectina) y un tentempié crujiente en vez de snacks.',
      combina: 'Cocinada y con aceite de oliva absorbes más betacaroteno; cruda es un buen picoteo con hummus.', cocina: 'En bastones con hummus, rallada en ensalada o en el sofrito.' },
    { id: 'tomate', n: 'Tomate', e: '🍅', kw: ['tomate', 'gazpacho', 'salmorejo', 'pisto'], temp: T(5, 6, 7, 8, 9), destaca: ['Licopeno', 'Vitamina C'],
      col: 'Su licopeno es un antioxidante; el tomate es pilar de la dieta mediterránea.',
      combina: 'Cocinado con aceite de oliva (sofrito, tomate triturado) se absorbe mucho más licopeno.', cocina: 'En invierno, tomate triturado o en conserva sin azúcar añadido.' },
    { id: 'pimiento', n: 'Pimiento', e: '🫑', kw: ['pimiento', 'pisto', 'escalivada'], temp: T(6, 7, 8, 9, 10), destaca: ['Vitamina C', 'Antioxidantes'],
      col: 'El rojo tiene más vitamina C que una naranja.',
      combina: 'Crudo junto a legumbres o espinacas: su vitamina C ayuda a absorber el hierro vegetal.', cocina: 'Asado al horno (escalivada) o crudo en tiras.' },
    { id: 'berenjena', n: 'Berenjena', e: '🍆', kw: ['berenjena', 'escalivada', 'pisto'], temp: T(5, 6, 7, 8, 9), destaca: ['Fibra soluble'],
      col: 'Forma parte de la dieta «Portfolio», pensada para bajar el colesterol, por su fibra soluble.',
      combina: 'Asada con tomate y orégano.', cocina: 'Al horno, nunca frita: absorbe muchísimo aceite.' },
    { id: 'calabacin', n: 'Calabacín', e: '🥒', kw: ['calabacin'], temp: T(4, 5, 6, 7, 8, 9), destaca: ['Ligero', 'Potasio'],
      col: 'Muy ligero y versátil: sustituye parte de la pasta o el arroz.',
      combina: 'En tortilla, en crema o en espaguetis de calabacín con tomate.', cocina: 'A la plancha 3 minutos por lado.' },
    { id: 'judiaverde', n: 'Judías verdes', e: '🫛', kw: ['judia verde', 'judias verdes', 'vainas'], temp: T(4, 5, 6, 7, 8, 9), destaca: ['Fibra'],
      col: 'Fibra y volumen: un primer plato que sacia.',
      combina: 'Con patata y un hilo de aceite de oliva en crudo.', cocina: 'Las congeladas valen igual. Al vapor o salteadas con ajo.' },
    { id: 'guisante', n: 'Guisantes', e: '🫛', kw: ['guisante'], temp: T(1, 2, 3, 4, 5), destaca: ['Proteína vegetal', 'Fibra'],
      col: 'Son una legumbre fresca: proteína vegetal y fibra.',
      combina: 'Con huevo o con arroz integral.', cocina: 'Congelados, 5 minutos salteados.' },
    { id: 'haba', n: 'Habas', e: '🫘', kw: ['habas', 'haba'], temp: T(2, 3, 4, 5), destaca: ['Proteína vegetal', 'Fibra'],
      col: 'Otra legumbre fresca con mucha fibra.',
      combina: 'Salteadas con ajetes, sin jamón o con muy poco.', cocina: 'Las baby de bote o congeladas son muy cómodas.' },
    { id: 'esparrago', n: 'Espárragos', e: '🌱', kw: ['esparrago', 'trigueros'], temp: T(2, 3, 4, 5), destaca: ['Folato', 'Fibra'],
      col: 'Fibra y casi sin calorías.',
      combina: 'Con huevo en revuelto, en lugar de embutido.', cocina: 'Trigueros a la plancha con un poco de sal gorda.' },
    { id: 'setas', n: 'Champiñones y setas', e: '🍄', kw: ['champinon', 'seta', 'boletus', 'niscalo'], temp: TODO, destaca: ['Fibra (betaglucanos)', 'Pocas calorías'],
      col: 'Su textura sustituye a la carne o el embutido en muchos platos.',
      combina: 'Salteados con ajo y perejil en tortilla o en bocadillo.', cocina: 'A fuego fuerte y sin mover mucho, para que se doren.' },
    { id: 'hojas', n: 'Lechuga y hojas verdes', e: '🥗', kw: ['lechuga', 'ensalada', 'rucula', 'canonigo', 'escarola', 'endibia', 'brotes'], temp: TODO, destaca: ['Agua', 'Vitamina K'],
      col: 'Empezar la comida con ensalada hace que comas menos del plato principal.',
      combina: 'Con frutos secos, tomate y aceite de oliva virgen extra.', cocina: 'Aliña con aceite de oliva y vinagre o limón; evita las salsas de bote.' },
    { id: 'pepino', n: 'Pepino', e: '🥒', kw: ['pepino'], temp: T(5, 6, 7, 8), destaca: ['Agua', 'Fresco'],
      col: 'Hidratante y ligero.', combina: 'Con yogur natural y menta, o en gazpacho.', cocina: 'Crudo en ensalada.' },
    { id: 'remolacha', n: 'Remolacha', e: '🫜', kw: ['remolacha'], temp: T(9, 10, 11, 0, 1, 2, 3), destaca: ['Fibra', 'Nitratos'],
      col: 'Fibra y nitratos, que ayudan a la tensión arterial.', combina: 'Con naranja y nueces en ensalada.', cocina: 'La cocida envasada al vacío es muy práctica.' },
    { id: 'boniato', n: 'Boniato', e: '🍠', kw: ['boniato', 'batata'], temp: T(9, 10, 11, 0, 1), destaca: ['Fibra', 'Betacaroteno'],
      col: 'Más fibra que la patata y muy saciante.', combina: 'Con un poco de aceite de oliva y especias.', cocina: 'Al horno o en el microondas, nunca frito.' }
  ];

  /* Grupos que interesan para el colesterol */
  LS.GRUPOS = {
    legumbre: { n: 'Legumbres', e: '🫘', meta: 4, txt: 'al menos 4 a la semana', kw: ['lenteja', 'garbanzo', 'alubia', 'judion', 'judias blancas', 'judias pintas', 'judia blanca', 'judia pinta', 'fabada', 'hummus', 'humus', 'soja', 'edamame', 'cocido', 'potaje'] },
    pescado: { n: 'Pescado', e: '🐟', meta: 3, txt: '3 o más a la semana', kw: ['merluza', 'salmon', 'atun', 'bonito', 'sardina', 'caballa', 'boqueron', 'bacalao', 'dorada', 'lubina', 'pescado', 'trucha', 'rape', 'gallo', 'lenguado', 'emperador', 'anchoa', 'jurel', 'pescadilla', 'panga', 'abadejo'] },
    azul: { n: 'Pescado azul', e: '🐟', meta: 2, txt: 'prioridad dentro del pescado', kw: ['salmon', 'atun', 'bonito', 'sardina', 'caballa', 'boqueron', 'anchoa', 'trucha', 'emperador', 'jurel'] },
    frutosSecos: { n: 'Frutos secos', e: '🥜', meta: 3, txt: '3 o más a la semana, hasta 1 al día', kw: ['nuez', 'nueces', 'almendra', 'avellana', 'pistacho', 'cacahuete', 'frutos secos', 'anacardo'] },
    avena: { n: 'Avena e integrales', e: '🌾', meta: 5, txt: 'cada día si puedes', kw: ['avena', 'integral', 'salvado'] },
    procesado: { n: 'Procesados', e: '⚠️', meta: 0, txt: 'cuantos menos mejor', malo: true, kw: ['embutido', 'chorizo', 'salchichon', 'fuet', 'salami', 'mortadela', 'bacon', 'beicon', 'panceta', 'salchicha', 'hamburguesa', 'jamon york', 'pizza', 'bolleria', 'croissant', 'cruasan', 'donut', 'magdalena', 'galleta', 'patatas fritas', 'refresco', 'nuggets', 'precocinado', 'chips', 'kebab', 'sobrasada', 'nata', 'mantequilla', 'pastel', 'tarta'] }
  };

  const rx = {};
  const match = (texto, kw) => kw.some(k => {
    if (!rx[k]) rx[k] = new RegExp('(^|[^a-z])' + k.replace(/ /g, '\\s+') + '(s|es)?($|[^a-z])');
    return rx[k].test(texto);
  });
  /* Verduras y grupos encontrados en los platos de un día */
  LS.analizarDia = function (platos) {
    const t = norm(Object.values(platos || {}).join(' · '));
    let verduras = LS.VERDURAS.filter(v => match(t, v.kw)).map(v => v.id);
    if (verduras.includes('bruselas')) verduras = verduras.filter(v => v !== 'col' || /(^|[^a-z])(repollo|berza|lombarda|kale)/.test(t));
    return {
      verduras,
      grupos: Object.keys(LS.GRUPOS).filter(g => match(t, LS.GRUPOS[g].kw))
    };
  };

  /* Cambios fáciles */
  LS.CAMBIOS = [
    ['Mantequilla en la tostada', 'Aceite de oliva virgen extra y tomate'],
    ['Embutido en el bocadillo', 'Hummus, atún, huevo o pavo natural con verdura'],
    ['Galletas o bollería', 'Fruta y un puñado de nueces'],
    ['Pan blanco', 'Pan integral de verdad (harina integral como primer ingrediente)'],
    ['Refresco o cerveza', 'Agua con gas y limón, o cerveza 0,0'],
    ['Nata en salsas y cremas', 'Puerro pochado, patata o yogur natural'],
    ['Carne roja varias veces por semana', 'Legumbres 4 veces y pescado 3 veces'],
    ['Patatas fritas de bolsa', 'Frutos secos naturales o tostados sin sal'],
    ['Fritos', 'Horno, plancha, vapor o freidora de aire'],
    ['Queso curado a diario', 'Queso fresco o yogur natural'],
    ['Cereales de desayuno azucarados', 'Copos de avena con fruta'],
    ['Postre dulce', 'Fruta de temporada o yogur natural con canela']
  ];

  /* Lecciones (con una pregunta cada una) */
  LS.LECCIONES = [
    { id: 'l1', t: 'El colesterol en 2 minutos', e: '🫀',
      p: ['El colesterol viaja por la sangre en dos «transportes»: LDL (el que conviene bajar) y HDL (el que se lleva el sobrante).',
        'Cuando el LDL está alto, se va depositando en las paredes de las arterias. Por eso tu médico lo vigila.',
        'La comida, el ejercicio, no beber alcohol y bajar algo de peso suman. Funcionan junto a tu pastilla, no en su lugar.',
        'No dejes ni cambies la medicación sin hablarlo con tu médico, aunque mejoren tus hábitos.'],
      q: '¿Qué colesterol conviene bajar?', o: ['El HDL', 'El LDL', 'Los dos por igual'], c: 1, x: 'El LDL es el que se acumula en las arterias. El HDL ayuda a retirarlo.' },
    { id: 'l2', t: 'Grasas: cambia, no quites', e: '🫒',
      p: ['Las grasas saturadas suben el LDL: mantequilla, nata, embutidos, quesos curados, bollería, aceite de palma y de coco.',
        'Las insaturadas lo cuidan: aceite de oliva virgen extra, frutos secos, pescado azul y aguacate.',
        'Las trans son las peores: aparecen como «grasas parcialmente hidrogenadas» en algunos ultraprocesados.',
        'La idea no es comer sin grasa, sino cambiar unas por otras.'],
      q: '¿Qué grasa es la mejor para cocinar y aliñar?', o: ['Mantequilla', 'Aceite de oliva virgen extra', 'Aceite de coco'], c: 1, x: 'El aceite de oliva virgen extra es grasa insaturada y es la base de la dieta mediterránea.' },
    { id: 'l3', t: 'La fibra que atrapa colesterol', e: '🌾',
      p: ['La fibra soluble forma una especie de gel en el intestino que ayuda a eliminar colesterol.',
        'La avena es la estrella: la Unión Europea reconoce que su betaglucano baja el colesterol si tomas 3 g al día.',
        'Otras fuentes: legumbres, manzana, cítricos, berenjena, zanahoria y alcachofa.',
        'Truco: un desayuno de copos de avena con fruta y nueces junta tres cosas buenas a la vez.'],
      q: '¿Qué desayuno aporta más fibra soluble?', o: ['Tostada de pan blanco con mantequilla', 'Copos de avena con manzana', 'Cereales azucarados'], c: 1, x: 'La avena y la manzana tienen fibra soluble; el pan blanco y los cereales azucarados apenas.' },
    { id: 'l4', t: 'Legumbres: tu nueva carne', e: '🫘',
      p: ['La AESAN (Agencia Española de Seguridad Alimentaria) recomienda al menos 4 raciones de legumbres a la semana, hasta llegar a tomarlas cada día.',
        'Aportan proteína vegetal, mucha fibra y nada de colesterol.',
        'Los botes de garbanzos, lentejas y alubias cocidas de Mercadona o Consum son perfectos: lávalos bajo el grifo y en 10 minutos tienes plato.',
        'Si te sientan pesadas, empieza con raciones pequeñas, lentejas rojas o hummus.'],
      q: '¿Cuántas raciones de legumbres a la semana recomienda la AESAN como mínimo?', o: ['1', '2', '4'], c: 2, x: 'Al menos 4 a la semana, y mejor si llegas a tomarlas a diario.' },
    { id: 'l5', t: 'Frutos secos y pescado azul', e: '🐟',
      p: ['Frutos secos: un puñado de 20-30 g, naturales o tostados, sin sal ni azúcar. Al menos 3 veces por semana y mejor a diario.',
        'Pescado: 3 o más raciones por semana, priorizando el azul: sardina, caballa, boquerón, salmón, bonito.',
        'El omega-3 del pescado azul ayuda sobre todo a bajar los triglicéridos.',
        'Las latas de sardinas, caballa o atún al natural o en aceite de oliva cuentan y son muy cómodas.'],
      q: '¿Qué es una buena ración de frutos secos?', o: ['Una bolsa entera de 150 g', 'Un puñado de 20-30 g', 'Frutos secos fritos con sal'], c: 1, x: 'Un puñado (20-30 g) naturales o tostados, sin sal ni azúcar.' },
    { id: 'l6', t: 'Lo que conviene limitar', e: '🚫',
      p: ['Carne procesada (embutidos, salchichas, bacon, hamburguesas industriales): lo menos posible.',
        'Carne: como máximo 3 raciones a la semana, mejor de ave o conejo.',
        'Bollería, galletas, snacks salados, precocinados y comida rápida: mucha grasa saturada, azúcar y sal.',
        'Refrescos y alcohol: suben los triglicéridos y el peso. Tu contador sin cerveza ya está trabajando a favor.',
        'Ojo con los reclamos: «sin colesterol» o «light» no significan que un producto sea sano.'],
      q: 'Para merendar, ¿qué es mejor?', o: ['Galletas «digestive»', 'Una pieza de fruta y unas nueces', 'Un bollo «light»'], c: 1, x: 'Fruta y frutos secos: fibra y grasa buena. Las galletas y los bollos, aunque digan «light» o «digestive», suelen llevar grasa saturada y azúcar.' },
    { id: 'l7', t: 'Lee la etiqueta en 10 segundos', e: '🏷️',
      p: ['Mira siempre la columna «por 100 g».',
        'Grasas saturadas: más de 5 g es mucho; 1,5 g o menos es poco.',
        'Azúcares: más de 22,5 g es mucho; 5 g o menos es poco.',
        'Sal: más de 1,5 g es mucho; 0,3 g o menos es poco.',
        'En la lista de ingredientes, el primero es el que más hay. Evita «aceite de palma» y «grasa parcialmente hidrogenada».'],
      q: 'Un paté tiene 9 g de grasas saturadas por 100 g. ¿Es…?', o: ['Bajo en saturadas', 'Medio', 'Alto en saturadas'], c: 2, x: 'Más de 5 g por 100 g ya se considera alto en grasas saturadas.' },
    { id: 'l8', t: 'Esteroles vegetales', e: '🥛',
      p: ['Son sustancias de las plantas que se añaden a algunos yogures, leches o margarinas.',
        'Tomando entre 1,5 y 3 g al día bajan el LDL entre un 7 y un 12 %, y el efecto aparece en 2-3 semanas.',
        'Son un complemento, no un sustituto de la medicación ni de comer bien.',
        'Como ya tomas pastilla para el colesterol, coméntalo con tu médico antes de añadirlos.'],
      q: '¿Qué son los esteroles vegetales?', o: ['Un medicamento', 'Un complemento añadido a algunos alimentos', 'Un tipo de grasa saturada'], c: 1, x: 'Son compuestos de origen vegetal añadidos a algunos alimentos. Pueden ayudar, pero no sustituyen la medicación.' },
    { id: 'l9', t: 'Mejor juntos', e: '🤝',
      p: ['Vitamina C + hierro vegetal: legumbres o espinacas con pimiento, tomate o limón; o una naranja de postre.',
        'Tomate + aceite de oliva: el sofrito aprovecha mucho mejor el licopeno.',
        'Zanahoria, calabaza o boniato + un poco de aceite: el betacaroteno necesita grasa para absorberse.',
        'Legumbre + cereal: lentejas con arroz integral dan una proteína más completa.',
        'Cúrcuma + pimienta negra: la pimienta multiplica la absorción de la cúrcuma.'],
      q: '¿Qué postre ayuda a absorber el hierro de unas lentejas?', o: ['Un flan', 'Una naranja o unas mandarinas', 'Un café'], c: 1, x: 'La vitamina C de los cítricos mejora la absorción del hierro vegetal. El café y el té la dificultan si los tomas justo después.' },
    { id: 'l10', t: 'Hábitos que suman', e: '🍽️',
      p: ['El plato ideal: mitad verdura, un cuarto de proteína (legumbre, pescado, huevo, ave) y un cuarto de cereal integral o patata.',
        'Cocina al horno, a la plancha, al vapor o con freidora de aire; reserva los fritos para ocasiones.',
        'Come despacio, sin pantallas, y espera unos minutos antes de repetir.',
        'Planifica la compra el domingo: lo que no entra en casa, no se come.',
        'El ejercicio sube el HDL y caminar a diario ayuda a todo lo demás.'],
      q: 'En el plato ideal, ¿cuánto espacio ocupa la verdura?', o: ['Un cuarto', 'La mitad', 'Casi nada'], c: 1, x: 'La mitad del plato verdura y hortalizas, crudas o cocinadas.' }
  ];

  LS.FUENTES_NUTRI = [
    ['AESAN: recomendaciones dietéticas para la población española (2022)', 'https://www.aesan.gob.es/AECOSAN/web/noticias_y_actualizaciones/noticias/2022/recomendaciones_dieteticas.htm'],
    ['EFSA: esteroles y estanoles vegetales y colesterol', 'https://www.efsa.europa.eu/en/press/news/blood-cholesterol-reduction-health-claims-phytosterols-can'],
    ['EFSA: betaglucano de avena y colesterol', 'https://www.efsa.europa.eu/en/efsajournal/pub/1885'],
    ['Reglamento (UE) 686/2014: esteroles 1,5-3 g/día, LDL −7 a −12 %', 'https://eur-lex.europa.eu/eli/reg/2014/686/oj']
  ];
})();
