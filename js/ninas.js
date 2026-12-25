/* La Senda · Mi aventura: el pasaporte de sabores de Lucía y Mar, su reto semanal y los trofeos */
(function () {
  const LS = window.LS;
  LS.EDAD = { lucia: 6, mar: 9 };
  LS.CONQUISTA = 10; // bocaditos para conquistar un alimento

  /* ---------- Pasaporte: 60 alimentos de Mercadona y Consum ---------- */
  /* c6: para Lucía (6 años), frase corta. c9: para Mar (9 años), un poco más. */
  const A = (id, e, n, cat, c6, c9) => ({ id, e, n, cat, c6, c9 });
  LS.PASAPORTE = [
    A('zanahoria', '🥕', 'Zanahoria', 'verdura', 'Su color naranja ayuda a tus ojos a ver cuando hay poca luz.', 'Su naranja es betacaroteno, que tu cuerpo convierte en vitamina A. Esa vitamina ayuda a tus ojos a ver con poca luz. Cocida y con un poco de aceite se aprovecha aún mejor.'),
    A('brocoli', '🥦', 'Brócoli', 'verdura', 'Parece un arbolito. ¡Te comes un bosque!', 'Es de la familia de la col, igual que la coliflor. Tiene mucha vitamina C, y su calcio se aprovecha muy bien para los huesos.'),
    A('calabacin', '🥒', 'Calabacín', 'verdura', 'Es casi todo agua, por eso es tan suave.', 'Más del 90 % del calabacín es agua. Por eso es tan suave y se puede comer crudo en tiras finas, en tortilla o en crema.'),
    A('tomate', '🍅', 'Tomate', 'verdura', 'Hay tomates rojos, amarillos y hasta negros.', 'Su rojo se llama licopeno. Cocinado con aceite, como en el sofrito, tu cuerpo lo aprovecha mejor que crudo. Y aunque lo llamemos verdura, ¡es una fruta!'),
    A('pepino', '🥒', 'Pepino', 'verdura', 'Es fresquito y crujiente, como agua que se muerde.', 'El pepino es pariente del melón y la sandía. Por eso es tan fresco: casi todo es agua.'),
    A('pimiento', '🫑', 'Pimiento', 'verdura', 'El rojo es un pimiento verde que ha esperado más para madurar.', 'El pimiento rojo es un pimiento verde que ha madurado más: por eso es más dulce. Tiene más vitamina C que una naranja.'),
    A('espinaca', '🥬', 'Espinacas', 'verdura', 'Popeye las comía para tener fuerza.', 'Tienen mucho ácido fólico, que ayuda a fabricar células nuevas. Están ricas en tortilla, en crema o salteadas con un poco de ajo.'),
    A('coliflor', '🤍', 'Coliflor', 'verdura', 'Es como una nube blanca que se come.', 'Es prima del brócoli. Hay coliflores blancas, moradas y naranjas. Al horno con especias se pone dorada y crujiente.'),
    A('calabaza', '🎃', 'Calabaza', 'verdura', 'Es dulce, como un caramelo de verdura.', 'Su naranja, como el de la zanahoria, es betacaroteno. En crema es muy suave y un poco dulce.'),
    A('judia', '🫛', 'Judías verdes', 'verdura', 'Son como espadas verdes que crujen.', 'Las judías verdes son legumbres que se comen antes de madurar, con vaina y todo. Al vapor siguen verdes y crujientes.'),
    A('berenjena', '🍆', 'Berenjena', 'verdura', 'Es morada por fuera y blanca por dentro.', 'Su color morado viene de unos pigmentos llamados antocianinas, los mismos que tienen los arándanos. Al horno se vuelve muy cremosa.'),
    A('guisante', '🟢', 'Guisantes', 'verdura', 'Son bolitas verdes que saltan en el plato.', 'Los guisantes son legumbres, como las lentejas, pero se comen tiernos. Tienen proteína para tus músculos.'),
    A('champinon', '🍄', 'Champiñón', 'verdura', 'No es una planta: ¡es un hongo!', 'Los champiñones no son plantas ni animales: son hongos. Crecen en sitios oscuros y húmedos.'),
    A('alcachofa', '🌵', 'Alcachofa', 'verdura', 'Es una flor que todavía no se ha abierto.', 'La alcachofa es una flor cerrada. Si se deja crecer, se abre y sale una flor morada.'),
    A('kiwi', '🥝', 'Kiwi', 'fruta', 'Es peludo por fuera y verde por dentro.', 'Un kiwi tiene más vitamina C que una naranja del mismo peso. Sus semillitas negras se comen.'),
    A('mandarina', '🍊', 'Mandarina', 'fruta', 'Se pela con las manos, ¡sin cuchillo!', 'Es una fruta de invierno, de los campos de Valencia. Cada gajo tiene vitamina C.'),
    A('fresa', '🍓', 'Fresa', 'fruta', 'Lleva sus semillas por fuera, como puntitos.', 'Las fresas llevan sus semillas por fuera: tiene unas doscientas. Y tienen mucha vitamina C.'),
    A('pera', '🍐', 'Pera', 'fruta', 'Cuando está madura es blandita y muy jugosa.', 'Las peras maduran mejor fuera del árbol. Tienen mucha fibra, sobre todo en la piel.'),
    A('mango', '🥭', 'Mango', 'fruta', 'Es naranja por dentro y muy dulce.', 'El mango viene de la India, pero ahora también se cultiva en Málaga. Su naranja es betacaroteno, como el de la zanahoria.'),
    A('pina', '🍍', 'Piña', 'fruta', 'Tiene corona como una reina.', 'Una piña tarda casi dos años en crecer. Tiene una sustancia que hace cosquillas en la lengua.'),
    A('melon', '🍈', 'Melón', 'fruta', 'Es fresquito y muy dulce en verano.', 'El melón es casi todo agua, perfecto para el calor. Es pariente del pepino.'),
    A('sandia', '🍉', 'Sandía', 'fruta', 'Es verde por fuera y roja por dentro.', 'Su rojo es licopeno, el mismo pigmento del tomate. Es más del 90 % agua.'),
    A('arandanos', '🫐', 'Arándanos', 'fruta', 'Son bolitas azules que pintan la lengua.', 'Su azul viene de las antocianinas. Son pequeños y se pueden comer de un bocado.'),
    A('granada', '❤️', 'Granada', 'fruta', 'Dentro tiene cientos de joyitas rojas.', 'Una granada puede tener cientos de granos. La ciudad de Granada lleva una en su escudo.'),
    A('platano', '🍌', 'Plátano', 'fruta', 'Es la fruta que viene con su propio envoltorio.', 'El plátano de Canarias tiene motitas negras cuando está maduro. Da energía para jugar.'),
    A('lenteja', '🟤', 'Lentejas', 'legumbre', 'Son pequeñas como botones.', 'Las lentejas tienen hierro, que lleva el oxígeno por tu sangre. Con un poco de tomate o pimiento se aprovecha mejor.'),
    A('garbanzo', '🟡', 'Garbanzos', 'legumbre', 'Tienen forma de carita con nariz.', 'Se cultivan desde hace miles de años. Con ellos se hace el hummus y el cocido.'),
    A('alubia', '⚪', 'Alubias', 'legumbre', 'Las hay blancas, rojas y negras.', 'Hay alubias de muchos colores. Tienen proteína y mucha fibra para que tu tripa funcione bien.'),
    A('hummus', '🫓', 'Hummus', 'legumbre', 'Es crema de garbanzos para mojar.', 'El hummus es crema de garbanzos con sésamo y limón. Se moja con pan o con palitos de zanahoria.'),
    A('edamame', '🫛', 'Edamame', 'legumbre', 'Son vainas de soja: se aprietan y sale la bolita.', 'Es soja verde, muy popular en Japón. Se aprieta la vaina y salen las semillas, que son las que se comen.'),
    A('merluza', '🐟', 'Merluza', 'pescado', 'Es un pescado blanco y suave.', 'La merluza es un pescado blanco, con poca grasa y muy suave. Es de los pescados que más se comen en España.'),
    A('salmon', '🍣', 'Salmón', 'pescado', 'Es rosa y nada contra la corriente de los ríos.', 'El salmón es pescado azul: tiene omega-3, una grasa buena para tu cerebro y tu corazón. Su rosa viene de lo que come.'),
    A('sardina', '🐠', 'Sardina', 'pescado', 'Son pequeñas y nadan en grupos enormes.', 'Las sardinas viajan en bancos de miles. Las de lata tienen espinas blanditas que se comen y dan calcio a tus huesos.'),
    A('boqueron', '🐟', 'Boquerón', 'pescado', 'Es un pez pequeño y plateado que brilla.', 'El boquerón es pescado azul, como la sardina. En Málaga son famosos fritos.'),
    A('gamba', '🦐', 'Gamba', 'pescado', 'Cuando se asusta, nada hacia atrás.', 'Las gambas son crustáceos, como los cangrejos. Si se asustan, escapan nadando hacia atrás con un golpe de cola. Se vuelven rosas al cocinarlas.'),
    A('mejillon', '🦪', 'Mejillón', 'pescado', 'Vive pegado a las rocas con hilos.', 'Los mejillones se pegan a las rocas con unos hilos muy fuertes. Tienen mucho hierro.'),
    A('bacalao', '🐟', 'Bacalao', 'pescado', 'Vive en mares muy fríos, casi helados.', 'El bacalao vive en el Atlántico norte, en aguas heladas. Se come fresco o en salazón; el salado hay que tenerlo en agua un par de días para quitarle la sal.'),
    A('dorada', '🐠', 'Dorada', 'pescado', 'Tiene una raya dorada entre los ojos.', 'Se llama dorada por la franja de color oro que tiene entre los ojos. Es un pescado blanco y suave, muy rico al horno o a la sal.'),
    A('lubina', '🐟', 'Lubina', 'pescado', 'Es un pez plateado de carne blanca.', 'La lubina vive cerca de las costas y en las desembocaduras de los ríos. Su carne blanca es muy suave y tiene pocas espinas.'),
    A('atun', '🥫', 'Atún en lata', 'pescado', 'El atún es un pez enorme que nada muy rápido.', 'Los atunes son de los peces más rápidos del mar. El de lata es pescado azul con omega-3, y queda rico en ensaladas, con tomate o en empanada.'),
    A('caballa', '🐟', 'Caballa', 'pescado', 'Tiene rayas en la espalda, como un tigre del mar.', 'La caballa es pescado azul con mucho omega-3 y vitamina D. Es barata y en lata se come muy fácil.'),
    A('pescadilla', '🐟', 'Pescadilla', 'pescado', 'La pescadilla es una merluza pequeña.', 'La pescadilla es una merluza joven. A veces se sirve frita con la cola en la boca, como si se persiguiera a sí misma.'),
    A('rape', '🎣', 'Rape', 'pescado', 'Lleva una caña de pescar en la cabeza.', 'El rape tiene en la cabeza una especie de caña de pescar que mueve para atraer a otros peces. Su carne solo tiene una espina central, sin espinitas.'),
    A('lenguado', '🐟', 'Lenguado', 'pescado', 'Es plano y tiene los dos ojos en el mismo lado.', 'Cuando nace tiene un ojo a cada lado, como los demás peces. Al crecer, un ojo se pasa al otro lado y vive tumbado en el fondo del mar.'),
    A('trucha', '🐟', 'Trucha', 'pescado', 'Vive en ríos de agua fría y tiene puntitos en la piel.', 'La trucha vive en ríos fríos de montaña y tiene la piel llena de puntitos. También tiene omega-3.'),
    A('calamar', '🦑', 'Calamar', 'pescado', 'Tiene diez brazos y echa tinta.', 'El calamar tiene ocho brazos y dos tentáculos largos para cazar. Cuando se asusta, suelta tinta para esconderse.'),
    A('sepia', '🦑', 'Sepia', 'pescado', 'Cambia de color para esconderse.', 'La sepia puede cambiar de color en un instante para camuflarse. Con tinta de sepia o de calamar se hace el arroz negro.'),
    A('pulpo', '🐙', 'Pulpo', 'pescado', 'Tiene ocho brazos llenos de ventosas.', 'El pulpo tiene tres corazones y es muy listo: sabe abrir botes. En Galicia se come «a feira», con pimentón y aceite.'),
    A('almeja', '🐚', 'Almejas', 'pescado', 'Vive escondida en la arena, entre dos conchas.', 'Las almejas viven enterradas en la arena y se abren al cocinarlas. Tienen mucho hierro.'),
    A('pollo', '🍗', 'Pollo', 'carne', 'Tiene mucha proteína para que tus músculos crezcan.', 'El pollo tiene mucha proteína para tus músculos. La pechuga es la parte con menos grasa; el muslo es más jugoso.'),
    A('pavo', '🦃', 'Pavo', 'carne', 'El pavo es un pájaro grande que hace «glu, glu».', 'El pavo es primo del pollo. Su carne tiene mucha proteína y muy poca grasa. En muchos países se asa entero en Navidad.'),
    A('lomo', '🥩', 'Lomo de cerdo', 'carne', 'Es una carne suave y jugosa.', 'El lomo de cerdo tiene mucha vitamina B1, que ayuda a tu cuerpo a sacar energía de la comida.'),
    A('ternera', '🥩', 'Ternera', 'carne', 'La ternera es carne de vaca joven.', 'La ternera tiene hierro del tipo que mejor se aprovecha, el que lleva el oxígeno por tu sangre a todo el cuerpo.'),
    A('albondiga', '🧆', 'Albóndigas', 'carne', 'Son bolitas de carne picada. ¡Puedes ayudar a hacerlas!', 'La carne picada está cortada en trocitos muy pequeños. Por eso las albóndigas y hamburguesas se cocinan siempre bien hechas por dentro.'),
    A('conejo', '🥘', 'Conejo', 'carne', 'Va en la paella valenciana, junto al pollo.', 'La paella valenciana de verdad lleva pollo y conejo. Su carne tiene muy poca grasa.'),
    A('cordero', '🍖', 'Cordero', 'carne', 'Es muy típico asado en las fiestas.', 'El cordero asado es típico de Castilla. Tiene más grasa que el pollo, y por eso es tan jugoso.'),
    A('huevo', '🥚', 'Huevo', 'otros', 'Se puede comer de muchas formas: cocido, en tortilla, revuelto…', 'Un huevo tiene proteínas de muy buena calidad para tus músculos. Se puede cocinar de más de diez formas distintas.'),
    A('yogur', '🥛', 'Yogur natural', 'otros', 'Tiene bichitos buenos que cuidan tu tripa.', 'El yogur se hace con bacterias buenas que convierten la leche en yogur. Tiene calcio para tus huesos y dientes.'),
    A('aceituna', '🫒', 'Aceituna', 'otros', 'Con ellas se hace el aceite de oliva.', 'De las aceitunas se saca el aceite de oliva. España es el país que más aceite de oliva produce del mundo.'),
    A('avena', '🌾', 'Avena', 'otros', 'Son copos que se ablandan en la leche.', 'La avena tiene una fibra especial que ayuda al corazón. Con leche y fruta es un desayuno de explorador.')
  ];
  LS.CAT_PAS = { verdura: ['🥦', 'Verduras'], fruta: ['🍓', 'Frutas'], legumbre: ['🫘', 'Legumbres'], pescado: ['🐟', 'Pescados'], carne: ['🍗', 'Carnes'], otros: ['🥚', 'Otros'] };
  LS.pasAli = id => LS.PASAPORTE.find(a => a.id === id);

  /* ---------- Retos semanales: todos acaban en probar ---------- */
  const R = (id, e, t, x, n) => ({ id, e, t, x, n });
  LS.RETOS_NINA = [
    R('tres', '👅', 'Tres bocaditos exploradores', 'Prueba un bocadito de 3 alimentos del pasaporte. Solo un bocadito: no hace falta acabarlo.', 3),
    R('repite', '🔁', 'El mismo, tres veces', 'Elige un alimento que «todavía no» te guste y prueba un bocadito en 3 días distintos. Cuantas más veces se prueba, más fácil es que guste.', 3),
    R('arcoiris', '🌈', 'Bocaditos arcoíris', 'Prueba algo rojo, algo naranja y algo verde.', 3),
    R('super', '🛒', 'Del súper a la boca', 'En el súper, elige tú una fruta o verdura y pruébala en casa.', 1),
    R('chef', '👩‍🍳', 'Chef y catadora', 'Ayuda a preparar un plato y prueba un bocadito de lo que has cocinado. Lo que cocinas tú sabe mejor.', 1),
    R('papa', '🥾', 'Probamos a la vez', 'Prueba un alimento a la vez que papá: los dos un bocadito, ¡a la de tres!', 2),
    R('formas', '🔀', 'Mismo alimento, otra forma', 'Prueba un alimento de dos formas distintas: crudo y cocinado, en crema y en trocitos…', 2),
    R('ojos', '🙈', 'Detective del sabor', 'Con los ojos cerrados, prueba 3 trocitos de fruta y adivina cuáles son.', 3),
    R('brocheta', '🍢', 'La brocheta mágica', 'Monta una brocheta de fruta con 3 frutas y prueba cada una.', 3),
    R('mar', '🐟', 'Exploradora del mar', 'Prueba un bocadito de 2 pescados o mariscos distintos.', 2),
    R('legum', '🫘', 'Legumbre aventurera', 'Prueba 2 legumbres distintas: lentejas, garbanzos, alubias, hummus o edamame.', 2),
    R('moja', '🥣', 'Moja y prueba', 'Prueba 3 verduras crudas mojadas en hummus o yogur.', 3),
    R('caras', '😋', 'Pon cara al sabor', 'Prueba 3 bocaditos y elige su cara en el pasaporte.', 3),
    R('crujiente', '🥕', 'Crujientes', 'Prueba 2 verduras crudas que crujan: zanahoria, pepino, pimiento…', 2),
    R('crema', '🥄', 'Cuchara valiente', 'Prueba una crema de verdura: calabaza, calabacín, zanahoria…', 1),
    R('familia', '🍽️', 'Cena de exploradores', 'En una cena, toda la familia prueba a la vez un alimento que alguien no haya probado nunca.', 1),
    R('compara', '⚖️', '¿Cuál te gusta más?', 'Prueba dos variedades del mismo alimento: pera y manzana, tomate rojo y cherry, uva verde y negra…', 2),
    R('nuevo', '✨', 'Un sello nuevo', 'Prueba un alimento del pasaporte que todavía no tenga ningún sello.', 1),
    R('cuatro', '🎯', 'Cuatro sellos para uno', 'Elige un alimento y llévalo 4 sellos más cerca de conquistarlo.', 4),
    R('forma', '⭐', 'Fruta con forma', 'Prueba fruta cortada con forma divertida: estrellas, caras, barcos…', 2),
    R('pais', '🌍', 'Viaje por el mundo', 'Prueba un sabor de otro país: mango, hummus, edamame o piña.', 1),
    R('huerto', '🌿', 'Lo que crece', 'Prueba 2 verduras que crezcan bajo tierra o en la planta: zanahoria, calabacín, tomate, pimiento…', 2),
    R('herm', '👭', 'Reto de hermanas', 'Lucía y Mar prueban juntas el mismo alimento y comparan sus caras.', 1),
    R('desayuno', '🌅', 'Desayuno explorador', 'Prueba una fruta distinta en 2 desayunos.', 2),
    R('carne2', '🍗', 'Carnívora valiente', 'Prueba un bocadito de 2 carnes distintas: pollo, pavo, lomo, ternera…', 2),
    R('pezNuevo', '🎣', 'Pez nuevo', 'Prueba un pescado o marisco del pasaporte que nunca hayas probado.', 1),
    R('albond', '🧆', 'Manos en la masa', 'Ayuda a hacer albóndigas o hamburguesas caseras y prueba un bocadito.', 1),
    R('cocciones', '🍳', 'Plancha, horno o guiso', 'Prueba la misma carne o pescado cocinado de 2 formas distintas.', 2),
    R('marisco', '🦑', 'Tesoros del mar', 'Prueba un marisco: gambas, calamares, sepia, pulpo, mejillones o almejas.', 1)
  ];
  LS.retoNinaSemana = lunes => {
    const k = Math.round((Date.parse(lunes) - Date.parse('2026-11-30')) / (7 * 864e5));
    return LS.RETOS_NINA[((k % LS.RETOS_NINA.length) + LS.RETOS_NINA.length) % LS.RETOS_NINA.length];
  };

  /* ---------- Rangos, medallas y estrellas ---------- */
  LS.RANGOS_NINA = [[0, '🌱', 'Aprendiz del sabor'], [30, '🧭', 'Exploradora'], [100, '🗺️', 'Aventurera'], [250, '🛡️', 'Guardiana del sabor'], [500, '👑', 'Leyenda del sabor']];
  LS.estadoPas = (cfg, perfil) => {
    const P = ((cfg.pas || {})[perfil]) || {}, B0 = P.b || {}, RT = P.r || {}, B = {};
    let pendientes = 0;
    Object.keys(B0).forEach(k => { const arr = B0[k] || []; B[k] = arr.filter(x => !x.p); pendientes += arr.length - B[k].length; });
    const probados = Object.keys(B).filter(k => (B[k] || []).length);
    const conq = probados.filter(k => B[k].length >= LS.CONQUISTA);
    const bocadosTot = probados.reduce((s, k) => s + B[k].length, 0);
    const porDia = {}; probados.forEach(k => B[k].forEach(x => porDia[x.f] = (porDia[x.f] || 0) + 1));
    const estBoc = Object.values(porDia).reduce((s, n) => s + Math.min(n, 5), 0);
    const retosOk = Object.values(RT).filter(r => r && r.ok).length;
    const trofOk = Object.values(cfg.trofeos || {}).filter(t => t && !t.borrado && t.para === perfil && LS.trofeoEstado(cfg, t).ok).length;
    const estrellas = estBoc + conq.length * 10 + retosOk * 15 + trofOk * 20;
    let rango = LS.RANGOS_NINA[0], sig = null;
    LS.RANGOS_NINA.forEach((r, i) => { if (estrellas >= r[0]) { rango = r; sig = LS.RANGOS_NINA[i + 1] || null; } });
    const gusta = probados.filter(k => B[k].some(x => x.c === 'si')).length;
    const cats = c => probados.filter(k => (LS.pasAli(k) || {}).cat === c).length;
    const medallas = [
      ['🥇', 'Primer bocadito', probados.length >= 1],
      ['🖐️', 'Cinco sabores', probados.length >= 5],
      ['🔟', 'Diez sabores', probados.length >= 10],
      ['🏰', 'Primera conquista', conq.length >= 1],
      ['🐉', 'Tres conquistas', conq.length >= 3],
      ['😋', 'Cinco «me gusta»', gusta >= 5],
      ['🥦', 'Amiga de las verduras', cats('verdura') >= 5],
      ['🍓', 'Frutera', cats('fruta') >= 5],
      ['🐟', 'Sirena del sabor', cats('pescado') >= 3],
      ['🫘', 'Legumbrera', cats('legumbre') >= 3],
      ['🍗', 'Carnívora valiente', cats('carne') >= 3],
      ['🧜', 'Reina del mar', cats('pescado') >= 8],
      ['🎯', 'Reto cumplido', retosOk >= 1],
      ['🌟', 'Cinco retos', retosOk >= 5],
      ['🗺️', 'Pasaporte medio lleno', probados.length >= 30],
      ['🏅', 'Pasaporte completo', probados.length >= 60]
    ];
    return { B, B0, RT, probados, conq, bocadosTot, estrellas, rango, sig, gusta, medallas, retosOk, pendientes };
  };

  /* ---------- Trofeos de papá y Lorena: una condición, sin plazo ---------- */
  LS.COND_TROFEO = {
    bocados: ['👅', 'Probar bocaditos', 'bocaditos'],
    nuevos: ['✨', 'Probar alimentos nuevos', 'alimentos nuevos'],
    conquista: ['🏰', 'Conquistar alimentos', 'alimentos conquistados'],
    retos: ['🎯', 'Cumplir retos semanales', 'retos cumplidos'],
    alimento: ['🔁', 'Probar un alimento concreto', 'bocaditos de']
  };
  LS.trofeoEstado = (cfg, t) => {
    const P = ((cfg.pas || {})[t.para]) || {}, B = {}, d = t.desde || '0000';
    Object.entries(P.b || {}).forEach(([k, arr]) => B[k] = (arr || []).filter(x => !x.p));
    let v = 0;
    const k = t.cond && t.cond.k, n = Number(t.cond && t.cond.n) || 1;
    if (k === 'bocados') Object.values(B).forEach(arr => v += (arr || []).filter(x => x.f >= d).length);
    if (k === 'alimento') v = (B[t.cond.ali] || []).filter(x => x.f >= d).length;
    if (k === 'nuevos') v = Object.values(B).filter(arr => arr && arr.length && arr[0].f >= d).length;
    if (k === 'conquista') v = Object.values(B).filter(arr => arr && arr.length >= LS.CONQUISTA && arr[LS.CONQUISTA - 1].f >= d).length;
    if (k === 'retos') v = Object.values(P.r || {}).filter(r => r && r.ok && r.ok >= d).length;
    return { v: Math.min(v, n), n, ok: v >= n };
  };
  LS.trofeoTexto = t => {
    const C = LS.COND_TROFEO[t.cond.k] || ['🏆', '', ''], n = t.cond.n;
    if (t.cond.k === 'alimento') { const a = LS.pasAli(t.cond.ali) || { n: '?' }; return `Probar ${n} ${n == 1 ? 'bocadito' : 'bocaditos'} de ${a.n.toLowerCase()}`; }
    return `${C[1]}: ${n}`;
  };
})();

