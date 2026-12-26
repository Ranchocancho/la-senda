/* La Senda · la libreta de Tania
   Su camino es «Los siete cursos»: un viaje por la saga de Harry Potter, año a año.
   La narradora, Aurelia Plumagrís, es una lechuza inventada para esta app (no sale en los libros).
   Todo está escrito con palabras propias: resúmenes y curiosidades, sin reproducir texto de los libros.
   Nombres como en la traducción española de Salamandra. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;

  LS.VERSION_APP = 'v57';

  /* ---------- quién es ---------- */
  LS.FAMILIA.tania = { id: 'tania', nombre: 'Tania', papel: 'Caminante de Hogwarts', emoji: '🦉', color: '#7a2e3b' };

  LS.CONFIG_TANIA = Object.assign({}, LS.CONFIG_DEFECTO, {
    altura: 166, metaDia: 3, metaSemana: 18, zancada: 0.66, avatar: '🧙‍♀️',
    rutaActiva: { id: 'cursos', desdeKm: 0, desde: LS.CONFIG_DEFECTO.inicio }, historialRutas: [], pins: {}
  });

  /* ---------- la ruta: siete cursos de 200 km ---------- */
  const H = (km, nombre, texto, datos, e) => ({ km, nombre, texto, datos: datos || [], emoji: e });
  const C = n => (n - 1) * 200;
  const hitos = [
    /* Primer curso */
    H(0, 'Privet Drive, número 4', 'Una alacena bajo la escalera, unos tíos que no quieren oír hablar de nada raro y un niño con una cicatriz en forma de rayo. Aquí empieza todo.', [
      'J. K. Rowling tuvo la idea de Harry en 1990, en un tren de Mánchester a Londres que llevaba cuatro horas de retraso. No tenía bolígrafo y se pasó el viaje imaginando.',
      'Harry y su autora cumplen años el mismo día: el 31 de julio.'], '🏠'),
    H(C(1) + 18, 'La cabaña en la roca', 'Las cartas llegan por cientos y tío Vernon huye con la familia a una cabaña en mitad del mar. A medianoche, alguien echa la puerta abajo: Hagrid, con una tarta de cumpleaños algo aplastada.', [
      'La primera carta va dirigida, con todo detalle, a «la alacena debajo de la escalera». Así sabe Harry que alguien le vigila con cariño.',
      'Hagrid escribe «Feliz cumpleaños» en la tarta con glaseado verde. Es el primer regalo de cumpleaños que Harry recuerda.'], '✉️'),
    H(C(1) + 40, 'El Callejón Diagon', 'Detrás de un pub de Londres, un muro de ladrillo se abre y aparece una calle llena de calderos, lechuzas y escobas. Harry descubre que es rico y que tiene una cámara en Gringotts.', [
      '«Diagon» suena en inglés como «diagonally», en diagonal. Rowling juega mucho con los nombres.',
      'En la tienda de Ollivander, la varita elige al mago. La de Harry es de acebo, con pluma de fénix, y tiene una gemela que pertenece a quien no debe ser nombrado.'], '🪄'),
    H(C(1) + 60, 'Andén nueve y tres cuartos', 'Para coger el tren hay que correr hacia la pared entre los andenes 9 y 10 de King\'s Cross sin frenar. Harry lo cruza con los Weasley y conoce a Ron.', [
      'El Expreso de Hogwarts sale cada 1 de septiembre a las once en punto.',
      'Hoy, en la estación de King\'s Cross de verdad, hay un carrito de equipaje medio metido en la pared para hacerse fotos.'], '🚂'),
    H(C(1) + 100, 'El Sombrero Seleccionador', 'Primera noche en el castillo: un sombrero viejo y parlanchín decide la casa de cada alumno. Harry le pide en voz baja que no le mande a Slytherin. Gryffindor.', [
      'Las cuatro casas llevan el nombre de sus fundadores: Godric Gryffindor, Helga Hufflepuff, Rowena Ravenclaw y Salazar Slytherin.',
      'El lema de Hogwarts está en latín y significa más o menos «Nunca le hagas cosquillas a un dragón dormido».'], '🎩'),
    H(C(1) + 135, 'La primera clase de vuelo', 'Harry coge una escoba por primera vez y vuela como si lo hubiera hecho siempre. La profesora McGonagall, en vez de castigarle, le hace buscador del equipo.', [
      'Harry es el buscador más joven en un siglo. Su primera escoba de verdad es una Nimbus 2000.',
      'Un partido de Quidditch se juega con siete por equipo: tres cazadores, dos golpeadores, un guardián y un buscador. Atrapar la snitch dorada vale 150 puntos.'], '🧹'),
    H(C(1) + 165, 'El espejo de Oesed', 'Una noche de Navidad, con la capa invisible de su padre, Harry encuentra un espejo que le muestra a su familia. Dumbledore le explica que el espejo enseña lo que más deseas, y que no conviene quedarse a vivir delante.', [
      '«Oesed» es «deseo» escrito al revés. En inglés pasa lo mismo: «Erised» es «desire» al revés.',
      'Nicolas Flamel, el creador de la piedra filosofal en el libro, existió de verdad: fue un escribano de París del siglo XIV, y la leyenda le convirtió en alquimista.'], '🪞'),
    H(C(1) + 200, 'La piedra filosofal', 'Un perro de tres cabezas, una planta que estrangula, unas llaves que vuelan, un ajedrez gigante y un acertijo de pociones. Al final, Harry se enfrenta a quien intentaba robar la piedra. Fin del primer curso.', [
      'En el ajedrez gigante, Ron se sacrifica como caballo para que sus amigos puedan seguir. Es el mejor jugador de ajedrez de su curso.',
      'El libro se publicó en el Reino Unido el 26 de junio de 1997 tras el rechazo de una docena de editoriales. En España salió en 1999, con Salamandra.'], '💎'),
    /* Segundo curso */
    H(C(2) + 15, 'La visita de Dobby', 'Un elfo doméstico aparece en el cuarto de Harry para pedirle que no vuelva a Hogwarts. Para impedirlo, le estropea una cena importante de los Dursley con una tarta voladora.', [
      'Los elfos domésticos solo quedan libres si su amo les regala una prenda de ropa.',
      'Dobby se castiga a sí mismo cada vez que habla mal de su familia. A Harry le parte el corazón desde el primer día.'], '🧦'),
    H(C(2) + 40, 'La Madriguera', 'Ron y sus hermanos rescatan a Harry en un coche volador. La casa de los Weasley es torcida, ruidosa, llena de magia doméstica y de comida: la primera casa de verdad que Harry conoce.', [
      'En la cocina hay un reloj que, en vez de horas, dice dónde está cada miembro de la familia: «en el trabajo», «en el colegio», «en peligro»…',
      'La señora Weasley quita los gnomos del jardín volteándolos y lanzándolos por encima del seto.'], '🏡'),
    H(C(2) + 75, 'El Sauce Boxeador', 'La barrera del andén se cierra y Harry y Ron vuelan a Hogwarts en el Ford Anglia. Aterrizan sobre un árbol que reparte golpes. El coche acaba escapándose al bosque.', [
      'El Ford Anglia azul existió: era un coche familiar muy común en la Inglaterra de los años sesenta.',
      'Ron le pide perdón a su madre con una carta… y ella le responde con un vociferador, una carta que grita delante de todo el comedor.'], '🌳'),
    H(C(2) + 105, 'El club de duelo', 'Lockhart, el profesor más presumido del castillo, monta un club de duelo. Harry descubre que puede hablar con las serpientes, y medio colegio empieza a mirarle raro.', [
      'Hablar con las serpientes se llama hablar pársel. Es un don muy raro y con mala fama.',
      'Gilderoy Lockhart ganó cinco veces el premio a la Sonrisa más Encantadora de una revista de brujas.'], '⚔️'),
    H(C(2) + 140, 'El baño de Myrtle', 'Hermione prepara a escondidas una poción multijugos en un baño abandonado, el que frecuenta Myrtle la Llorona, una fantasma con muy mal genio.', [
      'La poción multijugos tarda un mes en hacerse y sabe peor cuanto peor cae la persona en la que te conviertes.',
      'A Hermione la poción le sale mal: cogió un pelo de gato y se pasa semanas en la enfermería con bigotes.'], '🚿'),
    H(C(2) + 170, 'El diario de Tom Ryddle', 'Un diario en blanco contesta cuando le escribes. A través de él, Harry viaja cincuenta años atrás y descubre quién abrió la Cámara la primera vez.', [
      'En español, el nombre «Tom Sorvolo Ryddle» se reordena y forma «Soy Lord Voldemort». La traductora tuvo que inventar un segundo nombre para que saliera el anagrama.',
      'Este diario es el primer horrocrux de la saga, aunque nadie lo sabrá hasta el sexto libro.'], '📓'),
    H(C(2) + 200, 'La Cámara de los Secretos', 'Bajo el castillo vive un basilisco. Harry baja a rescatar a Ginny y, cuando todo parece perdido, llegan Fawkes y el Sombrero Seleccionador con una espada dentro. Fin del segundo curso.', [
      'Las lágrimas de fénix curan heridas que nada más puede curar.',
      'Harry libera a Dobby con un truco: mete un calcetín en el diario que le devuelve a Lucius Malfoy.'], '🐍'),
    /* Tercer curso */
    H(C(3) + 12, 'Tía Marge infla', 'La hermana de tío Vernon insulta a los padres de Harry y él, sin querer, la hincha como un globo hasta que sale flotando. Harry huye de casa con su baúl.', [
      'La magia de los jóvenes se escapa cuando se enfadan mucho. Harry ya había hecho desaparecer un cristal del zoo.',
      'El Ministerio perdona a Harry sin castigo, lo que le hace sospechar que pasa algo gordo.'], '🎈'),
    H(C(3) + 30, 'El autobús noctámbulo', 'Un autobús morado de tres pisos aparece de la nada para recoger a magos perdidos. Da unos frenazos que te dejan pegado al cristal.', [
      'Las camas del autobús no están sujetas al suelo, así que salen disparadas en cada curva.',
      'Harry da un nombre falso al revisor: Neville Longbottom. No le sirve de mucho.'], '🚌'),
    H(C(3) + 70, 'Los dementores', 'En el tren, todo se enfría y una figura encapuchada entra en el vagón. Los dementores se alimentan de la alegría de la gente. El profesor Lupin reparte chocolate.', [
      'Rowling ha contado que imaginó a los dementores a partir de su propia experiencia con la depresión: no es tristeza, es sentir que nunca volverás a estar bien.',
      'El remedio después de un dementor es chocolate. Un poco de verdad ayuda; una tableta entera ya es otra historia.'], '🌫️'),
    H(C(3) + 95, 'Hogsmeade', 'El único pueblo de Gran Bretaña habitado solo por magos, con tiendas de chucherías, una taberna de cerveza de mantequilla y la Casa de los Gritos.', [
      'En Honeydukes venden grageas Bertie Bott de todos los sabores: hay de chocolate y de menta, pero también de cera de oídos y de vómito.',
      'La cerveza de mantequilla apenas lleva alcohol: a los alumnos se la sirven sin problema.'], '🏘️'),
    H(C(3) + 125, 'Buckbeak, el hipogrifo', 'En su primera clase, Hagrid presenta a un hipogrifo, mitad águila y mitad caballo. Hay que hacerle una reverencia y esperar a que él te la devuelva.', [
      'Si no saludas bien a un hipogrifo, te lo hace pagar. Draco Malfoy lo comprueba en primera persona.',
      'En la traducción española el hipogrifo se llama Buckbeak, como en inglés.'], '🦅'),
    H(C(3) + 160, 'La Casa de los Gritos', 'Por un túnel bajo el Sauce Boxeador se llega a una casa que todos creen encantada. Allí se descubre la verdad sobre Sirius Black, sobre Lupin y sobre una rata que no es una rata.', [
      'Los creadores del Mapa del Merodeador firmaban como Lunático, Colagusano, Canuto y Cornamenta.',
      'Es el único libro de la saga en el que Voldemort no aparece en persona.'], '🏚️'),
    H(C(3) + 200, 'El giratiempo', 'Hermione lleva todo el curso yendo a clases que coinciden a la misma hora gracias a un reloj que vuelve atrás. Esa noche lo usan para salvar dos vidas. Fin del tercer curso.', [
      'El patronus de Harry es un ciervo, como el de su padre.',
      'Sirius le escribe a Harry al final del libro y le regala, por fin, el permiso firmado para ir a Hogsmeade.'], '⏳'),
    /* Cuarto curso */
    H(C(4) + 25, 'El Mundial de Quidditch', 'Los Weasley llevan a Harry a la final del Mundial: Irlanda contra Bulgaria. Viktor Krum atrapa la snitch, pero gana Irlanda. Esa noche, la Marca Tenebrosa brilla en el cielo.', [
      'Que un buscador atrape la snitch y su equipo pierda es posible: si el rival va más de 150 puntos por delante, la snitch no basta.',
      'Las tiendas de campaña mágicas son como pisos por dentro. La de los Weasley tiene cocina y literas.'], '🏆'),
    H(C(4) + 55, 'El Cáliz de Fuego', 'Hogwarts acoge el Torneo de los Tres Magos con dos colegios extranjeros, Beauxbatons y Durmstrang. El cáliz escupe un cuarto nombre que nadie esperaba: Harry.', [
      'Beauxbatons llega en un carruaje tirado por caballos alados; Durmstrang, en un barco que sale del fondo del lago.',
      'Para el Torneo hay que tener diecisiete años. Harry tiene catorce, y casi nadie cree que no se apuntó él.'], '🔥'),
    H(C(4) + 85, 'La primera prueba: el dragón', 'Cada campeón tiene que robarle un huevo de oro a un dragón. A Harry le toca el colacuerno húngaro, el peor. Llama a su escoba y vuela.', [
      'Hagrid adora a los dragones: en el primer libro llegó a criar uno, Norberto, en su cabaña de madera.',
      'El hechizo convocador, «Accio», es el que Harry practica toda la semana para traerse la escoba.'], '🐉'),
    H(C(4) + 115, 'El baile de Navidad', 'Túnicas de gala, un vals torpe y Hermione bajando la escalera con Krum. Ron tarda toda la noche en entender por qué le molesta tanto.', [
      'La túnica de gala de Ron es de segunda mano y tiene volantes de encaje. Él intenta cortárselos con magia.',
      'Hermione funda la P.E.D.D.O., una asociación para defender los derechos de los elfos domésticos. Los elfos no quieren saber nada.'], '💃'),
    H(C(4) + 150, 'La segunda prueba: el lago', 'Hay que pasar una hora bajo el agua para rescatar «lo que más se echa de menos». Harry usa unas algas que le dan branquias y aletas.', [
      'En el libro, las branquialgas se las lleva Dobby, sacadas del armario de Snape. En la película se las da Neville.',
      'Harry llega el último por esperar a rescatar a todos, y los jueces le premian por su «nobleza».'], '🌊'),
    H(C(4) + 200, 'El laberinto y el cementerio', 'La última prueba es un laberinto lleno de criaturas. Harry y Cedric tocan la copa a la vez, y la copa los lleva muy lejos. Voldemort vuelve. Fin del cuarto curso.', [
      'Las varitas de Harry y Voldemort son gemelas, así que en el duelo se produce un efecto rarísimo que llaman Priori Incantatem.',
      'Es el libro en el que la saga cambia de tono: a partir de aquí, la historia crece con sus lectores.'], '🏆'),
    /* Quinto curso */
    H(C(5) + 20, 'Grimmauld Place, número 12', 'Una casa que no se ve desde la calle, llena de polvo, de retratos que gritan y de cabezas de elfo disecadas. Es el cuartel de la Orden del Fénix.', [
      'Solo puede encontrar la casa quien ha leído su dirección escrita por el guardián del secreto.',
      'El retrato de la madre de Sirius se pone a chillar si alguien hace ruido en el recibidor.'], '🏚️'),
    H(C(5) + 45, 'El juicio en el Ministerio', 'A Harry le juzgan por usar magia para defenderse de dos dementores. Dumbledore llega a tiempo, pero el Ministerio ya ha decidido que Harry miente.', [
      'Al Ministerio se entra por una cabina de teléfono roja de Londres: marcas 6-2-4-4-2 y el ascensor baja.',
      'Esas cifras, en el teclado de un teléfono antiguo, deletrean «MAGIC».'], '⚖️'),
    H(C(5) + 80, 'Umbridge', 'Una profesora vestida de rosa, con gatitos en los platos de su despacho, prohíbe practicar hechizos y castiga a Harry a escribir con una pluma que le marca la mano.', [
      'Stephen King escribió que Umbridge era la mejor villana inventada desde Hannibal Lecter.',
      'Rowling contó que se inspiró en una mujer que conoció hace años y que le cayó fatal desde el primer momento.'], '🎀'),
    H(C(5) + 115, 'La Sala de los Menesteres', 'Una sala que aparece cuando la necesitas y se llena de lo que necesitas. Allí, Harry enseña a sus compañeros a defenderse: el Ejército de Dumbledore.', [
      'Hermione hechiza unos galeones falsos para avisar de las reuniones: los números del canto cambian con la fecha.',
      'Neville aprende el hechizo de desarme en esas clases, y a partir de aquí empieza a ser otro.'], '🚪'),
    H(C(5) + 145, 'Los thestrals', 'Unos caballos esqueléticos con alas tiran de los carruajes. Siempre han estado ahí, pero solo los ve quien ha visto morir a alguien.', [
      'Luna Lovegood también los ve. Es la persona más rara y más sincera del colegio.',
      'Los thestrals tienen fama de traer mala suerte, pero son tranquilos y les encanta la carne cruda.'], '🐴'),
    H(C(5) + 200, 'El Departamento de Misterios', 'Harry y sus amigos vuelan a Londres para salvar a Sirius y caen en una trampa entre estanterías de profecías. La pierden, y pierden a Sirius. Fin del quinto curso.', [
      'Es el libro más largo de la saga: el que más hay que leer y el que más hay que caminar.',
      'Dumbledore, por fin, le explica a Harry la profecía y por qué le ha ocultado tantas cosas.'], '🔮'),
    /* Sexto curso */
    H(C(6) + 25, 'El profesor Slughorn', 'Dumbledore convence a un viejo profesor de pociones para que vuelva. Slughorn colecciona alumnos brillantes y famosos como quien colecciona sellos.', [
      'Slughorn invita a sus alumnos favoritos a comer faisán en un compartimento del tren: es el «Club de las Eminencias».',
      'Su debilidad son las frutas confitadas de piña.'], '🧪'),
    H(C(6) + 60, 'El libro del Príncipe Mestizo', 'En clase de pociones, Harry recibe un libro de segunda mano lleno de anotaciones. Con ellas se convierte en el mejor alumno. ¿Quién era el Príncipe?', [
      'La poción Felix Felicis da suerte durante unas horas. Harry la gana en su primera clase gracias al libro.',
      'El Príncipe Mestizo resulta ser Severus Snape: Príncipe era el apellido de su madre.'], '📗'),
    H(C(6) + 95, 'El pensadero', 'Una vasija de piedra donde se vierten recuerdos para verlos desde dentro. Con Dumbledore, Harry recorre la infancia de Tom Ryddle.', [
      'Los recuerdos se sacan de la sien con la punta de la varita y parecen hilos plateados.',
      'Tom Ryddle creció en un orfanato de Londres y ya de niño guardaba «trofeos» de los demás.'], '🌀'),
    H(C(6) + 130, 'Los horrocruxes', 'Voldemort partió su alma en siete pedazos y escondió seis en objetos. Para vencerle, hay que encontrarlos y destruirlos todos.', [
      'El diario del segundo curso y el anillo de los Gaunt son los dos primeros que se destruyen.',
      'Siete es el número mágico más poderoso, según el propio Tom Ryddle.'], '💀'),
    H(C(6) + 165, 'La cueva', 'Dumbledore y Harry cruzan un lago negro hasta una isla donde hay una copa de piedra. Para llegar al guardapelo, Dumbledore tiene que beberse una poción horrible.', [
      'La barca solo admite a un mago adulto. Harry entra porque aún no es mayor de edad.',
      'Bajo el agua del lago hay inferi, cuerpos al servicio del mago oscuro.'], '🕯️'),
    H(C(6) + 200, 'La Torre de Astronomía', 'De vuelta en Hogwarts, en lo alto de la torre, cae el director. El castillo entero levanta las varitas con luz en su honor. Fin del sexto curso.', [
      'El guardapelo que trajeron de la cueva era falso: alguien llamado R. A. B. se les había adelantado.',
      'Harry decide no volver al colegio el año siguiente: va a buscar los horrocruxes.'], '🗼'),
    /* Séptimo curso */
    H(C(7) + 20, 'Los siete Potter', 'Para sacar a Harry de Privet Drive, seis amigos se beben una poción multijugos y se convierten en él. Siete Harrys salen volando a la vez.', [
      'Hedwig, la lechuza de Harry, se pierde esa noche. Muchos lectores no se lo han perdonado nunca a la autora.',
      'Hagrid lleva a Harry en el sidecar de la moto de Sirius, como cuando le llevó de bebé.'], '🏍️'),
    H(C(7) + 50, 'El Valle de Godric', 'Harry y Hermione visitan el pueblo donde nació Harry y la tumba de sus padres. Es Nochebuena y hay nieve.', [
      'En el pueblo hay un monumento que, para los muggles, es un simple obelisco; para los magos, una estatua de la familia Potter.',
      'Gryffindor nació en este valle, que lleva su nombre.'], '❄️'),
    H(C(7) + 80, 'Las Reliquias de la Muerte', 'Un cuento infantil habla de tres hermanos y tres regalos: la varita más poderosa, una piedra que trae a los muertos y una capa invisible de verdad. Harry ya tiene una.', [
      'El símbolo de las reliquias es un triángulo con un círculo y una raya dentro.',
      'El cuento se titula «La fábula de los tres hermanos». Rowling publicó luego el libro de cuentos completo para una causa benéfica.'], '🔺'),
    H(C(7) + 110, 'El Refugio', 'Tras escapar de la mansión Malfoy, llegan a una casita junto al mar. Allí entierran a Dobby, un elfo libre, con sus propias manos y sin magia.', [
      'Harry cava la tumba con una pala, sin varita: quería hacerlo como se debe.',
      'La casa es de Bill y Fleur, que se casaron al principio del libro.'], '🌊'),
    H(C(7) + 140, 'Gringotts y el dragón', 'Para robar un horrocrux, los tres entran en el banco de los duendes y salen a lomos de un dragón ciego que rompe el techo.', [
      'Los duendes presumen de que nadie ha salido nunca de Gringotts con algo robado. Hasta ese día.',
      'El dragón llevaba años encerrado en la oscuridad, vigilando cámaras. Al salir, vuela hacia un lago para enfriarse.'], '🐲'),
    H(C(7) + 175, 'La batalla de Hogwarts', 'Profesores, alumnos, fantasmas, elfos y hasta los cuadros defienden el castillo. Neville saca la espada de Gryffindor del sombrero.', [
      'La batalla tuvo lugar el 2 de mayo de 1998. Durante varios años, cada 2 de mayo, la autora pidió perdón en redes por la muerte de un personaje.',
      'La señora Weasley protagoniza uno de los duelos más celebrados de la saga.'], '⚔️'),
    H(C(7) + 200, 'Diecinueve años después', 'Andén nueve y tres cuartos, otra vez. Un 1 de septiembre, Harry despide a sus hijos en el Expreso. La cicatriz no le ha dolido en diecinueve años. Fin de los siete cursos.', [
      'El epílogo ocurre el 1 de septiembre de 2017. Ese día, muchos lectores fueron a King\'s Cross a despedir el tren imaginario.',
      'Has caminado 1.400 km: casi ir y volver de Londres a las Tierras Altas de Escocia.'], '🚂')
  ];
  LS.RUTAS.push({
    id: 'cursos', nombre: 'Los siete cursos', emoji: '🦉', km: 1400, tipo: 'fantasia', cat: 'literatura',
    intro: 'De la alacena de Privet Drive al andén nueve y tres cuartos, diecinueve años después. Siete cursos de Hogwarts, 200 km cada uno, con resúmenes y curiosidades de la saga de J. K. Rowling. Contienen todo el argumento: si alguien de casa no los ha leído, cuidado con lo que le cuentas.',
    hitos
  });
  LS.JEFES.cursos = [['🧌', 'El trol de las mazmorras'], ['🐍', 'El basilisco'], ['🌫️', 'Un dementor'], ['🐉', 'El colacuerno húngaro'], ['🎀', 'La sapo rosa del Ministerio'], ['🕷️', 'Aragog y su prole'], ['🐲', 'El dragón de Gringotts']];
  LS.JEFE_ARTE = LS.JEFE_ARTE || {};

  /* ---------- la narradora ---------- */
  LS.CRONISTA_TANIA = { nombre: 'Aurelia Plumagrís', corto: 'Aurelia', titulo: 'lechuza del correo, con cuarenta años de vuelos entre Londres y el castillo', pieza: 'lechuza' };
  LS.TIPOS_CRONICA_TANIA = {
    camino: { e: '✉️', n: 'Carta del camino' }, lugar: { e: '🏰', n: 'El castillo' }, magia: { e: '🪄', n: 'Hechizos y pociones' },
    criatura: { e: '🐉', n: 'Criaturas' }, autora: { e: '✒️', n: 'La autora' }, cocina: { e: '🍲', n: 'Las cocinas' }, tu: { e: '🧹', n: 'Tú y el castillo' }
  };
  const E = (km, lugar, tipo, t, x, extra) => Object.assign({ km, lugar, tipo, t, x }, extra || {});
  const cursos = [
    E(0, 'Privet Drive, número 4', 'camino', 'Me presento', 'Querida Tania: me llamo Aurelia Plumagrís y llevo cuarenta años repartiendo cartas entre Londres y un castillo que no sale en los mapas. Me han pedido que te acompañe en tus siete cursos. Yo vuelo y tú caminas: cada vez que llegues a un sitio, te dejaré una carta. Empezamos en una calle muy normal, con setos muy recortados. Demasiado normal, si me preguntas.'),
    E(5, 'Privet Drive, número 4', 'tu', 'Cómo funciona esto', 'Cada curso son 200 km. Si caminas tus 3 km casi todos los días, un curso te dura unos dos meses, igual que un trimestre largo. No hay prisa: a Harry le costó siete años y tenía escoba. Lo que hagas en la Forja y en la cocina también suma puntos para tu casa.'),
    E(18, 'La cabaña en la roca', 'camino', 'Las cartas que no paraban', 'De esto sé mucho. Aquel verano mandamos más de cien cartas a la misma casa: por la chimenea, dentro de huevos, por la ranura del buzón. Tío Vernon tapió la ranura con clavos. Le pido perdón al gremio de lechuzas por el esfuerzo, pero mereció la pena.'),
    E(40, 'El Callejón Diagon', 'lugar', 'La calle torcida', 'El Callejón Diagon está detrás del Caldero Chorreante, un pub que los muggles no ven. Hay que tocar unos ladrillos concretos con la varita. Yo entro volando por arriba y me ahorro el protocolo. En la tienda de lechuzas compraron a Hedwig aquella tarde: una lechuza blanca, preciosa y con mucho carácter.'),
    E(60, 'Andén nueve y tres cuartos', 'cocina', 'El carrito del tren', 'En el Expreso pasa una señora con un carrito de chucherías: ranas de chocolate con cromos de magos famosos, grageas de todos los sabores, pasteles de calabaza. Harry lo compró todo para compartirlo con Ron, que llevaba unos bocadillos de carne en conserva. Yo te recomiendo el bocadillo, pero no se lo digas a nadie.'),
    E(100, 'El Sombrero Seleccionador', 'lugar', 'El Gran Comedor', 'El techo del Gran Comedor está hechizado para parecerse al cielo de fuera. Las velas flotan. En el banquete de bienvenida, los platos se llenan solos. Las cuatro mesas son larguísimas y hay una quinta, la de los profesores, al fondo. Desde las vigas, las lechuzas vemos todo.'),
    E(135, 'La primera clase de vuelo', 'tu', 'Tu Quidditch', 'El Quidditch es un deporte muy físico: los jugadores entrenan con lluvia y con barro. Tu Forja es tu entrenamiento. Ni golpes ni saltos, que tus rodillas mandan, pero sí piernas y espalda fuertes. Una buscadora necesita, sobre todo, equilibrio.'),
    E(165, 'El espejo de Oesed', 'magia', 'La capa invisible', 'La capa de Harry era de su padre y antes de su abuelo. No es una capa cualquiera: no se gasta con los años, como las demás. Más adelante descubrirás por qué. Yo, de momento, solo te digo que a las lechuzas no nos engaña: la olemos.'),
    E(200, 'La piedra filosofal', 'autora', 'La autora en la cafetería', 'J. K. Rowling escribió buena parte del primer libro en cafeterías de Edimburgo, con su hija pequeña dormida en el carrito al lado. La rechazaron doce editoriales; la siguiente dijo que sí, y el editor le aconsejó que buscara un trabajo de verdad, porque con libros infantiles no se gana dinero.'),
    E(215, 'La visita de Dobby', 'criatura', 'Los elfos domésticos', 'Los elfos domésticos son pequeños, de orejas grandes y ojos como pelotas de tenis. Sirven a una familia durante generaciones y hacen una magia muy poderosa, aunque nadie lo diga. Visten trapos porque, si su amo les da ropa, quedan libres. Cientos de ellos trabajan en las cocinas de Hogwarts.'),
    E(240, 'La Madriguera', 'cocina', 'La cocina de la señora Weasley', 'En la Madriguera nunca falta comida: guisos, pasteles de carne, patatas, tarta de melaza. La señora Weasley cocina con la varita y la olla se remueve sola. Es la comida de alguien que quiere a mucha gente. Tú, que también cocinas para los tuyos, ya sabes que eso se nota.'),
    E(275, 'El Sauce Boxeador', 'criatura', 'Un árbol con mal genio', 'El Sauce Boxeador se plantó en los terrenos el mismo año que llegó un alumno muy especial, y tenía una razón para estar ahí. Lo sabrás en el tercer curso. De momento, si caminas cerca, no te acerques.'),
    E(340, 'El baño de Myrtle', 'magia', 'Pociones', 'La clase de pociones es en las mazmorras, donde hace frío. Snape, el profesor, desprecia a Harry desde el primer día y le hace preguntas que no puede saber. Hermione, en cambio, se sabe el libro entero. Una poción mal hecha puede derretir un caldero.'),
    E(400, 'La Cámara de los Secretos', 'criatura', 'El basilisco', 'El basilisco es una serpiente enorme que nace de un huevo de gallina empollado por un sapo, y mata con la mirada. Su peor enemigo es el canto del gallo. Hagrid se quejaba de que le estaban matando los gallos aquel curso. Nadie le hizo caso.'),
    E(412, 'Tía Marge infla', 'tu', 'Un año entero', 'Llevas dos cursos completos. Si has llegado hasta aquí, ya has caminado 400 km: más que de Madrid a Valencia y vuelta… casi. Te dejo un consejo de lechuza vieja: las rachas se rompen, los cursos no. Si un día no caminas, al siguiente vuelves a la escoba.'),
    E(470, 'Los dementores', 'criatura', 'El patronus', 'Contra los dementores solo sirve el encantamiento patronus: hay que pensar en el recuerdo más feliz que tengas y concentrarte mucho. Sale una figura de luz con forma de animal. Cada mago tiene el suyo. ¿Cuál sería el tuyo? Yo voto por una lechuza, pero soy parcial.'),
    E(495, 'Hogsmeade', 'cocina', 'La cerveza de mantequilla', 'En Las Tres Escobas sirven cerveza de mantequilla en jarras, calentita y espumosa. Es dulce y no emborracha a nadie. Si te apetece algo parecido en casa: leche caliente con una pizca de canela. Te lo digo yo, que me como los ratones crudos.'),
    E(560, 'La Casa de los Gritos', 'lugar', 'El Mapa del Merodeador', 'El mapa enseña todo el castillo con los nombres de quien se mueve por él, en tiempo real. Para abrirlo hay que jurar que tus intenciones no son buenas, y para cerrarlo, decir que la travesura está hecha. Lo hicieron cuatro amigos cuando eran alumnos. Uno era el padre de Harry.'),
    E(600, 'El giratiempo', 'autora', 'Los nombres', 'Rowling apuntaba nombres raros que veía en todas partes: en mapas, en lápidas, en listas de santos. Hedwig es una santa medieval. Dumbledore es una palabra antigua para abejorro, porque se imaginaba al director paseando y canturreando. Snape es un pueblo de Inglaterra.'),
    E(625, 'El Mundial de Quidditch', 'tu', 'A mitad de camino', 'Has pasado de los 600 km. Estás a punto de llegar a la mitad. Los libros también cambian aquí: se hacen más largos y más oscuros. Tus piernas, en cambio, están más fuertes que en el primer curso. Eso no lo dice el libro: lo dicen tus números.'),
    E(685, 'La primera prueba: el dragón', 'criatura', 'Los dragones', 'En el Torneo trajeron cuatro: un galés verde común, un hocicorto sueco, un bola de fuego chino y el colacuerno húngaro, el más peligroso, con pinchos en la cola. Charlie, el hermano de Ron, trabaja cuidándolos en Rumanía. Dice que son preciosos. Charlie tiene muchas quemaduras.'),
    E(715, 'El baile de Navidad', 'cocina', 'Las cocinas de Hogwarts', 'Las cocinas están justo debajo del Gran Comedor: cinco mesas iguales, una debajo de cada una de arriba. Los elfos ponen la comida y la mandan hacia arriba por arte de magia. Para entrar hay que hacerle cosquillas a una pera en un cuadro de un frutero. Siempre te ofrecen algo.'),
    E(800, 'El laberinto y el cementerio', 'autora', 'Un libro más gordo', 'El cuarto libro duplicó al tercero en páginas. Para la presentación, en el año 2000, la editorial fletó un tren de vapor pintado de rojo que recorrió el Reino Unido con la autora a bordo. Es el libro en el que los lectores se dieron cuenta de que aquello ya no era solo para niños.'),
    E(820, 'Grimmauld Place, número 12', 'lugar', 'La Orden del Fénix', 'La Orden es un grupo secreto que fundó Dumbledore para luchar contra Voldemort. Se reúnen en la casa de Sirius, en la cocina del sótano. La señora Weasley pone a todo el mundo a limpiar: hay doxys en las cortinas y un armario con algo dentro que se mueve.'),
    E(880, 'Umbridge', 'tu', 'Lo que no te pueden prohibir', 'Umbridge prohibió practicar hechizos y los alumnos se juntaron a escondidas para practicar igual. A veces la vida pone una Umbridge en tu agenda: trabajo, cansancio, lluvia. Diez minutos de paseo o una sesión corta son tu Ejército de Dumbledore particular.'),
    E(945, 'Los thestrals', 'criatura', 'Luna y los thestrals', 'Luna Lovegood lleva pendientes de rábano y un collar de corchos. Cree en criaturas que no existen, pero también ve las que sí. Es de las pocas que le habla a Harry con total sinceridad. Rowling dijo que Luna era la anti-Hermione: tan abierta como Hermione es lógica.'),
    E(1000, 'El Departamento de Misterios', 'tu', 'Mil kilómetros', 'Mil kilómetros, Tania. Es como ir andando de Madrid a París. Yo he volado eso muchas veces con cartas en las patas y te aseguro que llegar caminando tiene mucho más mérito. Estás a dos cursos del final.'),
    E(1025, 'El profesor Slughorn', 'magia', 'Amortentia', 'La amortentia es el filtro de amor más potente del mundo. Huele distinto a cada persona: a lo que más le gusta. A Hermione le huele a césped recién cortado, a pergamino nuevo y a otra cosa que no dice. Prohibidísima en el colegio, claro.'),
    E(1060, 'El libro del Príncipe Mestizo', 'autora', 'El final que escribió primero', 'Rowling contó que escribió el último capítulo de la saga muy pronto, en los años noventa, y que lo guardó durante años. Cuando por fin llegó a él, apenas cambió unas palabras.'),
    E(1130, 'Los horrocruxes', 'magia', 'Partir el alma', 'Un horrocrux se hace haciendo algo terrible, y deja el alma rota. Por eso Voldemort ya no parece humano. Lo contrario, según Hermione, es el arrepentimiento de verdad: duele tanto que puede matarte. Es la parte más filosófica de la saga.'),
    E(1200, 'La Torre de Astronomía', 'camino', 'Seis cursos', 'Seis cursos. Has caminado 1.200 km. Queda el último, y en el último Harry no va al colegio: se va al camino. Como tú, que llevas un año y medio largo en él. Te espera lo más bonito y lo más triste. Ve despacio, que se disfruta más.'),
    E(1250, 'El Valle de Godric', 'tu', 'Navidad en el camino', 'Harry pasa la Nochebuena del último libro en un cementerio con nieve, delante de la tumba de sus padres. Hermione le regala una corona de flores de Navidad hecha con magia. A veces el mejor regalo es solo estar al lado de alguien.'),
    E(1340, 'Gringotts y el dragón', 'criatura', 'Los duendes', 'Los duendes de Gringotts son bajitos, listos y orgullosos. Para ellos, lo que fabrica un duende es siempre del duende, aunque lo hayas pagado. Por eso los magos y los duendes llevan siglos sin entenderse del todo.'),
    E(1375, 'La batalla de Hogwarts', 'lugar', 'Todos a una', 'En la batalla lucharon hasta los elfos de las cocinas, con cuchillos de trinchar y con Kreacher a la cabeza. Las armaduras bajaron de sus pedestales. Los fantasmas despistaban al enemigo. El castillo entero defendió a los suyos.'),
    E(1400, 'Diecinueve años después', 'camino', 'La última carta', 'Querida Tania: con esta acabo. Siete cursos, 1.400 km, y una lechuza vieja que te ha seguido todo el camino. Tú no tenías escoba, ni varita, ni un castillo que te protegiera: tenías tus piernas, tus rodillas cuidadas y unas sobrinas poniéndote pegatinas. Y has llegado. Travesura realizada.')
  ];
  cursos.forEach((e, i) => { e.id = 'au' + i; });
  LS.CRONICA.cursos = cursos;
  LS.CRONICA_HASTA.cursos = 1400;

  const alf = [
    ['autora', 'Los derechos que nadie quería', 'La primera editorial que aceptó el libro pagó un adelanto muy pequeño. Dicen que la decisión la tomó en parte la hija de ocho años del jefe, que leyó el primer capítulo y pidió el resto.'],
    ['lugar', 'Las escaleras que se mueven', 'En Hogwarts hay 142 escaleras: unas cambian de sitio, otras tienen un peldaño falso que se traga el pie y otras llevan a un sitio distinto los viernes. Los alumnos de primero se pierden durante semanas.'],
    ['magia', 'Los hechizos y el latín', 'Muchos hechizos vienen del latín: «Lumos» de luz, «Accio» de llamar, «Expecto patronum» de «espero un protector». Rowling estudió francés y lenguas clásicas.'],
    ['criatura', 'Las lechuzas, lo primero', 'Hay lechuzas de todo tipo: Errol, la de los Weasley, es vieja y se estrella; Pigwidgeon, la de Ron, es diminuta y nerviosa; Hedwig es una lechuza nival. Yo soy una lechuza común, y a mucha honra.'],
    ['cocina', 'El zumo de calabaza', 'En Hogwarts se bebe zumo de calabaza a todas horas. Si quieres probar algo parecido, la crema de calabaza es de las verduras más agradecidas: dulce, barata y llena de vitamina A.'],
    ['autora', 'La casa de la autora', 'Cuando le preguntan de qué casa sería, Rowling dice que de Gryffindor.'],
    ['lugar', 'Los fantasmas de las casas', 'Cada casa tiene su fantasma: Nick Casi Decapitado en Gryffindor, el Fraile Gordo en Hufflepuff, la Dama Gris en Ravenclaw y el Barón Sanguinario en Slytherin. Peeves, el duende travieso, no es de nadie.'],
    ['tu', 'La casa que te toca', 'El Sombrero tiene en cuenta lo que tú eliges. Harry eligió no ser de Slytherin y el sombrero le escuchó. Tu camino también lo eliges tú, cada día que te pones las zapatillas.'],
    ['criatura', 'El fénix', 'Fawkes, el fénix de Dumbledore, arde cuando se hace viejo y renace de sus cenizas. Puede cargar pesos enormes y sus lágrimas curan. Es la mascota más leal de toda la saga.'],
    ['cocina', 'El pastel de Hagrid', 'Hagrid hace unos bollos de roca que hacen honor al nombre: casi se rompen los dientes. Pero el pastel que le llevó a Harry a la cabaña, con las letras torcidas, fue el mejor de su vida. Lo que cuenta es el cariño.']
  ];
  LS.ALFORJA_TANIA = alf.map(([tipo, t, x], i) => ({ id: 'aalf' + i, tipo, t, x }));

  /* ---------- títulos y fechas ---------- */
  LS.TITULOS_TANIA = ['Recién llegada', 'Alumna de primero', 'Aprendiz de magia', 'Prefecta', 'Premio Anual', 'Auror novata', 'Auror', 'De la Orden', 'Gran Hechicera', 'Leyenda de Hogwarts'];
  LS.SECCIONES_TANIA_TITULOS = {
    viaje: ['Alumna de primer año', 'Paseante del castillo', 'Exploradora de los terrenos', 'Viajera del Expreso', 'Visitante de Hogsmeade', 'Guardiana del mapa', 'Merodeadora', 'Andariega de los siete cursos', 'Leyenda del camino'],
    forja: ['Novata de Quidditch', 'Reserva del equipo', 'Cazadora', 'Golpeadora', 'Guardiana de los aros', 'Buscadora', 'Capitana del equipo', 'Leyenda del Quidditch'],
    cocina: ['Pinche de las cocinas', 'Ayudante de los elfos', 'Pocionista novata', 'Alumna de pociones', 'Guardiana del huerto', 'Maestra de pociones', 'Cocinera de la Madriguera', 'Leyenda de las cocinas']
  };
  LS.LOGROS_FECHA_TANIA = [
    ['07-31', '🎂', 'El cumpleaños de Harry', 'Cumple tu meta de km el 31 de julio'],
    ['09-01', '🚂', 'Sale el Expreso', 'Cumple tu meta de km el 1 de septiembre'],
    ['10-31', '🎃', 'Banquete de Halloween', 'Cumple tu meta de km el 31 de octubre'],
    ['12-25', '🎄', 'Navidad en Hogwarts', 'Cumple tu meta de km el 25 de diciembre'],
    ['01-01', '🌅', 'Año nuevo, curso nuevo', 'Cumple tu meta de km el 1 de enero'],
    ['05-02', '⚔️', 'La batalla de Hogwarts', 'Cumple tu meta de km el 2 de mayo'],
    ['06-26', '📕', 'Cumpleaños del primer libro', 'Cumple tu meta de km el 26 de junio']
  ];
  LS.AVATARES_TANIA = [['🧙‍♀️', 1], ['🦉', 2], ['🧹', 4], ['🪄', 6], ['🐈', 8], ['🦌', 10], ['🐉', 13], ['⚡', 16]];

  /* ---------- diario semanal de Aurelia ---------- */
  const hash = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const elige = (arr, s) => arr[hash(s) % arr.length];
  LS.diarioAurelia = (D, lunes) => {
    const L = [];
    L.push(elige(['Querida Tania: te escribo desde la lechucería, con el viento colándose por las ventanas.', 'Otra carta de los lunes. Me he traído una galleta para el viaje.', 'Aquí tienes tu boletín de la semana, con sello de lacre y todo.'], lunes));
    if (D.km >= 1) {
      let s = `Esta semana has caminado ${D.km.toFixed(1).replace('.', ',')} km`;
      if (D.kmAnt > 0) { const dif = D.km - D.kmAnt; s += Math.abs(dif) < 1 ? ', casi igual que la anterior.' : dif > 0 ? `, ${dif.toFixed(1).replace('.', ',')} más que la anterior. ¡Diez puntos para tu casa!` : ', algo menos que la anterior. Las semanas suben y bajan, como las escaleras del castillo.'; }
      else s += '.';
      L.push(s);
    } else L.push('Apenas veo pasos en el registro. Quizá se te olvidó apuntarlos, o fue semana de enfermería. Sin castigos: el lunes empieza otro trimestre.');
    if (D.ses >= 2) L.push(elige([`Has entrenado ${D.ses} veces: el capitán del equipo está contento.`, `${D.ses} entrenamientos. Las rodillas cuidadas y las piernas más fuertes: así se juega al Quidditch.`], lunes + 'f'));
    else if (D.ses === 1) L.push('Un entrenamiento esta semana. Con uno más, cumples lo que piden las guías para tus músculos y tus huesos.');
    else L.push('El campo de Quidditch estuvo vacío. Dos sesiones cortas bastan para volver a la escoba.');
    if (D.comBien >= 4) L.push(`Comiste bien ${D.comBien} días. Ni la señora Weasley lo habría hecho mejor.`);
    if (D.lect) L.push(`Leíste ${D.lect} ${D.lect === 1 ? 'pergamino' : 'pergaminos'} del Archivo. Hermione estaría orgullosa.`);
    if (D.expl) L.push('Y completaste la exploración de la semana: eso merece tinta dorada.');
    L.push(elige(['Me vuelvo al castillo. Nos vemos en la próxima parada.', 'Travesura realizada por esta semana. Descansa los pies.', 'Firmo y sello. Paso a paso se llega a Hogwarts.'], lunes + 'z'));
    return L;
  };

  /* ---------- cambiar de jugador: Papá o Tania ---------- */
  const ORIG = {};
  const CLAVES = ['CRONISTA', 'TIPOS_CRONICA', 'ALFORJA', 'TITULOS', 'LOGROS_FECHA', 'AVATARES', 'diarioTobias'];
  LS.JUG = { id: null };
  LS.usarJugador = function (id) {
    if (!ORIG.guardado) { CLAVES.forEach(k => { ORIG[k] = LS[k]; }); ORIG.secTit = {}; Object.keys(LS.SECCIONES).forEach(k => { ORIG.secTit[k] = LS.SECCIONES[k].titulos; }); ORIG.guardado = true; }
    if (LS.JUG.id === id) return;
    const resp = (LS.HECHIZOS || []).find(x => x.id === 'respira');
    if (id === 'tania') {
      if (resp) resp.n = 'Respiración de la Sala Común';
      LS.CRONISTA = LS.CRONISTA_TANIA; LS.TIPOS_CRONICA = Object.assign({}, ORIG.TIPOS_CRONICA, LS.TIPOS_CRONICA_TANIA); LS.ALFORJA = LS.ALFORJA_TANIA;
      LS.TITULOS = LS.TITULOS_TANIA; LS.LOGROS_FECHA = LS.LOGROS_FECHA_TANIA; LS.AVATARES = LS.AVATARES_TANIA; LS.diarioTobias = LS.diarioAurelia;
      Object.keys(LS.SECCIONES_TANIA_TITULOS).forEach(k => { LS.SECCIONES[k].titulos = LS.SECCIONES_TANIA_TITULOS[k]; });
      if (LS.ACTOS_TANIA) LS.ACTOS = LS.ACTOS_TANIA;
      LS.JUG = { id: 'tania', nombre: 'Tania', yo: 'Tania', cronista: 'Aurelia', pieza: 'lechuza', habito: false, edad: 50, mujer: true, rodilla: 'Rodilla', espalda: false, padre: false };
    } else {
      if (resp) resp.n = 'Respiración de la Comarca';
      CLAVES.forEach(k => { LS[k] = ORIG[k]; });
      Object.keys(ORIG.secTit).forEach(k => { LS.SECCIONES[k].titulos = ORIG.secTit[k]; });
      if (LS.ACTOS_PAPA) LS.ACTOS = LS.ACTOS_PAPA;
      LS.JUG = { id: 'papa', nombre: 'Papá', yo: 'papá', cronista: 'Tobías', pieza: 'tobias', habito: true, edad: 42, mujer: false, rodilla: 'Rodilla derecha', espalda: true, padre: true };
    }
  };
  LS.CRONISTA.corto = LS.CRONISTA.corto || 'Tobías';
  LS.CRONISTA.pieza = LS.CRONISTA.pieza || 'tobias';
  LS.usarJugador('papa');
})();
