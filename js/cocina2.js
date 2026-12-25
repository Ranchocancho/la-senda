/* La Senda · Cocina 2: raciones para papá (peso + mano), saberes para leer mientras cocinas,
   referencias de nutrición nuevas y lecciones extra. Productos de Mercadona y Consum. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;

  /* ---------- Raciones: la medida más cómoda para cada cosa ----------
     m: 'peso' (báscula o etiqueta) · 'mano' · 'cuchara' · 'unidad'
     g: [mín, máx] en gramos para papá (42 años, 1,80 m, complexión grande).
     Rangos de la AESAN 2022 en crudo y peso neto; para él, la parte alta en proteína
     y la parte baja-media en hidratos mientras baja de peso. */
  LS.RACIONES = [
    { grupo: 'Proteína', id: 'ave', e: '🍗', n: 'Pollo, pavo, conejo', m: 'peso', g: [130, 150], txt: '130-150 g en crudo', mano: 'la palma entera, con su grosor', aesan: '100-125 g', p: 22, kw: ['pollo', 'pavo', 'contramuslo', 'pechuga', 'conejo', 'cinta de lomo', 'carne picada'] },
    { grupo: 'Proteína', id: 'pescado', e: '🐟', n: 'Pescado fresco o congelado', m: 'peso', g: [150, 175], txt: '150-175 g en limpio', mano: 'palma y media', aesan: '125-150 g', p: 19, kw: ['merluza', 'salmon', 'bacalao', 'sardinas limpias', 'gambas', 'bonito', 'dorada', 'lubina'] },
    { grupo: 'Proteína', id: 'lata', e: '🥫', n: 'Latas de pescado', m: 'unidad', txt: '1-2 latas pequeñas', mano: '', aesan: '', p: 18, kw: ['lata', 'sardinas en', 'caballa en', 'atun al natural', 'atun o', 'mejillones'] },
    { grupo: 'Proteína', id: 'huevo', e: '🥚', n: 'Huevos', m: 'unidad', txt: '2 huevos', mano: '', aesan: '1-2', p: 13, kw: ['huevo'] },
    { grupo: 'Proteína', id: 'legumbre', e: '🫘', n: 'Legumbre de bote', m: 'peso', g: [200, 240], txt: '200-240 g escurrida', mano: 'un bote de 400 g da 1 plato grande', aesan: '60-80 g en seco', p: 17, kw: ['garbanzo', 'lenteja', 'alubia', 'habas'] },
    { grupo: 'Proteína', id: 'legseca', e: '🫘', n: 'Legumbre seca (para cocer)', m: 'peso', g: [70, 80], txt: '70-80 g en seco', mano: 'dos puñados', aesan: '60-80 g', p: 17, kw: [] },
    { grupo: 'Proteína', id: 'tofu', e: '🧈', n: 'Tofu o edamame', m: 'peso', g: [125, 150], txt: '125-150 g', mano: 'la palma', aesan: '', p: 16, kw: ['tofu', 'edamame'] },
    { grupo: 'Hidratos', id: 'arroz', e: '🍚', n: 'Arroz, pasta, cuscús, quinoa', m: 'mano', g: [60, 80], txt: '2 puñados en seco (60-80 g)', cena: '1 puñado y medio (40-60 g)', mano: 'un puñado cerrado de arroz seco son unos 35-40 g', aesan: '60-80 g en seco', kw: ['arroz', 'pasta', 'cuscus', 'quinoa'] },
    { grupo: 'Hidratos', id: 'patata', e: '🥔', n: 'Patata o boniato', m: 'mano', g: [150, 200], txt: '1 grande o 2 pequeñas', cena: '1 mediana', mano: 'del tamaño de tu puño', aesan: '150-200 g', kw: ['patata', 'boniato'] },
    { grupo: 'Hidratos', id: 'pan', e: '🍞', n: 'Pan integral', m: 'unidad', g: [40, 60], txt: '2 rebanadas de molde (40-60 g)', mano: '', aesan: '40-60 g', kw: ['pan integral', 'rebanada'] },
    { grupo: 'Hidratos', id: 'avena', e: '🌾', n: 'Copos de avena', m: 'mano', g: [40, 50], txt: 'medio vaso (40-50 g)', mano: '2 puñados', aesan: '', kw: ['avena'] },
    { grupo: 'Grasa buena', id: 'aove', e: '🫒', n: 'Aceite de oliva virgen extra', m: 'cuchara', txt: '1 cucharada sopera por plato', mano: 'mídelo con la cuchara, no a chorro', aesan: 'a diario, mejor en crudo', kw: ['aceite'] },
    { grupo: 'Grasa buena', id: 'nueces', e: '🥜', n: 'Frutos secos naturales', m: 'mano', g: [20, 30], txt: 'un puñado (20-30 g)', mano: 'lo que cabe en la palma, sin cerrarla', aesan: '20-30 g, hasta 1 al día', kw: ['nuez', 'nueces', 'almendra', 'pinones', 'pipas'] },
    { grupo: 'Verdura y fruta', id: 'verdura', e: '🥦', n: 'Verdura y hortalizas', m: 'mano', txt: 'medio plato, sin límite', mano: '2 puños o más por comida', aesan: '3 o más al día' },
    { grupo: 'Verdura y fruta', id: 'fruta', e: '🍊', n: 'Fruta', m: 'unidad', txt: '1 pieza mediana (120-200 g)', mano: '', aesan: '3 o más al día' }
  ];
  LS.MEDIDA_E = { peso: '⚖️', mano: '✋', cuchara: '🥄', unidad: '🔢' };
  LS.racionPor = id => LS.RACIONES.find(r => r.id === id);

  /* Proteína aproximada (g) para los ejemplos de «Mi plato» */
  LS.PROTE_EJ = [
    ['🍗', '150 g de pechuga de pollo o pavo', 33], ['🐟', '150 g de merluza', 26], ['🐟', '150 g de salmón', 30],
    ['🥫', '1 lata de atún al natural (≈ 60 g escurrido)', 15], ['🥚', '2 huevos', 13], ['🫘', '240 g de garbanzos o lentejas de bote', 18],
    ['🧈', '125 g de tofu firme', 16], ['🥛', '1 vaso de bebida de soja 0 %', 8], ['🥣', '1 yogur natural', 5], ['🧀', '125 g de queso fresco batido 0 %', 10]
  ];

  /* Para clasificar ingredientes de una receta */
  LS.ING_PROTE = ['pollo', 'pavo', 'contramuslo', 'pechuga', 'conejo', 'cinta de lomo', 'carne picada', 'salmon', 'merluza', 'bacalao', 'sardina', 'caballa', 'atun', 'bonito', 'gamba', 'mejillon', 'boqueron', 'anchoa', 'huevo', 'garbanzo', 'lenteja', 'alubia', 'habas', 'tofu', 'edamame'];
  LS.ING_HIDRATO = ['arroz', 'pasta', 'cuscus', 'quinoa', 'patata', 'boniato', 'pan integral', 'pan ', 'avena'];

  /* ---------- Saberes: para leer mientras cocinas ----------
     kw: palabras (sin acentos) que buscan en la receta; vacío = vale para cualquiera. */
  const S = [];
  const s = (id, e, kw, t, x, ref) => S.push({ id, e, kw, t, x, ref });
  s('avena3g', '🌾', ['avena'], 'La cuenta de la avena', 'Unos 40 g de copos aportan algo más de 1,5 g de betaglucano. La EFSA reconoce el efecto sobre el LDL a partir de 3 g al día: avena en el desayuno y legumbre o cebada en otra comida hacen buena pareja.', 'efsaAvena');
  s('avenaGel', '🫙', ['avena'], 'El gel que ves es la fibra trabajando', 'Si dejas reposar la avena, espesa. En el intestino hace lo mismo: ese gel atrapa ácidos biliares hechos con colesterol y el hígado tiene que gastar colesterol de la sangre para fabricar más.', 'efsaAvena');
  s('legLDL', '🫘', ['garbanzo', 'lenteja', 'alubia', 'hummus', 'habas'], 'Una ración al día, un 5 % menos', 'En un metaanálisis de 26 ensayos, comer una ración diaria de legumbre (unos 130 g cocidos) bajó el LDL alrededor de un 5 %. Es de los cambios más baratos que existen.', 'ha14');
  s('legBote', '🚰', ['garbanzos cocidos', 'lentejas cocidas', 'alubias blancas cocidas', 'alubias rojas cocidas', 'alubias pintas cocidas', 'habas baby'], 'Lava el bote', 'Pasa la legumbre de bote por el grifo en un colador: se va buena parte de la sal del líquido de conserva y la espuma que da gases.', null);
  s('legRemojo', '💧', ['garbanzo', 'lenteja', 'alubia'], 'Si un día la compras seca', 'Remojarla 8-12 horas y tirar el agua reduce los azúcares que producen gases. Con olla rápida, los garbanzos están en 20 minutos.', null);
  s('legCereal', '🍚', ['lenteja', 'garbanzo', 'alubia'], 'Proteína completa sin carne', 'A la legumbre le falta un poco de metionina y al cereal un poco de lisina. No hace falta comerlos en el mismo plato: basta con que aparezcan los dos a lo largo del día.', null);
  s('aoveCuchara', '🥄', ['aceite'], 'Aceite: bueno y medido', 'El aceite de oliva es la grasa que conviene, pero es donde más se va la mano. Una cucharada sopera por plato, medida con la cuchara y no a chorro, y mejor en crudo.', 'aesan22');
  s('aovePoli', '🫒', ['aceite de oliva virgen'], 'Por qué virgen extra', 'Los polifenoles del aceite de oliva virgen protegen a las partículas de LDL de oxidarse. En la UE solo puede anunciarlo el aceite con bastantes polifenoles, tomando unos 20 g al día.', 'efsaOliva');
  s('licopeno', '🍅', ['tomate'], 'Tomate + aceite, siempre juntos', 'En un estudio de Canarias, el tomate crudo triturado solo no subió el licopeno en sangre; con aceite de oliva, crudo o cocinado, sí.', 'licopeno');
  s('sofrito', '🧅', ['sofrito', 'cebolla', 'pisto', 'tomate triturado'], 'El sofrito es un concentrado', 'Al pochar tomate, cebolla y ajo en aceite de oliva, sus polifenoles pasan al aceite y el licopeno cambia a una forma que se absorbe mejor. Paciencia y fuego suave.', 'sofrito');
  s('ajo10', '🧄', ['ajo'], 'Los 10 minutos gratis del ajo', 'Pícalo o aplástalo lo primero de todo y úsalo cuando toque. Mientras esperas se forma la alicina, su compuesto más interesante.', null);
  s('nuecesPuñado', '🥜', ['nuez', 'nueces', 'almendra', 'pinones', 'pipas'], 'Un puñado, no la bolsa', 'La ración de frutos secos es lo que cabe en la palma (20-30 g). En el estudio PREDIMED tomaban 30 g al día de nueces, almendras y avellanas junto a la dieta mediterránea.', 'predimed');
  s('nuezALA', '🧠', ['nuez', 'nueces'], 'La nuez, el fruto seco «azul»', 'Es el fruto seco con más omega-3 vegetal (ácido alfa-linolénico). No sustituye al pescado azul, pero suma.', null);
  s('azulTG', '🐠', ['sardina', 'caballa', 'salmon', 'boqueron', 'bonito', 'atun'], 'Pescado azul para los triglicéridos', 'La AESAN pide 3 o más raciones de pescado a la semana, priorizando el azul. Sus omega-3 bajan sobre todo los triglicéridos y cuidan el ritmo del corazón.', 'aesan22');
  s('sardEspina', '🦴', ['sardinas en', 'sardina'], 'Calcio con espina', 'Las sardinas en lata se comen con su espina, ya blanda: una lata aporta calcio sin pasar por los lácteos.', null);
  s('atunMercurio', '⚖️', ['atun', 'bonito'], 'Pez grande, menos a menudo', 'Atún y emperador acumulan más mercurio por ser grandes. Alterna con sardina, caballa, boquerón o jurel, que son pequeños y también azules.', null);
  s('huevoCol', '🥚', ['huevo'], 'El huevo no es el problema', 'El colesterol de la yema mueve poco el de la sangre en la mayoría de personas; lo que más sube el LDL es la grasa saturada. Huevo sí, con verdura y sin embutido al lado.', 'aha19');
  s('gambas', '🍤', ['gamba', 'mejillon'], 'Marisco: mucho colesterol, poca grasa', 'Gambas y mejillones tienen colesterol pero casi nada de grasa saturada. A la plancha o salteados encajan bien; rebozados ya es otra historia.', 'aha19');
  s('protePeso', '⚖️', ['pollo', 'pavo', 'contramuslo', 'pechuga', 'conejo', 'cinta de lomo'], 'Pesa una vez, calcula siempre', 'Tu ración de ave o carne magra son 130-150 g en crudo. Pesa una bandeja, divídela y mira el tamaño: a la tercera vez lo calculas a ojo.', null);
  s('piel', '🍗', ['contramuslo', 'pollo'], 'Sin piel', 'La piel del pollo concentra buena parte de su grasa saturada. Quítala antes de cocinar: con especias y limón ni se nota.', 'hooper20');
  s('almidon', '❄️', ['arroz', 'pasta', 'patata'], 'Cocer y enfriar', 'Enfriar arroz, pasta o patata cocidos aumenta su almidón resistente, que se comporta como fibra. En un estudio, el arroz enfriado 24 h y recalentado tenía más del doble.', 'almidon15');
  s('arrozBatch', '⏱️', ['arroz', 'pasta'], 'Arroz y pasta, del día', 'Son lo que peor lleva el táper largo. Mejor cocerlos el mismo día o, como mucho, el anterior, y enfriarlos rápido en la nevera: 10 minutos y listos.', 'batchSeg');
  s('integral', '🌾', ['integral'], 'Integral de verdad', 'Mira el primer ingrediente: tiene que ser harina integral. «Con fibra», «multicereales» o un color oscuro no garantizan nada.', 'reynolds19');
  s('cruciferas', '🥦', ['brocoli', 'coliflor', 'bruselas', 'col ', 'repollo', 'lombarda'], 'Crucíferas al punto', 'Brócoli, coliflor y coles pierden compuestos protectores si hierven mucho. Al vapor 4-5 minutos, salteadas o asadas los conservas mejor, y huelen menos.', null);
  s('lombardaPH', '🧪', ['lombarda'], 'Química en la sartén', 'La lombarda se vuelve más roja con vinagre o manzana y azulada con agua del grifo: sus antocianinas cambian de color según la acidez, como un indicador de laboratorio.', null);
  s('congeladas', '🧊', ['congelad'], 'El congelador es tu aliado', 'La verdura congelada se escalda y congela recién cogida: conserva casi todo y no se pone mustia en la nevera. Es tu comodín de entre semana.', null);
  s('berenjena', '🍆', ['berenjena'], 'Una esponja con fibra', 'La berenjena está en la dieta Portfolio por su fibra viscosa. Al horno o asada: frita absorbe aceite como una esponja.', 'portfolio18');
  s('soja', '🫛', ['soja', 'tofu', 'edamame'], 'La cuarta pieza de la Cartera', 'La proteína de soja es una de las cuatro piezas de la dieta Portfolio, junto a la fibra soluble, los frutos secos y los esteroles. Un vaso de bebida de soja 0 % o un cuenco de edamame cuentan.', 'portfolio18');
  s('vitcHierro', '🍋', ['limon', 'naranja', 'kiwi', 'pimiento', 'mandarina'], 'El postre importa', 'La vitamina C ayuda a absorber el hierro de las legumbres y las hojas verdes. Una naranja de postre suma; el café o el té justo después restan: mejor una hora más tarde.', null);
  s('caldo', '🧂', ['caldo'], 'Ojo al caldo de brick', 'Muchos caldos llevan bastante sal. Elige el bajo en sal o usa agua con más verdura y una hoja de laurel.', 'omsSal');
  s('queso', '🧀', ['queso'], 'Queso: fresco antes que curado', 'El curado concentra grasa saturada y sal. El fresco batido 0 % o una cucharada de rallado ligero dan el toque sin el peaje.', 'hooper20');
  s('pectina', '🍎', ['manzana'], 'Con piel', 'La pectina de la manzana es fibra soluble, de la que atrapa colesterol, y buena parte está cerca de la piel. Lávala y cómela entera.', null);
  s('yogur', '🥣', ['yogur'], 'Yogur natural de verdad', 'Los de sabores pueden llevar más de 10 g de azúcar. El natural con fruta, canela o unas nueces queda igual de rico.', null);
  s('carota', '🥕', ['zanahoria', 'calabaza', 'boniato'], 'Nombre de zanahoria', 'El betacaroteno se llama así por la zanahoria (Daucus carota). Se absorbe mucho mejor con un poco de grasa: un hilo de aceite basta.', null);
  s('curcuma', '🌶️', ['curcuma', 'curry'], 'Cúrcuma con pimienta', 'La cúrcuma se absorbe muy poco sola; la piperina de la pimienta negra la multiplica. Una pizca basta.', null);
  /* generales: valen para cualquier receta */
  s('sal5', '🧂', [], 'Menos de 5 g de sal al día', 'La OMS fija el límite en 5 g de sal al día, una cucharadita rasa, contando la que ya traen pan, quesos y salsas. Prueba antes de salar.', 'omsSal');
  s('especias', '🌿', [], 'Entrena el paladar', 'Pimentón, comino, limón, ajo y hierbas dan sabor sin sal. En 2-3 semanas el gusto se adapta y lo de antes te sabrá salado.', null);
  s('plato', '🍽️', [], 'Mitad verdura', 'Si la receta no la trae, acompaña con ensalada o verdura hasta llenar medio plato. Llena mucho y apenas cuenta.', null);
  s('cafe', '☕', [], 'El café, mejor con filtro de papel', 'El cafestol del café sube el LDL y se queda en el filtro de papel. El de émbolo, el turco o el hervido lo dejan pasar; el espresso y la moka, en parte.', 'cafe00');
  s('metodo', '🔥', [], 'El método pesa más que el ingrediente', 'Horno, vapor, plancha o freidora de aire: cambiar la fritura por cualquiera de ellos quita más grasa al plato que cambiar de ingrediente.', null);
  s('proteComida', '💪', [], 'Proteína en cada comida', 'Mientras bajas de peso y haces Forja, repartir la proteína en las tres comidas (25-35 g en cada una) ayuda a conservar el músculo.', 'kim16');
  s('despacio', '⏳', [], 'Sin pantallas, despacio', 'La saciedad tarda unos 20 minutos en llegar. Comer despacio y esperar antes de repetir es la forma más fácil de comer lo justo.', null);
  LS.SABERES = S;
  LS.saberPorId = id => S.find(x => x.id === id);
  /* Saberes para una receta: primero los suyos, luego uno general */
  LS.saberesReceta = function (rc) {
    if (rc._sab) return rc._sab;
    const t = ' ' + LS.norm(rc.n + ' · ' + rc.ing.map(i => i[1] + ' ' + i[0]).join(' · ')) + ' ';
    const propios = S.filter(x => x.kw.length && x.kw.some(k => t.includes(k)));
    const gen = S.filter(x => !x.kw.length);
    const n = rc.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    rc._sab = propios.concat([gen[n % gen.length], gen[(n + 3) % gen.length]]);
    return rc._sab;
  };

  /* Tu ración de una receta: cantidades por plato de proteína e hidrato */
  LS.racionReceta = function (rc) {
    const r = Math.max(1, rc.raciones || 1), out = [];
    rc.ing.forEach(([q, n]) => {
      const nn = LS.norm(n), qq = LS.norm(q);
      if (/bebida|leche|caldo|salsa/.test(nn)) return;
      const esP = LS.ING_PROTE.some(k => nn.includes(k)), esH = !esP && LS.ING_HIDRATO.some(k => (' ' + nn + ' ').includes(k));
      if (!esP && !esH) return;
      const sing = w => w.replace(/(ones)$/, 'ón').replace(/([^aeiou])es$/, '$1').replace(/s$/, '');
      let nom = n;
      const mg = qq.match(/(\d+(?:[.,]\d+)?)\s*(kg|g)\b/);
      const mu = qq.match(/^(\d+(?:[.,]\d+)?|½|¼)\s*([a-zñ]+)?/);
      let txt = '';
      if (mg) { let g = parseFloat(mg[1].replace(',', '.')) * (mg[2] === 'kg' ? 1000 : 1); g = Math.round(g / r / 5) * 5; txt = `${g} g`; }
      else if (mu) { const v = mu[1] === '½' ? 0.5 : mu[1] === '¼' ? 0.25 : parseFloat(mu[1].replace(',', '.')); const u = v / r; const f = u === 0.5 ? '½' : u === 0.25 ? '¼' : u === 1.5 ? '1½' : String(Math.round(u * 10) / 10).replace('.', ','); const uno = u <= 1;
        txt = `${f}${mu[2] ? ' ' + (uno ? sing(mu[2]) : mu[2]) : ''}`; if (!mu[2] && uno) { const w = nom.split(' '); w[0] = sing(w[0]); nom = w.join(' '); } }
      else txt = q;
      let ref = LS.RACIONES.find(x => x.kw && x.kw.some(k => nn.includes(k)));
      if (ref && ref.id === 'legumbre' && !/cocid|bote|baby/.test(nn + ' ' + qq)) ref = LS.racionPor('legseca');
      out.push({ tipo: esP ? 'p' : 'h', q: txt, n: nom, ref });
    });
    return out;
  };

  /* ---------- Referencias nuevas (nutrición) ---------- */
  LS.REFERENCIAS.push(
    { id: 'ha14', e: '🫘', tema: 'colesterol', t: 'Legumbres y colesterol LDL', org: 'Ha y col., Canadian Medical Association Journal', año: 2014, tipo: 'Metaanálisis de 26 ensayos (1.037 personas)',
      url: 'https://www.cmaj.ca/content/186/8/E252',
      res: 'Reúne ensayos que comparan dietas con legumbres (garbanzos, lentejas, alubias, guisantes) con dietas iguales en calorías sin ellas.',
      claves: ['Con una ración al día (unos 130 g cocidos) el LDL bajó de media 0,17 mmol/L, alrededor de un 5 %.', 'El HDL no cambió.', 'Los autores piden ensayos más largos, pero el efecto fue consistente.'] },
    { id: 'efsaAvena', e: '🌾', tema: 'colesterol', t: 'Betaglucano de avena y colesterol', org: 'Autoridad Europea de Seguridad Alimentaria (EFSA)', año: 2010, tipo: 'Opinión científica (22 referencias, 3 metaanálisis)',
      url: 'https://www.efsa.europa.eu/en/efsajournal/pub/1885',
      res: 'La EFSA evaluó si el betaglucano, la fibra soluble de la avena, baja el colesterol. Concluyó que sí y la UE autorizó la declaración.',
      claves: ['El efecto se obtiene con 3 g de betaglucano de avena al día.', 'Funciona por la viscosidad: en el intestino forma un gel que reduce la reabsorción de ácidos biliares.', 'La cebada tiene una declaración parecida, también con 3 g al día.'] },
    { id: 'aha19', e: '🥚', tema: 'colesterol', t: 'Colesterol de la comida y riesgo cardiovascular', org: 'American Heart Association', año: 2019, tipo: 'Aviso científico (resumido por la AHA en 2023)',
      url: 'https://www.heart.org/en/news/2023/08/25/heres-the-latest-on-dietary-cholesterol-and-how-it-fits-in-with-a-healthy-diet',
      res: 'Revisa si el colesterol que comemos aumenta el riesgo cardiovascular, separándolo de la grasa saturada con la que suele ir.',
      claves: ['Los estudios no apoyan, en general, una relación fuerte entre colesterol de la dieta y enfermedad cardiovascular.', 'Huevos y marisco son la excepción: mucho colesterol y poca grasa saturada.', 'Lo que más sube el LDL es la grasa saturada: carnes grasas, embutidos, mantequilla, bollería.', 'Mejor pensar en el patrón de dieta completo que en un número de colesterol.'] },
    { id: 'omsSal', e: '🧂', tema: 'comida', t: 'Reducir la sal', org: 'Organización Mundial de la Salud (OMS)', año: 2025, tipo: 'Nota descriptiva',
      url: 'https://www.who.int/es/news-room/fact-sheets/detail/sodium-reduction',
      res: 'La OMS resume por qué el exceso de sal sube la tensión arterial y cuánto conviene tomar.',
      claves: ['Adultos: menos de 2 g de sodio al día, que son menos de 5 g de sal (una cucharadita).', 'La media mundial es más del doble.', '1 g de sal tiene 400 mg de sodio: si la etiqueta da sodio, multiplica por 2,5.'] },
    { id: 'cafe00', e: '☕', tema: 'colesterol', t: 'Café sin filtrar y colesterol', org: 'Ensayo con café de émbolo, Journal of Internal Medicine', año: 2000, tipo: 'Ensayo de 24 semanas (46 personas)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/10971787/',
      res: 'Compara beber café de émbolo (prensa francesa) frente a café de filtro durante 24 semanas. Forma parte de una línea de estudios que identificó al cafestol como el responsable.',
      claves: ['El cafestol y el kahweol, dos aceites del grano, suben el LDL.', 'El filtro de papel los retiene casi por completo; el émbolo, el café turco y el hervido no.', 'El espresso y la moka dejan pasar una parte.', 'Con el LDL alto, mejor café de filtro, soluble o de cápsula a diario y el de émbolo de vez en cuando.'] },
    { id: 'licopeno', e: '🍅', tema: 'comida', t: 'Tomate, aceite de oliva y licopeno', org: 'Fielding y col., Asia Pacific Journal of Clinical Nutrition', año: 2005, tipo: 'Ensayo clínico',
      url: 'https://pubmed.ncbi.nlm.nih.gov/15927929/',
      res: 'Mide cuánto licopeno llega a la sangre al comer tomate cocinado con aceite de oliva. Un estudio canario posterior (Nutrición Hospitalaria, 2012) comparó tomate crudo con y sin aceite.',
      claves: ['El licopeno se absorbe mejor de tomate procesado o cocinado que del crudo.', 'El aceite de oliva lo hace más disponible.', 'Tomate crudo triturado sin aceite no subió el licopeno en sangre; con aceite, sí.'] },
    { id: 'sofrito', e: '🧅', tema: 'comida', t: 'Lo que pasa dentro del sofrito', org: 'Rinaldi de Alvarenga y col., Molecules', año: 2019, tipo: 'Estudio de laboratorio',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31010212/',
      res: 'Analiza qué ocurre con los compuestos del tomate, la cebolla y el ajo al cocinarlos en aceite de oliva virgen extra, como en un sofrito.',
      claves: ['Los polifenoles de las verduras pasan al aceite.', 'El licopeno cambia a formas (isómeros Z) que se absorben mejor.', 'El aceite actúa como vehículo de los compuestos de las verduras.'] },
    { id: 'efsaOliva', e: '🫒', tema: 'colesterol', t: 'Polifenoles del aceite de oliva', org: 'Lockyer y Rowland, sobre la declaración autorizada por la UE', año: 2014, tipo: 'Revisión',
      url: 'https://centaur.reading.ac.uk/36622/',
      res: 'Explica la única declaración de salud autorizada en la UE para el aceite de oliva y en qué estudios se basa.',
      claves: ['Los polifenoles del aceite de oliva contribuyen a proteger los lípidos de la sangre del daño oxidativo.', 'Solo puede usarla el aceite con al menos 5 mg de hidroxitirosol y derivados por cada 20 g.', 'No todos los vírgenes extra llegan: depende de la variedad y la extracción.'] },
    { id: 'almidon15', e: '❄️', tema: 'comida', t: 'Enfriar el arroz y el almidón resistente', org: 'Sonia y col., Asia Pacific Journal of Clinical Nutrition', año: 2015, tipo: 'Ensayo cruzado (15 personas)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26693746/',
      res: 'Compara arroz recién hecho con arroz enfriado y recalentado, midiendo su almidón resistente y la subida de glucosa.',
      claves: ['Recién hecho: 0,64 g de almidón resistente por 100 g. Enfriado 24 h en nevera y recalentado: 1,65 g.', 'El arroz enfriado y recalentado subió menos la glucosa.', 'Recalentar no deshace el almidón resistente.'] },
    { id: 'batchSeg', e: '🥡', tema: 'comida', t: 'Batch cooking y seguridad alimentaria', org: 'Maldita Ciencia, con expertas en seguridad alimentaria', año: 2023, tipo: 'Divulgación',
      url: 'https://maldita.es/malditaciencia/20231108/batch-cooking-seguridad-alimentaria/',
      res: 'Repasa cuánto aguanta lo cocinado en la nevera y en el congelador y qué alimentos piden más cuidado.',
      claves: ['En la nevera el tiempo importa para la seguridad; en el congelador, sobre todo para la calidad.', 'Lo de jueves y viernes, mejor congelado desde el domingo.', 'Enfría rápido en táperes poco profundos y no metas la olla entera.', 'Arroz y pasta, mejor del día o del anterior.'] },
    { id: 'nice22', e: '📏', tema: 'peso', t: 'La cintura, menos de la mitad de tu altura', org: 'NICE (sistema de salud británico)', año: 2022, tipo: 'Guía clínica (actualizada en 2025)',
      url: 'https://www.nice.org.uk/guidance/NG246/chapter/identifying-and-assessing-overweight-obesity-and-central-adiposity',
      res: 'Recomienda que los adultos con IMC por debajo de 35 midan su cintura y la dividan por su altura, porque refleja mejor la grasa abdominal que el peso solo.',
      claves: ['0,40-0,49: sin riesgo añadido.', '0,50-0,59: riesgo aumentado.', '0,60 o más: el riesgo más alto.', 'Se mide a medio camino entre la última costilla y la parte alta de la cadera, tras soltar el aire.'] },
    { id: 'manos', e: '✋', tema: 'peso', t: 'Raciones con la mano', org: 'Precision Nutrition', año: 2019, tipo: 'Guía práctica',
      url: 'https://www.precisionnutrition.com/calorie-control-guide',
      res: 'Un sistema para calcular raciones sin contar calorías: la palma, el puño, el puñado y el pulgar.',
      claves: ['Palma: proteína. Puño: verdura. Puñado: hidratos. Pulgar: grasa.', 'Para un hombre, de partida, unas 2 de cada por comida.', 'Para bajar de peso se quitan 2-3 raciones al día, normalmente de hidratos o grasa.', 'La Senda lo mezcla con el peso: la proteína se compra por gramos, el arroz se coge a puñados.'] },
    { id: 'wing11', e: '📉', tema: 'peso', t: 'Perder un 5-10 % ya cuenta', org: 'Wing y col., Diabetes Care (estudio Look AHEAD)', año: 2011, tipo: 'Análisis de un ensayo grande',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3120182/',
      res: 'Mira cuánto mejoran la tensión, la glucosa y los lípidos según cuánto peso se pierde en un año.',
      claves: ['Perder entre un 5 y un 10 % ya mejoró de forma significativa los factores de riesgo.', 'Perder más dio más beneficio.', 'Por eso las guías ponen el 5-10 % como primera meta.'] },
    { id: 'kim16', e: '🍗', tema: 'peso', t: 'Proteína mientras bajas de peso', org: 'Kim y col., Nutrition Reviews', año: 2016, tipo: 'Metaanálisis (adultos de más de 50 años)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4892287',
      res: 'Compara dietas para perder peso con más o menos proteína, mirando cuánto músculo se conserva.',
      claves: ['Con más proteína se conservó más masa magra y se perdió más grasa.', 'Las sociedades de obesidad recomiendan al menos 1 g de proteína por kilo durante la pérdida de peso.', 'Hecho con mayores de 50: a los 42 la idea es la misma, con fuerza aún más.'] }
  );

  /* ---------- Lecciones nuevas ---------- */
  LS.LECCIONES.push(
    { id: 'l11', t: 'La Cartera: cuatro piezas que suman', e: '🧺',
      p: ['La dieta Portfolio junta cuatro alimentos que bajan el colesterol por caminos distintos: fibra soluble (avena, legumbre, berenjena), frutos secos, proteína de soja y esteroles vegetales.',
        'Comparada con una dieta baja en grasa, bajó el LDL bastante más a los 6 meses.',
        'No es todo o nada: se empieza con una pieza y se van sumando.',
        'En el súper: copos de avena, botes de legumbre, nueces naturales, bebida de soja 0 % o tofu. Los esteroles (margarina o yogures enriquecidos) son opcionales y, con tu pastilla, mejor comentarlos con el médico.'],
      q: '¿Cuál de estas NO es una pieza de la Cartera?', o: ['Frutos secos', 'Proteína de soja', 'Zumo de naranja'], c: 2, x: 'Las cuatro piezas son fibra soluble, frutos secos, soja y esteroles. El zumo no está entre ellas: mejor la naranja entera.' },
    { id: 'l12', t: 'El café y el filtro', e: '☕',
      p: ['El grano de café tiene dos aceites, el cafestol y el kahweol, que suben el LDL.',
        'El filtro de papel los atrapa. El café de émbolo, el turco y el hervido los dejan pasar.',
        'El espresso y la moka están en medio: dejan pasar una parte.',
        'Si tomas varios al día, el de filtro o el soluble son la opción más amable con tu colesterol.'],
      q: '¿Qué café sube menos el colesterol?', o: ['El de émbolo', 'El de filtro de papel', 'El hervido'], c: 1, x: 'El papel retiene casi todo el cafestol. El émbolo y el hervido no filtran esos aceites.' },
    { id: 'l13', t: 'Raciones: peso y mano', e: '⚖️',
      p: ['La proteína se compra y se calcula por peso: 130-150 g de ave o 150-175 g de pescado por comida.',
        'Arroz, pasta y avena se cogen a puñados: dos puñados de arroz en seco son unos 70 g.',
        'El aceite, con cuchara: una sopera por plato. Los frutos secos, lo que cabe en la palma.',
        'La verdura no se mide: medio plato. Para bajar de peso se toca primero el hidrato y el aceite, nunca la proteína ni la verdura.'],
      q: 'Si quieres comer un poco menos para bajar de peso, ¿qué recortas primero?', o: ['La verdura', 'La proteína', 'El arroz, el pan y el aceite extra'], c: 2, x: 'La verdura y la proteína te sacian y protegen el músculo. El margen está en los hidratos y en la grasa que se cuela sin medir.' },
    { id: 'l14', t: 'El huevo y el colesterol de la comida', e: '🥚',
      p: ['El colesterol que comes influye poco en el de tu sangre: el cuerpo fabrica menos cuando le llega de fuera.',
        'Lo que más sube el LDL es la grasa saturada: embutidos, carnes grasas, mantequilla, nata, bollería.',
        'Huevos y gambas tienen colesterol pero poca grasa saturada.',
        'El problema del huevo suele ser lo que lo acompaña: bacon, chorizo o patatas fritas.'],
      q: '¿Qué sube más el colesterol LDL?', o: ['Dos huevos a la plancha', 'Un bocadillo de chorizo', 'Unas gambas a la plancha'], c: 1, x: 'El chorizo aporta mucha grasa saturada, que es lo que más sube el LDL. El huevo y las gambas tienen colesterol, pero poca grasa saturada.' },
    { id: 'l15', t: 'Cocer, enfriar y recalentar', e: '❄️',
      p: ['Al enfriar arroz, pasta o patata cocidos, parte de su almidón se reordena y se vuelve resistente: se comporta como fibra.',
        'Recalentarlo no lo deshace. La ensalada de patata o el arroz del día anterior suben menos la glucosa.',
        'Ojo con la seguridad: enfría rápido, a la nevera en menos de 2 horas y el arroz y la pasta no más de 1-2 días.'],
      q: '¿Qué pasa al enfriar arroz cocido en la nevera?', o: ['Pierde toda la fibra', 'Gana almidón resistente', 'Se vuelve integral'], c: 1, x: 'Enfriar forma almidón resistente, que se comporta como fibra y sube menos la glucosa.' }
  );

  /* ---------- Saberes de la app: qué temas van en cada sección ---------- */
  LS.TEMAS_SECCION = {
    cocina: ['colesterol', 'comida', 'peso', 'cerveza'],
    forja: ['musculo', 'espalda', 'rodilla'],
    viaje: ['caminar', 'sueno', 'habitos', 'familia']
  };

  /* Fuentes de cantidades */
  LS.FUENTES_NUTRI.push(
    ['AESAN (2022): raciones en crudo y peso neto. Cereales 60-80 g en seco, carne 100-125 g, frutos secos 20-30 g', 'https://www.consumer.es/alimentacion/recomendaciones-dieteticas-cesta-basica-alimentos-saludables'],
    ['Precision Nutrition: guía de raciones con la mano', 'https://www.precisionnutrition.com/calorie-control-guide'],
    ['NICE NG246: cintura menos de la mitad de la altura', 'https://www.nice.org.uk/guidance/NG246/chapter/identifying-and-assessing-overweight-obesity-and-central-adiposity']
  );

  /* La soja cuenta como grupo para la Cartera */
  if (LS.GRUPOS && !LS.GRUPOS.soja) LS.GRUPOS.soja = { n: 'Soja', e: '🫛', meta: 0, txt: 'pieza opcional de la Cartera', kw: ['soja', 'tofu', 'edamame', 'tempeh'] };

  /* Ajustes de supermercado: nombres que existen en Mercadona y Consum */
  const RENOMBRA = { 'cuscús integral': 'cuscús (integral si lo hay)', 'leche de coco ligera': 'leche de coco', 'salsa de soja baja en sal': 'salsa de soja (reducida en sal si la hay)' };
  const fix = ing => ing.forEach(i => { if (RENOMBRA[i[1]]) i[1] = RENOMBRA[i[1]]; });
  (LS.RECETAS || []).forEach(r => fix(r.ing));
  Object.values(LS.BATCH_ELAB || {}).forEach(e => fix(e.ing || []));
  /* Arroz y pasta: al momento o del día anterior */
  ['arroz', 'pasta', 'mujaddara', 'quinoa', 'cuscus'].forEach(id => { const e = (LS.BATCH_ELAB || {})[id]; if (e) { e.alMomento = id === 'arroz' || id === 'pasta' || id === 'mujaddara'; if (e.alMomento) { e.dias = Math.min(e.dias || 2, 2); e.congela = false; } } });
  if (LS.BATCH_SEGURIDAD) LS.BATCH_SEGURIDAD.push('Arroz y pasta, mejor cocerlos el día que se comen o el anterior: son lo que peor lleva el táper largo.', 'Reparte en táperes poco profundos: se enfrían antes y con seguridad.', 'Lo de jueves y viernes, al congelador desde el domingo; sácalo a la nevera la noche anterior.');
})();
