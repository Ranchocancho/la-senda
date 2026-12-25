/* La Senda · recetario con productos de supermercado (Mercadona, Consum) y explicación de por qué sienta bien */
window.LS = window.LS || {};

(function () {
  const LS = window.LS;

  /* Sinergias: lo que ganas al juntar alimentos */
  LS.SINERGIAS = {
    vitc_hierro: { t: 'Vitamina C + hierro vegetal', e: '🍋', x: 'El hierro de legumbres y verduras de hoja se absorbe poco. La vitamina C (limón, pimiento, tomate crudo, cítricos, kiwi) lo cambia de forma y puede duplicar o triplicar su absorción.' },
    hemo_nohemo: { t: 'Pescado + legumbre', e: '🐟', x: 'El hierro del pescado o la carne ayuda a absorber también el hierro vegetal de la legumbre que comes en el mismo plato.' },
    licopeno: { t: 'Tomate + aceite de oliva', e: '🍅', x: 'El licopeno, el antioxidante rojo del tomate, necesita grasa para absorberse: con aceite de oliva lo aprovechas mucho mejor, y todavía más si el tomate está cocinado.' },
    betacaroteno: { t: 'Naranja de la huerta + un poco de grasa', e: '🥕', x: 'El betacaroteno de zanahoria, calabaza y boniato se convierte en vitamina A (vista, piel, defensas), pero necesita algo de grasa para absorberse: un chorrito de aceite basta.' },
    liposolubles: { t: 'Hojas verdes + aceite o frutos secos', e: '🥗', x: 'La vitamina K y otros compuestos de las hojas verdes se disuelven en grasa: un aliño de aceite de oliva o unas nueces hace que los aproveches.' },
    legumbre_cereal: { t: 'Legumbre + cereal', e: '🍚', x: 'A la legumbre le falta un poco de un aminoácido (metionina) y al cereal le falta otro (lisina). Juntos dan una proteína tan completa como la de la carne.' },
    fibra_soluble: { t: 'Fibra soluble que atrapa colesterol', e: '🌾', x: 'Avena, legumbres, manzana, berenjena o zanahoria forman un gel en el intestino que se lleva parte del colesterol de la bilis y ayuda a bajar el LDL.' },
    omega3: { t: 'Omega-3 del pescado azul', e: '🐠', x: 'Las grasas omega-3 de sardina, caballa, salmón o boquerón ayudan sobre todo a bajar los triglicéridos y cuidan el ritmo del corazón.' },
    grasa_buena: { t: 'Grasa buena en lugar de saturada', e: '🫒', x: 'Cambiar mantequilla, nata o embutido por aceite de oliva, frutos secos o aguacate ayuda a bajar el LDL: es de los cambios con más evidencia.' },
    curcuma: { t: 'Cúrcuma + pimienta negra', e: '🌶️', x: 'La cúrcuma se absorbe muy poco por sí sola; la piperina de la pimienta negra multiplica su absorción.' },
    ajo: { t: 'Ajo picado y en reposo', e: '🧄', x: 'Si picas el ajo y esperas unos 10 minutos antes de cocinarlo, se forma la alicina, su compuesto más interesante.' },
    cruciferas: { t: 'Crucíferas al punto', e: '🥦', x: 'Brócoli, coliflor y coles tienen compuestos protectores que se pierden si hierven mucho rato: al vapor corto, salteadas o asadas los conservas mejor.' },
    saciedad: { t: 'Proteína + fibra = saciedad', e: '⏳', x: 'Juntar proteína (huevo, legumbre, pescado, yogur) y fibra hace que la digestión vaya más lenta: llegas a la siguiente comida sin hambre y sin picar.' },
    prebiotico: { t: 'Yogur + fibra', e: '🦠', x: 'El yogur aporta bacterias buenas y la fibra de la avena, la fruta o el puerro les sirve de alimento: tu flora intestinal lo agradece.' },
    proteina_musculo: { t: 'Proteína para la Forja', e: '💪', x: 'Después de entrenar, la proteína ayuda a reparar y fortalecer el músculo. Más músculo = mejor espalda y más calorías quemadas en reposo.' },
    potasio: { t: 'Potasio y menos sal', e: '🫀', x: 'Verduras, legumbres y frutas aportan potasio, que ayuda a equilibrar la tensión arterial. Las especias y el limón sustituyen a la sal.' }
  };

  /* Ingredientes: [cantidad, producto, pasillo] */
  const R = [];
  const r = o => R.push(o);

  /* ---------------- DESAYUNOS ---------------- */
  r({ id: 'avena', n: 'Avena con kiwi y nueces', e: '🥝', min: 3, raciones: 1, tipo: 'desayuno', color: '#7fb069',
    ing: [['40 g', 'copos de avena', 'Despensa'], ['1 vaso', 'leche semidesnatada o bebida de avena sin azúcar', 'Lácteos y huevos'], ['1', 'kiwi', 'Fruta y verdura'], ['1 puñado', 'nueces naturales', 'Despensa'], ['', 'canela', 'Despensa']],
    pasos: ['Calienta la avena con la leche 2 minutos en el microondas o en un cazo.', 'Remueve, deja reposar 1 minuto para que espese.', 'Añade el kiwi troceado, las nueces y canela.'],
    sin: ['fibra_soluble', 'grasa_buena', 'saciedad'],
    cuerpo: ['Corazón: el betaglucano de la avena es de lo poco con efecto reconocido sobre el colesterol.', 'Defensas: un kiwi cubre la vitamina C de todo el día.', 'Energía estable hasta la comida: nada de bajón a media mañana.'] });
  r({ id: 'avenaNoche', n: 'Avena de la noche con manzana y yogur', e: '🍎', min: 5, raciones: 1, tipo: 'desayuno', color: '#c9a66b',
    ing: [['40 g', 'copos de avena', 'Despensa'], ['1', 'yogur natural sin azúcar', 'Lácteos y huevos'], ['½ vaso', 'leche', 'Lácteos y huevos'], ['1', 'manzana', 'Fruta y verdura'], ['1 cucharada', 'almendras laminadas', 'Despensa'], ['', 'canela', 'Despensa']],
    pasos: ['La noche anterior mezcla en un tarro la avena, el yogur y la leche.', 'Ralla media manzana dentro y guarda en la nevera.', 'Por la mañana añade el resto de manzana en dados, las almendras y canela.'],
    sin: ['fibra_soluble', 'prebiotico', 'saciedad'],
    cuerpo: ['Doble fibra soluble: avena y manzana (pectina) trabajan juntas sobre el LDL.', 'Intestino: el yogur aporta bacterias y la avena las alimenta.', 'Te lo llevas al trabajo en el tarro.'] });
  r({ id: 'tostadaTomate', n: 'Tostada integral con tomate, aceite y sardinas', e: '🍞', min: 5, raciones: 1, tipo: 'desayuno', color: '#d1603d',
    ing: [['2 rebanadas', 'pan integral (harina integral el primer ingrediente)', 'Panadería'], ['1', 'tomate maduro o tomate triturado natural', 'Fruta y verdura'], ['1 lata', 'sardinas en aceite de oliva', 'Conservas'], ['1 chorrito', 'aceite de oliva virgen extra', 'Despensa']],
    pasos: ['Tuesta el pan.', 'Ralla el tomate por encima y añade un hilo de aceite.', 'Coloca las sardinas escurridas encima. Pimienta al gusto.'],
    sin: ['licopeno', 'omega3', 'grasa_buena'],
    cuerpo: ['Omega-3 desde el desayuno: cuenta como ración de pescado azul.', 'Huesos: las sardinas en lata se comen con espina, que aporta calcio.', 'Adiós a la mantequilla y la bollería.'] });
  r({ id: 'tostadaHummus', n: 'Tostada de hummus, tomate y huevo', e: '🥚', min: 8, raciones: 1, tipo: 'desayuno', color: '#e0a526',
    ing: [['2 rebanadas', 'pan integral', 'Panadería'], ['2 cucharadas', 'hummus', 'Refrigerados'], ['1', 'huevo', 'Lácteos y huevos'], ['½', 'tomate', 'Fruta y verdura'], ['', 'pimentón', 'Despensa']],
    pasos: ['Cuece el huevo 9 minutos (o hazlo a la plancha con unas gotas de aceite).', 'Unta el hummus en el pan tostado.', 'Añade rodajas de tomate, el huevo y pimentón.'],
    sin: ['saciedad', 'vitc_hierro', 'proteina_musculo'],
    cuerpo: ['Proteína de calidad para empezar el día y no picar.', 'El tomate crudo ayuda a aprovechar el hierro del garbanzo del hummus.'] });
  r({ id: 'yogurBol', n: 'Bol de yogur con mandarina, avena y pipas', e: '🍊', min: 3, raciones: 1, tipo: 'desayuno', color: '#f28b30',
    ing: [['1', 'yogur natural sin azúcar (o kéfir)', 'Lácteos y huevos'], ['2', 'mandarinas', 'Fruta y verdura'], ['2 cucharadas', 'copos de avena', 'Despensa'], ['1 cucharada', 'pipas de calabaza', 'Despensa']],
    pasos: ['Pon el yogur en un bol.', 'Añade la mandarina en gajos, la avena y las pipas.'],
    sin: ['prebiotico', 'fibra_soluble'],
    cuerpo: ['Intestino feliz: bacterias del yogur + fibra que las alimenta.', 'Fruta de temporada de diciembre a marzo.'] });

  /* ---------------- LEGUMBRES ---------------- */
  r({ id: 'garbanzos', n: 'Garbanzos salteados con espinacas y huevo', e: '🍳', min: 10, raciones: 2, tipo: 'comida', color: '#4caf50',
    ing: [['1 bote (400 g)', 'garbanzos cocidos', 'Conservas'], ['200 g', 'espinacas congeladas', 'Congelados'], ['2', 'huevos', 'Lácteos y huevos'], ['1 diente', 'ajo', 'Fruta y verdura'], ['', 'pimentón dulce y comino', 'Despensa'], ['1 cucharada', 'aceite de oliva virgen extra', 'Despensa'], ['½', 'limón', 'Fruta y verdura']],
    pasos: ['Pica el ajo y déjalo reposar mientras lavas los garbanzos bajo el grifo.', 'Sofríe el ajo, añade las espinacas y saltea 3-4 minutos.', 'Incorpora los garbanzos, el pimentón y el comino; 2 minutos más.', 'Haz dos huecos, casca los huevos y tapa hasta que cuajen.', 'Al servir, unas gotas de limón por encima.'],
    sin: ['vitc_hierro', 'legumbre_cereal', 'ajo', 'saciedad'],
    cuerpo: ['Cuenta como ración de legumbre y de verdura a la vez.', 'El limón al final es el truco: ayuda a absorber el hierro de garbanzos y espinacas.', 'Proteína de huevo y garbanzo para tus músculos.'] });
  r({ id: 'lentejas', n: 'Lentejas rápidas con verduras', e: '🥣', min: 15, raciones: 2, tipo: 'comida', color: '#a0522d',
    ing: [['1 bote (400 g)', 'lentejas cocidas', 'Conservas'], ['1', 'puerro', 'Fruta y verdura'], ['1', 'zanahoria', 'Fruta y verdura'], ['½', 'pimiento rojo', 'Fruta y verdura'], ['', 'comino y pimentón', 'Despensa'], ['1 vaso', 'caldo de verduras', 'Despensa'], ['1 cucharada', 'aceite de oliva', 'Despensa']],
    pasos: ['Pica puerro, zanahoria y pimiento pequeños.', 'Sofríe 7 minutos en el aceite a fuego medio.', 'Añade las lentejas lavadas, especias y el caldo.', 'Cuece 5 minutos. De postre, una naranja.'],
    sin: ['vitc_hierro', 'fibra_soluble', 'betacaroteno', 'potasio'],
    cuerpo: ['Fibra soluble a tope para tu LDL.', 'El pimiento rojo y la naranja de postre ayudan a absorber el hierro.', 'Sin chorizo ni morcilla: todo el sabor viene del sofrito.'] });
  r({ id: 'lentejasRojas', n: 'Lentejas rojas con calabaza y curry suave', e: '🍛', min: 20, raciones: 3, tipo: 'comida', color: '#e07a2f',
    ing: [['200 g', 'lentejas rojas (peladas)', 'Despensa'], ['300 g', 'calabaza troceada', 'Fruta y verdura'], ['1', 'cebolla', 'Fruta y verdura'], ['1 bote pequeño', 'tomate triturado', 'Conservas'], ['1 cucharadita', 'cúrcuma o curry', 'Despensa'], ['', 'pimienta negra', 'Despensa'], ['1 cucharada', 'aceite de oliva', 'Despensa']],
    pasos: ['Sofríe la cebolla picada 5 minutos.', 'Añade la calabaza en dados, la cúrcuma y pimienta negra; 2 minutos.', 'Incorpora las lentejas (no hace falta remojo), el tomate y 600 ml de agua.', 'Cuece 15 minutos hasta que se deshagan. Si te gustan, sirve con arroz integral.'],
    sin: ['curcuma', 'betacaroteno', 'licopeno', 'legumbre_cereal'],
    cuerpo: ['Las lentejas rojas no necesitan remojo y sientan más ligeras.', 'La pimienta negra activa la cúrcuma; el aceite, el betacaroteno de la calabaza.', 'Con arroz integral, proteína completa.'] });
  r({ id: 'alubias', n: 'Alubias blancas con acelgas', e: '🫘', min: 15, raciones: 2, tipo: 'comida', color: '#6a994e',
    ing: [['1 bote (400 g)', 'alubias blancas cocidas', 'Conservas'], ['300 g', 'acelgas (frescas o congeladas)', 'Fruta y verdura'], ['1', 'cebolla', 'Fruta y verdura'], ['', 'pimentón', 'Despensa'], ['1 vaso', 'caldo de verduras', 'Despensa'], ['', 'vinagre o limón', 'Despensa']],
    pasos: ['Pocha la cebolla picada.', 'Añade las acelgas troceadas 5 minutos.', 'Incorpora las alubias lavadas, pimentón y caldo; 5 minutos más.', 'Un chorrito de vinagre o limón al servir.'],
    sin: ['vitc_hierro', 'fibra_soluble', 'potasio'],
    cuerpo: ['Mucha fibra y potasio: buenos para el colesterol y la tensión.', 'El ácido del vinagre o el limón mejora la absorción del hierro.'] });
  r({ id: 'hummus', n: 'Hummus casero con bastones de verdura', e: '🥕', min: 10, raciones: 4, tipo: 'picoteo', color: '#d9a65a',
    ing: [['1 bote (400 g)', 'garbanzos cocidos', 'Conservas'], ['1 cucharada', 'tahini (o un puñado de sésamo)', 'Despensa'], ['1', 'limón', 'Fruta y verdura'], ['1 diente', 'ajo', 'Fruta y verdura'], ['2 cucharadas', 'aceite de oliva virgen extra', 'Despensa'], ['', 'comino y pimentón', 'Despensa'], ['2', 'zanahorias', 'Fruta y verdura'], ['1', 'pepino o pimiento', 'Fruta y verdura']],
    pasos: ['Tritura los garbanzos lavados con tahini, zumo de limón, ajo, aceite, comino y un poco de agua.', 'Ajusta la textura con más agua.', 'Corta las verduras en bastones y a mojar.', 'Dura 4 días en la nevera.'],
    sin: ['vitc_hierro', 'grasa_buena', 'betacaroteno', 'saciedad'],
    cuerpo: ['El picoteo perfecto para las ganas de la tarde (o de cerveza).', 'Cuenta como legumbre y como verdura.'] });
  r({ id: 'ensaladaLentejas', n: 'Ensalada de lentejas, pimiento y atún', e: '🥗', min: 10, raciones: 2, tipo: 'comida', color: '#bc4749',
    ing: [['1 bote (400 g)', 'lentejas cocidas', 'Conservas'], ['1', 'pimiento rojo', 'Fruta y verdura'], ['½', 'cebolla morada', 'Fruta y verdura'], ['1', 'tomate', 'Fruta y verdura'], ['2 latas', 'atún al natural', 'Conservas'], ['', 'aceite de oliva y vinagre', 'Despensa']],
    pasos: ['Lava y escurre las lentejas.', 'Pica pimiento, cebolla y tomate pequeños.', 'Mezcla con el atún y aliña. Mejor de un día para otro.'],
    sin: ['vitc_hierro', 'hemo_nohemo', 'grasa_buena'],
    cuerpo: ['Doble ayuda para el hierro: la vitamina C del pimiento crudo y el hierro del atún.', 'Táper perfecto para el trabajo.'] });
  r({ id: 'garbanzosBerza', n: 'Potaje rápido de garbanzos con col y calabaza', e: '🍲', min: 20, raciones: 3, tipo: 'comida', color: '#588157',
    ing: [['1 bote (400 g)', 'garbanzos cocidos', 'Conservas'], ['¼', 'col o repollo', 'Fruta y verdura'], ['200 g', 'calabaza', 'Fruta y verdura'], ['1', 'cebolla', 'Fruta y verdura'], ['2 dientes', 'ajo', 'Fruta y verdura'], ['', 'pimentón y laurel', 'Despensa'], ['1 l', 'caldo de verduras', 'Despensa']],
    pasos: ['Pica el ajo y déjalo reposar. Sofríe cebolla y ajo.', 'Añade la col en tiras finas y la calabaza en dados; 5 minutos.', 'Pimentón, laurel y caldo. Cuece 10 minutos.', 'Incorpora los garbanzos lavados y 3 minutos más.'],
    sin: ['vitc_hierro', 'betacaroteno', 'cruciferas', 'ajo'],
    cuerpo: ['La col aporta vitamina C que ayuda con el hierro del garbanzo.', 'Plato de cuchara de invierno sin chorizo ni tocino.'] });
  r({ id: 'chiliAlubias', n: 'Chili de alubias rojas sin carne', e: '🌶️', min: 20, raciones: 3, tipo: 'comida', color: '#9b2226',
    ing: [['1 bote (400 g)', 'alubias rojas cocidas', 'Conservas'], ['1', 'pimiento verde', 'Fruta y verdura'], ['1', 'pimiento rojo', 'Fruta y verdura'], ['1', 'cebolla', 'Fruta y verdura'], ['1 bote', 'tomate triturado', 'Conservas'], ['1 lata pequeña', 'maíz dulce', 'Conservas'], ['', 'comino, pimentón dulce y una pizca de picante', 'Despensa']],
    pasos: ['Sofríe cebolla y pimientos 8 minutos.', 'Añade especias, tomate y alubias lavadas.', 'Cuece 10 minutos a fuego suave con el maíz.', 'Sirve con arroz integral o en tortilla de trigo integral.'],
    sin: ['licopeno', 'vitc_hierro', 'legumbre_cereal', 'fibra_soluble'],
    cuerpo: ['Mucha fibra para el colesterol y nada de grasa saturada.', 'Con arroz integral es proteína completa.'] });
  r({ id: 'guisantesHuevo', n: 'Guisantes salteados con huevo y cebolleta', e: '🫛', min: 10, raciones: 2, tipo: 'cena', color: '#80b918',
    ing: [['400 g', 'guisantes congelados', 'Congelados'], ['2', 'cebolletas', 'Fruta y verdura'], ['2', 'huevos', 'Lácteos y huevos'], ['1 cucharada', 'aceite de oliva', 'Despensa'], ['', 'menta o perejil', 'Fruta y verdura']],
    pasos: ['Pocha la cebolleta 4 minutos.', 'Añade los guisantes congelados y saltea 5 minutos.', 'Casca los huevos encima y tapa 3 minutos. Hierbas al final.'],
    sin: ['saciedad', 'proteina_musculo'],
    cuerpo: ['El guisante es una legumbre fresca: proteína y fibra.', 'Cena ligera y saciante en 10 minutos.'] });
  r({ id: 'habas', n: 'Habas baby con ajetes y huevo', e: '🌱', min: 12, raciones: 2, tipo: 'cena', color: '#90a955',
    ing: [['400 g', 'habas baby (bote o congeladas)', 'Congelados'], ['1 manojo', 'ajetes o 2 dientes de ajo', 'Fruta y verdura'], ['2', 'huevos', 'Lácteos y huevos'], ['1 cucharada', 'aceite de oliva', 'Despensa']],
    pasos: ['Pica los ajetes y deja reposar unos minutos.', 'Saltéalos 2 minutos y añade las habas; 5 minutos.', 'Añade los huevos batidos y remueve hasta que cuajen.'],
    sin: ['ajo', 'saciedad'],
    cuerpo: ['Legumbre fresca sin jamón: toda la fibra, nada de grasa saturada.'] });

  /* ---------------- PESCADO ---------------- */
  r({ id: 'merluza', n: 'Merluza al horno con brócoli', e: '🐟', min: 20, raciones: 2, tipo: 'cena', color: '#3d85c6',
    ing: [['2 lomos', 'merluza (congelada sirve)', 'Congelados'], ['1 bolsa', 'brócoli para microondas', 'Fruta y verdura'], ['1', 'limón', 'Fruta y verdura'], ['2 dientes', 'ajo', 'Fruta y verdura'], ['', 'perejil', 'Fruta y verdura'], ['1 cucharada', 'aceite de oliva virgen extra', 'Despensa']],
    pasos: ['Horno a 200 °C. Pica el ajo y el perejil.', 'Pon la merluza en una bandeja con ajo, perejil, rodajas de limón y el aceite.', 'Hornea 12-15 minutos.', 'Mientras, haz el brócoli al vapor en el microondas (4-5 minutos, que quede al dente).'],
    sin: ['cruciferas', 'ajo', 'proteina_musculo'],
    cuerpo: ['Cena ligera con mucha proteína y casi nada de grasa saturada.', 'El brócoli al dente conserva sus compuestos protectores.'] });
  r({ id: 'salmon', n: 'Salmón a la plancha con ensalada de garbanzos', e: '🥗', min: 15, raciones: 2, tipo: 'comida', color: '#f4845f',
    ing: [['2 lomos', 'salmón', 'Pescadería'], ['½ bote', 'garbanzos cocidos', 'Conservas'], ['1', 'pepino', 'Fruta y verdura'], ['1', 'tomate', 'Fruta y verdura'], ['¼', 'cebolla morada', 'Fruta y verdura'], ['', 'aceite de oliva y limón', 'Despensa']],
    pasos: ['Haz el salmón a la plancha 3-4 minutos por lado, empezando por la piel.', 'Mezcla los garbanzos lavados con la verdura picada.', 'Aliña con aceite y limón.'],
    sin: ['omega3', 'hemo_nohemo', 'vitc_hierro'],
    cuerpo: ['Omega-3 para tus triglicéridos y tu corazón.', 'Pescado + legumbre: el hierro de los dos se aprovecha mejor.'] });
  r({ id: 'caballaPatata', n: 'Ensalada templada de caballa, patata y judías verdes', e: '🐠', min: 15, raciones: 2, tipo: 'comida', color: '#457b9d',
    ing: [['2 latas', 'caballa en aceite de oliva', 'Conservas'], ['2', 'patatas medianas', 'Fruta y verdura'], ['200 g', 'judías verdes (congeladas)', 'Congelados'], ['1', 'huevo cocido', 'Lácteos y huevos'], ['', 'aceitunas, vinagre y mostaza', 'Despensa']],
    pasos: ['Cuece las patatas en dados 12 minutos y las judías los últimos 6.', 'Escurre y deja templar.', 'Añade la caballa desmigada, el huevo y aceitunas.', 'Aliña con vinagre, mostaza y un poco del aceite de la lata.'],
    sin: ['omega3', 'saciedad', 'potasio'],
    cuerpo: ['La caballa es de los pescados azules con más omega-3, y en lata es baratísima.', 'La patata cocida y templada tiene almidón resistente, que alimenta la flora intestinal.'] });
  r({ id: 'bacalaoPisto', n: 'Bacalao con pisto de verduras', e: '🍆', min: 30, raciones: 2, tipo: 'comida', color: '#c44536',
    ing: [['2 lomos', 'bacalao desalado (congelado)', 'Congelados'], ['1', 'berenjena', 'Fruta y verdura'], ['1', 'calabacín', 'Fruta y verdura'], ['1', 'pimiento rojo', 'Fruta y verdura'], ['1', 'cebolla', 'Fruta y verdura'], ['1 bote', 'tomate triturado', 'Conservas'], ['2 cucharadas', 'aceite de oliva', 'Despensa']],
    pasos: ['Pica todas las verduras en dados.', 'Sofríe la cebolla y el pimiento 8 minutos, luego berenjena y calabacín 8 más.', 'Añade el tomate y cocina 10 minutos.', 'Pon el bacalao encima, tapa y cocina 6-8 minutos.'],
    sin: ['licopeno', 'fibra_soluble', 'proteina_musculo'],
    cuerpo: ['La berenjena del pisto aporta fibra soluble, de la dieta pensada para bajar el colesterol.', 'Cuatro verduras distintas en un plato.'] });
  r({ id: 'papillote', n: 'Salmón en papillote con calabacín y zanahoria', e: '🎁', min: 20, raciones: 2, tipo: 'cena', color: '#ff8c61',
    ing: [['2 lomos', 'salmón', 'Pescadería'], ['1', 'calabacín', 'Fruta y verdura'], ['1', 'zanahoria', 'Fruta y verdura'], ['½', 'limón', 'Fruta y verdura'], ['', 'eneldo o perejil', 'Despensa'], ['1 chorrito', 'aceite de oliva', 'Despensa']],
    pasos: ['Horno a 200 °C. Corta calabacín y zanahoria en tiras finas.', 'Pon las verduras en papel de horno, el salmón encima, limón, hierbas y aceite.', 'Cierra el paquete y hornea 15 minutos.'],
    sin: ['omega3', 'betacaroteno'],
    cuerpo: ['El pescado se hace al vapor de su propio jugo, sin añadir grasa.', 'La grasa del salmón ayuda a absorber el betacaroteno de la zanahoria.'] });
  r({ id: 'gambasTrigueros', n: 'Salteado de gambas con espárragos trigueros', e: '🍤', min: 12, raciones: 2, tipo: 'cena', color: '#f6bd60',
    ing: [['300 g', 'gambas peladas (congeladas)', 'Congelados'], ['1 manojo', 'espárragos trigueros', 'Fruta y verdura'], ['2 dientes', 'ajo', 'Fruta y verdura'], ['1 cucharada', 'aceite de oliva', 'Despensa'], ['', 'una pizca de guindilla', 'Despensa']],
    pasos: ['Pica el ajo y deja reposar. Corta los trigueros en trozos (quita la parte dura).', 'Saltea los espárragos 4 minutos.', 'Añade ajo, guindilla y gambas; 3 minutos.'],
    sin: ['ajo', 'proteina_musculo'],
    cuerpo: ['Proteína muy magra y espárragos ricos en folato.', 'Cena de 12 minutos.'] });
  r({ id: 'sardinasHorno', n: 'Sardinas al horno con pimientos asados', e: '🐟', min: 25, raciones: 2, tipo: 'comida', color: '#2a9d8f',
    ing: [['8', 'sardinas limpias', 'Pescadería'], ['2', 'pimientos rojos', 'Fruta y verdura'], ['1', 'cebolla', 'Fruta y verdura'], ['', 'perejil, ajo y limón', 'Fruta y verdura'], ['1 cucharada', 'aceite de oliva', 'Despensa']],
    pasos: ['Asa los pimientos y la cebolla en tiras a 200 °C 15 minutos.', 'Añade las sardinas encima con ajo y perejil picados.', 'Hornea 8-10 minutos más. Limón al servir.'],
    sin: ['omega3', 'vitc_hierro'],
    cuerpo: ['Uno de los pescados azules más baratos y con más omega-3.', 'Pimiento rojo: más vitamina C que una naranja.'] });
  r({ id: 'atunTomate', n: 'Pasta integral con atún y tomate', e: '🍝', min: 15, raciones: 2, tipo: 'comida', color: '#e63946',
    ing: [['140 g', 'pasta integral', 'Despensa'], ['2 latas', 'atún al natural o en aceite de oliva', 'Conservas'], ['1 bote', 'tomate triturado', 'Conservas'], ['1', 'cebolla', 'Fruta y verdura'], ['1 puñado', 'espinacas frescas', 'Fruta y verdura'], ['', 'orégano', 'Despensa']],
    pasos: ['Cuece la pasta según el paquete.', 'Sofríe la cebolla, añade el tomate y orégano; 8 minutos.', 'Incorpora el atún y las espinacas; 2 minutos.', 'Mezcla con la pasta.'],
    sin: ['licopeno', 'grasa_buena', 'liposolubles'],
    cuerpo: ['Pasta integral: más fibra y energía que dura más.', 'El tomate cocinado con aceite, el mejor licopeno.'] });

  /* ---------------- VERDURAS PROTAGONISTAS ---------------- */
  r({ id: 'crema', n: 'Crema de calabaza y puerro', e: '🎃', min: 25, raciones: 3, tipo: 'cena', color: '#f28b30',
    ing: [['500 g', 'calabaza troceada', 'Fruta y verdura'], ['1', 'puerro', 'Fruta y verdura'], ['1', 'patata pequeña', 'Fruta y verdura'], ['1 cucharada', 'aceite de oliva', 'Despensa'], ['1 puñado', 'pipas de calabaza', 'Despensa']],
    pasos: ['Pocha el puerro en el aceite 5 minutos.', 'Añade calabaza y patata, cubre de agua y cuece 15 minutos.', 'Tritura (sin nata: el puerro y la patata la hacen cremosa).', 'Sirve con pipas de calabaza.'],
    sin: ['betacaroteno', 'prebiotico', 'grasa_buena'],
    cuerpo: ['Betacaroteno para la vista y las defensas, gracias al aceite.', 'El puerro tiene fibra que alimenta tu flora.', 'Cena reconfortante y ligera.'] });
  r({ id: 'coliflor', n: 'Coliflor asada con cúrcuma', e: '🥬', min: 25, raciones: 2, tipo: 'cena', color: '#e9c46a',
    ing: [['1', 'coliflor', 'Fruta y verdura'], ['1 cucharadita', 'cúrcuma', 'Despensa'], ['', 'comino, pimentón y pimienta negra', 'Despensa'], ['2 cucharadas', 'aceite de oliva', 'Despensa'], ['1', 'yogur natural', 'Lácteos y huevos']],
    pasos: ['Horno a 210 °C.', 'Separa la coliflor en ramilletes y mézclala con el aceite y las especias.', 'Hornea 20-25 minutos, hasta que se dore.', 'Sirve con yogur natural con un poco de limón.'],
    sin: ['curcuma', 'cruciferas'],
    cuerpo: ['Asada conserva mejor sus compuestos que hervida (y no huele la casa).', 'La pimienta negra hace que la cúrcuma se aproveche.'] });
  r({ id: 'bruselas', n: 'Coles de Bruselas asadas con nueces y manzana', e: '🥬', min: 25, raciones: 2, tipo: 'cena', color: '#6b9080',
    ing: [['400 g', 'coles de Bruselas (frescas o congeladas)', 'Congelados'], ['1', 'manzana', 'Fruta y verdura'], ['1 puñado', 'nueces', 'Despensa'], ['2 cucharadas', 'aceite de oliva', 'Despensa']],
    pasos: ['Horno a 200 °C. Corta las coles por la mitad.', 'Mézclalas con aceite y sal y hornea 15 minutos.', 'Añade la manzana en dados y hornea 5 más. Nueces al final.'],
    sin: ['cruciferas', 'grasa_buena', 'fibra_soluble'],
    cuerpo: ['Asadas quedan dulces, sin el amargor de las hervidas.', 'Nueces: omega-3 vegetal y grasa buena para el LDL.'] });
  r({ id: 'escalivada', n: 'Escalivada con anchoas', e: '🫑', min: 40, raciones: 3, tipo: 'comida', color: '#ae2012',
    ing: [['2', 'berenjenas', 'Fruta y verdura'], ['2', 'pimientos rojos', 'Fruta y verdura'], ['2', 'cebollas', 'Fruta y verdura'], ['1 lata', 'anchoas o boquerones', 'Conservas'], ['2 cucharadas', 'aceite de oliva virgen extra', 'Despensa']],
    pasos: ['Asa las verduras enteras a 200 °C unos 40 minutos.', 'Deja templar tapadas para que se pelen fácil.', 'Pela y corta en tiras. Aliña con aceite y pon las anchoas encima.', 'Dura 4 días en la nevera: sirve de guarnición para toda la semana.'],
    sin: ['fibra_soluble', 'omega3', 'grasa_buena'],
    cuerpo: ['Berenjena asada en vez de frita: toda su fibra soluble sin empaparse de aceite.', 'Una base de verdura para la semana.'] });
  r({ id: 'pistoHuevo', n: 'Pisto con huevo', e: '🍳', min: 25, raciones: 2, tipo: 'cena', color: '#d62828',
    ing: [['1', 'calabacín', 'Fruta y verdura'], ['1', 'pimiento rojo', 'Fruta y verdura'], ['1', 'pimiento verde', 'Fruta y verdura'], ['1', 'cebolla', 'Fruta y verdura'], ['1 bote', 'tomate triturado', 'Conservas'], ['2', 'huevos', 'Lácteos y huevos'], ['1 cucharada', 'aceite de oliva', 'Despensa']],
    pasos: ['Sofríe cebolla y pimientos 8 minutos.', 'Añade el calabacín 5 minutos y el tomate 10 más.', 'Haz huecos, casca los huevos y tapa hasta que cuajen.'],
    sin: ['licopeno', 'saciedad'],
    cuerpo: ['Cuatro verduras y proteína en una sartén.', 'El tomate cocinado con aceite es el mejor licopeno.'] });
  r({ id: 'menestra', n: 'Menestra de verduras con alcachofa', e: '🌿', min: 25, raciones: 3, tipo: 'comida', color: '#55a630',
    ing: [['1 bolsa (600 g)', 'menestra de verduras congelada', 'Congelados'], ['1 bote', 'corazones de alcachofa al natural', 'Conservas'], ['1', 'cebolla', 'Fruta y verdura'], ['2 dientes', 'ajo', 'Fruta y verdura'], ['2', 'huevos cocidos', 'Lácteos y huevos'], ['1 cucharada', 'aceite de oliva', 'Despensa']],
    pasos: ['Pica el ajo y deja reposar. Pocha cebolla y ajo.', 'Añade la menestra y saltea 10 minutos.', 'Incorpora las alcachofas 5 minutos.', 'Sirve con huevo cocido picado por encima.'],
    sin: ['ajo', 'prebiotico', 'saciedad'],
    cuerpo: ['La alcachofa es de las verduras con más fibra (inulina).', 'Muchas verduras distintas de golpe para tu colección.'] });
  r({ id: 'cardo', n: 'Cardo con salsa de almendras', e: '🌿', min: 15, raciones: 2, tipo: 'comida', color: '#a3b18a',
    ing: [['1 bote', 'cardo cocido', 'Conservas'], ['1 puñado', 'almendras crudas', 'Despensa'], ['2 dientes', 'ajo', 'Fruta y verdura'], ['1 cucharada', 'harina', 'Despensa'], ['1 vaso', 'caldo de verduras', 'Despensa'], ['1 cucharada', 'aceite de oliva', 'Despensa']],
    pasos: ['Escurre el cardo.', 'Dora el ajo laminado y las almendras, añade la harina y remueve 1 minuto.', 'Añade el caldo poco a poco hasta tener una salsa.', 'Incorpora el cardo y calienta 5 minutos.'],
    sin: ['grasa_buena', 'ajo'],
    cuerpo: ['Plato navideño sin jamón: las almendras ponen el sabor y la grasa buena.'] });
  r({ id: 'remolacha', n: 'Ensalada de remolacha, naranja y nueces', e: '🫜', min: 8, raciones: 2, tipo: 'comida', color: '#9d0208',
    ing: [['1 paquete', 'remolacha cocida', 'Refrigerados'], ['2', 'naranjas', 'Fruta y verdura'], ['1 bolsa', 'canónigos o rúcula', 'Fruta y verdura'], ['1 puñado', 'nueces', 'Despensa'], ['', 'aceite de oliva y vinagre', 'Despensa']],
    pasos: ['Corta la remolacha en dados y la naranja en gajos.', 'Monta sobre las hojas y añade las nueces.', 'Aliña.'],
    sin: ['liposolubles', 'vitc_hierro', 'grasa_buena'],
    cuerpo: ['Los nitratos de la remolacha ayudan a la tensión arterial.', 'Ensalada de invierno con fruta de temporada.'] });
  r({ id: 'boniato', n: 'Boniato asado relleno de garbanzos y yogur', e: '🍠', min: 35, raciones: 2, tipo: 'comida', color: '#c75b12',
    ing: [['2', 'boniatos', 'Fruta y verdura'], ['½ bote', 'garbanzos cocidos', 'Conservas'], ['1', 'yogur natural', 'Lácteos y huevos'], ['', 'pimentón ahumado y comino', 'Despensa'], ['1 cucharada', 'aceite de oliva', 'Despensa'], ['', 'perejil o cilantro', 'Fruta y verdura']],
    pasos: ['Pincha los boniatos y ásalos a 200 °C 30 minutos (o 8-10 en el microondas).', 'Saltea los garbanzos con aceite y especias 5 minutos.', 'Abre los boniatos, rellena con garbanzos y una cucharada de yogur.'],
    sin: ['betacaroteno', 'saciedad', 'prebiotico'],
    cuerpo: ['Más fibra que la patata y betacaroteno que el aceite ayuda a absorber.', 'Comida completa: hidrato, legumbre y lácteo.'] });
  r({ id: 'champinones', n: 'Revuelto de champiñones, ajo y espinacas', e: '🍄', min: 10, raciones: 2, tipo: 'cena', color: '#8d6e63',
    ing: [['1 bandeja', 'champiñón laminado', 'Fruta y verdura'], ['1 puñado', 'espinacas frescas', 'Fruta y verdura'], ['3', 'huevos', 'Lácteos y huevos'], ['2 dientes', 'ajo', 'Fruta y verdura'], ['', 'perejil', 'Fruta y verdura'], ['1 cucharada', 'aceite de oliva', 'Despensa']],
    pasos: ['Pica el ajo y deja reposar.', 'Saltea el champiñón a fuego fuerte 5 minutos sin moverlo mucho.', 'Añade ajo y espinacas 1 minuto.', 'Incorpora los huevos batidos y retira cuando estén jugosos.'],
    sin: ['ajo', 'liposolubles', 'proteina_musculo'],
    cuerpo: ['El champiñón da textura «de carne» sin grasa saturada.', 'Cena de 10 minutos con proteína para la Forja.'] });
  r({ id: 'tortilla', n: 'Tortilla francesa con champiñones y ensalada', e: '🍄', min: 10, raciones: 1, tipo: 'cena', color: '#a1887f',
    ing: [['2', 'huevos', 'Lácteos y huevos'], ['½ bandeja', 'champiñón laminado', 'Fruta y verdura'], ['1 bolsa', 'ensalada variada', 'Fruta y verdura'], ['5', 'tomates cherry', 'Fruta y verdura'], ['', 'aceite y vinagre', 'Despensa']],
    pasos: ['Saltea el champiñón 4 minutos.', 'Bate los huevos, añade el champiñón y cuaja.', 'Acompaña con ensalada y tomates aliñados.'],
    sin: ['liposolubles', 'saciedad'],
    cuerpo: ['Medio plato de verdura y un cuarto de proteína: el plato ideal.'] });
  r({ id: 'trigueros', n: 'Espárragos trigueros con huevo a la plancha', e: '🌱', min: 10, raciones: 1, tipo: 'cena', color: '#6a994e',
    ing: [['1 manojo', 'espárragos trigueros', 'Fruta y verdura'], ['1', 'huevo', 'Lácteos y huevos'], ['', 'sal gorda y aceite de oliva', 'Despensa']],
    pasos: ['Quita la parte dura de los espárragos.', 'Hazlos a la plancha 5-6 minutos con unas gotas de aceite.', 'Haz el huevo en la misma plancha y sírvelo encima.'],
    sin: ['liposolubles', 'saciedad'],
    cuerpo: ['Folato y fibra con muy pocas calorías.'] });
  r({ id: 'lombarda', n: 'Lombarda con manzana y pasas', e: '🟣', min: 25, raciones: 3, tipo: 'comida', color: '#6a0572',
    ing: [['1 bote', 'lombarda cocida', 'Conservas'], ['1', 'manzana', 'Fruta y verdura'], ['1 puñado', 'pasas', 'Despensa'], ['1', 'cebolla', 'Fruta y verdura'], ['1 chorrito', 'vinagre de manzana', 'Despensa'], ['1 cucharada', 'aceite de oliva', 'Despensa']],
    pasos: ['Pocha la cebolla en tiras.', 'Añade la manzana en dados 3 minutos.', 'Incorpora la lombarda escurrida, las pasas y el vinagre; 10 minutos.'],
    sin: ['cruciferas', 'fibra_soluble'],
    cuerpo: ['Su color morado son antocianinas, antioxidantes de las verduras de colores.', 'Guarnición de Navidad para acompañar el pescado o el pavo.'] });
  r({ id: 'calabacinRelleno', n: 'Calabacines rellenos de atún y tomate', e: '🥒', min: 30, raciones: 2, tipo: 'cena', color: '#99c24d',
    ing: [['2', 'calabacines', 'Fruta y verdura'], ['2 latas', 'atún', 'Conservas'], ['½ bote', 'tomate triturado', 'Conservas'], ['1', 'cebolla', 'Fruta y verdura'], ['2 cucharadas', 'queso rallado ligero', 'Lácteos y huevos']],
    pasos: ['Parte los calabacines a lo largo y vacíalos con una cuchara.', 'Sofríe la cebolla con la pulpa picada, añade el tomate y el atún.', 'Rellena, pon un poco de queso y hornea a 200 °C 20 minutos.'],
    sin: ['licopeno', 'proteina_musculo'],
    cuerpo: ['Cena completa: verdura, proteína y nada de fritura.'] });
  r({ id: 'brocoliAlmendras', n: 'Brócoli salteado con ajo y almendras', e: '🥦', min: 10, raciones: 2, tipo: 'comida', color: '#2d6a4f',
    ing: [['1', 'brócoli', 'Fruta y verdura'], ['2 dientes', 'ajo', 'Fruta y verdura'], ['1 puñado', 'almendras laminadas', 'Despensa'], ['1 cucharada', 'aceite de oliva', 'Despensa'], ['½', 'limón', 'Fruta y verdura']],
    pasos: ['Pica el ajo y déjalo reposar. Separa el brócoli en ramilletes pequeños.', 'Saltea el brócoli 5 minutos a fuego fuerte con un chorrito de agua.', 'Añade ajo y almendras 2 minutos. Limón al servir.'],
    sin: ['cruciferas', 'ajo', 'grasa_buena'],
    cuerpo: ['Salteado rápido: conserva sus compuestos protectores.', 'Almendras: grasa buena y fibra.'] });
  r({ id: 'espinacasCatalana', n: 'Espinacas a la catalana', e: '🍃', min: 10, raciones: 2, tipo: 'comida', color: '#386641',
    ing: [['400 g', 'espinacas (frescas o congeladas)', 'Congelados'], ['1 puñado', 'pasas', 'Despensa'], ['1 puñado', 'piñones o nueces', 'Despensa'], ['1 diente', 'ajo', 'Fruta y verdura'], ['1 cucharada', 'aceite de oliva', 'Despensa']],
    pasos: ['Dora el ajo y los piñones en el aceite.', 'Añade las pasas y las espinacas; saltea hasta que se reduzcan.', 'Sirve con unas gotas de limón si te gusta.'],
    sin: ['liposolubles', 'grasa_buena', 'vitc_hierro'],
    cuerpo: ['La grasa buena de los piñones ayuda a aprovechar la vitamina K de las espinacas.'] });
  r({ id: 'porrusalda', n: 'Porrusalda (puerros con patata)', e: '🥔', min: 25, raciones: 3, tipo: 'comida', color: '#b5c99a',
    ing: [['4', 'puerros', 'Fruta y verdura'], ['2', 'patatas', 'Fruta y verdura'], ['1', 'zanahoria', 'Fruta y verdura'], ['1 l', 'caldo de verduras', 'Despensa'], ['1 cucharada', 'aceite de oliva', 'Despensa']],
    pasos: ['Corta los puerros en rodajas y pocha 5 minutos.', 'Añade patata y zanahoria en trozos, cubre con el caldo.', 'Cuece 20 minutos. Si quieres, añade un trozo de bacalao los últimos 5.'],
    sin: ['prebiotico', 'potasio', 'betacaroteno'],
    cuerpo: ['Fibra prebiótica del puerro y potasio de la patata.', 'Plato de cuchara de toda la vida, ligero.'] });
  r({ id: 'ensaladaPepino', n: 'Ensalada de pepino, yogur y menta', e: '🥒', min: 5, raciones: 2, tipo: 'picoteo', color: '#9bc53d',
    ing: [['1', 'pepino', 'Fruta y verdura'], ['1', 'yogur natural', 'Lácteos y huevos'], ['', 'menta, ajo y limón', 'Fruta y verdura']],
    pasos: ['Ralla o corta el pepino.', 'Mezcla con el yogur, un poco de ajo rallado, menta y limón.'],
    sin: ['prebiotico'],
    cuerpo: ['Fresca e hidratante; sirve de salsa para pescado o para mojar verduras.'] });

  /* ---------------- CARNE BLANCA ---------------- */
  r({ id: 'wok', n: 'Wok de verduras con pollo', e: '🥢', min: 15, raciones: 2, tipo: 'cena', color: '#f77f00',
    ing: [['300 g', 'pechuga de pollo', 'Carne'], ['1 bolsa', 'verduras para wok congeladas', 'Congelados'], ['', 'salsa de soja baja en sal', 'Despensa'], ['1 trozo', 'jengibre fresco o ajo', 'Fruta y verdura'], ['1 cucharada', 'aceite de oliva', 'Despensa']],
    pasos: ['Trocea el pollo y dóralo a fuego fuerte.', 'Añade las verduras y saltea 6 minutos.', 'Un chorrito de soja y jengibre rallado al final.'],
    sin: ['proteina_musculo', 'cruciferas'],
    cuerpo: ['Proteína magra con mucha verdura y poca grasa.', 'Ojo con la soja: la baja en sal, y poca cantidad.'] });
  r({ id: 'polloPimientos', n: 'Pollo al horno con pimientos y cebolla', e: '🍗', min: 40, raciones: 3, tipo: 'comida', color: '#e76f51',
    ing: [['4', 'contramuslos de pollo sin piel', 'Carne'], ['2', 'pimientos (rojo y verde)', 'Fruta y verdura'], ['2', 'cebollas', 'Fruta y verdura'], ['1', 'limón', 'Fruta y verdura'], ['', 'pimentón, tomillo y ajo', 'Despensa'], ['1 cucharada', 'aceite de oliva', 'Despensa']],
    pasos: ['Horno a 200 °C. Corta las verduras en tiras gruesas.', 'Pon el pollo encima con especias, limón y aceite.', 'Hornea 35 minutos, dando la vuelta a la mitad.'],
    sin: ['proteina_musculo', 'vitc_hierro'],
    cuerpo: ['Quitar la piel del pollo elimina gran parte de su grasa saturada.', 'Una bandeja, cero cacharros.'] });
  r({ id: 'pavoAlcachofas', n: 'Pavo con alcachofas y limón', e: '🦃', min: 20, raciones: 2, tipo: 'cena', color: '#bc6c25',
    ing: [['300 g', 'filetes de pavo', 'Carne'], ['1 bote', 'alcachofas al natural', 'Conservas'], ['1', 'limón', 'Fruta y verdura'], ['2 dientes', 'ajo', 'Fruta y verdura'], ['', 'perejil', 'Fruta y verdura'], ['1 cucharada', 'aceite de oliva', 'Despensa']],
    pasos: ['Pica el ajo y deja reposar. Dora el pavo en tiras y reserva.', 'Saltea las alcachofas escurridas con el ajo 5 minutos.', 'Vuelve a poner el pavo, zumo de limón y perejil; 2 minutos.'],
    sin: ['ajo', 'prebiotico', 'proteina_musculo'],
    cuerpo: ['Carne muy magra con una de las verduras con más fibra.'] });

  /* ---------------- PICOTEO ---------------- */
  r({ id: 'picoteoNueces', n: 'Mandarinas con un puñado de nueces', e: '🍊', min: 1, raciones: 1, tipo: 'picoteo', color: '#ffb703',
    ing: [['2', 'mandarinas', 'Fruta y verdura'], ['1 puñado (25 g)', 'nueces naturales', 'Despensa']],
    pasos: ['Pélalas y cómetelas despacio. Fin.'],
    sin: ['grasa_buena', 'saciedad'],
    cuerpo: ['El sustituto perfecto de las galletas de media tarde.', 'Nueces: las que más omega-3 vegetal tienen.'] });
  r({ id: 'edamame', n: 'Edamame con sal gorda y limón', e: '🫛', min: 6, raciones: 2, tipo: 'picoteo', color: '#70e000',
    ing: [['1 bolsa', 'edamame congelado', 'Congelados'], ['', 'sal en escamas y limón', 'Despensa']],
    pasos: ['Cuece el edamame 5 minutos en agua hirviendo.', 'Escurre, una pizca de sal en escamas y limón.'],
    sin: ['saciedad', 'proteina_musculo'],
    cuerpo: ['Soja verde: legumbre con mucha proteína, para picar mientras ves la tele.'] });
  r({ id: 'zanahoriaPicoteo', n: 'Bastones de zanahoria con yogur y comino', e: '🥕', min: 5, raciones: 1, tipo: 'picoteo', color: '#fb8500',
    ing: [['2', 'zanahorias', 'Fruta y verdura'], ['1', 'yogur natural', 'Lácteos y huevos'], ['', 'comino, limón y un hilo de aceite', 'Despensa']],
    pasos: ['Corta las zanahorias en bastones.', 'Mezcla el yogur con comino, limón y un hilo de aceite. A mojar.'],
    sin: ['betacaroteno', 'prebiotico'],
    cuerpo: ['Crujiente, dulce y con fibra: el anti-patatas fritas.'] });

  LS.RECETAS = R;
  LS.TIPOS_RECETA = { desayuno: 'Desayunos', comida: 'Comidas', cena: 'Cenas ligeras', picoteo: 'Picoteo' };
  LS.PASILLOS = ['Fruta y verdura', 'Pescadería', 'Carne', 'Lácteos y huevos', 'Refrigerados', 'Congelados', 'Conservas', 'Despensa', 'Panadería'];

  /* Etiquetas automáticas: verduras y grupos de cada receta */
  LS.infoReceta = function (rc) {
    if (!rc._info) rc._info = LS.analizarDia({ a: rc.n, b: rc.ing.map(i => i[1]).join(' · ') });
    return rc._info;
  };

  LS.FUENTES_NUTRI = (LS.FUENTES_NUTRI || []).concat([
    ['Jacobs, Gross y Tapsell (2009). Food synergy: an operational concept for understanding nutrition. Am J Clin Nutr', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2731586'],
    ['Quirónsalud: hierro hemo, no hemo y vitamina C', 'https://www.quironsalud.com/es/comunicacion/actualidad/hierro-absorcion']
  ]);
})();