/* ---------- Para los padres: tomo Familia ---------- */
(function () {
  const LS = window.LS;
  LS.REFERENCIAS.push(
    { id: 'wardle03', e: '🫑', tema: 'familia', t: 'Probar a diario la verdura que no gusta', org: 'Wardle y col., Appetite', año: 2003, tipo: 'Ensayo aleatorizado (156 familias)', url: 'https://pubmed.ncbi.nlm.nih.gov/12781165/',
      res: 'Padres de niños de 2 a 6 años eligieron una verdura que su hijo rechazaba. Un grupo le ofreció un bocadito cada día durante 14 días; otro recibió solo consejos y un folleto.',
      claves: ['Con el bocadito diario, a los niños les gustó más la verdura y comieron más que en los otros grupos.', 'Dar información sobre nutrición no cambió nada.', 'Otros estudios hablan de 8 a 15 probaduras para que un alimento nuevo empiece a gustar.'],
      para: 'Por eso el pasaporte pide 10 bocaditos para conquistar un alimento: es la cantidad que suele hacer falta.', lim: 'Niños más pequeños que Lucía y Mar, aunque el mecanismo es el mismo.' },
    { id: 'galloway06', e: '🥣', tema: 'familia', t: '«Acábate la sopa»: cuando presionar sale al revés', org: 'Galloway y col., Appetite', año: 2006, tipo: 'Ensayo experimental', url: 'https://pure.psu.edu/en/publications/finish-your-soup-counterproductive-effects-of-pressuring-children/',
      res: 'Niños en edad preescolar tomaron dos sopas varias veces: con una se les presionaba para comer y con la otra no.',
      claves: ['Los niños comieron bastante más cuando no se les presionaba.', 'Con presión hicieron muchos más comentarios negativos sobre la comida.'],
      para: 'Se ofrece, se prueba un bocadito y ya está. Nada de «hasta que no te lo acabes».', lim: 'Niños pequeños y un experimento de laboratorio.' },
    { id: 'corsini11', e: '⭐', tema: 'familia', t: 'Pegatinas por probar', org: 'Corsini, Cooke y col., Public Health Nutrition', año: 2011, tipo: 'Ensayo aleatorizado', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10271312',
      res: 'Comparó ofrecer un bocadito diario de una verdura no aceptada, con o sin una pegatina como premio por probarla.',
      claves: ['La pegatina por probar ayudó a conseguir las probaduras que hacen falta para que guste.', 'El premio es por probar un bocadito, no por comerse el plato.', 'El premio no es comida: «si te comes esto, te doy postre» puede hacer que guste menos.'],
      para: 'Las estrellas y sellos del pasaporte son la pegatina. Los premios de los trofeos, mejor planes que dulces.', lim: 'Niños de 4 a 6 años y pocas semanas de seguimiento.' }
  );
  const L = LS.LECTURAS;
  const p = (id, e, t, txt, prueba, doc) => { const r = LS.refPorId(doc); L.push({ id, e, tema: 'familia', t, txt, prueba, doc, fuente: r ? [`${r.org} (${r.año})`, r.url] : null }); };
  p('fa6', '🔁', 'Diez bocaditos',
    ['Un alimento nuevo suele necesitar entre 8 y 15 probaduras para empezar a gustar.',
      'En un ensayo, ofrecer cada día un bocadito de la verdura rechazada funcionó; darles información sobre nutrición, no.',
      'Por eso el pasaporte de las niñas conquista un alimento con 10 sellos, le guste o todavía no.'],
    'Elige con ellas un alimento «todavía no» y ofréceselo un bocadito varios días.', 'wardle03');
  p('fa7', '🚫', 'Presionar sale al revés',
    ['Cuando a los niños se les presiona para comer, comen menos y dicen muchas más cosas negativas de la comida.',
      'Funciona mejor ofrecer, poner el ejemplo y dejar que decidan cuánto.'],
    'En la próxima comida, cambia «acábatelo» por «¿te atreves con un bocadito?».', 'galloway06');
  p('fa8', '⭐', 'Premiar el bocadito, no el plato',
    ['Una pegatina por probar ayuda a que los niños hagan las probaduras que necesitan.',
      'Lo que no funciona es usar la comida como premio: «si te comes la verdura, te doy postre» puede hacer que la verdura guste menos.'],
    'Cuando les pongas un trofeo, que el premio sea un plan: elegir la peli, un parque, un juego.', 'corsini11');
  const T = LS.tomoPorId('familia');
  T.ideas.push(['salud', 'Un alimento nuevo suele necesitar entre 8 y 15 probaduras para gustar.'], ['salud', 'Presionar para comer hace que coman menos.'], ['salud', 'Premiar probar (con pegatinas, no con comida) ayuda.']);
  T.mitos.push(['Si no le gusta a la primera, no le gustará.', 'Suele hacer falta probarlo muchas veces.'], ['Hay que acabarse el plato.', 'La presión hace que coman menos y peor.']);
  T.con.push(['tab', 'cofre', '🗺️ Los pasaportes de las niñas']);
})();
