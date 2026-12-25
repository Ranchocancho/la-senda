/* La Senda · batch cooking: biblioteca de elaboraciones + 12 planes + creador propio */
window.LS = window.LS || {};

(function () {
  const LS = window.LS;

  LS.BATCH_BENEFICIOS = [
    ['🧠', 'Menos decisiones con hambre', 'Cuando llegas cansado y sin nada pensado, ganan el picoteo, la pizza o la cerveza. Con el táper listo, la opción sana es también la más fácil.'],
    ['📊', 'Planificar se asocia a comer mejor', 'En un estudio francés con más de 40.000 adultos, quienes planificaban sus comidas comían más variado, seguían mejor las recomendaciones y tenían menos obesidad. Es una asociación, no una prueba de causa, pero apunta en la misma dirección que todo lo demás.'],
    ['⏱️', 'Ahorras tiempo', 'Entre 1 y 2 horas el domingo sustituyen a 30-45 minutos cada día. Entre semana solo calientas y, como mucho, haces un pescado en 10 minutos.'],
    ['💶', 'Ahorras dinero y tiras menos', 'Compras con lista, aprovechas formatos grandes y no se te pudre la verdura en el cajón.'],
    ['🥦', 'Más verdura y legumbre sin esfuerzo', 'Los planes llevan legumbre varios días, pescado 3 veces y muchas verduras distintas.'],
    ['🧂', 'Tú controlas la sal y la grasa', 'La comida casera lleva aceite de oliva y especias en lugar de la sal y las grasas de los precocinados.']
  ];

  LS.BATCH_SEGURIDAD = [
    'Guarda todo en la nevera antes de 2 horas desde que lo cocinas. Repártelo en tápers pequeños: se enfría antes.',
    'Nevera a 4 °C o menos.',
    'Guisos, legumbres, cremas y carne cocinada: 3-4 días en la nevera.',
    'El pescado cocinado aguanta solo 1-2 días: por eso en los planes el pescado se hace en el momento (10 minutos) o es de lata.',
    'Lo que comerás el jueves y el viernes, al congelador el mismo domingo. Aguanta 3-4 meses.',
    'Descongela en la nevera la noche anterior, nunca en la encimera.',
    'Recalienta hasta que humee por todas partes, y solo una vez.',
    'El arroz cocido, enfríalo rápido y cómelo en 1-2 días o congélalo.'
  ];

  /* ---------- Biblioteca de elaboraciones ----------
     tipo: horno | olla (fuego largo) | fuego (sartén corta) | vapor | frio */
  const E = {};
  const e = (id, o) => { E[id] = Object.assign({ id, congela: false }, o); };
  // Legumbres
  e('lentejas', { n: 'Lentejas con verduras', e: '🥣', cat: 'legumbre', tipo: 'olla', min: 25, raciones: 4, dias: 4, congela: true, receta: 'lentejas',
    ing: [['2 botes (800 g)', 'lentejas cocidas', 'Conservas'], ['2', 'puerros', 'Fruta y verdura'], ['2', 'zanahorias', 'Fruta y verdura'], ['1', 'pimiento rojo', 'Fruta y verdura'], ['½ l', 'caldo de verduras', 'Despensa']],
    pasos: ['Sofríe puerro, zanahoria y pimiento picados 8 minutos.', 'Lentejas lavadas, comino, pimentón y caldo; 10 minutos.', 'Reparte en 4 tápers. Congela 1.'] });
  e('garbanzosEsp', { n: 'Garbanzos con espinacas', e: '🍲', cat: 'legumbre', tipo: 'olla', min: 20, raciones: 4, dias: 4, congela: true, receta: 'garbanzos',
    ing: [['2 botes (800 g)', 'garbanzos cocidos', 'Conservas'], ['400 g', 'espinacas congeladas', 'Congelados'], ['1', 'cebolla', 'Fruta y verdura'], ['3 dientes', 'ajo', 'Fruta y verdura'], ['½ bote', 'tomate triturado', 'Conservas']],
    pasos: ['Pica el ajo y deja reposar. Sofríe cebolla y ajo.', 'Tomate, pimentón, comino y espinacas; 8 minutos.', 'Garbanzos lavados y un poco de agua; 5 minutos. Congela 1 ración.'] });
  e('alubias', { n: 'Alubias blancas con acelgas', e: '🫘', cat: 'legumbre', tipo: 'olla', min: 20, raciones: 4, dias: 4, congela: true, receta: 'alubias',
    ing: [['2 botes (800 g)', 'alubias blancas cocidas', 'Conservas'], ['600 g', 'acelgas', 'Fruta y verdura'], ['1', 'cebolla', 'Fruta y verdura'], ['½ l', 'caldo de verduras', 'Despensa']],
    pasos: ['Pocha la cebolla, añade las acelgas 5 minutos.', 'Alubias, pimentón y caldo; 8 minutos.', 'Congela 1 ración.'] });
  e('chili', { n: 'Chili de alubias rojas', e: '🌶️', cat: 'legumbre', tipo: 'olla', min: 25, raciones: 4, dias: 4, congela: true, receta: 'chiliAlubias',
    ing: [['2 botes (800 g)', 'alubias rojas cocidas', 'Conservas'], ['2', 'pimientos', 'Fruta y verdura'], ['1', 'cebolla', 'Fruta y verdura'], ['1 bote', 'tomate triturado', 'Conservas'], ['1 lata', 'maíz dulce', 'Conservas']],
    pasos: ['Sofríe cebolla y pimientos 8 minutos.', 'Comino, pimentón, tomate, alubias y maíz; 15 minutos.', 'Congela 1 ración.'] });
  e('lentejasRojas', { n: 'Lentejas rojas con calabaza y curry', e: '🍛', cat: 'legumbre', tipo: 'olla', min: 25, raciones: 4, dias: 4, congela: true, receta: 'lentejasRojas',
    ing: [['250 g', 'lentejas rojas (peladas)', 'Despensa'], ['400 g', 'calabaza', 'Fruta y verdura'], ['1', 'cebolla', 'Fruta y verdura'], ['1 bote pequeño', 'tomate triturado', 'Conservas']],
    pasos: ['Sofríe la cebolla 5 minutos, añade calabaza, cúrcuma y pimienta negra.', 'Lentejas sin remojo, tomate y 750 ml de agua; 15-18 minutos.', 'Congela 1 ración.'] });
  e('potaje', { n: 'Potaje de garbanzos con col', e: '🍲', cat: 'legumbre', tipo: 'olla', min: 30, raciones: 4, dias: 4, congela: true, receta: 'garbanzosBerza',
    ing: [['2 botes (800 g)', 'garbanzos cocidos', 'Conservas'], ['¼', 'col o repollo', 'Fruta y verdura'], ['300 g', 'calabaza', 'Fruta y verdura'], ['1', 'cebolla', 'Fruta y verdura'], ['1 l', 'caldo de verduras', 'Despensa']],
    pasos: ['Sofríe cebolla y ajo, añade la col en tiras y la calabaza.', 'Pimentón, laurel y caldo; 12 minutos.', 'Garbanzos; 5 minutos más. Congela 1 ración.'] });
  e('hummus', { n: 'Hummus casero', e: '🥕', cat: 'legumbre', tipo: 'frio', min: 10, raciones: 4, dias: 4, receta: 'hummus',
    ing: [['1 bote (400 g)', 'garbanzos cocidos', 'Conservas'], ['1 cucharada', 'tahini', 'Despensa'], ['1', 'limón', 'Fruta y verdura']],
    pasos: ['Tritura garbanzos, tahini, limón, ajo, aceite, comino y agua.', 'Guarda en un tarro.'] });
  e('ensLentejas', { n: 'Ensalada de lentejas', e: '🥗', cat: 'legumbre', tipo: 'frio', min: 10, raciones: 3, dias: 3, receta: 'ensaladaLentejas',
    ing: [['1 bote (400 g)', 'lentejas cocidas', 'Conservas'], ['1', 'pimiento rojo', 'Fruta y verdura'], ['½', 'cebolla morada', 'Fruta y verdura'], ['2', 'tomates', 'Fruta y verdura']],
    pasos: ['Pica la verdura pequeña y mézclala con las lentejas lavadas.', 'Aliña al servir.'] });
  e('ensGarbanzos', { n: 'Ensalada de garbanzos', e: '🥗', cat: 'legumbre', tipo: 'frio', min: 10, raciones: 3, dias: 3,
    ing: [['1 bote (400 g)', 'garbanzos cocidos', 'Conservas'], ['1', 'pepino', 'Fruta y verdura'], ['1', 'pimiento verde', 'Fruta y verdura'], ['2', 'tomates', 'Fruta y verdura'], ['½', 'cebolla morada', 'Fruta y verdura']],
    pasos: ['Pica todo pequeño y mezcla con los garbanzos lavados.', 'Aliña con aceite, vinagre y comino al servir.'] });
  // Verduras
  e('bandeja', { n: 'Bandeja de verduras asadas', e: '🫑', cat: 'verdura', tipo: 'horno', min: 35, raciones: 4, dias: 4,
    ing: [['½', 'calabaza', 'Fruta y verdura'], ['1', 'coliflor', 'Fruta y verdura'], ['2', 'cebollas', 'Fruta y verdura'], ['1', 'pimiento verde', 'Fruta y verdura']],
    pasos: ['Trocea todo, mezcla con aceite, cúrcuma y pimienta negra.', 'Horno a 200 °C 35 minutos.'] });
  e('coles', { n: 'Coles de Bruselas y coliflor asadas', e: '🥬', cat: 'verdura', tipo: 'horno', min: 25, raciones: 4, dias: 4, receta: 'bruselas',
    ing: [['400 g', 'coles de Bruselas', 'Congelados'], ['1', 'coliflor', 'Fruta y verdura']],
    pasos: ['Coles por la mitad, coliflor en ramilletes, aceite, cúrcuma y pimienta.', 'Horno a 200 °C 25 minutos.'] });
  e('escalivada', { n: 'Escalivada', e: '🍆', cat: 'verdura', tipo: 'horno', min: 40, raciones: 4, dias: 4, receta: 'escalivada',
    ing: [['2', 'berenjenas', 'Fruta y verdura'], ['2', 'pimientos rojos', 'Fruta y verdura'], ['2', 'cebollas', 'Fruta y verdura']],
    pasos: ['Asa enteras a 200 °C 40 minutos.', 'Pela, corta en tiras y aliña con aceite.'] });
  e('pisto', { n: 'Pisto grande', e: '🍅', cat: 'verdura', tipo: 'olla', min: 35, raciones: 5, dias: 4, congela: true, receta: 'pistoHuevo',
    ing: [['2', 'calabacines', 'Fruta y verdura'], ['1', 'berenjena', 'Fruta y verdura'], ['2', 'pimientos', 'Fruta y verdura'], ['2', 'cebollas', 'Fruta y verdura'], ['1 bote', 'tomate triturado', 'Conservas']],
    pasos: ['Sofríe cebolla y pimientos 10 minutos.', 'Berenjena y calabacín 10 minutos.', 'Tomate y 15 minutos más.'] });
  e('cremaCalabaza', { n: 'Crema de calabaza y puerro', e: '🎃', cat: 'verdura', tipo: 'olla', min: 25, raciones: 4, dias: 4, congela: true, receta: 'crema',
    ing: [['800 g', 'calabaza', 'Fruta y verdura'], ['1', 'puerro', 'Fruta y verdura'], ['1', 'patata', 'Fruta y verdura']],
    pasos: ['Pocha el puerro, añade calabaza y patata y cubre de agua.', 'Cuece 20 minutos y tritura.'] });
  e('cremaCalabacin', { n: 'Crema de calabacín', e: '🥒', cat: 'verdura', tipo: 'olla', min: 20, raciones: 4, dias: 4, congela: true,
    ing: [['3', 'calabacines', 'Fruta y verdura'], ['1', 'puerro', 'Fruta y verdura'], ['1', 'patata', 'Fruta y verdura']],
    pasos: ['Pocha el puerro, añade calabacín y patata, cubre justo de agua.', '15 minutos y tritura.'] });
  e('cremaBrocoli', { n: 'Crema de brócoli', e: '🥦', cat: 'verdura', tipo: 'olla', min: 20, raciones: 4, dias: 3, congela: true,
    ing: [['1', 'brócoli', 'Fruta y verdura'], ['1', 'puerro', 'Fruta y verdura'], ['1', 'patata', 'Fruta y verdura']],
    pasos: ['Pocha el puerro, añade patata y agua; 10 minutos.', 'Añade el brócoli solo los últimos 5 minutos y tritura.'] });
  e('porrusalda', { n: 'Porrusalda', e: '🥔', cat: 'verdura', tipo: 'olla', min: 25, raciones: 4, dias: 4, congela: true, receta: 'porrusalda',
    ing: [['4', 'puerros', 'Fruta y verdura'], ['2', 'patatas', 'Fruta y verdura'], ['2', 'zanahorias', 'Fruta y verdura'], ['1 l', 'caldo de verduras', 'Despensa']],
    pasos: ['Pocha los puerros en rodajas.', 'Patata, zanahoria y caldo; 20 minutos.'] });
  e('menestra', { n: 'Menestra con alcachofa', e: '🌿', cat: 'verdura', tipo: 'fuego', min: 15, raciones: 4, dias: 3, receta: 'menestra',
    ing: [['1 bolsa (600 g)', 'menestra de verduras congelada', 'Congelados'], ['1 bote', 'corazones de alcachofa', 'Conservas'], ['1', 'cebolla', 'Fruta y verdura']],
    pasos: ['Pocha cebolla y ajo.', 'Saltea la menestra 10 minutos y añade las alcachofas.'] });
  e('vapor', { n: 'Brócoli y judías verdes al vapor', e: '🥦', cat: 'verdura', tipo: 'vapor', min: 8, raciones: 4, dias: 3,
    ing: [['1', 'brócoli', 'Fruta y verdura'], ['400 g', 'judías verdes congeladas', 'Congelados']],
    pasos: ['Al vapor o en el microondas 5 minutos, al dente.', 'Enfría y guarda.'] });
  e('setas', { n: 'Salteado de champiñones y espinacas', e: '🍄', cat: 'verdura', tipo: 'fuego', min: 10, raciones: 3, dias: 3,
    ing: [['2 bandejas', 'champiñón laminado', 'Fruta y verdura'], ['1 bolsa', 'espinacas frescas', 'Fruta y verdura'], ['3 dientes', 'ajo', 'Fruta y verdura']],
    pasos: ['Pica el ajo y deja reposar. Saltea el champiñón a fuego fuerte 6 minutos.', 'Añade ajo y espinacas 1 minuto.'] });
  e('lombarda', { n: 'Lombarda con manzana', e: '🟣', cat: 'verdura', tipo: 'fuego', min: 15, raciones: 4, dias: 4, receta: 'lombarda',
    ing: [['1 bote', 'lombarda cocida', 'Conservas'], ['1', 'manzana', 'Fruta y verdura'], ['1', 'cebolla', 'Fruta y verdura']],
    pasos: ['Pocha la cebolla, añade la manzana y luego la lombarda escurrida; 10 minutos.'] });
  e('crudas', { n: 'Bastones de verdura cruda', e: '🥕', cat: 'verdura', tipo: 'frio', min: 10, raciones: 5, dias: 4,
    ing: [['4', 'zanahorias', 'Fruta y verdura'], ['1', 'pepino', 'Fruta y verdura'], ['1', 'pimiento rojo', 'Fruta y verdura']],
    pasos: ['Corta en bastones.', 'Guarda en un táper con un poco de agua: crujientes toda la semana.'] });
  e('gazpacho', { n: 'Gazpacho', e: '🍅', cat: 'verdura', tipo: 'frio', min: 10, raciones: 5, dias: 3,
    ing: [['1 kg', 'tomates maduros', 'Fruta y verdura'], ['1', 'pepino', 'Fruta y verdura'], ['1', 'pimiento verde', 'Fruta y verdura'], ['1 diente', 'ajo', 'Fruta y verdura']],
    pasos: ['Tritura todo con aceite de oliva, vinagre y un poco de sal.', 'Cuela si quieres y guarda en una botella.'] });
  // Proteínas
  e('polloLimon', { n: 'Pollo al limón al horno', e: '🍗', cat: 'proteina', tipo: 'horno', min: 40, raciones: 4, dias: 3, congela: true,
    ing: [['6', 'contramuslos de pollo sin piel', 'Carne'], ['2', 'limones', 'Fruta y verdura']],
    pasos: ['Adoba con limón, ajo, tomillo, pimentón y aceite.', 'Horno a 200 °C 35-40 minutos. Congela 2 raciones.'] });
  e('polloPimenton', { n: 'Pollo al pimentón', e: '🍗', cat: 'proteina', tipo: 'horno', min: 35, raciones: 4, dias: 3, congela: true, receta: 'polloPimientos',
    ing: [['6', 'contramuslos de pollo sin piel', 'Carne'], ['1', 'limón', 'Fruta y verdura']],
    pasos: ['Adoba con pimentón de la Vera, ajo y limón.', 'Horno a 200 °C 35 minutos. Congela 2 raciones.'] });
  e('pavoPimientos', { n: 'Pavo con pimientos al horno', e: '🦃', cat: 'proteina', tipo: 'horno', min: 25, raciones: 4, dias: 3, congela: true,
    ing: [['600 g', 'filetes de pavo', 'Carne'], ['2', 'pimientos', 'Fruta y verdura'], ['1', 'cebolla', 'Fruta y verdura']],
    pasos: ['Pavo en tiras con pimientos y cebolla en una bandeja.', 'Horno a 200 °C 25 minutos. Congela 2 raciones.'] });
  e('pavoTiras', { n: 'Pavo en tiras con especias', e: '🦃', cat: 'proteina', tipo: 'fuego', min: 10, raciones: 3, dias: 3, congela: true,
    ing: [['450 g', 'filetes de pavo', 'Carne']],
    pasos: ['Tiras adobadas con pimentón, ajo en polvo, orégano y aceite.', 'Saltea a fuego fuerte 5 minutos.'] });
  e('albondigas', { n: 'Albóndigas de pavo al horno', e: '🧆', cat: 'proteina', tipo: 'horno', min: 25, raciones: 4, dias: 3, congela: true,
    ing: [['500 g', 'carne picada de pavo o pollo', 'Carne'], ['1', 'huevo', 'Lácteos y huevos'], ['3 cucharadas', 'copos de avena', 'Despensa'], ['1 diente', 'ajo', 'Fruta y verdura']],
    pasos: ['Mezcla la carne con huevo, avena, ajo picado, perejil y pimienta.', 'Haz bolitas (¡tarea para las niñas!) y hornea a 200 °C 18-20 minutos.', 'Congela la mitad.'] });
  e('tortilla', { n: 'Tortilla de verduras al horno', e: '🍳', cat: 'proteina', tipo: 'horno', min: 25, raciones: 4, dias: 3,
    ing: [['6', 'huevos', 'Lácteos y huevos'], ['1', 'calabacín', 'Fruta y verdura'], ['1', 'cebolla', 'Fruta y verdura'], ['1 puñado', 'espinacas', 'Fruta y verdura']],
    pasos: ['Pocha la cebolla y el calabacín.', 'Mezcla con los huevos batidos y espinacas en una fuente con papel.', 'Horno a 180 °C 20 minutos. Corta en porciones.'] });
  e('huevos', { n: 'Huevos cocidos', e: '🥚', cat: 'proteina', tipo: 'fuego', min: 10, raciones: 6, dias: 5,
    ing: [['6', 'huevos', 'Lácteos y huevos']],
    pasos: ['Cuece 10 minutos y enfría en agua fría.', 'Guárdalos con cáscara.'] });
  e('salmonHorno', { n: 'Salmón al horno (para el lunes)', e: '🐟', cat: 'pescado', tipo: 'horno', min: 15, raciones: 2, dias: 1,
    ing: [['2 lomos', 'salmón', 'Pescadería'], ['1', 'limón', 'Fruta y verdura']],
    pasos: ['Horno a 200 °C 12-15 minutos con limón y eneldo.', 'Solo aguanta 1-2 días: cómelo el lunes.'] });
  // Cereales y tubérculos
  e('arroz', { n: 'Arroz integral cocido', e: '🍚', cat: 'cereal', tipo: 'olla', min: 35, raciones: 4, dias: 2, congela: true,
    ing: [['300 g', 'arroz integral', 'Despensa']],
    pasos: ['Cuece 30-35 minutos, escurre y enfría extendido.', '2 raciones a la nevera y 2 al congelador.'] });
  e('quinoa', { n: 'Quinoa cocida', e: '🌾', cat: 'cereal', tipo: 'fuego', min: 15, raciones: 4, dias: 3, congela: true,
    ing: [['250 g', 'quinoa', 'Despensa']],
    pasos: ['Lávala bien y cuece 12-15 minutos.', 'Escurre y enfría.'] });
  e('pasta', { n: 'Pasta integral cocida', e: '🍝', cat: 'cereal', tipo: 'fuego', min: 12, raciones: 3, dias: 3,
    ing: [['250 g', 'pasta integral', 'Despensa']],
    pasos: ['Cuece al dente, escurre y mezcla con un hilo de aceite para que no se pegue.'] });
  e('patatas', { n: 'Patatas cocidas', e: '🥔', cat: 'cereal', tipo: 'olla', min: 25, raciones: 4, dias: 3,
    ing: [['4', 'patatas medianas', 'Fruta y verdura']],
    pasos: ['Cuece con piel 20-25 minutos.', 'Enfría: frías tienen almidón resistente.'] });
  e('boniatos', { n: 'Boniatos asados', e: '🍠', cat: 'cereal', tipo: 'horno', min: 40, raciones: 4, dias: 4,
    ing: [['4', 'boniatos', 'Fruta y verdura']],
    pasos: ['Pínchalos y ásalos a 200 °C 40 minutos.'] });
  // Salsas y desayunos
  e('tomate', { n: 'Salsa de tomate casera', e: '🥫', cat: 'salsa', tipo: 'olla', min: 25, raciones: 6, dias: 5, congela: true,
    ing: [['2 botes', 'tomate triturado', 'Conservas'], ['1', 'cebolla', 'Fruta y verdura'], ['2 dientes', 'ajo', 'Fruta y verdura']],
    pasos: ['Pocha cebolla y ajo, añade el tomate y orégano.', '20 minutos a fuego suave. Sin azúcar.'] });
  e('salsaYogur', { n: 'Salsa de yogur y limón', e: '🥣', cat: 'salsa', tipo: 'frio', min: 5, raciones: 4, dias: 4,
    ing: [['2', 'yogures naturales', 'Lácteos y huevos'], ['½', 'limón', 'Fruta y verdura']],
    pasos: ['Mezcla yogur, limón, ajo rallado, comino y un hilo de aceite.'] });
  e('avenaNoche', { n: 'Tarros de avena para 3 desayunos', e: '🍎', cat: 'desayuno', tipo: 'frio', min: 10, raciones: 3, dias: 3, receta: 'avenaNoche',
    ing: [['120 g', 'copos de avena', 'Despensa'], ['3', 'yogures naturales', 'Lácteos y huevos'], ['2', 'manzanas', 'Fruta y verdura'], ['1 bolsa', 'nueces naturales', 'Despensa']],
    pasos: ['En 3 tarros: avena, yogur, un poco de leche y manzana rallada.', 'Nueces y canela por encima al comer.'] });
  LS.BATCH_ELAB = E;
  LS.BATCH_CATS = { legumbre: '🫘 Legumbres', verdura: '🥦 Verduras', proteina: '🍗 Proteínas', pescado: '🐟 Pescado', cereal: '🍚 Cereales y patata', salsa: '🥫 Salsas', desayuno: '☀️ Desayunos' };

  /* ---------- Planes ---------- */
  const INV = [10, 11, 0, 1, 2], PRI = [2, 3, 4, 5], VER = [5, 6, 7, 8], OTO = [8, 9, 10, 11], TODO = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const P = [];
  const plan = o => P.push(o);
  plan({ id: 'cuchara', n: 'Invierno de cuchara', e: '🥣', color: '#a0522d', meses: INV.concat(OTO), tags: ['legumbre'],
    resumen: 'Lentejas, crema de calabaza, pollo al limón y una bandeja de verduras asadas.',
    elab: ['lentejas', 'cremaCalabaza', 'polloLimon', 'bandeja', 'arroz', 'huevos'],
    semana: [['Lunes', 'Lentejas con verduras · mandarina', 'Crema de calabaza + tortilla francesa'], ['Martes', 'Pollo al limón + verduras asadas + arroz', 'Ensalada con huevo cocido, atún y nueces'], ['Miércoles', 'Lentejas · naranja', 'Merluza a la plancha (10 min) + verduras asadas'], ['Jueves', 'Pollo + arroz (congelador) + ensalada', 'Crema (congelador) + tostada con sardinas'], ['Viernes', 'Lentejas (congelador)', 'Revuelto de champiñones y espinacas']],
    frescos: [['2 lomos', 'merluza', 'Pescadería'], ['1 lata', 'sardinas en aceite de oliva', 'Conservas'], ['1 lata', 'atún al natural', 'Conservas'], ['1 bandeja', 'champiñón laminado', 'Fruta y verdura'], ['1 bolsa', 'espinacas frescas', 'Fruta y verdura'], ['2 bolsas', 'ensalada variada', 'Fruta y verdura'], ['6', 'huevos', 'Lácteos y huevos'], ['1 kg', 'mandarinas y naranjas', 'Fruta y verdura'], ['1', 'pan integral', 'Panadería']],
    sin: ['fibra_soluble', 'vitc_hierro', 'betacaroteno', 'curcuma'] });
  plan({ id: 'garbanzos', n: 'Garbanzos y pisto', e: '🍆', color: '#c44536', meses: TODO, tags: ['legumbre', 'pescado'],
    resumen: 'Garbanzos con espinacas, un pisto para tres platos, verduras al vapor y hummus.',
    elab: ['garbanzosEsp', 'pisto', 'vapor', 'patatas', 'pavoTiras', 'hummus'],
    semana: [['Lunes', 'Garbanzos con espinacas · naranja', 'Pisto con huevo'], ['Martes', 'Pavo + brócoli y judías + patata', 'Ensalada de patata, judías verdes y caballa en lata'], ['Miércoles', 'Garbanzos · kiwi', 'Salmón en papillote (15 min) + brócoli'], ['Jueves', 'Pasta integral con pisto y atún', 'Hummus con bastones + tortilla'], ['Viernes', 'Garbanzos (congelador)', 'Pisto (congelador) con bacalao']],
    frescos: [['2 lomos', 'salmón', 'Pescadería'], ['2 lomos', 'bacalao congelado', 'Congelados'], ['2 latas', 'caballa en aceite de oliva', 'Conservas'], ['2 latas', 'atún al natural', 'Conservas'], ['250 g', 'pasta integral', 'Despensa'], ['6', 'huevos', 'Lácteos y huevos'], ['1 bolsa', 'zanahorias', 'Fruta y verdura'], ['1 kg', 'naranjas y kiwis', 'Fruta y verdura']],
    sin: ['vitc_hierro', 'licopeno', 'fibra_soluble', 'omega3'] });
  plan({ id: 'alubias', n: 'Alubias y crucíferas', e: '🥬', color: '#588157', meses: INV, tags: ['legumbre', 'pescado'],
    resumen: 'Alubias con acelgas, porrusalda, coles asadas, pavo con pimientos y ensalada de lentejas.',
    elab: ['alubias', 'porrusalda', 'coles', 'pavoPimientos', 'ensLentejas', 'arroz'],
    semana: [['Lunes', 'Alubias con acelgas · mandarina', 'Porrusalda + huevo cocido'], ['Martes', 'Pavo + coles asadas + arroz', 'Ensalada de lentejas con atún'], ['Miércoles', 'Alubias · naranja', 'Ensalada de lentejas con sardinas + coles asadas'], ['Jueves', 'Pavo + arroz (congelador) + ensalada', 'Porrusalda (congelador) + merluza a la plancha'], ['Viernes', 'Alubias (congelador)', 'Revuelto de champiñones y espinacas']],
    frescos: [['2 latas', 'atún al natural', 'Conservas'], ['2 latas', 'sardinas en aceite de oliva', 'Conservas'], ['2 lomos', 'merluza', 'Pescadería'], ['6', 'huevos', 'Lácteos y huevos'], ['1 bandeja', 'champiñón laminado', 'Fruta y verdura'], ['1 bolsa', 'espinacas frescas', 'Fruta y verdura'], ['1 kg', 'mandarinas y naranjas', 'Fruta y verdura']],
    sin: ['cruciferas', 'curcuma', 'prebiotico', 'vitc_hierro'] });
  plan({ id: 'colores', n: 'Mediterráneo de colores', e: '🌈', color: '#d62828', meses: VER.concat(OTO), tags: ['legumbre', 'pescado'],
    resumen: 'Chili de alubias rojas, escalivada, crema de calabacín, pollo al pimentón y hummus.',
    elab: ['chili', 'escalivada', 'cremaCalabacin', 'polloPimenton', 'hummus', 'arroz'],
    semana: [['Lunes', 'Chili de alubias con arroz', 'Crema de calabacín + huevo a la plancha'], ['Martes', 'Pollo al pimentón + escalivada', 'Tostada integral con hummus, escalivada y anchoas'], ['Miércoles', 'Chili · naranja', 'Salmón a la plancha + escalivada'], ['Jueves', 'Pollo + arroz (congelador) + ensalada', 'Crema (congelador) + sardinas en lata'], ['Viernes', 'Chili (congelador)', 'Espárragos trigueros con huevo']],
    frescos: [['2 lomos', 'salmón', 'Pescadería'], ['1 lata', 'anchoas', 'Conservas'], ['1 lata', 'sardinas en aceite de oliva', 'Conservas'], ['1 manojo', 'espárragos trigueros', 'Fruta y verdura'], ['6', 'huevos', 'Lácteos y huevos'], ['1 bolsa', 'ensalada variada', 'Fruta y verdura'], ['1', 'pan integral', 'Panadería']],
    sin: ['licopeno', 'fibra_soluble', 'omega3', 'legumbre_cereal'] });
  plan({ id: 'expres', n: 'Batch exprés de 1 hora', e: '⚡', color: '#e0a526', meses: TODO, tags: ['rapido', 'legumbre', 'pescado'],
    resumen: 'Sin horno y en una hora: ensalada de garbanzos, salteado de setas, verdura al vapor, quinoa y huevos.',
    elab: ['ensGarbanzos', 'setas', 'vapor', 'quinoa', 'huevos', 'tomate'],
    semana: [['Lunes', 'Ensalada de garbanzos con huevo', 'Quinoa con salteado de setas y espinacas'], ['Martes', 'Pasta integral con salsa de tomate y atún', 'Brócoli y judías + sardinas en lata'], ['Miércoles', 'Ensalada de garbanzos + caballa', 'Tortilla francesa con setas'], ['Jueves', 'Quinoa con verduras al vapor y huevo', 'Merluza a la plancha con tomate'], ['Viernes', 'Lentejas de bote con salsa de tomate', 'Ensalada de garbanzos (último día)']],
    frescos: [['2 latas', 'atún al natural', 'Conservas'], ['1 lata', 'sardinas', 'Conservas'], ['1 lata', 'caballa', 'Conservas'], ['2 lomos', 'merluza', 'Pescadería'], ['1 bote', 'lentejas cocidas', 'Conservas'], ['250 g', 'pasta integral', 'Despensa'], ['6', 'huevos', 'Lácteos y huevos']],
    sin: ['saciedad', 'cruciferas', 'licopeno', 'omega3'] });
  plan({ id: 'especias', n: 'La ruta de las especias', e: '🌶️', color: '#e07a2f', meses: OTO.concat(INV), tags: ['legumbre'],
    resumen: 'Lentejas rojas al curry, coliflor y coles con cúrcuma, pollo al pimentón, arroz y salsa de yogur.',
    elab: ['lentejasRojas', 'coles', 'polloPimenton', 'arroz', 'crudas', 'salsaYogur'],
    semana: [['Lunes', 'Lentejas rojas con arroz', 'Pollo + coles asadas + salsa de yogur'], ['Martes', 'Pollo + arroz + bastones', 'Crema rápida: lentejas rojas trituradas con agua'], ['Miércoles', 'Lentejas rojas · mandarina', 'Salmón a la plancha + coles asadas'], ['Jueves', 'Pollo (congelador) + ensalada', 'Bastones con hummus de bote + huevo'], ['Viernes', 'Lentejas rojas (congelador) con arroz', 'Sardinas en lata con ensalada']],
    frescos: [['2 lomos', 'salmón', 'Pescadería'], ['1 lata', 'sardinas', 'Conservas'], ['1', 'hummus', 'Refrigerados'], ['6', 'huevos', 'Lácteos y huevos'], ['1 bolsa', 'ensalada variada', 'Fruta y verdura'], ['1 kg', 'mandarinas', 'Fruta y verdura']],
    sin: ['curcuma', 'betacaroteno', 'legumbre_cereal', 'prebiotico'] });
  plan({ id: 'albondigas', n: 'Domingo de albóndigas', e: '🧆', color: '#9c6644', meses: TODO, tags: ['familia', 'pescado'],
    resumen: 'Albóndigas de pavo con tomate casero, pasta integral, crema de calabaza, menestra y desayunos listos.',
    elab: ['albondigas', 'tomate', 'pasta', 'cremaCalabaza', 'menestra', 'avenaNoche'],
    semana: [['Lunes', 'Albóndigas con tomate + pasta integral', 'Crema de calabaza + huevo'], ['Martes', 'Garbanzos de bote salteados con menestra', 'Merluza a la plancha + menestra'], ['Miércoles', 'Albóndigas con tomate + ensalada', 'Crema de calabaza + sardinas'], ['Jueves', 'Pasta integral con tomate y atún', 'Menestra con huevo cocido'], ['Viernes', 'Albóndigas (congelador)', 'Crema (congelador) + tostada con hummus']],
    frescos: [['1 bote', 'garbanzos cocidos', 'Conservas'], ['2 lomos', 'merluza', 'Pescadería'], ['1 lata', 'sardinas', 'Conservas'], ['2 latas', 'atún al natural', 'Conservas'], ['6', 'huevos', 'Lácteos y huevos'], ['1 bolsa', 'ensalada variada', 'Fruta y verdura']],
    sin: ['licopeno', 'betacaroteno', 'proteina_musculo', 'fibra_soluble'] });
  plan({ id: 'primavera', n: 'Primavera verde', e: '🌱', color: '#55a630', meses: PRI, tags: ['legumbre', 'pescado'],
    resumen: 'Menestra con alcachofa, crema de brócoli, tortilla de verduras, ensalada de lentejas, quinoa y pollo.',
    elab: ['menestra', 'cremaBrocoli', 'tortilla', 'ensLentejas', 'quinoa', 'polloLimon'],
    semana: [['Lunes', 'Ensalada de lentejas + quinoa', 'Crema de brócoli + tortilla'], ['Martes', 'Pollo + menestra', 'Ensalada de lentejas con atún'], ['Miércoles', 'Quinoa con menestra y huevo', 'Salmón a la plancha + crema de brócoli'], ['Jueves', 'Pollo (congelador) + quinoa', 'Espárragos trigueros con tortilla'], ['Viernes', 'Garbanzos de bote con espinacas', 'Crema (congelador) + sardinas']],
    frescos: [['2 lomos', 'salmón', 'Pescadería'], ['2 latas', 'atún', 'Conservas'], ['1 lata', 'sardinas', 'Conservas'], ['1 manojo', 'espárragos trigueros', 'Fruta y verdura'], ['1 bote', 'garbanzos cocidos', 'Conservas'], ['1 bolsa', 'espinacas', 'Fruta y verdura'], ['1 kg', 'fresas', 'Fruta y verdura']],
    sin: ['prebiotico', 'cruciferas', 'vitc_hierro', 'saciedad'] });
  plan({ id: 'verano', n: 'Verano fresquito', e: '🍉', color: '#2a9d8f', meses: VER, tags: ['legumbre', 'pescado', 'rapido'],
    resumen: 'Gazpacho, ensaladas de garbanzos y lentejas, escalivada, pisto y patatas para ensalada campera.',
    elab: ['gazpacho', 'ensGarbanzos', 'ensLentejas', 'escalivada', 'patatas', 'huevos'],
    semana: [['Lunes', 'Ensalada de garbanzos + gazpacho', 'Escalivada con anchoas y huevo'], ['Martes', 'Ensalada campera (patata, huevo, atún)', 'Gazpacho + sardinas a la plancha'], ['Miércoles', 'Ensalada de lentejas + melón', 'Escalivada + salmón a la plancha'], ['Jueves', 'Ensalada de garbanzos con caballa', 'Gazpacho + tortilla francesa'], ['Viernes', 'Ensalada de lentejas', 'Patatas y huevo con escalivada']],
    frescos: [['2 latas', 'atún', 'Conservas'], ['1 lata', 'anchoas', 'Conservas'], ['1 lata', 'caballa', 'Conservas'], ['4', 'sardinas frescas', 'Pescadería'], ['2 lomos', 'salmón', 'Pescadería'], ['1', 'melón o sandía', 'Fruta y verdura'], ['6', 'huevos', 'Lácteos y huevos']],
    sin: ['licopeno', 'vitc_hierro', 'omega3', 'potasio'] });
  plan({ id: 'familia', n: 'Cocina con Lucía y Mar', e: '👧', color: '#c2417a', meses: TODO, tags: ['familia'],
    resumen: 'Un batch para hacer juntos: albóndigas que hacen ellas, hummus, bastones, tortilla al horno y boniatos.',
    elab: ['albondigas', 'hummus', 'crudas', 'tortilla', 'boniatos', 'avenaNoche'],
    semana: [['Lunes', 'Albóndigas + boniato asado', 'Tortilla + bastones con hummus'], ['Martes', 'Lentejas de bote con verduras', 'Boniato relleno de garbanzos y yogur'], ['Miércoles', 'Albóndigas con tomate + ensalada', 'Merluza a la plancha + bastones'], ['Jueves', 'Tortilla + ensalada', 'Hummus con tostada integral y sardinas'], ['Viernes', 'Albóndigas (congelador)', 'Boniato + huevo a la plancha']],
    frescos: [['1 bote', 'lentejas cocidas', 'Conservas'], ['1 bote', 'garbanzos cocidos', 'Conservas'], ['1 bote', 'tomate triturado', 'Conservas'], ['2 lomos', 'merluza', 'Pescadería'], ['1 lata', 'sardinas', 'Conservas'], ['1', 'pan integral', 'Panadería']],
    nota: 'Tareas para ellas: Lucía (6) lava verduras y hace bolitas de albóndiga; Mar (9) bate los huevos, mide la avena y llena los tarros.',
    sin: ['saciedad', 'betacaroteno', 'proteina_musculo', 'prebiotico'] });
  plan({ id: 'economico', n: 'Batch económico', e: '💶', color: '#6a994e', meses: TODO, tags: ['economico', 'legumbre'],
    resumen: 'Lo más barato y nutritivo del súper: legumbre de bote, huevos, patata, col, arroz y tomate.',
    elab: ['lentejas', 'potaje', 'patatas', 'huevos', 'tomate', 'arroz'],
    semana: [['Lunes', 'Lentejas con verduras', 'Patatas con huevo cocido y tomate'], ['Martes', 'Potaje de garbanzos con col', 'Arroz con tomate y huevo a la plancha'], ['Miércoles', 'Lentejas', 'Tortilla francesa + ensalada de col'], ['Jueves', 'Potaje (congelador)', 'Sardinas en lata con patatas'], ['Viernes', 'Lentejas (congelador) con arroz', 'Huevos cocidos con tomate y pan integral']],
    frescos: [['2 latas', 'sardinas', 'Conservas'], ['6', 'huevos', 'Lácteos y huevos'], ['1 kg', 'fruta de temporada', 'Fruta y verdura']],
    sin: ['fibra_soluble', 'legumbre_cereal', 'vitc_hierro', 'potasio'] });
  plan({ id: 'ligero', n: 'Cenas ligeras', e: '🌙', color: '#7a4fc2', meses: TODO, tags: ['pescado', 'rapido'],
    resumen: 'Pensado para que las cenas sean ligeras: dos cremas, setas, verdura al vapor, tortilla y pavo.',
    elab: ['cremaCalabacin', 'cremaBrocoli', 'setas', 'vapor', 'tortilla', 'pavoTiras'],
    semana: [['Lunes', 'Lentejas de bote con verduras', 'Crema de calabacín + tortilla'], ['Martes', 'Pavo + verdura al vapor + patata', 'Crema de brócoli + sardinas'], ['Miércoles', 'Garbanzos de bote con setas', 'Merluza a la plancha + verdura al vapor'], ['Jueves', 'Pavo + ensalada', 'Crema de calabacín (congelador) + huevo'], ['Viernes', 'Alubias de bote con verduras', 'Crema de brócoli (congelador) + salmón']],
    frescos: [['1 bote', 'lentejas cocidas', 'Conservas'], ['1 bote', 'garbanzos cocidos', 'Conservas'], ['1 bote', 'alubias cocidas', 'Conservas'], ['2 lomos', 'merluza', 'Pescadería'], ['2 lomos', 'salmón', 'Pescadería'], ['1 lata', 'sardinas', 'Conservas'], ['2', 'patatas', 'Fruta y verdura']],
    sin: ['cruciferas', 'saciedad', 'omega3', 'potasio'] });
  LS.BATCH_PLANES = P;
  LS.BATCH_FILTROS = [['todos', 'Todos'], ['temporada', '🌱 De temporada'], ['rapido', '⚡ Rápidos'], ['pescado', '🐟 Con pescado'], ['familia', '👧 En familia'], ['economico', '💶 Económicos']];

  /* Orden de cocina generado a partir de las elaboraciones */
  LS.ordenBatch = function (ids) {
    const els = ids.map(id => E[id]).filter(Boolean);
    const horno = els.filter(x => x.tipo === 'horno'), olla = els.filter(x => x.tipo === 'olla').sort((a, b) => b.min - a.min);
    const fuego = els.filter(x => x.tipo === 'fuego'), vapor = els.filter(x => x.tipo === 'vapor'), frio = els.filter(x => x.tipo === 'frio');
    const t = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
    const L = [], nombres = l => l.map(x => x.n.toLowerCase()).join(', ');
    let m = 0;
    const verduras = els.filter(x => x.tipo !== 'frio' && x.ing.some(i => i[2] === 'Fruta y verdura'));
    L.push([t(m), `${horno.length ? 'Enciende el horno a 200 °C. ' : ''}Pica el ajo y déjalo reposar. Lava y corta la verdura de: ${nombres(verduras) || 'todo'}.`]);
    m += 15;
    const finHorno = horno.length ? m + Math.max(...horno.map(x => x.min)) : 0;
    if (horno.length) L.push([t(m), `Al horno, todo a la vez: ${nombres(horno)} (unos ${Math.max(...horno.map(x => x.min))} minutos).`]);
    const fogones = olla.concat(fuego);
    let mf = m + 5, finFuego = mf;
    for (let i = 0; i < fogones.length; i += 3) {
      const g = fogones.slice(i, i + 3);
      L.push([t(mf), g.map((x, k) => `Fuego ${k + 1}: ${x.n.toLowerCase()} (${x.min} min)`).join('. ') + '.']);
      mf += Math.max(...g.map(x => x.min)); finFuego = mf;
    }
    if (vapor.length) L.push([t(m + 10), `Mientras tanto, al vapor o en el microondas: ${nombres(vapor)}.`]);
    const fin = Math.max(finHorno, finFuego, m + 20);
    if (frio.length) L.push([t(Math.max(m + 15, fin - 15)), `Mientras termina lo caliente, prepara en frío: ${nombres(frio)}.`]);
    if (horno.length) L.push([t(finHorno), 'Saca el horno y deja templar.']);
    L.push([t(fin + 5), 'Reparte en tápers con etiqueta (plato y día). A la nevera lo de lunes a miércoles; al congelador lo de jueves y viernes.']);
    L.push([t(fin + 20), '¡Hecho! Friega con música y a descansar.']);
    return { pasos: L.sort((a, b) => a[0].localeCompare(b[0], 'es', { numeric: true })), total: fin + 20 };
  };

  LS.domingoBatch = function (hoyStr) {
    const [y, m, d] = hoyStr.split('-').map(Number);
    const f = new Date(y, m - 1, d);
    f.setDate(f.getDate() + ((7 - f.getDay()) % 7));
    return `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}-${String(f.getDate()).padStart(2, '0')}`;
  };
  LS.planSugerido = function (domingo) {
    const mes = Number(domingo.slice(5, 7)) - 1;
    const temp = P.filter(p => p.meses.includes(mes));
    const sem = Math.round((Date.parse(domingo) - Date.parse('2026-11-29')) / (7 * 864e5));
    const l = temp.length ? temp : P;
    return l[((sem % l.length) + l.length) % l.length];
  };
})();
