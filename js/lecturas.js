/* La Senda · lecturas del día: píldoras de 1 minuto pensadas para papá */
window.LS = window.LS || {};

(function () {
  const LS = window.LS;
  const L = [];
  const p = (id, e, tema, t, txt, prueba, fuente) => L.push({ id, e, tema, t, txt, prueba, fuente });

  LS.TEMAS_LECTURA = { caminar: '🥾 Caminar', espalda: '🧍 Espalda', colesterol: '🫀 Colesterol y corazón', peso: '⚖️ Peso', cerveza: '🍺 Alcohol', habitos: '🧠 Hábitos', sueno: '😴 Sueño', comida: '🥦 Comida', familia: '💜 Familia' };

  /* ---------------- Caminar ---------------- */
  p('c1', '👣', 'caminar', 'El número mágico ya no es 10.000',
    ['Los 10.000 pasos nacieron de una campaña publicitaria japonesa de los años 60, no de un estudio.',
      'Un gran análisis de 2025 con más de 160.000 personas encontró que unos 7.000 pasos al día se asocian a un 47 % menos de mortalidad que 2.000 pasos. Y desde unos 4.000 ya se notan beneficios.',
      'Tu camino al trabajo más un rato de cinta ya te pone en esa zona.'],
    'Mira cuántos pasos llevas a media tarde y calcula cuántos te faltan para 7.000.',
    ['Xataka sobre The Lancet Public Health (2025)', 'https://www.xataka.com/medicina-y-salud/olvidate-10-000-pasos-ciencia-tiene-nuevo-numero-magico-regla-oro-como-darlos']);
  p('c2', '🍽️', 'caminar', 'El paseo de después de comer',
    ['Al comer, el azúcar en sangre sube durante la hora siguiente. Los músculos que trabajan lo usan como combustible.',
      'Un metaanálisis de 2022 vio que incluso 2-5 minutos de paseo suave después de comer suavizan ese pico de azúcar e insulina. Solo ponerse de pie ya ayuda un poco, pero caminar ayuda más.',
      'Es una costumbre muy mediterránea: el paseo de sobremesa.'],
    'Después de la cena de hoy, 5-10 minutos de cinta suave o un paseo con Lorena y las niñas.');
  p('c3', '🗣️', 'caminar', '¿A qué ritmo camino?',
    ['El truco más sencillo es la prueba del habla. Si puedes cantar, vas suave. Si puedes hablar pero no cantar, vas a ritmo moderado: el que más beneficios da al corazón. Si solo puedes decir palabras sueltas, vas intenso.',
      'La recomendación general para adultos es de 150 a 300 minutos a la semana de actividad moderada: unos 30-40 minutos al día.'],
    'En la cinta, busca la velocidad a la que puedes hablar pero no cantar. Apúntala: es tu ritmo moderado.');
  p('c4', '⛰️', 'caminar', 'El truco de la pendiente',
    ['Subir la inclinación de la cinta un 2-5 % aumenta bastante el esfuerzo del corazón y de los glúteos sin necesidad de correr.',
      'Caminar en pendiente tiene mucho menos impacto en las articulaciones que correr, y para alguien con la espalda delicada es una gran opción.',
      'Empieza con un 1-2 % y sube poco a poco. No te agarres a la barra: si necesitas agarrarte, baja la pendiente.'],
    'Hoy haz 5 minutos de tu paseo en cinta con un 3 % de pendiente.');
  p('c5', '🚶', 'caminar', 'Lo que cuenta sin que lo notes',
    ['Los científicos llaman NEAT a toda la actividad que no es ejercicio: andar al trabajo, subir escaleras, jugar con tus hijas, tender la ropa.',
      'Entre dos personas parecidas, el NEAT puede suponer cientos de calorías de diferencia al día.',
      'Tu camino al trabajo es NEAT de oro: no te cuesta fuerza de voluntad porque ya forma parte de tu día.'],
    'Hoy usa las escaleras en lugar del ascensor siempre que puedas.');
  p('c6', '🦶', 'caminar', 'Postura al caminar',
    ['Mirada al frente (no al móvil), hombros relajados y hacia atrás, brazos balanceándose de forma natural y pasos cómodos, no demasiado largos.',
      'Apoya primero el talón y rueda hacia la punta. El abdomen, ligeramente activo, como si te subieras la cremallera de un pantalón ajustado.',
      'Una buena postura al caminar es, en sí misma, ejercicio para la espalda.'],
    'En tu camino al trabajo, revisa la postura cada vez que pares en un semáforo.');
  p('c7', '👟', 'caminar', 'Las zapatillas importan',
    ['Si vas a caminar mucho, un calzado con buena amortiguación y que se adapte a tu pie reduce molestias en rodillas y espalda.',
      'Las zapatillas pierden amortiguación con el uso: a partir de unos 600-800 km conviene revisarlas.',
      'Con la app sabrás exactamente cuándo llegas a esa cifra.'],
    'Mira el estado de las suelas de las zapatillas con las que caminas.');
  p('c8', '🧠', 'caminar', 'Caminar también es para la cabeza',
    ['La actividad física regular reduce síntomas de ansiedad y depresión y mejora el sueño.',
      'Caminar al aire libre, con luz natural por la mañana, además ayuda a regular el reloj interno.',
      'Muchas personas cuentan que sus mejores ideas les llegan caminando. No es casualidad: el movimiento suave y repetitivo deja divagar a la mente.'],
    'Hoy camina 10 minutos sin auriculares y fíjate en cómo te sientes al terminar.');

  /* ---------------- Espalda ---------------- */
  p('e1', '🚶', 'espalda', 'Caminar protege tu espalda (lo dice un ensayo de 2024)',
    ['En el estudio WalkBack, publicado en The Lancet en 2024, siguieron a 701 adultos que acababan de recuperarse de un episodio de dolor lumbar.',
      'La mitad hizo un programa de caminar progresivo con algunas sesiones de fisioterapia y educación. Ese grupo tardó una mediana de 208 días en volver a tener dolor, frente a 112 días del grupo sin programa: casi el doble.',
      'Es decir: lo que estás haciendo cada día con la cinta y el camino al trabajo es, literalmente, un tratamiento preventivo.'],
    'Hoy, si notas la espalda cargada, en vez de quedarte quieto da un paseo suave de 10 minutos.',
    ['Pocovi et al., The Lancet (2024)', 'https://pubmed.ncbi.nlm.nih.gov/38908392/']);
  p('e2', '🛏️', 'espalda', 'El reposo ya no es el tratamiento',
    ['Hace décadas, ante un dolor de espalda se recomendaba cama. Hoy se sabe que en el dolor lumbar común mantenerse activo, dentro de lo tolerable, ayuda a recuperarse antes.',
      'El reposo prolongado debilita la musculatura que sujeta la columna.',
      'Excepción: si hay señales de alarma (dolor que baja por la pierna con hormigueo o pérdida de fuerza, o dolor nocturno que no cede), hay que consultar.'],
    'Si hoy te duele, prueba la sesión de Movilidad de la Forja en lugar de no hacer nada.');
  p('e3', '🧱', 'espalda', 'Por qué los «tres grandes» de McGill',
    ['Stuart McGill, investigador de la columna, eligió tres ejercicios (curl-up, plancha lateral y bird-dog) porque activan mucho el tronco con poca compresión de los discos.',
      'La idea no es tener abdominales marcados, sino un tronco que aguante la columna en su sitio durante horas: resistencia, no fuerza máxima.',
      'Por eso se hacen en series cortas de unos segundos y se para antes de que la técnica se rompa.'],
    'Haz el Botón de 10 minutos y fíjate en mantener la cadera quieta en el bird-dog.');
  p('e4', '🪑', 'espalda', 'Estar sentado mucho rato',
    ['Pasar horas sentado sin moverse carga la zona lumbar y debilita glúteos.',
      'No hace falta una silla perfecta: la mejor postura es la siguiente. Cambiar de postura y levantarse cada 30-60 minutos marca la diferencia.',
      'Un vaso de agua en la mesa es un buen truco: te obliga a levantarte a rellenarlo.'],
    'Hoy pon una alarma cada hora en el trabajo: levántate y camina 2 minutos.');
  p('e5', '📦', 'espalda', 'Cómo coger peso sin hacerte daño',
    ['Acércate al objeto, separa los pies, dobla caderas y rodillas, espalda recta y abdomen firme. Sube empujando con las piernas.',
      'Es exactamente el movimiento que entrenas con la bisagra de cadera y la sentadilla goblet de la Forja.',
      'Evita girar el tronco con el peso en las manos: gira con los pies.'],
    'Cuando cojas a Mar o a Lucía en brazos, o la compra, hazlo con la bisagra.');
  p('e6', '🧠', 'espalda', 'Dolor no siempre es daño',
    ['En el dolor de espalda común, la intensidad del dolor no indica cuánto daño hay. El sistema nervioso puede ponerse en modo alarma y doler aunque los tejidos estén bien.',
      'El miedo al movimiento hace que nos movamos menos, nos debilitemos y nos duela más. Moverse de forma gradual rompe ese círculo.',
      'Muchas resonancias de personas sin ningún dolor muestran discos desgastados: es parte normal de envejecer.'],
    'Hoy, si tienes una molestia, puntúala del 0 al 10 antes y después de caminar.');
  p('e7', '😴', 'espalda', 'Dormir mejor con la espalda delicada',
    ['De lado con un cojín entre las rodillas, o boca arriba con un cojín bajo las rodillas, son posturas que suelen aliviar la zona lumbar.',
      'Boca abajo suele forzar la curva lumbar y el cuello.',
      'Para levantarte, gírate de lado y empújate con los brazos: menos tirón en la espalda.'],
    'Esta noche prueba a dormir con un cojín entre las rodillas.');
  p('e8', '⚖️', 'espalda', 'El peso y la espalda',
    ['Más peso, sobre todo en la barriga, adelanta el centro de gravedad y aumenta la carga sobre la zona lumbar.',
      'Perder unos kilos, fortalecer el tronco y caminar se refuerzan entre sí: cuanto mejor está la espalda, más fácil es moverse, y cuanto más te mueves, mejor está la espalda.'],
    'Apunta hoy cómo está tu espalda en la app: en unas semanas verás tu evolución.');

  /* ---------------- Colesterol y corazón ---------------- */
  p('k1', '💊', 'colesterol', 'Tu pastilla y tus hábitos suman',
    ['La medicación para el colesterol baja el LDL por un camino (sobre todo, que el hígado fabrique menos). La comida, el ejercicio y bajar de peso actúan por otros.',
      'Por eso se suman: no se sustituyen. Mejorar hábitos no es motivo para dejar la pastilla por tu cuenta; si los números mejoran mucho, eso lo decide tu médico.',
      'Y el ejercicio aporta beneficios para el corazón que ninguna pastilla da: tensión, forma física, ánimo, sueño.'],
    'Hoy toma la pastilla como siempre y suma una ración de legumbre: los dos juntos.');
  p('k2', '🥚', 'colesterol', 'El mito del huevo',
    ['Durante años se limitaron los huevos por su colesterol. Hoy se sabe que, en la mayoría de personas, el colesterol de los alimentos influye mucho menos en el de la sangre que las grasas saturadas.',
      'La AESAN incluye el huevo como buena fuente de proteína en las recomendaciones para la población española.',
      'Lo que suele acompañar al huevo (bacon, embutido, fritos, pan blanco) suele ser más problema que el propio huevo.'],
    'Prueba hoy un revuelto de champiñones y espinacas del recetario.');
  p('k3', '🫒', 'colesterol', 'El estudio español que cambió la dieta del mundo',
    ['PREDIMED es un gran ensayo hecho en España con miles de personas con riesgo cardiovascular. Compararon una dieta mediterránea con aceite de oliva virgen extra o frutos secos frente a una dieta baja en grasa.',
      'Los grupos mediterráneos tuvieron en torno a un 30 % menos de infartos, ictus y muertes cardiovasculares.',
      'La clave no fue comer menos grasa, sino comer la grasa buena.'],
    'Hoy cambia cualquier mantequilla o margarina por un chorrito de aceite de oliva virgen extra.');
  p('k4', '🌰', 'colesterol', 'Un puñado de nueces',
    ['Los frutos secos aportan grasas insaturadas, fibra, esteroles vegetales y omega-3 vegetal (las nueces, sobre todo).',
      'Comerlos con regularidad se asocia a menos enfermedad cardiovascular. La ración es un puñado: 20-30 g, naturales o tostados, sin sal.',
      'Ojo: son muy calóricos, así que el puñado sustituye a otro picoteo, no se suma.'],
    'Hoy, a media tarde, un puñado de nueces en lugar de galletas.');
  p('k5', '📉', 'colesterol', 'Cuánto baja el colesterol cada cosa',
    ['Cada cambio por separado baja el LDL un poco: la fibra soluble de la avena, las legumbres, los frutos secos, cambiar grasas saturadas por aceite de oliva, perder peso…',
      'Combinados, la llamada dieta «Portfolio» (fibra soluble, proteína de soja y legumbres, frutos secos y esteroles vegetales) consiguió en algunos ensayos bajadas del LDL de hasta un 20-30 %.',
      'Lo importante es la suma de muchas cosas pequeñas.'],
    'Cuenta hoy cuántos de estos haces: avena, legumbre, frutos secos, aceite de oliva.');
  p('k6', '🫀', 'colesterol', 'Lo que sí puedes cambiar',
    ['La mayoría de los factores de riesgo cardiovascular se pueden modificar: tensión, colesterol, azúcar, peso, tabaco, alcohol, sedentarismo, estrés.',
      'Tú ya estás trabajando sobre varios a la vez: caminas, comes mejor, has dejado la cerveza y tomas tu medicación.',
      'El miedo es una alarma útil, pero el motor de cada día es mejor que sea otro: llegar a Rivendel, vencer al jefe de la semana, ver la cara de Lucía y Mar.'],
    'Escribe en tu nota de hoy un motivo para cuidarte que no sea el miedo.');
  p('k7', '🩸', 'colesterol', 'Los números de una analítica',
    ['Colesterol total: la suma de todo. LDL: el que conviene bajar. HDL: el que ayuda a retirarlo. Triglicéridos: grasas que suben con alcohol, azúcar y harinas.',
      'El objetivo de LDL no es igual para todo el mundo: depende de tu riesgo global (edad, tensión, diabetes, antecedentes…). Lo fija tu médico.',
      'Cuando tengas tu chequeo, puedes guardar los valores en la app y comparar con los siguientes.'],
    'Busca tu última analítica y mira estos cuatro valores.');
  p('k8', '❤️', 'colesterol', 'La tensión, la gran olvidada',
    ['La tensión alta no duele, pero cansa al corazón y a las arterias durante años.',
      'Lo que más la baja sin pastillas: perder peso, menos sal, más potasio (verduras, legumbres), ejercicio regular y menos alcohol.',
      'Exactamente lo mismo que ya estás haciendo por el colesterol.'],
    'Si tienes acceso a un tensiómetro (en muchas farmacias hay), mídete y apúntalo en tu nota.');

  /* ---------------- Peso ---------------- */
  p('p1', '🎯', 'peso', 'No hace falta perderlo todo',
    ['Perder un 5-10 % del peso ya mejora de forma clara la tensión, el azúcar, los triglicéridos y la carga sobre la espalda.',
      'Si pesas 100 kg, eso son 5-10 kg. Un objetivo alcanzable en meses, no en semanas.',
      'Ir a un ritmo de medio kilo a la semana es más fácil de mantener que las pérdidas rápidas.'],
    'Calcula tu 5 % y apúntalo en tu nota: es tu primer objetivo.');
  p('p2', '📏', 'peso', 'La cintura dice más que la báscula',
    ['La grasa que se acumula dentro de la barriga (visceral) es la que más se relaciona con riesgo cardiovascular.',
      'El perímetro de cintura, medido a la altura del ombligo, es un indicador sencillo. Al empezar a caminar y a fortalecer, a veces la cintura baja antes que el peso.',
      'Por eso la app te deja apuntar las dos cosas.'],
    'Mídete la cintura esta semana y apúntala en Medidas.');
  p('p3', '📊', 'peso', 'La báscula engaña (un poco)',
    ['El peso varía 1-2 kg de un día a otro por agua, sal, lo que comiste o la hora.',
      'Lo útil es la tendencia: pesarte una vez por semana, el mismo día, a la misma hora, en ayunas.',
      'Las mesetas son normales. Si llevas 3-4 semanas sin cambios, revisa lo que comes, no te desanimes.'],
    'Elige tu día fijo de pesarte. ¿El lunes, por ejemplo?');
  p('p4', '🍽️', 'peso', 'El plato que adelgaza sin contar',
    ['Medio plato de verdura, un cuarto de proteína y un cuarto de cereal integral o patata.',
      'La verdura llena con pocas calorías, la proteína sacia y el integral da energía que dura.',
      'Usar platos algo más pequeños y servir en la cocina, sin fuentes en la mesa, ayuda a no repetir sin darte cuenta.'],
    'Hoy, en la cena, monta el plato así antes de sentarte.');
  p('p5', '⏳', 'peso', 'La señal de saciedad llega tarde',
    ['El cerebro tarda unos 20 minutos en recibir la señal de que ya has comido suficiente.',
      'Comiendo deprisa, da tiempo a comer de más antes de que llegue.',
      'Soltar el tenedor entre bocados, beber agua y charlar con la familia en la mesa alarga la comida sin esfuerzo.'],
    'Hoy, en la comida, suelta el tenedor entre bocado y bocado.');
  p('p6', '🏃', 'peso', 'El ejercicio no se compensa con comida',
    ['Una hora de caminar quema más o menos lo mismo que una cerveza y una tapa.',
      'El ejercicio es buenísimo para la salud por sí mismo, pero para perder peso pesa más lo que comes.',
      'La trampa típica es premiarse después del ejercicio con algo dulce.'],
    'Si hoy te apetece un premio, que sea una pegatina de tus hijas, no un bollo.');
  p('p7', '🧃', 'peso', 'Las calorías que se beben',
    ['Refrescos, zumos, cerveza o el café con azúcar aportan calorías que apenas sacian.',
      'Un refresco normal de lata lleva unos 35 g de azúcar, unas 7 cucharaditas.',
      'El agua, el agua con gas con limón, las infusiones y el café solo o con leche sin azúcar son tus bebidas.'],
    'Hoy, bebe solo agua, infusiones o café sin azúcar.');

  /* ---------------- Cerveza / alcohol ---------------- */
  p('b1', '🍺', 'cerveza', 'Lo que dice la OMS',
    ['La Organización Mundial de la Salud recuerda que no existe un nivel de consumo de alcohol que sea seguro para la salud.',
      'El alcohol se relaciona con más de 200 enfermedades y lesiones, y es un carcinógeno probado.',
      'La idea de que una cerveza al día «es buena para el corazón» se ha revisado: los beneficios aparentes de los estudios antiguos se debían en parte a cómo se hicieron.'],
    'Mira tu contador: cada día suma.',
    ['OMS: hoja informativa sobre el alcohol', 'https://www.who.int/es/news-room/fact-sheets/detail/alcohol']);
  p('b2', '📈', 'cerveza', 'Cerveza y triglicéridos',
    ['El hígado convierte parte del alcohol en grasa. Por eso el alcohol es de lo que más sube los triglicéridos.',
      'También favorece el hígado graso y la grasa abdominal: la famosa «barriga cervecera» tiene algo de verdad.',
      'Dejarlo suele notarse en la analítica en pocas semanas.'],
    'Si tienes analítica antigua, mira tus triglicéridos: en la próxima podrás comparar.');
  p('b3', '😴', 'cerveza', 'El alcohol y el sueño',
    ['El alcohol ayuda a dormirse antes, pero empeora la calidad del sueño en la segunda mitad de la noche: más despertares y menos sueño profundo.',
      'También relaja la musculatura de la garganta y aumenta los ronquidos.',
      'Muchas personas notan que duermen mejor a las pocas semanas de dejarlo.'],
    'Esta semana, fíjate en cómo te despiertas por las mañanas.');
  p('b4', '🌊', 'cerveza', 'Surfear las ganas',
    ['Las ganas de beber funcionan como una ola: suben, llegan a un pico y bajan solas, normalmente en 10-20 minutos.',
      'Si no les haces caso y te ocupas en otra cosa, cada vez llegan menos fuertes.',
      'Por eso existe el botón «Tengo ganas» de la app: para pasar esos minutos con otra cosa.'],
    'La próxima vez que tengas ganas, pulsa el botón y apunta la victoria.');
  p('b5', '🔁', 'cerveza', 'Señal, rutina, recompensa',
    ['Muchos hábitos siguen el mismo esquema: una señal (llegar a casa, el partido, el viernes), una rutina (abrir una cerveza) y una recompensa (relajarte).',
      'Es más fácil cambiar la rutina que eliminar la señal: misma señal, misma recompensa, otra rutina.',
      'Por ejemplo: llegar a casa → cerveza 0,0 bien fría o agua con gas y limón en el mismo vaso de siempre → sofá.'],
    'Identifica hoy tu señal más fuerte y decide qué rutina pondrás en su lugar.');
  p('b6', '🥤', 'cerveza', 'La cerveza 0,0',
    ['La cerveza sin alcohol ayuda a mantener el ritual (el vaso, el frío, el momento) sin el alcohol.',
      'Tiene menos calorías que la normal, pero no cero: suele tener algo de azúcar. Mejor que la normal, peor que el agua.',
      'Para algunas personas el sabor dispara las ganas de la de verdad. Si te pasa, mejor otra bebida.'],
    'Prueba hoy agua con gas, hielo, limón y unas hojas de menta en tu vaso de cerveza.');
  p('b7', '💶', 'cerveza', 'Lo que ya has ganado',
    ['Mira el contador de la app: los euros ahorrados son reales.',
      'Una idea: guardad ese dinero en un bote a la vista y decidid en familia en qué gastarlo cuando lleguéis al primer mes. Una excursión, una cena, algo para Lucía y Mar.',
      'Ver el bote crecer es otra forma de gamificar.'],
    'Habla hoy con Lorena y las niñas sobre el bote de la cerveza.');

  /* ---------------- Hábitos ---------------- */
  p('h1', '🪨', 'habitos', 'Empezar ridículamente pequeño',
    ['Los hábitos grandes se rompen el primer día malo. Los pequeños sobreviven.',
      'Por eso existe el Botón de 10 minutos: los días buenos harás más, pero los malos también harás algo, y la cadena no se rompe.',
      'La constancia gana a la intensidad.'],
    'Hoy, aunque estés cansado, haz al menos el Botón de 10 minutos.');
  p('h2', '2️⃣', 'habitos', 'La regla de los dos días',
    ['Fallar un día no pasa nada. Fallar dos seguidos es el principio de dejarlo.',
      'Si un día no caminas, no comes bien o tomas una cerveza, el objetivo del día siguiente es solo uno: no fallar otra vez.',
      'Nada de «ya lo retomo el lunes».'],
    'Piensa: ¿qué harías mañana si hoy fuera un mal día?');
  p('h3', '🪪', 'habitos', 'Cambia la identidad, no solo el objetivo',
    ['«Quiero perder 10 kilos» es un objetivo. «Soy alguien que camina cada día» es una identidad.',
      'Cada vez que caminas, votas por esa identidad. Después de unas semanas, dejar de hacerlo se siente raro.',
      'Ya no eres alguien que intenta caminar: eres un caminante de nivel en la app.'],
    'Termina esta frase en tu nota de hoy: «Soy alguien que…».');
  p('h4', '➡️', 'habitos', 'Si pasa esto, entonces hago aquello',
    ['Los planes del tipo «si ocurre X, entonces haré Y» funcionan mucho mejor que las buenas intenciones.',
      'Ejemplos: «Si llego a casa, me pongo las zapatillas y hago 15 minutos de cinta». «Si me ofrecen una cerveza, pido una 0,0».',
      'Decidir antes evita tener que decidir con hambre, cansancio o presión.'],
    'Escribe hoy dos planes «si… entonces…» en tu nota.');
  p('h5', '🧲', 'habitos', 'Diseña tu casa a tu favor',
    ['Lo que está a la vista se come; lo que está escondido, menos.',
      'Fruta en un frutero en la mesa. Frutos secos en un tarro. Las galletas, si las hay, en un armario alto. Las zapatillas al lado de la cinta.',
      'Cambiar el entorno exige menos fuerza de voluntad que resistir cada día.'],
    'Hoy pon un frutero a la vista y deja las zapatillas preparadas para mañana.');
  p('h6', '🧩', 'habitos', 'Encadena hábitos',
    ['Pegar un hábito nuevo a uno que ya tienes es de los trucos más efectivos.',
      'Ejemplos: después del café de la mañana, rellenar la botella de agua. Después de cenar, 10 minutos de cinta. Después de lavarte los dientes, plancha lateral.',
      'El hábito viejo hace de recordatorio del nuevo.'],
    'Elige hoy un hábito que ya tienes y pégale uno nuevo.');
  p('h7', '📈', 'habitos', 'Compárate solo contigo',
    ['Compararte con otros desanima. Compararte con tu yo de hace un mes motiva.',
      'Por eso la app guarda tu racha, tus km y tu historial: para que veas lo lejos que has llegado.',
      'Mira de vez en cuando tu Diario de viaje: cada parada es una prueba.'],
    'Abre el Viaje y mira cuántas paradas has dejado atrás.');
  p('h8', '🎁', 'habitos', 'Las recompensas cuentan',
    ['El cerebro repite lo que se premia. Por eso funcionan las rachas, las medallas y los logros.',
      'Pero las mejores recompensas son las que no van contra el objetivo: una pegatina de tus hijas, una ruta nueva, un rato para ti, algo que te apetezca comprarte con el dinero de la cerveza.'],
    'Decide hoy cuál será tu premio cuando llegues a la siguiente parada.');
  p('h9', '🌧️', 'habitos', 'Los días malos también cuentan',
    ['Habrá días de lluvia, de cansancio, de dolor o de comidas de empresa.',
      'Un día así no borra semanas de trabajo. Lo que cuenta es la tendencia.',
      'En esos días, el objetivo es el mínimo: 10 minutos, una verdura, sin cerveza. Y mañana, de vuelta.'],
    'Escribe tu plan mínimo para días malos en tu nota.');

  /* ---------------- Sueño ---------------- */
  p('s1', '🛌', 'sueno', 'Dormir poco engorda (de verdad)',
    ['Dormir poco altera las hormonas del hambre: aumenta la que da hambre (grelina) y baja la que sacia (leptina).',
      'Además, cansado eliges peor qué comer y tienes menos ganas de moverte.',
      'Los adultos necesitan, en general, de 7 a 9 horas.'],
    'Esta noche, acuéstate 20 minutos antes de lo habitual.');
  p('s2', '📱', 'sueno', 'Pantallas y sueño',
    ['Las pantallas antes de dormir activan la mente y retrasan el sueño.',
      'Una rutina sencilla ayuda: misma hora, luz baja, sin móvil en la cama, habitación fresca.',
      'Leer un rato en papel, o ese cuento con las niñas, es una gran forma de desconectar.'],
    'Hoy deja el móvil fuera del dormitorio.');
  p('s3', '😮‍💨', 'sueno', 'Ronquidos con pausas',
    ['El sobrepeso aumenta el riesgo de apnea del sueño: pausas en la respiración mientras duermes.',
      'Señales: roncar fuerte con pausas, despertarte cansado, dormirte de día. Lorena puede ser tu mejor detector.',
      'Si te reconoces, coméntalo en tu chequeo: tiene tratamiento y mejora mucho la energía. Perder peso también ayuda.'],
    'Pregúntale a Lorena si roncas con pausas.');

  /* ---------------- Comida ---------------- */
  p('f1', '🌈', 'comida', 'Come de colores',
    ['Cada color de las verduras y frutas suele indicar compuestos distintos: licopeno en el rojo, betacaroteno en el naranja, antocianinas en el morado, folato y vitamina K en el verde.',
      'Por eso la app cuenta tus verduras distintas: la variedad importa tanto como la cantidad.'],
    'Hoy intenta que tu plato tenga al menos tres colores.');
  p('f2', '🧊', 'comida', 'El congelado no es peor',
    ['Las verduras congeladas se congelan poco después de recogerse y conservan muy bien sus nutrientes.',
      'A veces tienen incluso más vitaminas que una verdura «fresca» que lleva una semana en la nevera.',
      'Espinacas, brócoli, judías verdes, guisantes o menestra congelados son tus aliados para comer verdura sin excusas.'],
    'En la próxima compra, mete dos bolsas de verdura congelada.');
  p('f3', '🧂', 'comida', 'La sal escondida',
    ['La mayor parte de la sal que comemos no viene del salero, sino de pan, embutidos, quesos, salsas, snacks y precocinados.',
      'Reducirla ayuda a la tensión. Las especias, el ajo, el limón y las hierbas dan sabor sin sal.',
      'El paladar se acostumbra en 2-3 semanas: después, lo muy salado sabe demasiado salado.'],
    'Hoy cocina sin añadir sal y usa pimentón, comino o limón.');
  p('f4', '🛒', 'comida', 'El súper, en 4 reglas',
    ['Uno: ve con lista (el batch cooking te la da hecha). Dos: no vayas con hambre. Tres: la mayoría de las compras en la periferia (fruta, verdura, pescado, huevos) y en los pasillos solo legumbres, conservas buenas, avena y congelados. Cuatro: si tiene más de 5 ingredientes que no reconoces, déjalo.'],
    'Prepara hoy la lista de la compra con el recetario o el batch.');
  p('f5', '🫘', 'comida', 'Si las legumbres te sientan pesadas',
    ['Empieza con raciones pequeñas y aumenta poco a poco: la flora intestinal se adapta.',
      'Lavar bien las de bote, cocinarlas con comino o laurel, o probar las lentejas rojas peladas y el hummus ayuda.',
      'En unas semanas la mayoría de personas las tolera mucho mejor.'],
    'Prueba esta semana las lentejas rojas con calabaza del recetario.');
  p('f6', '☕', 'comida', 'El café',
    ['El café solo o con leche sin azúcar es una bebida compatible con una dieta sana para la mayoría de adultos.',
      'El problema suele ser lo que lo acompaña: azúcar, bollería, galletas.',
      'Un dato práctico: tomarlo justo después de unas lentejas reduce la absorción del hierro. Mejor un rato después.'],
    'Hoy, café sin azúcar y sin galletas.');

  /* ---------------- Familia ---------------- */
  p('m1', '👧', 'familia', 'Tus hijas te miran',
    ['Los niños aprenden más de lo que ven que de lo que se les dice.',
      'Cuando Lucía y Mar te ven caminar, comer verdura o rechazar una cerveza, aprenden que cuidarse es algo normal en su casa.',
      'Lo que haces por ti también lo estás haciendo por ellas.'],
    'Hoy invita a una de ellas a acompañarte en un paseo.');
  p('m2', '🍳', 'familia', 'Cocinar con niñas',
    ['Los niños que ayudan a cocinar se animan más a probar alimentos nuevos.',
      'A los 6 años Lucía puede lavar verduras, mezclar y decorar. A los 9 Mar puede pelar, medir y seguir los pasos de una receta.',
      'Y es tiempo de calidad juntos.'],
    'Elegid juntos una receta del recetario para el fin de semana.');
  p('m3', '💜', 'familia', 'Pedir ayuda no es debilidad',
    ['Los cambios de hábitos funcionan mejor acompañados. Que Lorena, Lucía y Mar formen parte del juego no es solo bonito: aumenta la probabilidad de mantenerlo.',
      'Contarles cómo te sientes los días difíciles también es parte del plan.'],
    'Cuéntale hoy a Lorena qué es lo que más te está costando.');

  LS.LECTURAS = L;

  /* La lectura de un día: primero las no leídas, en orden fijo por fecha */
  LS.lecturaDelDia = function (fecha, leidas) {
    const n = L.length;
    const base = Math.abs(Math.round(Date.parse(fecha) / 864e5)) % n;
    const paso = n % 7 === 0 ? 1 : 7;
    for (let k = 0; k < n; k++) {
      const x = L[(base + k * paso) % n];
      if (!leidas[x.id] || leidas[x.id] === fecha) return x;
    }
    return L[base];
  };
})();
