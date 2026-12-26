/* La Senda · logros escalonados: muchos y frecuentes, para que cada semana caiga alguno */
window.LS = window.LS || {};

(function () {
  const LS = window.LS;
  const rango = (a, b, paso) => { const r = []; for (let v = a; v <= b + 1e-9; v += paso) r.push(Math.round(v * 10) / 10); return r; };
  const n = v => Number(v).toLocaleString('es-ES', { maximumFractionDigits: 1 });

  const F = [];
  const fam = (id, e, nombre, metrica, valores, tit, desc, especiales) => F.push({ id, e, nombre, metrica, valores, tit, desc, especiales: especiales || {} });

  /* ---------------- Caminar ---------------- */
  fam('km', '🥾', 'Kilómetros totales', 'totalKm',
    [5, 21, 735, 780, 1480].concat(rango(10, 40, 5), [42.2, 45], rango(50, 100, 10), rango(125, 300, 25), rango(350, 1000, 50), [1181], rango(1100, 3000, 100), [2865]).filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b),
    v => `${n(v)} km`, v => `Camina ${n(v)} km en total`,
    { 5: 'Primeros pasos', 10: 'Diez de diez', 21: 'Media maratón (casi)', 42.2: '¡Una maratón!', 100: 'Centenario', 250: 'Cuarto de millar', 500: 'Medio millar', 735: 'Como de la Comarca a Rivendel', 780: 'Todo el Camino de Santiago', 1000: 'Mil kilómetros', 1181: 'Hasta Plutón', 1480: 'Como hasta Lothlórien', 2865: 'Como Frodo y Sam' });
  fam('kmSemana', '📅', 'Km en una semana', 'kmSemanaMax', [10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80],
    v => `Semana de ${v} km`, v => `Camina ${v} km de lunes a domingo`);
  fam('kmDia', '☀️', 'Km en un día', 'kmDiaMax', [3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20],
    v => `Día de ${v} km`, v => `Camina ${v} km en un solo día`);
  fam('pasos', '👣', 'Pasos en un día', 'pasosDiaMax', [5000, 6000, 7000, 8000, 9000, 10000, 12000, 15000, 20000],
    v => `${n(v)} pasos`, v => `Llega a ${n(v)} pasos en un día`, { 7000: 'El número mágico', 10000: 'Los famosos 10.000' });
  fam('racha', '🔥', 'Racha caminando', 'rachaMaxKm', [2, 3, 4, 5, 6, 7, 10, 14, 21, 30, 45, 60, 90, 120, 180, 365],
    v => `Racha de ${v} días`, v => `${v} días seguidos llegando a tu meta de km`, { 7: 'Semana de fuego', 30: 'Un mes imparable', 365: 'Un año entero' });
  fam('diasMeta', '✅', 'Días cumpliendo la meta', 'diasMeta', [1, 3, 5, 7, 10, 15, 20, 25, 30, 40, 50, 60, 75, 100, 150, 200, 250, 300, 365],
    v => `${v} ${v === 1 ? 'día' : 'días'} de meta`, v => `Llega a tu meta de km ${v} ${v === 1 ? 'día' : 'días'} (no hace falta seguidos)`);
  fam('finde', '🏞️', 'Fines de semana activos', 'finesActivos', [1, 2, 3, 4, 6, 8, 12, 16, 20, 26, 52],
    v => `${v} ${v === 1 ? 'finde activo' : 'findes activos'}`, v => `Cumple tu meta de km sábado y domingo (${v} ${v === 1 ? 'vez' : 'veces'})`);

  /* ---------------- Viaje ---------------- */
  fam('hitos', '📍', 'Paradas alcanzadas', 'hitosTot', [1, 2, 3, 4, 5, 7, 10, 12, 15, 20, 25, 30, 40, 50, 60, 75, 90],
    v => `${v} ${v === 1 ? 'parada' : 'paradas'}`, v => `Llega a ${v} ${v === 1 ? 'parada' : 'paradas'} sumando todas las rutas`);
  fam('perg', '📜', 'Pergaminos', 'pergTot', [1, 3, 5, 8, 10, 15, 20, 25, 30, 40, 50, 60, 75, 100, 130],
    v => `${v} ${v === 1 ? 'pergamino' : 'pergaminos'}`, v => `Desbloquea ${v} ${v === 1 ? 'curiosidad' : 'curiosidades'} caminando`, { 10: 'Curioso', 50: 'Erudito', 130: 'Sabelotodo' });
  fam('rutas', '🏁', 'Rutas completadas', 'rutasComp', [1, 2, 3, 4, 5],
    v => `${v} ${v === 1 ? 'ruta' : 'rutas'}`, v => `Completa ${v} ${v === 1 ? 'ruta entera' : 'rutas enteras'}`);
  fam('jefes', '⚔️', 'Jefes derrotados', 'jefesTot', [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 26, 39, 52],
    v => `${v} ${v === 1 ? 'jefe' : 'jefes'}`, v => `Derrota a ${v} ${v === 1 ? 'jefe semanal' : 'jefes semanales'}`, { 1: 'Matajefes', 52: 'Un año sin jefe vivo' });
  fam('misiones', '🎯', 'Misiones diarias', 'misionesTot', [1, 3, 5, 10, 15, 20, 30, 40, 50, 75, 100, 150, 200, 300, 500, 750, 1000],
    v => `${v} ${v === 1 ? 'misión' : 'misiones'}`, v => `Completa ${v} ${v === 1 ? 'misión diaria' : 'misiones diarias'}`);
  fam('perfectos', '🌟', 'Días perfectos', 'diasPerfectos', [1, 2, 3, 5, 7, 10, 15, 20, 30, 50, 75, 100, 150],
    v => `${v} ${v === 1 ? 'día perfecto' : 'días perfectos'}`, v => `Completa las 3 misiones del día ${v} ${v === 1 ? 'vez' : 'veces'}`);
  fam('nivel', '⭐', 'Nivel', 'nivel', [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20, 25, 30],
    v => `Nivel ${v}`, v => `Sube al nivel ${v}`);

  /* ---------------- Sin cerveza ---------------- */
  fam('sobrio', '🍺', 'Racha sin cerveza', 'record', [1, 2, 3, 4, 5, 6, 7, 10, 14, 21, 30, 45, 60, 75, 90, 120, 150, 180, 270, 365],
    v => `${v} ${v === 1 ? 'día' : 'días'} seguidos`, v => `${v} ${v === 1 ? 'día' : 'días'} seguidos sin cerveza`, { 7: 'Una semana limpia', 30: 'Un mes limpio', 90: 'Un trimestre limpio', 365: 'Un año limpio' });
  fam('sobrioTot', '🗓️', 'Días sin cerveza en total', 'totalSobrio', [10, 25, 50, 75, 100, 150, 200, 250, 300, 365, 500],
    v => `${v} días sin cerveza`, v => `Suma ${v} días sin cerveza (aunque no sean seguidos)`);
  fam('euros', '💶', 'Euros ahorrados', 'euros', [5, 10, 25, 50, 75, 100, 150, 200, 300, 400, 500, 750, 1000],
    v => `${v} € ahorrados`, v => `Ahorra ${v} € sin comprar cerveza`);
  fam('ganas', '🌊', 'Olas superadas', 'victorias', [1, 3, 5, 10, 15, 20, 30, 50],
    v => `${v} ${v === 1 ? 'ola' : 'olas'}`, v => `Supera las ganas ${v} ${v === 1 ? 'vez' : 'veces'} con el botón «Tengo ganas»`);

  /* ---------------- Forja ---------------- */
  fam('forja', '💪', 'Sesiones de la Forja', 'sesiones', [1, 3, 5, 7, 10, 15, 20, 25, 30, 40, 50, 60, 75, 100, 150, 200, 300],
    v => `${v} ${v === 1 ? 'sesión' : 'sesiones'}`, v => `Completa ${v} ${v === 1 ? 'sesión' : 'sesiones'} de ejercicio`, { 20: 'Herrero', 100: 'Maestro herrero' });
  fam('forjaTipos', '🧰', 'Sesiones distintas', 'sesionesTipos', [2, 3, 4, 5, 6, 7],
    v => `${v} tipos de sesión`, v => `Prueba ${v} sesiones distintas de la Forja`);
  fam('taichi', '☯️', 'La forma de tai chi', 'taiForma', [1, 3, 5, 8, 10],
    v => v === 10 ? 'La forma completa' : `${v} ${v === 1 ? 'movimiento' : 'movimientos'} de tai chi`, v => v === 10 ? 'Aprende los 10 movimientos de la forma de tai chi' : `Aprende ${v} ${v === 1 ? 'movimiento' : 'movimientos'} de la forma de tai chi`, { 1: 'Primer movimiento', 10: 'Maestro de la forma' });
  fam('espalda', '🧍', 'Cuidando la espalda', 'diasEspalda', [1, 3, 7, 14, 21, 30, 45, 60, 90, 180],
    v => `${v} ${v === 1 ? 'día' : 'días'} anotando`, v => `Anota cómo está tu espalda ${v} ${v === 1 ? 'día' : 'días'}`);

  /* ---------------- Comida ---------------- */
  fam('comida5', '⭐', 'Días de 5/5 en comida', 'dias55', [1, 2, 3, 5, 7, 10, 15, 20, 30, 40, 50, 75, 100, 150],
    v => `${v} ${v === 1 ? 'día' : 'días'} 5/5`, v => `Consigue las 5 casillas de comer bien ${v} ${v === 1 ? 'día' : 'días'}`);
  fam('platos', '🍽️', 'Días apuntando platos', 'diasPlatos', [1, 3, 5, 7, 10, 14, 21, 30, 45, 60, 90, 180],
    v => `${v} ${v === 1 ? 'día' : 'días'} de diario`, v => `Apunta lo que comes ${v} ${v === 1 ? 'día' : 'días'}`);
  fam('verduras', '🥦', 'Colección de verduras', 'verduras', [1, 3, 5, 7, 9, 10, 12, 14, 15, 17, 18, 20, 22, 24, 26],
    v => `${v} ${v === 1 ? 'verdura' : 'verduras'}`, v => `Prueba ${v} ${v === 1 ? 'verdura' : 'verduras'} distintas`, { 26: 'Colección completa' });
  fam('legumbre', '🫘', 'Semanas de legumbre', 'semanasLegumbre', [1, 2, 3, 4, 6, 8, 12, 16, 26, 52],
    v => `${v} ${v === 1 ? 'semana' : 'semanas'} de legumbre`, v => `Come legumbre 4 días en una semana, ${v} ${v === 1 ? 'semana' : 'semanas'}`);
  fam('pescado', '🐟', 'Semanas de pescado', 'semanasPescado', [1, 2, 3, 4, 6, 8, 12, 16, 26, 52],
    v => `${v} ${v === 1 ? 'semana' : 'semanas'} de pescado`, v => `Come pescado 3 días en una semana, ${v} ${v === 1 ? 'semana' : 'semanas'}`);
  fam('recetas', '👨‍🍳', 'Recetas cocinadas', 'recetas', [1, 2, 3, 5, 7, 10, 12, 15, 20, 25, 30, 35, 40, 47],
    v => `${v} ${v === 1 ? 'receta' : 'recetas'}`, v => `Cocina ${v} ${v === 1 ? 'receta distinta' : 'recetas distintas'} del recetario`, { 47: 'Recetario completo' });
  fam('favs', '❤️', 'Recetas favoritas', 'favs', [1, 3, 5, 10, 15],
    v => `${v} ${v === 1 ? 'favorita' : 'favoritas'}`, v => `Marca ${v} ${v === 1 ? 'receta' : 'recetas'} como favorita`);
  fam('batch', '🥡', 'Batch cooking', 'batch', [1, 2, 3, 4, 6, 8, 12, 16, 26, 52],
    v => `${v} ${v === 1 ? 'domingo' : 'domingos'} de batch`, v => `Haz batch cooking ${v} ${v === 1 ? 'domingo' : 'domingos'}`);

  /* ---------------- Aprender ---------------- */
  fam('lecturas', '📖', 'Lecturas del día', 'lecturas', [1, 3, 5, 7, 10, 15, 20, 25, 30, 40, 50, 59],
    v => `${v} ${v === 1 ? 'lectura' : 'lecturas'}`, v => `Lee ${v} ${v === 1 ? 'lectura del día' : 'lecturas del día'}`, { 59: 'Biblioteca completa' });
  fam('lecciones', '🎓', 'Escuela del colesterol', 'lecciones', [1, 2, 3, 5, 7, 10],
    v => `${v} ${v === 1 ? 'lección' : 'lecciones'}`, v => `Completa ${v} ${v === 1 ? 'lección' : 'lecciones'} de la Escuela`, { 10: 'Graduado' });
  fam('terminos', '🔎', 'Diccionario', 'terminos', [1, 3, 5, 10, 15, 20, 25, 35],
    v => `${v} ${v === 1 ? 'palabra' : 'palabras'}`, v => `Consulta ${v} ${v === 1 ? 'palabra' : 'palabras'} del diccionario`);

  /* ---------------- Cuerpo (privado) ---------------- */
  fam('kilos', '⚖️', 'Kilos menos', 'kilosMenos', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20],
    v => `−${v} kg`, v => `Pesa ${v} kg menos que en tu primer registro`);
  fam('cintura', '📏', 'Cintura', 'cinturaMenos', [1, 2, 3, 4, 5, 7, 10, 15],
    v => `−${v} cm de cintura`, v => `Reduce ${v} cm tu cintura desde el primer registro`);

  /* ---------------- Familia ---------------- */
  fam('regalos', '🎁', 'Sorpresas recibidas', 'regalos', [1, 3, 5, 10, 15, 20, 30, 50, 75, 100],
    v => `${v} ${v === 1 ? 'sorpresa' : 'sorpresas'}`, v => `Recibe ${v} ${v === 1 ? 'sorpresa' : 'sorpresas'} de la Compañía`);
  fam('sellos', '💜', 'Sellos épicos', 'sellosEpicos', [1, 3, 5, 10, 20, 30, 50, 100],
    v => `${v} ${v === 1 ? 'sello épico' : 'sellos épicos'}`, v => `Recibe ${v} ${v === 1 ? 'sello épico' : 'sellos épicos'} de tus hijas o de Lorena`);
  fam('retos', '🏆', 'Retos de la Compañía', 'retos', [1, 2, 3, 5, 10, 15, 20],
    v => `${v} ${v === 1 ? 'reto' : 'retos'}`, v => `Consigue ${v} ${v === 1 ? 'reto' : 'retos'} de la Compañía`);


  /* ---------------- Nuevas colecciones (v10) ---------------- */
  fam('series', '🔨', 'Series forjadas', 'seriesTot', [10, 25, 50, 75, 100, 150, 200, 300, 400, 500, 750, 1000, 1500, 2000],
    v => `${n(v)} series`, v => `Completa ${n(v)} series de ejercicios en la Forja`, { 100: 'Cien golpes de martillo', 1000: 'Mil series' });
  fam('semFuerza', '🗓️', 'Semanas de fuerza', 'semanasFuerza', [1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 26, 39, 52],
    v => `${v} ${v === 1 ? 'semana' : 'semanas'} fuertes`, v => `Haz fuerza al menos 2 días en ${v} ${v === 1 ? 'semana' : 'semanas'} distintas`, { 4: 'Un mes de hierro', 52: 'Un año de hierro' });
  fam('minFuerza', '⏱️', 'Minutos de fuerza', 'minFuerzaTot', [30, 60, 120, 180, 240, 300, 450, 600, 900, 1200, 1800, 2400, 3600],
    v => `${n(v)} minutos`, v => `Acumula ${n(v)} minutos de sesiones de fuerza`, { 60: 'Primera hora de fuerza', 600: 'Diez horas de forja' });
  fam('diez', '🔟', 'Botón de 10 minutos', 'sesionesDiez', [1, 3, 5, 10, 15, 20, 30, 50, 75, 100],
    v => `${v} ${v === 1 ? 'botón' : 'botones'}`, v => `Haz el Botón de 10 minutos para la espalda ${v} ${v === 1 ? 'vez' : 'veces'}`);
  fam('diasForja', '🔥', 'Días de Forja', 'diasForja', [1, 3, 5, 7, 10, 14, 20, 30, 40, 50, 60, 75, 100, 125, 150, 200, 250, 300],
    v => `${v} ${v === 1 ? 'día' : 'días'} de Forja`, v => `Entrena en la Forja ${v} ${v === 1 ? 'día' : 'días'} distintos`, { 30: 'Un mes de yunque', 100: 'Cien días forjando' });
  fam('gremio', '🏅', 'Gremios de la Forja', 'gremioMax', [1, 2, 3, 4, 5, 6],
    v => ['', 'Aprendiz', 'Constante', 'Fuerte', 'Veterano', 'Maestro', 'Leyenda'][v] + ' en un gremio', v => `Sube algún grupo de ejercicios al nivel ${['', 'Aprendiz', 'Constante', 'Fuerte', 'Veterano', 'Maestro', 'Leyenda'][v]}`);
  fam('frutas', '🍎', 'Colección de frutas', 'frutas', [1, 3, 5, 7, 9, 12, 15, 18, 21, 24],
    v => `${v} ${v === 1 ? 'fruta' : 'frutas'}`, v => `Prueba ${v} ${v === 1 ? 'fruta distinta' : 'frutas distintas'} (se detectan en tus platos)`);
  fam('retoComida', '🎯', 'Retos de comida', 'retosComidaTot', [1, 3, 5, 10, 15, 20, 30, 40, 50, 75, 100, 150],
    v => `${v} ${v === 1 ? 'reto' : 'retos'} de comida`, v => `Consigue ${v} ${v === 1 ? 'reto de comida del día' : 'retos de comida del día'}`);
  fam('retosSem', '📅', 'Retos semanales', 'retosSemTot', [1, 3, 5, 8, 10, 15, 20, 30, 40, 52, 75, 100],
    v => `${v} ${v === 1 ? 'reto semanal' : 'retos semanales'}`, v => `Completa ${v} ${v === 1 ? 'reto semanal' : 'retos semanales'}`);

  /* Cada colección pertenece a una disciplina */
  LS.SECCIONES = {
    viaje: { e: '🗺️', n: 'Viaje', titulos: ['Aprendiz de caminante', 'Andariego', 'Caminante', 'Peregrino', 'Montañero', 'Explorador', 'Montaraz', 'Guardián del camino', 'Leyenda de la senda'] },
    forja: { e: '💪', n: 'Forja', titulos: ['Aprendiz de herrero', 'Ayudante de fragua', 'Forjador', 'Herrero', 'Maestro de yunque', 'Señor del acero', 'Martillo legendario', 'Leyenda de la Forja'] },
    cocina: { e: '🥗', n: 'Cocina', titulos: ['Pinche', 'Ayudante de cocina', 'Cocinero', 'Jefe de partida', 'Guardián de la huerta', 'Chef', 'Maestro de los fogones', 'Leyenda de la cocina'] }
  };
  LS.FAM_SEC = {
    km: 'viaje', kmSemana: 'viaje', kmDia: 'viaje', pasos: 'viaje', racha: 'viaje', diasMeta: 'viaje', finde: 'viaje', hitos: 'viaje', perg: 'viaje', rutas: 'viaje', jefes: 'viaje',
    forja: 'forja', diasForja: 'forja', forjaTipos: 'forja', taichi: 'forja', espalda: 'forja', series: 'forja', semFuerza: 'forja', minFuerza: 'forja', diez: 'forja', gremio: 'forja', kilos: 'forja', cintura: 'forja',
    comida5: 'cocina', platos: 'cocina', verduras: 'cocina', frutas: 'cocina', legumbre: 'cocina', pescado: 'cocina', recetas: 'cocina', favs: 'cocina', batch: 'cocina', lecciones: 'cocina', terminos: 'cocina', retoComida: 'cocina', sobrio: 'cocina', sobrioTot: 'cocina', euros: 'cocina', ganas: 'cocina',
    misiones: 'global', perfectos: 'global', nivel: 'global', lecturas: 'global', regalos: 'global', sellos: 'global', retos: 'global', retosSem: 'global', fechas: 'global'
  };
  LS.LOGRO_FAMILIAS = F;

  /* Logros especiales de fechas: caminar tu meta ese día */
  LS.LOGROS_FECHA = [
    ['12-25', '🎄', 'Navidad en Rivendel', 'Cumple tu meta de km el 25 de diciembre, el día que la Comunidad salió de Rivendel'],
    ['12-31', '🎆', 'Despedida del año', 'Cumple tu meta de km el 31 de diciembre'],
    ['01-01', '🌅', 'Año nuevo, piernas nuevas', 'Cumple tu meta de km el 1 de enero'],
    ['01-06', '👑', 'Los Reyes caminan', 'Cumple tu meta de km el 6 de enero'],
    ['02-14', '💌', 'Paseo enamorado', 'Cumple tu meta de km el 14 de febrero'],
    ['03-25', '💍', 'El día que cayó el Anillo', 'Cumple tu meta de km el 25 de marzo'],
    ['03-19', '👨', 'Día del Padre', 'Cumple tu meta de km el Día del Padre']
  ];

  /* Lista plana de todos los logros a partir de las métricas */
  let fijos = null;
  LS.calcLogros = function (st) {
    if (!fijos) fijos = F.map(f => f.valores.map((t, i) => { const tier = i / Math.max(1, f.valores.length - 1); return { id: f.id + ':' + t, fam: f.id, e: f.e, medalla: tier < 0.34 ? '🥉' : tier < 0.67 ? '🥈' : tier < 0.9 ? '🥇' : '💎', n: f.especiales[t] || f.tit(t), d: f.desc(t), meta: t }; }));
    const out = [];
    F.forEach((f, k) => {
      const v = Number(st[f.metrica]) || 0;
      fijos[k].forEach(x => out.push(Object.assign({}, x, { valor: v, ok: v >= x.meta })));
    });
    (LS.LOGROS_FECHA || []).forEach(([md, e, nombre, d]) => out.push({ id: 'fecha:' + md, fam: 'fechas', e, medalla: '🎖️', n: nombre, d, meta: 1, valor: st.fechas && st.fechas[md] ? 1 : 0, ok: !!(st.fechas && st.fechas[md]) }));
    return out;
  };
})();
