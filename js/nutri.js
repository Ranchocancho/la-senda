/* La Senda · Nutrición (fase 1): escudo semanal y sinergias con nivel de evidencia.
   Cantidades de referencia: EFSA (valores dietéticos de referencia para hombres adultos).
   Composición de alimentos: Ciqual 2020 (js/alimentos.js). */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;

  /* ---------- Nutrientes que vigila el escudo ----------
     obj: cantidad diaria de referencia (EFSA, hombre adulto). k: clave en LS.ALIMENTOS[].d */
  LS.NUTRIENTES = {
    prot: { n: 'Proteína', e: '💪', u: 'g', obj: null, k: 'prot', dec: 0, fuente: 'Tu objetivo de «Mi plato»', txt: 'Ladrillos para músculo, tendones y hueso.' },
    vc: { n: 'Vitamina C', e: '🍊', u: 'mg', obj: 110, k: 'vc', dec: 0, fuente: 'EFSA: 110 mg al día (hombres)', txt: 'Imprescindible para fabricar colágeno: sin ella no se «cose» bien el tejido conectivo.' },
    vd: { n: 'Vitamina D', e: '☀️', u: 'µg', obj: 15, k: 'vd', dec: 1, fuente: 'EFSA: ingesta adecuada de 15 µg al día si apenas tomas el sol', txt: 'Ayuda a absorber el calcio y a mantener músculo y hueso. Casi toda se fabrica en la piel con el sol.' },
    ca: { n: 'Calcio', e: '🦴', u: 'mg', obj: 950, k: 'ca', dec: 0, fuente: 'EFSA: 950 mg al día a partir de 25 años. Espinacas y acelgas no salen aquí: su calcio apenas se absorbe', txt: 'El material del hueso. También interviene en cada contracción muscular.' },
    mg: { n: 'Magnesio', e: '🌰', u: 'mg', obj: 350, k: 'mg', dec: 0, fuente: 'EFSA: 350 mg al día (hombres)', txt: 'Participa en la contracción y relajación del músculo y en el hueso.' },
    vk: { n: 'Vitamina K', e: '🥬', u: 'µg', obj: 70, k: 'vk', dec: 0, fuente: 'EFSA: unos 70 µg al día', txt: 'Ayuda a fijar el calcio en el hueso. Está en las hojas verdes.' },
    o3: { n: 'Omega‑3 EPA + DHA', e: '🐟', u: 'mg', obj: 250, k: 'o3', dec: 0, fuente: 'EFSA: 250 mg al día de EPA + DHA', txt: 'Grasas del pescado azul. Cuidan el corazón y participan en la regulación de la inflamación.' },
    fib: { n: 'Fibra', e: '🌾', u: 'g', obj: 25, k: 'fib', dec: 0, fuente: 'EFSA: 25 g al día', txt: 'Sacia, cuida la flora intestinal y la soluble atrapa colesterol.' },
    k: { n: 'Potasio', e: '🍌', u: 'mg', obj: 3500, k: 'k', dec: 0, fuente: 'EFSA: 3.500 mg al día', txt: 'Contrapeso de la sal para la tensión arterial; también lo usan músculo y nervios.' }
  };

  /* valor por 100 g de un alimento (negativo en Ciqual = «menos de»: cuenta como 0) */
  LS.nutVal = function (al, k) {
    const d = al.d || {}, v = x => Math.max(0, d[x] || 0);
    if (k === 'o3') return d.epa == null && d.dha == null ? null : (v('epa') + v('dha')) * 1000; // g → mg
    return d[k] == null ? null : v(k);
  };
  /* cuánto aporta una ración y qué % del objetivo diario */
  LS.nutRacion = function (al, k, obj) {
    const v = LS.nutVal(al, k); if (v == null) return null;
    const q = v * al.rac / 100; return { q, pct: obj ? q / obj * 100 : null };
  };
  /* mejores fuentes de un nutriente por ración (sin condimentos sueltos) */
  LS.topFuentes = function (k, obj, n, filtro) {
    const sinCa = ['espinaca', 'espinacaC', 'acelga']; // su calcio va unido a oxalato y apenas se absorbe
    return (LS.ALIMENTOS || []).filter(a => a.rac >= 20 && a.cat !== 'bebida' && !(k === 'ca' && sinCa.includes(a.id)) && (!filtro || filtro(a)))
      .map(a => ({ a, r: LS.nutRacion(a, k, obj) })).filter(x => x.r && x.r.q > 0)
      .sort((x, y) => y.r.q - x.r.q).slice(0, n || 5);
  };
  LS.alimento = id => (LS.ALIMENTOS || []).find(a => a.id === id);

  /* ---------- Zonas del cuerpo (módulos 02-06 y 10) ---------- */
  LS.ZONAS = [
    { id: 'musculo', mod: '02', e: '💪', n: 'Músculo', nut: ['prot', 'vd', 'mg'],
      manda: 'Lo que más construye músculo es la fuerza de la Forja; la comida pone los ladrillos.',
      x: 'Proteína repartida en las tres comidas y suficiente vitamina D. Al bajar de peso, la proteína y la fuerza son las que evitan perder músculo por el camino.', ev: 'salud' },
    { id: 'conectivo', mod: '03', e: '🧬', n: 'Tendones, ligamentos y menisco', nut: ['vc', 'prot'],
      manda: 'Lo que más estimula a tendones y ligamentos es la carga progresiva y bien dosificada.',
      x: 'El colágeno se fabrica con proteína y necesita vitamina C para hacerlo. Si falta vitamina C se fabrica peor. Tomar más de la necesaria no ha demostrado reparar lesiones en personas.', ev: 'salud' },
    { id: 'columna', mod: '04', e: '🌀', n: 'Columna y discos', nut: ['prot', 'vc', 'vd', 'ca'],
      manda: 'Ningún alimento regenera un disco. Lo que más alivia la espalda: menos peso que cargar, más músculo de tronco y moverse a diario.',
      x: 'La comida ayuda por dos caminos: bajar peso poco a poco (menos carga sobre la zona lumbar) y aportar lo que necesitan el tejido conectivo y el hueso de las vértebras.', ev: 'inv' },
    { id: 'hueso', mod: '05', e: '🦴', n: 'Hueso', nut: ['ca', 'vd', 'vk', 'prot', 'mg'],
      manda: 'El hueso se fortalece con carga: caminar y hacer fuerza. La comida le da el material.',
      x: 'Calcio como material, vitamina D para absorberlo, vitamina K para fijarlo y proteína para la matriz del hueso.', ev: 'salud' },
    { id: 'inflama', mod: '06', e: '🔥', n: 'Inflamación y estrés oxidativo', nut: ['o3', 'fib', 'k'],
      manda: 'El patrón completo pesa más que cualquier alimento suelto: dieta mediterránea, menos peso, dormir y moverse.',
      x: 'Pescado azul, verdura y fruta variadas, legumbre, frutos secos y aceite de oliva. Lo que más empuja en contra: ultraprocesados, alcohol y exceso de grasa abdominal.', ev: 'salud' }
  ];

  /* ---------- Cesta del escudo: lo que conviene tener cada semana ----------
     cuenta: cómo se mide con lo que apuntas en Hoy (días de la semana con…) */
  LS.CESTA = [
    { id: 'azul', e: '🐟', n: 'Pescado azul', meta: 2, u: 'veces', zonas: ['inflama', 'musculo', 'hueso'], nut: ['o3', 'vd'],
      compra: ['sardinaL', 'caballa', 'salmon', 'boqueron'], cuenta: { g: 'azul' },
      x: 'La mejor fuente de omega‑3 y de las pocas con vitamina D. Una lata de sardinas en aceite de oliva cubre ambas cosas de una vez.' },
    { id: 'lacteo', e: '🥛', n: 'Lácteos o bebida de soja con calcio', meta: 7, u: 'días', zonas: ['hueso', 'musculo'], nut: ['ca', 'prot'],
      compra: ['yogur', 'quesoFB', 'leche'], cuenta: { g: 'lacteo' },
      x: 'La forma más sencilla de llegar al calcio. La AESAN recomienda 2-3 al día; elige natural y sin azúcar.' },
    { id: 'vitc', e: '🍊', n: 'Fruta o verdura rica en vitamina C', meta: 7, u: 'días', zonas: ['conectivo', 'columna'], nut: ['vc'],
      compra: ['kiwi', 'naranja', 'fresa', 'pimiento'], cuenta: { vc: 30 },
      x: 'Una pieza al día ya cubre buena parte. Cruda conserva más; el pimiento rojo crudo es de lo que más tiene.' },
    { id: 'hoja', e: '🥬', n: 'Verdura de hoja verde o crucífera', meta: 4, u: 'veces', zonas: ['hueso'], nut: ['vk', 'mg'],
      compra: ['espinaca', 'brocoli', 'acelga', 'bruselas'], cuenta: { v: ['espinaca', 'acelga', 'brocoli', 'bruselas', 'col', 'hojas'] },
      x: 'Vitamina K, folatos y magnesio. Con un chorrito de aceite se aprovechan mejor.' },
    { id: 'legumbre', e: '🫘', n: 'Legumbre', meta: 4, u: 'veces', zonas: ['inflama', 'musculo'], nut: ['fib', 'prot', 'mg', 'k'],
      compra: ['lenteja', 'garbanzo', 'alubiaB'], cuenta: { g: 'legumbre' },
      x: 'Fibra, proteína vegetal, magnesio y potasio en un solo bote.' },
    { id: 'fsecos', e: '🥜', n: 'Frutos secos (un puñado)', meta: 5, u: 'veces', zonas: ['hueso', 'inflama'], nut: ['mg', 'ca'],
      compra: ['almendra', 'nuez'], cuenta: { g: 'frutosSecos' },
      x: 'Almendras para calcio y magnesio; nueces para omega‑3 vegetal. Naturales o tostados, sin sal.' },
    { id: 'sol', e: '☀️', n: 'Paseo de día al aire libre', meta: 5, u: 'días', zonas: ['hueso', 'musculo'], nut: ['vd'], compra: [], cuenta: { paseo: true },
      x: 'La piel fabrica la mayor parte de la vitamina D con el sol: con la comida sola es difícil llegar. Los paseos del Viaje cuentan. En invierno se fabrica poca; si te preocupa, pídela en tu próxima analítica.' }
  ];

  /* el grupo de lácteos para contar en Hoy */
  if (LS.GRUPOS && !LS.GRUPOS.lacteo) LS.GRUPOS.lacteo = { n: 'Lácteos', e: '🥛', meta: 0, txt: '2-3 al día', kw: ['yogur', 'leche', 'queso', 'kefir', 'bebida de soja', 'cuajada', 'requeson'] };

  /* ---------- Sinergias con nivel de evidencia ---------- */
  LS.EVIDENCIA = {
    salud: { e: '❤️', n: 'Beneficio demostrado', x: 'Hay ensayos en personas que miden un efecto en la salud o en un marcador clave (como el LDL).' },
    abs: { e: '🔓', n: 'Se absorbe mejor', x: 'Hay estudios que miden más absorción del nutriente. No siempre se ha medido si eso cambia la salud.' },
    comp: { e: '🧩', n: 'Se complementan', x: 'Juntos aportan algo que por separado queda corto. Es nutrición básica, no un efecto especial.' },
    cons: { e: '🔥', n: 'Se conserva mejor', x: 'Una forma de cocinar o preparar que pierde menos nutrientes.' },
    inv: { e: '🔬', n: 'En investigación', x: 'Resultados prometedores en estudios pequeños, de laboratorio o con marcadores. Aún no se puede afirmar.' },
    resta: { e: '⚠️', n: 'Se estorban', x: 'Combinaciones que restan: mejor separarlas.' },
    mito: { e: '🚫', n: 'Mito', x: 'Muy repetido, pero sin respaldo.' }
  };
  const EV = { vitc_hierro: 'abs', hemo_nohemo: 'abs', licopeno: 'abs', betacaroteno: 'abs', liposolubles: 'abs', legumbre_cereal: 'comp', fibra_soluble: 'salud', omega3: 'salud', grasa_buena: 'salud', curcuma: 'abs', ajo: 'inv', cruciferas: 'cons', saciedad: 'inv', prebiotico: 'inv', proteina_musculo: 'salud', potasio: 'salud' };
  const NOTA = {
    curcuma: 'Que la cúrcuma se absorba más no significa que tenga efectos demostrados en la salud.',
    saciedad: 'Se ve en estudios de saciedad; su efecto sobre el peso a largo plazo es menos claro.',
    prebiotico: 'La flora intestinal es un campo muy activo, pero aún con pocas conclusiones firmes.',
    ajo: 'La química de la alicina está clara; su efecto en la salud con las cantidades de cocina, no tanto.',
    betacaroteno: 'Cocinada y con aceite, la zanahoria libera más betacaroteno que cruda y sola.'
  };
  Object.entries(LS.SINERGIAS || {}).forEach(([k, s]) => { s.ev = EV[k] || 'inv'; if (NOTA[k]) s.nota = NOTA[k]; s.id = k; });
  Object.assign(LS.SINERGIAS, {
    lino: { id: 'lino', e: '🌾', t: 'Lino, siempre triturado', ev: 'abs', ref: 'austria08',
      x: 'Entera, la semilla de lino atraviesa el intestino casi sin digerirse. En un estudio de 3 meses, el lino molido subió el omega‑3 vegetal (ALA) en sangre y el entero no llegó a hacerlo.', nota: 'Tritúralo en casa o cómpralo molido y guárdalo en la nevera: se enrancia rápido.' },
    remojo: { id: 'remojo', e: '💧', t: 'Remojo y buena cocción de legumbres', ev: 'abs',
      x: 'Remojar y cocer bien reduce los fitatos, que dificultan absorber hierro y zinc, y los azúcares que dan gases. La cocción completa destruye además las lectinas de las alubias crudas.', nota: 'Las de bote ya vienen cocidas: basta con enjuagarlas.' },
    vitd_calcio: { id: 'vitd_calcio', e: '☀️', t: 'Vitamina D + calcio', ev: 'abs',
      x: 'La vitamina D es la que permite absorber el calcio en el intestino. Una lata de sardinas trae las dos cosas juntas.' },
    colageno: { id: 'colageno', e: '🧪', t: 'Gelatina + vitamina C antes del ejercicio', ev: 'inv', ref: 'shaw17',
      x: 'En 8 hombres jóvenes y sanos, 15 g de gelatina con vitamina C una hora antes de saltar a la comba duplicaron un marcador de síntesis de colágeno en sangre.', nota: 'Es un marcador en gente sana, no reparación de lesiones. No hay base para tomarla como tratamiento del menisco o del disco: coméntalo con tu fisio si te interesa.' },
    cafe_hierro: { id: 'cafe_hierro', e: '☕', t: 'Café o té con las lentejas', ev: 'resta',
      x: 'Los polifenoles del café y del té frenan la absorción del hierro vegetal si se toman con la comida.', nota: 'Déjalos para una hora después.' },
    espinaca_calcio: { id: 'espinaca_calcio', e: '🍃', t: 'El calcio de las espinacas', ev: 'resta',
      x: 'Las espinacas tienen mucho calcio en la tabla, pero va unido a oxalato y se aprovecha muy poco. Siguen siendo buenas por su vitamina K, folatos y magnesio.', nota: 'Para calcio, mejor lácteos, sardinas con espina, almendras o bebida de soja con calcio.' },
    pomelo: { id: 'pomelo', e: '🍊', t: 'Pomelo + algunas pastillas del colesterol', ev: 'resta', ref: 'osakidetza',
      x: 'El pomelo bloquea la enzima que elimina la simvastatina, la lovastatina y la atorvastatina, y su nivel en sangre puede subir. Las guías piden evitar el zumo de pomelo con ellas.', nota: 'Si tomas una de estas, pregunta a tu médico o farmacéutico antes de comer pomelo.' },
    disociada: { id: 'disociada', e: '🍽️', t: 'No mezclar proteína e hidrato', ev: 'mito',
      x: 'La «dieta disociada» dice que juntar carne y patata engorda. En un ensayo con las mismas calorías, se perdió lo mismo separando o mezclando. El cuerpo digiere ambas cosas a la vez sin problema.' },
    alcaliniza: { id: 'alcaliniza', e: '🍋', t: 'El limón en ayunas «alcaliniza» o «quema grasa»', ev: 'mito',
      x: 'El pH de la sangre lo mantienen fijo los pulmones y los riñones, y no cambia por lo que comes. El limón aporta vitamina C y sabor, que no es poco.' },
    frutapostre: { id: 'frutapostre', e: '🍎', t: 'La fruta de postre engorda', ev: 'mito',
      x: 'La fruta aporta lo mismo antes, durante o después de comer. De postre, además, ayuda a absorber el hierro de la comida por su vitamina C.' }
  });
  LS.SIN_ORDEN = ['salud', 'abs', 'comp', 'cons', 'inv', 'resta', 'mito'];

  /* ---------- Referencias nuevas ---------- */
  if (LS.TEMAS_LECTURA && !LS.TEMAS_LECTURA.nutricion) LS.TEMAS_LECTURA.nutricion = '🧪 Nutrición';
  LS.REFERENCIAS.push(
    { id: 'ciqual20', e: '📊', tema: 'nutricion', t: 'Tabla de composición de alimentos Ciqual', org: 'Anses (agencia francesa de seguridad alimentaria)', año: 2020, tipo: 'Base de datos (3.186 alimentos)',
      url: 'https://doi.org/10.5281/zenodo.4770202',
      res: 'Es la fuente de todas las cifras por 100 g de la app. Es una de las tablas más completas de Europa y se publica en abierto.',
      claves: ['Valores medios por 100 g de parte comestible.', 'Cuando un valor sale «menos de», está por debajo de lo que se puede medir.', 'Si faltaban las kcal, la app las calcula con los factores oficiales de la UE.', 'Es francesa, pero los alimentos básicos son los mismos que en Mercadona y Consum.'] },
    { id: 'efsaDRV', e: '📏', tema: 'nutricion', t: 'Valores de referencia de nutrientes', org: 'Autoridad Europea de Seguridad Alimentaria (EFSA)', año: 2017, tipo: 'Informe resumen',
      url: 'https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf',
      res: 'Las cantidades diarias que usa el escudo salen de aquí, para hombres adultos sanos.',
      claves: ['Vitamina C: 110 mg. Calcio: 950 mg desde los 25 años. Magnesio: 350 mg.', 'Vitamina D: 15 µg si apenas se toma el sol.', 'EPA + DHA: 250 mg al día.', 'Son para población sana: con enfermedades, el médico puede pedir otras.'] },
    { id: 'shaw17', e: '🧪', tema: 'nutricion', t: 'Gelatina, vitamina C y síntesis de colágeno', org: 'Shaw y col., American Journal of Clinical Nutrition', año: 2017, tipo: 'Ensayo cruzado (8 hombres sanos)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27852613/',
      res: 'Prueba si tomar gelatina con vitamina C antes de un ejercicio corto aumenta la fabricación de colágeno.',
      claves: ['Con 15 g de gelatina 1 hora antes, el marcador de síntesis de colágeno se duplicó.', 'Participantes jóvenes, sanos y muy pocos.', 'Mide un marcador en sangre, no la reparación de una lesión.'] },
    { id: 'austria08', e: '🌾', tema: 'nutricion', t: 'Lino entero, molido o en aceite', org: 'Austria y col., Journal of the American College of Nutrition', año: 2008, tipo: 'Ensayo de 12 semanas',
      url: 'https://doi.org/10.1080/07315724.2008.10719693',
      res: 'Compara cuánto omega‑3 vegetal (ALA) llega a la sangre según cómo se toma el lino.',
      claves: ['El aceite y el lino molido subieron el ALA en sangre; el entero no lo hizo de forma significativa.', 'El grupo de lino entero tuvo más problemas para seguir la pauta.', 'Conclusión práctica: lino, siempre triturado.'] },
    { id: 'vitcTej', e: '🍊', tema: 'nutricion', t: 'Vitamina C y lesiones musculoesqueléticas', org: 'DePhillipo y col., Orthopaedic Journal of Sports Medicine', año: 2018, tipo: 'Revisión sistemática',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30386805/',
      res: 'Revisa si dar vitamina C tras una lesión de hueso, tendón o ligamento acelera la curación.',
      claves: ['La vitamina C es cofactor de las enzimas que fabrican colágeno.', 'En animales aceleró la curación del hueso y aumentó el colágeno del tendón.', 'En personas hay pocos estudios y no muestran diferencias claras.', 'Lo sensato: no quedarse corto de vitamina C con la comida.'] },
    { id: 'osakidetza', e: '💊', tema: 'nutricion', t: 'Estatinas e interacciones', org: 'Osakidetza, guía de práctica clínica de lípidos', año: 's. f.', tipo: 'Anexo de interacciones',
      url: 'https://www.euskadi.eus/contenidos/informacion/gpc_lipidos_si_farma/es_def/adjuntos/anexo2.pdf',
      res: 'Tabla de medicamentos y alimentos que interaccionan con las estatinas.',
      claves: ['El zumo de pomelo inhibe la enzima CYP3A4.', 'Debe evitarse con simvastatina, lovastatina y atorvastatina.', 'Otras estatinas no se ven afectadas igual: pregunta por la tuya.'] }
  );
  if (LS.TEMAS_SECCION) LS.TEMAS_SECCION.nutri = ['nutricion'];
})();
