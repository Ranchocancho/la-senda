/* La Senda · lecturas ampliadas, cada una ligada a un documento de referencia */
(function () {
  const LS = window.LS, L = LS.LECTURAS;
  LS.TEMAS_LECTURA.musculo = '💪 Músculo y fuerza';
  const p = (id, e, tema, t, txt, prueba, doc) => {
    const r = LS.refPorId(doc);
    L.push({ id, e, tema, t, txt, prueba, doc, fuente: r ? [`${r.org} (${r.año})`, r.url] : null });
  };

  /* ---------- Músculo y fuerza ---------- */
  p('mu1', '🚀', 'musculo', 'De nada a algo: el salto que más cuenta',
    ['La guía de fuerza del ACSM de 2026 revisó más de 130 revisiones científicas. Su mensaje principal es sencillo: el mayor beneficio se consigue al pasar de no hacer nada de fuerza a hacer algo.',
      'Series, repeticiones, tempos o el programa perfecto vienen después. Lo que cambia tu cuerpo es empezar y repetir.'],
    'Haz hoy una sola serie de sentadillas a la silla. Eso ya cuenta como «algo».', 'acsm26');
  p('mu2', '⏱️', 'musculo', 'Entre 30 y 60 minutos a la semana',
    ['En un análisis de 16 estudios, las personas que hacían entre 30 y 60 minutos de fuerza a la semana tenían un 10-20 % menos de riesgo de morir por cualquier causa, por enfermedad cardiovascular o por cáncer.',
      'Son dos sesiones de media hora, o cuatro de quince minutos. La Forja está pensada justo para eso.'],
    'Mira en la Forja cuántos minutos de fuerza llevas esta semana.', 'momma22');
  p('mu3', '🔁', 'musculo', 'Dos días, todos los músculos',
    ['La OMS recomienda trabajar la fuerza de todos los grupos musculares grandes al menos 2 días por semana: piernas, glúteos, espalda, pecho, hombros, brazos y abdomen.',
      'No hace falta todo en un día. Lo importante es que a lo largo de la semana cada grupo reciba su ración.'],
    'Repasa las sesiones de esta semana: ¿has trabajado piernas y espalda al menos una vez?', 'oms20');
  p('mu4', '⏳', 'musculo', 'El músculo se va… y vuelve',
    ['A partir de los 30 años perdemos un 3-5 % de músculo por década si no hacemos nada, y más rápido a partir de los 60.',
      'La buena noticia: el entrenamiento de fuerza progresivo frena esa pérdida e incluso la revierte a cualquier edad. Tus músculos responden igual que a los 25, solo un poco más despacio.'],
    'Piensa en algo que quieras poder hacer con 70 años (cargar a un nieto, subir una montaña). Entrena para eso.', 'sarcopenia');
  p('mu5', '🎽', 'musculo', 'No hace falta gimnasio',
    ['La guía del ACSM de 2026 dice expresamente que las gomas elásticas, el peso del cuerpo y las rutinas en casa producen mejoras claras de fuerza, músculo y forma física.',
      'Tu suelo, una pared, unas mancuernas y una goma son un gimnasio completo para los próximos años.'],
    'Prueba hoy un ejercicio de la Biblioteca que aún no hayas hecho.', 'acsm26');
  p('mu6', '🧱', 'musculo', 'Constancia mejor que complejidad',
    ['Según los autores de la guía del ACSM, el mejor programa de fuerza es el que de verdad vas a mantener.',
      'Un plan sencillo que haces dos veces por semana durante un año gana a uno perfecto que abandonas en tres semanas.'],
    'Elige tus dos días fijos de fuerza y ponlos en el calendario como una cita.', 'acsm26');
  p('mu7', '🥚', 'musculo', 'La proteína ayuda… hasta un punto',
    ['Un análisis de 49 ensayos vio que comer algo más de proteína mientras entrenas fuerza aumenta un poco la fuerza y el músculo.',
      'Pero por encima de unos 1,6 g por kilo de peso al día no se ganaba nada más. No necesitas batidos: legumbre, huevo, pescado, yogur y pollo repartidos en el día bastan.'],
    'Comprueba que hoy hay proteína en desayuno, comida y cena (un yogur, legumbre, huevo o pescado).', 'morton18');
  p('mu8', '🍳', 'musculo', 'Reparte la proteína',
    ['Lo habitual en España es desayunar casi sin proteína y cargar en la cena. Para el músculo funciona mejor repartirla: algo en cada comida.',
      'Ideas fáciles: yogur natural o huevo en el desayuno, legumbre o pescado a mediodía, y tortilla o pescado por la noche.'],
    'Añade mañana un yogur natural o un huevo a tu desayuno.', 'morton18');
  p('mu9', '💊', 'musculo', 'Estatinas y agujetas: lo que dicen los datos',
    ['Mucha gente cree que la pastilla del colesterol causa dolor muscular. En 23 ensayos con más de 150.000 personas, el 27,1 % de quienes tomaban estatina dijo tener dolor muscular… y el 26,6 % de quienes tomaban placebo sin saberlo.',
      'En el primer año, solo 1 de cada 15 casos se debía de verdad a la pastilla. Si al empezar la Forja notas agujetas, lo más probable es que sean eso: agujetas. Si el dolor es raro o no se va, coméntalo con tu médico.'],
    'Si notas dolor muscular, apúntalo en la nota del día junto a lo que entrenaste. Te ayudará a hablarlo con el médico.', 'ctt22');
  p('mu10', '🔥', 'musculo', 'Las agujetas no son daño',
    ['Las agujetas aparecen entre 24 y 72 horas después de un ejercicio nuevo y desaparecen solas. Son una adaptación, no una lesión.',
      'Mejoran moviéndose suave: caminar o la sesión de movilidad. Y cada vez que repitas el mismo ejercicio, aparecerán menos.'],
    'Si mañana tienes agujetas, haz 10 minutos de cinta suave en lugar de quedarte quieto.', null);
  p('mu11', '🩸', 'musculo', 'El músculo, tu esponja de azúcar',
    ['El músculo es el mayor consumidor de glucosa del cuerpo. Cuanto más músculo tienes y más lo usas, mejor gestionas el azúcar de las comidas.',
      'Por eso los estudios asocian la fuerza con menos diabetes tipo 2, incluso en personas que ya caminan.'],
    'Haz 10 sentadillas a la silla después de la comida más grande del día.', 'momma22');
  p('mu12', '🎚️', 'musculo', '¿Cuánto esfuerzo es suficiente?',
    ['Para ganar fuerza no hace falta acabar exhausto. Una buena regla: termina cada serie con la sensación de que podrías hacer 2 o 3 repeticiones más con buena técnica.',
      'Si podrías hacer 10 más, es demasiado fácil. Si la técnica se rompe, es demasiado.'],
    'En tu próxima sesión, en cada serie pregúntate: ¿cuántas más podría hacer bien?', null);
  p('mu13', '📈', 'musculo', 'Progresar sin romperse',
    ['El músculo crece si le pides un poco más que la vez anterior. Lo más seguro es subir primero repeticiones y, cuando llegues al máximo del rango, subir el peso o la dificultad.',
      'Por ejemplo: sentadillas de 8 a 12 repeticiones; cuando hagas 12 fáciles en todas las series, pasa a una versión más difícil.'],
    'Apunta hoy las repeticiones de tu ejercicio favorito para superarlas la próxima vez.', null);
  p('mu14', '🤝', 'musculo', 'Caminar + fuerza: el equipo ganador',
    ['En los estudios, quienes combinaban ejercicio aeróbico (como caminar) con fuerza tenían menos mortalidad que quienes hacían solo uno de los dos.',
      'Tus kilómetros y tu Forja no compiten entre sí: se suman.'],
    'Hoy intenta marcar las dos cosas: tus kilómetros y una sesión corta de Forja.', 'momma22');
  p('mu15', '🧘', 'musculo', 'El descanso también entrena',
    ['El músculo no crece mientras entrenas, sino mientras descansas y duermes. Por eso conviene dejar uno o dos días entre sesiones intensas del mismo grupo muscular.',
      'Los días sin fuerza no son días perdidos: camina, estira y duerme bien.'],
    'Mira el plan de la Forja: los días de descanso ya están pensados para eso.', null);
  p('mu16', '🪜', 'musculo', 'Tu test de fuerza casero',
    ['Un test sencillo: cuántas veces puedes levantarte de una silla sin usar las manos en 30 segundos. Es una de las pruebas que usan los médicos para valorar la fuerza de las piernas.',
      'Hazlo hoy y repítelo cada mes. Ver cómo sube el número es de lo más motivador.'],
    'Haz el test de la silla, apunta el resultado en la nota del día y repítelo dentro de un mes.', null);

  /* ---------- Caminar y actividad ---------- */
  p('c9', '🧠', 'caminar', 'Caminar protege también la cabeza',
    ['El gran análisis de 2025 sobre pasos no solo miró la mortalidad. Frente a 2.000 pasos al día, unos 7.000 se asociaron a un 38 % menos de demencia, un 22 % menos de síntomas de depresión y un 28 % menos de caídas.',
      'Caminar es probablemente lo más barato que puedes hacer por tu cerebro.'],
    'Hoy camina 10 minutos sin móvil ni auriculares, solo mirando alrededor.', 'pasos25');
  p('c10', '📶', 'caminar', 'Los primeros pasos valen más',
    ['En los estudios, el mayor salto de beneficio se da al pasar de muy pocos pasos (unos 2.000) a 5.000-7.000. A partir de ahí sigue mejorando, pero más despacio.',
      'Si un día no llegas a tu meta, no lo des por perdido: cada paso extra en un día flojo vale más que uno extra en un día bueno.'],
    'Si hoy vas corto, da una vuelta a la manzana después de cenar.', 'pasos25');
  p('c11', '📅', 'caminar', 'Tus 150 minutos',
    ['La OMS recomienda entre 150 y 300 minutos a la semana de actividad moderada. Caminar rápido cuenta.',
      'Media hora al día, cinco días, ya cubre el mínimo. Con tu camino al trabajo y la cinta, lo tienes muy a mano.'],
    'Suma mentalmente los minutos que has caminado a buen ritmo esta semana.', 'oms20');
  p('c12', '🪑', 'caminar', 'Romper el tiempo sentado',
    ['La OMS añadió en 2020 una recomendación nueva: reducir el tiempo sentado y sustituirlo por cualquier movimiento, aunque sea suave.',
      'Levantarte cada 30-45 minutos a por agua, al baño o a estirar las piernas suma más de lo que parece, y la espalda lo agradece.'],
    'Pon una alarma cada 45 minutos esta tarde y levántate cuando suene.', 'oms20');
  p('c13', '⚡', 'caminar', 'Lo intenso cuenta doble',
    ['Para la OMS, 1 minuto de actividad intensa equivale a unos 2 de moderada. Intensa es cuando no puedes decir más de unas pocas palabras seguidas.',
      'En la cinta: subir la pendiente unos minutos o hacer intervalos de 1 minuto rápido y 2 suave.'],
    'Prueba hoy 4 intervalos de 1 minuto con más pendiente en la cinta.', 'oms20');

  /* ---------- Espalda ---------- */
  p('e9', '🏅', 'espalda', '249 ensayos dicen lo mismo',
    ['La revisión Cochrane de 2021 sobre dolor lumbar crónico juntó 249 ensayos con casi 25.000 personas. Conclusión: el ejercicio reduce el dolor y mejora la función frente a no hacer nada.',
      'Es la base del tratamiento: no un extra, sino lo principal.'],
    'Haz hoy el Botón de 10 minutos aunque la espalda esté bien: es prevención.', 'cochrane21');
  p('e10', '🎲', 'espalda', 'No hay un ejercicio mágico',
    ['En los ensayos se probaron muchos tipos: fuerza, core, pilates, estiramientos, caminar, yoga. Todos ayudan.',
      'Por eso la mejor opción para tu espalda es el ejercicio que de verdad vas a hacer de forma constante.'],
    'Piensa qué ejercicio de espalda te resulta más agradable y hazlo un día más esta semana.', 'cochrane21');
  p('e11', '🩻', 'espalda', 'Las canas de la columna',
    ['En personas de 20 años sin ningún dolor de espalda, el 37 % ya tiene degeneración discal en la resonancia. A los 80 años, el 96 %.',
      'Muchos «hallazgos» de una prueba de imagen son como las canas: normales con la edad y no explican por sí solos el dolor.'],
    'Si alguna vez te dan un informe de resonancia que asusta, recuerda este dato y pregunta qué significa para ti.', 'resonancia');
  p('e12', '📋', 'espalda', 'Lo que recomiendan los médicos británicos',
    ['La guía NICE pone el ejercicio como base del tratamiento del dolor lumbar, desaconseja pedir pruebas de imagen de rutina si no hay señales de alarma, y recomienda mantenerse activo en vez de hacer reposo.',
      'Las señales de alarma son la excepción: si aparecen, hay que ir al médico.'],
    'Repasa en la Forja la tarjeta «Para y consulta» para tener claras las señales de alarma.', 'nice59');

  /* ---------- Colesterol ---------- */
  p('k9', '🧺', 'colesterol', 'La cartera que baja el colesterol',
    ['La dieta Portfolio combina cuatro grupos de alimentos que bajan el LDL: frutos secos, proteína vegetal (legumbre y soja), fibra viscosa (avena, cebada, berenjena, manzana, cítricos) y esteroles vegetales.',
      'Juntos bajaron el LDL un 17 % de media, más o menos lo que una estatina suave. Sumado a tu pastilla, es un gran equipo.'],
    'Hoy intenta tener al menos dos de los cuatro: por ejemplo avena en el desayuno y legumbre en la comida.', 'portfolio18');
  p('k10', '🥣', 'colesterol', 'La dosis de avena que funciona',
    ['La Autoridad Europea de Seguridad Alimentaria reconoce que el beta-glucano de la avena baja el colesterol, con una condición: tomar 3 g al día.',
      'Eso son unos 70-80 g de copos de avena. Si te parece mucho, reparte: avena en el desayuno, legumbre y cebada o integrales en el resto del día.'],
    'Pesa una vez tu ración de avena para ver cuánto son 40 g. Así sabrás cuánto te falta.', 'efsaAvena');
  p('k11', '🧪', 'colesterol', 'Los yogures «que bajan el colesterol»',
    ['Llevan esteroles vegetales, que compiten con el colesterol en el intestino. Con 1,5-3 g al día el LDL baja un 7,5-12 % en 2-3 semanas.',
      'Suman al efecto de la estatina, pero son caros y solo funcionan mientras los tomas. Si quieres probarlos, coméntalo con tu médico en el chequeo.'],
    'En el súper, mira la etiqueta de un yogur con esteroles: verás cuántos gramos lleva por ración.', 'esteroles');
  p('k12', '🔄', 'colesterol', 'Cambiar la grasa, no quitarla',
    ['Cuando en los ensayos se cambiaba la grasa saturada (mantequilla, embutido, bollería, nata) por aceites vegetales o alimentos con almidón durante dos años, los eventos cardiovasculares bajaban un 21 %.',
      'La clave es el cambio: AOVE en lugar de mantequilla, frutos secos en lugar de galletas, pollo o pescado en lugar de embutido.'],
    'Busca hoy un cambio en la lista de «Cambios fáciles» de Aprende y hazlo.', 'hooper20');
  p('k13', '🎯', 'colesterol', 'Tu objetivo de LDL es personal',
    ['La guía europea fija el objetivo de LDL según tu riesgo cardiovascular, que se calcula con la edad, el sexo, el tabaco, la tensión y el colesterol (SCORE2).',
      'Por eso no hay una cifra igual para todos. Pregunta en el chequeo cuál es tu riesgo y tu objetivo de LDL: así sabrás hacia dónde vas.'],
    'Apunta en la nota del día «preguntar mi riesgo y objetivo de LDL» para no olvidarlo en el chequeo.', 'esc25');
  p('k14', '🧬', 'colesterol', 'La lipoproteína(a), la desconocida',
    ['Es un tipo de colesterol que depende casi solo de la genética: la dieta y el ejercicio apenas la cambian.',
      'La guía europea de 2025 la considera un factor que sube el riesgo cuando supera 50 mg/dl. No se suele pedir de rutina, así que merece la pena preguntar si te la han medido alguna vez.'],
    'Añade a tu lista para el chequeo: «¿me han medido la lipoproteína(a)?».', 'esc25');
  p('k15', '🫒', 'colesterol', 'Lo que se comía en PREDIMED',
    ['En el ensayo español PREDIMED, la dieta mediterránea con aceite de oliva virgen extra o con frutos secos redujo alrededor de un 30 % los infartos, ictus y muertes cardiovasculares.',
      'Lo curioso: no se contaban calorías. Se cocinaba con AOVE, se comía legumbre, pescado, verdura y frutos secos, y se reducían la bollería, los refrescos y la carne procesada.'],
    'Hoy cocina y aliña solo con AOVE.', 'predimed');

  /* ---------- Comida ---------- */
  p('f7', '🌾', 'comida', '25 gramos de fibra',
    ['La gran revisión de la OMS de 2019 encontró el mayor beneficio con 25-29 g de fibra al día: un 15-30 % menos de infartos, ictus, diabetes y cáncer de colon.',
      'La mayoría comemos menos de 20. Un plato de lentejas tiene unos 8-10 g, una manzana unos 4, y 40 g de avena unos 4.'],
    'Hoy suma fibra: legumbre, dos piezas de fruta entera y pan integral.', 'reynolds19');
  p('f8', '🍞', 'comida', 'Integral de verdad',
    ['Los cereales integrales se asocian a menos enfermedad cardiovascular y menos peso. Pero muchas etiquetas engañan: «con fibra» o «multicereal» no significa integral.',
      'Mira la lista de ingredientes: el primero debe ser «harina integral» o «grano entero», mejor si pone 100 %.'],
    'Revisa la etiqueta del pan que tienes en casa.', 'reynolds19');
  p('f9', '🍽️', 'comida', 'Las raciones de la AESAN',
    ['La agencia española recomienda: al menos 3 raciones de hortalizas y 2-3 de fruta al día; y a la semana, al menos 4 de legumbre, 3 de pescado (mejor azul) y 3 de frutos secos.',
      'La pestaña Mi semana de Cocina cuenta todo eso por ti a partir de lo que apuntas.'],
    'Mira en Cocina → Mi semana qué grupo te falta más esta semana.', 'aesan22');
  p('f10', '🥚', 'comida', 'Hasta 4 huevos a la semana',
    ['La AESAN propone hasta 4 huevos semanales dentro de una dieta variada. Es una cifra orientativa, no un límite estricto para todo el mundo.',
      'Mejor cocidos, a la plancha o en tortilla con verduras que fritos con embutido.'],
    'Si cenas huevo hoy, acompáñalo de verdura: una tortilla con espinacas o calabacín.', 'aesan22');
  p('f11', '🥩', 'comida', 'Menos carne, mejor elegida',
    ['Las recomendaciones españolas de 2022 piden reducir la carne, sobre todo la procesada (embutidos, salchichas, fiambres), y priorizar aves y conejo.',
      'La proteína que no viene de la carne puede venir de legumbre, pescado, huevo o yogur.'],
    'Cambia el embutido de un bocadillo de esta semana por atún, hummus o pollo a la plancha.', 'aesan22');
  p('f12', '🍊', 'comida', 'Fruta entera, no zumo',
    ['La fruta entera trae fibra que frena la absorción del azúcar y sacia. Al hacer zumo, esa fibra se queda en el colador.',
      'Dos o tres piezas al día de fruta entera; el zumo, como mucho de vez en cuando.'],
    'Mañana, cambia el zumo del desayuno (si lo tomas) por la naranja entera.', null);
  p('f13', '🧂', 'comida', 'Cocinar con menos sal',
    ['Las recomendaciones españolas piden reducir la sal al cocinar. El paladar se acostumbra en 2-3 semanas a menos sal, y la comida vuelve a saber.',
      'Ayudan el limón, el vinagre, el ajo, las especias y las hierbas.'],
    'Hoy no pongas el salero en la mesa.', 'aesan22');
  p('f14', '🥛', 'comida', 'Lácteos: mejor naturales',
    ['La AESAN recomienda de 0 a 3 raciones de lácteos al día, sin azúcares añadidos y sin mucha sal.',
      'Un yogur natural es un buen desayuno o postre con proteína. Los «postres lácteos» y yogures de sabores suelen llevar mucho azúcar.'],
    'Compara en el súper el azúcar de un yogur natural con el de uno de sabores.', 'aesan22');
  p('f15', '⚖️', 'comida', 'Mediterránea no es cantidad libre',
    ['PREDIMED demostró que la calidad importa mucho, pero en tu caso también importa no pasarse de cantidades: el aceite de oliva y los frutos secos son muy calóricos.',
      'La regla práctica: un chorrito de AOVE por plato y un puñado (que quepa en la mano cerrada) de frutos secos al día.'],
    'Hoy fíjate en cuánto aceite echas: un chorrito, no un charco.', null);

  /* ---------- Hábitos ---------- */
  p('h10', '🗓️', 'habitos', 'La mejor dieta y el mejor ejercicio',
    ['Las guías de fuerza y las de nutrición coinciden en algo: el mejor plan es el que puedes mantener. Lo que funciona durante tres semanas y luego se abandona no cambia nada.',
      'Por eso esta app no cuenta calorías ni te pide perfección: busca días buenos repetidos, no días perfectos.'],
    'Escribe en la nota del día una cosa de las nuevas que ya te sale sin esfuerzo.', 'acsm26');
})();
