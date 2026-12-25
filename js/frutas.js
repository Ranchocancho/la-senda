/* La Senda · más verduras del súper y fichas de fruta */
(function () {
  const LS = window.LS;
  const T = (...m) => m, TODO = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

  LS.VERDURAS.push(
    { id: 'apio', n: 'Apio', e: '🌿', kw: ['apio'], temp: T(9, 10, 11, 0, 1, 2, 3, 4), destaca: ['Fibra', 'Potasio'],
      col: 'Muy pocas calorías, fibra y potasio. Da mucho sabor a caldos y sofritos sin añadir sal.', combina: 'Con zanahoria y cebolla en el sofrito de legumbres, o en bastones con hummus.', cocina: 'Crudo en bastones o picado en guisos y cremas.' },
    { id: 'nabo', n: 'Nabo', e: '🤍', kw: ['nabo', 'grelo'], temp: T(9, 10, 11, 0, 1, 2), destaca: ['Fibra', 'Crucífera'],
      col: 'De la familia de la col: aporta glucosinolatos y fibra. Sus hojas (grelos) son verdura de hoja muy nutritiva.', combina: 'En caldos, cocidos ligeros y cremas con puerro.', cocina: 'Pelado y en dados en caldos y guisos; los grelos, salteados con ajo.' },
    { id: 'rabano', n: 'Rábano', e: '🔴', kw: ['rabano', 'rabanito'], temp: T(2, 3, 4, 5, 9, 10), destaca: ['Crucífera', 'Crujiente'],
      col: 'Crucífera crujiente y casi sin calorías: perfecto para el picoteo.', combina: 'En ensaladas con naranja, o en láminas con yogur y eneldo.', cocina: 'Crudo, en láminas finas.' },
    { id: 'chirivia', n: 'Chirivía', e: '🥕', kw: ['chirivia'], temp: T(10, 11, 0, 1, 2), destaca: ['Fibra', 'Dulce'],
      col: 'Prima de la zanahoria, con bastante fibra soluble y sabor dulce.', combina: 'Asada con zanahoria y comino, o en crema con calabaza.', cocina: 'Al horno a 200 °C 30 minutos o en crema.' },
    { id: 'borraja', n: 'Borraja', e: '🌱', kw: ['borraja'], temp: T(9, 10, 11, 0, 1, 2, 3), destaca: ['Fibra', 'Muy ligera'],
      col: 'Verdura aragonesa y navarra muy ligera, con fibra y minerales.', combina: 'Con patata y un chorrito de AOVE, o con almejas.', cocina: 'Cocida 15-20 minutos; en Mercadona y Consum la hay en conserva.' }
  );

  LS.FRUTAS = [
    { id: 'naranja', n: 'Naranja', e: '🍊', kw: ['naranja'], temp: T(10, 11, 0, 1, 2, 3, 4), destaca: ['Vitamina C', 'Fibra'],
      col: 'Entera aporta pectina (fibra soluble) y vitamina C. En zumo pierdes la fibra.', combina: 'Con legumbres y espinacas: su vitamina C ayuda a absorber el hierro vegetal.', cocina: 'Entera o en gajos en ensalada con remolacha y nueces.' },
    { id: 'mandarina', n: 'Mandarina', e: '🍊', kw: ['mandarina', 'clementina'], temp: T(9, 10, 11, 0, 1), destaca: ['Vitamina C', 'Práctica'],
      col: 'Fibra y vitamina C en formato bolsillo: el mejor tentempié de invierno.', combina: 'Con un puñado de nueces a media mañana.', cocina: 'Tal cual, con la piel blanca (tiene fibra).' },
    { id: 'kiwi', n: 'Kiwi', e: '🥝', kw: ['kiwi'], temp: T(10, 11, 0, 1, 2, 3), destaca: ['Vitamina C', 'Tránsito'],
      col: 'Mucha vitamina C y fibra. Dos kiwis al día se han estudiado para mejorar el tránsito intestinal.', combina: 'Con yogur natural y avena.', cocina: 'Partido por la mitad y con cuchara.' },
    { id: 'manzana', n: 'Manzana', e: '🍎', kw: ['manzana'], temp: T(7, 8, 9, 10, 11, 0, 1), destaca: ['Pectina', 'Saciante'],
      col: 'Su pectina es fibra soluble de la que baja el LDL. Está sobre todo en la piel y junto a ella.', combina: 'Asada con canela, rallada en la avena o con lombarda.', cocina: 'Con piel, bien lavada. Asada es un postre perfecto.' },
    { id: 'pera', n: 'Pera', e: '🍐', kw: ['pera'], temp: T(6, 7, 8, 9, 10), destaca: ['Fibra', 'Saciante'],
      col: 'De las frutas con más fibra, sobre todo con piel.', combina: 'Con nueces y canónigos en ensalada.', cocina: 'Con piel, o asada con canela.' },
    { id: 'platano', n: 'Plátano', e: '🍌', kw: ['platano', 'banana'], temp: TODO, destaca: ['Potasio', 'Energía'],
      col: 'Potasio para la tensión. Cuanto más maduro, más azúcar: mejor algo verde.', combina: 'Antes de caminar o de la Forja, o en las tortitas de avena.', cocina: 'Tal cual, o chafado para endulzar la avena sin azúcar.' },
    { id: 'uva', n: 'Uva', e: '🍇', kw: ['uva'], temp: T(7, 8, 9), destaca: ['Polifenoles'],
      col: 'Su piel tiene polifenoles. Tiene bastante azúcar: un racimo pequeño es una ración.', combina: 'Con queso fresco y nueces.', cocina: 'Lavadas, tal cual.' },
    { id: 'fresa', n: 'Fresa', e: '🍓', kw: ['fresa', 'freson'], temp: T(1, 2, 3, 4, 5), destaca: ['Vitamina C', 'Poco azúcar'],
      col: 'Tanta vitamina C como la naranja y poco azúcar. Las de Huelva están en su mejor momento en primavera.', combina: 'Con yogur natural y avena, o en ensalada con espinacas.', cocina: 'Lavadas justo antes de comerlas.' },
    { id: 'cereza', n: 'Cereza', e: '🍒', kw: ['cereza', 'picota'], temp: T(4, 5, 6), destaca: ['Antocianinas'],
      col: 'Su color rojo oscuro son antocianinas, antioxidantes.', combina: 'Sola, de postre o de picoteo.', cocina: 'Tal cual. Las picotas del Jerte, en junio.' },
    { id: 'melocoton', n: 'Melocotón y nectarina', e: '🍑', kw: ['melocoton', 'nectarina', 'paraguayo'], temp: T(5, 6, 7, 8), destaca: ['Fibra', 'Ligero'],
      col: 'Ligeros, con fibra y betacaroteno.', combina: 'Asados con yogur, o en ensalada con rúcula.', cocina: 'Con piel. A la plancha están buenísimos.' },
    { id: 'albaricoque', n: 'Albaricoque', e: '🟠', kw: ['albaricoque'], temp: T(4, 5, 6), destaca: ['Betacaroteno'],
      col: 'Uno de los más ricos en betacaroteno.', combina: 'Con yogur o en la avena.', cocina: 'Tal cual.' },
    { id: 'ciruela', n: 'Ciruela', e: '🟣', kw: ['ciruela'], temp: T(5, 6, 7, 8), destaca: ['Fibra', 'Tránsito'],
      col: 'Fibra y sorbitol, que ayudan al tránsito.', combina: 'Sola o en ensalada.', cocina: 'Tal cual. Las pasas de ciruela, en pocas cantidades.' },
    { id: 'sandia', n: 'Sandía', e: '🍉', kw: ['sandia'], temp: T(5, 6, 7, 8), destaca: ['Agua', 'Licopeno'],
      col: 'Casi todo agua, con licopeno como el tomate.', combina: 'Con menta, o en gazpacho.', cocina: 'Fría y en dados.' },
    { id: 'melon', n: 'Melón', e: '🍈', kw: ['melon'], temp: T(5, 6, 7, 8), destaca: ['Agua', 'Potasio'],
      col: 'Hidratante, con potasio y vitamina C.', combina: 'Mejor solo que con jamón.', cocina: 'Frío y en dados.' },
    { id: 'higo', n: 'Higo', e: '🫐', kw: ['higo', 'breva'], temp: T(5, 7, 8), destaca: ['Fibra', 'Calcio'],
      col: 'Mucha fibra y algo de calcio. También bastante azúcar: dos o tres son una ración.', combina: 'Con queso fresco y nueces.', cocina: 'Tal cual o asados.' },
    { id: 'granada', n: 'Granada', e: '🔴', kw: ['granada'], temp: T(8, 9, 10, 11), destaca: ['Polifenoles'],
      col: 'Muy rica en polifenoles. Una gran forma de dar color a una ensalada.', combina: 'Sobre ensaladas, hummus o yogur.', cocina: 'Desgránala golpeando la media granada boca abajo con una cuchara.' },
    { id: 'caqui', n: 'Caqui', e: '🟠', kw: ['caqui', 'kaki', 'persimon'], temp: T(9, 10, 11), destaca: ['Fibra', 'Betacaroteno'],
      col: 'Fibra soluble y betacaroteno. La Ribera del Xúquer es su tierra.', combina: 'En dados con yogur, o en ensalada.', cocina: 'El de tipo persimon se come duro, como una manzana.' },
    { id: 'limon', n: 'Limón', e: '🍋', kw: [], temp: TODO, destaca: ['Vitamina C', 'Sabor sin sal'],
      col: 'Sirve para salar menos: su acidez realza el sabor. Su vitamina C ayuda a absorber el hierro vegetal.', combina: 'En el aliño de las legumbres y del pescado.', cocina: 'Zumo y ralladura en aliños, adobos y agua.' },
    { id: 'aguacate', n: 'Aguacate', e: '🥑', kw: ['aguacate', 'guacamole'], temp: T(9, 10, 11, 0, 1, 2, 3, 4), destaca: ['Grasa buena', 'Fibra'],
      col: 'Su grasa es monoinsaturada, como la del AOVE, y tiene fibra. Usado en lugar de mantequilla o embutido, ayuda al colesterol.', combina: 'En la tostada con tomate, o con legumbres en ensalada.', cocina: 'Medio aguacate es una buena ración: es calórico.' },
    { id: 'pina', n: 'Piña', e: '🍍', kw: ['pina'], temp: TODO, destaca: ['Vitamina C'],
      col: 'Vitamina C y fibra. La famosa bromelina no quema grasa: es solo una fruta rica.', combina: 'A la plancha con pollo, o en dados de postre.', cocina: 'Natural mejor que en almíbar.' },
    { id: 'frutosRojos', n: 'Frutos rojos', e: '🫐', kw: ['arandano', 'frambuesa', 'mora', 'frutos rojos', 'frutos del bosque'], temp: T(2, 3, 4, 5), destaca: ['Antocianinas', 'Poco azúcar'],
      col: 'Mucha fibra, poco azúcar y antocianinas. Congelados conservan casi todo.', combina: 'Con yogur natural y avena.', cocina: 'La bolsa congelada de Mercadona o Consum es perfecta para la avena.' },
    { id: 'chirimoya', n: 'Chirimoya', e: '🍏', kw: ['chirimoya'], temp: T(8, 9, 10, 11, 0), destaca: ['Fibra', 'Vitamina C'],
      col: 'Fibra y vitamina C. Es dulce y algo calórica: media es una ración.', combina: 'Sola, con cuchara.', cocina: 'Madura cuando cede un poco al apretarla.' },
    { id: 'nispero', n: 'Níspero', e: '🟡', kw: ['nispero'], temp: T(3, 4, 5), destaca: ['Fibra', 'Betacaroteno'],
      col: 'Fibra y betacaroteno, la fruta que abre la primavera.', combina: 'Solo o en ensalada.', cocina: 'Pelado, quitando las semillas.' },
    { id: 'pomelo', n: 'Pomelo', e: '🍊', kw: ['pomelo'], temp: T(10, 11, 0, 1, 2, 3), destaca: ['Vitamina C', '⚠️ Ojo con la pastilla'],
      col: '¡Atención! El pomelo interactúa con algunas estatinas (simvastatina y atorvastatina) y puede subir su nivel en sangre. Si tomas una de ellas, pregunta a tu médico o farmacéutico antes de tomarlo.', combina: 'Si te lo permiten, en ensalada con aguacate.', cocina: 'En gajos.' }
  ];

  const norm = LS.norm;
  LS.GRUPOS.fruta = { n: 'Fruta', e: '🍎', meta: 7, txt: '2-3 piezas al día', kw: LS.FRUTAS.flatMap(f => f.kw) };
  const rx = {};
  const match = (t, kw) => kw.some(k => { if (!rx[k]) rx[k] = new RegExp('(^|[^a-z])' + k.replace(/ /g, '\\s+') + '(s|es)?($|[^a-z])'); return rx[k].test(t); });
  const base = LS.analizarDia;
  const memo = new Map();
  LS.analizarDia = function (platos) {
    const key = Object.values(platos || {}).join(' · ');
    const hit = memo.get(key); if (hit) return hit;
    const r = base(platos), t = norm(key);
    r.frutas = LS.FRUTAS.filter(f => f.kw.length && match(t, f.kw)).map(f => f.id);
    if (memo.size > 3000) memo.clear();
    memo.set(key, r);
    return r;
  };
  LS.fichaAlimento = id => LS.VERDURAS.find(x => x.id === id) || LS.FRUTAS.find(x => x.id === id);
})();
