/* La Senda · contenido estático: familia, rutas, ejercicios, recetas, temporada, niveles */
window.LS = window.LS || {};

LS.FAMILIA = {
  papa:   { id: 'papa',   nombre: 'Papá',   papel: 'Caminante',   emoji: '🥾', color: '#2f7d5b' },
  lucia:  { id: 'lucia',  nombre: 'Lucía',  papel: 'Exploradora', emoji: '🦄', color: '#c2417a' },
  mar:    { id: 'mar',    nombre: 'Mar',    papel: 'Exploradora', emoji: '🐬', color: '#2f74c9' },
  lorena: { id: 'lorena', nombre: 'Lorena', papel: 'Guardiana',   emoji: '🛡️', color: '#7a4fc2' }
};

/* ---------- Rutas ---------- */
LS.RUTAS = [
  {
    id: 'senda', nombre: 'La Senda del Portador', emoji: '🌋', km: 1800, tipo: 'fantasia',
    intro: 'Un caminante sale de su casa redonda en la colina con una misión: llevar una vieja lámpara hasta el corazón del Volcán de Ceniza, donde podrá apagarse para siempre.',
    hitos: [
      { km: 0, nombre: 'La casa de la colina', texto: 'Cierras la puerta redonda. El camino empieza en la puerta de tu casa, como todos los grandes viajes.' },
      { km: 15, nombre: 'El Molino Viejo', texto: 'El molinero te ofrece pan caliente y un consejo: «Quien camina cada día llega más lejos que quien corre un solo día».' },
      { km: 40, nombre: 'Posada del Jabalí Risueño', texto: 'Una posada llena de ruido y canciones. Pides agua con limón y descubres que también se puede brindar sin cerveza.' },
      { km: 90, nombre: 'Los Pantanos de la Niebla', texto: 'Mosquitos, barro y niebla. Los primeros días cuestan, pero el barro se queda atrás paso a paso.' },
      { km: 160, nombre: 'Torre del Vigía', texto: 'Desde lo alto ves todo el camino recorrido. Por primera vez, la distancia que llevas parece de verdad.' },
      { km: 260, nombre: 'Valle Escondido', texto: 'Un valle de casas blancas y jardines. Aquí descansan los viajeros. Respira hondo: lo estás haciendo bien.' },
      { km: 400, nombre: 'Paso de las Nieves', texto: 'El viento corta la cara. Te abrigas, aprietas las botas y sigues. Las piernas ya son más fuertes que al salir.' },
      { km: 520, nombre: 'Las Minas Profundas', texto: 'Túneles oscuros y escaleras sin fin. Un farol, un paso, otro paso. La espalda firme, el tronco activo.' },
      { km: 640, nombre: 'Bosque de Plata', texto: 'Árboles altísimos con hojas que brillan. Un viejo búho te regala una bufanda: «Para los días grises».' },
      { km: 800, nombre: 'El Gran Río', texto: 'Bajas el río en barca durante días. Has hecho casi la mitad del viaje.' },
      { km: 950, nombre: 'El Puente de los Gigantes', texto: 'Un puente tan grande que lo construyeron gigantes. A mitad del puente oyes un eco: «Sigue, que te esperan en casa».' },
      { km: 1100, nombre: 'Llanuras del Viento', texto: 'Jinetes a lo lejos y hierba hasta el horizonte. Caminas ligero: ya pesas menos que al salir.' },
      { km: 1280, nombre: 'La Ciudad de los Faroles', texto: 'Miles de farolillos de colores iluminan las calles. Esta noche hay fiesta... y la fiesta es por ti.' },
      { km: 1450, nombre: 'El Jardín Olvidado', texto: 'Un jardín abandonado lleno de flores silvestres. Incluso donde nadie cuida, vuelve a crecer algo bonito.' },
      { km: 1600, nombre: 'La Escalera del Viento', texto: 'Mil escalones de piedra. Te duelen las piernas, pero tu espalda aguanta. Has entrenado para esto.' },
      { km: 1720, nombre: 'Llanura de Ceniza', texto: 'Todo es gris, pero ya ves el volcán. Cada paso es una victoria.' },
      { km: 1800, nombre: 'El Volcán de Ceniza', texto: '¡Lo conseguiste! La lámpara se apaga en el fuego. Un año de pasos te ha cambiado la vida. Ahora, a casa: te esperan.' }
    ]
  },
  {
    id: 'santiago', nombre: 'Camino de Santiago Francés', emoji: '🐚', km: 780, tipo: 'real',
    intro: 'El camino más famoso de España: de los Pirineos a Santiago de Compostela. Distancias aproximadas.',
    hitos: [
      { km: 0, nombre: 'Saint-Jean-Pied-de-Port', texto: 'Pueblo francés al pie de los Pirineos. Aquí empiezan muchos peregrinos su camino.' },
      { km: 25, nombre: 'Roncesvalles', texto: 'Tras cruzar los Pirineos llegas a Navarra. La primera etapa es de las más duras.' },
      { km: 68, nombre: 'Pamplona', texto: 'La ciudad de los Sanfermines. Entras por las murallas y el puente de la Magdalena.' },
      { km: 92, nombre: 'Puente la Reina', texto: 'Su puente románico sobre el río Arga es uno de los símbolos del Camino.' },
      { km: 114, nombre: 'Estella', texto: 'Iglesias románicas y, cerca, una fuente de la que sale agua... ¡y vino!' },
      { km: 163, nombre: 'Logroño', texto: 'Capital de La Rioja. Bienvenido a la tierra de las verduras de huerta.' },
      { km: 210, nombre: 'Santo Domingo de la Calzada', texto: 'En su catedral viven una gallina y un gallo, por una vieja leyenda.' },
      { km: 280, nombre: 'Burgos', texto: 'Su catedral gótica es Patrimonio de la Humanidad. Mitad del primer tercio del camino.' },
      { km: 345, nombre: 'Frómista', texto: 'Empieza la Meseta: cielo enorme, campos de cereal y mucha calma.' },
      { km: 405, nombre: 'Sahagún', texto: 'Mitad del Camino Francés. ¡Ya has hecho la mitad!' },
      { km: 460, nombre: 'León', texto: 'Una catedral con vidrieras de colores que parecen de luz.' },
      { km: 510, nombre: 'Astorga', texto: 'Aquí está el Palacio Episcopal diseñado por Gaudí. Y fama de buen chocolate.' },
      { km: 535, nombre: 'Cruz de Ferro', texto: 'Los peregrinos dejan aquí una piedra traída de casa. ¿Qué dejarías tú atrás?' },
      { km: 560, nombre: 'Ponferrada', texto: 'Un castillo templario enorme te recibe en el Bierzo.' },
      { km: 610, nombre: 'O Cebreiro', texto: 'Entras en Galicia por la montaña. Casas redondas de piedra llamadas pallozas.' },
      { km: 665, nombre: 'Sarria', texto: 'Desde aquí faltan unos 100 km. Mucha gente empieza aquí su Camino.' },
      { km: 687, nombre: 'Portomarín', texto: 'Un pueblo que trasladaron piedra a piedra cuando hicieron el embalse.' },
      { km: 780, nombre: 'Santiago de Compostela', texto: '¡Plaza del Obradoiro! Has llegado. Abraza al santo... y a tu familia.' }
    ]
  }
];

