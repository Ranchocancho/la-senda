/* La Senda · rutas extra, curiosidades, rivales, jefes, misiones, logros y avatares */
window.LS = window.LS || {};

(function () {
  const LS = window.LS;
  const H = (km, nombre, texto, datos) => ({ km, nombre, texto, datos: datos || [] });

  /* Categorías para el selector de rutas */
  LS.CAT_RUTAS = { fantasia: '🐉 Fantasía', literatura: '📚 Libros', ciencia: '🔭 Ciencia', scifi: '🚀 Ciencia ficción', real: '🌍 Rutas reales', familia: '💜 De la Compañía' };

  /* ---------- 1. El viaje del Anillo (El Señor de los Anillos) ---------- */
  LS.RUTAS.push({
    id: 'anillo', nombre: 'El viaje del Anillo', emoji: '💍', km: 2865, tipo: 'fantasia', cat: 'literatura',
    intro: 'De Bolsón Cerrado al Monte del Destino siguiendo a Frodo y Sam, con las distancias calculadas por los aficionados a partir de los mapas de Tolkien (unos 2.865 km). Resúmenes y curiosidades escritos para la app; los nombres, como en la traducción española.',
    hitos: [
      H(0, 'Bolsón Cerrado, Hobbiton', 'Frodo cierra la puerta redonda de su agujero hobbit con un anillo en el bolsillo que pesa más que una montaña.', [
        'La fiesta del cumpleaños 111 de Bilbo coincide con los 33 de Frodo: los dos nacieron un 22 de septiembre.',
        'Tolkien empezó a escribir El Señor de los Anillos en 1937 como continuación de El Hobbit y tardó unos 12 años en terminarlo.',
        'En el libro pasan 17 años entre la fiesta de Bilbo y la marcha de Frodo; en las películas parece que solo unos días.']),
      H(30, 'El Bosque de la Comarca', 'Primera noche al raso. Un Jinete Negro olfatea el camino y los hobbits se esconden bajo las raíces de un árbol.', [
        'Por el camino se cruzan con elfos que van de paso hacia los Puertos Grises, y les cantan y dan de cenar.',
        'La Comarca está inspirada en la campiña inglesa de la infancia de Tolkien, cerca de Birmingham.']),
      H(70, 'La granja del Granjero Maggot', 'Atajo por los campos del granjero que pillaba a Frodo robando setas de pequeño. Esta vez les regala una cesta de setas.', [
        'Los hobbits adoran las setas: en la app tienes recetas con champiñones para hacerte un homenaje.',
        'En las películas Merry y Pippin roban verduras en esta granja; en el libro, Maggot es amable y les ayuda.']),
      H(115, 'Los Gamos y la balsa', 'Cruzan el río Brandivino en balsa justo antes de que llegue un Jinete. Merry les tiene preparada una casa en Cricava.', [
        'Merry y Pippin ya sabían lo del Anillo: llevaban meses espiando a Frodo con ayuda de Sam. Lo llaman «la conspiración».',
        'Los Brandigamo son la familia de la madre de Frodo.']),
      H(140, 'El Bosque Viejo', 'Un bosque de árboles que se mueven. El Viejo Hombre-Sauce se traga a Merry y a Pippin, y aparece un personaje que canta.', [
        'Tom Bombadil no aparece en las películas. Es tan poderoso que el Anillo no le afecta: se lo pone y no desaparece.',
        'Tolkien inventó a Tom Bombadil en los años 30 inspirándose en un muñeco holandés de sus hijos.']),
      H(170, 'Las Quebradas de los Túmulos', 'Niebla, tumbas antiguas y un tumulario que atrapa a los hobbits. Tom los rescata y salen con espadas antiguas.', [
        'La espada que Merry saca de este túmulo fue forjada para luchar contra el Rey Brujo de Angmar.',
        'Años después, esa misma hoja será clave para derrotar al Rey Brujo en los Campos del Pelennor.']),
      H(215, 'Bree: El Poney Pisador', 'Una posada llena de gente grande y hobbits. Frodo se hace llamar Sotomonte y conoce a un montaraz desaliñado: Trancos.', [
        'En la posada, Frodo canta subido a una mesa, se le escurre el Anillo en el dedo y desaparece delante de todos.',
        'El posadero, Cebadilla Mantecona, tenía una carta de Gandalf para Frodo que se le olvidó enviar.',
        'Trancos es Aragorn, heredero de Isildur. Tiene 87 años cuando conoce a Frodo.']),
      H(300, 'Los Pantanos de Moscagua', 'Días de barro y mosquitos entre Bree y la Cima de los Vientos. Los bichos no les dejan dormir y los hobbits se inventan nombres para ellos.', [
        'Los compran a Bill, un poney flaco y maltratado que con los cuidados de Sam se convierte en un gran compañero.',
        'Tu equivalente: la primera semana de caminar, cuando todo cuesta. Se pasa.']),
      H(385, 'La Cima de los Vientos', 'En las ruinas de una antigua torre de vigilancia, cinco Jinetes los atacan de noche. El Rey Brujo hiere a Frodo con un puñal de Morgul.', [
        'Era Amon Sûl, una torre que guardaba una de las piedras videntes (palantíri) en tiempos del reino de Arnor.',
        'Un fragmento del puñal se queda dentro y avanza hacia el corazón de Frodo hasta que Elrond se lo saca en Rivendel.']),
      H(560, 'El Puente Último y los Trolls de piedra', 'Por el camino encuentran tres trolls convertidos en piedra: los mismos que capturaron a Bilbo en El Hobbit.', [
        'Sam improvisa una canción sobre un troll: una de las pocas veces que lo vemos haciendo poesía.',
        'Bilbo había enterrado oro cerca de aquí durante su aventura, 77 años antes.']),
      H(720, 'El Vado del Bruinen', 'Los Nazgûl persiguen a Frodo hasta el río. Elrond desata una crecida con forma de caballos blancos que los arrastra.', [
        'En el libro, quien lleva a Frodo en su caballo blanco es el elfo Glorfindel; en la película es Arwen.',
        'Los Jinetes no mueren: pierden sus caballos y su forma, y tienen que volver a Mordor.']),
      H(735, 'Rivendel', 'La Última Morada al este del mar. Concilio de Elrond: la Comunidad del Anillo, nueve caminantes contra nueve Jinetes.', [
        'La Comunidad sale de Rivendel un 25 de diciembre: tu Navidad y la suya coinciden.',
        'Bilbo regala a Frodo su espada Dardo y una cota de mithril que vale más que toda la Comarca.',
        'Frodo llega a Rivendel en el km 735 del viaje: ya ha hecho una cuarta parte del camino.']),
      H(1000, 'Acebeda', 'Tierras de acebos y ruinas élficas. Bandadas de cuervos espía (crebain) obligan a la Comunidad a esconderse.', [
        'Acebeda fue el reino élfico de Eregion, donde se forjaron los Anillos de Poder con ayuda de Sauron disfrazado.',
        'Los crebain son espías de Saruman. En la película pasan volando en una nube negra.']),
      H(1100, 'El paso del Caradhras', 'Intentan cruzar las Montañas Nubladas por el paso del Cuerno Rojo. Una tormenta de nieve les obliga a retroceder.', [
        'Legolas camina por encima de la nieve sin hundirse mientras los demás se abren paso a pecho.',
        'Boromir y Aragorn abren camino con el cuerpo para que los hobbits puedan bajar.']),
      H(1170, 'Las Puertas de Durin', 'Una puerta invisible en la roca con un acertijo: había que decir la palabra élfica «amigo». Del lago sale un monstruo con tentáculos.', [
        'La palabra es «mellon». Gandalf tarda un buen rato en caer en algo tan sencillo.',
        'El Guardián del Agua arrastra a Frodo del tobillo y la puerta queda bloqueada tras ellos.',
        'El pobre poney Bill no puede entrar a Moria; vuelve solo a casa y años después reaparece en Bree.']),
      H(1215, 'Las Minas de Moria', 'Días de oscuridad en el antiguo reino enano de Khazad-dûm. Encuentran la tumba de Balin y el libro de los últimos enanos.', [
        'Pippin tira una piedra a un pozo por curiosidad y despierta a toda la mina.',
        'Gollum los sigue por Moria a escondidas desde la entrada.',
        'El mithril de Moria es tan valioso que los enanos cavaron demasiado hondo buscándolo.']),
      H(1255, 'El Puente de Khazad-dûm', 'Un demonio de fuego y sombra, el Balrog. Gandalf se planta en el puente para que los demás escapen, y cae con él al abismo.', [
        'Gandalf y el Balrog luchan cayendo y después durante días hasta la cima de una montaña.',
        'Gandalf vuelve más tarde como Gandalf el Blanco.']),
      H(1480, 'Lothlórien', 'El Bosque Dorado de Galadriel, con árboles mallorn de hojas de oro. Frodo mira en el Espejo de Galadriel.', [
        'Gimli pide a Galadriel un solo cabello; ella le da tres. Antes ningún enano había querido nada de los elfos.',
        'Los regalos de Lórien: capas élficas, el lembas (una sola galleta da fuerzas para todo un día de marcha) y el frasco con la luz de Eärendil.',
        'Ya has recorrido más de la mitad del camino: 1.480 de 2.865 km.']),
      H(1950, 'Los Argonath', 'Bajando el Anduin en barcas élficas, dos estatuas gigantes de reyes levantan la mano: las Puertas de Gondor.', [
        'Representan a Isildur y Anárion, los hijos de Elendil que fundaron Gondor.',
        'Es de los pocos tramos en los que la Comunidad no camina: van en barca.']),
      H(2107, 'Amon Hen y las Cataratas de Rauros', 'La Comunidad se rompe. Boromir intenta quitarle el Anillo a Frodo, luego muere defendiendo a Merry y Pippin. Frodo y Sam siguen solos.', [
        'Sam casi se ahoga persiguiendo la barca de Frodo: no sabe nadar, pero no piensa dejarle ir solo.',
        'Aragorn, Legolas y Gimli deciden perseguir a los orcos para rescatar a Merry y Pippin.']),
      H(2180, 'Las Emyn Muil', 'Un laberinto de rocas afiladas. Una noche atrapan a Gollum, que les seguía, y Frodo le perdona la vida.', [
        'La cuerda élfica de Sam se desata sola cuando él tira de ella desde abajo.',
        'Gollum promete por «el tesoro» guiarlos. Sam no se fía ni un pelo.']),
      H(2290, 'Las Ciénagas de los Muertos', 'Pantanos con luces que engañan y rostros de guerreros muertos bajo el agua, de una batalla de hace 3.000 años.', [
        'La batalla fue la de Dagorlad, donde elfos y hombres vencieron a Sauron al final de la Segunda Edad.',
        'Gollum les advierte: no mires las luces.']),
      H(2400, 'La Puerta Negra', 'El Morannon, la entrada principal de Mordor, está cerrado y vigilado. Gollum propone un camino secreto por el sur.', [
        'Al final del viaje, Aragorn trae aquí a su ejército solo para distraer al Ojo de Sauron.']),
      H(2500, 'Ithilien', 'Un jardín abandonado lleno de hierbas. Sam cocina un guiso de conejo y Faramir, hermano de Boromir, los encuentra.', [
        'Sam echa de menos las patatas para el guiso: en la app tienes recetas con hierbas para imitarle.',
        'Ven un olifante, un elefante gigantesco de guerra. Sam siempre había querido ver uno.',
        'Faramir tiene el Anillo a su alcance y renuncia a él.']),
      H(2560, 'La Encrucijada', 'Una estatua de un antiguo rey con la cabeza arrancada. Al atardecer, un rayo de sol ilumina la cabeza caída, coronada de flores.', [
        'Frodo lo toma como una señal: la oscuridad no dura para siempre. Un buen recordatorio para los días malos.']),
      H(2620, 'Minas Morgul y las escaleras', 'Una ciudad fantasmal con luz verde de la que sale el ejército del Rey Brujo. Suben escaleras interminables en la roca.', [
        'Mientras suben, Frodo y Sam hablan de si algún día contarán su historia como en los cuentos.']),
      H(2675, 'Cirith Ungol: Ella-Laraña', 'Gollum los lleva a la guarida de una araña gigantesca. La luz de Galadriel y la valentía de Sam la hacen huir.', [
        'Sam cree que Frodo ha muerto, coge el Anillo y sigue adelante: durante un rato el portador es Sam.',
        'Ella-Laraña es descendiente de Ungoliant, una araña que se comió la luz de los Dos Árboles.',
        'En la torre, los orcos se matan entre ellos peleando por la cota de mithril de Frodo.']),
      H(2780, 'La llanura de Gorgoroth', 'Ceniza, sed y orcos. Tiran todo lo que pesa. Sam ya no tiene comida para la vuelta y no se lo dice a Frodo.', [
        'Sam lleva a Frodo a cuestas en la última subida: no puede llevar el Anillo por él, pero sí puede llevarle a él.',
        'Te quedan menos de 100 km. Ya eres un hobbit de leyenda.']),
      H(2865, 'El Monte del Destino', '¡El Anillo cae al fuego! Mordor se derrumba y las Águilas rescatan a Frodo y Sam de un río de lava.', [
        'El Anillo se destruye el 25 de marzo. En Gondor, desde entonces, el año nuevo empieza ese día.',
        'Has caminado 2.865 km: como 68 maratones. Frodo tardó unos seis meses; tú, mucho mejor acompañado.'])
    ]
  });

  /* ---------- 2. Paseo por el Sistema Solar (escala real) ---------- */
  LS.RUTAS.push({
    id: 'sistema', nombre: 'Paseo por el Sistema Solar', emoji: '🪐', km: 1181, tipo: 'ciencia', cat: 'ciencia',
    intro: 'Escala real: cada kilómetro que caminas son 5 millones de kilómetros en el espacio. Sales del Sol y llegas a Plutón. Las distancias son las medias de cada órbita.',
    hitos: [
      H(0, 'El Sol', 'Despegas de la superficie de una estrella de 1,4 millones de km de diámetro. Mide más de 100 Tierras de lado a lado.', [
        'El Sol tiene el 99,8 % de toda la masa del Sistema Solar.',
        'La luz que te da en la cara salió del Sol hace unos 8 minutos y 20 segundos.']),
      H(11.6, 'Mercurio', 'El planeta más pequeño y más cercano al Sol. Sin atmósfera que guarde el calor: abrasa de día y se congela de noche.', [
        'Pasa de unos 430 °C de día a unos −180 °C de noche.',
        'Un año en Mercurio dura solo 88 días terrestres.']),
      H(21.6, 'Venus', 'Nubes de ácido sulfúrico y una atmósfera tan densa que el calor no escapa: es el planeta más caliente, más que Mercurio.', [
        'En Venus un día (243 días terrestres) dura más que un año (225 días).',
        'Gira al revés que casi todos los planetas: allí el Sol sale por el oeste.']),
      H(30, 'La Tierra y la Luna', 'Tu casa. Desde aquí hasta el Sol hay 150 millones de km: los 30 km que llevas caminados.', [
        'La Luna está a 384.400 km: a esta escala, a solo 77 metros de la Tierra.',
        'La Luna se aleja de nosotros unos 3,8 cm cada año.',
        'A esta escala, los 30 km que has caminado son la «unidad astronómica» que usan los astrónomos.']),
      H(45.6, 'Marte', 'El planeta rojo, por el óxido de hierro de su suelo. Tiene el volcán más alto del Sistema Solar.', [
        'El Monte Olimpo mide unos 22 km de altura: más de dos veces el Everest.',
        'Marte tiene dos lunas pequeñas y con forma de patata: Fobos y Deimos.',
        'Hay robots rodando por Marte ahora mismo. El Perseverance aterrizó en 2021 con un pequeño helicóptero.']),
      H(83, 'El cinturón de asteroides y Ceres', 'Millones de rocas entre Marte y Júpiter. Aunque en las películas parece un campo de minas, están separadísimas.', [
        'Entre un asteroide grande y el siguiente suele haber cientos de miles de km o más: las naves lo cruzan sin esquivar nada.',
        'Ceres es el más grande y está considerado planeta enano. Tiene manchas brillantes de sal.']),
      H(156, 'Júpiter', 'El gigante: cabrían más de 1.300 Tierras dentro. Su Gran Mancha Roja es una tormenta que dura siglos.', [
        'La Gran Mancha Roja es más grande que la Tierra y se observa desde hace más de 150 años.',
        'Júpiter tiene decenas de lunas; en Europa podría haber un océano de agua bajo el hielo.',
        'Un día en Júpiter dura menos de 10 horas: es el planeta que gira más rápido.']),
      H(220, 'Entre Júpiter y Saturno', 'Tramo largo de vacío. Aquí ves lo grande que es el espacio: los planetas exteriores están cada vez más separados.', [
        'Las sondas Voyager pasaron por aquí en 1979 y 1980; hoy siguen funcionando más allá del Sistema Solar.',
        'La Voyager 1 es el objeto humano más lejano: está a más de 160 veces la distancia Tierra-Sol.']),
      H(287, 'Saturno', 'El de los anillos: miles de bandas de hielo y roca de hasta cientos de miles de km de ancho, pero en general de menos de 1 km de grosor.', [
        'Saturno es menos denso que el agua: en una bañera gigante, flotaría.',
        'Su luna Titán tiene lagos y ríos, pero de metano líquido.',
        'La sonda Cassini estudió Saturno 13 años y en 2017 se lanzó contra él para no contaminar sus lunas.']),
      H(430, 'El largo vacío', 'Sigues caminando y no hay nada. A esta escala, el Sistema Solar es casi todo espacio vacío.', [
        'La luz del Sol tarda más de 1 hora en llegar hasta aquí.']),
      H(574, 'Urano', 'Un gigante de hielo azul verdoso que gira tumbado: su eje está inclinado casi 98 grados.', [
        'Por esa inclinación, cada polo tiene unos 42 años seguidos de día y 42 de noche.',
        'Fue el primer planeta descubierto con telescopio, en 1781, por William Herschel.']),
      H(750, 'Rumbo a Neptuno', 'Más vacío. A esta escala, la Tierra quedaría unos 720 km por detrás de ti.', [
        'Desde aquí, la Tierra sería un puntito imposible de ver a simple vista.']),
      H(899, 'Neptuno', 'El último planeta. Azul intenso y con los vientos más rápidos del Sistema Solar.', [
        'Sus vientos superan los 2.000 km/h.',
        'Se descubrió primero con matemáticas: los astrónomos calcularon dónde debía estar antes de verlo, en 1846.',
        'Desde que se descubrió solo ha dado una vuelta completa al Sol, que completó en 2011.']),
      H(1000, 'El cinturón de Kuiper', 'Una zona helada llena de cuerpos pequeños, restos de cuando se formaron los planetas.', [
        'Muchos cometas de periodo corto vienen de aquí.']),
      H(1181, 'Plutón', '¡Llegaste! Un planeta enano con un enorme corazón de hielo en su superficie.', [
        'La sonda New Horizons fotografió Plutón de cerca en 2015 y descubrió el «corazón», una llanura de nitrógeno helado.',
        'Plutón dejó de considerarse planeta en 2006 y pasó a ser planeta enano.',
        'Has caminado el equivalente a 5.900 millones de km: la luz tarda más de 5 horas en hacer este viaje.'])
    ]
  });

  /* ---------- 3. Odisea Esperanza (ciencia ficción original) ---------- */
  LS.RUTAS.push({
    id: 'esperanza', nombre: 'Odisea Esperanza', emoji: '🚀', km: 1000, tipo: 'scifi', cat: 'scifi',
    intro: 'Año 2287. Eres el ingeniero jefe de la nave Esperanza, rumbo a un planeta lejano. La nave se mueve con la energía de tus pasos: si tú no caminas, ella no avanza.',
    hitos: [
      H(0, 'Despertar en la nave Esperanza', 'Te despiertas en una cápsula de hibernación. La IA de la nave, ARIA, te saluda: «Ingeniero, el motor de propulsión cinética depende de usted».', [
        'Registro de a bordo: tripulación de 12 en hibernación. Reservas de energía al 4 %.',
        'ARIA calcula que cada kilómetro que caminas en la cinta de la nave genera energía para 3 días de viaje.']),
      H(40, 'El huerto hidropónico', 'La primera sala que reactivas es el huerto. Brócoli, espinacas y lentejas germinan bajo luces violetas.', [
        'ARIA: «En el espacio, la comida fresca es moral. Las tripulaciones que cultivan comen mejor y discuten menos».',
        'Las lentejas son ideales para el espacio: no ocupan, duran años y germinan rápido.']),
      H(100, 'Asteroide errante', 'Una roca del tamaño de una montaña se cruza en la ruta. Tienes que desviar la nave con un impulso de los motores.', [
        'Registro: maniobra completada. Consumo energético cubierto por 23 sesiones de cinta.',
        'Dato real: en 2022 la misión DART de la NASA desvió de verdad la órbita de un asteroide, Dimorphos, chocando contra él.']),
      H(170, 'La tripulación despierta', 'Despiertas a la doctora Okafor. Lo primero que hace es medirte la tensión y prohibirte el café de la máquina.', [
        'La doctora: «En gravedad cero los músculos y los huesos se pierden rápido. Por eso aquí todos hacemos fuerza cada día».',
        'Dato real: los astronautas de la Estación Espacial entrenan unas 2 horas al día para no perder masa muscular.']),
      H(250, 'Tormenta solar', 'Una tormenta de partículas golpea la nave. Os refugiáis en el núcleo blindado mientras la radiación pasa.', [
        'ARIA: «Los escudos han aguantado gracias a la energía extra acumulada estas semanas».',
        'Dato real: las tormentas solares fuertes pueden provocar auroras visibles en latitudes poco habituales, incluso en España.']),
      H(330, 'La señal', 'Los sensores captan una señal repetitiva desde un planeta helado. Matemáticas puras: números primos.', [
        'La doctora Okafor no cree en extraterrestres. ARIA tampoco. Pero la señal sigue ahí.',
        'Dato real: en 1977 un radiotelescopio captó la famosa señal «Wow!», que nunca se volvió a detectar.']),
      H(420, 'Estación abandonada Kepler-9', 'Un puesto avanzado vacío. En la cocina, una nota: «Volvimos a casa. Dejamos semillas para quien venga».', [
        'Encuentras un banco de semillas con 400 variedades de verduras. El huerto de la nave se multiplica.',
        'Dato real: en Svalbard (Noruega) existe una bóveda que guarda copias de más de un millón de muestras de semillas del mundo.']),
      H(500, 'Mitad del viaje', 'ARIA reproduce mensajes grabados de las familias de la tripulación. Entre ellos, dibujos de dos niñas para su padre.', [
        'Registro: moral de la tripulación al 100 %. Energía estable. Ingeniero en mejor forma física que al despegar.']),
      H(600, 'El cinturón de hielo', 'Una nube de cometas. Recogéis hielo para tener agua el resto del viaje.', [
        'Dato real: los cometas son bolas de hielo, polvo y roca; la sonda Rosetta posó un módulo en uno en 2014.']),
      H(690, 'Avería en el reactor', 'El reactor principal falla. Toca energía de reserva: tus pasos. ARIA pone tu música favorita en la cinta.', [
        'ARIA: «Ingeniero, durante 3 días toda la nave ha funcionado con sus piernas».']),
      H(780, 'Contacto', 'La señal viene de una sonda antiquísima, enviada desde la Tierra hace siglos. Llevaba un disco de oro con saludos.', [
        'Dato real: las sondas Voyager llevan un disco de oro con sonidos y saludos de la Tierra en 55 idiomas, entre ellos el castellano.']),
      H(870, 'El planeta azul', 'Por fin ves el destino: un planeta con océanos y nubes. ARIA calcula la órbita de aproximación.', [
        'Dato real: desde los años 90 se han descubierto más de 5.000 planetas fuera del Sistema Solar.']),
      H(950, 'Descenso', 'Entrada en la atmósfera. Toda la tripulación en sus asientos. Tú, en el puente de mando.', [
        'Registro: escudo térmico al 100 %. Gracias, ingeniero.']),
      H(1000, 'Nuevo hogar', 'La Esperanza toca tierra. Lo primero que plantáis en el nuevo mundo son las semillas de Kepler-9.', [
        'Has caminado 1.000 km. La nave, la tripulación y el futuro han dependido de tus pasos.'])
    ]
  });

  /* ---------- Curiosidades para rutas existentes ---------- */
  const extra = {
    santiago: {
      'Roncesvalles': ['Aquí ocurrió en el año 778 la batalla que inspiró el Cantar de Roldán, uno de los poemas épicos más famosos de Europa.'],
      'Pamplona': ['Hemingway hizo famosos los Sanfermines en todo el mundo con su novela «Fiesta» (1926).'],
      'Puente la Reina': ['Aquí se juntan el Camino Francés y el Camino Aragonés que viene de Somport.'],
      'Estella': ['La fuente del vino está junto al monasterio de Irache: un grifo de agua y otro de vino. Para ti, el de agua.'],
      'Logroño': ['La calle Laurel es famosa por sus bares de pinchos: busca los de champiñón a la plancha.'],
      'Santo Domingo de la Calzada': ['La leyenda: un peregrino ahorcado injustamente sobrevivió, y el gallo y la gallina asados que iba a comer el juez se levantaron a cantar.'],
      'Burgos': ['El Cid Campeador y su esposa Jimena están enterrados en la catedral.'],
      'Frómista': ['La iglesia de San Martín, del siglo XI, es uno de los ejemplos más puros del románico en España.'],
      'León': ['Además de la catedral, en León hay un edificio de Gaudí, la Casa Botines, con una estatua de San Jorge y el dragón.'],
      'Cruz de Ferro': ['Es el punto más alto del Camino Francés, a unos 1.500 metros.'],
      'Ponferrada': ['El castillo fue de los templarios a finales del siglo XII.'],
      'O Cebreiro': ['El párroco Elías Valiña empezó en los años 80 a pintar las flechas amarillas que hoy guían a todos los peregrinos.'],
      'Sarria': ['Para conseguir la Compostela hay que hacer a pie al menos los últimos 100 km.'],
      'Portomarín': ['Las iglesias se desmontaron piedra a piedra y se numeraron para reconstruirlas en lo alto, en los años 60.'],
      'Santiago de Compostela': ['El botafumeiro es un incensario enorme que pesa más de 50 kg y recorre la catedral columpiándose.']
    }
  };
  LS.RUTAS.forEach(r => {
    if (!r.cat) r.cat = r.tipo === 'real' ? 'real' : 'fantasia';
    const ex = extra[r.id];
    r.hitos.forEach(h => { h.datos = h.datos || []; if (ex && ex[h.nombre]) h.datos = h.datos.concat(ex[h.nombre]); });
  });

  /* ---------- Rivales (compañeros de viaje con ritmo fijo, en km/día) ---------- */
  LS.RIVALES = {
    senda: [['🐢', 'El viejo molinero', 3], ['🧝', 'Una elfa viajera', 5], ['🏹', 'Un montaraz', 8]],
    anillo: [['🐌', 'Gollum (que te sigue)', 3], ['🧑‍🌾', 'Sam', 5], ['🏹', 'Trancos', 8]],
    sistema: [['🛰️', 'Sonda lenta', 3], ['☄️', 'Cometa', 5], ['🚀', 'Nave rápida', 8]],
    esperanza: [['🤖', 'Robot de limpieza', 3], ['👩‍⚕️', 'Dra. Okafor', 5], ['🛸', 'Dron explorador', 8]],
    santiago: [['🐢', 'Peregrino tranquilo', 3], ['🚶', 'Peregrina constante', 5], ['🏃', 'Peregrino con prisa', 8]],
    _: [['🐢', 'Tortuga', 3], ['🚶', 'Caminante', 5], ['🏃', 'Corredor', 8]]
  };

  /* ---------- Jefes semanales: se derrotan con km (10 de daño por km) y extras ---------- */
  LS.JEFES = {
    anillo: [['🧌', 'El Troll de piedra'], ['🐺', 'Los huargos'], ['🕷️', 'Ella-Laraña'], ['🔥', 'El Balrog'], ['👁️', 'El Ojo que todo lo ve'], ['🐉', 'Un dragón de las Montañas Grises']],
    sistema: [['☀️', 'Tormenta solar'], ['☄️', 'Lluvia de meteoritos'], ['🌀', 'Agujero negro hambriento'], ['🛰️', 'Basura espacial']],
    esperanza: [['👾', 'El virus informático'], ['☄️', 'Asteroide errante'], ['⚡', 'Avería del reactor'], ['🤖', 'Robot rebelde']],
    _: [['🛋️', 'El Ogro del Sofá'], ['🍩', 'El Dragón de la Bollería'], ['🍺', 'El Trasgo de la Cerveza'], ['📺', 'El Hechizo de la Pantalla'], ['🌧️', 'La Bruja de la Pereza']]
  };

  /* ---------- Misiones diarias (se eligen 3 al día) ---------- */
  LS.MISIONES = [
    { id: 'km', e: '🥾', t: d => `Camina ${d.meta} km`, ok: d => d.km >= d.meta },
    { id: 'kmPlus', e: '🗺️', t: d => `Camina ${d.meta + 1} km (día épico)`, ok: d => d.km >= d.meta + 1 },
    { id: 'pasos', e: '👣', t: () => 'Llega a 7.000 pasos', ok: d => (d.dia.pasos || 0) >= 7000 },
    { id: 'forja', e: '💪', t: () => 'Haz una sesión de la Forja', ok: d => (d.dia.ejercicio || []).length > 0 },
    { id: 'comida5', e: '⭐', t: () => 'Consigue 5 de 5 en comer bien', ok: d => d.nComida === 5 },
    { id: 'verduras3', e: '🥦', t: () => 'Come 3 verduras distintas', ok: d => d.an.verduras.length >= 3 },
    { id: 'legumbre', e: '🫘', t: () => 'Come legumbre', ok: d => d.an.grupos.includes('legumbre') },
    { id: 'pescado', e: '🐟', t: () => 'Come pescado', ok: d => d.an.grupos.includes('pescado') },
    { id: 'frutos', e: '🥜', t: () => 'Un puñado de frutos secos', ok: d => d.an.grupos.includes('frutosSecos') },
    { id: 'apunta', e: '🍽️', t: () => 'Apunta comida y cena', ok: d => !!(d.dia.platos && d.dia.platos.comida && d.dia.platos.cena) },
    { id: 'espalda', e: '🧍', t: () => 'Anota cómo está tu espalda', ok: d => d.dia.espalda != null },
    { id: 'leccion', e: '🎓', t: () => 'Completa una lección de la Escuela', ok: d => d.leccionHoy },
    { id: 'receta', e: '👨‍🍳', t: () => 'Cocina una receta del recetario', ok: d => d.recetaHoy },
    { id: 'sincerveza', e: '🍺', t: () => 'Día sin cerveza', ok: d => !d.dia.cerveza && d.fin }
  ];

  /* ---------- Avatares del mapa (se desbloquean por nivel) ---------- */
  LS.AVATARES = [['🥾', 1], ['🎒', 2], ['🧭', 4], ['🧙', 6], ['🧝', 8], ['🧑‍🚀', 10], ['🦸', 13], ['🐉', 16]];

})();
