/* La Senda · El calendario de verdad (v56)
   Fechas que coinciden con las de los libros: ese día hay una nota especial y la viñeta se adorna
   (fuegos de Gandalf, velas flotantes, calabazas, nieve…). Y la luna de esta noche, la de verdad, en el cielo del mundo vivo.
   Las fechas de la Comarca que da el señor Tolkien se parecen mucho a las nuestras; usamos el mismo día del mes. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;
  // [mes-día, para quién (p: papá, t: Tania, a: los dos), adorno, título, texto]
  const F = [
    ['01-03', 'p', 'velas', 'El cumpleaños del señor Tolkien', 'El señor Tolkien nació un 3 de enero de 1892, en Bloemfontein, Sudáfrica. Cada año, sus lectores de todo el mundo levantan su vaso a las nueve de la noche, hora de cada sitio, y brindan por «el Profesor». Tú puedes hacerlo con agua o con un té: lo que cuenta es el gesto.'],
    ['01-06', 'a', 'estrella', 'Noche de Reyes', 'Hoy los Reyes Magos llegan siguiendo una estrella, después de un viaje larguísimo a pie y en camello. Los caminantes de verdad siempre han seguido estrellas. Ojalá te hayan dejado algo bonito, y si no, que sea el paseo de hoy.'],
    ['01-09', 't', 'velas', 'El cumpleaños de Snape', 'La autora contó que Severus Snape nació un 9 de enero. Nadie le cantó nunca el cumpleaños feliz en Hogwarts, que se sepa. Hoy, si quieres, se lo cantas tú bajito. Seguro que pondría mala cara.'],
    ['01-15', 'p', null, 'El puente de Khazad-dûm', 'Tal día como hoy, en el calendario de la Comarca, Gandalf se enfrentó al Balrog en el puente de Moria y cayó al abismo. La Compañía salió llorando al sol de la tarde. Si hoy te cuesta salir a andar, piensa que ellos siguieron sin su guía.'],
    ['02-26', 'p', null, 'La Compañía se rompe', 'Un 26 de febrero, junto a las cataratas de Rauros, la Compañía del Anillo se separó: Boromir cayó defendiendo a Merry y Pippin, los orcos se los llevaron y Frodo y Sam cruzaron el río solos. Desde hoy, cada uno con su camino.'],
    ['03-01', 't', 'banderines', 'El cumpleaños de Ron', 'Ron Weasley nació un 1 de marzo. En su cumpleaños de sexto curso se comió unos bombones con filtro de amor que no eran para él, y casi lo envenenan después. No fue su mejor cumpleaños. Que el tuyo, cuando toque, sea mejor.'],
    ['03-15', 'p', null, 'Los Campos del Pelennor', 'Un 15 de marzo, al amanecer, sonaron los cuernos de Rohan sobre los campos de Minas Tirith. Ese día Éowyn y Merry vencieron al Rey Brujo, cayó Théoden y llegó Aragorn en los barcos negros. La batalla más grande del libro.'],
    ['03-25', 'p', 'fuegos', 'El Anillo cae al fuego', 'Hoy es el día: un 25 de marzo se destruyó el Anillo en el Monte del Destino. En Gondor, desde entonces, el año empieza hoy. Y en todo el mundo es el Día de Leer a Tolkien. Lee un capítulo, aunque sea corto, y da un paseo largo en honor de dos hobbits muy cansados.'],
    ['04-23', 'a', 'banderines', 'Día del Libro', 'Hoy es el Día del Libro, porque un 23 de abril de 1616 murieron Cervantes y Shakespeare, más o menos, que las fechas de entonces eran un lío. En Cataluña es Sant Jordi: se regalan rosas y libros. Regálate un ratito para leer.'],
    ['05-01', 'p', 'banderines', 'Aragorn, coronado', 'Un 1 de mayo, ante la puerta de Minas Tirith, Aragorn fue coronado rey. Frodo le llevó la corona y Gandalf se la puso. Ese mismo día encontraron en la montaña un retoño del Árbol Blanco. Después de tanto camino, una corona y un árbol nuevo.'],
    ['05-02', 't', 'velas', 'La batalla de Hogwarts', 'Un 2 de mayo de 1998 terminó la batalla de Hogwarts. Muchos cayeron defendiendo el castillo, y Voldemort fue vencido para siempre. En las películas, los profesores levantan sus varitas encendidas en señal de duelo. Hoy, si quieres, enciende una vela.'],
    ['06-23', 'a', 'hoguera', 'La víspera de San Juan', 'Esta noche es la más corta del año, la de las hogueras, las hierbas y el agua que enseña el futuro. Los hobbits celebran por estas fechas su fiesta de Mediados del Verano, con banquetes y fuegos. Salta una hoguerita, aunque sea imaginaria, y quema algo que ya no quieras llevar.'],
    ['06-26', 't', 'banderines', 'El nacimiento del primer libro', 'Un 26 de junio de 1997 se publicó en el Reino Unido Harry Potter y la piedra filosofal, con una tirada pequeñísima: unos quinientos ejemplares en tapa dura, la mayoría para bibliotecas. Hoy esos ejemplares valen una fortuna. Todo empezó pequeño.'],
    ['07-29', 'p', 'banderines', 'El libro sale a la luz', 'Un 29 de julio de 1954 se publicó La Comunidad del Anillo, la primera parte de El Señor de los Anillos. El editor pensaba que perdería dinero. Hoy es uno de los libros más leídos del mundo. Si algo te importa, sácalo a la luz.'],
    ['07-30', 't', null, 'El cumpleaños de Neville', 'Neville Longbottom nació un 30 de julio, un día antes que Harry. La profecía pudo haber sido sobre él. Al final, el chico al que se le olvidaba todo fue quien acabó con la última serpiente. Felicidades, Neville.'],
    ['07-31', 't', 'banderines', 'El cumpleaños de Harry', 'Hoy cumplen años Harry Potter y su autora. Harry recibió su primera tarta de cumpleaños de Hagrid, aplastada en un bolsillo, con «Feliz cumpleaños» escrito en verde. Hoy se merece una tarta. Tú, un paseo largo y una porción pequeña.'],
    ['09-01', 't', 'banderines', 'Sale el Expreso de Hogwarts', 'Hoy, a las once en punto, sale el Expreso de Hogwarts del andén nueve y tres cuartos. Es el día de empezar. Si tenías algo pendiente de empezar, hoy es un buen día para subirte al tren.'],
    ['09-02', 'p', null, 'Adiós al señor Tolkien', 'Un 2 de septiembre de 1973 murió el señor Tolkien, a los ochenta y un años. Está enterrado en Oxford junto a su esposa Edith, bajo los nombres de Beren y Lúthien. Hoy, un paseo tranquilo en su memoria, mirando árboles, que era lo que más le gustaba.'],
    ['09-19', 't', null, 'El cumpleaños de Hermione', 'Hermione Granger nació un 19 de septiembre. Es casi un año mayor que Harry y Ron, aunque del mismo curso. Por su cumpleaños, seguro que pediría libros. Y que alguien hiciera los deberes a tiempo.'],
    ['09-21', 'p', null, 'Nace El hobbit', 'Un 21 de septiembre de 1937 se publicó El hobbit. La primera tirada se agotó antes de Navidad. Todo lo que vino después, la Comarca, Frodo, el Anillo, salió de aquel libro para niños que el señor Tolkien escribió para sus hijos.'],
    ['09-22', 'p', 'fuegos', 'Cumpleaños de Bilbo y Frodo', 'Hoy es el cumpleaños de Bilbo y de Frodo, y en todo el mundo se celebra el Día del Hobbit. Bilbo cumplió ciento once en una fiesta con fuegos artificiales de Gandalf y desapareció delante de todos. Los hobbits, en su cumpleaños, hacen regalos a los demás. ¿A quién le haces tú uno hoy?'],
    ['09-23', 'p', null, 'Frodo sale de Bolsón Cerrado', 'Tal día como hoy, por la noche, Frodo salió de Bolsón Cerrado con Sam y Pippin, a pie, por los campos. Ese mismo día llegaban los Jinetes Negros a Hobbiton. Todo viaje empieza con una puerta que se cierra detrás.'],
    ['10-06', 'p', null, 'Ataque en la Cima de los Vientos', 'Un 6 de octubre, de noche, los Jinetes Negros atacaron a los hobbits en la Cima de los Vientos y su jefe hirió a Frodo con un puñal. Fue la noche más larga del primer libro. Si hoy estás cansado, piensa que lo peor también pasa.'],
    ['10-20', 'p', null, 'El vado del Bruinen', 'Un 20 de octubre, Frodo cruzó el vado del Bruinen a lomos de Asfaloth, se dio la vuelta y plantó cara a los nueve Jinetes. El río los arrastró. Esa noche despertó en Rivendel. Del peor día al mejor sitio.'],
    ['10-25', 'p', null, 'El Concilio de Elrond', 'Un 25 de octubre se reunió el Concilio de Elrond en Rivendel. Hablaron todos, discutieron mucho, y al final un hobbit pequeño dijo en voz baja que él llevaría el Anillo. Las decisiones más grandes a veces se dicen bajito.'],
    ['10-31', 't', 'calabazas', 'Halloween en Hogwarts', 'Halloween es la noche de los sustos en Hogwarts: calabazas gigantes de Hagrid, murciélagos de verdad en el Gran Comedor y, en el primer curso, un trol en los baños. También es la noche, en 1981, en que Harry se quedó huérfano. Una fiesta con una sombra dentro.'],
    ['12-21', 'p', 'farolillos', 'Yule en la Comarca', 'En estos días más cortos del año, los hobbits celebran Yule: dos días de fiesta en pleno invierno, con comida, fuego y visitas. Es el cambio de año de la Comarca. Sal a andar un rato con luz, que dura poco, y luego a casa al calor.'],
    ['12-25', 'p', 'nieve', 'La Compañía sale de Rivendel', 'Un 25 de diciembre, al anochecer, la Compañía del Anillo salió de Rivendel hacia el sur: nueve caminantes contra nueve Jinetes. El viaje de verdad empezó el día de Navidad. Feliz Navidad, caminante.'],
    ['12-25', 't', 'nieve', 'Navidad en Hogwarts', 'En Navidad, Hogwarts se llena de doce abetos gigantes, nieve que cae del techo sin mojar y petardos mágicos que sueltan sombreros y ratones. Harry pasaba la Navidad allí, y fue en una de ellas cuando recibió la capa invisible. Feliz Navidad, Tania.']
  ];
  LS.fechaEspecial = function (perfil, d) {
    d = d || new Date();
    const md = String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'), q = perfil === 'tania' ? 't' : 'p';
    const e = F.find(x => x[0] === md && (x[1] === q || x[1] === 'a'));
    return e ? { md: e[0], deco: e[2], t: e[3], x: e[4] } : null;
  };
  LS.FECHAS_ESPECIALES = F;

  // adornos para la viñeta del día
  const st = (x, y, s, c) => `<path d="M${x} ${y - s}l${s * .3} ${s * .7} ${s * .7} ${s * .3}-${s * .7} ${s * .3}-${s * .3} ${s * .7}-${s * .3}-${s * .7}-${s * .7}-${s * .3} ${s * .7}-${s * .3}z" fill="${c}"/>`;
  const DECO = {
    fuegos: () => [[60, 40, '#ffd56a'], [170, 28, '#ff8aa0'], [290, 46, '#9ad0ff'], [230, 70, '#b6ff9a']].map(([x, y, c], k) => `<g transform="translate(${x} ${y})"><g class="deco-fuego" style="animation-delay:${k * .7}s">${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<path d="M${(Math.cos(a) * 6).toFixed(1)} ${(Math.sin(a) * 6).toFixed(1)}L${(Math.cos(a) * 22).toFixed(1)} ${(Math.sin(a) * 22).toFixed(1)}" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`; }).join('')}<circle r="2.5" fill="#fff"/></g></g>`).join(''),
    velas: () => Array.from({ length: 9 }, (_, i) => { const x = 24 + i * 40 + (i % 2) * 6, y = 18 + (i % 3) * 10; return `<g class="deco-vela" style="animation-delay:${i * .3}s"><rect x="${x - 2}" y="${y}" width="4" height="14" fill="#f6efdc" stroke="#3a2816" stroke-width=".5"/><path d="M${x} ${y - 7}c3 3 2 6 0 6s-3-3 0-6z" fill="#ffcf5a"/><circle cx="${x}" cy="${y - 3}" r="7" fill="#ffd56a" opacity=".25"/></g>`; }).join(''),
    nieve: () => Array.from({ length: 36 }, (_, i) => `<circle class="deco-copo" style="animation-delay:${(i % 9) * .5}s" cx="${(i * 37) % 360}" cy="${(i * 53) % 150}" r="${1 + (i % 3) * .6}" fill="#fff"/>`).join(''),
    calabazas: () => [[34, 152], [326, 150]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="18" ry="14" fill="#e8822a" stroke="#3a2816"/><path d="M-6-4l3-4 3 4zM4-4l3-4 3 4z" fill="#ffd56a"/><path d="M-9 4c4 4 14 4 18 0l-3 1-3-2-3 2-3-2-3 2z" fill="#ffd56a"/><path d="M0-14v-5" stroke="#3e6b3a" stroke-width="3"/></g>`).join('') + Array.from({ length: 5 }, (_, i) => `<path class="deco-murcielago" style="animation-delay:${i * .4}s" d="M${60 + i * 56} ${26 + (i % 2) * 14}q5-6 8 0q3-4 6 0q3-4 6 0q3-6 8 0q-6 2-14 6q-8-4-14-6z" fill="#2a1d24"/>`).join(''),
    banderines: () => { let s = '<path d="M0 8Q180 46 360 8" fill="none" stroke="#3a2816" stroke-width="1"/>'; const C = ['#c0392b', '#e8c45a', '#3e6b3a', '#2f5577', '#8e44ad']; for (let i = 0; i < 14; i++) { const t = (i + .5) / 14, x = t * 360, y = 8 + Math.sin(t * Math.PI) * 18.5; s += `<path d="M${(x - 9).toFixed(1)} ${(y - 1).toFixed(1)}L${(x + 9).toFixed(1)} ${(y - 1).toFixed(1)}L${x.toFixed(1)} ${(y + 16).toFixed(1)}z" fill="${C[i % 5]}" stroke="#3a2816" stroke-width=".5"/>`; } return s; },
    farolillos: () => { let s = '<path d="M0 10Q180 40 360 10" fill="none" stroke="#3a2816" stroke-width=".8"/>'; for (let i = 0; i < 8; i++) { const t = (i + .5) / 8, x = t * 360, y = 10 + Math.sin(t * Math.PI) * 15; s += `<g class="deco-vela" style="animation-delay:${i * .4}s"><path d="M${x} ${y}v4" stroke="#3a2816"/><ellipse cx="${x}" cy="${y + 12}" rx="7" ry="9" fill="#ffb84a" stroke="#3a2816" stroke-width=".6"/><circle cx="${x}" cy="${y + 12}" r="12" fill="#ffd56a" opacity=".25"/></g>`; } return s; },
    hoguera: () => `<g transform="translate(180 158)"><path d="M-22 6l44-10M-22-4l44 10" stroke="#6d4a2a" stroke-width="4"/><path class="deco-llama" d="M-14 0c-4-14 6-18 4-30 8 6 10 14 8 20 4-6 2-14 8-20 4 10 6 20 0 30z" fill="#ff8a2a"/><path class="deco-llama" d="M-6 0c-2-8 4-10 2-16 6 4 6 10 4 16z" fill="#ffd56a"/></g>` + Array.from({ length: 8 }, (_, i) => `<circle class="deco-chispa" style="animation-delay:${i * .25}s" cx="${170 + (i * 7) % 24}" cy="130" r="1.3" fill="#ffd56a"/>`).join(''),
    estrella: () => `<g class="deco-vela">${st(300, 30, 14, '#ffe07a')}<circle cx="300" cy="30" r="22" fill="#ffe07a" opacity=".25"/></g><path d="M300 44L240 120" stroke="#ffe07a" stroke-width="1" opacity=".5" stroke-dasharray="2 3"/>`
  };
  LS.decoFechaHTML = deco => DECO[deco] ? `<svg class="deco-fecha" viewBox="0 0 360 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${DECO[deco]()}</svg>` : '';

  /* ---------------- la luna de esta noche ---------------- */
  LS.faseLunar = function (d) {
    d = d || new Date();
    const sin = 29.530588853, ref = Date.UTC(2000, 0, 6, 18, 14);
    let f = ((d.getTime() - ref) / 864e5 / sin) % 1; if (f < 0) f += 1;
    const nombres = [[.03, 'luna nueva'], [.22, 'luna creciente'], [.28, 'cuarto creciente'], [.47, 'luna gibosa creciente'], [.53, 'luna llena'], [.72, 'luna gibosa menguante'], [.78, 'cuarto menguante'], [.97, 'luna menguante'], [1.01, 'luna nueva']];
    return { f, nombre: nombres.find(n => f < n[0])[1], ilum: (1 - Math.cos(f * 2 * Math.PI)) / 2 };
  };
  LS.lunaSVG = function (f, r) {
    r = r || 12; const c = r + 2, k = Math.cos(f * 2 * Math.PI), rx = Math.abs(k) * r, crec = f < .5;
    // parte iluminada: semicírculo del lado que toca más el terminador (elipse)
    const lado = crec ? 1 : 0, sweepT = crec ? (k > 0 ? 0 : 1) : (k > 0 ? 1 : 0);
    const d = `M${c} ${c - r}A${r} ${r} 0 0 ${lado} ${c} ${c + r}A${rx.toFixed(2)} ${r} 0 0 ${sweepT} ${c} ${c - r}z`;
    return `<svg class="luna" viewBox="0 0 ${2 * c} ${2 * c}" width="${2 * c}" height="${2 * c}" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r}" fill="#2a3050" opacity=".55"/><path d="${d}" fill="#f6ecc8"/></svg>`;
  };
})();