/* Los ejercicios y sesiones están en js/ejercicios.js */
LS.ALARMAS_ESPALDA = 'Para y consulta a un profesional si notas dolor que baja por la pierna, hormigueo, pérdida de fuerza o dolor nocturno que no cede.';

/* ---------- Comida ---------- */
LS.CHECKS_COMIDA = [
  { id: 'verdura', texto: 'Verdura en comida y cena (medio plato)', emoji: '🥦' },
  { id: 'proteina', texto: 'Legumbre, pescado o huevo (no embutido)', emoji: '🫘' },
  { id: 'frutos', texto: 'Frutos secos naturales o avena', emoji: '🥜' },
  { id: 'ultra', texto: 'Cero bollos, refrescos y ultraprocesados', emoji: '🚫' },
  { id: 'cena', texto: 'Cené antes de las 21:30 y sin repetir', emoji: '🌙' }
];

LS.TEMPORADA = [
  { v: 'acelga, alcachofa, brócoli, calabaza, cardo, coles de Bruselas, coliflor, endibia, espinaca, puerro, zanahoria', f: 'naranja, mandarina, kiwi, pomelo, manzana, pera, limón' },
  { v: 'acelga, alcachofa, brócoli, coliflor, endibia, espinaca, puerro, zanahoria, guisante temprano', f: 'naranja, mandarina, kiwi, pomelo, manzana, pera, limón' },
  { v: 'alcachofa, espárrago verde, espinaca, guisante, haba, puerro, zanahoria', f: 'naranja, kiwi, fresa, limón' },
  { v: 'espárrago, guisante, haba, lechuga, alcachofa, zanahoria', f: 'fresa, naranja, níspero' },
  { v: 'espárrago, judía verde, lechuga, guisante, calabacín', f: 'fresa, cereza, níspero' },
  { v: 'calabacín, judía verde, pepino, tomate, lechuga', f: 'cereza, albaricoque, melocotón, sandía, melón' },
  { v: 'tomate, pimiento, berenjena, calabacín, pepino, judía verde', f: 'melocotón, nectarina, sandía, melón, ciruela' },
  { v: 'tomate, pimiento, berenjena, calabacín, pepino', f: 'higo, uva, sandía, melón, ciruela, pera' },
  { v: 'berenjena, pimiento, tomate, calabaza, judía verde', f: 'uva, higo, manzana, pera, granada' },
  { v: 'calabaza, boniato, setas, coliflor, brócoli, acelga', f: 'granada, caqui, manzana, uva, mandarina' },
  { v: 'calabaza, boniato, alcachofa, coliflor, brócoli, puerro, acelga, espinaca', f: 'mandarina, naranja, caqui, kiwi, chirimoya' },
  { v: 'col, coliflor, brócoli, acelga, espinaca, puerro, alcachofa, cardo, calabaza, zanahoria, endibia', f: 'naranja, mandarina, kiwi, pomelo, manzana, pera' }
];

