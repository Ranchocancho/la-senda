/* La Senda · El Archivo de Minas Tirith: todos los saberes ordenados en tomos y tres alas */
(function () {
  const LS = window.LS;
  const T = LS.TEMAS_LECTURA;
  T.hueso = '🦴 Hueso'; T.inflama = '🔥 Inflamación'; T.conectivo = '🪢 Tejido conectivo'; T.biodisp = '🔓 Biodisponibilidad';

  /* ---------- Documentos nuevos ---------- */
  LS.REFERENCIAS.push(
    { id: 'bolam13', e: '🦴', tema: 'hueso', t: 'Ejercicio y densidad ósea en hombres de mediana edad', org: 'Bolam, van Uffelen y Taaffe, Osteoporosis International', año: 2013, tipo: 'Revisión sistemática de ensayos',
      url: 'https://pubmed.ncbi.nlm.nih.gov/23552825/',
      res: 'Revisa los ensayos que midieron con densitometría el efecto del ejercicio en la cadera y la columna de hombres de mediana edad y mayores.',
      claves: ['La fuerza, sola o con ejercicios de impacto, fue lo que más hueso construyó.', 'Los ensayos de solo caminar tuvieron poco efecto en la densidad ósea.', 'Recomiendan la fuerza regular como estrategia para cuidar el hueso de los hombres.'] },
    { id: 'mages21', e: '📏', tema: 'hueso', t: 'Efecto del ejercicio en la densidad ósea de los hombres', org: 'Mages y col., Nutrients', año: 2021, tipo: 'Revisión sistemática y metaanálisis',
      url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8707095/',
      res: 'Metaanálisis de ensayos controlados con hombres adultos, con criterios estrictos para no mezclar estudios muy distintos.',
      claves: ['El ejercicio tiene un efecto pequeño pero significativo en la densidad ósea de los hombres.', 'Hay muchos menos estudios en hombres que en mujeres posmenopáusicas.', 'Todavía no se pueden dar recetas exactas de ejercicio para el hueso masculino.'] },
    { id: 'hu24', e: '🏋️', tema: 'hueso', t: 'Ejercicio en hombres con densidad ósea baja', org: 'Hu, Cassimatis y Girgis', año: 2024, tipo: 'Revisión sistemática',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10928274',
      res: 'Revisa qué ejercicio ayuda al músculo y al hueso de hombres que ya tienen la densidad ósea baja.',
      claves: ['La fuerza fue lo más eficaz: cambia grasa por músculo y, en algunos casos, mejoró la densidad ósea.', 'El ejercicio frenó la progresión natural de la osteoporosis y la pérdida de músculo.', 'Los beneficios se notaron en la vida diaria: más movilidad y mejor equilibrio.'] },
    { id: 'wallace17', e: '🥚', tema: 'hueso', t: 'Más proteína y salud del hueso', org: 'Wallace y Frankenfeld, J Am Coll Nutr', año: 2017, tipo: 'Revisión sistemática y metaanálisis',
      url: 'https://pubmed.ncbi.nlm.nih.gov/28686536/',
      res: 'Estudia si comer proteína por encima del mínimo recomendado beneficia o perjudica al hueso.',
      claves: ['En los estudios de cohortes, comer más proteína se asoció a un 16 % menos de fracturas de cadera.', 'No apoya la vieja idea de que la proteína «roba» calcio al hueso.', 'Son en parte estudios observacionales: asociación, no prueba de causa.'] },
    { id: 'groen19', e: '🧾', tema: 'hueso', t: 'Proteína y hueso a lo largo de la vida: 40 años de estudios', org: 'Osteoporosis International', año: 2019, tipo: 'Revisión sistemática y metaanálisis',
      url: 'https://link.springer.com/article/10.1007/s00198-019-04933-8',
      res: 'Junta cuatro décadas de estudios sobre proteína de la dieta y salud del hueso.',
      claves: ['Aumentar la proteína aporta poco beneficio al hueso en adultos sanos.', 'Tampoco encontraron ningún efecto perjudicial dentro de las cantidades estudiadas.'] },
    { id: 'schw14', e: '🫒', tema: 'inflama', t: 'Dieta mediterránea, inflamación y arterias', org: 'Schwingshackl y Hoffmann, Nutr Metab Cardiovasc Dis', año: 2014, tipo: 'Metaanálisis de ensayos de intervención',
      url: 'https://pubmed.ncbi.nlm.nih.gov/24787907/',
      res: 'Junta los ensayos que pusieron a personas a comer al estilo mediterráneo y midieron marcadores de inflamación y la función de las arterias.',
      claves: ['La proteína C reactiva (PCR) bajó casi 1 mg/L de media.', 'También bajó la interleucina‑6, otra señal de inflamación.', 'Los estudios eran bastante distintos entre sí: el efecto exacto varía.'] },
    { id: 'schw15', e: '🫗', tema: 'inflama', t: 'Aceite de oliva e inflamación', org: 'Schwingshackl y col., Nutrients', año: 2015, tipo: 'Metaanálisis de ensayos',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26378571/',
      res: 'Compara dietas con aceite de oliva frente a otras grasas en marcadores de inflamación y de salud de las arterias.',
      claves: ['Con aceite de oliva, la PCR bajó más que con las otras grasas (unos 0,6 mg/L).', 'Encaja con lo que se vio en PREDIMED: el aceite es una pieza central del patrón mediterráneo.'] },
    { id: 'koel22', e: '🧪', tema: 'inflama', t: 'Patrones de dieta y marcadores de inflamación', org: 'Advances in Nutrition', año: 2022, tipo: 'Metaanálisis de 22 ensayos',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8803482',
      res: 'Revisa qué patrones de alimentación, probados en ensayos, cambian las señales de inflamación de la sangre.',
      claves: ['La dieta mediterránea es la que muestra el efecto antiinflamatorio más claro en adultos.', 'La «inflamación de bajo grado» se mide con marcadores como la PCR o la interleucina‑6.', 'Los resultados de un marcador no siempre se traducen en menos enfermedad: hay que seguir midiendo.'] },
    { id: 'kjaer09', e: '🪢', tema: 'conectivo', t: 'De la carga al colágeno: cómo se adapta el tendón', org: 'Kjaer y col., Scand J Med Sci Sports', año: 2009, tipo: 'Revisión',
      url: 'https://research.regionh.dk/da/publications/from-mechanical-loading-to-collagen-synthesis-structural-changes-/',
      res: 'Explica cómo la carga mecánica se convierte en señales químicas que hacen que el tendón fabrique colágeno.',
      claves: ['El tendón fabrica y degrada más colágeno tanto tras una sesión como tras meses de entrenamiento.', 'Las señales de crecimiento (IGF‑1, TGF‑β) suben con el ejercicio y preceden a la síntesis de colágeno.', 'Sin carga, el tendón no recibe la orden de adaptarse.'] },
    { id: 'magn10', e: '😴', tema: 'conectivo', t: 'El tendón que se adapta… si descansa', org: 'Magnusson, Langberg y Kjaer, Nature Reviews Rheumatology', año: 2010, tipo: 'Revisión',
      url: 'https://www.nature.com/nrrheum/journal/v6/n5/full/nrrheum.2010.43.html',
      res: 'Revisa cómo responde el tendón a la carga y por qué se lesiona.',
      claves: ['Los tendones son tejido vivo: responden a la carga y a la falta de carga.', 'La carga activa a la vez la fabricación y la degradación de colágeno.', 'Sin un descanso suficiente (unas 24 h) puede haber pérdida neta de colágeno y más riesgo de lesión.'] },
    { id: 'heine11', e: '📆', tema: 'conectivo', t: 'Respuesta del tendón a la carga en personas', org: 'Heinemeier y Kjaer, Universidad de Copenhague', año: 2011, tipo: 'Revisión',
      url: 'https://www.researchgate.net/profile/Katja-Heinemeier-2/publication/51177128_In_vivo_investigation_of_tendon_responses_to_mechanical_loading/links/53e476540cf21cc29fc8f8b7/In-vivo-investigation-of-tendon-responses-to-mechanical-loading.pdf',
      res: 'Resume los estudios en personas sobre cómo cambia el tendón con el entrenamiento.',
      claves: ['La rigidez del tendón cambia en semanas o meses de carga.', 'El grosor del tendón cambia con meses o años de carga.', 'El músculo responde antes: por eso conviene subir la carga poco a poco.'] },
    { id: 'magn16', e: '⏳', tema: 'conectivo', t: 'Envejecimiento, ejercicio y tendón', org: 'Magnusson y Kjaer, J Appl Physiol', año: 2016, tipo: 'Revisión',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27150831/',
      res: 'Revisa qué cambia en el tendón con la edad y con el ejercicio.',
      claves: ['El núcleo del tendón adulto apenas se renueva.', 'El ejercicio estimula colágeno nuevo sobre todo en la periferia del tendón.', 'Con la edad el tendón no se encoge, pero se vuelve más «pegajoso» por enlaces de glicación.'] },
    { id: 'heaney88', e: '🥬', tema: 'biodisp', t: 'Cuánto calcio se absorbe de las espinacas', org: 'Heaney y col., Am J Clin Nutr', año: 1988, tipo: 'Ensayo cruzado aleatorizado (13 personas)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/3354496/',
      res: 'Midió con isótopos cuánto calcio se absorbe de las espinacas comparado con el de la leche, con la misma cantidad de calcio.',
      claves: ['De la leche se absorbió de media un 27,6 % del calcio; de las espinacas, un 5,1 %.', 'El oxalato de las espinacas atrapa casi todo su calcio.', 'Conclusión de los autores: el calcio de las espinacas está mucho menos disponible que el de la leche.'] },
    { id: 'heaney90', e: '🥗', tema: 'biodisp', t: 'Cuánto calcio se absorbe de la col rizada (kale)', org: 'Heaney y Weaver, Am J Clin Nutr', año: 1990, tipo: 'Ensayo comparativo (11 personas)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/2321572/',
      res: 'Mismo método que con las espinacas, ahora con una verdura con poco oxalato.',
      claves: ['De la col rizada se absorbió un 41 % del calcio, algo más que de la leche (32 %).', 'Las verduras con poco oxalato (col, brócoli) sí son buena fuente de calcio.'] },
    { id: 'monsen88', e: '🩸', tema: 'biodisp', t: 'Hierro hemo y no hemo: cuánto se absorbe', org: 'Monsen, J Am Diet Assoc', año: 1988, tipo: 'Revisión',
      url: 'https://pubmed.ncbi.nlm.nih.gov/3290310/',
      res: 'Repasa los factores de la comida que cambian cuánto hierro aprovechamos.',
      claves: ['Más o menos la mitad del hierro de la carne, el pescado y el pollo es hierro hemo.', 'Del hierro hemo se absorbe entre un 15 y un 35 %; del no hemo (vegetal), entre un 2 y un 20 %.', 'La absorción del hierro no hemo depende mucho de lo que comes junto a él.'] },
    { id: 'odsHierro', e: '📋', tema: 'biodisp', t: 'Hoja informativa del hierro', org: 'National Institutes of Health (NIH), Office of Dietary Supplements', año: 's. f.', tipo: 'Hoja informativa oficial',
      url: 'https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/',
      res: 'La referencia oficial estadounidense sobre el hierro: necesidades, fuentes y qué afecta a su absorción.',
      claves: ['El hierro hemo es solo un 10‑15 % del hierro que comemos en Occidente, pero se aprovecha mucho mejor.', 'La vitamina C y la carne o el pescado aumentan la absorción del hierro vegetal; los fitatos la reducen.', 'Algunas verduras ricas en hierro, como las espinacas, lo aprovechan poco por sus polifenoles.'] }
  );
  /* las referencias de nutrición se reparten por tomos */
  const re = (id, tema) => { const r = LS.refPorId(id); if (r) r.tema = tema; };
  [['shaw17', 'conectivo'], ['vitcTej', 'conectivo'], ['austria08', 'biodisp'], ['ciqual20', 'sinergias'], ['efsaDRV', 'sinergias'], ['osakidetza', 'colesterol'],
    ['usda07', 'comida'], ['lee18', 'comida'], ['rothwell15', 'comida'], ['nutbull22', 'comida']].forEach(([i, t]) => re(i, t));
  LS.TEMAS_LECTURA.sinergias = '🧩 Sinergias';

  /* ---------- Lecturas nuevas ---------- */
  const L = LS.LECTURAS;
  const p = (id, e, tema, t, txt, prueba, doc) => { const r = LS.refPorId(doc); L.push({ id, e, tema, t, txt, prueba, doc, fuente: r ? [`${r.org} (${r.año})`, r.url] : null }); };

  p('hu1', '🦴', 'hueso', 'El hueso también se entrena',
    ['El hueso es tejido vivo: se destruye y se reconstruye sin parar, y se refuerza donde nota carga.',
      'Una revisión de ensayos en hombres de mediana edad vio que la fuerza, sola o con impacto, era lo que más hueso construía. Caminar solo, en cambio, apenas cambió la densidad ósea.',
      'Como tu rodilla no admite impacto, la fuerza es tu mejor herramienta para el hueso. Y caminar sigue siendo oro para el corazón.'],
    'Haz hoy una sesión de la Forja que incluya piernas.', 'bolam13');
  p('hu2', '📏', 'hueso', 'Un efecto pequeño que se acumula',
    ['Un metaanálisis de 2021 confirmó que el ejercicio mejora la densidad ósea de los hombres, aunque el efecto es pequeño.',
      'Hay pocos estudios en hombres y todavía no se sabe la «dosis» exacta. Lo que sí se sabe: el hueso cambia en meses y años, no en semanas.',
      'Por eso la constancia de la Forja vale más que una sesión heroica.'],
    'Mira tu racha de semanas con fuerza en la Forja.', 'mages21');
  p('hu3', '🥚', 'hueso', 'La proteína no roba calcio al hueso',
    ['Durante años se dijo que mucha proteína «acidificaba» y sacaba calcio del hueso.',
      'Los estudios grandes no lo confirman. En los de seguimiento, comer más proteína se asoció a un 16 % menos de fracturas de cadera. Y una revisión de 40 años de estudios no encontró ningún efecto perjudicial.',
      'Puedes buscar tu ración de proteína en cada comida con tranquilidad.'],
    'Comprueba que tu comida de hoy lleva su ración de proteína.', 'wallace17');
  p('hu4', '🥛', 'hueso', 'Calcio: mejor del plato',
    ['Un adulto necesita unos 950 mg de calcio al día, según la EFSA.',
      'Las mejores fuentes de Mercadona o Consum: yogur natural, leche, queso fresco, sardinas en lata con espina, almendras y col rizada o brócoli.',
      'Las espinacas tienen mucho calcio en la tabla, pero tu cuerpo apenas lo aprovecha. Lo verás en el tomo de Biodisponibilidad.'],
    'Busca en Nutrición › Potenciar las recetas con más calcio.', 'efsaDRV');
  p('hu5', '☀️', 'hueso', 'Vitamina D: sol y pescado azul',
    ['La vitamina D ayuda a absorber el calcio. La piel la fabrica con el sol, y casi ningún alimento la tiene en cantidad, salvo el pescado azul y el huevo.',
      'En invierno, o si pasas el día en interiores, es fácil quedarse corto.',
      'No tomes suplementos por tu cuenta: pregunta a tu médico si conviene medírtela en el próximo análisis.'],
    'Apunta en tu lista de preguntas para el médico: «¿me miran la vitamina D?».', 'efsaDRV');
  p('hu6', '🤝', 'hueso', 'Músculo y hueso, un mismo equipo',
    ['El músculo tira del hueso cada vez que se contrae, y esa tracción es la señal que lo refuerza.',
      'Una revisión de 2024 en hombres con el hueso débil vio que la fuerza era lo más eficaz: frenaba la pérdida de hueso y músculo y mejoraba la movilidad y el equilibrio.',
      'Cuidar el músculo es cuidar el hueso, y menos caídas son menos fracturas.'],
    'Prueba hoy un ejercicio de equilibrio del Grimorio.', 'hu24');

  p('in1', '🔥', 'inflama', 'Fuego útil y fuego lento',
    ['La inflamación de una herida es útil: llama a las defensas y luego se apaga.',
      'La inflamación de bajo grado es otra cosa: un fuego lento que no se apaga y que se asocia a enfermedad cardiovascular, diabetes y dolor.',
      'Se mide en un análisis con la proteína C reactiva (PCR) y otras señales como la interleucina‑6.'],
    'Busca en tu último análisis si aparece la «PCR» o «proteína C reactiva».', 'koel22');
  p('in2', '🫒', 'inflama', 'La mediterránea baja la PCR',
    ['Cuando se juntan los ensayos que cambiaron la dieta de las personas a la mediterránea, la PCR bajó casi 1 mg/L de media, y también la interleucina‑6.',
      'No es un alimento mágico: es el conjunto de verduras, legumbres, pescado, frutos secos y aceite de oliva, con poca carne procesada y pocos ultraprocesados.'],
    'Hoy, un plato con legumbre, verdura y aceite de oliva.', 'schw14');
  p('in3', '🫗', 'inflama', 'El aceite de oliva, protagonista',
    ['En los ensayos que comparan grasas, el aceite de oliva bajó la PCR más que otras grasas.',
      'El virgen extra conserva más polifenoles, que son parte de la explicación. Úsalo crudo para aliñar y también para cocinar.'],
    'Cambia hoy cualquier otra grasa por un chorrito de aceite de oliva virgen extra.', 'schw15');
  p('in4', '📏', 'inflama', 'La grasa de la barriga habla',
    ['La grasa que se acumula dentro del abdomen no es solo reserva: fabrica sustancias que mantienen encendido ese fuego lento.',
      'Por eso la cintura importa más que el peso. El objetivo es que mida menos de la mitad de tu altura.',
      'Moverte a diario, la fuerza y comer mejor reducen esa grasa antes incluso de que la báscula se mueva mucho.'],
    'Mídete la cintura a la altura del ombligo y apúntala.', 'nice22');
  p('in5', '🧾', 'inflama', 'Cuidado con lo «antiinflamatorio»',
    ['El patrón mediterráneo es el que mejores datos tiene para bajar la inflamación en ensayos.',
      'Muchos productos y dietas se venden como «antiinflamatorios» sin ensayos detrás. Y bajar un marcador no siempre significa menos enfermedad.',
      'Por eso en la app cada consejo lleva su etiqueta de evidencia: ❤️ beneficio demostrado, 🔬 en investigación…'],
    'Mira en Nutrición › Sinergias qué combinaciones están solo «en investigación».', 'koel22');

  p('co1', '🐢', 'conectivo', 'El tendón va más despacio que el músculo',
    ['El músculo se fortalece en semanas. El tendón cambia su rigidez en semanas o meses, y su grosor en meses o años.',
      'Por eso es fácil sentirse fuerte y subir la carga demasiado pronto: el músculo puede y el tendón aún no.',
      'Sube la dificultad poco a poco, aunque te veas capaz de más.'],
    'En tu próxima sesión, mantén la misma carga aunque te sobren repeticiones.', 'heine11');
  p('co2', '😴', 'conectivo', 'El descanso también construye',
    ['Al cargar un tendón se fabrica colágeno nuevo y, a la vez, se degrada el viejo.',
      'Si no hay descanso suficiente, de unas 24 horas, la balanza puede quedar en negativo y el tendón se vuelve más vulnerable.',
      'Por eso la Forja alterna días y respeta la regla del dolor.'],
    'Si mañana repites piernas, mejor deja un día en medio.', 'magn10');
  p('co3', '📡', 'conectivo', 'La carga es la orden',
    ['El colágeno de tendones y ligamentos no se fabrica porque comas colágeno: se fabrica cuando el tejido recibe carga.',
      'La carga dispara señales de crecimiento que ordenan a las células fabricar colágeno nuevo. Sin carga, esa orden no llega.',
      'Para tu rodilla, eso significa carga sin impacto: bici, isométricos y fuerza controlada.'],
    'Haz hoy un isométrico de cuádriceps contra la pared.', 'kjaer09');
  p('co4', '🍮', 'conectivo', 'Gelatina y vitamina C: prometedor, no probado',
    ['En un pequeño ensayo, 8 hombres tomaron gelatina con vitamina C una hora antes de saltar a la comba, y sus marcadores de fabricación de colágeno subieron.',
      'Es un estudio diminuto, con marcadores y sin lesionados. Aún no se sabe si sirve para un menisco o un disco.',
      'Si te apetece probarlo es inocuo, pero la carga sigue siendo lo que manda.'],
    'Lee la sinergia «gelatina + vitamina C» con su etiqueta 🔬 en investigación.', 'shaw17');
  p('co5', '🧶', 'conectivo', 'El núcleo del tendón casi no cambia',
    ['En el tendón adulto, la parte central apenas se renueva. El colágeno nuevo que genera el ejercicio aparece sobre todo en la periferia.',
      'Esto explica por qué los tendones y meniscos piden paciencia: los cambios existen, pero son lentos.',
      'La constancia durante meses es tu mejor tratamiento.'],
    'Mira cuántas semanas llevas en la Forja: cada una cuenta.', 'magn16');

  p('bi1', '🔓', 'biodisp', 'No es lo que comes, es lo que absorbes',
    ['La biodisponibilidad es la parte de un nutriente que tu cuerpo llega a aprovechar.',
      'Del hierro de la carne y el pescado (hierro hemo) se absorbe entre un 15 y un 35 %. Del de las legumbres y verduras (no hemo), entre un 2 y un 20 %.',
      'Las tablas te dicen lo que hay en el plato, no lo que llega a tu sangre.'],
    'Abre la ficha de las lentejas y mira su hierro.', 'monsen88');
  p('bi2', '🥬', 'biodisp', 'Las espinacas no son el calcio que crees',
    ['Las espinacas tienen bastante calcio en la tabla. Pero en un ensayo, de las espinacas se absorbió un 5 % del calcio y de la leche un 28 %.',
      'La culpa es del oxalato, que atrapa el calcio y no lo suelta.',
      'Por eso la app no cuenta las espinacas ni las acelgas como fuente de calcio.'],
    'Hoy, las espinacas por su ácido fólico; el calcio, de un yogur.', 'heaney88');
  p('bi3', '🥗', 'biodisp', 'La col rizada sí',
    ['Con el mismo método, de la col rizada se absorbió un 41 % del calcio, algo más incluso que de la leche.',
      'Las verduras de la familia de la col tienen poco oxalato: col rizada, brócoli, repollo.',
      'Las encuentras en Mercadona y Consum, frescas o congeladas.'],
    'Añade brócoli o col rizada a la lista de la compra.', 'heaney90');
  p('bi4', '🍋', 'biodisp', 'Dale un empujón al hierro de las lentejas',
    ['La vitamina C y un poco de carne o pescado en el mismo plato aumentan el hierro que absorbes de las legumbres.',
      'Los fitatos de los cereales y legumbres, y los polifenoles del té y el café, lo reducen.',
      'Truco: lentejas con pimiento o un chorrito de limón, y el café, mejor un rato después.'],
    'Esta semana, lentejas con pimiento rojo y una naranja de postre.', 'odsHierro');
  p('bi5', '🌰', 'biodisp', 'El lino, mejor molido',
    ['Las semillas de lino enteras pueden pasar por el intestino casi intactas.',
      'En un ensayo de 12 semanas, el omega‑3 vegetal (ALA) subió en la sangre al tomar lino molido o su aceite, pero no con la semilla entera.',
      'Muélelo en casa con un molinillo de café y guárdalo en la nevera.'],
    'Si compras lino, cómpralo molido o muélelo antes de tomarlo.', 'austria08');

  /* ---------- Lecciones nuevas (una por tomo que no tenía) ---------- */
  LS.LECCIONES.push(
    { id: 'a1', t: 'Fuerza: el mínimo que cuenta', e: '💪', p: ['El mayor salto de salud está en pasar de no hacer fuerza a hacer algo.', 'La OMS pide trabajar todos los grupos musculares grandes 2 o más días por semana.', 'Gomas, peso del cuerpo y mancuernas en casa funcionan.'],
      q: '¿Cuántos días de fuerza a la semana recomienda la OMS?', o: ['1 día', '2 o más días', 'Todos los días, obligatoriamente'], c: 1, x: 'Dos o más días, trabajando todos los grupos musculares grandes. No hace falta todo en el mismo día.' },
    { id: 'a2', t: 'Tendones con paciencia', e: '🪢', p: ['El músculo se adapta en semanas; el tendón, en meses o años.', 'La carga es la señal que fabrica colágeno, y el descanso deja que la balanza quede en positivo.', 'Comer colágeno sin cargar el tejido no da la orden de fabricarlo.'],
      q: '¿Qué se adapta más despacio a la carga?', o: ['El músculo', 'El tendón', 'Los dos igual'], c: 1, x: 'El tendón. Por eso conviene subir la carga poco a poco aunque el músculo pida más.' },
    { id: 'a3', t: 'La espalda quiere movimiento', e: '🧍', p: ['Las guías actuales recomiendan el ejercicio como primer tratamiento del dolor lumbar.', 'Muchas personas sin dolor tienen protrusiones en la resonancia: la imagen no lo explica todo.', 'Moverse con calma, dentro de la regla del dolor, ayuda más que el reposo.'],
      q: 'Para el dolor lumbar crónico, ¿qué se recomienda en primer lugar?', o: ['Reposo en cama', 'Ejercicio', 'Repetir la resonancia'], c: 1, x: 'El ejercicio. El reposo prolongado empeora la recuperación.' },
    { id: 'a4', t: 'El hueso se construye con carga', e: '🦴', p: ['El hueso es tejido vivo que se refuerza donde nota carga.', 'En hombres, la fuerza fue lo que más hueso construyó; caminar solo, poco.', 'La proteína no daña el hueso, y el calcio se aprovecha mejor de lácteos y coles que de espinacas.'],
      q: '¿Qué ejercicio fortaleció más el hueso en los ensayos con hombres?', o: ['Caminar', 'Entrenamiento de fuerza', 'Estiramientos'], c: 1, x: 'La fuerza, sola o con impacto. Como tú no puedes hacer impacto, la fuerza es tu herramienta.' },
    { id: 'a5', t: 'El fuego lento', e: '🔥', p: ['La inflamación de bajo grado es un fuego que no se apaga y se asocia a enfermedad cardiovascular.', 'Se mide con la proteína C reactiva (PCR).', 'La dieta mediterránea y el aceite de oliva la bajan en ensayos; la grasa abdominal la mantiene encendida.'],
      q: '¿Qué valor del análisis sirve para medir la inflamación de bajo grado?', o: ['La PCR', 'El LDL', 'La glucosa'], c: 0, x: 'La proteína C reactiva (PCR), sobre todo la ultrasensible.' },
    { id: 'a6', t: 'Lo que llega a la sangre', e: '🔓', p: ['Biodisponibilidad: la parte del nutriente que tu cuerpo aprovecha.', 'El hierro hemo (carne, pescado) se absorbe mucho mejor que el no hemo (vegetal).', 'La vitamina C ayuda al hierro vegetal; el oxalato estorba al calcio.'],
      q: '¿De dónde absorbes más calcio?', o: ['De las espinacas', 'De la leche', 'De los dos igual'], c: 1, x: 'De la leche, unas cinco veces más. El oxalato de las espinacas atrapa su calcio.' },
    { id: 'a7', t: 'Pasos que cuentan', e: '🥾', p: ['Los 10.000 pasos nacieron de una campaña publicitaria, no de un estudio.', 'Con unos 7.000 pasos al día ya se ve una gran reducción del riesgo.', 'El ritmo moderado es el que te deja hablar pero no cantar.'],
      q: '¿A partir de cuántos pasos al día se ve ya un gran beneficio?', o: ['10.000', 'Unos 7.000', '20.000'], c: 1, x: 'Unos 7.000, y desde 4.000 ya se notan beneficios.' },
    { id: 'a8', t: 'Dormir también es entrenar', e: '😴', p: ['Mientras duermes se reparan músculo y tendones y se ordena el apetito.', 'Un adulto necesita 7 horas o más.', 'Horarios regulares y pantallas fuera antes de dormir ayudan más que cualquier truco.'],
      q: '¿Cuántas horas de sueño necesita un adulto?', o: ['5 o 6', '7 o más', '10'], c: 1, x: '7 horas o más, con horarios lo más regulares posible.' },
    { id: 'a9', t: 'Alcohol: menos es mejor', e: '🍺', p: ['El alcohol aporta calorías vacías y empeora el sueño.', 'La OMS dice que no hay una cantidad de alcohol segura para la salud.', 'Cambiar la cerveza por una sin alcohol o agua con gas es el cambio más fácil.'],
      q: '¿Hay una cantidad de alcohol sin riesgo para la salud?', o: ['Sí, una cerveza al día', 'No, menos siempre es mejor', 'Solo si es vino'], c: 1, x: 'Según la OMS, ninguna cantidad es segura: cuanto menos, mejor.' },
    { id: 'a10', t: 'Cuidarse en familia', e: '💜', p: ['Los niños aprenden lo que ven hacer.', 'Los que ayudan a cocinar prueban más alimentos nuevos.', 'Hacer los cambios en compañía aumenta la probabilidad de mantenerlos.'],
      q: 'Los niños que ayudan a cocinar…', o: ['prueban más alimentos nuevos', 'comen menos verdura', 'no cambian nada'], c: 0, x: 'Prueban más alimentos nuevos. Y además es tiempo juntos.' }
  );

  /* ---------- Alas y tomos ---------- */
  LS.ALAS = {
    cuerpo: { n: 'Ala del Cuerpo', e: '🛡️', sec: 'forja', x: 'Músculo, columna, tendones y hueso: lo que sostiene la Forja.' },
    cocina: { n: 'Ala de la Cocina', e: '🍲', sec: 'cocina', x: 'Corazón, comida, sinergias y lo que de verdad llega a tu sangre.' },
    camino: { n: 'Ala del Camino', e: '🥾', sec: 'viaje', x: 'Caminar, dormir, beber menos y los hábitos que sostienen el viaje.' }
  };
  LS.SEC_ALA = { forja: 'cuerpo', cocina: 'cocina', nutri: 'cocina', viaje: 'camino' };
  const tomo = (o) => o;
  LS.TOMOS = [
    tomo({ id: 'musculo', ala: 'cuerpo', e: '💪', n: 'Músculo', c: '#b2502f', temas: ['musculo'], lecc: ['a1'],
      frase: 'El músculo es tu armadura y tu mejor medicina.', pesa: 'Hacer algo de fuerza, dos días por semana, sin falta.',
      ideas: [['salud', 'Hacer fuerza se asocia a menos mortalidad, enfermedad cardiovascular y diabetes.'], ['salud', 'Con 30-60 minutos a la semana se ve el mayor beneficio.'], ['salud', 'Gomas y peso del cuerpo funcionan igual de bien que el gimnasio.'], ['salud', 'La proteína ayuda, pero por encima de 1,6 g/kg ya no suma.'], ['salud', 'El músculo responde a cualquier edad, solo un poco más despacio.']],
      con: [['forjaVista', 'sesiones', '📋 Sesiones de la Forja'], ['irNutriPot', 'prot', '🎯 Recetas con más proteína']],
      mitos: [['La fuerza es para jóvenes o culturistas.', 'Es más importante cuanto mayor eres: frena la pérdida de músculo.'], ['Sin gimnasio no se gana músculo.', 'Gomas y peso corporal dan resultados parecidos.']],
      preg: ['¿Mi estatina puede darme dolor muscular al entrenar?', '¿Cuánta proteína al día me recomiendas?'] }),
    tomo({ id: 'columna', ala: 'cuerpo', e: '🧍', n: 'Columna', c: '#6b5b8a', temas: ['espalda'], lecc: ['a3'],
      frase: 'La espalda mejora moviéndose, no protegiéndose.', pesa: 'Ejercicio regular dentro de la regla del dolor.',
      ideas: [['salud', 'El ejercicio es el primer tratamiento del dolor lumbar crónico.'], ['salud', 'Muchas personas sin dolor tienen protrusiones en la resonancia.'], ['salud', 'El reposo prolongado empeora la recuperación.'], ['cons', 'Fuerza de tronco y glúteo protege el disco.'], ['inv', 'Ningún suplemento ha demostrado regenerar el disco.']],
      con: [['forjaVista', 'informe', '🩺 Informe para el fisio'], ['forjaVista', 'sesiones', '📋 Sesiones de espalda']],
      mitos: [['Con una protrusión no hay que moverse.', 'El movimiento controlado es parte del tratamiento.'], ['La resonancia explica tu dolor.', 'La imagen y el dolor a menudo no coinciden.']],
      preg: ['¿Qué movimientos debo evitar con mi protrusión?', '¿Cómo sé si un dolor es señal de parar?'] }),
    tomo({ id: 'conectivo', ala: 'cuerpo', e: '🪢', n: 'Tejido conectivo y rodilla', c: '#8a6d3b', temas: ['conectivo', 'rodilla'], lecc: ['a2'],
      frase: 'Tendones, ligamentos y meniscos: lentos, pero se adaptan.', pesa: 'Carga progresiva sin impacto y paciencia de meses.',
      ideas: [['salud', 'En el menisco degenerativo, el ejercicio iguala a la cirugía a los dos años.'], ['salud', 'La carga es la señal que fabrica colágeno.'], ['salud', 'Sin descanso suficiente, el tendón puede perder colágeno.'], ['salud', 'El tendón tarda meses en adaptarse; el músculo, semanas.'], ['inv', 'Gelatina con vitamina C antes de ejercitar: prometedor, sin probar en lesiones.']],
      con: [['forjaVista', 'sesiones', '🦵 Sesiones de rodilla'], ['irNutri', 'sinergias', '🧩 Sinergia gelatina + vitamina C']],
      mitos: [['Tomar colágeno arregla las articulaciones.', 'Sin carga no hay orden de fabricarlo; la evidencia es débil.'], ['Un menisco gastado siempre necesita cirugía.', 'El ejercicio supervisado da resultados parecidos.']],
      preg: ['¿Qué ejercicios de rodilla son seguros con mi menisco?', '¿Cuándo podría subir la carga en la pierna derecha?'] }),
    tomo({ id: 'hueso', ala: 'cuerpo', e: '🦴', n: 'Hueso', c: '#9a8f7a', temas: ['hueso'], lecc: ['a4'],
      frase: 'El hueso se renueva toda la vida y se refuerza donde nota carga.', pesa: 'La fuerza y la carga, antes que el calcio.',
      ideas: [['salud', 'La fuerza es lo que más hueso construye en hombres.'], ['salud', 'Caminar solo cambia poco la densidad ósea.'], ['salud', 'Más proteína se asocia a menos fracturas de cadera.'], ['abs', 'El calcio de lácteos y coles se absorbe mucho mejor que el de las espinacas.'], ['salud', 'Fuerza y equilibrio reducen caídas y fracturas.']],
      con: [['irNutriPot', 'ca', '🎯 Recetas con más calcio'], ['irNutriPot', 'vd', '☀️ Recetas con vitamina D']],
      mitos: [['La proteína roba calcio al hueso.', 'Los estudios grandes no lo confirman.'], ['El hueso es algo muerto que solo se desgasta.', 'Se renueva continuamente y responde a la carga.']],
      preg: ['¿Me miran la vitamina D en el próximo análisis?', '¿Necesito una densitometría a mi edad?'] }),
    tomo({ id: 'corazon', ala: 'cocina', e: '🫀', n: 'Corazón y colesterol', c: '#a33b3b', temas: ['colesterol'], lecc: ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l8', 'l11', 'l12', 'l14'],
      frase: 'El LDL se baja con la pastilla y se ayuda con el plato.', pesa: 'La pastilla, cambiar grasas saturadas por insaturadas y mucha fibra.',
      ideas: [['salud', 'Cambiar grasa saturada por insaturada reduce eventos cardiovasculares.'], ['salud', 'La avena y las legumbres bajan el LDL.'], ['salud', 'La dieta mediterránea con aceite de oliva redujo infartos en PREDIMED.'], ['salud', 'Los dolores musculares atribuidos a la estatina son menos frecuentes de lo que se cree.'], ['resta', 'El pomelo interactúa con algunas estatinas.']],
      con: [['irNutri', 'escudo', '🛡️ El escudo de la semana'], ['irCocina', 'recetas', '📖 Recetas']],
      mitos: [['El huevo dispara el colesterol.', 'Para la mayoría, su efecto es pequeño.'], ['Si como bien puedo dejar la pastilla.', 'Nunca sin hablarlo con tu médico.']],
      preg: ['¿Cuál es mi objetivo de LDL?', '¿Qué estatina tomo y me afecta el pomelo?'] }),
    tomo({ id: 'cocina', ala: 'cocina', e: '🍳', n: 'Cocina', c: '#c07a2c', temas: ['comida'], lecc: ['l7', 'l15'],
      frase: 'Cocinar bien es conservar lo bueno y no añadir lo malo.', pesa: 'Cocinar en casa con verdura, legumbre y aceite de oliva.',
      ideas: [['cons', 'Vapor y microondas conservan más vitaminas que hervir.'], ['abs', 'El sofrito con aceite libera más licopeno del tomate.'], ['salud', 'Menos de 5 g de sal al día.'], ['inv', 'Enfriar el arroz forma algo de almidón resistente.'], ['salud', 'Un batch bien enfriado y guardado es seguro 3-4 días.']],
      con: [['irNutriRet', 'otras', '🔥 Cocinar sin perder'], ['irCocina', 'batch', '🥘 Batch']],
      mitos: [['El microondas destruye los nutrientes.', 'Es de los métodos que más conservan.'], ['Recalentar el arroz es peligroso siempre.', 'Lo es si se deja horas a temperatura ambiente.']],
      preg: ['¿Puedo tomar sal con normalidad con mi tensión?'] }),
    tomo({ id: 'sinergias', ala: 'cocina', e: '🧩', n: 'Sinergias', c: '#3d7a6a', temas: ['sinergias'], lecc: ['l9'],
      frase: 'Algunos alimentos juntos suman más que por separado.', pesa: 'Distinguir lo demostrado de lo que solo suena bien.',
      ideas: [['comp', 'Legumbre y cereal se completan en proteína.'], ['abs', 'La vitamina C ayuda a absorber el hierro vegetal.'], ['abs', 'Las vitaminas A, D, E y K necesitan algo de grasa.'], ['resta', 'El café junto a las lentejas resta hierro.'], ['inv', 'Muchas «sinergias» de internet son solo de laboratorio.']],
      con: [['irNutri', 'sinergias', '🧩 Todas las sinergias'], ['irNutri', 'alimentos', '🥫 Fichas de alimentos']],
      mitos: [['Hay que combinar proteínas en la misma comida.', 'Basta con que estén a lo largo del día.']],
      preg: [] }),
    tomo({ id: 'biodisp', ala: 'cocina', e: '🔓', n: 'Biodisponibilidad', c: '#4f6d8f', temas: ['biodisp'], lecc: ['a6'],
      frase: 'Las tablas dicen lo que hay en el plato, no lo que llega a la sangre.', pesa: 'Hierro con vitamina C y el calcio de fuentes sin oxalato.',
      ideas: [['abs', 'El hierro hemo se absorbe mucho mejor que el vegetal.'], ['abs', 'Del calcio de las espinacas se absorbe un 5 %; del de la leche, un 28 %.'], ['abs', 'La col rizada y el brócoli sí dan calcio aprovechable.'], ['abs', 'El lino entero apenas se aprovecha: mejor molido.'], ['resta', 'Té y café junto a la comida reducen el hierro vegetal.']],
      con: [['irNutri', 'alimentos', '🥫 Fichas de alimentos'], ['irNutri', 'sinergias', '🧩 Sinergias de absorción']],
      mitos: [['Las espinacas son la mejor fuente de calcio y hierro.', 'Tienen mucho, pero se aprovecha poco.']],
      preg: ['¿Tengo el hierro bien en los análisis?'] }),
    tomo({ id: 'inflama', ala: 'cocina', e: '🔥', n: 'Inflamación', c: '#b5552b', temas: ['inflama'], lecc: ['a5'],
      frase: 'Un fuego lento que se apaga con el patrón de vida, no con un alimento.', pesa: 'Dieta mediterránea, menos grasa abdominal y moverse a diario.',
      ideas: [['salud', 'La dieta mediterránea baja la PCR en ensayos.'], ['salud', 'El aceite de oliva baja la PCR más que otras grasas.'], ['salud', 'La grasa abdominal mantiene la inflamación.'], ['inv', 'Muchos «superalimentos antiinflamatorios» no tienen ensayos.'], ['inv', 'Bajar un marcador no siempre significa menos enfermedad.']],
      con: [['irNutri', 'escudo', '🛡️ El escudo de la semana'], ['irNutriPot', 'o3', '🐟 Recetas con omega‑3']],
      mitos: [['Hay alimentos que «desinflaman» solos.', 'Lo que funciona es el patrón completo.']],
      preg: ['¿Tengo la PCR medida? ¿Está bien?'] }),
    tomo({ id: 'peso', ala: 'cocina', e: '⚖️', n: 'Peso', c: '#7a6a3a', temas: ['peso'], lecc: ['l13'],
      frase: 'Perder un 5-10 % ya cambia la salud.', pesa: 'La cintura por debajo de la mitad de tu altura, y conservar músculo.',
      ideas: [['salud', 'Perder un 5-10 % del peso mejora tensión, glucosa y lípidos.'], ['salud', 'Hacer fuerza mientras bajas de peso protege el músculo.'], ['salud', 'Más proteína al bajar de peso conserva músculo.'], ['salud', 'La cintura dice más que la báscula.'], ['comp', 'Las raciones con la mano y el peso facilitan sin contar calorías.']],
      con: [['irCocina', 'plato', '🍽️ Tu plato']],
      mitos: [['Hay que contar calorías para adelgazar.', 'El tipo de plato y las raciones pesan más.']],
      preg: ['¿Qué cintura me pones como objetivo?'] }),
    tomo({ id: 'caminar', ala: 'camino', e: '🥾', n: 'Caminar', c: '#4f7a3a', temas: ['caminar'], lecc: ['a7'],
      frase: 'Caminar es el ejercicio que nunca falla.', pesa: 'Unos 7.000 pasos al día, a ritmo de poder hablar pero no cantar.',
      ideas: [['salud', 'Unos 7.000 pasos al día ya reducen mucho el riesgo.'], ['salud', '150-300 minutos semanales de actividad moderada.'], ['salud', 'Un paseo corto tras comer suaviza el pico de azúcar.'], ['cons', 'La pendiente aumenta el esfuerzo sin impacto.']],
      con: [['viajeVista', 'rutas', '🧭 Otras aventuras']],
      mitos: [['Hay que llegar a 10.000 pasos.', 'Fue una campaña publicitaria.']],
      preg: [] }),
    tomo({ id: 'sueno', ala: 'camino', e: '😴', n: 'Sueño', c: '#3e4f7a', temas: ['sueno'], lecc: ['a8'],
      frase: 'Mientras duermes, el cuerpo repara lo que entrenaste.', pesa: '7 horas o más, con horarios regulares.',
      ideas: [['salud', 'Dormir poco se asocia a más hambre y más peso.'], ['salud', 'El descanso es cuando músculo y tendones se reparan.']],
      con: [], mitos: [], preg: ['¿Ronco o me paro al respirar? ¿Debería mirarlo?'] }),
    tomo({ id: 'cerveza', ala: 'camino', e: '🍺', n: 'Alcohol', c: '#a07a20', temas: ['cerveza'], lecc: ['a9'],
      frase: 'Cada cerveza que no tomas también suma.', pesa: 'Menos siempre es mejor.',
      ideas: [['salud', 'No hay una cantidad de alcohol segura.'], ['salud', 'El alcohol empeora el sueño y sube los triglicéridos.']],
      con: [], mitos: [['Una copa de vino al día protege el corazón.', 'Los estudios más recientes no lo sostienen.']], preg: [] }),
    tomo({ id: 'habitos', ala: 'camino', e: '🧠', n: 'Hábitos', c: '#5b6b4a', temas: ['habitos'], lecc: ['l10'],
      frase: 'Lo que repites cada día pesa más que lo que haces un día.', pesa: 'Pequeño, fácil y diario.',
      ideas: [['salud', 'Los hábitos ligados a un momento fijo se mantienen mejor.'], ['salud', 'Un mal día no rompe el camino.']],
      con: [], mitos: [], preg: [] }),
    tomo({ id: 'familia', ala: 'camino', e: '💜', n: 'Familia', c: '#7a4f7a', temas: ['familia'], lecc: ['a10'],
      frase: 'Lo que haces por ti también lo haces por ellas.', pesa: 'Hacerlo en compañía.',
      ideas: [['salud', 'Los niños aprenden lo que ven hacer.'], ['salud', 'Cocinar juntos ayuda a probar alimentos nuevos.']],
      con: [], mitos: [], preg: [] })
  ];
  LS.tomoPorId = id => LS.TOMOS.find(t => t.id === id);
  LS.tomoDeTema = tema => LS.TOMOS.find(t => t.temas.includes(tema));
  LS.refsTomo = t => LS.REFERENCIAS.filter(r => t.temas.includes(r.tema));
  LS.lecturasTomo = t => LS.LECTURAS.filter(l => t.temas.includes(l.tema));

  /* insignia del tipo de estudio, deducida del campo tipo */
  LS.INSIGNIAS = {
    guia: ['🏛️', 'Guía u organismo oficial'], meta: ['📚', 'Metaanálisis o revisión sistemática'], ensayo: ['🧪', 'Ensayo en personas'],
    obs: ['👥', 'Estudio observacional'], lab: ['🔬', 'Laboratorio'], datos: ['📊', 'Base de datos'], rev: ['📖', 'Revisión'], divul: ['🗞️', 'Divulgación']
  };
  LS.insignia = r => {
    const t = (r.tipo || '').toLowerCase();
    if (/metaan|sistem/.test(t)) return 'meta';
    if (/base de datos|tabla/.test(t)) return 'datos';
    if (/laborator/.test(t)) return 'lab';
    if (/ensayo|análisis de un ensayo/.test(t)) return 'ensayo';
    if (/cohort|observ/.test(t)) return 'obs';
    if (/guía|dictamen|opinión|informe|aviso|nota|protocolo|oficial|anexo/.test(t)) return 'guia';
    if (/divulg/.test(t)) return 'divul';
    return 'rev';
  };

  /* estado de un tomo: lecturas leídas, lecciones acertadas, sellado */
  LS.estadoTomo = (t, cfg) => {
    const L = LS.lecturasTomo(t), le = cfg.lecturas || {}, lc = cfg.lecciones || {};
    const nl = L.filter(x => le[x.id]).length, nc = t.lecc.filter(x => lc[x]).length;
    return { nl, tl: L.length, nc, tc: t.lecc.length, ok: nl === L.length && nc === t.lecc.length };
  };

  /* lectura del día con foco: si hay ala elegida, sale de sus tomos */
  const base = LS.lecturaDelDia;
  LS.lecturaDelDia = function (fecha, leidas, foco) {
    if (!foco || !LS.ALAS[foco]) return base(fecha, leidas);
    const temas = LS.TOMOS.filter(t => t.ala === foco).flatMap(t => t.temas);
    const P = L.filter(x => temas.includes(x.tema));
    const hoyMismo = P.find(x => leidas[x.id] === fecha); if (hoyMismo) return hoyMismo;
    const pend = P.filter(x => !leidas[x.id]);
    if (!pend.length) return base(fecha, leidas);
    return pend[Math.abs(Math.round(Date.parse(fecha) / 864e5)) % pend.length];
  };
})();
