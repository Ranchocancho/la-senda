/* La Senda · Archivo, fase 3: Sinergias, Caminar, Peso y la serie «12 semanas de espalda» */
(function () {
  const LS = window.LS;
  const R = (o) => LS.REFERENCIAS.push(o);

  /* ---------- Documentos ---------- */
  R({ id: 'young94', e: '🌱', tema: 'sinergias', t: 'Proteínas vegetales y nutrición humana', org: 'Young y Pellett, Am J Clin Nutr', año: 1994, tipo: 'Revisión', url: 'https://pubmed.ncbi.nlm.nih.gov/8172124/',
    res: 'Revisa la calidad de las proteínas de legumbres, cereales y otros vegetales frente a las necesidades humanas de aminoácidos.',
    claves: ['Las mezclas de proteínas vegetales pueden ser una fuente completa y equilibrada de aminoácidos.', 'Las legumbres van algo justas de metionina y los cereales de lisina: juntas se completan.', 'Termina con una lista de mitos sobre proteína vegetal, entre ellos el de tener que combinarlas en el mismo plato.'],
    para: 'Lentejas a mediodía y pan integral en la cena ya se completan; no hace falta mezclarlo todo en el mismo plato.', lim: 'Es una revisión de 1994, pero sus conclusiones siguen vigentes.' });
  R({ id: 'morck83', e: '☕', tema: 'sinergias', t: 'El café frena el hierro de la comida', org: 'Morck y col., Am J Clin Nutr', año: 1983, tipo: 'Ensayo con isótopos', url: 'https://pubmed.ncbi.nlm.nih.gov/6402915/',
    res: 'Midió cuánto hierro vegetal se absorbía de una comida con agua, café o té, y en qué momento del día hacía efecto el café.',
    claves: ['Una taza de café redujo un 39 % el hierro absorbido de una comida con hamburguesa; el té, un 64 %.', 'Cuanto más cargado el café, más frenaba el hierro.', 'Tomado 1 hora antes de comer no frenó nada; tomado 1 hora después, frenó igual que durante la comida.'],
    para: 'Si quieres café, mejor antes de comer que en la sobremesa de un plato de lentejas.', lim: 'Pocas personas y comidas de laboratorio.' });
  R({ id: 'hurrell99', e: '🫖', tema: 'sinergias', t: 'Infusiones, cacao y hierro', org: 'Hurrell, Reddy y Cook, British Journal of Nutrition', año: 1999, tipo: 'Ensayo con isótopos', url: 'https://pubmed.ncbi.nlm.nih.gov/10999016/',
    res: 'Comparó el efecto de distintas bebidas con polifenoles (té negro, infusiones, café, cacao) sobre el hierro de una comida de pan.',
    claves: ['Las bebidas con más polifenoles redujeron la absorción de hierro entre un 60 y un 90 %.', 'Las infusiones de hierbas (menta, tila, verbena) también frenan el hierro, no solo el té y el café.', 'Añadir leche al café o al té apenas cambió su efecto.'],
    para: 'La manzanilla o la menta después de la comida también cuentan: mejor un rato después.', lim: 'Medido con una comida simple de pan, no con un menú variado.' });
  R({ id: 'rossander79', e: '🍊', tema: 'sinergias', t: 'Lo que bebes con la comida cambia el hierro', org: 'Rossander, Hallberg y Björn-Rasmussen, Am J Clin Nutr', año: 1979, tipo: 'Ensayo con isótopos', url: 'https://pubmed.ncbi.nlm.nih.gov/6896705/',
    res: 'Probó distintas bebidas con la misma comida (hamburguesa, judías verdes y puré) y midió el hierro vegetal absorbido.',
    claves: ['El zumo de naranja aumentó la absorción de hierro un 85 %.', 'El té la redujo un 62 % y el café un 35 %.', 'La bebida que acompaña a la comida puede cambiar mucho el hierro que aprovechas.'],
    para: 'Una naranja de postre con las lentejas suma; mejor la fruta entera que el zumo.', lim: 'Estudio antiguo y con una comida concreta.' });
  R({ id: 'unlu05', e: '🥑', tema: 'sinergias', t: 'La grasa de la ensalada desbloquea sus colores', org: 'Unlu y col., Journal of Nutrition', año: 2005, tipo: 'Dos ensayos cruzados (11 personas cada uno)', url: 'https://pubmed.ncbi.nlm.nih.gov/15735074/',
    res: 'Sirvió ensalada y salsa de tomate con y sin aguacate o aceite de aguacate y midió los carotenoides en sangre.',
    claves: ['Añadir aguacate aumentó mucho la absorción de carotenoides (betacaroteno, licopeno, luteína).', 'El efecto se debe sobre todo a la grasa, no a algo especial del aguacate.', 'El aceite de aguacate funcionó igual que el aguacate entero.'],
    para: 'Una ensalada sin aceite desperdicia gran parte de sus colores: alíñala con aceite de oliva.', lim: 'Pocas personas y una sola comida.' });
  R({ id: 'vanhethof00', e: '🫒', tema: 'sinergias', t: 'Qué hace que se absorban los carotenoides', org: 'Van het Hof y col., Journal of Nutrition', año: 2000, tipo: 'Revisión', url: 'https://pubmed.ncbi.nlm.nih.gov/10702576/',
    res: 'Repasa qué factores de la comida cambian cuánto betacaroteno, licopeno y luteína aprovechamos.',
    claves: ['Del betacaroteno de una mezcla de verduras se absorbe poco, alrededor de un 14 %.', 'Basta poca grasa en la comida: unos 3-5 g, menos de una cucharada de aceite.', 'Triturar y cocinar las verduras también ayuda a liberarlos.'],
    para: 'No hace falta mucha grasa: un chorrito de aceite en la verdura es suficiente.', lim: 'Revisión de estudios variados; las cifras son aproximadas.' });
  R({ id: 'dawson15', e: '☀️', tema: 'sinergias', t: 'La vitamina D se absorbe mejor con grasa', org: 'Dawson-Hughes y col., J Acad Nutr Diet', año: 2015, tipo: 'Ensayo aleatorizado (50 personas)', url: 'https://pubmed.ncbi.nlm.nih.gov/25441954/',
    res: 'Dio la misma dosis de vitamina D3 con un desayuno sin grasa o con grasa, y midió cuánta llegaba a la sangre.',
    claves: ['Con la comida con grasa, la vitamina D en sangre fue un 32 % más alta.', 'Dio igual el tipo de grasa: lo importante era que hubiera algo.'],
    para: 'El pescado azul ya trae su propia grasa. Y si tu médico te pauta vitamina D, tómala con una comida, no en ayunas.', lim: 'Una sola dosis alta, en personas mayores; no mide el efecto a largo plazo.' });
  R({ id: 'tudorlocke18', e: '👣', tema: 'caminar', t: '¿Cuánto de rápido es «rápido»?', org: 'Tudor-Locke y col., British Journal of Sports Medicine', año: 2018, tipo: 'Revisión de 38 estudios', url: 'https://pubmed.ncbi.nlm.nih.gov/29858465/',
    res: 'Busca una forma sencilla de saber si caminas a ritmo moderado sin aparatos: contando pasos por minuto.',
    claves: ['Unos 100 pasos por minuto equivalen a intensidad moderada en adultos.', 'Hacia los 130 pasos por minuto empieza la intensidad vigorosa.', 'Se mide contando los pasos durante 1 minuto, o durante 15 segundos y multiplicando por 4.'],
    para: 'Cuenta tus pasos un minuto en el camino al trabajo: si pasas de 100, ese paseo cuenta como ejercicio.', lim: 'Varía con la altura y la forma física; es una referencia práctica, no exacta.' });
  R({ id: 'engeroff23', e: '🍽️', tema: 'caminar', t: 'Moverse antes o después de comer', org: 'Engeroff y col., Sports Medicine', año: 2023, tipo: 'Revisión sistemática y metaanálisis', url: 'https://pubmed.ncbi.nlm.nih.gov/36715875/',
    res: 'Compara el efecto sobre el azúcar en sangre de hacer ejercicio antes de comer, después de comer o no hacer nada.',
    claves: ['El ejercicio después de comer redujo la subida de azúcar frente a no moverse.', 'También funcionó mejor que el mismo ejercicio hecho antes de comer.', 'Cuanto antes tras la comida, mejor efecto.'],
    para: 'El paseo, después de comer o cenar, no antes.', lim: 'Mide la subida de azúcar de una comida, no la salud a largo plazo.' });
  R({ id: 'buffey22', e: '🧍', tema: 'caminar', t: 'Romper el tiempo sentado: de pie o caminando', org: 'Buffey y col., Sports Medicine', año: 2022, tipo: 'Revisión sistemática y metaanálisis (7 ensayos)', url: 'https://pubmed.ncbi.nlm.nih.gov/35147898/',
    res: 'Compara interrumpir largas horas sentado con ratos de pie o con paseos cortos y suaves.',
    claves: ['Levantarse a menudo ya bajó algo el azúcar tras las comidas frente a seguir sentado.', 'Caminar suave en esas pausas funcionó mejor que solo ponerse de pie.', 'Bastaron pausas cortas, de pocos minutos.'],
    para: 'Tus hechizos de bolsillo (levantarte cada 45 minutos) funcionan mejor si das unos pasos.', lim: 'Ensayos de un solo día, sobre todo con personas con sobrepeso.' });
  R({ id: 'hall19', e: '🍟', tema: 'peso', t: 'Los ultraprocesados hacen comer más', org: 'Hall y col., Cell Metabolism (NIH)', año: 2019, tipo: 'Ensayo aleatorizado en hospital (20 personas)', url: 'https://pubmed.ncbi.nlm.nih.gov/31105044/',
    res: 'Veinte adultos vivieron un mes en un hospital. Dos semanas comieron ultraprocesados y dos semanas comida sin procesar, a voluntad. Los menús tenían las mismas calorías, azúcar, grasa y fibra ofrecidas.',
    claves: ['Con ultraprocesados comieron unas 500 kcal más al día.', 'Ganaron casi 1 kg en dos semanas; con comida sin procesar perdieron casi 1 kg.', 'Con ultraprocesados comían más deprisa.'],
    para: 'No es solo cuánto azúcar o grasa lleva: la comida de verdad, cocinada, te sacia antes.', lim: 'Solo 20 personas y dos semanas, aunque en condiciones muy controladas.' });
  R({ id: 'ohkuma15', e: '🐇', tema: 'peso', t: 'Comer deprisa y peso', org: 'Ohkuma y col., International Journal of Obesity', año: 2015, tipo: 'Revisión sistemática y metaanálisis', url: 'https://pubmed.ncbi.nlm.nih.gov/26100137/',
    res: 'Junta los estudios que preguntaron a la gente lo rápido que comía y lo compararon con su peso.',
    claves: ['Quienes comían deprisa tenían más del doble de probabilidad de obesidad.', 'Faltan ensayos que prueben si comer más despacio ayuda a perder peso.'],
    para: 'Soltar el cubierto entre bocados es un truco barato que merece la pena probar.', lim: 'Estudios de asociación y con ritmo de comida autoinformado.' });
  R({ id: 'nwcr05', e: '🏅', tema: 'peso', t: 'Lo que hacen quienes no recuperan el peso', org: 'Wing y Phelan, Am J Clin Nutr (Registro Nacional de Control de Peso de EE. UU.)', año: 2005, tipo: 'Estudio de seguimiento de miles de personas', url: 'https://pubmed.ncbi.nlm.nih.gov/16002825/',
    res: 'Un registro de miles de personas que perdieron mucho peso y lo mantuvieron años. Se les pregunta qué hacen.',
    claves: ['Alrededor del 20 % de las personas con sobrepeso consigue perder un 10 % y mantenerlo al menos un año.', 'Los del registro perdieron de media 33 kg y los mantenían más de 5 años.', 'Se mueven cerca de una hora al día, desayunan, se pesan con regularidad y comen parecido entre semana y el fin de semana.'],
    para: 'Mantener es posible, y se parece mucho a lo que ya haces en La Senda.', lim: 'Son personas que se apuntaron por haberlo logrado: no prueba que esos hábitos sean la causa.' });
  R({ id: 'butryn07', e: '⚖️', tema: 'peso', t: 'Pesarse con constancia', org: 'Butryn y col., Obesity', año: 2007, tipo: 'Estudio de seguimiento (3.003 personas)', url: 'https://pubmed.ncbi.nlm.nih.gov/18198319/',
    res: 'Siguió durante un año a personas del registro que habían mantenido su pérdida de peso y miró cada cuánto se pesaban.',
    claves: ['Quienes dejaron de pesarse tan a menudo recuperaron de media 4 kg en un año.', 'Quienes mantuvieron o aumentaron la frecuencia recuperaron entre 1 y 2 kg.'],
    para: 'Una vez por semana, el mismo día y a la misma hora, es suficiente.', lim: 'Asociación, no prueba causa; pesarse no es para todo el mundo.' });
  R({ id: 'walkback24', e: '🚶', tema: 'espalda', t: 'WalkBack: caminar para que no vuelva', org: 'Pocovi y col., The Lancet', año: 2024, tipo: 'Ensayo aleatorizado (701 personas)', url: 'https://pubmed.ncbi.nlm.nih.gov/38908392/',
    res: 'Personas recién recuperadas de un episodio de dolor lumbar recibieron un plan de caminar individual y progresivo, con 6 sesiones de educación con fisioterapeuta en 6 meses, o nada.',
    claves: ['Con el plan de caminar, el dolor tardó de media 208 días en volver; sin él, 112.', 'El riesgo de recaída bajó un 28 %.', 'Era un programa barato, sencillo y seguro.'],
    para: 'Tu paseo diario no solo es para el corazón: es tu mejor seguro contra la próxima crisis de espalda.', lim: 'Las personas no tenían dolor en ese momento; no prueba que curar un dolor activo funcione igual.' });
  R({ id: 'restore23', e: '🧠', tema: 'espalda', t: 'RESTORE: entender el dolor y perderle el miedo', org: 'Kent y col., The Lancet', año: 2023, tipo: 'Ensayo aleatorizado (492 personas)', url: 'https://pubmed.ncbi.nlm.nih.gov/37146623/',
    res: 'Comparó la terapia funcional cognitiva (hasta 7 sesiones con fisioterapeuta en 12 semanas y un refuerzo a los 6 meses) con la atención habitual en dolor lumbar crónico.',
    claves: ['La terapia trabaja creencias, emociones y conductas que mantienen el dolor, y moverse con confianza.', 'Mejoró la capacidad para hacer cosas mucho más que la atención habitual, y se mantuvo al año.', 'En el seguimiento a 3 años las mejoras seguían en su mayor parte.'],
    para: 'Cómo piensas y sientes tu espalda forma parte del tratamiento, no es un adorno.', lim: 'Fisioterapeutas con formación específica; no se puede reproducir del todo en una app.' });
  R({ id: 'saraceni20', e: '📦', tema: 'espalda', t: '¿Doblar la espalda al levantar peso causa dolor?', org: 'Saraceni y col., JOSPT', año: 2020, tipo: 'Revisión sistemática y metaanálisis', url: 'https://doi.org/10.2519/jospt.2020.9218',
    res: 'Buscó si levantar peso con la espalda más doblada se asocia a tener o desarrollar dolor lumbar.',
    claves: ['No encontraron que doblar más la espalda al levantar fuera un factor de riesgo de dolor lumbar.', 'Las personas con dolor, de hecho, solían doblar algo menos la espalda.', 'La calidad de la evidencia era baja.'],
    para: 'No hay una única forma segura de agacharse. En una crisis de tu protrusión, manda lo que te diga tu fisio.', lim: 'Evidencia de baja calidad y en personas sin una hernia diagnosticada.' });
  R({ id: 'slater19', e: '🪑', tema: 'espalda', t: '«Siéntate recto»: es hora de revisarlo', org: 'Slater, O\'Sullivan y col., JOSPT', año: 2019, tipo: 'Artículo de expertos basado en revisiones', url: 'https://pubmed.ncbi.nlm.nih.gov/31366294/',
    res: 'Fisioterapeutas expertos en dolor de espalda revisan las creencias sobre la «postura correcta».',
    claves: ['No hay pruebas sólidas de que exista una única postura correcta.', 'La columna es robusta y se adapta a moverse y cargar en muchas posturas.', 'Estar sentado más de 30 minutos no es peligroso, aunque cambiar de postura y moverse ayuda.'],
    para: 'No vivas pendiente de sentarte perfecto: la mejor postura es la siguiente.', lim: 'Es un artículo de opinión experta, no un estudio nuevo.' });
  R({ id: 'lancetLBP18', e: '📘', tema: 'espalda', t: 'Prevención y tratamiento del dolor lumbar', org: 'Foster y col., The Lancet (serie sobre dolor lumbar)', año: 2018, tipo: 'Revisión de guías clínicas', url: 'https://pubmed.ncbi.nlm.nih.gov/29573872/',
    res: 'Treinta y un expertos de 12 países resumen qué recomiendan las guías y qué se hace mal en el mundo.',
    claves: ['Lo primero: educación, cuidarse uno mismo, volver a la actividad normal y ejercicio.', 'Prudencia con fármacos, pruebas de imagen y cirugía.', 'Se usan demasiado el reposo, los opioides, las infiltraciones y la cirugía.'],
    para: 'Lo que haces en la Forja y caminando es justo lo que recomiendan; las pastillas y pruebas, solo cuando tu médico lo vea necesario.', lim: 'Basado sobre todo en ensayos de países ricos.' });

  /* lecturas antiguas que ya hablaban de esto: enlazadas a su documento */
  const enlaza = (id, doc) => { const l = LS.LECTURAS.find(x => x.id === id), r = LS.refPorId(doc); if (l && r) { l.doc = doc; l.fuente = [`${r.org} (${r.año})`, r.url]; } };
  [['c2', 'engeroff23'], ['c3', 'tudorlocke18'], ['c12', 'buffey22'], ['e1', 'walkback24'], ['p5', 'ohkuma15'], ['e4', 'slater19'], ['e2', 'lancetLBP18']].forEach(([a, b]) => enlaza(a, b));
  /* matiz a «cómo coger peso» con la evidencia nueva */
  const e5 = LS.LECTURAS.find(x => x.id === 'e5');
  if (e5 && !e5.txt.some(t => t.includes('no es la única'))) e5.txt.push('Un matiz: la bisagra es una buena forma, pero no la única segura. Los estudios no encuentran que doblar la espalda al levantar cause dolor; lo que más protege es ir ganando fuerza y confianza poco a poco. Si tu protrusión está en crisis, haz caso a tu fisio.');

  /* ---------- Lecturas ---------- */
  const L = LS.LECTURAS;
  const p = (id, e, tema, t, txt, prueba, doc, extra) => { const r = doc && LS.refPorId(doc); L.push(Object.assign({ id, e, tema, t, txt, prueba, doc: r ? doc : undefined, fuente: r ? [`${r.org} (${r.año})`, r.url] : null }, extra || {})); };

  p('si1', '🫘', 'sinergias', 'Legumbre y cereal, sin agobios',
    ['Las legumbres van algo justas de un aminoácido (metionina) y los cereales de otro (lisina). Juntas forman una proteína completa.',
      'Pero no hace falta mezclarlas en el mismo plato: basta con que estén a lo largo del día.',
      'Garbanzos a mediodía y una tostada integral en la cena ya se completan.'],
    'Mira tu día de hoy: ¿hay legumbre y cereal en algún momento?', 'young94');
  p('si2', '☕', 'sinergias', 'El café de la sobremesa',
    ['Una taza de café con la comida redujo un 39 % el hierro vegetal absorbido; el té, un 64 %.',
      'Lo curioso es el horario: tomado una hora antes de comer, el café no frenó nada. Tomado una hora después, frenó igual que durante la comida.',
      'Así que, si te apetece café, mejor antes que en la sobremesa de un plato de lentejas.'],
    'El próximo día de legumbre, café antes de comer o bastante después.', 'morck83');
  p('si3', '🫖', 'sinergias', 'La manzanilla también cuenta',
    ['No solo el café y el té: las infusiones de menta, tila o verbena, y el cacao, también frenan el hierro vegetal, entre un 50 y un 90 %.',
      'Y echarle leche no lo arregla.',
      'Es un detalle que solo importa con comidas ricas en hierro vegetal: legumbres, espinacas, cereales.'],
    'Deja la infusión para media tarde los días de lentejas.', 'hurrell99');
  p('si4', '🍊', 'sinergias', 'Naranja de postre',
    ['En un experimento clásico, beber zumo de naranja con la comida aumentó un 85 % el hierro vegetal absorbido. El té lo redujo un 62 %.',
      'La vitamina C convierte el hierro de las legumbres en una forma que el intestino coge mejor.',
      'Mejor la fruta entera que el zumo: misma vitamina C, más fibra y menos azúcar libre.'],
    'Con las próximas lentejas, una naranja o unos kiwis de postre.', 'rossander79');
  p('si5', '🥗', 'sinergias', 'Una ensalada sin aceite se queda a medias',
    ['Los colores de la verdura (el naranja de la zanahoria, el rojo del tomate, el verde de las hojas) son carotenoides, y solo se absorben con algo de grasa.',
      'En un ensayo, añadir aguacate a una ensalada multiplicó la absorción de betacaroteno y luteína. La clave era la grasa, no el aguacate en sí.'],
    'Hoy, la ensalada con su chorrito de aceite de oliva.', 'unlu05');
  p('si6', '🥄', 'sinergias', 'No hace falta mucho aceite',
    ['Para absorber los carotenoides basta poca grasa: unos 3-5 g por comida, menos de una cucharada.',
      'Cortar, triturar y cocinar la verdura también ayuda a liberarlos. Por eso la crema de calabaza o el gazpacho aprovechan bien sus colores.'],
    'Prueba a medir con una cuchara el aceite de tu ensalada: probablemente baste con una.', 'vanhethof00');
  p('si7', '☀️', 'sinergias', 'La vitamina D quiere compañía',
    ['La vitamina D es liposoluble: se absorbe mejor con grasa. Con una comida que llevaba grasa, llegó un 32 % más a la sangre.',
      'El pescado azul ya viene con su grasa incorporada.',
      'Si algún día tu médico te pauta vitamina D, tómala con una comida, no en ayunas.'],
    'Esta semana, un plato de pescado azul: sardinas, caballa o salmón.', 'dawson15');
  p('si8', '🔍', 'sinergias', 'Sinergias de verdad y de marketing',
    ['Algunas combinaciones están bien demostradas en personas: vitamina C con hierro vegetal, grasa con verduras de colores, café lejos de las legumbres.',
      'Otras solo se han visto en laboratorio o en animales, y en internet se venden como «superpoderes».',
      'Por eso cada sinergia de la app lleva su etiqueta: 🔓 absorción demostrada, 🔬 en investigación.'],
    'Abre Nutrición › Sinergias y busca una con la etiqueta 🔬.', 'koel22');

  p('cw1', '⏱️', 'caminar', 'Cien pasos por minuto',
    ['¿Cómo saber si tu paseo cuenta como ejercicio sin aparatos? Cuenta tus pasos durante 15 segundos y multiplica por 4.',
      'Unos 100 pasos por minuto es ritmo moderado: el que cuenta para tus 150 minutos semanales.',
      'Hacia los 130 pasos por minuto ya es ritmo vigoroso.'],
    'Mañana, en el camino al trabajo, cuéntalos durante 15 segundos.', 'tudorlocke18');
  p('cw2', '🍽️', 'caminar', 'Después, mejor que antes',
    ['Un metaanálisis de 2023 comparó moverse antes de comer, después o nada. Después de comer fue lo que más suavizó la subida de azúcar, y mejor que el mismo ejercicio antes.',
      'Y cuanto antes tras la comida, mejor.'],
    'Hoy, 10 minutos caminando justo después de cenar.', 'engeroff23');
  p('cw3', '🧍', 'caminar', 'Levantarse ya cuenta; caminar, más',
    ['Al romper el tiempo sentado, ponerse de pie a menudo ya bajó algo el azúcar tras las comidas.',
      'Pero dar unos pasos suaves en esas pausas funcionó mejor que solo levantarse.'],
    'En tu próximo hechizo de bolsillo, camina hasta la ventana o la cocina.', 'buffey22');
  p('cw4', '🛡️', 'caminar', 'El paseo como seguro de espalda',
    ['En el ensayo WalkBack, con 701 personas, quienes siguieron un plan de caminar tardaron casi el doble en tener otra crisis de espalda: 208 días frente a 112.',
      'Siete de cada diez personas que se recuperan de un dolor lumbar tienen otro en el año siguiente. Caminar retrasa ese regreso.'],
    'Mira tu racha de días caminando: cada uno protege tu espalda.', 'walkback24');
  p('cw5', '🪜', 'caminar', 'Un plan que sube poco a poco',
    ['El plan de WalkBack era individual y progresivo: se empezaba con lo que cada uno podía y se iba subiendo semana a semana.',
      'Si un día la espalda protesta, no hace falta parar: camina más despacio, menos rato y más veces.'],
    'Si hoy te molesta la espalda, cambia un paseo de 30 minutos por tres de 10.', 'walkback24');
  p('cw6', '🏅', 'caminar', 'La hora de los que mantienen',
    ['Las personas que pierden mucho peso y no lo recuperan suelen moverse cerca de una hora al día.',
      'No hace falta que sea seguida ni intensa: tu camino al trabajo, la cinta y los paseos suman.'],
    'Suma hoy todos tus ratos caminando: ¿cuánto te falta para la hora?', 'nwcr05');

  p('pw1', '🍟', 'peso', 'Lo ultraprocesado te pide más',
    ['En un ensayo en hospital, 20 adultos comieron dos semanas ultraprocesados y dos semanas comida sin procesar, a voluntad.',
      'Con ultraprocesados comieron unas 500 kcal más al día y ganaron casi 1 kg. Con comida de verdad perdieron casi 1 kg.',
      'Y eso que los menús ofrecían las mismas calorías, azúcar, grasa y fibra.'],
    'Cambia hoy un ultraprocesado (galletas, snack, bollo) por fruta o un puñado de frutos secos.', 'hall19');
  p('pw2', '🐇', 'peso', 'Comer deprisa',
    ['En el mismo ensayo, la gente comía más deprisa los ultraprocesados.',
      'Y en los estudios de población, quienes comen rápido tienen más del doble de probabilidad de obesidad.',
      'La señal de saciedad tarda en llegar: si comes deprisa, llega cuando ya has terminado.'],
    'En la comida de hoy, suelta el cubierto entre bocado y bocado.', 'ohkuma15');
  p('pw3', '📊', 'peso', 'Sí se puede mantener',
    ['Se dice que casi nadie mantiene el peso perdido, pero los datos dicen otra cosa: alrededor de 1 de cada 5 personas consigue perder un 10 % y mantenerlo al menos un año.',
      'En el registro estadounidense de quienes lo han logrado, la media perdió 33 kg y los mantenía más de 5 años.'],
    'Escribe por qué quieres mantenerlo: te servirá en los días de cuesta.', 'nwcr05');
  p('pw4', '🗝️', 'peso', 'Los cuatro hábitos de quienes no recuperan',
    ['Las personas que mantienen su pérdida de peso comparten cuatro costumbres: se mueven cerca de una hora al día, desayunan, se pesan con regularidad y comen parecido entre semana y el fin de semana.',
      'No prueba que sean la causa, pero se parecen mucho a lo que ya entrenas en La Senda.'],
    '¿Cuál de las cuatro te cuesta más? Elige esa para la próxima semana.', 'nwcr05');
  p('pw5', '⚖️', 'peso', 'Pesarse, pero con calma',
    ['Quienes dejaron de pesarse tan a menudo recuperaron de media unos 4 kg en un año; quienes siguieron igual, entre 1 y 2.',
      'No hace falta pesarse a diario: una vez por semana, el mismo día, en ayunas y con la misma ropa, da información sin agobiar.'],
    'Elige tu día de báscula, por ejemplo el lunes al levantarte.', 'butryn07');
  p('pw6', '📅', 'peso', 'El fin de semana también es semana',
    ['Una de las costumbres de quienes mantienen el peso es comer de forma parecida entre semana y el fin de semana.',
      'No significa no disfrutar: significa que el sábado no sea un «todo vale» que deshace lo de la semana.'],
    'Este sábado, planea tu comida libre y deja el resto como un día normal.', 'nwcr05');
  p('pw7', '🍳', 'peso', 'Cocinar es tu ventaja',
    ['El ensayo de los ultraprocesados apunta a algo práctico: la comida cocinada en casa con ingredientes de verdad sacia antes y se come más despacio.',
      'Tu batch del domingo no solo ahorra tiempo: es tu mejor estrategia de peso.'],
    'Este domingo, cocina el batch completo.', 'hall19');

  /* ---------- Serie por entregas: 12 semanas de espalda ---------- */
  LS.SERIES = { esp12: { n: '12 semanas de espalda', e: '📅', x: 'Una entrega cada semana: un pequeño curso para entender tu espalda y perderle el miedo, al ritmo de la Forja.' } };
  const s = (k, e, t, txt, prueba, doc) => p('s12_' + k, e, 'espalda', `Semana ${k}: ${t}`, txt, prueba, doc, { serie: 'esp12', n: k });
  s(1, '🧱', 'Tu espalda es fuerte',
    ['Empezamos por lo más importante: la columna es una estructura robusta, hecha para moverse y cargar en muchas posturas.',
      'La mayoría del dolor lumbar no se debe a una lesión grave ni a un hueso «fuera de sitio».',
      'Durante estas 12 semanas vas a aprender a confiar en ella otra vez.'],
    'Escribe en una frase qué te da más miedo de tu espalda. Lo revisaremos en la semana 12.', 'slater19');
  s(2, '🖼️', 'La imagen no es el dolor',
    ['Tu resonancia muestra una protrusión. Pero la degeneración del disco aparece en el 37 % de las personas de 20 años sin dolor y en el 96 % de las de 80.',
      'Son como las canas de la columna. La imagen ayuda al médico, pero no explica por sí sola cuánto te duele.'],
    'Lee el documento de las resonancias en personas sin dolor.', 'resonancia');
  s(3, '🏃', 'Moverse es el tratamiento',
    ['La revisión más grande, con 249 ensayos, encontró que el ejercicio reduce el dolor lumbar crónico y mejora lo que puedes hacer.',
      'Y no hay un ejercicio mágico: fuerza, pilates, caminar o estirar, todos ayudan. El mejor es el que haces.'],
    'Esta semana, dos sesiones de espalda de la Forja.', 'cochrane21');
  s(4, '🚶', 'Caminar, tu medicina diaria',
    ['En el ensayo WalkBack, caminar con un plan progresivo casi duplicó el tiempo hasta la siguiente crisis de espalda: 208 días frente a 112.',
      'Es barato, seguro y lo puedes hacer cada día.'],
    'Llega a tu meta de pasos cinco días esta semana.', 'walkback24');
  s(5, '🪑', 'No hay una postura correcta',
    ['No hay pruebas de que exista una única forma correcta de sentarse o estar de pie.',
      'Estar sentado más de 30 minutos no es peligroso, aunque cambiar de postura y moverse ayuda.',
      'La mejor postura es la siguiente.'],
    'Hoy, cada vez que te des cuenta de tu postura, cámbiala sin juzgarla.', 'slater19');
  s(6, '📦', 'Agacharse sin miedo',
    ['Durante años se ha dicho que doblar la espalda al levantar peso causa dolor. Los estudios no lo encuentran: las personas con dolor incluso la doblaban menos.',
      'Lo que más protege es ir ganando fuerza y confianza poco a poco.',
      'Con tu protrusión, en los días de crisis manda lo que diga tu fisio. En los buenos, muévete con naturalidad.'],
    'Coge algo ligero del suelo con calma, sin forzar la postura.', 'saraceni20');
  s(7, '🧠', 'El miedo también duele',
    ['En el ensayo RESTORE, trabajar las creencias, el miedo y la forma de moverse mejoró mucho más que la atención habitual, y la mejora seguía a los 3 años.',
      'Cuando temes que algo te dañe, el cuerpo se protege: se tensa, se mueve rígido y el dolor sube. Entenderlo es parte del tratamiento.'],
    'Elige un movimiento que evitas por miedo y pruébalo muy suave.', 'restore23');
  s(8, '🌧️', 'Tu plan para un mal día',
    ['Las crisis llegan. Lo que recomiendan las guías es seguir activo en lo posible y evitar el reposo en cama.',
      'Ten un plan escrito: paseos cortos y frecuentes, los movimientos suaves que te alivian, calor si te ayuda, y hablar con tu médico si dura o aparecen señales de alarma.'],
    'Escribe tu plan para un mal día en tres líneas.', 'lancetLBP18');
  s(9, '🛡️', 'La fuerza que te sostiene',
    ['Los protocolos de hospital para la protrusión trabajan la fuerza del tronco y las piernas, en posturas cómodas, subiendo poco a poco.',
      'No es para tener «un core de acero», sino para que tu cuerpo reparta mejor la carga.'],
    'Esta semana, añade una serie más a un ejercicio de tronco.', 'mgh-disco');
  s(10, '🔄', 'Moverse a menudo, no perfecto',
    ['Más que buscar el movimiento perfecto, lo que ayuda es moverse muchas veces al día.',
      'Tus hechizos de bolsillo (levantarte cada 45 minutos y dar unos pasos) son pequeñas dosis de tratamiento.'],
    'Hoy, todos los hechizos de bolsillo.', 'buffey22');
  s(11, '📆', 'Si vuelve, no empiezas de cero',
    ['Siete de cada diez personas que se recuperan de un dolor lumbar tienen otro en el año siguiente. Es normal y no significa que hayas fracasado.',
      'Lo que has aprendido sigue ahí: caminar, la fuerza y tu plan para un mal día acortan las crisis.'],
    'Revisa tu plan para un mal día y añade algo que hayas aprendido.', 'walkback24');
  s(12, '🧭', 'Tú al mando',
    ['Las guías y los mejores ensayos coinciden: lo que más funciona a largo plazo es que la persona entienda su dolor y lo gestione ella misma, con ejercicio y actividad.',
      'Han pasado 12 semanas. Vuelve a la frase que escribiste en la primera: ¿sigue igual de grande ese miedo?'],
    'Relee tu frase de la semana 1 y escribe cómo la ves ahora.', 'restore23');

  /* las entregas de la serie no entran en la lectura del día ni para sellar el tomo */
  LS.lecturasTomo = t => LS.LECTURAS.filter(l => t.temas.includes(l.tema) && !l.serie);
  LS.serieDisponibles = (cfg, H) => {
    const ini = cfg.serieEsp; if (!ini) return 0;
    return Math.min(12, Math.floor((Date.parse(H) - Date.parse(ini)) / (7 * 864e5)) + 1);
  };
  LS.lecturaDelDia = function (fecha, leidas, foco) {
    let P = L.filter(x => !x.serie);
    if (foco && LS.ALAS[foco]) { const temas = LS.TOMOS.filter(t => t.ala === foco).flatMap(t => t.temas); const F = P.filter(x => temas.includes(x.tema)); if (F.some(x => !leidas[x.id] || leidas[x.id] === fecha)) P = F; }
    const n = P.length, base = Math.abs(Math.round(Date.parse(fecha) / 864e5)) % n, paso = n % 7 === 0 ? 1 : 7;
    for (let k = 0; k < n; k++) { const x = P[(base + k * paso) % n]; if (!leidas[x.id] || leidas[x.id] === fecha) return x; }
    return P[base];
  };

  /* ---------- Tomos ---------- */
  const T = id => LS.tomoPorId(id);
  T('columna').serie = 'esp12';
  T('columna').ideas.push(['salud', 'Caminar con un plan progresivo casi duplicó el tiempo hasta la siguiente crisis.'], ['salud', 'No existe una única postura correcta: la mejor es la siguiente.']);
  T('columna').mitos.push(['Hay que levantar peso siempre con la espalda recta.', 'Los estudios no encuentran que doblarla cause dolor; en crisis, sigue a tu fisio.'], ['Sentarse encorvado daña la espalda.', 'No hay pruebas sólidas de una postura correcta.']);
  Object.assign(T('sinergias'), {
    ideas: [['comp', 'Legumbre y cereal se completan a lo largo del día, no hace falta en el mismo plato.'], ['abs', 'La vitamina C (naranja, pimiento, kiwi) ayuda mucho al hierro vegetal.'], ['resta', 'Café, té e infusiones con la comida frenan el hierro vegetal.'], ['abs', 'Las verduras de colores necesitan algo de grasa: basta una cucharada de aceite.'], ['abs', 'La vitamina D se absorbe mejor con una comida con grasa.'], ['inv', 'Muchas «sinergias» de internet son solo de laboratorio.']],
    mitos: [['Hay que combinar proteínas en la misma comida.', 'Basta con que estén a lo largo del día.'], ['Con leche, el café ya no frena el hierro.', 'La leche apenas cambia su efecto.'], ['Una ensalada sin aceite es más sana.', 'Sin grasa se pierden gran parte de sus carotenoides.']],
    con: [['irNutri', 'sinergias', '🧩 Todas las sinergias'], ['irNutri', 'alimentos', '🥫 Fichas de alimentos']]
  });
  Object.assign(T('peso'), {
    ideas: T('peso').ideas.concat([['salud', 'Con ultraprocesados se comen unas 500 kcal más al día sin darse cuenta.'], ['salud', 'Quienes mantienen el peso se mueven, desayunan, se pesan y no cambian de dieta el fin de semana.']]),
    mitos: T('peso').mitos.concat([['Casi nadie mantiene el peso perdido.', 'Alrededor de 1 de cada 5 lo consigue, y hay hábitos que ayudan.']])
  });
  Object.assign(T('caminar'), {
    ideas: T('caminar').ideas.concat([['salud', 'Unos 100 pasos por minuto es ritmo moderado.'], ['salud', 'Caminar después de comer suaviza el azúcar más que hacerlo antes.'], ['salud', 'Caminar con un plan progresivo protege la espalda de nuevas crisis.']])
  });
})();