/* Las recetas están en js/recetas.js */

/* ---------- Sobriedad ---------- */
LS.MEDALLAS_SOBRIEDAD = [
  { dias: 1, nombre: 'Primer paso', emoji: '🌱' },
  { dias: 3, nombre: 'Tres en raya', emoji: '🎯' },
  { dias: 7, nombre: 'Primera semana', emoji: '🥉' },
  { dias: 14, nombre: 'Dos semanas', emoji: '🔥' },
  { dias: 30, nombre: 'Primer mes', emoji: '🥈' },
  { dias: 60, nombre: 'Dos meses', emoji: '💪' },
  { dias: 90, nombre: 'Trimestre', emoji: '🥇' },
  { dias: 180, nombre: 'Medio año', emoji: '🏅' },
  { dias: 365, nombre: 'Un año', emoji: '🏆' }
];

LS.GANAS = [
  'Ábrete una cerveza 0,0 bien fría o un agua con gas con limón.',
  'Sal a caminar 10 minutos. Cuenta para el viaje.',
  'Pídele a Lucía o a Mar que te manden una pegatina.',
  'Haz el botón de 10 minutos de la Forja.',
  'Cómete una mandarina o un puñado de frutos secos.',
  'Respira lento 10 veces. Las ganas suben y bajan como una ola: en 10 minutos bajan.'
];

/* ---------- Niveles ---------- */
LS.TITULOS = ['Recién llegado', 'Aspirante', 'Aventurero', 'Héroe en ciernes', 'Héroe de la Compañía', 'Campeón', 'Veterano', 'Leyenda viva', 'Gran Maestro', 'Mito'];

/* ---------- Opciones de creación ---------- */
LS.COLORES_MEDALLA = ['#e0a526', '#c2417a', '#2f74c9', '#2f9d6a', '#7a4fc2', '#e0663a'];
LS.EMOJIS_MEDALLA = ['⭐', '❤️', '🥾', '🥦', '💪', '🌈', '🏃', '🦄', '🐬', '🌟', '🍎', '💧', '🌙', '☀️', '🏔️', '👑'];
LS.EMOJIS_RUTA = ['🏰', '🍪', '🏖️', '🏔️', '🌈', '🦄', '🐬', '🌋', '🎡', '🌳', '🚀', '🍭'];
LS.EMOJIS_MENSAJE = ['❤️', '😘', '💪', '🌟', '👏', '🥳', '🦄', '🐬', '🌈', '🥦', '🥾', '😂', '🤗', '🔥', '🍎', '💧'];
