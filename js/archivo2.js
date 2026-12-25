/* La Senda · Archivo, fase 2: Sueño, Alcohol, Hábitos y Familia, y documentos leídos dentro de la app */
(function () {
  const LS = window.LS;

  /* ---------- Documentos ---------- */
  LS.REFERENCIAS.push(
    { id: 'msAlcohol20', e: '🇪🇸', tema: 'cerveza', t: 'Límites de consumo de bajo riesgo de alcohol', org: 'Ministerio de Sanidad de España', año: 2020, tipo: 'Informe oficial', es: true,
      url: 'https://www.sanidad.gob.es/gabinete/notasPrensa.do?id=5128',
      res: 'Un grupo de expertos revisó la evidencia sobre mortalidad y alcohol para actualizar los límites que se usan en los centros de salud españoles.',
      claves: ['El límite de bajo riesgo baja a 20 g de alcohol al día de media para hombres (antes eran 40 g).', 'Parte de que cualquier consumo, por pequeño que sea, implica riesgo.', 'Una caña de 250 ml de cerveza (5 %) tiene unos 10 g de alcohol; una jarra de medio litro, unos 20 g.', 'Beber mucho de golpe también cuenta: 60 g o más en 4-6 horas es consumo intensivo para un hombre.'],
      para: 'Dos cañas al día ya son el techo de «bajo riesgo», y el riesgo solo desaparece si no bebes.', lim: 'Son límites para la población general: tu médico puede recomendarte menos por tu colesterol o tu peso.' },
    { id: 'omsAlcohol23', e: '🌍', tema: 'cerveza', t: 'Ningún nivel de alcohol es seguro para la salud', org: 'Organización Mundial de la Salud (The Lancet Public Health)', año: 2023, tipo: 'Declaración oficial', es: true,
      url: 'https://www.who.int/es/news-room/fact-sheets/detail/alcohol',
      res: 'La OMS publicó en 2023 una declaración sobre el riesgo de beber poco, centrada sobre todo en el cáncer.',
      claves: ['No hay una cantidad de alcohol que no afecte a la salud.', 'El alcohol es un carcinógeno probado: aumenta el riesgo de cáncer de hígado, colon, esófago, boca y mama.', 'Lo que hace daño es el alcohol, no el tipo de bebida: da igual cerveza, vino o licor.'],
      para: 'No existe la «cerveza saludable». Cada una que no tomas es ganancia.', lim: 'Es una postura de salud pública: no dice que una cerveza ocasional sea grave, dice que el riesgo nunca es cero.' },
    { id: 'ebrahim13', e: '🌙', tema: 'cerveza', t: 'Alcohol y sueño normal', org: 'Ebrahim y col., Alcoholism: Clinical & Experimental Research', año: 2013, tipo: 'Revisión de 27 estudios en laboratorio de sueño',
      url: 'https://pubmed.ncbi.nlm.nih.gov/23347102/',
      res: 'Reúne los estudios en los que personas sanas bebieron antes de dormir y se midió su sueño en un laboratorio.',
      claves: ['Con cualquier cantidad, el alcohol hace que te duermas antes.', 'La primera mitad de la noche es más compacta, pero la segunda se vuelve más fragmentada.', 'Con dosis moderadas o altas se reduce el sueño REM, la fase de los sueños y de la memoria.'],
      para: 'La cerveza «para dormir» te duerme antes y te despierta peor.', lim: 'Son personas sanas y noches sueltas; no mide qué pasa al beber cada día durante años.' },
    { id: 'gardiner25', e: '🧪', tema: 'sueno', t: 'Cuánto alcohol hace falta para estropear el sueño', org: 'Gardiner y col., Sleep Medicine Reviews', año: 2025, tipo: 'Revisión sistemática y metaanálisis',
      url: 'https://research.monash.edu/en/publications/the-effect-of-alcohol-on-subsequent-sleep-in-healthy-adults-a-sys/',
      res: 'Actualiza la evidencia de laboratorio y busca la relación entre la dosis de alcohol y el daño al sueño.',
      claves: ['Incluso una dosis baja, de unas dos consumiciones, ya reduce el sueño REM.', 'Cuanto más alcohol, más se estropea el REM.', 'Solo con dosis altas se nota que te duermes antes, y eso empeora aún más el resto de la noche.'],
      para: 'No hace falta pasarse: dos cañas en la cena ya se notan en tu descanso.', lim: 'Los estudios son pequeños y en laboratorio.' },
    { id: 'senSueno', e: '🧠', tema: 'sueno', t: 'Cuánto y cómo duermen los españoles', org: 'Sociedad Española de Neurología (SEN)', año: 2025, tipo: 'Informe de sociedad científica', es: true,
      url: 'https://psiquiatria.com/trastornos-del-sueno/menos-del-50-de-la-poblacion-espanola-duerme-las-horas-recomendadas',
      res: 'Datos que la SEN difunde cada año por el Día Mundial del Sueño, con recomendaciones de sus neurólogos.',
      claves: ['Los adultos necesitan, por lo general, entre 7 y 9 horas de sueño.', 'Menos del 5 % de la gente es «dormidor corto» y descansa bien con 5-6 horas.', 'Casi la mitad de los adultos españoles no tiene un sueño de calidad, y uno de cada tres se levanta sin sentirse descansado.', 'Los niños mayores de 2 años necesitan más de 10 horas.'],
      para: 'Si duermes 6 horas y te parece suficiente, lo más probable es que no lo sea.', lim: 'Son encuestas y estimaciones, no un ensayo.' },
    { id: 'sesSueno16', e: '🛏️', tema: 'sueno', t: 'Sueño saludable: evidencias y guías de actuación', org: 'Sociedad Española de Sueño, Revista de Neurología', año: 2016, tipo: 'Documento oficial de consenso', es: true,
      url: 'https://psiquiatria.com/trastornos-del-sueno/sueno-saludable-evidencias-y-guias-de-actuacion-documento-oficial-de-la-sociedad-espanola-de-sueno/',
      res: 'Un equipo de neurólogos, neumólogos, pediatras y psicólogos revisó la ciencia sobre hábitos de sueño para dar recomendaciones a la población española.',
      claves: ['Horarios regulares de acostarse y levantarse, también el fin de semana.', 'Luz natural durante el día y dormitorio oscuro, tranquilo y sin pantallas por la noche.', 'Si haces siesta, que no pase de unos 30 minutos.', 'Cafeína, alcohol y tabaco por la tarde-noche empeoran el sueño.'],
      para: 'El sueño se prepara durante todo el día, no solo al apagar la luz.', lim: 'Son recomendaciones de expertos basadas en estudios variados.' },
    { id: 'wss', e: '☕', tema: 'sueno', t: 'Los 10 mandamientos de la higiene del sueño', org: 'World Sleep Society', año: 's. f.', tipo: 'Guía de sociedad científica', es: true,
      url: 'https://www.elsevier.com/es-es/connect/los-10-mandamientos-de-la-higiene-del-sueno-para-adultos-por-la-world-sleep-society',
      res: 'Las recomendaciones básicas de la sociedad mundial del sueño para adultos.',
      claves: ['Evita la cafeína 6 horas antes de acostarte: café, té, muchos refrescos y chocolate.', 'Cena ligero y evita el alcohol cerca de la hora de dormir.', 'Usa la cama para dormir: si no te duermes, levántate un rato.'],
      para: 'Si te acuestas a las 23:30, el último café, antes de las 17:30.', lim: 'Son consejos de consenso; cada persona tolera la cafeína de forma distinta.' },
    { id: 'alkhatib17', e: '🍩', tema: 'sueno', t: 'Dormir poco y comer más', org: 'Al Khatib y col., European Journal of Clinical Nutrition', año: 2017, tipo: 'Metaanálisis de 11 estudios (172 personas)',
      url: 'https://www.nature.com/articles/ejcn2016201',
      res: 'Junta los estudios en los que se recortó el sueño a personas sanas y se midió lo que comían y gastaban al día siguiente.',
      claves: ['Tras dormir poco, la gente comió de media unas 385 kcal más al día siguiente.', 'No gastaron más energía por estar más tiempo despiertos.', 'Comieron algo más de grasa y algo menos de proteína.'],
      para: 'Una mala noche empuja a picar. Dormir es parte del plan de peso.', lim: 'Estudios cortos, de uno a catorce días. A largo plazo aún se investiga.' },
    { id: 'msdAOS', e: '😮‍💨', tema: 'sueno', t: 'Apnea obstructiva del sueño', org: 'Manual MSD (versión para profesionales)', año: 2024, tipo: 'Manual médico de referencia', es: true,
      url: 'https://www.msdmanuals.com/es/professional/trastornos-pulmonares/apnea-del-sueño/apnea-obstructiva-del-sueño',
      res: 'Capítulo del manual médico sobre las pausas al respirar durante el sueño.',
      claves: ['La vía respiratoria se cierra una y otra vez al dormir, y el cuerpo se despierta un poco cada vez.', 'Es hasta 4 veces más frecuente en hombres y hasta 7 veces más en personas con obesidad.', 'Va en aumento a la vez que la obesidad.'],
      para: 'Si roncas fuerte o Lorena te nota pausas al respirar, coméntalo al médico: tiene tratamiento y bajar de peso suele mejorarlo.', lim: 'Solo una prueba de sueño puede diagnosticarla.' },
    { id: 'lally10', e: '🗓️', tema: 'habitos', t: 'Cuánto se tarda en crear un hábito', org: 'Lally y col., University College London', año: 2010, tipo: 'Estudio de seguimiento (96 personas, 12 semanas)',
      url: 'https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit',
      res: 'Cada participante eligió un hábito sano ligado a una señal diaria (beber agua al desayunar, salir a correr antes de cenar…) y apuntó cada día cuánto le salía «en automático».',
      claves: ['De media, el hábito tardó 66 días en volverse automático.', 'Hubo de todo: una persona tardó 18 días y otras, más de 200.', 'Las acciones simples se automatizaron antes que las complejas.', 'Fallar un día suelto apenas afectó al proceso.'],
      para: 'Cuenta en meses, no en semanas. Y un mal día no te devuelve a la casilla de salida.', lim: 'Pocas personas, jóvenes y con autoinforme.' },
    { id: 'gollwitzer06', e: '🎯', tema: 'habitos', t: 'Los planes «si… entonces…»', org: 'Gollwitzer y Sheeran, Advances in Experimental Social Psychology', año: 2006, tipo: 'Metaanálisis de 94 estudios (más de 8.000 personas)',
      url: 'https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f',
      res: 'Junta los experimentos que compararon tener solo una intención («quiero caminar más») con tener además un plan concreto («si llego a casa antes de las 7, entonces me pongo la cinta»).',
      claves: ['Los planes «si… entonces…» tuvieron un efecto entre medio y grande sobre conseguir el objetivo.', 'Ayudan a empezar, a no distraerse y a dejar lo que no funciona.', 'Funcionan mejor cuando el objetivo de fondo de verdad te importa.'],
      para: 'Escribe tus planes con su señal: «si es domingo después de comer, entonces cocino el batch».', lim: 'Muchos estudios son de laboratorio o de corta duración.' },
    { id: 'michie09', e: '📝', tema: 'habitos', t: 'Qué técnicas ayudan a comer mejor y moverse más', org: 'Michie y col., Health Psychology', año: 2009, tipo: 'Metarregresión de 122 intervenciones (44.747 personas)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/19916637/',
      res: 'Analiza qué ingredientes tenían los programas para comer mejor y moverse más que mejor funcionaron.',
      claves: ['Apuntar lo que haces («autorregistro») fue la técnica que más explicaba qué programas funcionaban.', 'Apuntar junto con fijarse metas y revisarlas fue claramente más eficaz que otras combinaciones.'],
      para: 'Marcar tus comidas, pasos y sesiones en La Senda no es papeleo: es la técnica con más respaldo.', lim: 'Los programas eran muy distintos entre sí; el efecto medio fue pequeño-moderado.' },
    { id: 'vdhorst14', e: '👩‍🍳', tema: 'familia', t: 'Niños en la cocina: ¿comen más verdura?', org: 'Van der Horst y col., Appetite', año: 2014, tipo: 'Ensayo experimental (niños de 6 a 10 años)',
      url: 'https://uab.edu/achia/images/Medicaid_Resources_Obesity/Clinical_Literature/Evidence_Review/28b.pdf',
      res: 'Unos niños cocinaron la comida con uno de sus padres y otros se la encontraron hecha. Luego se midió lo que comieron.',
      claves: ['Los que cocinaron comieron más en total y bastante más verdura.', 'Se sintieron más orgullosos y autónomos.', 'Como comieron más, conviene cuidar el tamaño de las raciones.'],
      para: 'Que Lucía y Mar laven, corten o decoren la ensalada es una forma de que la coman.', lim: 'Un solo día de prueba, en un estudio financiado por una empresa de alimentación.' },
    { id: 'ikea19', e: '🪑', tema: 'familia', t: 'El efecto IKEA en la cocina familiar', org: 'British Journal of Health Psychology', año: 2019, tipo: 'Estudio de seguimiento (924 familias, 10 meses)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31557370/',
      res: 'Siguió a padres e hijos para ver si cocinar juntos hacía que a los niños les gustara más la verdura.',
      claves: ['Implicar a los niños en planear y cocinar se asoció a que les gustara más la verdura.', 'A más gusto por la verdura, más verdura comían.', 'Lo que uno hace con sus manos le gusta más: el «efecto IKEA».'],
      para: 'Deja que elijan una verdura del recetario y la cocinéis juntos.', lim: 'Es observacional: muestra asociación, no prueba causa.' },
    { id: 'hammons11', e: '🍽️', tema: 'familia', t: 'Comer en familia y salud de los niños', org: 'Hammons y Fiese, Pediatrics', año: 2011, tipo: 'Metaanálisis',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3387875',
      res: 'Reúne estudios sobre la frecuencia de las comidas en familia y la alimentación y el peso de niños y adolescentes.',
      claves: ['Los niños que comen en familia 3 o más veces por semana tienen más probabilidad de un peso saludable.', 'También comen de forma más sana que los que comparten menos de 3 comidas.'],
      para: 'Tres comidas juntos a la semana es una meta fácil y con sentido.', lim: 'Estudios de asociación: las familias que comen juntas pueden diferir en otras cosas.' },
    { id: 'dallacker18', e: '⚖️', tema: 'familia', t: 'Frecuencia de comidas en familia: el metaanálisis grande', org: 'Dallacker, Hertwig y Mata, Obesity Reviews', año: 2018, tipo: 'Metaanálisis de 57 estudios (203.706 participantes)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29334693/',
      res: 'El análisis más amplio sobre comer en familia y la salud nutricional de los niños.',
      claves: ['Comer más a menudo en familia se asoció a mejor calidad de la dieta y algo menos de peso.', 'Los efectos son pequeños.', 'Dio igual la edad, el país o si era desayuno, comida o cena.'],
      para: 'Suma, pero no es magia: lo que hay en el plato y cómo es la comida también cuentan.', lim: 'Todo son estudios de correlación; no se puede afirmar causa.' }
  );
  /* enlazar lecturas antiguas a sus documentos */
  const enlaza = (id, doc) => { const l = LS.LECTURAS.find(x => x.id === id), r = LS.refPorId(doc); if (l && r && !l.doc) { l.doc = doc; l.fuente = [`${r.org} (${r.año})`, r.url]; } };
  [['b2', 'omsAlcohol23'], ['b4', 'ebrahim13'], ['h4', 'gollwitzer06'], ['h2', 'lally10'], ['s1', 'senSueno'], ['m2', 'vdhorst14']].forEach(([a, b]) => enlaza(a, b));
  /* los documentos en español, marcados */
  LS.REFERENCIAS.forEach(r => { if (r.es == null) r.es = /\.es\/|\/es\/|\/es-es\/|sanidad|osakidetza|aesan/i.test(r.url || ''); });

  /* ---------- Lecturas ---------- */
  const L = LS.LECTURAS;
  const p = (id, e, tema, t, txt, prueba, doc) => { const r = doc && LS.refPorId(doc); L.push({ id, e, tema, t, txt, prueba, doc: r ? doc : undefined, fuente: r ? [`${r.org} (${r.año})`, r.url] : null }); };

  p('sz1', '⏰', 'sueno', 'Siete horas, como mínimo',
    ['Los neurólogos españoles lo resumen así: un adulto necesita, por lo general, entre 7 y 9 horas de sueño.',
      'Menos del 5 % de la gente funciona bien con 5-6 horas. Para el resto, dormir poco se acumula como una deuda.',
      'Casi la mitad de los adultos en España no duerme bien. No es un problema raro: es lo normal, y por eso hay que cuidarlo.'],
    'Cuenta cuántas horas dormiste anoche, desde que apagaste la luz.', 'senSueno');
  p('sz2', '🍩', 'sueno', 'Dormir poco abre la nevera',
    ['Cuando se recorta el sueño a voluntarios sanos, al día siguiente comen de media unas 385 kcal más, como un bocadillo extra.',
      'Y no gastan más energía por estar despiertos más rato. La balanza solo se inclina hacia un lado.',
      'Por eso los días de mala noche cuesta tanto no picar: no es falta de voluntad, es química.'],
    'Si hoy dormiste mal, deja preparada una fruta o unos frutos secos para la tarde.', 'alkhatib17');
  p('sz3', '☕', 'sueno', 'El café tiene la vida larga',
    ['La cafeína sigue haciendo efecto muchas horas después de tomarla.',
      'La World Sleep Society recomienda no tomarla en las 6 horas antes de acostarte: café, té, refrescos de cola y chocolate incluidos.',
      'Si te acuestas a las 23:30, el último café debería ser antes de las 17:30.'],
    'Hoy, el último café antes de las cinco de la tarde.', 'wss');
  p('sz4', '😮‍💨', 'sueno', 'Roncar no es solo ruido',
    ['En la apnea del sueño, la garganta se cierra una y otra vez al dormir y el cuerpo se despierta un poco cada vez, aunque tú no lo recuerdes.',
      'Es hasta 4 veces más frecuente en hombres y hasta 7 veces más con obesidad.',
      'Señales: ronquido fuerte, pausas al respirar que nota quien duerme contigo, y cansancio por el día aunque hayas dormido horas.',
      'Tiene tratamiento, y bajar de peso suele mejorarla.'],
    'Pregúntale a Lorena si roncas mucho o si alguna vez notó que dejabas de respirar.', 'msdAOS');
  p('sz5', '🌅', 'sueno', 'El sueño empieza por la mañana',
    ['La Sociedad Española de Sueño insiste en que el descanso se prepara durante todo el día.',
      'Luz natural por la mañana, moverte durante el día, cena ligera y poca luz en la última hora ayudan a que el reloj interno sepa cuándo toca dormir.',
      'Tu paseo matutino al trabajo es, también, una medicina para el sueño.'],
    'Sal hoy a la calle en la primera hora después de levantarte, aunque sean 10 minutos.', 'sesSueno16');
  p('sz6', '🛋️', 'sueno', 'La siesta, corta',
    ['La siesta es muy nuestra y puede ser buena, pero con medida.',
      'La Sociedad Española de Sueño recomienda que no pase de unos 30 minutos. Más larga, entras en sueño profundo, te levantas atontado y te cuesta dormir por la noche.'],
    'Si haces siesta el fin de semana, pon una alarma a los 25 minutos.', 'sesSueno16');
  p('sz7', '📅', 'sueno', 'El fin de semana también',
    ['Acostarse y levantarse a horas muy distintas el fin de semana es como hacerse un pequeño «jet lag» cada lunes.',
      'Los horarios regulares, también el sábado y el domingo, son de los consejos con más peso del documento de la Sociedad Española de Sueño.'],
    'Este fin de semana, levántate como mucho una hora más tarde que entre semana.', 'sesSueno16');
  p('sz8', '🍺', 'sueno', 'Dos cañas ya se notan',
    ['Una revisión de 2025 encontró que incluso una dosis baja de alcohol, unas dos consumiciones, ya reduce el sueño REM, la fase de los sueños y de la memoria.',
      'Y cuanto más alcohol, peor. No hace falta salir de fiesta para dormir peor.'],
    'Compara esta semana cómo te levantas tras una noche con cerveza y otra sin.', 'gardiner25');

  p('al1', '🍺', 'cerveza', 'Cuánto alcohol hay en una caña',
    ['El Ministerio de Sanidad lo cuenta en gramos de alcohol:',
      'Una caña (250 ml, 5 %) son unos 10 g. Una jarra o un tercio y medio, unos 20 g. Una copa grande de vino (250 ml), 20 g. Un chupito de licor, 10 g.',
      'Para calcularlo: mililitros × grados ÷ 100 × 0,8.'],
    'Calcula los gramos de lo que bebiste la última semana.', 'msAlcohol20');
  p('al2', '📉', 'cerveza', 'El límite español bajó a la mitad',
    ['Hasta 2020, el límite de «bajo riesgo» para un hombre en España eran 40 g de alcohol al día. El Ministerio de Sanidad lo bajó a 20 g: dos cañas.',
      'Y lo hizo partiendo de que cualquier consumo, por mínimo que sea, implica algún riesgo. «Bajo riesgo» no quiere decir «sin riesgo».'],
    'Mira tu contador de días sin cerveza: cada uno está por debajo de cualquier límite.', 'msAlcohol20');
  p('al3', '🎉', 'cerveza', 'El atracón también cuenta',
    ['No solo importa la media. Beber 60 g o más en una sola ocasión de 4-6 horas (unas seis cañas) es «consumo intensivo» para un hombre, aunque el resto de la semana no bebas.',
      'Es el patrón de muchas celebraciones y fines de semana, y tiene riesgos propios: accidentes, presión arterial y triglicéridos disparados.'],
    'Antes de la próxima celebración, decide cuántas tomarás y alterna con agua o 0,0.', 'msAlcohol20');
  p('al4', '🍷', 'cerveza', 'Es el alcohol, no la bebida',
    ['La OMS lo deja claro: lo que hace daño es el alcohol, no el tipo de bebida.',
      'El vino no protege más que la cerveza, ni la cerveza artesana es más sana. Los mismos gramos de alcohol son el mismo riesgo.'],
    'La próxima vez que alguien diga «el vino es bueno para el corazón», ya sabes qué responder.', 'omsAlcohol23');
  p('al5', '🎗️', 'cerveza', 'Alcohol y cáncer',
    ['La OMS clasifica el alcohol como carcinógeno probado, en el mismo grupo que el tabaco.',
      'Aumenta el riesgo de cáncer de boca, garganta, esófago, hígado, colon y mama, y ese riesgo empieza desde cantidades bajas.',
      'Es de lo que menos sabe la gente sobre el alcohol.'],
    'Cuéntaselo hoy a alguien: casi nadie lo sabe.', 'omsAlcohol23');
  p('al6', '🌙', 'cerveza', 'Te duerme antes y te despierta peor',
    ['En el laboratorio de sueño, con cualquier cantidad de alcohol la gente se duerme antes.',
      'Pero la segunda mitad de la noche se vuelve más fragmentada, y con dosis moderadas se pierde sueño REM.',
      'Resultado: has dormido las horas, pero te levantas menos descansado.'],
    'Esta semana, nada de cerveza en las 3 horas antes de dormir.', 'ebrahim13');

  p('hb1', '🗓️', 'habitos', '66 días, no 21',
    ['El famoso «21 días para crear un hábito» no salió de ningún estudio.',
      'Cuando un equipo de la University College London lo midió de verdad, un hábito sencillo tardó de media 66 días en volverse automático, unos dos meses.',
      'Y varió mucho: de 18 días a más de 200.'],
    'Apunta la fecha de hoy. Dentro de 66 días, mira qué cosas te salen ya solas.', 'lally10');
  p('hb2', '🪶', 'habitos', 'Lo simple se automatiza antes',
    ['En el mismo estudio, beber un vaso de agua con el desayuno se volvió automático mucho antes que hacer 50 abdominales.',
      'Por eso conviene empezar pequeño y fácil, y crecer después. Primero que salga solo; luego, más.'],
    'Elige el hábito más pequeño de tu lista y hazlo hoy.', 'lally10');
  p('hb3', '📝', 'habitos', 'Lo que se apunta, mejora',
    ['Al analizar 122 programas para comer mejor y moverse más, la técnica que más explicaba cuáles funcionaban era el autorregistro: apuntar lo que haces.',
      'Y funcionaba aún mejor combinada con fijarse metas y revisarlas.',
      'Marcar tus platos, pasos y sesiones en La Senda es justo eso.'],
    'Hoy, apunta todo en la app antes de irte a dormir.', 'michie09');
  p('hb4', '🌉', 'habitos', 'Querer no basta',
    ['Las intenciones explican solo una parte de lo que acabamos haciendo: mucha gente que quiere hacer ejercicio no lo hace.',
      'Lo que cierra ese hueco son los planes concretos. En un metaanálisis de 94 estudios, añadir un plan «si… entonces…» tuvo un efecto entre medio y grande.',
      'Un plan bueno tiene cuándo, dónde y qué: «si llego a casa antes de las 7, me pongo 20 minutos de cinta».'],
    'Escribe un plan «si… entonces…» para el momento en que más te cuesta.', 'gollwitzer06');
  p('hb5', '🔗', 'habitos', 'Una señal fija',
    ['En el estudio de los 66 días, cada hábito nuevo iba atado a una señal diaria: el desayuno, llegar a casa, la cena.',
      'Da igual si comes a las 13 o a las 15: lo que cuenta es la señal, no la hora.'],
    'Elige una señal para tus estiramientos: «después de lavarme los dientes por la noche».', 'lally10');

  p('fa1', '🥕', 'familia', 'Si lo cocinan, se lo comen',
    ['En un experimento, unos niños de 6 a 10 años cocinaron con uno de sus padres y otros se encontraron la comida hecha.',
      'Los que cocinaron comieron bastante más verdura, y se sintieron más orgullosos.'],
    'Este fin de semana, que Lucía o Mar preparen la ensalada.', 'vdhorst14');
  p('fa2', '🪑', 'familia', 'El efecto IKEA',
    ['Lo que montamos con nuestras manos nos gusta más. Con la comida pasa lo mismo.',
      'En un estudio con 924 familias, los niños que ayudaban a planear y cocinar acababan con más gusto por la verdura, y con eso comían más.'],
    'Deja que elijan una verdura del recetario para la semana que viene.', 'ikea19');
  p('fa3', '🍽️', 'familia', 'Tres comidas juntos a la semana',
    ['Los niños que comen en familia 3 o más veces por semana tienen más probabilidad de un peso saludable y comen de forma más sana.',
      'Tres a la semana es una meta realista, incluso con horarios complicados.'],
    'Marca en el calendario tres comidas o cenas en familia esta semana.', 'hammons11');
  p('fa4', '🔍', 'familia', 'Lo que no dicen los estudios',
    ['El análisis más grande sobre comer en familia, con más de 200.000 participantes, encontró mejor dieta y algo menos de peso, pero con efectos pequeños.',
      'Y son estudios de correlación: las familias que comen juntas también pueden hacer otras cosas distintas.',
      'Comer juntos ayuda, pero lo que hay en la mesa y cómo se come también cuenta.'],
    'En la próxima comida juntos, nada de pantallas en la mesa.', 'dallacker18');
  p('fa5', '🌙', 'familia', 'Las niñas también necesitan dormir',
    ['Los niños mayores de 2 años necesitan más de 10 horas de sueño, según la Sociedad Española de Neurología.',
      'Lucía y Mar aprenden de tus horarios igual que de tu plato: si la casa se acuesta a una hora razonable, todos duermen mejor.'],
    'Esta noche, pantallas fuera media hora antes de acostar a las niñas, también las tuyas.', 'senSueno');

  /* ---------- Lecciones nuevas ---------- */
  LS.LECCIONES.push(
    { id: 'a11', t: 'Una mala noche se come', e: '🍩', p: ['Tras dormir poco, la gente come de media unas 385 kcal más al día siguiente.', 'No gasta más por estar despierta más rato.', 'La cafeína, mejor 6 horas antes de acostarte.'],
      q: 'Después de dormir poco, ¿qué suele pasar al día siguiente?', o: ['Comemos más', 'Comemos menos', 'Nada'], c: 0, x: 'Comemos más, unas 385 kcal de media, sin gastar más.' },
    { id: 'a12', t: 'Gramos de alcohol', e: '🧮', p: ['Una caña de 250 ml al 5 % tiene unos 10 g de alcohol.', 'El límite de bajo riesgo en España para hombres es de 20 g al día de media.', 'Bajo riesgo no es sin riesgo.'],
      q: '¿Cuántos gramos de alcohol tiene una caña?', o: ['Unos 2 g', 'Unos 10 g', 'Unos 30 g'], c: 1, x: 'Unos 10 g. Dos cañas ya llegan al límite de bajo riesgo.' },
    { id: 'a13', t: 'Paciencia con los hábitos', e: '🗓️', p: ['Un hábito tarda de media 66 días en volverse automático.', 'Fallar un día suelto apenas afecta.', 'Apuntar lo que haces es la técnica con más respaldo.'],
      q: '¿Cuánto tarda de media un hábito en volverse automático?', o: ['21 días', 'Unos 66 días', 'Un año'], c: 1, x: 'Unos 66 días, aunque varía de 18 a más de 200.' },
    { id: 'a14', t: 'La mesa compartida', e: '🍽️', p: ['Los niños que cocinan comen más verdura.', 'Lo que hacen con sus manos les gusta más.', 'Comer en familia 3 veces por semana se asocia a comer mejor.'],
      q: '¿Cuántas comidas en familia a la semana se asocian a comer mejor?', o: ['1', '3 o más', 'Todas'], c: 1, x: 'Tres o más. Es una meta realista.' }
  );

  /* ---------- Tomos ampliados ---------- */
  const T = id => LS.tomoPorId(id);
  Object.assign(T('sueno'), {
    lecc: ['a8', 'a11'],
    ideas: [['salud', 'Un adulto necesita 7-9 horas; muy poca gente funciona bien con menos.'], ['salud', 'Dormir poco hace comer unas 385 kcal más al día siguiente.'], ['salud', 'Horarios regulares, luz de día y oscuridad de noche.'], ['salud', 'Cafeína, nada en las 6 horas antes de acostarte.'], ['resta', 'Incluso dos consumiciones de alcohol reducen el sueño REM.'], ['salud', 'La apnea es mucho más frecuente con obesidad y tiene tratamiento.']],
    con: [['irNutri', 'escudo', '🛡️ El escudo de la semana']],
    mitos: [['El alcohol ayuda a dormir.', 'Duermes antes, pero peor.'], ['Me basta con 5-6 horas.', 'Solo a menos del 5 % de la gente.'], ['El sueño perdido se recupera el fin de semana.', 'Los cambios de horario lo empeoran.']],
    preg: ['¿Ronco o hago pausas al respirar? ¿Me harían una prueba de sueño?', '¿Alguna de mis pastillas puede afectar al sueño?']
  });
  Object.assign(T('cerveza'), {
    lecc: ['a9', 'a12'],
    frase: 'Cada cerveza que no tomas también suma, y se nota en el sueño, la cintura y el colesterol.',
    ideas: [['salud', 'No hay una cantidad de alcohol segura: el riesgo solo desaparece sin beber.'], ['salud', 'En España, el límite de bajo riesgo para hombres son 20 g al día: dos cañas.'], ['salud', 'Seis cañas en una tarde cuentan como consumo intensivo.'], ['salud', 'Lo que hace daño es el alcohol, no la bebida.'], ['resta', 'Empeora el sueño y sube los triglicéridos.']],
    mitos: [['Una copa de vino al día protege el corazón.', 'Los estudios más recientes no lo sostienen.'], ['La cerveza es más sana que el licor.', 'Mismos gramos, mismo riesgo.'], ['Una cerveza para dormir mejor.', 'Te duerme antes y te despierta peor.']],
    preg: ['Con mis triglicéridos, ¿cuánto alcohol me recomiendas?']
  });
  Object.assign(T('habitos'), {
    lecc: ['l10', 'a13'],
    ideas: [['salud', 'Un hábito tarda de media 66 días en volverse automático.'], ['salud', 'Fallar un día suelto apenas cuenta; fallar seguido, sí.'], ['salud', 'Los planes «si… entonces…» ayudan mucho más que las intenciones.'], ['salud', 'Apuntar lo que haces es la técnica con más respaldo.'], ['salud', 'Lo simple se automatiza antes: empieza pequeño.']],
    mitos: [['Un hábito se crea en 21 días.', 'De media son unos 66, y varía mucho.'], ['Si fallo un día, he fracasado.', 'Un día suelto apenas afecta.']],
    preg: []
  });
  Object.assign(T('familia'), {
    lecc: ['a10', 'a14'],
    ideas: [['salud', 'Los niños que cocinan con sus padres comen más verdura.'], ['salud', 'Lo que preparan con sus manos les gusta más.'], ['salud', 'Comer en familia 3 o más veces por semana se asocia a comer mejor.'], ['inv', 'Los efectos son pequeños y casi todo son estudios de asociación.'], ['salud', 'Los niños necesitan más de 10 horas de sueño.']],
    con: [['irCocina', 'recetas', '📖 Elegid una receta juntos']],
    mitos: [['A los niños no les gusta la verdura y punto.', 'Cocinarla con ellos cambia mucho las cosas.']],
    preg: []
  });
})();
