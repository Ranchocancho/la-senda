/* La Senda · jefes del camino (v64)
   Cada jefe sale en el tramo de la ruta donde está en la historia y dura 7 días desde que aparece.
   Hay tres tipos de enfrentamiento, según lo que pasa en el libro en ese punto:
   - vencer:   se le puede derrotar (km, Forja y comida le quitan vida)
   - huir:     en la historia no se le vence ahí: hay que escapar caminando (solo cuentan los km)
   - resistir: no se le puede vencer ni dejar atrás: hay que aguantar (días cumpliendo la meta diaria)
   [desde km, hasta km, emoji, nombre, tipo, frase de la historia, arte opcional] */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;
  const J = (desde, hasta, e, n, tipo, x, arte) => ({ desde, hasta, e, n, tipo, x, arte });

  LS.JEFES_LORE = {
    anillo: [
      J(0, 215, '🐎', 'Un Jinete Negro', 'huir', 'Olfatea el camino buscando a un tal Bolsón. Los hobbits no pueden con él: solo pueden esconderse y seguir andando.'),
      J(140, 215, '🌳', 'El Viejo Hombre-Sauce', 'huir', 'Su sueño te pesa en los párpados y sus raíces se cierran. No se le vence: hay que salir del Bosque Viejo.'),
      J(170, 300, '👻', 'Los tumulares', 'huir', 'Una niebla fría, una canción que hiela. Corre colina abajo hasta la casa de la ventana encendida.'),
      J(215, 385, '🦟', 'Los mosquitos de Moscagua', 'vencer', 'Nubes de bichos que pican y cantan «nic-brec» toda la noche. A estos sí se les puede ganar.'),
      J(300, 560, '🗡️', 'Los Nueve en la Cima de los Vientos', 'vencer', 'De noche, alrededor del fuego. No se les mata, pero sí se les ahuyenta con fuego y valor.'),
      J(385, 720, '🧌', 'Los Trolls de piedra', 'vencer', 'Tres trolls discutiendo cómo cocinarte. Aguanta y entretenlos hasta que salga el sol.', 'troll'),
      J(560, 735, '🌊', 'Los Jinetes del Vado', 'huir', 'Te persiguen hasta el río. Llega a la otra orilla y deja que el agua haga el resto.'),
      J(735, 1100, '🐦‍⬛', 'Los crebain de las Tierras Brunas', 'huir', 'Bandadas de cuervos espías. Escóndete entre las rocas y no dejes de avanzar.'),
      J(1000, 1255, '🐺', 'Los huargos', 'vencer', 'Aúllan alrededor del campamento. Esta noche sí se lucha.', 'huargo'),
      J(1100, 1170, '❄️', 'La tormenta del Caradhras', 'resistir', 'La montaña no quiere que pases. No se la vence: se la aguanta, día a día.'),
      J(1170, 1215, '🐙', 'El Guardián del Agua', 'huir', 'Tentáculos en el lago oscuro, junto a las puertas. ¡Adentro, rápido!'),
      J(1215, 1255, '🪨', 'El troll de las cavernas', 'vencer', 'Entra en la Cámara de Mazarbul rompiendo la puerta. Este combate se gana.', 'troll'),
      J(1215, 1480, '🔥', 'El Balrog', 'huir', 'Una sombra de fuego en el puente. Este no es tu combate: cruza y corre hacia la luz.', 'balrog'),
      J(1255, 1950, '👹', 'Los orcos que os persiguen', 'huir', 'Bajan de las montañas siguiendo vuestro rastro. Que no os alcancen en el río.'),
      J(1950, 2180, '🦇', 'Una sombra alada sobre el río', 'vencer', 'Algo enorme tapa la luna. Un buen arco y mejor puntería la hacen caer.'),
      J(2107, 2290, '🐟', 'La criatura que os sigue', 'huir', 'Pasos descalzos en la roca, de noche. Despístala… o descubre que conoce el camino.'),
      J(2290, 2400, '🕯️', 'Las luces de las Ciénagas', 'resistir', 'Llamitas que tientan bajo el agua. No las mires: solo un paso detrás de otro.'),
      J(2400, 2620, '🐘', 'El olifante', 'huir', 'Una montaña gris que barrita. Escóndete en el helechal y sigue cuando pase.'),
      J(2560, 2675, '👑', 'El jinete de Minas Morgul', 'huir', 'Sale el ejército por la puerta de la ciudad verde. Pégate a la roca y sube.'),
      J(2620, 2780, '🕷️', 'Ella-Laraña', 'vencer', 'Un túnel que huele mal y un aguijón. Con la luz de una estrella y una espada pequeña, se la hace huir.', 'arana'),
      J(2700, 2865, '👁️', 'El Ojo que todo lo ve', 'resistir', 'No se le puede vencer con espadas. Que no te vea: camina cada día, sin pararte.', 'ojo'),
      J(2780, 2866, '👹', 'Los orcos de la llanura', 'huir', 'Columnas de orcos en marcha. Disfrázate y avanza entre ellos hasta el monte.')
    ],
    cursos: [
      J(0, 100, '👦', 'La pandilla del primo', 'huir', 'Te buscan para jugar a «cazar al primo». Corre más rápido que ellos.'),
      J(100, 215, '🧌', 'El trol de las mazmorras', 'vencer', 'Se ha colado en el baño de las chicas. Este se gana con una pluma levitando… y un buen golpe.'),
      J(135, 215, '🐕', 'El perro de tres cabezas', 'resistir', 'Vigila la trampilla. No se le vence: se le duerme con música y se pasa con calma.'),
      J(240, 305, '🌳', 'El Sauce Boxeador', 'huir', 'Ramas que golpean como puños. Sal del coche y corre hacia el castillo.'),
      J(305, 412, '🕷️', 'Las arañas del bosque', 'huir', 'Ojos y patas entre los árboles. Sigue a las arañas pequeñas… y luego corre.'),
      J(340, 412, '🐍', 'El basilisco', 'vencer', 'No le mires a los ojos. Con una espada y un ave de fuego, se le puede vencer.'),
      J(430, 600, '🌫️', 'Los dementores', 'vencer', 'El frío que te quita la alegría. Se les ahuyenta con tu recuerdo más feliz.'),
      J(525, 625, '🐺', 'El hombre lobo de la luna llena', 'huir', 'Sale la luna y tu profesor ya no es tu profesor. Corre hacia el castillo.'),
      J(655, 715, '🐉', 'El dragón de la primera prueba', 'huir', 'No hace falta vencerlo: coge el huevo dorado y vuela lejos de su fuego.'),
      J(715, 800, '🦑', 'Los grindylows del lago', 'vencer', 'Dedos verdes que tiran de tus pies bajo el agua. Suéltate a golpes.'),
      J(750, 820, '💀', 'La sombra del cementerio', 'huir', 'Este duelo no se gana todavía. Agarra la copa y vuelve a casa.'),
      J(845, 945, '🎀', 'La sapo rosa del Ministerio', 'resistir', '«No debo decir mentiras». A ella no se la vence en un día: se la aguanta hasta que cae sola.'),
      J(945, 1025, '🖤', 'Los encapuchados del Ministerio', 'huir', 'Profecías que se rompen, estanterías que caen. Corre hacia la sala del velo.'),
      J(1130, 1220, '🧟', 'Los inferi de la cueva', 'huir', 'Manos blancas que salen del lago. Fuego, barca y fuera.'),
      J(1220, 1310, '🐍', 'La serpiente del Valle de Godric', 'huir', 'Una anciana que no es quien parece. Escapa por la ventana, en plena Nochebuena.'),
      J(1310, 1375, '🐲', 'El dragón de Gringotts', 'huir', 'Ciego y encadenado. Súbete a su lomo y escapa con él por el techo.'),
      J(1340, 1400, '🏰', 'La batalla del castillo', 'resistir', 'Nadie gana esta noche solo. Aguanta, defiende las escaleras, no te rindas.'),
      J(1375, 1401, '🐍', 'La serpiente de la batalla', 'vencer', 'La última pieza. Una espada sale de un sombrero viejo.')
    ]
  };

  // láminas pintadas del bestiario (img/jefes); los que no tienen, usan su dibujo o su emoji
  LS.IMG_JEFES = {
    'Un Jinete Negro': 'a01-jinete', 'El Viejo Hombre-Sauce': 'a02-sauce', 'Los tumulares': 'a03-tumulares',
    'Los mosquitos de Moscagua': 'a04-mosquitos', 'Los Nueve en la Cima de los Vientos': 'a05-nueve', 'Los Trolls de piedra': 'a06-trolls',
    'Los Jinetes del Vado': 'a07-vado', 'Los crebain de las Tierras Brunas': 'a08-crebain', 'Los huargos': 'a09-huargos', 'La tormenta del Caradhras': 'a10-caradhras',
    'El Guardián del Agua': 'a11-guardian', 'El troll de las cavernas': 'a12-troll-cavernas', 'El Balrog': 'a13-balrog',
    'Los orcos que os persiguen': 'a14-orcos', 'Una sombra alada sobre el río': 'a15-sombra-alada', 'La criatura que os sigue': 'a16-criatura',
    'Las luces de las Ciénagas': 'a17-luces', 'El olifante': 'a18-olifante', 'El jinete de Minas Morgul': 'a19-rey-morgul',
    'Ella-Laraña': 'a20-arana', 'El Ojo que todo lo ve': 'a21-ojo', 'Los orcos de la llanura': 'a22-orcos-llanura',
    'La pandilla del primo': 'c01-pandilla', 'El trol de las mazmorras': 'c02-trol', 'El perro de tres cabezas': 'c03-perro', 'El Sauce Boxeador': 'c04-sauce',
    'Las arañas del bosque': 'c05-aranas', 'El basilisco': 'c06-basilisco', 'Los dementores': 'c07-dementores', 'El hombre lobo de la luna llena': 'c08-lobo',
    'El dragón de la primera prueba': 'c09-dragon', 'Los grindylows del lago': 'c10-grindylows',
    'La sombra del cementerio': 'c11-cementerio', 'La sapo rosa del Ministerio': 'c12-sapo', 'Los encapuchados del Ministerio': 'c13-encapuchados',
    'Los inferi de la cueva': 'c14-inferi', 'La serpiente del Valle de Godric': 'c15-serpiente-valle', 'El dragón de Gringotts': 'c16-dragon-banco',
    'La batalla del castillo': 'c17-batalla', 'La serpiente de la batalla': 'c18-serpiente'
  };
  LS.imgJefe = n => LS.IMG_JEFES[n] ? 'img/jefes/' + LS.IMG_JEFES[n] + '.jpg' : '';

  LS.TIPOS_JEFE = {
    vencer: { e: '⚔️', n: 'Derrótalo', gana: '¡Derrotado!', pierde: 'Se ha escapado… volverá a cruzarse en tu camino.', regla: 'Cada km le quita 10 de vida, cada sesión de la Forja 20, el Asalto al jefe 40 más y cada día de 5/5 en comida 10.' },
    huir: { e: '🏃', n: 'Escapa', gana: '¡Has escapado!', pierde: 'Te ha alcanzado, pero el camino sigue: la próxima vez correrás más.', regla: 'En la historia no se le vence aquí: hay que dejarlo atrás. Solo cuentan los km.' },
    resistir: { e: '🛡️', n: 'Aguanta', gana: '¡Has resistido!', pierde: 'Te ha costado, pero sigues en pie.', regla: 'No se le vence ni se le deja atrás: se le aguanta. Cuenta cada día que llegues a tu meta de km.' }
  };

  // elige el jefe del tramo: los que tocan en ese km, rotando para no repetir siempre el mismo
  LS.elegirJefe = function (rutaId, km, k) {
    const L = LS.JEFES_LORE[rutaId];
    if (L) {
      let c = L.filter(j => km >= j.desde && km < j.hasta);
      if (!c.length) { const prev = L.filter(j => j.desde <= km); c = prev.length ? [prev[prev.length - 1]] : [L[0]]; }
      return c[((k % c.length) + c.length) % c.length];
    }
    const lista = LS.JEFES[rutaId] || LS.JEFES._;
    const j = lista[((k % lista.length) + lista.length) % lista.length];
    return { e: j[0], n: j[1], tipo: 'vencer', x: '' };
  };
})();
