/* La Senda · Nutrición (fase 2): de la información a la cocina.
   - Perfil nutricional aproximado de cada receta a partir de sus ingredientes (datos Ciqual).
   - Qué partes del escudo llena cada receta y cada plan de batch.
   - Fichas de alimentos: textos de preparación, combinación y qué evitar. */
window.LS = window.LS || {};
(function () {
  const LS = window.LS;
  const norm = s => LS.norm(String(s || ''));

  /* ---------- Nutrientes extra para las fichas (EFSA, hombre adulto) ---------- */
  LS.NUT_EXTRA = {
    fe: { n: 'Hierro', e: '🩸', u: 'mg', obj: 11, k: 'fe', dec: 1, fuente: 'EFSA: 11 mg al día (hombres)' },
    b9: { n: 'Folatos', e: '🍃', u: 'µg', obj: 330, k: 'b9', dec: 0, fuente: 'EFSA: 330 µg al día' },
    b12: { n: 'Vitamina B12', e: '🧠', u: 'µg', obj: 4, k: 'b12', dec: 1, fuente: 'EFSA: 4 µg al día' },
    ve: { n: 'Vitamina E', e: '🌻', u: 'mg', obj: 13, k: 've', dec: 1, fuente: 'EFSA: 13 mg al día (hombres)' },
    zn: { n: 'Zinc', e: '⚙️', u: 'mg', obj: 11, k: 'zn', dec: 1, fuente: 'EFSA: entre 9,4 y 16,3 mg según la dieta; se usa 11' },
    se: { n: 'Selenio', e: '🔩', u: 'µg', obj: 70, k: 'se', dec: 0, fuente: 'EFSA: 70 µg al día' },
    iod: { n: 'Yodo', e: '🌊', u: 'µg', obj: 150, k: 'iod', dec: 0, fuente: 'EFSA: 150 µg al día' },
    ala: { n: 'Omega‑3 vegetal (ALA)', e: '🌰', u: 'g', obj: 2.5, k: 'ala', dec: 1, fuente: 'EFSA: 0,5 % de la energía, unos 1,5-2,5 g al día' }
  };
  LS.nutTodos = () => Object.assign({}, LS.NUTRIENTES, LS.NUT_EXTRA);

  /* ---------- Ingrediente → alimento de la tabla ---------- */
  let KW = null;
  const corto = k => k.length <= 4;
  function tablaKW() {
    KW = [];
    (LS.ALIMENTOS || []).forEach(a => a.kw.forEach(k => { const kk = norm(k).trim(); if (kk) KW.push([kk, a]); }));
    KW.sort((x, y) => y[0].length - x[0].length);
  }
  const NO_DATOS = /(jengibre|curcuma|caldo|salsa|leche de coco|bebida de avena|bebida de almendra|vinagre|mostaza|sal |^sal$|pimienta|oregano|comino|pimenton|curry|perejil|cilantro|laurel|canela|levadura|harina|azucar|miel|tomillo|romero|guindilla|nuez moscada|eneldo|albahaca|hierbabuena|menta)/;
  LS.alimentoDe = function (nombre) {
    if (!KW) tablaKW();
    const t = ' ' + norm(nombre) + ' ';
    if (NO_DATOS.test(t.trim()) && !/(soja|aceite|tomate)/.test(t)) return null;
    const hits = [];
    for (const [k, a] of KW) {
      const i = t.indexOf(k); if (i < 0) continue;
      const antes = t[i - 1], despues = t.slice(i + k.length);
      if (/[a-zñ]/.test(antes)) continue;
      if (corto(k) && !/^(s|es)?[^a-zñ]/.test(despues)) continue;
      if (!hits.includes(a)) hits.push(a);
    }
    if (!hits.length) return null;
    const sinAceite = hits.filter(a => a.id !== 'aove'); // «sardinas en aceite» es sardina, no aceite
    return (sinAceite.length ? sinAceite : hits)[0];
  };

  /* ---------- Cantidad de cocina → gramos ---------- */
  const UNIDAD = { huevo: 60, cebolla: 150, tomate: 130, pimiento: 150, pimientoV: 150, zanahoria: 80, calabacin: 250, berenjena: 250, puerro: 100, naranja: 150, mandarina: 70, kiwi: 75, manzana: 160, pera: 160, platano: 120, limon: 30, patata: 180, boniato: 250, aguacate: 140, ajo: 5, alcachofa: 60, pollo: 150, contramuslo: 90, salmon: 150, merluza: 150, bacalao: 150, caqui: 150, granada: 200, sardina: 40, boqueron: 15, coliflor: 600, brocoli: 350, col: 1000, lombarda: 800, calabaza: 1000, pepino: 250, apio: 40, nabo: 100, chirivia: 120, remolacha: 100, rabano: 15, higo: 50, albaricoque: 40, ciruela: 50, melocoton: 150, pomelo: 250 };
  const PALABRA = { cucharada: 12, cucharadas: 12, cda: 12, cucharadita: 4, cucharaditas: 4, punado: 25, punados: 25, chorrito: 10, chorro: 10, diente: 5, dientes: 5, manojo: 150, rebanada: 25, rebanadas: 25, lomo: 150, lomos: 150, filete: 120, filetes: 120, trozo: 100, rama: 40, vaso: 200, vasos: 200, taza: 200, tarrina: 200, bloque: 200, bloques: 200, bolsa: 300, bandeja: 300, bandejas: 300, paquete: 250, cabeza: 40, pizca: 0.5 };
  const num = s => s === '½' ? 0.5 : s === '¼' ? 0.25 : s === '¾' ? 0.75 : parseFloat(String(s).replace(',', '.'));
  LS.gramos = function (q, a, nombre) {
    const t = norm(q).trim(), nn = norm(nombre);
    if (!t || /gusto|opcional/.test(t)) return null;
    const mg = t.match(/(\d+(?:[.,]\d+)?)\s*(kg|g|ml|l)\b/);
    if (mg) { const v = num(mg[1]), u = mg[2]; let g = u === 'kg' || u === 'l' ? v * 1000 : v; if (a && (a.cat === 'legumbre') && /bote/.test(t)) g *= 0.6; return g; } // bote de 400 g → ~240 g escurridos
    const mu = t.match(/^(\d+(?:[.,]\d+)?|½|¼|¾)\s*([a-zñ]+)?(?:\s+(pequeno|pequena|grande))?/);
    if (!mu) return a ? a.rac : null;
    const n = num(mu[1]), w = mu[2] || '', tam = mu[3] === 'pequeno' || mu[3] === 'pequena' ? 0.6 : mu[3] === 'grande' ? 1.4 : 1;
    if (!w) return n * (/cherry/.test(nn) ? 15 : /cebollet/.test(nn) ? 60 : a ? (UNIDAD[a.id] || a.rac) : 100);
    if (/^bote/.test(w)) return n * tam * (a && a.cat === 'legumbre' ? 240 : 250);
    if (/^lata/.test(w)) return n * tam * (a ? ({ caballa: 80, boqueron: 50, mejillon: 70, sardina: 80 }[a.id] || (a.rac <= 100 ? a.rac : 80)) : 80);
    if (/^bolsa/.test(w) && a && a.id === 'hojas') return n * 150;
    if (/^vaso/.test(w) && a && a.id === 'avena') return n * 80;
    if (/^cucharad/.test(w) && a && (a.cat === 'fsecos' || a.id === 'lino' || a.id === 'chia')) return n * (w === 'cucharadita' || w === 'cucharaditas' ? 3 : 10);
    if (PALABRA[w] != null) return n * tam * (w === 'cabeza' && a && a.id !== 'ajo' ? 20 : 1) * PALABRA[w];
    return n * (a ? (UNIDAD[a.id] || a.rac) : 100);
  };

  /* ---------- Perfil de una receta (por ración, sin pérdidas por cocinado) ---------- */
  const CLAVES = ['kcal', 'prot', 'fib', 'vc', 'vd', 'ca', 'mg', 'vk', 'o3', 'k', 'sat', 'sal', 'fe', 'b9', 'b12', 've', 'zn', 'ala'];
  LS.perfilIng = function (ing, raciones) {
    const tot = {}, ali = [], sin = []; CLAVES.forEach(k => tot[k] = 0);
    ing.forEach(([q, n]) => {
      const a = LS.alimentoDe(n); if (!a) { if (!NO_DATOS.test(norm(n))) sin.push(n); return; }
      const g = LS.gramos(q, a, n); if (!g) return;
      ali.push({ a, g });
      CLAVES.forEach(k => { const v = LS.nutVal(a, k); if (v != null) tot[k] += v * g / 100; });
    });
    const r = Math.max(1, raciones || 1), p = {}; CLAVES.forEach(k => p[k] = tot[k] / r);
    return { p, ali, sin };
  };
  LS.perfilReceta = rc => rc._perf || (rc._perf = LS.perfilIng(rc.ing, rc.raciones));

  /* ---------- Qué partes del escudo llena un texto (receta, día de menú…) ---------- */
  let VC = null;
  LS.cestaDeTexto = function (texto) {
    if (!VC) VC = new Set((LS.ALIMENTOS || []).filter(a => (LS.nutVal(a, 'vc') || 0) >= 30).map(a => a.id));
    const a = LS.analizarDia({ x: texto }), ids = a.verduras.concat(a.frutas || []), out = new Set();
    LS.CESTA.forEach(c => { const q = c.cuenta;
      if ((q.g && a.grupos.includes(q.g)) || (q.vc && ids.some(x => VC.has(x))) || (q.v && a.verduras.some(x => q.v.includes(x)))) out.add(c.id); });
    return out;
  };
  LS.cestaReceta = rc => rc._cesta || (rc._cesta = LS.cestaDeTexto(rc.n + ' · ' + rc.ing.map(i => i[1]).join(' · ')));

  /* recetas que más aportan de un nutriente por ración */
  LS.recetasPor = function (k, n, filtro) {
    const T = LS.nutTodos(), obj = k === 'prot' ? null : (T[k] || {}).obj;
    return LS.RECETAS.filter(rc => !filtro || filtro(rc)).map(rc => ({ rc, q: LS.perfilReceta(rc).p[k] || 0 }))
      .filter(x => x.q > 0).sort((x, y) => y.q - x.q).slice(0, n || 6).map(x => Object.assign(x, { pct: obj ? x.q / obj * 100 : null }));
  };
  /* recetas que llenan una parte del escudo, ordenadas por su nutriente clave */
  LS.recetasCesta = function (cid, n, filtro) {
    const c = LS.CESTA.find(x => x.id === cid); if (!c) return [];
    const k = c.nut[0];
    return LS.RECETAS.filter(rc => LS.cestaReceta(rc).has(cid) && (!filtro || filtro(rc)))
      .sort((x, y) => (LS.perfilReceta(y).p[k] || 0) - (LS.perfilReceta(x).p[k] || 0)).slice(0, n || 3);
  };

  /* ---------- Cobertura de un plan de batch (días de la semana con cada cosa) ---------- */
  LS.coberturaPlan = function (p) {
    if (p._cob) return p._cob;
    const cnt = {}; LS.CESTA.forEach(c => cnt[c.id] = 0);
    (p.semana || []).forEach(([, com, cen]) => { const s = LS.cestaDeTexto(com + ' · ' + cen); s.forEach(id => cnt[id]++); });
    const claves = ['azul', 'legumbre', 'hoja'];
    const punt = claves.reduce((s, id) => s + Math.min(1, cnt[id] / LS.CESTA.find(c => c.id === id).meta), 0);
    p._cob = { cnt, punt, claves };
    return p._cob;
  };

  /* ---------- Desayunos que llenan lácteo + vitamina C + frutos secos ---------- */
  LS.desayunosEscudo = function () {
    return LS.RECETAS.filter(rc => rc.tipo === 'desayuno').map(rc => ({ rc, s: LS.cestaReceta(rc) }))
      .map(x => Object.assign(x, { n: ['lacteo', 'vitc', 'fsecos'].filter(id => x.s.has(id)).length }))
      .sort((x, y) => y.n - x.n || (LS.perfilReceta(y.rc).p.ca || 0) - (LS.perfilReceta(x.rc).p.ca || 0));
  };

  /* ---------- Textos de las fichas ---------- */
  LS.FICHA_CAT = {
    verdura: { prep: 'Lávala antes de cortarla, no después, y córtala justo antes de cocinar. Mejor al vapor, al horno o salteada que hervida en mucha agua.', comb: 'Con un chorrito de aceite de oliva, que ayuda a absorber sus vitaminas liposolubles.', evita: 'Hervirla mucho rato y tirar el agua: ahí se quedan parte de sus vitaminas y minerales.' },
    fruta: { prep: 'Entera y, si se puede, con piel bien lavada. Mejor que en zumo: conserva la fibra y sacia más.', comb: 'De postre tras legumbre o verdura de hoja: su vitamina C ayuda a absorber el hierro.', evita: 'El zumo como sustituto de la fruta, o en almíbar.' },
    legumbre: { prep: 'Si es de bote, enjuágala en un colador: quitas sal y la espuma que da gases. Si es seca, remojo de 8-12 h y cocción completa.', comb: 'Con un cereal integral a lo largo del día y con verdura o fruta rica en vitamina C.', evita: 'Prepararla habitualmente con mucho chorizo, panceta u otras grasas saturadas.' },
    pescado: { prep: 'Plancha, horno, papillote o vapor. Está hecho cuando se separa en láminas.', comb: 'Con verdura y un hidrato integral; en lata, sobre una tostada con tomate.', evita: 'Rebozados y fritos de forma habitual.' },
    carne: { prep: 'Sin piel ni grasa visible. Plancha, horno o guisada con verdura.', comb: 'Medio plato de verdura y un cuarto de hidrato.', evita: 'Embutidos y carnes procesadas como sustituto.' },
    huevo: { prep: 'Cocido, a la plancha, en tortilla con poco aceite o revuelto con verdura.', comb: 'Con verdura, legumbre o tostada integral con tomate.', evita: 'Acompañarlo de bacon, chorizo o patatas fritas.' },
    hidrato: { prep: 'Integral siempre que puedas. Mide la ración en seco: dos puñados de arroz o pasta.', comb: 'Con legumbre, pescado o huevo y medio plato de verdura.', evita: 'Raciones grandes en la cena si estás bajando de peso.' },
    lacteo: { prep: 'Natural y sin azúcar. Si lo quieres dulce, añade fruta o canela.', comb: 'Con avena, fruta y un puñado de frutos secos: un desayuno que llena medio escudo.', evita: 'Los de sabores y postres lácteos: suelen llevar mucho azúcar.' },
    grasa: { prep: 'En crudo y medida con cuchara.', comb: 'Con tomate, verdura y ensaladas: ayuda a absorber carotenoides y vitaminas liposolubles.', evita: 'Echarla a chorro sin medir.' },
    fsecos: { prep: 'Naturales o tostados, sin sal. Lo que cabe en la palma.', comb: 'En el yogur, la ensalada o como merienda con una fruta.', evita: 'Fritos, salados o con miel; y comerlos de la bolsa sin medir.' },
    proteina: { prep: 'Escúrrelo y sécalo bien antes de dorarlo a la plancha o al horno.', comb: 'Con verdura salteada y especias, o en un guiso de legumbre.', evita: 'Los preparados muy salados o rebozados.' },
    bebida: { prep: 'De filtro de papel, sin azúcar.', comb: 'Lejos de las comidas con legumbre si te preocupa el hierro.', evita: 'Muchos al día de émbolo o turco si tienes el LDL alto.' },
    otros: { prep: 'Puro y sin azúcar.', comb: 'Con yogur, avena o fruta.', evita: 'Los cacaos solubles azucarados.' }
  };
  LS.FICHA_TXT = {
    garbanzo: { comb: 'Con espinacas, pimiento o un postre de naranja para el hierro; con pan integral o arroz para completar la proteína.' },
    lenteja: { prep: 'No necesitan remojo. 20-25 minutos de cocción, o enjuagadas si son de bote.', comb: 'Añade pimiento fresco o acompaña con una naranja para favorecer la absorción del hierro.' },
    lentejaR: { prep: 'Sin remojo y en 12-15 minutos: se deshacen y espesan cremas y currys.' },
    alubiaB: { prep: 'De bote, enjuagadas. Secas: remojo de 12 h, tirar el agua y cocer hasta que estén muy tiernas.' },
    alubiaR: { prep: 'De bote, enjuagadas. Secas: remojo de 12 h, tirar el agua y cocción completa: crudas o poco hechas tienen lectinas que sientan mal y la cocción las destruye.' },
    hummus: { prep: 'Casero con garbanzos de bote, tahini, limón y aceite: sale mejor y con menos sal.', evita: 'Los comprados con mucha sal o aceite de girasol; mira la etiqueta.', aviso: 'Ciqual solo da sus macronutrientes: no hay datos de minerales y vitaminas.' },
    tofu: { prep: 'Prénsalo 10 minutos entre papel de cocina y dóralo a fuego fuerte; absorbe bien las especias.' },
    salmon: { prep: 'Al horno a 200 °C, unos 12-15 minutos, o en papillote.', aviso: 'El de piscifactoría tiene más grasa que el salvaje, pero sigue siendo fuente excelente de omega‑3.' },
    sardinaL: { prep: 'Lista para comer: sobre una tostada integral con tomate rallado o en ensalada.', comb: 'Cómetela con la espina, ya blanda: es lo que le da el calcio.' },
    sardina: { prep: 'A la plancha o al horno, enteras o en lomos.' },
    caballa: { prep: 'Al horno o a la plancha; también en lata al natural o en aceite de oliva.' },
    atunL: { aviso: 'El atún es un pez grande y acumula más mercurio: alterna con sardina, caballa o boquerón.', comb: 'En ensalada de legumbre o con pasta integral y tomate.' },
    bonito: { aviso: 'Como el atún, mejor alternarlo con pescado azul pequeño.' },
    pollo: { prep: 'Plancha, horno o guisado. A la plancha, aplánalo para que se haga parejo y no se seque.' },
    contramuslo: { prep: 'Sin piel. Al horno con especias y limón queda jugoso.' },
    huevo: { aviso: 'Su colesterol mueve poco el de la sangre en la mayoría de personas; lo que más sube el LDL es la grasa saturada.' },
    avena: { prep: 'Cocida en leche o bebida de soja, o remojada la noche anterior.', comb: 'Con yogur, fruta y nueces: fibra soluble, calcio, vitamina C y omega‑3 vegetal en un tazón.' },
    arroz: { prep: 'Cuécelo el día que lo comas o el anterior, y enfríalo rápido si sobra.', evita: 'Dejarlo a temperatura ambiente horas después de cocerlo.' },
    arrozI: { prep: 'Necesita unos 30-40 minutos. Cuécelo el día que lo comas o el anterior.' },
    pastaI: { prep: 'Al dente: sube menos la glucosa que muy cocida.' },
    pasta: { prep: 'Al dente, y mejor integral.' },
    patata: { prep: 'Cocida o asada con piel. Enfriada (ensalada de patata) tiene más almidón resistente.', evita: 'Frita a diario.' },
    panI: { prep: 'Comprueba que el primer ingrediente sea harina integral.', evita: '«Pan con fibra» o «multicereales» que no son integrales de verdad.' },
    aove: { prep: 'Una cucharada sopera por plato, medida.', aviso: 'Grasa buena, pero muy concentrada: 1 cucharada son unas 90 kcal.' },
    nuez: { comb: 'Son el fruto seco con más omega‑3 vegetal: perfectas en el yogur o en ensaladas.' },
    almendra: { comb: 'Con piel conservan más fibra y vitamina E. Fuente vegetal de calcio y magnesio.' },
    lino: { prep: 'Siempre triturado (o molido y guardado en la nevera): entero apenas se aprovecha.' },
    chia: { prep: 'Hidrátala 15 minutos en yogur o bebida de soja: forma un gel.' },
    tahini: { comb: 'La base del hummus. También en aliños con limón y agua.' },
    cafe: { aviso: 'El de émbolo, turco o hervido deja pasar el cafestol, que sube el LDL. El de filtro de papel lo retiene.' },
    pomelo: { aviso: 'Interacciona con la simvastatina, la lovastatina y la atorvastatina. Si tomas una de ellas, pregunta a tu médico o farmacéutico antes de comerlo.' },
    espinaca: { aviso: 'Su calcio va unido a oxalato y apenas se absorbe. Sí aporta mucha vitamina K, folatos y magnesio.' },
    espinacaC: { aviso: 'Su calcio va unido a oxalato y apenas se absorbe.' },
    acelga: { aviso: 'Como la espinaca, su calcio apenas se absorbe.' },
    aguacate: { comb: 'En lugar de mantequilla en la tostada o para dar cremosidad a una ensalada.', evita: 'Medio aguacate es una ración: mucha grasa buena, pero también muchas kcal.' },
    quesoFB: { comb: 'Proteína casi sin grasa: con fruta, en salsas frías o en lugar de nata.' },
    yogur: { comb: 'Con avena y fruta: el yogur aporta bacterias y la fibra les sirve de alimento.' },
    leche: { comb: 'Si no te sienta bien, vale la bebida de soja enriquecida en calcio.' },
    bebidaSoja: { aviso: 'La de Ciqual no está enriquecida: elige una «con calcio» y sin azúcar para que sustituya a la leche.' },
    mozzarella: { evita: 'Como queso de diario: es mejor el fresco o batido 0 %.' },
    tomate: { comb: 'Con aceite de oliva, crudo o en sofrito: así se absorbe el licopeno.' },
    zanahoria: { comb: 'Cocinada y con un hilo de aceite libera más betacaroteno que cruda y sola.' },
    zanahoriaC: { comb: 'Cocinada y con aceite es como más betacaroteno se aprovecha.' },
    pimiento: { prep: 'Crudo conserva toda su vitamina C, una de las más altas de la tabla.', comb: 'Con legumbre o lentejas: su vitamina C ayuda a absorber el hierro.' },
    ajo: { prep: 'Pícalo o aplástalo lo primero y espera unos 10 minutos antes de cocinarlo.' },
    brocoli: { prep: 'Al vapor 4-5 minutos, o salteado.' },
    bruselas: { prep: 'Al horno con un poco de aceite pierden el amargor; o al vapor 6-8 minutos.' },
    berenjena: { evita: 'Frita: absorbe aceite como una esponja.' },
    setas: { prep: 'Límpialas con un paño o papel en vez de lavarlas en agua.' },
    calabaza: { comb: 'Con un poco de aceite: su betacaroteno necesita grasa.' }
  };
  /* sinergias relacionadas con cada alimento */
  LS.sinergiasAlimento = function (a) {
    const m = { legumbre: ['vitc_hierro', 'legumbre_cereal', 'remojo', 'fibra_soluble', 'cafe_hierro', 'hemo_nohemo'], pescado: ['omega3', 'hemo_nohemo'], lacteo: ['prebiotico', 'vitd_calcio'], fsecos: ['grasa_buena'], grasa: ['grasa_buena', 'licopeno'], hidrato: ['legumbre_cereal'], carne: ['proteina_musculo', 'hemo_nohemo'], huevo: ['proteina_musculo', 'saciedad'], fruta: ['vitc_hierro', 'frutapostre'], verdura: ['potasio'] };
    const extra = { tomate: ['licopeno'], zanahoria: ['betacaroteno'], zanahoriaC: ['betacaroteno'], calabaza: ['betacaroteno'], boniato: ['betacaroteno'], espinaca: ['liposolubles', 'espinaca_calcio'], espinacaC: ['liposolubles', 'espinaca_calcio'], acelga: ['liposolubles', 'espinaca_calcio'], hojas: ['liposolubles'], brocoli: ['cruciferas', 'liposolubles'], coliflor: ['cruciferas'], col: ['cruciferas'], bruselas: ['cruciferas'], lombarda: ['cruciferas'], ajo: ['ajo'], avena: ['fibra_soluble', 'prebiotico'], manzana: ['fibra_soluble'], berenjena: ['fibra_soluble'], lino: ['lino'], pomelo: ['pomelo'], sardinaL: ['vitd_calcio'], sardina: ['vitd_calcio'], cafe: ['cafe_hierro'], limon: ['alcaliniza', 'vitc_hierro'], pimiento: ['vitc_hierro'], kiwi: ['vitc_hierro'], naranja: ['vitc_hierro'], tofu: ['proteina_musculo'], yogur: ['prebiotico', 'saciedad'], quesoFB: ['proteina_musculo'] };
    const ids = [...new Set((extra[a.id] || []).concat(m[a.cat] || []))];
    return ids.map(id => LS.SINERGIAS[id]).filter(Boolean).slice(0, 4);
  };
  LS.recetasConAlimento = function (id) {
    return LS.RECETAS.filter(rc => LS.perfilReceta(rc).ali.some(x => x.a.id === id));
  };
  LS.CAT_ALIM = [['verdura', '🥦', 'Verduras y hortalizas'], ['fruta', '🍊', 'Frutas'], ['legumbre', '🫘', 'Legumbres'], ['pescado', '🐟', 'Pescado y marisco'], ['carne', '🍗', 'Carne'], ['huevo', '🥚', 'Huevo'], ['proteina', '🧈', 'Soja'], ['lacteo', '🥛', 'Lácteos y bebidas vegetales'], ['hidrato', '🍚', 'Cereales y tubérculos'], ['fsecos', '🥜', 'Frutos secos y semillas'], ['grasa', '🫒', 'Grasas buenas'], ['bebida', '☕', 'Bebidas'], ['otros', '🍫', 'Otros']];
})();
/* pipas y semillas cuentan como frutos secos (la AESAN los agrupa) */
(function () { const G = (window.LS.GRUPOS || {}).frutosSecos; if (G) ['pipas', 'semillas', 'pinones', 'sesamo'].forEach(k => { if (!G.kw.includes(k)) G.kw.push(k); }); })();
