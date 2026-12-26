/* La Senda · Archivo, fase 4: «Formas de moverse».
   Por qué funcionan los isométricos, los excéntricos lentos, el equilibrio, el tai chi,
   los ratos cortos de movimiento y saber levantarse del suelo. Cada lectura cita su estudio
   y cada ejercicio de la Forja enlaza con la lectura que explica por qué está ahí. */
(function () {
  const LS = window.LS;
  const R = (o) => LS.REFERENCIAS.push(Object.assign({ es: false }, o));

  /* ---------- Documentos ---------- */
  R({ id: 'ding24', e: '🧱', tema: 'movimiento', t: '¿Qué tipo de fuerza va mejor para la rodilla?', org: 'Ding y col., Frontiers in Medicine', año: 2024, tipo: 'Revisión sistemática y metaanálisis en red', url: 'https://www.frontiersin.org/journals/medicine/articles/10.3389/fmed.2024.1442683/full',
    res: 'Compara los distintos tipos de ejercicio de fuerza de piernas (isométricos, con movimiento, isocinéticos y mezclas) en personas con artrosis de rodilla.',
    claves: ['Todos los tipos de fuerza ayudan; ninguno es una pérdida de tiempo.', 'Los isométricos (fuerza sin mover la articulación) fueron los que más mejoraron la calidad de vida.', 'Los isocinéticos, que necesitan máquinas de clínica, fueron los mejores para el dolor y la función.', 'Hacer ejercicio más días por semana (5 o más) alivió más el dolor que hacerlo 3 días o menos.'],
    para: 'En casa no hay máquinas isocinéticas, pero sí paredes y cojines: los isométricos son la versión casera con mejores resultados en calidad de vida.', lim: 'Estudios con riesgo de sesgo y en artrosis de rodilla, no específicamente en menisco.' });
  R({ id: 'edwards23', e: '❤️', tema: 'movimiento', t: 'El ejercicio que más baja la tensión arterial', org: 'Edwards y col., British Journal of Sports Medicine', año: 2023, tipo: 'Metaanálisis en red de 270 ensayos', url: 'https://bjsm.bmj.com/content/57/20/1317',
    res: 'Compara caminar, correr, bici, intervalos, pesas, combinados e isométricos para saber cuál baja más la tensión arterial en reposo.',
    claves: ['Todos los tipos de ejercicio bajaron la tensión.', 'Los isométricos fueron los que más: de media, unos 8 mmHg la máxima y 4 la mínima.', 'Dentro de los isométricos, la sentadilla contra la pared fue la mejor para la tensión máxima.'],
    para: 'La sentadilla alta en la pared y el empuje de la pared no solo cuidan la rodilla: también son de lo mejor para el corazón. Respira siempre mientras aguantas.', lim: 'Las bajadas son medias; si tienes la tensión alta sin controlar, consúltalo antes con tu médico.' });
  R({ id: 'cretnik22', e: '🐢', tema: 'movimiento', t: 'Bajar despacio: el entrenamiento excéntrico en mayores', org: 'Čretnik y col., Frontiers in Sports and Active Living', año: 2022, tipo: 'Revisión sistemática y metaanálisis', url: 'https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2022.873718/full',
    res: 'Compara el trabajo excéntrico (el músculo frena mientras se alarga, como al sentarse despacio) con la fuerza tradicional en personas mayores.',
    claves: ['El excéntrico fue igual de bueno o mejor que la fuerza tradicional para la fuerza, el cuerpo y la función.', 'En las contracciones excéntricas el músculo produce más fuerza gastando menos energía.', 'Varios estudios encontraron que se siente menos esfuerzo que con la fuerza clásica.'],
    para: '«Sentarse a cámara lenta» y bajar escaleras despacio son excéntricos: mucha fuerza con poco ahogo.', lim: 'Muchos estudios usan máquinas especiales; las primeras sesiones dan más agujetas.' });
  R({ id: 'wang16', e: '☯️', tema: 'movimiento', t: 'Tai chi frente a fisioterapia para la rodilla', org: 'Wang y col., Annals of Internal Medicine', año: 2016, tipo: 'Ensayo aleatorizado (204 personas)', url: 'https://pubmed.ncbi.nlm.nih.gov/27183035/',
    res: 'Comparó 12 semanas de tai chi en grupo (2 veces por semana) con fisioterapia convencional en personas con artrosis de rodilla.',
    claves: ['El tai chi mejoró el dolor y la función igual que la fisioterapia.', 'Los beneficios se mantuvieron durante todo el año que duró el estudio.', 'El grupo de tai chi mejoró más el ánimo y la calidad de vida física.'],
    para: 'El tai chi del domingo no sustituye a la fuerza, pero es una forma lenta y sin impacto de entrenar piernas, equilibrio y ánimo a la vez.', lim: 'Artrosis de rodilla, edad media de 60 años y clases presenciales con instructor.' });
  R({ id: 'sherrington19', e: '🦩', tema: 'movimiento', t: 'El ejercicio que previene caídas', org: 'Sherrington y col., Cochrane', año: 2019, tipo: 'Revisión Cochrane (108 ensayos)', url: 'https://www.cochrane.org/CD012424',
    res: 'Reúne los ensayos sobre ejercicio para prevenir caídas en personas mayores que viven en su casa.',
    claves: ['Los ejercicios de equilibrio y funcionales reducen las caídas un 24 % (evidencia de alta calidad).', 'Los programas que combinan equilibrio y fuerza probablemente también las reducen.', 'El tai chi puede reducirlas.'],
    para: 'El equilibrio en línea, el paso del gato o la rodilla contra la pared no son relleno: protegen de tropiezos que harían daño a la rodilla.', lim: 'Personas de unos 76 años de media; en gente más joven se espera beneficio, pero está menos medido.' });
  R({ id: 'stamatakis22', e: '⚡', tema: 'movimiento', t: 'Ratos cortos e intensos en la vida diaria', org: 'Stamatakis y col., Nature Medicine', año: 2022, tipo: 'Estudio de observación con pulsera (25.241 personas)', url: 'https://pubmed.ncbi.nlm.nih.gov/36482104/',
    res: 'Midió con pulseras de actividad, en personas que no hacían ejercicio, los ratos de 1-2 minutos de actividad intensa de la vida diaria: subir escaleras rápido, caminar deprisa cuesta arriba.',
    claves: ['Quienes hacían unos 3 ratos así al día tenían entre un 38 y un 40 % menos de mortalidad total y por cáncer.', 'Y alrededor de un 48 % menos de mortalidad cardiovascular.', 'La relación fue casi lineal: cada rato sumaba.'],
    para: 'Los hechizos de bolsillo y subir las escaleras con ganas cuentan de verdad, sobre todo los días sin sesión.', lim: 'Es un estudio de observación: muestra asociación, no prueba que una cosa cause la otra.' });
  R({ id: 'messier05', e: '⚖️', tema: 'movimiento', t: 'Cada kilo menos, cuatro kilos menos en la rodilla', org: 'Messier y col., Arthritis & Rheumatism', año: 2005, tipo: 'Análisis de un ensayo (142 personas)', url: 'https://pubmed.ncbi.nlm.nih.gov/15986358/',
    res: 'Midió con análisis de la marcha la fuerza que soporta la rodilla al caminar en personas con sobrepeso y artrosis, antes y después de perder peso.',
    claves: ['Cada kilo perdido redujo unos 4 kilos la fuerza que comprime la rodilla en cada paso.', 'Sumado a los miles de pasos de un día, es una carga enorme que la rodilla se ahorra.'],
    para: 'La Forja y la Cocina trabajan juntas: el músculo sujeta la rodilla y cada kilo menos le quita peso.', lim: 'Personas mayores de 60 con artrosis, medido al caminar.' });
  R({ id: 'burton23', e: '🧗', tema: 'movimiento', t: 'Cómo se levantan del suelo las personas mayores', org: 'Burton y col., Int J Environ Res Public Health', año: 2023, tipo: 'Estudio de biomecánica (20 personas)', url: 'https://pubmed.ncbi.nlm.nih.gov/36834201/',
    res: 'Grabó en 3D cómo se levantan del suelo sin ayuda personas mayores sanas y qué articulaciones usan.',
    claves: ['Las técnicas preferidas fueron tres: sentarse primero, de lado o rodando.', 'Sentarse primero pide más flexión de cadera y rodilla que las otras dos.', 'Los autores recomiendan elegir la técnica preferida y practicarla con regularidad.'],
    para: 'No hay una única forma correcta: con la rodilla delicada, la de lado y apoyándose en una silla suele ser la más amable.', lim: 'Pocas personas y sanas; con dolor de rodilla, la técnica se adapta.' });
  R({ id: 'hall11', e: '🧍', tema: 'movimiento', t: 'Tai chi para el dolor de espalda', org: 'Hall y col., Arthritis Care & Research', año: 2011, tipo: 'Ensayo aleatorizado (160 personas)', url: 'https://pubmed.ncbi.nlm.nih.gov/22034119/',
    res: 'Comparó 10 semanas de tai chi en grupo (18 sesiones de 40 minutos) con seguir el tratamiento habitual en personas de 18 a 70 años con dolor lumbar persistente.',
    claves: ['El tai chi redujo la molestia de la espalda 1,7 puntos sobre 10.', 'El dolor bajó 1,3 puntos sobre 10 y mejoró la discapacidad por la espalda.', 'La edad media era de 44 años: no es un estudio solo de mayores.'],
    para: 'La sesión de tai chi del domingo también cuenta para la espalda: movimiento lento, tronco erguido y sin cargar peso.', lim: 'Dolor lumbar inespecífico, no hernias con dolor en la pierna; sin grupo de otro ejercicio para comparar.' });
  R({ id: 'wang09', e: '☯️', tema: 'movimiento', t: 'Tai chi para la rodilla: el primer ensayo', org: 'Wang y col., Arthritis & Rheumatism', año: 2009, tipo: 'Ensayo aleatorizado (40 personas)', url: 'https://pubmed.ncbi.nlm.nih.gov/19877092/',
    res: 'Comparó 12 semanas de tai chi (10 formas modificadas del estilo Yang, 60 minutos dos veces por semana) con educación y estiramientos en personas con artrosis de rodilla.',
    claves: ['El grupo de tai chi tuvo menos dolor y mejor función de rodilla.', 'No se usaron movimientos sueltos, sino una forma corta aprendida poco a poco.', 'Fue la base del ensayo grande de 2016 que lo comparó con la fisioterapia.'],
    para: 'Por eso la Forja enseña una forma de 10 movimientos, uno nuevo cada sesión, en vez de ejercicios sueltos.', lim: 'Pocas personas; clases presenciales con instructor.' });
  R({ id: 'lam97', e: '🦵', tema: 'movimiento', t: 'Tai chi adaptado para la artritis', org: 'Arthritis Foundation · programa del Dr. Paul Lam', año: 1997, tipo: 'Programa clínico (guía práctica)', url: 'https://www.arthritis.org/health-wellness/Healthy-Living/Physical-Activity/Yoga/Tai-Chi-for-Arthritis',
    res: 'Un médico de familia y un equipo de expertos en tai chi y medicina adaptaron el estilo Sun para personas con artritis.',
    claves: ['Postura más alta: las rodillas se doblan menos que en el tai chi habitual.', 'Se aprende poco a poco, uno o dos movimientos por clase.', 'Incluye calentamiento, respiración y vuelta a la calma, y se puede adaptar o hacer sentado.'],
    para: 'La forma de La Senda sigue esas mismas reglas: postura alta, pasos cortos, nunca girar sobre un pie cargado y aprender de uno en uno.', lim: 'Es una guía de práctica, no un ensayo; los movimientos de La Senda no son los del programa original.' });

  /* ---------- Lecturas ---------- */
  const L = LS.LECTURAS;
  L.push(
    { id: 'mv1', e: '🧱', tema: 'movimiento', t: 'Fuerza sin moverse', doc: 'ding24', fuente: ['Ding y col., Frontiers in Medicine (2024)', 'https://www.frontiersin.org/journals/medicine/articles/10.3389/fmed.2024.1442683/full'],
      txt: ['Un isométrico es apretar un músculo sin mover la articulación: empujar la pared, apretar un cojín, aguantar en sentadilla alta.', 'Como la rodilla no se mueve, el menisco no roza ni se pellizca: el músculo trabaja y la articulación descansa.', 'En una revisión de 2024 sobre artrosis de rodilla, los isométricos fueron el tipo de fuerza que más mejoró la calidad de vida. Y hacerlo casi a diario alivió más que dos o tres días sueltos.'],
      prueba: 'Mientras esperas el café, empuja la encimera con las manos 10 segundos, respirando.' },
    { id: 'mv2', e: '❤️', tema: 'movimiento', t: 'La sentadilla de pared también baja la tensión', doc: 'edwards23', fuente: ['Edwards y col., British Journal of Sports Medicine (2023)', 'https://bjsm.bmj.com/content/57/20/1317'],
      txt: ['Una revisión de 270 ensayos comparó todos los tipos de ejercicio para la tensión arterial. Los isométricos fueron los que más la bajaron: unos 8 puntos de máxima y 4 de mínima.', 'La mejor de todas para la máxima fue la sentadilla contra la pared.', 'Regla de oro: respira siempre. Aguantar el aire mientras aprietas sube la tensión justo en ese momento.'],
      prueba: 'En tu próxima sentadilla de pared, cuenta en voz alta: así es imposible aguantar la respiración.' },
    { id: 'mv3', e: '🐢', tema: 'movimiento', t: 'Bajar despacio también es entrenar', doc: 'cretnik22', fuente: ['Čretnik y col., Frontiers in Sports and Active Living (2022)', 'https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2022.873718/full'],
      txt: ['Cuando te sientas despacio o bajas una escalera, el músculo frena mientras se alarga: es un trabajo excéntrico.', 'Así produce más fuerza gastando menos energía, y se siente menos esfuerzo que subiendo.', 'En personas mayores es igual de bueno o mejor que la fuerza clásica. Las primeras veces da más agujetas: empieza con pocas repeticiones.'],
      prueba: 'Siéntate en la silla contando hasta cinco, sin dejarte caer al final.' },
    { id: 'mv4', e: '☯️', tema: 'movimiento', t: 'Tai chi para la rodilla', doc: 'wang16', fuente: ['Wang y col., Annals of Internal Medicine (2016)', 'https://pubmed.ncbi.nlm.nih.gov/27183035/'],
      txt: ['En un ensayo con 204 personas con artrosis de rodilla, 12 semanas de tai chi dos veces por semana mejoraron el dolor y la función igual que la fisioterapia.', 'Los beneficios duraron todo el año del estudio, y el grupo de tai chi mejoró además más el ánimo.', 'Es lento, sin impacto y entrena a la vez equilibrio, piernas y respiración.'],
      prueba: 'Haz la sesión de tai chi del domingo por la mañana, antes del paseo.' },
    { id: 'mv5', e: '🦩', tema: 'movimiento', t: 'El equilibrio se entrena', doc: 'sherrington19', fuente: ['Sherrington y col., Cochrane (2019)', 'https://www.cochrane.org/CD012424'],
      txt: ['Una revisión Cochrane de 108 ensayos encontró que los ejercicios de equilibrio y funcionales reducen las caídas un 24 %.', 'El equilibrio empieza a perderse mucho antes de la jubilación, y se recupera entrenándolo.', 'Para una rodilla con menisco tocado, un tropiezo es de lo peor que puede pasar: el equilibrio también la protege.'],
      prueba: 'Cepíllate los dientes con un pie delante del otro, con el lavabo al alcance de la mano.' },
    { id: 'mv6', e: '⚡', tema: 'movimiento', t: 'Los ratos cortos cuentan', doc: 'stamatakis22', fuente: ['Stamatakis y col., Nature Medicine (2022)', 'https://pubmed.ncbi.nlm.nih.gov/36482104/'],
      txt: ['En 25.000 personas que no hacían ejercicio, quienes tenían unos 3 ratos al día de 1-2 minutos intensos en su vida diaria, como subir escaleras rápido o caminar deprisa cuesta arriba, tenían cerca de un 40 % menos de mortalidad.', 'Es un estudio de observación: no prueba la causa, pero apunta a que los ratos cortos suman.', 'Los hechizos de bolsillo de la Forja son justo eso.'],
      prueba: 'Sube hoy un tramo de escaleras a buen ritmo, agarrado a la barandilla. Bájalo despacio.' },
    { id: 'mv7', e: '⚖️', tema: 'movimiento', t: 'Cada kilo cuenta cuatro veces', doc: 'messier05', fuente: ['Messier y col., Arthritis & Rheumatism (2005)', 'https://pubmed.ncbi.nlm.nih.gov/15986358/'],
      txt: ['En 142 personas con sobrepeso y artrosis de rodilla, cada kilo perdido redujo unos 4 kilos la fuerza que soporta la rodilla en cada paso.', 'Con miles de pasos al día, la cuenta sale enorme.', 'Por eso la Forja y la Cocina van juntas: el músculo sujeta la rodilla y la comida le quita peso.'],
      prueba: 'Haz la cuenta: con 5 kilos menos, tu rodilla carga unos 20 kilos menos en cada paso.' },
    { id: 'mv9', e: '🧍', tema: 'movimiento', t: 'El tai chi también cuida la espalda', doc: 'hall11', fuente: ['Hall y col., Arthritis Care & Research (2011)', 'https://pubmed.ncbi.nlm.nih.gov/22034119/'],
      txt: ['En 160 personas con dolor lumbar persistente, de 44 años de media, 10 semanas de tai chi redujeron la molestia de la espalda casi 2 puntos sobre 10.', 'También bajaron el dolor y la discapacidad, sin cargar peso ni hacer nada brusco.', 'El tronco va erguido y se mueve desde la cadera: justo lo que una espalda con protrusión agradece.'],
      prueba: 'Fíjate el domingo en cómo está tu espalda antes y después del tai chi, y anótalo en la Forja.' },
    { id: 'mv10', e: '🦵', tema: 'movimiento', t: 'Por qué la postura alta protege el menisco', doc: 'lam97', fuente: ['Arthritis Foundation · Tai Chi for Arthritis', 'https://www.arthritis.org/health-wellness/Healthy-Living/Physical-Activity/Yoga/Tai-Chi-for-Arthritis'],
      txt: ['No todo el tai chi es igual de amable: algunos estilos bajan mucho y doblan mucho la rodilla.', 'La versión pensada para la artritis usa una postura más alta, con menos flexión, y se aprende de uno en uno.', 'Al menisco le sienta mal sobre todo girar con el pie clavado y cargado. Por eso en la forma de La Senda el giro sale de la cintura y los pies se recolocan antes de girar.'],
      prueba: 'En «manos como nubes», mira tus pies: si se mueven al girar, haz el giro más pequeño.' },
    { id: 'mv11', e: '📿', tema: 'movimiento', t: 'Aprender una forma, no ejercicios sueltos', doc: 'wang09', fuente: ['Wang y col., Arthritis & Rheumatism (2009)', 'https://pubmed.ncbi.nlm.nih.gov/19877092/'],
      txt: ['En los ensayos de rodilla no se hacían movimientos sueltos: se aprendía una forma corta de 10 movimientos, poco a poco, dos veces por semana durante 12 semanas.', 'Encadenar movimientos obliga a pasar el peso de una pierna a otra sin parar: es equilibrio y fuerza de piernas a cámara lenta.', 'Y aprender algo nuevo engancha más que repetir.'],
      prueba: 'Al terminar la sesión, intenta recordar los movimientos que llevas en orden, sin mirar.' },
    { id: 'mv8', e: '🧗', tema: 'movimiento', t: 'Levantarse del suelo es una habilidad', doc: 'burton23', fuente: ['Burton y col., Int J Environ Res Public Health (2023)', 'https://pubmed.ncbi.nlm.nih.gov/36834201/'],
      txt: ['Un estudio grabó en 3D cómo se levantan del suelo personas mayores: unas se sientan primero, otras se ponen de lado y otras ruedan.', 'No hay una forma correcta. Sentarse primero es la que más dobla la rodilla; de lado suele ser la más amable con el menisco.', 'Lo que recomiendan es elegir tu técnica y practicarla, por etapas, hasta que salga sin miedo.'],
      prueba: 'Esta semana, practica solo la primera parte de «Bajar al suelo con la silla»: hasta apoyar la rodilla en el cojín.' }
  );

  /* ---------- Tomo nuevo en el Ala del Cuerpo ---------- */
  LS.TOMOS.push({ id: 'movimiento', ala: 'cuerpo', e: '☯️', n: 'Formas de moverse', c: '#3e6b5a', temas: ['movimiento'], lecc: [],
    frase: 'Hay muchas maneras de hacer fuerza: elige las que tu rodilla agradece.', pesa: 'Isométricos, bajar despacio, equilibrio y tai chi: sin impacto y con estudios detrás.',
    ideas: [['salud', 'Los isométricos son de lo que más baja la tensión arterial.'], ['salud', 'Fuerza sin mover la rodilla: el músculo trabaja y el menisco descansa.'], ['salud', 'Bajar despacio da mucha fuerza con poco esfuerzo.'], ['salud', 'El tai chi alivió la rodilla tanto como la fisioterapia, y también el dolor de espalda.'], ['salud', 'El equilibrio entrenado reduce las caídas un 24 %.'], ['salud', 'Cada kilo menos le quita unos 4 a la rodilla en cada paso.']],
    con: [['forjaVista', 'sesiones', '📋 Sesiones de la Forja']],
    mitos: [['Si no te mueves, no es ejercicio.', 'Los isométricos son ejercicio de verdad, y de los mejores para la tensión.'], ['El tai chi es solo para relajarse.', 'En rodilla, igualó a la fisioterapia en un ensayo.'], ['Para que cuente hay que hacer al menos 10 minutos seguidos.', 'Los ratos de 1-2 minutos también suman.']],
    preg: ['¿Puedo hacer isométricos con mi tensión arterial?', '¿Qué técnica para levantarme del suelo me recomiendas con mi rodilla?'] });

  /* ---------- Cada ejercicio, con su «por qué» ---------- */
  LS.CIENCIA = {
    mv1: 'Fuerza sin mover la articulación: el músculo trabaja y el menisco descansa.',
    mv2: 'La sentadilla de pared es de los ejercicios que más bajan la tensión arterial.',
    mv3: 'Bajar despacio da mucha fuerza con poco esfuerzo y poco ahogo.',
    mv4: 'El tai chi alivió la rodilla tanto como la fisioterapia en un ensayo de 204 personas.',
    mv5: 'El equilibrio entrenado reduce las caídas un 24 %.',
    mv6: 'Los ratos cortos de movimiento intenso suman, aunque sean de 1-2 minutos.',
    mv9: 'Diez semanas de tai chi redujeron el dolor lumbar persistente en un ensayo de 160 personas.',
    mv10: 'Postura alta y sin girar sobre un pie cargado: el tai chi amable con el menisco.',
    mv8: 'Saber levantarse del suelo se entrena, por etapas y con tu técnica.'
  };
  const asigna = (lect, ids) => ids.forEach(id => { if (LS.EJERCICIOS[id]) LS.EJERCICIOS[id].ciencia = lect; });
  asigna('mv2', ['sentadillaParedAlta', 'sentadillaParedCojin', 'sentadillaPared']);
  asigna('mv1', ['empujePared', 'rodillaPared', 'cuadToalla', 'cojinRodillas', 'talonSuelo', 'cojinSilla', 'planchaPared', 'planchaLatPared', 'planchaLatRod', 'plancha', 'planchaRod', 'curlUp', 'pallof', 'jalonToalla']);
  asigna('mv3', ['sentarseLento', 'deslizPared', 'sentarseAlta', 'sentarseLevantarse', 'subirEscalon']);
  asigna('mv4', ['taiAbrir', 'taiPeso', 'taiNubes', 'taiPaso', 'taiLaud', 'taiGrulla']);
  asigna('mv9', ['taiMontana', 'taiGorrion', 'taiRespira', 'taiCerrar']);
  asigna('mv10', ['taiCrin', 'taiRodilla', 'taiMono', 'taiGallo']);
  asigna('mv5', ['equilibrioApoyo', 'equilibrioTandem', 'elevacionTalones', 'birdDogPie']);
  asigna('mv6', ['pasoAtras', 'punosTecho', 'boxeo', 'escaladorPared', 'marcha', 'marchaSentado']);
  asigna('mv8', ['bajarSuelo', 'subirSuelo']);
})();
