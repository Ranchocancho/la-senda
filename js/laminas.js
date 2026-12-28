/* La Senda · láminas de técnica de la Forja (v74)
   Cada lámina son 4 viñetas pintadas del maestro herrero: inicio, mitad, final y «así no».
   En la ficha y en la sesión, las tres primeras se pasan como un folioscopio al ritmo del ejercicio
   (inicio → mitad → final → mitad → …) y se ilumina el paso que toca. Tocar el dibujo lo para.
   Los ejercicios sin lámina siguen con su figura animada de siempre. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;
  // fases: nombre de cada viñeta · ciclo: orden de viñetas · paso: qué paso de la lista se ilumina en cada momento del ciclo
  LS.LAMINAS = {
    sentarseLevantarse: { base: 'img/forja/sentarse', fases: ['Sentado al borde', 'Inclínate y empuja', 'De pie'], ciclo: [1, 2, 3, 2], paso: [0, 1, 1, 2], ms: 1300,
      error: 'Rodillas que se juntan hacia dentro y espalda encorvada. Empuja con las rodillas hacia fuera, en la línea de los pies, y lleva el pecho alto.' },
    puente: { base: 'img/forja/puente', fases: ['Pies apoyados', 'Sube la cadera', 'Arriba, en línea'], ciclo: [1, 2, 3, 2], paso: [0, 1, 2, 3], ms: 1300,
      error: 'Subir de más y arquear la zona lumbar. Sube solo hasta alinear rodillas, cadera y hombros, apretando los glúteos.' },
    birdDog: { base: 'img/forja/birdDog', fases: ['A cuatro patas', 'Estira brazo y pierna', 'En línea, aguanta'], ciclo: [1, 2, 3, 2], paso: [0, 1, 2, 3], ms: 1500,
      error: 'Subir la pierna de más: la cadera gira y la espalda se hunde. La pierna llega solo hasta la línea de la espalda, como una mesa.' },
    bisagra: { base: 'img/forja/bisagra', fases: ['De pie', 'Cadera atrás', 'Espalda recta como una tabla'], ciclo: [1, 2, 3, 2], paso: [0, 1, 2, 3], ms: 1300,
      error: 'Redondear la espalda para bajar. La que se mueve es la cadera, hacia atrás; la espalda se queda recta.' },
    deadBug: { base: 'img/forja/deadBug', fases: ['Brazos arriba, rodillas a 90°', 'Baja brazo y pierna contraria', 'Lumbar pegada al suelo'], ciclo: [1, 2, 3, 2], paso: [0, 2, 1, 3], ms: 1500,
      error: 'La zona lumbar se despega y se arquea. Baja el brazo y la pierna solo hasta donde puedas mantenerla pegada al suelo.' },
    gato: { base: 'img/forja/gato', fases: ['Espalda neutra', 'Redondea la espalda', 'Abdomen hacia abajo'], ciclo: [1, 2, 1, 3], paso: [0, 1, 3, 2], ms: 1600,
      error: 'Echar el cuello hacia atrás y hundir mucho la lumbar. Es un movimiento suave: mira solo un poco al frente.' },
    flexionesPared: { base: 'img/forja/flexionesPared', fases: ['Brazos estirados', 'Dobla los codos', 'Pecho cerca de la pared'], ciclo: [1, 2, 3, 2], paso: [0, 2, 1, 2], ms: 1100,
      error: 'Doblar la cadera y abrir mucho los codos. Cuerpo recto de cabeza a talones y codos a unos 45° del cuerpo.' },
    planchaRod: { base: 'img/forja/planchaRod', fases: ['A cuatro patas', 'Apoya los antebrazos', 'Línea recta, aguanta'], ciclo: [1, 2, 3, 3], paso: [0, 0, 1, 2], ms: 1400,
      error: 'Cadera hundida y cabeza colgando. Aprieta abdomen y glúteos: de rodillas a cabeza, una línea recta, mirando al suelo un poco por delante de las manos.' },
    sentadillaPared: { base: 'img/forja/sentadillaPared', fases: ['Espalda en la pared', 'Desliza hacia abajo', 'Aguanta'], ciclo: [1, 2, 3, 3], paso: [0, 1, 2, 2], ms: 1400,
      error: 'Pies demasiado cerca de la pared: las rodillas se van muy por delante. Pies un paso por delante, rodillas encima de los tobillos, y baja solo hasta donde estés cómodo.' },
    cuadToalla: { base: 'img/forja/cuadToalla', fases: ['Pierna relajada', 'Punta del pie hacia ti', 'Aprieta el muslo'], ciclo: [1, 2, 3, 3], paso: [0, 1, 1, 2], ms: 1300,
      error: 'Encorvarse hacia delante con la punta del pie estirada: así el muslo no trabaja. Espalda erguida, punta hacia ti y aprieta.' },
    arcoCorto: { base: 'img/forja/arcoCorto', fases: ['Rodilla sobre el rollo', 'Despega el talón', 'Rodilla estirada'], ciclo: [1, 2, 3, 3], paso: [0, 1, 2, 2], ms: 1300,
      error: 'Levantar todo el muslo del rollo. El muslo se queda apoyado: solo se mueve la parte de abajo de la pierna.' },
    elevPiernaRecta: { base: 'img/forja/elevPiernaRecta', fases: ['Preparado', 'Subiendo', 'A la altura de la otra rodilla'], ciclo: [1, 3, 3], paso: [1, 2, 2], ms: 1400,
      error: 'Doblar la rodilla de la pierna que sube y arquear la espalda. Pierna recta, muslo apretado y la zona lumbar quieta.' },
    extRodillaSentado: { base: 'img/forja/extRodillaSentado', fases: ['Rodillas a 90°', 'Estira la rodilla', 'Pierna recta, aguanta'], ciclo: [1, 2, 3, 3], paso: [0, 1, 2, 2], ms: 1300,
      error: 'Recostarse y dar una patada. Espalda apoyada y erguida, y la pierna sube despacio.' },
    abduccionLado: { base: 'img/forja/abduccionLado', fases: ['De lado, preparado', 'Sube la pierna', 'Arriba, talón un poco atrás'], ciclo: [1, 2, 3, 2], paso: [0, 1, 1, 2], ms: 1300,
      error: 'Girar la cadera hacia atrás, con la punta del pie mirando al techo. La cadera, apilada; la punta del pie, mirando al frente.' },
    equilibrioApoyo: { base: 'img/forja/equilibrioApoyo', fases: ['De pie', 'Levanta un pie', 'Aguanta, erguido'], ciclo: [1, 2, 3, 3], paso: [0, 1, 1, 2], ms: 1500,
      error: 'Dejar caer la cadera e inclinar el tronco hacia el lado. Crece hacia arriba y mantén la cadera nivelada.' },
    almeja: { base: 'img/forja/almeja', fases: ['Rodillas juntas', 'Abre la rodilla', 'Abierta, pies juntos'], ciclo: [1, 2, 3, 2], paso: [0, 1, 2, 2], ms: 1200,
      error: 'Girar toda la cadera hacia atrás para abrir más. Abre menos, con la cadera quieta y apilada.' },
    subirEscalon: { base: 'img/forja/subirEscalon', fases: ['Delante del escalón', 'Pie arriba, empuja', 'Arriba, erguido'], ciclo: [1, 2, 3, 2], paso: [0, 1, 1, 2], ms: 1300,
      error: 'La rodilla se va hacia dentro y el tronco se vence hacia delante. Rodilla en la línea del pie y pecho alto.' },
    goblet: { base: 'img/forja/goblet', fases: ['De pie, pesa al pecho', 'Bajando', 'Abajo, rodillas sobre los pies'], ciclo: [1, 3, 3], paso: [1, 2, 3], ms: 1400,
      error: 'Rodillas hacia dentro, espalda redondeada y la pesa separada del pecho. Pesa pegada al pecho, pecho alto y rodillas en la línea de los pies.' },
    pesoMuerto: { base: 'img/forja/pesoMuerto', fases: ['De pie', 'Cadera atrás', 'Pesas a media espinilla'], ciclo: [1, 2, 3, 2], paso: [0, 1, 2, 3], ms: 1300,
      error: 'Espalda redondeada y pesas lejos de las piernas. Las pesas bajan rozando los muslos y la espalda se queda recta.' },
    remo: { base: 'img/forja/remo', fases: ['Brazo colgando', 'Tira del codo', 'Codo arriba, pegado'], ciclo: [1, 2, 3, 2], paso: [1, 2, 2, 3], ms: 1200,
      error: 'Girar el tronco y levantar la cabeza para subir la pesa. Hombros paralelos al suelo, cuello largo, y que trabaje solo el brazo.' },
    pressSuelo: { base: 'img/forja/pressSuelo', fases: ['Codos en el suelo', 'Empuja', 'Brazos estirados'], ciclo: [1, 2, 3, 2], paso: [1, 2, 2, 3], ms: 1200,
      error: 'Codos abiertos en cruz y espalda arqueada. Codos a unos 45° del cuerpo y la zona lumbar apoyada.' },
    pressHombro: { base: 'img/forja/pressHombro', fases: ['Pesas a los hombros', 'Empuja hacia arriba', 'Brazos estirados'], ciclo: [1, 2, 3, 2], paso: [0, 1, 1, 2], ms: 1200,
      error: 'Arquear la espalda hacia atrás y adelantar la cabeza. Abdomen firme, espalda apoyada y la cabeza en su sitio.' },
    zancada: { base: 'img/forja/zancada', fases: ['Paso largo', 'Bajando', 'Rodilla de atrás cerca del suelo'], ciclo: [1, 2, 3, 2], paso: [0, 1, 1, 2], ms: 1300,
      error: 'Rodilla de delante pasada de la punta del pie y tronco vencido hacia delante. Tronco recto y rodilla de delante encima del tobillo.' },
    remoGomaSentado: { base: 'img/forja/remoGomaSentado', fases: ['Brazos estirados', 'Tira de la goma', 'Codos atrás, omóplatos juntos'], ciclo: [1, 2, 3, 2], paso: [0, 1, 1, 2], ms: 1200,
      error: 'Echarse hacia atrás para tirar. El tronco se queda quieto y erguido; tiran los brazos y la espalda.' },
    farmer: { base: 'img/forja/farmer', fases: ['De pie, erguido', 'Un paso corto', 'Otro paso, hombros atrás'], ciclo: [1, 2, 3, 2], paso: [0, 1, 1, 1], ms: 1000,
      error: 'Inclinarse hacia un lado y dejar caer los hombros. Crece hacia arriba, hombros atrás y mirada al frente.' },
    deslizPared: { base: 'img/forja/deslizPared', fases: ['Espalda en la pared', 'Desliza hacia abajo', 'Rodillas un poco dobladas'], ciclo: [1, 2, 3, 2], paso: [0, 1, 1, 2], ms: 1300,
      error: 'Talones despegados y rodillas muy por delante de las puntas. Pies un paso por delante de la pared y talones bien apoyados.' },
    bisagraPared: { base: 'img/forja/bisagraPared', fases: ['A un pie de la pared', 'Cadera atrás hasta tocarla', 'Cadera atrás hasta tocarla'], ciclo: [1, 2, 2], paso: [0, 1, 1], ms: 1400,
      error: 'Redondear la espalda y doblar mucho las rodillas, como en una sentadilla. La cadera va atrás; la espalda, recta como una tabla.' },
    puenteGoma: { base: 'img/forja/puenteGoma', fases: ['Rodillas contra la goma', 'Sube, rodillas hacia fuera', 'Arriba, en línea'], ciclo: [1, 2, 3, 2], paso: [0, 1, 2, 2], ms: 1300,
      error: 'Rodillas que se juntan hacia dentro y lumbar arqueada. Empuja la goma con las rodillas y sube solo hasta la línea.' },
    jalonGoma: { base: 'img/forja/jalonGoma', fases: ['Brazos arriba', 'Tira hacia abajo', 'Codos a los costados'], ciclo: [1, 2, 3, 2], paso: [0, 1, 1, 2], ms: 1200,
      error: 'Echarse hacia atrás y adelantar el cuello. Tronco erguido: bajan los codos, no el cuerpo.' },
    pressGomaPecho: { base: 'img/forja/pressGomaPecho', fases: ['Manos junto al pecho', 'Empuja', 'Brazos estirados'], ciclo: [1, 2, 3, 2], paso: [0, 1, 1, 2], ms: 1200,
      error: 'Encorvar la espalda y adelantar los hombros. Pecho alto y hombros abajo: empujan los brazos.' },
    curlBiceps: { base: 'img/forja/curlBiceps', fases: ['Brazos estirados', 'Dobla los codos', 'Pesa arriba, codo quieto'], ciclo: [1, 2, 3, 2], paso: [0, 1, 1, 2], ms: 1100,
      error: 'Echar el tronco atrás y adelantar los codos para dar un tirón. Codos pegados al cuerpo y tronco quieto.' },
    elevacionTalones: { base: 'img/forja/elevacionTalones', fases: ['Pies planos', 'Subiendo', 'De puntillas, erguido'], ciclo: [1, 2, 3, 2], paso: [0, 1, 1, 2], ms: 1100,
      error: 'Tobillos que se tuercen hacia fuera y el cuerpo vencido hacia la pared. Sube recto, sobre el dedo gordo, con el cuerpo erguido.' },
    planchaPared: { base: 'img/forja/planchaPared', fases: ['Frente a la pared', 'Apoya los antebrazos', 'Recto como una tabla'], ciclo: [1, 2, 3, 3], paso: [1, 0, 2, 2], ms: 1400,
      error: 'Cadera echada hacia atrás y espalda hundida. Aprieta abdomen y glúteos: de cabeza a talones, una línea recta.' }
  };
  const hay = id => !!LS.LAMINAS[id];
  LS.tieneLamina = hay;
  const src = (id, n) => `${LS.LAMINAS[id].base}-${n}.jpg`;
  const estado = {}; // id → posición en el ciclo (sobrevive a los redibujados)

  LS.laminaHTML = function (id, opts) {
    const L = LS.LAMINAS[id], o = opts || {};
    if (o.mini) return `<img class="lam-mini ${o.cls || ''}" src="${src(id, 3)}" alt="" loading="lazy">`;
    const k = estado[id] || 0, f = L.ciclo[k];
    return `<div class="folio" data-folio="${id}" data-k="${k}" role="img" aria-label="${L.fases.join(', ')}">
      ${[1, 2, 3].map(n => `<img src="${src(id, n)}" alt="" class="${n === f ? 'on' : ''}" data-f="${n}">`).join('')}
      <span class="folio-fase">${L.fases[f - 1]}</span>
      <span class="folio-pausa" aria-hidden="true">❚❚</span>
      <button class="folio-ant" data-folio-paso="-1" aria-label="Fase anterior">‹</button><button class="folio-sig" data-folio-paso="1" aria-label="Fase siguiente">›</button>
      <span class="folio-puntos">${L.ciclo.map((c, i) => `<i class="${i === k ? 'on' : ''}"></i>`).join('')}</span></div>`;
  };
  LS.laminaErrorHTML = function (id) {
    const L = LS.LAMINAS[id];
    return `<div class="lam-error"><div class="lam-error-img"><img src="${src(id, 4)}" alt="" loading="lazy"><span class="lam-x">✗</span></div>
      <div><b>Así no</b><p>${L.error}</p></div></div>`;
  };

  function pintar(el, k) {
    const id = el.dataset.folio, L = LS.LAMINAS[id]; if (!L) return;
    const f = L.ciclo[k]; el.dataset.k = k;
    el.querySelectorAll('img').forEach(im => im.classList.toggle('on', +im.dataset.f === f));
    const fs = el.querySelector('.folio-fase'); if (fs) fs.textContent = L.fases[f - 1];
    el.querySelectorAll('.folio-puntos i').forEach((p, i) => p.classList.toggle('on', i === k));
    // el paso que toca, en la lista de pasos que esté junto al folioscopio
    const caja = el.closest('.modal') || el.closest('.card') || document;
    caja.querySelectorAll('ol.pasos li').forEach((li, i) => li.classList.toggle('ahora', i === L.paso[k]));
  }
  function avanzar(el, d) {
    const id = el.dataset.folio, L = LS.LAMINAS[id]; if (!L) return;
    const k = ((Number(el.dataset.k) || 0) + d + L.ciclo.length) % L.ciclo.length;
    estado[id] = k; pintar(el, k);
  }
  let ultimo = 0;
  function tic(t) {
    document.querySelectorAll('.folio:not(.pausa)').forEach(el => {
      const L = LS.LAMINAS[el.dataset.folio]; if (!L) return;
      if (!el._t) { el._t = t; pintar(el, Number(el.dataset.k) || 0); }
      if (t - el._t >= L.ms) { el._t = t; avanzar(el, 1); }
    });
    requestAnimationFrame(tic);
  }
  requestAnimationFrame(tic);
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-folio-paso]');
    const el = e.target.closest && e.target.closest('.folio'); if (!el) return;
    e.stopPropagation(); e.preventDefault();
    if (b) { el.classList.add('pausa'); avanzar(el, Number(b.dataset.folioPaso)); return; }
    el.classList.toggle('pausa'); el._t = 0;
  }, true);

  // v80 · si una imagen pintada falla (p. ej. en el primer arranque tras actualizar), se reintenta
  // a los 2 y a los 6 segundos; si sigue sin llegar, se esconde en lugar de mostrar el «?»
  document.addEventListener('error', e => {
    const im = e.target; if (!im || im.tagName !== 'IMG') return;
    const u = im.getAttribute('src') || ''; if (!/^img\//.test(u)) return;
    const n = Number(im.dataset.reint || 0);
    if (n < 2) { im.dataset.reint = n + 1; setTimeout(() => { im.src = u.replace(/\?.*$/, '') + '?r=' + Date.now(); }, n ? 6000 : 2000); }
    else im.style.visibility = 'hidden';
  }, true);

  // la figura de siempre se cambia por la lámina allí donde la haya
  const fig = LS.figuraSVG;
  LS.figuraSVG = function (id, opts) {
    if (!hay(id)) return fig(id, opts);
    const o = opts || {};
    if (o.cls === 'mini' || o.frame) return LS.laminaHTML(id, { mini: true, cls: o.cls });
    return LS.laminaHTML(id);
  };
})();
