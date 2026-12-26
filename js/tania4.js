/* La Senda · Pergaminos de los siete cursos (v52)
   Tres datos curiosos más en cada parada del camino de Tania, que se desbloquean a medida que anda.
   Con estos, cada parada tiene cinco, como los pergaminos del Anillo. Palabras propias. */
(function () {
  const LS = window.LS;
  const ruta = LS.RUTAS.find(r => r.id === 'cursos'); if (!ruta) return;
  const MAS = {
    'Privet Drive, número 4': [
      'Little Whinging no existe, pero el condado de Surrey, al sur de Londres, sí. Rowling eligió un pueblo de casas iguales para que se notara aún más lo raro de Harry.',
      'En su cumpleaños, Dudley cuenta treinta y seis regalos y protesta porque el año anterior fueron treinta y siete.',
      'Para la película, la fachada del número 4 se rodó en una calle de verdad de Bracknell, en Berkshire. Los vecinos se acostumbraron a ver turistas haciéndose fotos.'
    ],
    'La cabaña en la roca': [
      'Las cartas de Hogwarts llegan por todas partes: por la chimenea, por debajo de la puerta y hasta dentro de los huevos del desayuno.',
      'Hagrid echa la puerta abajo justo a medianoche, en el momento exacto en que Harry cumple once años.',
      'El paraguas rosa de Hagrid esconde los trozos de su varita rota. Con él le pone a Dudley una cola de cerdo.'
    ],
    'El Callejón Diagon': [
      'Para entrar hay que pasar por el Caldero Chorreante, un pub que los muggles no ven, y tocar con la varita unos ladrillos de la pared del patio.',
      'El dinero mágico tiene su truco: diecisiete sickles de plata hacen un galeón de oro, y veintinueve knuts de bronce, un sickle.',
      'Hedwig, la lechuza que le regala Hagrid, se llama así por un nombre que Harry encuentra en su libro de Historia de la Magia.'
    ],
    'Andén nueve y tres cuartos': [
      'Para llegar al andén hay que caminar decidido contra la barrera entre los andenes nueve y diez. Mejor si vas un poco deprisa.',
      'En el tren, Harry compra de todo en el carrito. Su primer cromo de las ranas de chocolate es el de Albus Dumbledore.',
      'Hermione aparece en el compartimento buscando a Trevor, el sapo de Neville. Neville lo pierde casi en cada libro.'
    ],
    'El Sombrero Seleccionador': [
      'El sombrero dudó entre Slytherin y Gryffindor para Harry. Harry repetía para sí «Slytherin no», y el sombrero le hizo caso.',
      'El techo del Gran Comedor está hechizado para parecerse al cielo de fuera. Hermione lo había leído en «Historia de Hogwarts».',
      'Gryffindor gana la Copa de las Casas el primer año en el último momento. Los puntos que deciden son los diez que Dumbledore le da a Neville por plantar cara a sus propios amigos.'
    ],
    'La primera clase de vuelo': [
      'En la primera clase, Neville se cae de la escoba y se rompe la muñeca. Malfoy aprovecha para quitarle su recordadora.',
      'Harry vuela por la recordadora sin haber montado nunca. McGonagall le ve desde una ventana y, en vez de castigarle, le ficha para el equipo.',
      'Hoy se juega Quidditch de verdad, con un palo entre las piernas y sin volar: tiene equipos en todo el mundo y ahora se llama quadball.'
    ],
    'El espejo de Oesed': [
      'En el espejo, Harry ve a sus padres y a toda su familia sonriéndole. Ron, en cambio, se ve mayor, con la Copa de Quidditch y la insignia de delegado.',
      'Esa Navidad, Harry recibe la capa invisible de su padre con una nota sin firma. Era de Dumbledore.',
      'Dumbledore le dice a Harry que en el espejo él se ve con un par de calcetines gruesos de lana. Nunca le regalan los suficientes.'
    ],
    'La piedra filosofal': [
      'Para proteger la piedra, cada profesor puso una prueba: un perro de tres cabezas que se duerme con música, una planta que estrangula, llaves voladoras, un ajedrez gigante, un trol y un acertijo de pociones.',
      'En Estados Unidos el libro se llamó «La piedra del hechicero», porque el editor pensaba que la palabra «filosofal» no atraería a los niños.',
      'Harry consigue la piedra porque el espejo solo se la da a quien quiere encontrarla, no usarla.'
    ],
    'La visita de Dobby': [
      'Dobby aparece el día del duodécimo cumpleaños de Harry, mientras los Dursley tienen invitados a cenar. Acaba con un pudin estrellado contra el suelo.',
      'Fred, George y Ron rescatan a Harry en el coche volador de su padre, arrancando los barrotes de la ventana con una cuerda.',
      'El Ministerio le manda a Harry un aviso por hacer magia en casa, aunque la magia la hizo Dobby.'
    ],
    'La Madriguera': [
      'La casa de los Weasley parece que se va a caer: tiene pisos añadidos uno encima de otro, y se sostiene en pie con magia.',
      'Son siete hermanos: Bill, Charlie, Percy, los gemelos Fred y George, Ron y Ginny, la pequeña.',
      'Harry viaja por primera vez con polvos flu, pronuncia mal el destino y aparece en el callejón Knockturn, el barrio oscuro de los magos.'
    ],
    'El Sauce Boxeador': [
      'Harry y Ron no pueden cruzar la barrera del andén porque Dobby la ha cerrado. Por eso cogen el coche volador.',
      'Después del golpe contra el sauce, el Ford Anglia se escapa al Bosque Prohibido y se queda a vivir allí, salvaje.',
      'El sauce se plantó el año en que Remus Lupin entró en Hogwarts, para esconder un pasadizo secreto. Lo descubrirás en el tercer curso.'
    ],
    'El club de duelo': [
      'En la primera clase del club, Snape tumba a Lockhart con un hechizo de desarme. Los alumnos no lo olvidan.',
      'Malfoy hace aparecer una serpiente y Harry le habla sin darse cuenta de que lo hace en pársel. Desde ese día, medio colegio le mira raro.',
      'Lockhart se apropiaba de las hazañas de otros magos y luego les borraba la memoria. Al final se la borra a sí mismo con la varita rota de Ron.'
    ],
    'El baño de Myrtle': [
      'Myrtle la Llorona es el fantasma de una alumna que murió en ese baño hace cincuenta años. Vive en un retrete y se ofende con mucha facilidad.',
      'La entrada a la Cámara está en uno de los lavabos: en el grifo hay una serpiente grabada que solo se abre en pársel.',
      'Ese curso, Harry va a la fiesta de cumpleaños de muerte de Nick Casi Decapitado, que cumple quinientos años muerto. La comida está podrida para que los fantasmas puedan olerla.'
    ],
    'El diario de Tom Ryddle': [
      'Cuando Harry escribe en el diario, la tinta desaparece en la página y, al poco, el diario le contesta con otra letra.',
      'Quien escribe en el diario todo el curso es Ginny, que no sabe lo que le está pasando. El diario se alimenta de sus secretos.',
      'Hace cincuenta años, Ryddle culpó a Hagrid de abrir la Cámara, y le expulsaron. La mascota de Hagrid era Aragog, una araña gigante.'
    ],
    'La Cámara de los Secretos': [
      'El monstruo es un basilisco. Los alumnos no mueren porque ninguno le miró a los ojos directamente: lo vieron reflejado o a través de algo.',
      'Fawkes, el fénix de Dumbledore, le lleva a Harry el Sombrero Seleccionador, y del sombrero sale la espada de Godric Gryffindor.',
      'Harry destruye el diario clavándole un colmillo del basilisco. Años después sabrá que eso servía para mucho más.'
    ],
    'Tía Marge infla': [
      'Tía Marge cría bulldogs y su favorito se llama Ripper. Una vez tuvo a Harry subido a un árbol toda una tarde.',
      'Harry huye de casa de noche con su baúl, y en una calle oscura ve un perro negro enorme que le mira desde los arbustos.',
      'Pasa el resto del verano en el Caldero Chorreante, paseando a sus anchas por el Callejón Diagon y haciendo los deberes en una heladería.'
    ],
    'El autobús noctámbulo': [
      'Al autobús noctámbulo se le llama levantando la varita en el borde de la acera. Es morado, de tres pisos, y aparece de golpe.',
      'El conductor se llama Ernie y el revisor, Stan Shunpike, que no para de hablar.',
      'El billete cuesta once sickles; por trece te dan chocolate caliente, y por quince, una bolsa de agua caliente y un cepillo de dientes del color que elijas.'
    ],
    'Los dementores': [
      'En el tren, el profesor Lupin espanta al dementor con un patronus y luego reparte chocolate a todos.',
      'Los dementores guardan Azkaban, la cárcel de los magos, en una isla del Mar del Norte.',
      'Cuando se acerca un dementor, Harry oye los últimos momentos de su madre. Por eso se desmaya más que nadie.'
    ],
    'Hogsmeade': [
      'Hogsmeade es el único pueblo de Gran Bretaña en el que solo viven magos.',
      'Harry entra sin permiso gracias al Mapa del Merodeador, que le regalan Fred y George, y a un pasadizo que acaba en el sótano de Honeydukes.',
      'En clase de Defensa, el boggart de Neville toma la forma de Snape, y Neville lo vence imaginándolo con la ropa y el sombrero de su abuela.'
    ],
    'Buckbeak, el hipogrifo': [
      'Ese curso Hagrid empieza como profesor de Cuidado de Criaturas Mágicas. El libro de texto muerde, y hay que acariciarle el lomo para abrirlo.',
      'El hipogrifo, mitad águila y mitad caballo, ya salía en un poema italiano de 1516, el «Orlando furioso». Rowling lo cogió de las leyendas antiguas.',
      'El Ministerio condena a Buckbeak, pero Harry y Hermione lo salvan con el giratiempo, y escapa volando con Sirius.'
    ],
    'La Casa de los Gritos': [
      'La casa se ganó su fama por los aullidos que se oían hace años: eran de Lupin, que se transformaba allí en hombre lobo cuando era alumno.',
      'Peter Pettigrew vivió doce años escondido como Scabbers, la rata de Ron.',
      'Sirius es el padrino de Harry. Es un animago y puede convertirse en un perro negro enorme.'
    ],
    'El giratiempo': [
      'Hermione usa el giratiempo todo el curso para ir a más clases de las que caben en un día. Acaba agotada.',
      'Harry ve un patronus al otro lado del lago y cree que es de su padre. Era el suyo, lanzado por él mismo desde unas horas más tarde.',
      'La profesora Trelawney hace ese curso una profecía de verdad, con una voz muy rara. Luego no se acuerda de nada.'
    ],
    'El Mundial de Quidditch': [
      'La final es Irlanda contra Bulgaria. Viktor Krum atrapa la snitch, pero gana Irlanda.',
      'Las mascotas de Irlanda son leprechauns que tiran monedas de oro falso; las de Bulgaria, veelas que hipnotizan a los hombres.',
      'Esa noche, después de la fiesta, aparece en el cielo la Marca Tenebrosa por primera vez en trece años.'
    ],
    'El Cáliz de Fuego': [
      'Para participar, hay que echar un papel con tu nombre en el cáliz. Fred y George intentan colarse con una poción envejecedora y les salen barbas blancas.',
      'Ojo Loco Moody tiene un ojo mágico que ve a través de las paredes. Todo el curso es en realidad otra persona disfrazada con multijugos.',
      'Los campeones son Cedric Diggory, de Hogwarts; Fleur Delacour, de Beauxbatons; Viktor Krum, de Durmstrang… y Harry.'
    ],
    'La primera prueba: el dragón': [
      'A Harry le toca el colacuerno húngaro, el dragón más peligroso de los cuatro.',
      'Los dragones los trae desde Rumanía Charlie Weasley, que trabaja allí cuidándolos. Hagrid se los enseña a Harry a escondidas una noche.',
      'Cada campeón tiene que conseguir un huevo de oro. Dentro hay una pista que, fuera del agua, solo suena como un chillido.'
    ],
    'El baile de Navidad': [
      'Harry va al baile con Parvati Patil, y Ron con su hermana gemela, Padma. Ninguno de los dos baila mucho.',
      'Hermione va con Viktor Krum y aparece tan arreglada que al principio nadie la reconoce.',
      'En la película, el grupo que toca en el baile tiene músicos de verdad de Pulp y de Radiohead.'
    ],
    'La segunda prueba: el lago': [
      'Cada campeón tiene que rescatar del fondo del lago a la persona que más echaría de menos. A Harry le toca Ron.',
      'En el lago viven sirenas, que hablan una lengua que fuera del agua suena a chillidos, y un calamar gigante bastante pacífico.',
      'Harry descubre la pista del huevo metiéndolo en la bañera del baño de los prefectos, gracias a un consejo de Cedric.'
    ],
    'El laberinto y el cementerio': [
      'La copa del laberinto era un traslador: al tocarla, Harry y Cedric aparecen en un cementerio lejos del colegio.',
      'Voldemort recupera su cuerpo con tres cosas: hueso de su padre, carne de un servidor y sangre de su enemigo.',
      'Harry regala los mil galeones del premio a Fred y George para que abran su tienda de artículos de broma.'
    ],
    'Grimmauld Place, número 12': [
      'La casa es de la familia Black y Sirius la odia: le recuerda a sus padres. Allí vive Kreacher, un elfo viejo que refunfuña todo el día.',
      'Es el cuartel secreto de la Orden del Fénix, el grupo que lucha contra Voldemort.',
      'En una pared hay un tapiz con el árbol de la familia Black. La madre de Sirius quemó su nombre con la varita cuando él se fue de casa.'
    ],
    'El juicio en el Ministerio': [
      'Juzgan a Harry por hacer un patronus delante de Dudley para salvarlos a los dos de dos dementores.',
      'En la entrada del Ministerio hay una fuente con estatuas doradas de un mago, una bruja, un centauro, un duende y un elfo.',
      'Su vecina, la señora Figg, la de los gatos, resulta ser una squib: nacida de familia mágica, pero sin magia. Declara a favor de Harry.'
    ],
    'Umbridge': [
      'Umbridge castiga a Harry obligándole a escribir con una pluma que marca las palabras en su propia mano.',
      'Viste siempre de rosa y tiene la pared del despacho llena de platos con gatitos que maúllan.',
      'Fred y George se despiden del colegio volando en escoba por encima de todos, entre fuegos artificiales, en una de las escenas más aplaudidas de la saga.'
    ],
    'La Sala de los Menesteres': [
      'La sala aparece en el séptimo piso si pasas tres veces por delante de la pared pensando en lo que necesitas.',
      'Fue Dobby quien le habló a Harry de la sala. Él la usaba para cuidar a Winky, otra elfina.',
      'El grupo de alumnos que Harry entrena allí se llama el Ejército de Dumbledore, y al final del curso casi todos saben hacer un patronus.'
    ],
    'Los thestrals': [
      'Los thestrals solo los ve quien ha visto morir a alguien. Harry empieza a verlos este curso.',
      'Son ellos los que tiran de los carruajes que van de la estación al castillo. Antes Harry creía que iban solos.',
      'Al final del curso, Harry y sus amigos vuelan a Londres montados en thestrals.'
    ],
    'El Departamento de Misterios': [
      'En el departamento hay una sala con miles de esferas de cristal, cada una con una profecía, y otra con un arco antiguo cubierto por un velo.',
      'Hay también una sala del tiempo, con una campana de cristal donde un pájaro sale del huevo, crece, envejece y vuelve a ser huevo una y otra vez.',
      'Neville, Luna y Ginny acompañan a Harry, Ron y Hermione. Seis alumnos contra un grupo de mortífagos adultos.'
    ],
    'El profesor Slughorn': [
      'Cuando Dumbledore y Harry van a buscarle, Slughorn está escondido disfrazado de sillón.',
      'A Slughorn le encanta coleccionar alumnos brillantes o famosos. Dumbledore le convence de volver dejando que conozca a Harry.',
      'Fue profesor de Pociones de Lily, la madre de Harry, y la tenía como una de sus alumnas favoritas.'
    ],
    'El libro del Príncipe Mestizo': [
      'El libro de segunda mano está lleno de notas en los márgenes que mejoran las recetas, y Harry se convierte en el mejor de la clase de Pociones.',
      'El hechizo Sectumsempra lo inventó el Príncipe. Harry lo usa contra Draco sin saber lo que hace, y se asusta muchísimo.',
      'Cuando Ron se envenena, Harry le salva metiéndole en la boca un bezoar, una piedra que se saca del estómago de una cabra. El libro lo decía.'
    ],
    'El pensadero': [
      'Dumbledore le enseña a Harry recuerdos de la infancia y la juventud de Voldemort, para entender cómo piensa.',
      'El recuerdo más importante es de Slughorn, que lo tenía falsificado por vergüenza. Harry lo consigue gracias a la poción de la suerte.',
      'Los Gaunt, la familia de la madre de Voldemort, descendían de Salazar Slytherin, pero vivían en una choza miserable presumiendo de sangre.'
    ],
    'Los horrocruxes': [
      'Voldemort quiso partir su alma en siete trozos, porque el siete es el número más mágico: seis guardados en objetos y uno en él mismo.',
      'Los objetos son un diario, un anillo, un guardapelo, una copa, una diadema y la serpiente Nagini. Había uno más que ni él sabía que existía.',
      'Para destruir un horrocrux hace falta algo terrible, como veneno de basilisco o un fuego maldito.'
    ],
    'La cueva': [
      'Para abrir la entrada de la cueva hay que pagar con sangre, manchando la roca.',
      'Dumbledore se bebe una poción horrible para vaciar la pila y le pide a Harry que le obligue a seguir aunque suplique.',
      'Cuando los inferi les atacan, Dumbledore los aleja con un anillo de fuego. Los muertos le temen a la luz y al calor.'
    ],
    'La Torre de Astronomía': [
      'Harry lo ve todo desde la torre, inmovilizado bajo la capa invisible por un hechizo de Dumbledore.',
      'Esa noche, el fénix Fawkes canta un lamento por los terrenos y después se va de Hogwarts para siempre.',
      'Al funeral de Dumbledore van alumnos, profesores, magos de todo el país, y también las sirenas del lago y los centauros del bosque.'
    ],
    'Los siete Potter': [
      'Seis amigos toman poción multijugos para parecerse a Harry y despistar a los mortífagos. Siete Harrys volando a la vez.',
      'Esa noche, George pierde una oreja por un hechizo. Bromea con ello en cuanto se despierta.',
      'Harry se delata ante los mortífagos por usar su hechizo de siempre, el de desarmar, en vez de atacar.'
    ],
    'El Valle de Godric': [
      'Harry y Hermione visitan el Valle de Godric en Nochebuena, entre la nieve, y encuentran las tumbas de sus padres.',
      'La casa de los Potter sigue en ruinas, como la dejaron aquella noche, y los magos que pasan escriben mensajes de ánimo en un cartel de la entrada.',
      'En el mismo cementerio están enterradas la madre y la hermana de Dumbledore. Harry no sabía casi nada de su familia.'
    ],
    'Las Reliquias de la Muerte': [
      'Las tres reliquias son la varita de saúco, la más poderosa; la piedra de la resurrección y la capa de invisibilidad.',
      'Xenophilius Lovegood, el padre de Luna, lleva el símbolo de las reliquias colgado al cuello en la boda de Bill y Fleur.',
      'La piedra estaba escondida dentro de la snitch que Dumbledore le dejó a Harry en su testamento: la primera snitch que atrapó.'
    ],
    'El Refugio': [
      'El Refugio es una casita blanca en un acantilado junto al mar, en Cornualles, rodeada de conchas.',
      'Allí se recuperan Harry, Ron y Hermione después de escapar de la mansión Malfoy, junto con Luna, Dean y el señor Ollivander.',
      'Desde allí planean entrar en Gringotts con la ayuda del duende Griphook, que les pide a cambio la espada de Gryffindor.'
    ],
    'Gringotts y el dragón': [
      'Hermione entra en el banco disfrazada de Bellatrix Lestrange con poción multijugos. Le cuesta mucho poner cara de mala.',
      'En la cámara de los Lestrange todo lo que tocas se multiplica y quema. Casi les entierran las copias de oro.',
      'Allí estaba escondida la copa de Helga Hufflepuff, otro de los horrocruxes.'
    ],
    'La batalla de Hogwarts': [
      'La profesora McGonagall despierta a las estatuas y armaduras del castillo para que salgan a defenderlo.',
      'Neville saca la espada de Gryffindor del Sombrero Seleccionador y acaba con Nagini, el último horrocrux.',
      'Harry camina solo hacia el bosque para entregarse, acompañado por los espíritus de sus padres, Sirius y Lupin, gracias a la piedra.'
    ],
    'Diecinueve años después': [
      'Harry y Ginny tienen tres hijos: James, Albus Severus y Lily. Ron y Hermione, dos: Rose y Hugo.',
      'Albus tiene miedo de acabar en Slytherin. Harry le cuenta que el sombrero tiene en cuenta lo que uno elige.',
      'La historia continúa en una obra de teatro, «Harry Potter y el legado maldito», que se estrenó en Londres en 2016 y aún se representa.'
    ]
  };
  let n = 0;
  ruta.hitos.forEach(h => { const m = MAS[h.nombre]; if (m) { h.datos = (h.datos || []).concat(m); n += m.length; } });
  LS.PERGAMINOS_TANIA_V52 = n;
})();
