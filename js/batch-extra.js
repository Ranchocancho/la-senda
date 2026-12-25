/* La Senda · batch cooking ampliado: más elaboraciones y más planes (Mercadona / Consum) */
(function () {
  const LS = window.LS, E = LS.BATCH_ELAB;
  const e = (id, o) => { E[id] = Object.assign({ id, congela: false }, o); };
  const FV = 'Fruta y verdura', CO = 'Conservas', DE = 'Despensa', CA = 'Carne', PE = 'Pescadería', LH = 'Lácteos y huevos', CG = 'Congelados', RE = 'Refrigerados', PA = 'Panadería';

  // ---- Legumbres
  e('garbanzosCurry', { n: 'Garbanzos al curry con espinacas', e: '🍛', cat: 'legumbre', tipo: 'olla', min: 25, raciones: 4, dias: 4, congela: true,
    ing: [['2 botes (800 g)', 'garbanzos cocidos', CO], ['1 lata (400 ml)', 'leche de coco ligera', DE], ['400 g', 'espinacas congeladas', CG], ['1', 'cebolla', FV], ['1 bote pequeño', 'tomate triturado', CO]],
    pasos: ['Sofríe la cebolla con curry, cúrcuma, comino y pimienta negra.', 'Tomate, garbanzos, espinacas y leche de coco; 15 minutos.', 'Congela 1 ración.'] });
  e('mujaddara', { n: 'Lentejas con arroz y cebolla (mujaddara)', e: '🧅', cat: 'legumbre', tipo: 'olla', min: 35, raciones: 4, dias: 4, congela: true,
    ing: [['2 botes (800 g)', 'lentejas cocidas', CO], ['200 g', 'arroz integral', DE], ['3', 'cebollas', FV]],
    pasos: ['Cuece el arroz 30 minutos.', 'Mientras, pocha muy despacio las cebollas en tiras hasta que se doren (20 minutos).', 'Mezcla arroz, lentejas lavadas, comino y la mitad de la cebolla; la otra mitad, por encima.'] });
  e('hamburguesasLentejas', { n: 'Hamburguesas de lentejas', e: '🍔', cat: 'legumbre', tipo: 'horno', min: 30, raciones: 6, dias: 3, congela: true,
    ing: [['2 botes (800 g)', 'lentejas cocidas', CO], ['1', 'zanahoria', FV], ['1', 'cebolla', FV], ['6 cucharadas', 'copos de avena', DE], ['1', 'huevo', LH]],
    pasos: ['Escurre muy bien las lentejas y cháfalas con un tenedor.', 'Mezcla con zanahoria rallada, cebolla picada, avena, huevo, comino y pimentón.', 'Forma 6 hamburguesas y hornea a 200 °C 20 minutos, dándoles la vuelta a mitad.', 'Congela 3 separadas con papel.'] });
  e('edamame', { n: 'Edamame salteado', e: '🫛', cat: 'legumbre', tipo: 'fuego', min: 8, raciones: 3, dias: 3, receta: 'edamame',
    ing: [['1 bolsa (500 g)', 'edamame congelado', CG]],
    pasos: ['Cuece 5 minutos, escurre y saltea con ajo, pimentón y un poco de sal gruesa.'] });
  e('guisantesHuevo', { n: 'Guisantes con cebolla y huevo', e: '🟢', cat: 'legumbre', tipo: 'fuego', min: 15, raciones: 3, dias: 3, receta: 'guisantesHuevo',
    ing: [['1 bolsa (450 g)', 'guisantes congelados', CG], ['1', 'cebolla', FV], ['3', 'huevos', LH]],
    pasos: ['Pocha la cebolla, añade los guisantes y un poco de agua; 8 minutos.', 'Cuece los huevos aparte y pícalos por encima al servir.'] });
  e('alubiasRojasTomate', { n: 'Alubias pintas estofadas', e: '🫘', cat: 'legumbre', tipo: 'olla', min: 25, raciones: 4, dias: 4, congela: true,
    ing: [['2 botes (800 g)', 'alubias pintas cocidas', CO], ['1', 'cebolla', FV], ['1', 'pimiento verde', FV], ['2', 'zanahorias', FV], ['½ l', 'caldo de verduras', DE]],
    pasos: ['Sofríe cebolla, pimiento y zanahoria 10 minutos.', 'Pimentón, laurel, caldo y alubias; 12 minutos.', 'Congela 1 ración.'] });
  e('garbanzosCrujientes', { n: 'Garbanzos crujientes al horno', e: '🌰', cat: 'legumbre', tipo: 'horno', min: 35, raciones: 4, dias: 5,
    ing: [['1 bote (400 g)', 'garbanzos cocidos', CO]],
    pasos: ['Lava, seca muy bien y mezcla con aceite, pimentón y comino.', 'Horno a 200 °C 30-35 minutos, removiendo a mitad. Picoteo de toda la semana.'] });
  // ---- Verduras y sopas
  e('minestrone', { n: 'Minestrone de verduras y alubias', e: '🥣', cat: 'verdura', tipo: 'olla', min: 30, raciones: 5, dias: 4, congela: true,
    ing: [['1', 'calabacín', FV], ['2', 'zanahorias', FV], ['1', 'puerro', FV], ['1 bote (400 g)', 'alubias blancas cocidas', CO], ['1 bote pequeño', 'tomate triturado', CO], ['1 l', 'caldo de verduras', DE], ['80 g', 'pasta integral pequeña', DE]],
    pasos: ['Sofríe puerro y zanahoria, añade calabacín y tomate.', 'Caldo y 15 minutos. Pasta y alubias los últimos 8 minutos.', 'Congela 2 raciones.'] });
  e('cremaZanahoria', { n: 'Crema de zanahoria y jengibre', e: '🥕', cat: 'verdura', tipo: 'olla', min: 25, raciones: 4, dias: 4, congela: true,
    ing: [['1 kg', 'zanahorias', FV], ['1', 'cebolla', FV], ['1 trozo', 'jengibre fresco', FV]],
    pasos: ['Pocha la cebolla, añade zanahoria en rodajas y jengibre rallado.', 'Cubre de agua, 20 minutos y tritura con un hilo de aceite.'] });
  e('cremaColiflor', { n: 'Crema de coliflor con cúrcuma', e: '🤍', cat: 'verdura', tipo: 'olla', min: 20, raciones: 4, dias: 3, congela: true, receta: 'coliflor',
    ing: [['1', 'coliflor', FV], ['1', 'puerro', FV], ['1', 'patata', FV]],
    pasos: ['Pocha el puerro, añade coliflor, patata, cúrcuma y pimienta negra.', 'Cubre de agua, 15 minutos y tritura.'] });
  e('cremaGuisantes', { n: 'Crema de guisantes y menta', e: '🟢', cat: 'verdura', tipo: 'olla', min: 15, raciones: 4, dias: 3, congela: true,
    ing: [['1 bolsa (900 g)', 'guisantes congelados', CG], ['1', 'cebolla', FV], ['1 manojo', 'menta o hierbabuena', FV]],
    pasos: ['Pocha la cebolla, añade guisantes y agua; 8 minutos.', 'Tritura con unas hojas de menta.'] });
  e('sopaVerduras', { n: 'Caldo de verduras casero', e: '🍵', cat: 'verdura', tipo: 'olla', min: 45, raciones: 6, dias: 4, congela: true,
    ing: [['2', 'puerros', FV], ['3', 'zanahorias', FV], ['1 rama', 'apio', FV], ['1', 'nabo', FV], ['1', 'cebolla', FV]],
    pasos: ['Todo troceado en 2,5 litros de agua con laurel y pimienta en grano.', '40 minutos a fuego suave. Cuela; la verdura cocida se aprovecha en una crema.', 'Congela en botes: base para guisos y sopas.'] });
  e('pimientosAsados', { n: 'Pimientos rojos asados', e: '🫑', cat: 'verdura', tipo: 'horno', min: 45, raciones: 5, dias: 5,
    ing: [['4', 'pimientos rojos', FV], ['3 dientes', 'ajo', FV]],
    pasos: ['Asa enteros a 200 °C 45 minutos, dándoles la vuelta.', 'Tapa 10 minutos, pela y corta en tiras con su jugo, ajo laminado y aceite.'] });
  e('berenjenasRellenas', { n: 'Berenjenas rellenas de pisto y atún', e: '🍆', cat: 'verdura', tipo: 'horno', min: 45, raciones: 4, dias: 3,
    ing: [['2', 'berenjenas', FV], ['1', 'cebolla', FV], ['1', 'pimiento', FV], ['2 latas', 'atún al natural', CO], ['1 bote pequeño', 'tomate triturado', CO], ['1 bolsa', 'queso rallado ligero', LH]],
    pasos: ['Parte las berenjenas por la mitad y ásalas 25 minutos a 200 °C.', 'Vacíalas y saltea la pulpa con cebolla, pimiento, tomate y atún.', 'Rellena, un poco de queso y 10 minutos más de horno.'] });
  e('calabacinRelleno', { n: 'Calabacines rellenos de pavo', e: '🥒', cat: 'verdura', tipo: 'horno', min: 40, raciones: 4, dias: 3, receta: 'calabacinRelleno',
    ing: [['3', 'calabacines', FV], ['300 g', 'carne picada de pavo', CA], ['1', 'cebolla', FV], ['1 bote pequeño', 'tomate triturado', CO]],
    pasos: ['Vacía los calabacines y hornea las barquitas 15 minutos a 200 °C.', 'Saltea cebolla, pulpa, pavo y tomate.', 'Rellena y 15 minutos más.'] });
  e('judiasTomate', { n: 'Judías verdes con tomate', e: '🫛', cat: 'verdura', tipo: 'fuego', min: 15, raciones: 4, dias: 3, congela: true,
    ing: [['800 g', 'judías verdes congeladas', CG], ['1', 'cebolla', FV], ['1 bote pequeño', 'tomate triturado', CO]],
    pasos: ['Cuece las judías 8 minutos.', 'Sofríe cebolla y ajo, añade tomate y las judías; 5 minutos.'] });
  e('hervido', { n: 'Hervido valenciano', e: '🥔', cat: 'verdura', tipo: 'olla', min: 25, raciones: 4, dias: 3,
    ing: [['4', 'patatas', FV], ['500 g', 'judías verdes', FV], ['2', 'cebollas', FV], ['2', 'zanahorias', FV]],
    pasos: ['Todo troceado en agua hirviendo: 20-25 minutos.', 'Guarda escurrido. Se come templado con aceite de oliva y un huevo.'] });
  e('remolacha', { n: 'Ensalada de remolacha y manzana', e: '🟥', cat: 'verdura', tipo: 'frio', min: 10, raciones: 3, dias: 3, receta: 'remolacha',
    ing: [['1 paquete', 'remolacha cocida', RE], ['1', 'manzana', FV], ['1 bolsa', 'nueces naturales', DE]],
    pasos: ['Remolacha y manzana en dados, nueces picadas.', 'Aliña al servir con aceite y vinagre de manzana.'] });
  e('coleslaw', { n: 'Ensalada de col y zanahoria con yogur', e: '🥗', cat: 'verdura', tipo: 'frio', min: 15, raciones: 4, dias: 4,
    ing: [['¼', 'col o lombarda', FV], ['3', 'zanahorias', FV], ['2', 'yogures naturales', LH], ['1', 'limón', FV]],
    pasos: ['Col en tiras finas y zanahoria rallada.', 'Aliño de yogur, limón, mostaza y pimienta. Mejora al día siguiente.'] });
  e('wok', { n: 'Verduras para wok (cortadas)', e: '🥢', cat: 'verdura', tipo: 'frio', min: 15, raciones: 4, dias: 4, receta: 'wok',
    ing: [['1', 'brócoli', FV], ['2', 'zanahorias', FV], ['1', 'pimiento rojo', FV], ['1 bandeja', 'champiñón', FV], ['1 trozo', 'jengibre fresco', FV]],
    pasos: ['Corta todo en tiras y ramilletes y guárdalo crudo en un táper grande.', 'Entre semana: 5 minutos de sartén muy caliente con salsa de soja baja en sal.'] });
  e('setasOtono', { n: 'Setas y boniato salteados', e: '🍄', cat: 'verdura', tipo: 'fuego', min: 20, raciones: 3, dias: 3,
    ing: [['2 bandejas', 'setas variadas o champiñón', FV], ['1', 'boniato', FV], ['3 dientes', 'ajo', FV]],
    pasos: ['Boniato en dados al microondas 5 minutos.', 'Saltea las setas a fuego fuerte, añade boniato, ajo y tomillo.'] });
  e('alcachofas', { n: 'Alcachofas al horno con limón', e: '🌿', cat: 'verdura', tipo: 'horno', min: 30, raciones: 3, dias: 3, receta: 'pavoAlcachofas',
    ing: [['1 bolsa', 'alcachofas congeladas', CG], ['1', 'limón', FV]],
    pasos: ['Mezcla con aceite, ajo y limón.', 'Horno a 200 °C 25-30 minutos.'] });
  // ---- Cereales
  e('cuscus', { n: 'Cuscús integral con verduras', e: '🌾', cat: 'cereal', tipo: 'frio', min: 10, raciones: 4, dias: 3,
    ing: [['250 g', 'cuscús integral', DE], ['1', 'pimiento rojo', FV], ['1', 'pepino', FV], ['1 manojo', 'perejil o hierbabuena', FV], ['1', 'limón', FV]],
    pasos: ['Hidrata el cuscús con el mismo volumen de agua hirviendo 5 minutos.', 'Suelta con un tenedor y mezcla con verdura picada, hierbas, limón y aceite (tabulé).'] });
  e('ensaladaQuinoa', { n: 'Ensalada de quinoa y legumbre en tarros', e: '🫙', cat: 'cereal', tipo: 'frio', min: 15, raciones: 4, dias: 4,
    ing: [['200 g', 'quinoa', DE], ['1 bote (400 g)', 'garbanzos cocidos', CO], ['2', 'tomates', FV], ['1', 'pepino', FV], ['1 bolsa', 'canónigos o rúcula', FV]],
    pasos: ['Cuece la quinoa 12 minutos y enfría.', 'En tarros, por capas: aliño abajo, garbanzos, verdura dura, quinoa y hojas arriba.', 'Al comer, vuelca en un plato y mezcla.'] });
  // ---- Proteínas
  e('polloCurry', { n: 'Pollo al curry suave con verduras', e: '🍛', cat: 'proteina', tipo: 'olla', min: 30, raciones: 4, dias: 3, congela: true,
    ing: [['600 g', 'pechuga de pollo', CA], ['1', 'cebolla', FV], ['1', 'pimiento rojo', FV], ['2', 'yogures naturales', LH]],
    pasos: ['Pollo en dados dorado y reservado.', 'Sofríe cebolla y pimiento con curry, cúrcuma y pimienta.', 'Pollo y un vaso de agua 15 minutos; fuera del fuego, el yogur.', 'Congela 2 raciones.'] });
  e('polloOregano', { n: 'Pollo al orégano con limón (griego)', e: '🍋', cat: 'proteina', tipo: 'horno', min: 35, raciones: 4, dias: 3, congela: true,
    ing: [['6', 'contramuslos de pollo sin piel', CA], ['2', 'limones', FV], ['4', 'patatas pequeñas', FV]],
    pasos: ['Adoba con limón, orégano, ajo y aceite.', 'Al horno con las patatas en gajos a 200 °C 35 minutos.'] });
  e('pavoEspecias', { n: 'Pavo con especias mexicanas', e: '🌮', cat: 'proteina', tipo: 'fuego', min: 15, raciones: 4, dias: 3, congela: true,
    ing: [['600 g', 'filetes de pavo', CA], ['2', 'pimientos', FV], ['1', 'cebolla morada', FV], ['1', 'lima o limón', FV]],
    pasos: ['Pavo en tiras con comino, pimentón, orégano y lima.', 'Saltea con pimientos y cebolla a fuego fuerte 8 minutos.'] });
  e('conejo', { n: 'Conejo al ajillo al horno', e: '🐇', cat: 'proteina', tipo: 'horno', min: 40, raciones: 4, dias: 3, congela: true,
    ing: [['1', 'conejo troceado', CA], ['1 cabeza', 'ajo', FV], ['1 vaso', 'caldo de verduras', DE]],
    pasos: ['Conejo con ajos enteros, tomillo, romero, aceite y el caldo.', 'Horno a 190 °C 40 minutos. Carne magra y con mucho sabor.'] });
  e('lomo', { n: 'Lomo de cerdo al horno con manzana', e: '🍖', cat: 'proteina', tipo: 'horno', min: 45, raciones: 5, dias: 4, congela: true,
    ing: [['700 g', 'cinta de lomo de cerdo', CA], ['2', 'manzanas', FV], ['2', 'cebollas', FV]],
    pasos: ['Lomo con pimienta, ajo y romero sobre cebolla y manzana en gajos.', 'Horno a 190 °C 40-45 minutos. Deja reposar antes de cortar fino.', 'Sustituye al embutido en bocadillos y ensaladas.'] });
  e('tofu', { n: 'Tofu crujiente al horno', e: '🧈', cat: 'proteina', tipo: 'horno', min: 30, raciones: 3, dias: 4,
    ing: [['2 bloques', 'tofu firme', RE]],
    pasos: ['Presiona el tofu 10 minutos entre papel, córtalo en dados.', 'Mezcla con soja baja en sal, pimentón y un poco de maicena.', 'Horno a 200 °C 25 minutos. La soja ayuda a bajar el LDL.'] });
  e('pechugas', { n: 'Pechugas a la plancha marinadas', e: '🍗', cat: 'proteina', tipo: 'fuego', min: 15, raciones: 4, dias: 3, congela: true,
    ing: [['600 g', 'pechuga de pollo en filetes', CA], ['1', 'limón', FV]],
    pasos: ['Marina con limón, ajo, pimentón y orégano.', 'Plancha 3 minutos por lado. Corta en tiras para ensaladas y bocadillos.'] });
  e('hamburguesasPollo', { n: 'Hamburguesas de pollo y espinacas', e: '🍔', cat: 'proteina', tipo: 'horno', min: 25, raciones: 6, dias: 3, congela: true,
    ing: [['600 g', 'carne picada de pollo', CA], ['200 g', 'espinacas congeladas', CG], ['1', 'huevo', LH], ['4 cucharadas', 'copos de avena', DE]],
    pasos: ['Espinacas descongeladas y muy escurridas.', 'Mezcla con carne, huevo, avena, ajo y pimienta. 6 hamburguesas.', 'Horno a 200 °C 18-20 minutos. Congela 3.'] });
  // ---- Pescado que aguanta
  e('marmitako', { n: 'Marmitako de atún', e: '🐟', cat: 'pescado', tipo: 'olla', min: 30, raciones: 4, dias: 2, congela: true,
    ing: [['500 g', 'atún o bonito fresco o congelado', PE], ['4', 'patatas', FV], ['1', 'pimiento verde', FV], ['1', 'pimiento rojo', FV], ['1', 'cebolla', FV], ['1 cucharada', 'carne de pimiento choricero', CO]],
    pasos: ['Sofríe cebolla y pimientos; añade el choricero y las patatas chascadas.', 'Cubre de agua, 20 minutos.', 'Atún en dados fuera del fuego, tapa 5 minutos.', 'Come 2 raciones lunes-martes y congela 2 el mismo domingo.'] });
  e('bacalaoTomate', { n: 'Bacalao con tomate', e: '🐟', cat: 'pescado', tipo: 'fuego', min: 20, raciones: 4, dias: 2, congela: true, receta: 'bacalaoPisto',
    ing: [['600 g', 'bacalao desalado congelado', CG], ['1', 'cebolla', FV], ['1', 'pimiento verde', FV], ['1 bote', 'tomate triturado', CO]],
    pasos: ['Sofrito de cebolla, pimiento y tomate 15 minutos.', 'Bacalao encima, tapa y 6-8 minutos.', 'Congela 2 raciones el mismo domingo.'] });
  e('empedrado', { n: 'Empedrado de alubias y bacalao', e: '🥗', cat: 'pescado', tipo: 'frio', min: 15, raciones: 3, dias: 2,
    ing: [['1 bote (400 g)', 'alubias blancas cocidas', CO], ['200 g', 'bacalao desalado desmigado', CG], ['2', 'tomates', FV], ['1', 'pimiento verde', FV], ['½', 'cebolla', FV]],
    pasos: ['Escalda el bacalao 1 minuto y desmígalo.', 'Mezcla con las alubias lavadas y la verdura picada. Aliña al servir.'] });
  e('salpicon', { n: 'Salpicón de mejillones y verduras', e: '🦪', cat: 'pescado', tipo: 'frio', min: 15, raciones: 3, dias: 2,
    ing: [['2 latas', 'mejillones al natural', CO], ['1', 'pimiento rojo', FV], ['1', 'pimiento verde', FV], ['1', 'cebolla tierna', FV], ['2', 'tomates', FV]],
    pasos: ['Pica toda la verdura muy fina.', 'Mezcla con los mejillones escurridos y vinagreta. Mejor el lunes y martes.'] });
  e('sardinasMarinadas', { n: 'Paté de sardinas y queso fresco', e: '🐟', cat: 'pescado', tipo: 'frio', min: 5, raciones: 4, dias: 3,
    ing: [['2 latas', 'sardinas en aceite de oliva', CO], ['1 tarrina', 'queso fresco batido 0 %', LH], ['½', 'limón', FV]],
    pasos: ['Chafa las sardinas (con espinas: calcio) con el queso, limón y pimienta.', 'Para tostadas y bastones de verdura.'] });
  // ---- Salsas, desayunos, picoteo
  e('romesco', { n: 'Salsa romesco ligera', e: '🌰', cat: 'salsa', tipo: 'horno', min: 30, raciones: 6, dias: 6, congela: true,
    ing: [['2', 'tomates', FV], ['1', 'pimiento rojo', FV], ['1 cabeza', 'ajo', FV], ['1 puñado', 'almendras tostadas', DE]],
    pasos: ['Asa tomate, pimiento y ajos 25 minutos.', 'Tritura la pulpa con almendras, vinagre, pimentón y aceite.'] });
  e('pesto', { n: 'Pesto de espinacas y nueces', e: '🌿', cat: 'salsa', tipo: 'frio', min: 5, raciones: 6, dias: 5, congela: true,
    ing: [['1 bolsa', 'espinacas frescas', FV], ['1 puñado', 'nueces naturales', DE], ['1 manojo', 'albahaca', FV]],
    pasos: ['Tritura espinacas, albahaca, nueces, ajo, limón y aceite de oliva.', 'Cubre con una capa de aceite en el tarro.'] });
  e('vinagreta', { n: 'Vinagreta de mostaza para la semana', e: '🫙', cat: 'salsa', tipo: 'frio', min: 3, raciones: 10, dias: 10,
    ing: [['1 bote', 'mostaza de Dijon', DE]],
    pasos: ['En un bote: 3 partes de aceite de oliva, 1 de vinagre, 1 cucharadita de mostaza, pimienta.', 'Agita antes de usar.'] });
  e('tortitasAvena', { n: 'Tortitas de avena y plátano', e: '🥞', cat: 'desayuno', tipo: 'fuego', min: 20, raciones: 4, dias: 3, congela: true,
    ing: [['150 g', 'copos de avena', DE], ['2', 'plátanos maduros', FV], ['2', 'huevos', LH]],
    pasos: ['Tritura avena, plátano, huevos, canela y un poco de leche.', 'Sartén antiadherente, 2 minutos por lado. Congela separadas con papel.'] });
  e('pudinChia', { n: 'Pudin de chía con kiwi', e: '🥝', cat: 'desayuno', tipo: 'frio', min: 5, raciones: 3, dias: 3,
    ing: [['60 g', 'semillas de chía', DE], ['3', 'yogures naturales', LH], ['3', 'kiwis', FV]],
    pasos: ['Mezcla chía, yogur y un chorro de leche en 3 tarros.', 'Al comer, kiwi picado encima.'] });
  e('granola', { n: 'Granola casera sin azúcar', e: '🥣', cat: 'desayuno', tipo: 'horno', min: 25, raciones: 8, dias: 14,
    ing: [['300 g', 'copos de avena', DE], ['1 bolsa', 'nueces y almendras', DE], ['2', 'plátanos maduros', FV]],
    pasos: ['Mezcla la avena y los frutos secos con plátano chafado, canela y un poco de aceite.', 'Extiende y hornea a 170 °C 20-25 minutos, removiendo.', 'Bote hermético: dura dos semanas.'] });

  LS.BATCH_CATS = { legumbre: '🫘 Legumbres', verdura: '🥦 Verduras y sopas', proteina: '🍗 Carne, huevo y tofu', pescado: '🐟 Pescado', cereal: '🍚 Cereales y patata', salsa: '🥫 Salsas', desayuno: '☀️ Desayunos y picoteo' };
  E.garbanzosCrujientes.cat = 'desayuno';

  /* ---------- Más planes ---------- */
  const INV = [10, 11, 0, 1, 2], PRI = [2, 3, 4, 5], VER = [5, 6, 7, 8], OTO = [8, 9, 10, 11], TODO = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const NOV_MAR = [10, 11, 0, 1, 2];
  const plan = o => LS.BATCH_PLANES.push(o);
  const S = (...d) => ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'].map((n, i) => [n, d[i][0], d[i][1]]);

  plan({ id: 'marinero', n: 'Semana marinera', e: '⚓', color: '#1d6fa5', meses: TODO, tags: ['pescado', 'mar'], grupo: 'Más pescado',
    resumen: 'Cinco días con pescado sin miedo a que se estropee: marmitako, bacalao con tomate, empedrado y latas bien usadas.',
    elab: ['marmitako', 'bacalaoTomate', 'empedrado', 'vapor', 'arroz', 'sardinasMarinadas'],
    semana: S(['Marmitako de atún', 'Empedrado de alubias y bacalao'], ['Marmitako · naranja', 'Bacalao con tomate + brócoli al vapor'], ['Lentejas de bote con verduras', 'Bacalao con tomate + arroz'], ['Marmitako (congelador)', 'Tostada con paté de sardinas + ensalada'], ['Arroz con verduras y huevo', 'Bacalao (congelador) con judías al vapor']),
    frescos: [['1 bote', 'lentejas cocidas', CO], ['6', 'huevos', LH], ['1 bolsa', 'ensalada variada', FV], ['1', 'pan integral', PA], ['1 kg', 'naranjas', FV]],
    nota: 'El pescado cocinado solo aguanta 1-2 días en la nevera: lo de jueves y viernes va al congelador el mismo domingo.',
    sin: ['omega3', 'legumbre_cereal', 'cruciferas', 'potasio'] });
  plan({ id: 'azul', n: 'Pescado azul a tope', e: '🐟', color: '#2b4c7e', meses: TODO, tags: ['pescado', 'colesterol', 'rapido'], grupo: 'Más pescado',
    resumen: 'Omega-3 cuatro veces: salmón, caballa, sardinas y atún, con verdura y legumbre preparadas.',
    elab: ['salmonHorno', 'ensLentejas', 'cremaCalabacin', 'boniatos', 'vapor', 'sardinasMarinadas'],
    semana: S(['Salmón al horno + boniato', 'Crema de calabacín + paté de sardinas'], ['Ensalada de lentejas con caballa', 'Brócoli y judías + huevo'], ['Garbanzos de bote salteados con espinacas', 'Sardinas frescas a la plancha + boniato'], ['Ensalada de lentejas con atún', 'Crema (congelador) + tostada con paté'], ['Pasta integral con caballa y tomate', 'Salmón a la plancha (10 min) + verdura']),
    frescos: [['2 latas', 'caballa en aceite de oliva', CO], ['2 latas', 'atún al natural', CO], ['6', 'sardinas frescas', PE], ['2 lomos', 'salmón', PE], ['1 bote', 'garbanzos cocidos', CO], ['1 bolsa', 'espinacas frescas', FV], ['250 g', 'pasta integral', DE], ['6', 'huevos', LH]],
    sin: ['omega3', 'grasa_buena', 'betacaroteno', 'cruciferas'] });
  plan({ id: 'india', n: 'Viaje a la India', e: '🇮🇳', color: '#e76f51', meses: TODO, tags: ['legumbre', 'mundo', 'vegetal'], grupo: 'Cocinas del mundo',
    resumen: 'Garbanzos al curry, lentejas rojas, coliflor con cúrcuma, arroz y raita de yogur. Mucho sabor sin sal de más.',
    elab: ['garbanzosCurry', 'lentejasRojas', 'coles', 'arroz', 'salsaYogur', 'crudas'],
    semana: S(['Garbanzos al curry + arroz', 'Lentejas rojas + raita de yogur'], ['Coliflor asada + arroz + huevo', 'Garbanzos al curry · mandarina'], ['Lentejas rojas con arroz', 'Salmón con cúrcuma + coles'], ['Garbanzos (congelador)', 'Tortilla + bastones con raita'], ['Lentejas rojas (congelador)', 'Sardinas en lata + ensalada de pepino']),
    frescos: [['2 lomos', 'salmón', PE], ['1 lata', 'sardinas', CO], ['6', 'huevos', LH], ['1', 'pepino', FV], ['1 kg', 'mandarinas', FV]],
    sin: ['curcuma', 'legumbre_cereal', 'vitc_hierro', 'cruciferas'] });
  plan({ id: 'mexico', n: 'Fiesta mexicana', e: '🌮', color: '#bc4749', meses: TODO, tags: ['legumbre', 'mundo', 'familia'], grupo: 'Cocinas del mundo',
    resumen: 'Chili de alubias, pavo con especias, pico de gallo y arroz: para montar tacos y boles con las niñas.',
    elab: ['chili', 'pavoEspecias', 'arroz', 'ensLentejas', 'crudas', 'salsaYogur'],
    semana: S(['Bol de chili, arroz y aguacate', 'Tacos de pavo con pimientos'], ['Ensalada de lentejas estilo mexicano', 'Chili con huevo a la plancha'], ['Pavo + arroz + ensalada', 'Salmón con lima + bastones'], ['Chili (congelador)', 'Tortilla de maíz con pavo y yogur'], ['Arroz con alubias y verduras', 'Ensalada de lentejas con atún']),
    frescos: [['2', 'aguacates', FV], ['1 paquete', 'tortillas de maíz', PA], ['2 lomos', 'salmón', PE], ['1 lata', 'atún', CO], ['6', 'huevos', LH], ['2', 'limas', FV]],
    sin: ['fibra_soluble', 'grasa_buena', 'vitc_hierro', 'legumbre_cereal'] });
  plan({ id: 'marruecos', n: 'Zoco marroquí', e: '🕌', color: '#c1772f', meses: OTO.concat(INV), tags: ['legumbre', 'mundo'], grupo: 'Cocinas del mundo',
    resumen: 'Potaje con comino, tabulé de cuscús, pollo al limón, zanahorias especiadas y hummus.',
    elab: ['potaje', 'cuscus', 'polloLimon', 'cremaZanahoria', 'hummus', 'bandeja'],
    semana: S(['Potaje de garbanzos', 'Crema de zanahoria + huevo'], ['Pollo al limón + tabulé', 'Hummus con verduras asadas'], ['Potaje · naranja', 'Sardinas al horno + verduras asadas'], ['Pollo (congelador) + tabulé', 'Crema (congelador) + tostada con hummus'], ['Potaje (congelador)', 'Merluza con comino + ensalada']),
    frescos: [['4', 'sardinas frescas', PE], ['2 lomos', 'merluza', PE], ['6', 'huevos', LH], ['1', 'pan integral', PA], ['1 kg', 'naranjas', FV]],
    sin: ['betacaroteno', 'fibra_soluble', 'vitc_hierro', 'omega3'] });
  plan({ id: 'grecia', n: 'Mediterráneo griego', e: '🏛️', color: '#3a86ff', meses: PRI.concat(VER), tags: ['legumbre', 'mundo', 'pescado'], grupo: 'Cocinas del mundo',
    resumen: 'Pollo al orégano, ensalada de garbanzos, quinoa, berenjenas y tzatziki: la dieta mediterránea de manual.',
    elab: ['polloOregano', 'ensGarbanzos', 'quinoa', 'escalivada', 'salsaYogur', 'huevos'],
    semana: S(['Pollo al orégano con patatas', 'Ensalada de garbanzos con feta'], ['Quinoa con escalivada y huevo', 'Salmón + tzatziki + pepino'], ['Ensalada de garbanzos', 'Pollo + quinoa + escalivada'], ['Quinoa con atún y tomate', 'Huevos con escalivada'], ['Pollo (congelador) + ensalada', 'Sardinas a la plancha + tzatziki']),
    frescos: [['1 paquete', 'queso feta', LH], ['2 lomos', 'salmón', PE], ['4', 'sardinas frescas', PE], ['1 lata', 'atún', CO], ['1 bote', 'aceitunas negras', CO]],
    sin: ['grasa_buena', 'omega3', 'licopeno', 'proteina_musculo'] });
  plan({ id: 'italia', n: 'Trattoria saludable', e: '🇮🇹', color: '#2d6a4f', meses: TODO, tags: ['familia', 'mundo', 'legumbre'], grupo: 'Cocinas del mundo',
    resumen: 'Minestrone, salsa de tomate casera, pesto de espinacas, pasta integral y berenjenas rellenas.',
    elab: ['minestrone', 'tomate', 'pesto', 'pasta', 'berenjenasRellenas', 'huevos'],
    semana: S(['Minestrone', 'Berenjenas rellenas'], ['Pasta integral al pesto con huevo', 'Minestrone + tostada'], ['Berenjenas rellenas · fruta', 'Merluza con tomate + ensalada'], ['Pasta integral con tomate y atún', 'Minestrone (congelador)'], ['Garbanzos con salsa de tomate', 'Tortilla + ensalada con pesto']),
    frescos: [['1 bote', 'garbanzos cocidos', CO], ['2 lomos', 'merluza', PE], ['1 lata', 'atún', CO], ['1 bolsa', 'ensalada variada', FV]],
    sin: ['licopeno', 'grasa_buena', 'fibra_soluble', 'legumbre_cereal'] });
  plan({ id: 'oriental', n: 'Wok oriental', e: '🥢', color: '#d00000', meses: TODO, tags: ['rapido', 'mundo', 'colesterol', 'vegetal'], grupo: 'Cocinas del mundo',
    resumen: 'Verduras de wok ya cortadas, tofu crujiente, edamame y arroz: cenas en 5 minutos y soja para el colesterol.',
    elab: ['wok', 'tofu', 'edamame', 'arroz', 'huevos', 'setas'],
    semana: S(['Arroz salteado con verduras y tofu', 'Edamame + tortilla de setas'], ['Wok de verduras con huevo', 'Salmón con soja + arroz'], ['Tofu + verduras de wok + arroz', 'Sopa rápida: caldo, setas y huevo'], ['Arroz con edamame y verdura', 'Wok de verduras con gambas'], ['Tofu con brócoli', 'Edamame + sardinas']),
    frescos: [['1 botella', 'salsa de soja baja en sal', DE], ['2 lomos', 'salmón', PE], ['1 bolsa', 'gambas peladas congeladas', CG], ['1 lata', 'sardinas', CO], ['1 brick', 'caldo de verduras', DE]],
    sin: ['cruciferas', 'proteina_musculo', 'omega3', 'saciedad'] });
  plan({ id: 'colesterol', n: 'Ataque al colesterol', e: '❤️', color: '#e63946', meses: TODO, tags: ['colesterol', 'legumbre', 'vegetal'], grupo: 'Para el colesterol',
    resumen: 'Inspirado en la dieta Portfolio: avena, legumbre a diario, soja, frutos secos y fibra soluble en cada comida.',
    elab: ['avenaNoche', 'lentejas', 'tofu', 'edamame', 'cremaBrocoli', 'garbanzosCrujientes'],
    semana: S(['Lentejas con verduras', 'Tofu crujiente + crema de brócoli'], ['Garbanzos de bote con espinacas', 'Edamame + salmón a la plancha'], ['Lentejas · manzana', 'Tofu + verdura al vapor'], ['Alubias de bote con verduras', 'Crema (congelador) + nueces'], ['Lentejas (congelador)', 'Sardinas + ensalada con aguacate']),
    frescos: [['1 bote', 'garbanzos cocidos', CO], ['1 bote', 'alubias cocidas', CO], ['2 lomos', 'salmón', PE], ['1 lata', 'sardinas', CO], ['1', 'aguacate', FV], ['1 bolsa', 'espinacas', FV], ['1 bolsa', 'nueces naturales', DE], ['1 kg', 'manzanas', FV]],
    nota: 'Desayuno de avena cada día (beta-glucano), legumbre en cada comida, un puñado de nueces o garbanzos crujientes de picoteo. Es comida, no un tratamiento: la pastilla sigue igual.',
    sin: ['fibra_soluble', 'grasa_buena', 'proteina_musculo', 'cruciferas'] });
  plan({ id: 'avena', n: 'Desayunos para toda la semana', e: '☀️', color: '#f4a261', meses: TODO, tags: ['rapido', 'colesterol', 'familia'], grupo: 'Para el colesterol',
    resumen: 'Un mini batch de 40 minutos solo de desayunos y picoteo: granola, tarros de avena, tortitas y pudin de chía.',
    elab: ['granola', 'avenaNoche', 'tortitasAvena', 'pudinChia', 'huevos', 'garbanzosCrujientes'],
    semana: S(['Desayuno: tarro de avena · Picoteo: garbanzos crujientes', 'Cena libre de tu plan'], ['Desayuno: yogur con granola', 'Media tarde: huevo cocido'], ['Desayuno: pudin de chía con kiwi', 'Media tarde: fruta y nueces'], ['Desayuno: tortitas de avena con fruta', 'Media tarde: garbanzos crujientes'], ['Desayuno: tarro de avena', 'Media tarde: yogur con granola']),
    frescos: [['6', 'yogures naturales', LH], ['1 kg', 'fruta de temporada', FV], ['1 l', 'leche o bebida de soja', LH]],
    nota: 'Combínalo con cualquier otro plan: este solo cubre desayunos y picoteo.',
    sin: ['fibra_soluble', 'saciedad', 'prebiotico', 'grasa_buena'] });
  plan({ id: 'vegetal', n: 'Semana sin carne', e: '🌿', color: '#38b000', meses: TODO, tags: ['vegetal', 'legumbre', 'pescado', 'economico'], grupo: 'Para el colesterol',
    resumen: 'Proteína de legumbre, huevo, tofu y pescado. Sin carne y sin pasar hambre.',
    elab: ['hamburguesasLentejas', 'minestrone', 'tortilla', 'pimientosAsados', 'quinoa', 'hummus'],
    semana: S(['Hamburguesa de lentejas + quinoa', 'Minestrone'], ['Tortilla + pimientos asados', 'Hummus con bastones y huevo'], ['Hamburguesa de lentejas + ensalada', 'Merluza + pimientos asados'], ['Quinoa con garbanzos y verduras', 'Minestrone (congelador)'], ['Hamburguesa (congelador) + boniato', 'Sardinas + ensalada']),
    frescos: [['1 bote', 'garbanzos cocidos', CO], ['2 lomos', 'merluza', PE], ['1 lata', 'sardinas', CO], ['1', 'boniato', FV], ['1 bolsa', 'zanahorias', FV], ['1 bolsa', 'ensalada variada', FV]],
    sin: ['vitc_hierro', 'legumbre_cereal', 'fibra_soluble', 'saciedad'] });
  plan({ id: 'proteico', n: 'Proteína para la Forja', e: '💪', color: '#6c584c', meses: TODO, tags: ['proteina', 'pescado'], grupo: 'Fuerza y saciedad',
    resumen: 'Pensado para los días de fuerza: pollo, pavo, huevo, legumbre y pescado repartidos en todas las comidas.',
    elab: ['pechugas', 'hamburguesasPollo', 'huevos', 'garbanzosEsp', 'quinoa', 'cremaCalabaza'],
    semana: S(['Pechuga + quinoa + ensalada', 'Crema de calabaza + 2 huevos'], ['Garbanzos con espinacas', 'Hamburguesa de pollo + ensalada'], ['Pechuga + garbanzos salteados', 'Salmón + crema de calabaza'], ['Hamburguesa (congelador) + quinoa', 'Tortilla de atún + ensalada'], ['Garbanzos (congelador)', 'Requesón con tomate y huevo cocido']),
    frescos: [['2 lomos', 'salmón', PE], ['1 lata', 'atún', CO], ['1 tarrina', 'requesón', LH], ['6', 'yogures naturales', LH], ['1 bolsa', 'ensalada variada', FV]],
    nota: 'Reparte la proteína en las comidas en lugar de concentrarla en la cena: es lo que mejor funciona para mantener músculo.',
    sin: ['proteina_musculo', 'vitc_hierro', 'saciedad', 'betacaroteno'] });
  plan({ id: 'saciante', n: 'Sin hambre entre horas', e: '🛡️', color: '#5e548e', meses: TODO, tags: ['legumbre', 'proteina'], grupo: 'Fuerza y saciedad',
    resumen: 'Platos voluminosos, con fibra y proteína, y picoteo preparado para las tardes peligrosas.',
    elab: ['alubiasRojasTomate', 'cremaColiflor', 'pavoPimientos', 'crudas', 'garbanzosCrujientes', 'huevos'],
    semana: S(['Alubias estofadas', 'Crema de coliflor + huevo cocido'], ['Pavo con pimientos + patata', 'Ensalada grande con alubias y atún'], ['Alubias · naranja', 'Merluza + crema de coliflor'], ['Pavo (congelador) + ensalada', 'Tortilla con verduras + bastones'], ['Alubias (congelador)', 'Sardinas con tomate y pan integral']),
    frescos: [['2 lomos', 'merluza', PE], ['1 lata', 'atún', CO], ['1 lata', 'sardinas', CO], ['2', 'patatas', FV], ['1 kg', 'naranjas', FV], ['1', 'pan integral', PA]],
    nota: 'Picoteo de la tarde ya preparado: bastones de verdura, huevo cocido o un puñado de garbanzos crujientes.',
    sin: ['saciedad', 'fibra_soluble', 'cruciferas', 'proteina_musculo'] });
  plan({ id: 'sopas', n: 'Sopas y cremas de invierno', e: '🍵', color: '#8d5524', meses: INV, tags: ['vegetal', 'economico'], grupo: 'De temporada',
    resumen: 'Caldo casero, cuatro cremas distintas y pollo: cenas calientes y ligeras toda la semana.',
    elab: ['sopaVerduras', 'cremaCalabaza', 'cremaZanahoria', 'cremaColiflor', 'polloLimon', 'mujaddara'],
    semana: S(['Lentejas con arroz y cebolla', 'Crema de calabaza + huevo'], ['Pollo al limón + verduras del caldo', 'Crema de zanahoria + sardinas'], ['Lentejas con arroz', 'Sopa de caldo casero con fideos y huevo'], ['Pollo (congelador) + ensalada', 'Crema de coliflor + tostada con atún'], ['Lentejas con arroz (congelador)', 'Crema (congelador) + merluza']),
    frescos: [['80 g', 'fideos integrales', DE], ['2 lomos', 'merluza', PE], ['1 lata', 'sardinas', CO], ['1 lata', 'atún', CO], ['6', 'huevos', LH]],
    sin: ['betacaroteno', 'curcuma', 'legumbre_cereal', 'potasio'] });
  plan({ id: 'otono', n: 'Bosque de otoño', e: '🍂', color: '#bb3e03', meses: OTO, tags: ['legumbre', 'vegetal'], grupo: 'De temporada',
    resumen: 'Setas, boniato, calabaza, lombarda y castañas: el otoño entero en tápers.',
    elab: ['setasOtono', 'cremaCalabaza', 'lombarda', 'lentejas', 'boniatos', 'lomo'],
    semana: S(['Lentejas con verduras', 'Crema de calabaza + setas'], ['Lomo con manzana + lombarda', 'Boniato relleno de setas y huevo'], ['Lentejas · granada', 'Salmón + boniato'], ['Lomo (congelador) + ensalada', 'Crema (congelador) + tostada con sardinas'], ['Lentejas (congelador)', 'Revuelto de setas con lombarda']),
    frescos: [['2 lomos', 'salmón', PE], ['1 lata', 'sardinas', CO], ['6', 'huevos', LH], ['2', 'granadas', FV], ['1 bolsa', 'castañas', FV]],
    sin: ['betacaroteno', 'vitc_hierro', 'prebiotico', 'omega3'] });
  plan({ id: 'navidad', n: 'Diciembre ligero', e: '🎄', color: '#386641', meses: [11, 0], tags: ['legumbre', 'pescado'], grupo: 'De temporada',
    resumen: 'Para compensar las comidas de fiesta: lombarda, cardo, crema, legumbre y pescado entre comilonas.',
    elab: ['lombarda', 'cremaColiflor', 'alubias', 'bacalaoTomate', 'coles', 'avenaNoche'],
    semana: S(['Alubias con acelgas', 'Crema de coliflor + huevo'], ['Bacalao con tomate + coles asadas', 'Lombarda con manzana + tortilla'], ['Alubias · mandarina', 'Cardo de bote con almendras + sardinas'], ['Bacalao (congelador) + arroz', 'Crema (congelador) + lombarda'], ['Alubias (congelador)', 'Ensalada de granada, nueces y atún']),
    frescos: [['1 bote', 'cardo cocido', CO], ['1 bolsa', 'almendras laminadas', DE], ['1 lata', 'sardinas', CO], ['1 lata', 'atún', CO], ['1', 'granada', FV], ['1 kg', 'mandarinas', FV]],
    nota: 'No se trata de compensar con hambre: entre comidas de fiesta, platos sencillos, verdura y legumbre.',
    sin: ['cruciferas', 'curcuma', 'vitc_hierro', 'fibra_soluble'] });
  plan({ id: 'cruciferas', n: 'Ejército de crucíferas', e: '🥦', color: '#2f6e3b', meses: OTO.concat(INV), tags: ['vegetal', 'legumbre'], grupo: 'De temporada',
    resumen: 'Brócoli, coliflor, coles de Bruselas, col y lombarda en cinco formas distintas.',
    elab: ['coles', 'cremaBrocoli', 'coleslaw', 'potaje', 'lombarda', 'pechugas'],
    semana: S(['Potaje de garbanzos con col', 'Crema de brócoli + huevo'], ['Pechuga + coles asadas', 'Ensalada de col con atún'], ['Potaje', 'Salmón + lombarda'], ['Pechuga (congelador) + ensalada de col', 'Crema (congelador) + tostada'], ['Potaje (congelador)', 'Tortilla con coles asadas']),
    frescos: [['2 lomos', 'salmón', PE], ['1 lata', 'atún', CO], ['6', 'huevos', LH], ['1', 'pan integral', PA]],
    nota: 'Truco: corta el brócoli y la coliflor 40 minutos antes de cocinarlos; ganas sulforafano.',
    sin: ['cruciferas', 'ajo', 'curcuma', 'vitc_hierro'] });
  plan({ id: 'primavera2', n: 'Huerta de primavera', e: '🌸', color: '#80b918', meses: PRI, tags: ['vegetal', 'legumbre', 'pescado'], grupo: 'De temporada',
    resumen: 'Guisantes, alcachofas, espárragos y crema de guisantes con menta.',
    elab: ['guisantesHuevo', 'alcachofas', 'cremaGuisantes', 'ensLentejas', 'pechugas', 'patatas'],
    semana: S(['Guisantes con huevo', 'Crema de guisantes + pechuga'], ['Alcachofas + patata + pechuga', 'Ensalada de lentejas con atún'], ['Guisantes con huevo', 'Espárragos trigueros + salmón'], ['Ensalada de lentejas + patata', 'Crema (congelador) + tortilla'], ['Garbanzos de bote con alcachofas', 'Merluza + guisantes']),
    frescos: [['1 manojo', 'espárragos trigueros', FV], ['2 lomos', 'salmón', PE], ['2 lomos', 'merluza', PE], ['1 lata', 'atún', CO], ['1 bote', 'garbanzos cocidos', CO], ['1 kg', 'fresas', FV]],
    sin: ['prebiotico', 'vitc_hierro', 'proteina_musculo', 'potasio'] });
  plan({ id: 'valencia', n: 'Cocina de la terreta', e: '🍊', color: '#ff8800', meses: TODO, tags: ['economico', 'legumbre', 'pescado'], grupo: 'Cocina española',
    resumen: 'Hervido, empedrado, pimientos asados y legumbre: cocina valenciana sencilla y barata.',
    elab: ['hervido', 'empedrado', 'pimientosAsados', 'garbanzosEsp', 'huevos', 'conejo'],
    semana: S(['Hervido con huevo cocido', 'Empedrado de alubias y bacalao'], ['Conejo al ajillo + pimientos asados', 'Garbanzos con espinacas'], ['Garbanzos · naranja', 'Hervido + sardinas'], ['Conejo (congelador) + ensalada', 'Tostada con pimientos asados y atún'], ['Garbanzos (congelador)', 'Tortilla de patata al horno + ensalada']),
    frescos: [['1 lata', 'sardinas', CO], ['1 lata', 'atún', CO], ['6', 'huevos', LH], ['1 kg', 'naranjas', FV], ['1', 'pan integral', PA]],
    sin: ['vitc_hierro', 'potasio', 'licopeno', 'omega3'] });
  plan({ id: 'norte', n: 'Cocina del norte', e: '⛰️', color: '#495057', meses: OTO.concat(INV), tags: ['pescado', 'legumbre'], grupo: 'Cocina española',
    resumen: 'Porrusalda, marmitako, alubias pintas y bacalao: cocina vasca y cántabra en versión ligera.',
    elab: ['porrusalda', 'marmitako', 'alubiasRojasTomate', 'pimientosAsados', 'arroz', 'huevos'],
    semana: S(['Marmitako', 'Porrusalda + huevo cocido'], ['Alubias pintas', 'Marmitako · pimientos asados'], ['Alubias · manzana', 'Bacalao a la plancha + pimientos asados'], ['Marmitako (congelador)', 'Porrusalda (congelador) + tortilla'], ['Alubias (congelador)', 'Ensalada con huevo, pimientos y atún']),
    frescos: [['2 lomos', 'bacalao congelado', CG], ['1 lata', 'atún', CO], ['6', 'huevos', LH], ['1 kg', 'manzanas', FV]],
    sin: ['omega3', 'fibra_soluble', 'potasio', 'vitc_hierro'] });
  plan({ id: 'andalucia', n: 'Sur fresquito', e: '☀️', color: '#ee9b00', meses: VER, tags: ['rapido', 'pescado', 'vegetal'], grupo: 'Cocina española',
    resumen: 'Gazpacho, salpicón, pimientos asados y ensaladas: verano andaluz sin encender el horno casi nada.',
    elab: ['gazpacho', 'salpicon', 'ensGarbanzos', 'patatas', 'huevos', 'pechugas'],
    semana: S(['Ensalada de garbanzos + gazpacho', 'Salpicón de mejillones'], ['Ensalada campera con huevo y atún', 'Gazpacho + pechuga'], ['Ensalada de garbanzos', 'Sardinas a la plancha + tomate'], ['Pechuga + ensalada de patata', 'Gazpacho + tortilla'], ['Lentejas de bote en ensalada', 'Salmorejo de gazpacho espeso con huevo']),
    frescos: [['1 lata', 'atún', CO], ['4', 'sardinas frescas', PE], ['1 bote', 'lentejas cocidas', CO], ['1', 'melón', FV]],
    sin: ['licopeno', 'potasio', 'omega3', 'vitc_hierro'] });
  plan({ id: 'tarros', n: 'Ensaladas en tarro', e: '🫙', color: '#52b788', meses: PRI.concat(VER), tags: ['rapido', 'legumbre', 'vegetal'], grupo: 'Para llevar',
    resumen: 'Cinco tarros listos para el trabajo: aliño abajo, legumbre en medio y hojas arriba. Se conservan crujientes.',
    elab: ['ensaladaQuinoa', 'ensLentejas', 'cuscus', 'huevos', 'vinagreta', 'pechugas'],
    semana: S(['Tarro de quinoa y garbanzos', 'Pechuga + verdura'], ['Tarro de lentejas', 'Tortilla + ensalada'], ['Tabulé de cuscús con huevo', 'Salmón + tomate'], ['Tarro de quinoa con atún', 'Crema fría o gazpacho'], ['Tarro de lentejas con caballa', 'Libre']),
    frescos: [['5', 'tarros de cristal grandes', DE], ['1 lata', 'atún', CO], ['1 lata', 'caballa', CO], ['2 lomos', 'salmón', PE], ['6', 'huevos', LH]],
    sin: ['legumbre_cereal', 'vitc_hierro', 'saciedad', 'grasa_buena'] });
  plan({ id: 'oficina', n: 'Táper de oficina', e: '💼', color: '#577590', meses: TODO, tags: ['legumbre', 'proteina'], grupo: 'Para llevar',
    resumen: 'Platos que aguantan bien el transporte y el microondas del trabajo, más cenas rápidas en casa.',
    elab: ['mujaddara', 'polloCurry', 'judiasTomate', 'tortilla', 'arroz', 'crudas'],
    semana: S(['Lentejas con arroz y cebolla', 'Tortilla + bastones'], ['Pollo al curry + arroz', 'Judías verdes con tomate + huevo'], ['Lentejas con arroz', 'Merluza + judías'], ['Pollo al curry (congelador)', 'Tortilla + ensalada'], ['Lentejas con arroz (congelador)', 'Sardinas + bastones']),
    frescos: [['2 lomos', 'merluza', PE], ['1 lata', 'sardinas', CO], ['1 bolsa', 'ensalada variada', FV]],
    sin: ['legumbre_cereal', 'curcuma', 'licopeno', 'proteina_musculo'] });
  plan({ id: 'quincena', n: 'Doble batch: dos semanas', e: '❄️', color: '#4895ef', meses: TODO, tags: ['legumbre', 'economico'], grupo: 'Organización',
    resumen: 'Cocinas doble una vez y congelas: este domingo y el siguiente ya están resueltos.',
    elab: ['lentejas', 'chili', 'albondigas', 'cremaCalabaza', 'tomate', 'arroz'],
    semana: S(['Lentejas', 'Crema de calabaza + huevo'], ['Albóndigas con tomate + arroz', 'Chili con huevo'], ['Lentejas', 'Merluza + crema'], ['Chili (congelador) + arroz', 'Albóndigas (congelador) + ensalada'], ['Lentejas (congelador)', 'Crema (congelador) + sardinas']),
    frescos: [['2 lomos', 'merluza', PE], ['1 lata', 'sardinas', CO], ['6', 'huevos', LH], ['1 bolsa', 'ensalada variada', FV]],
    nota: 'Dobla las cantidades de la lista de lentejas, chili, albóndigas y crema. La segunda tanda va directa al congelador con fecha; el domingo siguiente solo cocinas verdura fresca y pescado.',
    sin: ['fibra_soluble', 'licopeno', 'betacaroteno', 'proteina_musculo'] });
  plan({ id: 'despensa', n: 'Fin de mes con despensa', e: '🥫', color: '#7f5539', meses: TODO, tags: ['economico', 'rapido', 'legumbre'], grupo: 'Organización',
    resumen: 'Sin fresco casi: botes de legumbre, latas de pescado, congelados y huevos. Sano y barato.',
    elab: ['garbanzosEsp', 'menestra', 'judiasTomate', 'arroz', 'huevos', 'tomate'],
    semana: S(['Garbanzos con espinacas', 'Menestra con huevo'], ['Arroz con tomate y atún', 'Judías con tomate + sardinas'], ['Garbanzos', 'Tortilla de menestra'], ['Lentejas de bote con tomate', 'Judías + caballa'], ['Garbanzos (congelador)', 'Arroz salteado con huevo y guisantes']),
    frescos: [['1 bote', 'lentejas cocidas', CO], ['2 latas', 'atún al natural', CO], ['2 latas', 'sardinas', CO], ['1 lata', 'caballa', CO], ['1 bolsa', 'guisantes congelados', CG]],
    sin: ['vitc_hierro', 'legumbre_cereal', 'omega3', 'licopeno'] });
  plan({ id: 'mini', n: 'Mini batch de 45 minutos', e: '⏳', color: '#ffb703', meses: TODO, tags: ['rapido'], grupo: 'Organización',
    resumen: 'Cuando el domingo no da para más: tres elaboraciones que resuelven las cenas de la semana.',
    elab: ['cremaCalabacin', 'tortilla', 'vapor'],
    semana: S(['Lo que tengas: legumbre de bote', 'Crema de calabacín + tortilla'], ['Ensalada con atún', 'Verdura al vapor + huevo'], ['Legumbre de bote con verdura', 'Crema + sardinas'], ['Ensalada con caballa', 'Tortilla + verdura al vapor'], ['Pasta integral con verduras', 'Crema (congelador) + merluza']),
    frescos: [['2 botes', 'legumbre cocida', CO], ['1 lata', 'atún', CO], ['1 lata', 'sardinas', CO], ['1 lata', 'caballa', CO], ['2 lomos', 'merluza', PE]],
    sin: ['cruciferas', 'saciedad', 'omega3', 'fibra_soluble'] });
  plan({ id: 'hamburguesas', n: 'Noche de hamburguesas caseras', e: '🍔', color: '#a4161a', meses: TODO, tags: ['familia', 'legumbre', 'proteina'], grupo: 'En familia',
    resumen: 'Hamburguesas de lentejas y de pollo con espinacas, boniato asado y ensalada de col: comida "de fiesta" pero sana.',
    elab: ['hamburguesasLentejas', 'hamburguesasPollo', 'boniatos', 'coleslaw', 'tomate', 'crudas'],
    semana: S(['Hamburguesa de pollo + boniato', 'Hamburguesa de lentejas + ensalada de col'], ['Garbanzos con salsa de tomate', 'Hamburguesa de pollo + bastones'], ['Hamburguesa de lentejas en pan integral', 'Merluza + boniato'], ['Pasta integral con tomate', 'Hamburguesas (congelador)'], ['Lentejas de bote', 'Tortilla + ensalada de col']),
    frescos: [['1 paquete', 'pan de hamburguesa integral', PA], ['1 bote', 'garbanzos cocidos', CO], ['1 bote', 'lentejas cocidas', CO], ['2 lomos', 'merluza', PE], ['250 g', 'pasta integral', DE], ['6', 'huevos', LH]],
    nota: 'Lucía y Mar pueden dar forma a las hamburguesas y decorar el plato con los bastones.',
    sin: ['betacaroteno', 'vitc_hierro', 'proteina_musculo', 'cruciferas'] });
  plan({ id: 'picnic', n: 'Picnic de fin de semana', e: '🧺', color: '#9a031e', meses: PRI.concat(VER).concat([9]), tags: ['familia', 'rapido'], grupo: 'En familia',
    resumen: 'Tortilla, hummus, bastones, lomo casero y ensalada de pasta para salir a caminar el sábado y comer en ruta.',
    elab: ['tortilla', 'hummus', 'crudas', 'lomo', 'pasta', 'tortitasAvena'],
    semana: S(['Ensalada de pasta con lomo', 'Tortilla + bastones con hummus'], ['Garbanzos de bote salteados', 'Lomo con ensalada'], ['Ensalada de pasta con atún', 'Merluza + verdura'], ['Lentejas de bote', 'Tortilla + ensalada'], ['Ensalada de pasta', 'Sábado: picnic con todo lo que sobra']),
    frescos: [['1 bote', 'garbanzos cocidos', CO], ['1 bote', 'lentejas cocidas', CO], ['1 lata', 'atún', CO], ['2 lomos', 'merluza', PE], ['1 kg', 'fruta de temporada', FV]],
    nota: 'Idea: guardad lo del picnic para un sábado de ruta y apuntad los km en el Viaje.',
    sin: ['saciedad', 'proteina_musculo', 'betacaroteno', 'grasa_buena'] });
  plan({ id: 'rojo', n: 'Batch rojo', e: '🔴', color: '#c1121f', meses: VER.concat([9]), tags: ['vegetal', 'legumbre'], grupo: 'Colores',
    resumen: 'Tomate, pimiento rojo, remolacha y alubias rojas: licopeno y antocianinas.',
    elab: ['chili', 'pimientosAsados', 'remolacha', 'tomate', 'romesco', 'polloPimenton'],
    semana: S(['Chili de alubias + arroz', 'Pollo al pimentón + romesco'], ['Ensalada de remolacha + huevo', 'Pimientos asados con atún'], ['Chili', 'Salmón + salsa de tomate'], ['Pollo (congelador) + pimientos', 'Ensalada de remolacha con queso fresco'], ['Chili (congelador)', 'Verduras a la plancha con romesco']),
    frescos: [['1 lata', 'atún', CO], ['2 lomos', 'salmón', PE], ['6', 'huevos', LH], ['1 tarrina', 'queso fresco', LH], ['1 kg', 'fresas o cerezas', FV]],
    sin: ['licopeno', 'fibra_soluble', 'grasa_buena', 'potasio'] });
  plan({ id: 'naranja', n: 'Batch naranja', e: '🟠', color: '#f77f00', meses: OTO.concat(INV), tags: ['vegetal', 'legumbre'], grupo: 'Colores',
    resumen: 'Calabaza, zanahoria, boniato y lentejas rojas: betacaroteno con su grasa buena para absorberlo.',
    elab: ['lentejasRojas', 'cremaZanahoria', 'boniatos', 'bandeja', 'polloLimon', 'crudas'],
    semana: S(['Lentejas rojas + arroz', 'Crema de zanahoria + huevo'], ['Pollo + boniato + verduras asadas', 'Lentejas rojas'], ['Verduras asadas con garbanzos', 'Salmón + boniato'], ['Pollo (congelador) + bastones', 'Crema (congelador) + tostada con sardinas'], ['Lentejas rojas (congelador)', 'Tortilla + bastones']),
    frescos: [['1 bote', 'garbanzos cocidos', CO], ['2 lomos', 'salmón', PE], ['1 lata', 'sardinas', CO], ['200 g', 'arroz integral', DE], ['6', 'huevos', LH], ['1 kg', 'mandarinas', FV]],
    sin: ['betacaroteno', 'curcuma', 'liposolubles', 'legumbre_cereal'] });
  plan({ id: 'verde', n: 'Batch verde', e: '🟢', color: '#2b9348', meses: TODO, tags: ['vegetal', 'legumbre'], grupo: 'Colores',
    resumen: 'Espinacas, brócoli, guisantes, judías y pesto: hierro vegetal, folatos y crucíferas.',
    elab: ['garbanzosEsp', 'cremaBrocoli', 'guisantesHuevo', 'judiasTomate', 'pesto', 'quinoa'],
    semana: S(['Garbanzos con espinacas', 'Crema de brócoli + huevo'], ['Quinoa al pesto con guisantes', 'Judías verdes + pechuga'], ['Garbanzos · kiwi', 'Merluza + guisantes'], ['Quinoa con judías y atún', 'Crema (congelador) + tostada al pesto'], ['Garbanzos (congelador)', 'Tortilla de espinacas']),
    frescos: [['2 filetes', 'pechuga de pollo', CA], ['2 lomos', 'merluza', PE], ['1 lata', 'atún', CO], ['6', 'huevos', LH], ['1 kg', 'kiwis', FV], ['1 bolsa', 'espinacas', FV]],
    sin: ['vitc_hierro', 'cruciferas', 'grasa_buena', 'prebiotico'] });
  plan({ id: 'potasio', n: 'Menos sal, más sabor', e: '🧂', color: '#457b9d', meses: TODO, tags: ['vegetal', 'colesterol'], grupo: 'Para el colesterol',
    resumen: 'Especias, ajo, limón y hierbas en lugar de sal; mucha verdura, patata y legumbre ricas en potasio.',
    elab: ['hervido', 'alubias', 'pimientosAsados', 'polloOregano', 'salsaYogur', 'vinagreta'],
    semana: S(['Alubias con acelgas', 'Hervido con huevo'], ['Pollo al orégano con patatas', 'Pimientos asados con atún'], ['Alubias · plátano', 'Merluza al limón + hervido'], ['Pollo (congelador) + ensalada', 'Tortilla + pimientos asados'], ['Alubias (congelador)', 'Salmón con salsa de yogur']),
    frescos: [['1 lata', 'atún al natural', CO], ['2 lomos', 'merluza', PE], ['2 lomos', 'salmón', PE], ['6', 'huevos', LH], ['1 kg', 'plátanos', FV]],
    nota: 'Cocina sin sal y añádela solo en el plato, poca. Las especias y el ácido (limón, vinagre) engañan muy bien al paladar.',
    sin: ['potasio', 'ajo', 'vitc_hierro', 'omega3'] });

  // Grupos para los planes base
  const G = { cuchara: 'De temporada', garbanzos: 'Básicos', alubias: 'De temporada', colores: 'Básicos', expres: 'Organización', especias: 'Cocinas del mundo', albondigas: 'En familia', primavera: 'De temporada', verano: 'De temporada', familia: 'En familia', economico: 'Organización', ligero: 'Fuerza y saciedad' };
  LS.BATCH_PLANES.forEach(p => { if (!p.grupo) p.grupo = G[p.id] || 'Básicos'; });
  LS.BATCH_PLANES.find(p => p.id === 'especias').tags.push('mundo');
  // 'Sin carne' se calcula a partir de los ingredientes reales
  LS.BATCH_PLANES.forEach(p => {
    const carne = p.elab.some(id => E[id] && E[id].ing.some(i => i[2] === 'Carne')) || p.frescos.some(i => i[2] === 'Carne');
    p.tags = p.tags.filter(t => t !== 'vegetal');
    if (!carne) p.tags.push('vegetal');
  });
  LS.BATCH_GRUPOS = ['Básicos', 'De temporada', 'Más pescado', 'Para el colesterol', 'Fuerza y saciedad', 'Cocinas del mundo', 'Cocina española', 'En familia', 'Para llevar', 'Organización', 'Colores'];

  LS.BATCH_FILTROS = [['todos', 'Todos'], ['temporada', '🌱 De temporada'], ['rapido', '⚡ Rápidos'], ['pescado', '🐟 Con pescado'], ['colesterol', '❤️ Colesterol'], ['vegetal', '🌿 Sin carne'], ['proteina', '💪 Proteína'], ['mundo', '🌍 Del mundo'], ['familia', '👧 En familia'], ['economico', '💶 Económicos']];
})();

/* Sugerencia del domingo: alterna planes de temporada y planes de todo el año */
window.LS.planSugerido = function (domingo) {
  const P = window.LS.BATCH_PLANES, mes = Number(domingo.slice(5, 7)) - 1;
  const sem = Math.round((Date.parse(domingo) - Date.parse('2026-11-29')) / (7 * 864e5));
  const temp = P.filter(p => p.meses.length < 12 && p.meses.includes(mes)), anual = P.filter(p => p.meses.length === 12);
  const l = (sem % 2 === 0 && temp.length) ? temp : anual;
  const i = Math.floor(sem / 2);
  return l[((i % l.length) + l.length) % l.length];
};
