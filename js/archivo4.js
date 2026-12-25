/* La Senda · Archivo, juego que se renueva: repasos espaciados, exploraciones semanales y diario de Tobías */
(function () {
  const LS = window.LS;

  /* ---------- Exploraciones: una por semana, 52 para un año ---------- */
  const X = (id, e, tomo, t, x, n, u) => ({ id, e, tomo, t, x, n, u });
  LS.EXPLORA = [
    X('col', '🥦', 'biodisp', 'La semana de las coles', 'Cocina 3 veces una verdura de la familia de la col: brócoli, coliflor, repollo, col rizada o coles de Bruselas. Calcio que sí se aprovecha.', 3, 'platos'),
    X('cafe6', '☕', 'sueno', 'Café con horario', 'El último café de cada día, 6 horas antes de acostarte.', 5, 'días'),
    X('legum4', '🫘', 'corazon', 'Cuatro legumbres', 'Llega a 4 platos de legumbre esta semana: la cifra que recomienda la AESAN.', 4, 'platos'),
    X('azul3', '🐟', 'inflama', 'Tres de pescado', 'Tres platos de pescado, al menos uno azul: sardina, caballa, salmón o boquerón.', 3, 'platos'),
    X('horario', '📅', 'sueno', 'Horario de reloj', 'Levántate a la misma hora todos los días, con como mucho una hora de diferencia el fin de semana.', 7, 'días'),
    X('sinpant', '📵', 'sueno', 'Última hora sin pantallas', 'Pantallas fuera en la última media hora antes de dormir.', 5, 'noches'),
    X('cocinan', '👩‍🍳', 'familia', 'Ayudantes de cocina', 'Que Lucía o Mar preparen contigo una parte de la comida: lavar, cortar con cuchillo de mesa, aliñar, decorar.', 2, 'veces'),
    X('mesa3', '🍽️', 'familia', 'Tres a la mesa', 'Tres comidas o cenas en familia, sin pantallas en la mesa.', 3, 'comidas'),
    X('sicuando', '🎯', 'habitos', 'Plan «si… entonces…»', 'Escribe un plan «si… entonces…» para tu momento más difícil y cúmplelo cada vez que aparezca.', 3, 'veces'),
    X('apunta', '📝', 'habitos', 'Todo apuntado', 'Registra en la app tus pasos, comidas y sesiones antes de dormir.', 7, 'días'),
    X('oliva', '🫒', 'inflama', 'Solo aceite de oliva', 'Toda la grasa de la semana, aceite de oliva virgen extra: nada de mantequilla, margarina ni girasol.', 7, 'días'),
    X('sofrito', '🍅', 'cocina', 'Sofrito de base', 'Haz un bote de sofrito con aceite de oliva y úsalo en 3 platos.', 3, 'platos'),
    X('avena', '🥣', 'corazon', 'Avena cada mañana', 'Unos 40-50 g de copos de avena en el desayuno: los 3 g de betaglucano.', 5, 'desayunos'),
    X('frutos', '🌰', 'corazon', 'Un puñado de frutos secos', 'Un puñado de frutos secos naturales o tostados sin sal al día.', 5, 'días'),
    X('fuerza2', '💪', 'musculo', 'Dos de fuerza', 'Dos sesiones de fuerza de la Forja esta semana.', 2, 'sesiones'),
    X('equil', '🧘', 'hueso', 'Equilibrio diario', 'Un minuto a la pata coja sobre la pierna izquierda, apoyado en la encimera si hace falta.', 5, 'días'),
    X('isom', '🦵', 'conectivo', 'Isométricos de rodilla', 'Isométrico de cuádriceps contra la pared, sin dolor.', 4, 'días'),
    X('levanta', '⏱️', 'columna', 'Romper la silla', 'Cada 45 minutos sentado, levántate 2 minutos. Apunta los días que lo consigues.', 5, 'días'),
    X('paseoC', '🚶', 'caminar', 'Paseo de sobremesa', '10 minutos caminando después de comer o cenar.', 5, 'paseos'),
    X('pasos7', '👣', 'caminar', 'Siete mil', 'Llega a 7.000 pasos o su equivalente en cinta.', 5, 'días'),
    X('cuesta', '⛰️', 'caminar', 'Cuesta arriba', 'Una sesión de cinta con pendiente, a ritmo de poder hablar.', 2, 'sesiones'),
    X('sincer', '🚫', 'cerveza', 'Semana seca', 'Ni una cerveza en toda la semana.', 7, 'días'),
    X('cero', '🍺', 'cerveza', 'El ritual sin alcohol', 'Cuando apetezca cerveza, 0,0 en vaso frío.', 3, 'veces'),
    X('vitc', '🍋', 'biodisp', 'Hierro con limón', 'Cada plato de legumbre, con algo de vitamina C: pimiento, tomate, limón o una naranja de postre.', 3, 'platos'),
    X('lino', '🌾', 'biodisp', 'Lino molido', 'Una cucharada de lino molido en el yogur o la avena.', 5, 'días'),
    X('kiwi', '🥝', 'sinergias', 'Dos colores al día', 'Dos frutas de colores distintos cada día.', 5, 'días'),
    X('yogur', '🥛', 'hueso', 'Calcio de verdad', 'Dos raciones de lácteo al día: yogur natural, leche o queso fresco.', 5, 'días'),
    X('vapor', '♨️', 'cocina', 'Al vapor o al micro', 'Cocina la verdura al vapor o en el microondas, no hervida.', 3, 'veces'),
    X('batchD', '🥘', 'cocina', 'Domingo de batch', 'Cocina el batch del domingo y congela lo de jueves y viernes.', 1, 'batch'),
    X('nueva', '🧭', 'cocina', 'Receta nueva', 'Prueba dos recetas del recetario que no hayas hecho nunca.', 2, 'recetas'),
    X('cintura', '📏', 'peso', 'La cinta métrica', 'Mide tu cintura el lunes y el domingo, a la altura del ombligo, y apunta ambas.', 2, 'medidas'),
    X('palma', '✋', 'peso', 'Raciones con la mano', 'Sirve tu plato con la mano: palma de proteína, puño de verdura, puñado de hidrato.', 5, 'comidas'),
    X('agua', '💧', 'peso', 'Agua en la mesa', 'Solo agua en comidas y cenas.', 7, 'días'),
    X('fruta', '🍊', 'peso', 'Postre de fruta', 'Fruta de postre en comida y cena.', 5, 'días'),
    X('proteD', '🥚', 'musculo', 'Proteína en el desayuno', 'Algo de proteína en el desayuno: huevo, yogur, queso fresco o leche.', 5, 'días'),
    X('siesta', '🛋️', 'sueno', 'Siesta corta', 'Si haces siesta, alarma a los 25 minutos.', 2, 'siestas'),
    X('luz', '🌅', 'sueno', 'Luz de mañana', '10 minutos al aire libre en la primera hora tras levantarte.', 5, 'días'),
    X('estira', '🧍', 'columna', 'Estirar antes de dormir', 'Cinco minutos de movilidad de espalda suave antes de acostarte.', 5, 'noches'),
    X('core', '🛡️', 'columna', 'Tronco fuerte', 'Plancha, bird-dog o puente de glúteo, en postura neutra.', 3, 'sesiones'),
    X('gomas', '🎗️', 'musculo', 'Semana de gomas', 'Todas las sesiones de fuerza con gomas elásticas.', 2, 'sesiones'),
    X('descanso', '😴', 'conectivo', 'Descanso entre cargas', 'Deja siempre un día entre sesiones que carguen las mismas piernas.', 2, 'sesiones'),
    X('carta', '💌', 'familia', 'Mensaje a la familia', 'Manda a las niñas un reto o una ruta desde la app.', 1, 'mensaje'),
    X('paseoF', '🌳', 'familia', 'Ruta en familia', 'Un paseo largo con Lorena y las niñas.', 1, 'paseo'),
    X('mercado', '🛒', 'sinergias', 'Explorador del súper', 'Compra una verdura o un pescado que nunca hayas cocinado en Mercadona o Consum.', 1, 'producto'),
    X('etiqueta', '🏷️', 'corazon', 'Lector de etiquetas', 'Mira la sal de 5 productos que compras siempre. Si da sodio, multiplícalo por 2,5.', 5, 'etiquetas'),
    X('filtro', '☕', 'corazon', 'Café filtrado', 'Café de filtro, soluble o de cápsula; nada de émbolo ni turco.', 7, 'días'),
    X('pomelo', '💊', 'corazon', 'La pregunta de la pastilla', 'Averigua el nombre de tu estatina (está en la caja) y apúntalo en el móvil para tu próxima consulta.', 1, 'dato'),
    X('lento', '🍴', 'peso', 'Comer despacio', 'Deja el cubierto en la mesa entre bocado y bocado en una comida al día.', 5, 'comidas'),
    X('sinUltra', '🚯', 'inflama', 'Fuera ultraprocesados', 'Un día entero sin bollería, snacks de bolsa ni embutido.', 3, 'días'),
    X('repaso', '🔁', 'habitos', 'Memoria de archivero', 'Haz los repasos del Archivo los días que toquen.', 5, 'días'),
    X('tomo', '📜', 'habitos', 'Un tomo más', 'Lee 4 lecturas de un tomo que aún no hayas sellado.', 4, 'lecturas'),
    X('cuenta', '🧾', 'cerveza', 'Lo ahorrado', 'Anota en qué gastarías lo que llevas ahorrado sin cerveza y díselo a la familia.', 1, 'plan')
  ];
  LS.exploraPorId = id => LS.EXPLORA.find(x => x.id === id);
  LS.exploraSemana = (lunes, cfg) => {
    const g = (cfg.explora || {})[lunes];
    if (g && g.id && LS.exploraPorId(g.id)) return { r: LS.exploraPorId(g.id), n: g.n || 0, cambiada: !!g.cambio };
    const k = Math.round((Date.parse(lunes) - Date.parse('2026-11-30')) / (7 * 864e5));
    const r = LS.EXPLORA[((k % LS.EXPLORA.length) + LS.EXPLORA.length) % LS.EXPLORA.length];
    return { r, n: (g && g.n) || 0, cambiada: false };
  };

  /* ---------- Repasos espaciados ---------- */
  LS.INTERVALOS = [1, 3, 7, 14, 30, 60, 120];
  const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
  LS.poolRepaso = cfg => {
    const out = [], lc = cfg.lecciones || {}, le = cfg.lecturas || {};
    LS.LECCIONES.forEach(l => { if (lc[l.id]) { const t = LS.TOMOS.find(x => x.lecc.includes(l.id)); out.push({ k: 'L:' + l.id, tipo: 'q', q: l.q, o: l.o, c: l.c, x: l.x, tomo: t && t.id }); } });
    LS.TOMOS.forEach(t => {
      if (!LS.lecturasTomo(t).some(x => le[x.id]) && !t.lecc.some(x => lc[x])) return;
      t.ideas.forEach(([ev, txt], i) => { if (ev !== 'inv') out.push({ k: `I:${t.id}:${i}`, tipo: 'vm', txt, v: true, x: `Es verdad: lo cuenta el tomo «${t.n}».`, tomo: t.id }); });
      t.mitos.forEach(([m, r], i) => out.push({ k: `M:${t.id}:${i}`, tipo: 'vm', txt: m, v: false, x: r, tomo: t.id }));
    });
    return out;
  };
  LS.repasoHoy = (cfg, H) => {
    const rep = cfg.repaso || {}, pool = LS.poolRepaso(cfg);
    const hechos = pool.filter(it => rep[it.k] && rep[it.k].ult === H).length;
    const libre = Math.max(0, 3 - hechos);
    const orden = a => a.sort((x, y) => hash(H + x.k) - hash(H + y.k));
    const due = orden(pool.filter(it => rep[it.k] && rep[it.k].next <= H && rep[it.k].ult !== H));
    const nuevos = orden(pool.filter(it => !rep[it.k]));
    const pend = due.slice(0, libre);
    const nuevosHoy = pool.filter(it => rep[it.k] && rep[it.k].alta === H).length;
    while (pend.length < libre && nuevos.length && nuevosHoy + pend.filter(p => !rep[p.k]).length < 2) pend.push(nuevos.shift());
    return { pend, hechos, total: pool.length, aprendidos: pool.filter(it => rep[it.k] && rep[it.k].n >= 4).length };
  };
  LS.siguienteRepaso = (prev, ok, H, addDias) => {
    const n = ok ? Math.min((prev ? prev.n : 0) + 1, LS.INTERVALOS.length - 1) : 0;
    return { n, next: addDias(H, LS.INTERVALOS[n]), ult: H, alta: prev ? prev.alta : H, ok: ((prev && prev.ok) || 0) + (ok ? 1 : 0) };
  };

  /* ---------- Diario de Tobías: frases según tus datos ---------- */
  const elige = (arr, s) => arr[hash(s) % arr.length];
  LS.diarioTobias = (D, lunes) => {
    const L = [];
    const ab = elige(['Querido diario: el viajero ha pasado por mi mesa esta semana.', 'Anoto, a la luz de la vela, lo que hizo el viajero estos siete días.', 'Otra semana en el registro del Archivo. Veamos.'], lunes);
    L.push(ab);
    if (D.km >= 1) {
      let s = `Recorrió ${D.km.toFixed(1).replace('.', ',')} km`;
      if (D.kmAnt > 0) { const dif = D.km - D.kmAnt; s += Math.abs(dif) < 1 ? ', casi igual que la semana anterior.' : dif > 0 ? `, ${dif.toFixed(1).replace('.', ',')} más que la semana anterior.` : `, algo menos que la anterior; el camino tiene cuestas.`; } else s += '.';
      L.push(s);
    } else L.push('Apenas hay pasos en el registro: quizá olvidó apuntarlos, o fue semana de posada.');
    if (D.ses >= 2) L.push(elige([`Pisó la Forja ${D.ses} veces: el hierro se está templando.`, `${D.ses} sesiones de Forja. El músculo y el hueso lo agradecen.`], lunes + 'f'));
    else if (D.ses === 1) L.push('Una visita a la Forja. Una más la semana que viene y cumple lo que piden las guías.');
    else L.push('La Forja estuvo fría. Bastan dos sesiones cortas para encenderla.');
    if (D.diasReg >= 3) L.push(D.cerv === 0 ? 'Ni una cerveza. El sueño y los triglicéridos lo notan aunque él no lo vea.' : `Hubo cerveza ${D.cerv} ${D.cerv === 1 ? 'día' : 'días'}. Sin reproches: se cuenta y se sigue.`);
    if (D.comBien >= 4) L.push(`Comió bien ${D.comBien} días: el escudo se va completando.`);
    if (D.lect) L.push(`Leyó ${D.lect} ${D.lect === 1 ? 'pergamino' : 'pergaminos'} del Archivo${D.sellos ? ` y selló ${D.sellos === 1 ? 'un tomo' : D.sellos + ' tomos'} con lacre` : ''}.`);
    if (D.rep) L.push(`Acertó ${D.rep} ${D.rep === 1 ? 'repaso' : 'repasos'}: lo aprendido se queda.`);
    if (D.expl) L.push('Y completó la exploración de la semana. Eso merece una línea en tinta roja.');
    L.push(elige(['Mañana, otra jornada. El camino no se acaba en una semana.', 'Cierro el libro. Lo importante no es la semana perfecta, sino la siguiente.', 'Sello esta página. Paso a paso, como dicen en la Comarca.'], lunes + 'z'));
    return L;
  };
})();
