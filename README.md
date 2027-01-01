# La Senda 🥾

El viaje de papá, con la Compañía: Lucía, Mar y Lorena.

Una web instalable (PWA) que funciona en el Android y en el ordenador. Sin Firebase funciona en **modo prueba** (los datos se quedan en cada dispositivo). Con Firebase, los datos se comparten entre tu móvil, el móvil de Lorena y el ordenador de casa.

## Qué hay dentro

| Quién | Qué ve |
| --- | --- |
| 🥾 Papá (Caminante) | Lectura del día (59 píldoras), «Tu informe de hoy» con datos personales, misiones diarias, jefe semanal, racha, 493 logros en 37 familias y 5 rutas (El viaje del Anillo, Paseo por el Sistema Solar, Odisea Esperanza, La Senda del Portador, Camino de Santiago) con 130 curiosidades que se desbloquean caminando, y un paisaje ilustrado distinto en cada parada (23 biomas: comarca, bosques, ciénagas, cumbres nevadas, minas, tierras de ceniza, espacio, nave…). Hoy (sin cerveza, km, Forja, comida y platos, espalda, medidas privadas), Viaje con mapa, Forja con 7 sesiones, plan semanal y 35 ejercicios con figura animada, Cocina (recetario de 47 recetas con productos de supermercado, explicación de por qué sienta bien cada combinación, favoritas, sugerencias «Para ti», modo cocinar con todos los pasos a la vista y compra por pasillos; batch cooking de domingo con 44 planes (de temporada, pescado, colesterol, sin carne, cocinas del mundo, en familia…) y 82 elaboraciones con productos de Mercadona y Consum, creador «Crea tu batch», orden de cocina automático y botón para añadir todo a la lista de la compra; lista de la compra unificada (recetas + batch + a mano, por pasillos, copiable a WhatsApp); verduras y fruta de temporada en color; diccionario de 36 términos enlazados en toda la app; tu semana en verduras, legumbres, pescado y procesados; colección y fichas de 26 verduras; Escuela del colesterol con 10 lecciones; recetas y lista de la compra), Cofre de sorpresas |
| 🦄 Lucía · 🐬 Mar (Exploradoras) | Cómo va papá, sellar su día, crear pegatinas, dibujos, mensajes, notas de voz, fotos, canciones, medallas, retos y rutas |
| 🛡️ Lorena (Guardiana) | Revisa y aprueba medallas, rutas, retos, fotos y canciones; también puede crear y sellar; puede cambiar su clave |

Lucía y Mar entran sin clave. Lorena tiene una clave de 4 números: la inventa la primera vez que toca su perfil y, si la olvida, papá puede borrarla en ⚙️ Ajustes.

## Probarla ya en tu ordenador

Abre una terminal en esta carpeta y ejecuta:

```bash
python3 -m http.server 8000
```

y entra en http://localhost:8000. En ⚙️ Ajustes → «Cargar datos de ejemplo» puedes ver cómo queda con datos.

## Ponerla en marcha de verdad (unos 20 minutos)

### 1. Firebase

1. Entra en https://console.firebase.google.com y crea un proyecto (por ejemplo `la-senda`). Google Analytics no hace falta.
2. **Authentication** → Empezar → activa **Google** y **Correo electrónico/contraseña**.
   - En la pestaña *Users* crea la **cuenta familiar** (un correo y contraseña) para el móvil de Lorena y el ordenador de casa.
3. **Firestore Database** → Crear base de datos → modo producción → ubicación `europe-west` (por ejemplo `eur3`).
4. En **Firestore → Reglas**, pega el contenido de `firestore.rules`, cambia los dos correos por el tuyo y el de la cuenta familiar, y pulsa **Publicar**.
5. **Configuración del proyecto** (⚙️) → *Tus apps* → icono web `</>` → registra la app → copia el objeto `firebaseConfig` y pégalo en `firebase-config.js`.

### 2. GitHub Pages

1. Crea un repositorio en GitHub (puede ser privado si tienes plan que lo permita; si no, público: la seguridad la ponen las reglas de Firestore, no el código).
2. Sube todos estos archivos a la raíz del repositorio.
3. *Settings* → *Pages* → *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
4. En unos minutos tendrás la web en `https://TU_USUARIO.github.io/NOMBRE_REPO/`.
5. Vuelve a Firebase → **Authentication → Configuración → Dominios autorizados** y añade `TU_USUARIO.github.io`.

### 3. Instalar en los móviles

- Abre la web en Chrome del Android → menú ⋮ → **Añadir a pantalla de inicio** / **Instalar aplicación**.
- Tú entras con tu Google; en el móvil de Lorena y en el ordenador se entra con la cuenta familiar.

## Cómo se cuentan los kilómetros

Km del día = pasos del móvil × largo del paso (0,72 m por defecto, ajustable) + km de la cinta si no llevabas el móvil encima. Los pasos se leen en Google Fit o Samsung Health; la lectura automática llegará en la fase 3 con una app Android.

## Puntos (XP)

| Qué | XP |
| --- | --- |
| Cada km | 10 |
| Sesiones de la Forja | 25 a 60 según la sesión |
| Cada casilla de comida (5 de 5: +25 extra) | 5 |
| Día sin cerveza | 20 |
| Sello Épico / Bien / Ánimo | 30 / 15 / 10 |
| Medalla de la Compañía | 50 |
| Reto conseguido | 40 |
| Cualquier otra sorpresa recibida | 5 |

## Notas

- Las fotos, dibujos y notas de voz se guardan comprimidos dentro de Firestore (sin Cloud Storage, que ya no es gratuito). Una nota de voz dura como máximo 30 segundos.
- Cuando cambies archivos, sube el número de `VERSION` en `sw.js` para que los móviles cojan la versión nueva.
- ⚙️ Ajustes → «Descargar copia» guarda una copia de seguridad en JSON.


## Novedades v9
- **Hoy**: pestañas «Retos del día» y «Retos de la semana», cada una con su informe; «Comer bien» orientado al colesterol con un reto de comida diario (y novedades de vez en cuando); lectura del día.
- **Lecturas**: 101 lecturas y 18 documentos de referencia (OMS, AESAN, ACSM 2026, Cochrane, guía europea de dislipemias 2025, PREDIMED…) resumidos en Cocina → Aprende.
- **Viaje**: cómputo global arriba, botones de Otras aventuras, Logros y Personaje; ubicación con pestañas (Historia, Pergaminos, Lo que viene); jefe y compañeros; Mapa y Diario como pestañas; logros en forma de colecciones con medallas.
- **Forja**: tu semana con control y «gremios» por tipo de ejercicio, espalda y medidas, «Hoy te toca» con los ejercicios en orden, y botones para Sesiones y Biblioteca.
- **Cocina**: Mi semana primero, con metas de la AESAN, lo que te falta y recetas para completarlo; Verduras (31) y Frutas (24) con fichas coloreadas por temporada.

## Novedades v10
- Tres disciplinas con nivel, títulos, XP y logros propios: 🗺️ Viaje, 💪 Forja y 🥗 Cocina (que incluye la sobriedad). En Hoy, nivel global con los tres marcadores.
- Cada XP va a su disciplina: km y jefes a Viaje; sesiones, espalda y fuerza a Forja; comida, recetas, batch y días sin cerveza a Cocina; lecturas según su tema.
- 9 colecciones de logros nuevas (series, semanas y minutos de fuerza, días de Forja, Botón de 10 minutos, gremios, frutas, retos de comida y retos semanales).

## Novedades v12 · estilo «Cuaderno de aventuras»
- Pergamino, tinta y lacre en toda la app, también en el Rincón de Lucía y Mar.
- Tipografías Cardo y Crimson Text incluidas en `fonts/` (licencia SIL Open Font License), funcionan sin conexión.
- Iconos propios en `js/iconos.js`, siluetas de tinta en estilo juego de rol. Sustituyen a los emojis en navegación, títulos, pestañas y botones; la comida mantiene sus emojis. Se pueden cambiar por los de game-icons.net (CC BY 3.0) usando los mismos nombres.
- Color por disciplina: verde Viaje, lacre Forja, ocre Cocina. La tarjeta principal de cada pestaña lleva marco doble y cinta.
- En PC (más de 1.000 px): menú lateral y contenido en dos columnas.
- Icono de la app nuevo: sello de lacre con una bota.

## Novedades v14 · Taller de pegatinas y Forja de medallas
- **Taller de pegatinas por capas** (`js/taller.js`): dibujo (35, en Mazmorra, Aventura, Bestiario, Despensa, Bosque y Cielo), forma troquelada, color de acuarela, accesorio (corona, gorro de mago, gafas de sabio, monóculo, casco vikingo, capa, espada…), palabra en cinta de lacre y acabado (papel, barniz, polvo de hada, mithril). Botón «Sorpréndeme».
- **Piezas que se desbloquean** con lo que consigue papá: troll (primer jefe), castillo, cohete (nivel 5), planeta (50 logros), dragón (100 km), corona, espada, capa.
- **Estilo cuaderno**: todo pasa por el mismo trazo de tinta y paleta de acuarela sobre pergamino; las pegatinas y medallas antiguas se redibujan solas con el nuevo estilo.
- **Forja de medallas**: forma (redonda, estrella, escudo, hexágono, con alas, corazón), metal (bronce, plata, oro, mithril), cinta de dos colores, símbolo grabado y nombre grabado en el canto.
- **Medallas con condición**: «se la doy ya» o que papá la gane (km, días sin cerveza, sesiones de Forja, fruta, verdura, legumbre, pescado, 7.000 pasos, días 5/5, lecturas). Cuenta desde el día en que se forja. +50 XP solo al ganarla, con **ceremonia**.
- **Cofre**: «Medallas en juego» con su barra, **Vitrina de la Compañía** en baldas y **Álbum de pegatinas** por meses. Las niñas también ven la vitrina y el álbum en su inicio.

## Novedades v15 · Misiones y Taller de arte
- **Retos como cartas de misión**, con símbolo grabado, dificultad (1 a 3 espadas: +40/+60/+80 XP), plazo y premio opcional («Te forjo una medalla», «Elijo yo la peli»…).
- **Tres clases de reto**:
  - *Se mide solo*: km, pasos, fruta, verdura, legumbre, pescado, Forja, días sin cerveza, lecturas o días 5/5. La app lo comprueba sola dentro del plazo.
  - *Reto loco*: papá dice «¡hecho!» y la niña que lo mandó pone el sello.
  - *En familia*: una misión para hacer todos juntos, que también se cierra con el sello de quien la mandó.
- **28 ideas para tocar** sin tener que escribir, y un **dado de retos**.
- **Sin castigo**: si el plazo vence, el reto «se escapa» y se puede intentar otra vez.
- **Carta sellada** cuando se cumple un reto, con recordatorio del premio.
- **Retos en el Cofre**: sección «Misiones de la Compañía».
- **Taller de arte** (`js/arte.js`), con tres puertas:
  - *Colorear lámina*: 35 láminas y bote de relleno que respeta la tinta.
  - *Montar una escena*: 7 fondos y personajes para arrastrar, agrandar, girar y voltear, entre ellos papá, mamá, Lucía y Mar.
  - *Dibujo libre*: trazo suavizado, espejo, lápiz, rotulador, acuarela, arcoíris, purpurina, sellos, bote, goma y papel pergamino.
  - En los tres modos se puede deshacer y rehacer.
- **2 obras por semana** para Lucía y Mar, guardadas comprimidas en WebP de unos 40 KB.
- **Galería de la Compañía** en el Cofre: cada obra en su marco y con su título, sin agrupar por autora.
- **Corrección**: se ve el icono en los botones verdes, que antes desaparecía.

## Novedades v16 · El camino a plumilla
- **Crónicas del camino** (`js/cronica.js`), escritas por **Tobías Hojarrasca**, un cronista hobbit inventado para la app.
  - 73 notas ligadas a los km del tramo Bolsón Cerrado → Rivendel, más 30 notas «de alforja» para los días sin novedad.
  - Temas: el camino, lugares, pueblos, historias antiguas, palabras élficas, bestiario, la vida de Tolkien, cocina enlazada con el Recetario, y «Tú y Frodo», que compara tus días con los suyos.
  - Todo está escrito con palabras propias, sin copiar texto de los libros, y con los nombres de la traducción de Minotauro.
  - +3 XP de Viaje por nota leída.
  - Tobías deja cada día un comentario sobre tu progreso.
- **Escenas redibujadas** en tinta y acuarela para las 12 primeras paradas, con papá en versión mona.
- **Mapa a plumilla de Eriador**: ríos, bosques, túmulos, colinas y Montañas Nubladas, con lo no explorado velado, deslizable y centrado en tu posición.
- **Tira del tramo**: los lugares entre parada y parada, con papá caminando y Lucía y Mar detrás.
- **Jefes ilustrados**: troll, huargo, araña, demonio de fuego, el Ojo y dragón.
- **Pasaporte**: un sello de tinta con nombre y fecha por cada lugar alcanzado.
- **Tobías** también está disponible como pegatina y como personaje de escena.

## Novedades v17 · De Rivendel al Puente de Khazad-dûm
- **Crónica, segundo tramo** (km 736–1255): 49 notas nuevas de Tobías.
  - El Concilio de Elrond y la Compañía de los Nueve.
  - Andúril, Legolas y Gimli, Arwen, los crebain.
  - Acebeda y los herreros de Eregion, la tormenta de Caradhras y los huargos.
  - Las Puertas de Durin y el ithildin, el Guardián del Agua, Bill el poney.
  - Khazad-dûm, Durin, la tumba de Balin y el Puente.
- **«Tú y Frodo» cuenta desde Rivendel**, con las fechas de los apéndices: 25 dic, 8 ene, 11-12 ene, 13 ene y 15 ene.
- **10 notas de alforja nuevas**: las Cartas de Papá Noel, Roverandom, el mapa de Christopher, Rayner Unwin, los nombres de Gandalf y Saruman, entre otras.
- **Mapa a plumilla ampliado al sur**: Acebeda con acebos y ruinas, Caradhras, el lago de la Puerta, Khazad-dûm y el camino hacia Lothlórien.
- **5 escenas nuevas**: Acebeda, Caradhras, las Puertas de Durin, Moria y el Puente.

## Novedades v18 · Forja 2: rodilla, gomas y Campaña
Pensada para protrusión lumbar, menisco degenerativo en la rodilla derecha y sobrepeso: sin impactos, sin sentadilla profunda, sin arrodillarse sin cojín y sin flexión lumbar cargada.
- **Estado de la armadura**: dolor de rodilla y espalda de 0 a 10 con semáforo (0-2 verde, 3-5 ámbar, 6+ rojo).
  - En ámbar, la sesión cambia los ejercicios que más cargan esa zona y se hace en versión suave.
  - En rojo, se propone una sesión de rescate (de rodilla o de espalda).
- **La Campaña**: 12 semanas en tres actos (Cimientos, Las gomas, El temple), con una semana de descarga cada cuatro y temporadas que se repiten.
- **Sesiones nuevas**: Taller de la rodilla, Fuerza con gomas, Rescate de rodilla y Rescate de espalda. Las de siempre están revisadas.
- **21 ejercicios nuevos**:
  - Rodilla: cuádriceps con toalla, extensión sobre rollo, elevación de pierna recta, extensión sentado, rodilla atrás con goma, elevación lateral, equilibrio.
  - Piernas: silla alta, sentarse lento, sentadilla alta en pared.
  - Gomas: remo, press, jalón, curl, puente con goma.
  - Otros: flexiones en encimera, bird-dog de pie, descanso con piernas en la silla, esfinge, extensión de pie, balanceo de rodillas, flexor de pie, marcha sentado.
- **Banderas de seguridad** en todos los ejercicios (rodilla y espalda: ok, cuidado o evitar) y un **arco de la rodilla** en las figuras: verde hasta donde se dobla, rojo lo que no conviene.
- **Árbol de talentos**: seis ramas (rodilla, piernas, cadera, empuje, tirón y núcleo). Las sesiones usan tu nivel. Para subir hacen falta 3 sesiones sin días en rojo; también se puede bajar.
- **Hoja de personaje y Prueba del Gremio** cada 4 semanas: silla en 30 s, plancha lateral, flexiones en pared, equilibrio y marcha de 2 min. +60 XP.
- **Hechizos de bolsillo**: 6 mini rutinas para repartir por el día, +5 XP cada una (máximo 6 al día).
- **Voz** que anuncia cada ejercicio y la cuenta atrás (Web Speech, sin internet).
- **Informe para el fisio** imprimible, siempre opcional.
- **7 lecturas nuevas con fuentes**: Kise 2016 (BMJ), OMS 2020, Lopes 2019, Binmahfoz 2025 y el protocolo de Mass General Brigham.
- **Figuras redibujadas** en tinta del cuaderno.

## Novedades v19 · La Forja a tu manera
- **Versiones que rotan**: cada sesión tiene versiones A, B y C. Los huecos del árbol alternan tu nivel con el anterior, los ejercicios fijos tienen alternativas equivalentes y cambian cada semana.
- **4 sesiones nuevas**: Ronda de la terraza, Circuito cinta y gomas, Exprés de 7 minutos y Asalto al jefe. El Asalto le quita 40 de vida extra al jefe del Viaje.
- **Duración** corta, normal o larga (con 2.ª vuelta) para cualquier sesión.
- **Ajustar antes de empezar**: cambiar un ejercicio (con sugerencias seguras, tus estrellas primero), quitarlo, reordenarlo o añadir otros, y guardar el resultado como sesión propia.
- **«Hoy prefiero…»**: eliges otra sesión para hoy y la Campaña se recoloca. Si ya hiciste la del día durante la semana, te propone la siguiente pendiente y muestra lo que te queda.
- **Sesiones propias**: un taller para crearlas, editarlas y borrarlas. Cuentan igual para XP, gremios, misiones y jefes, y la armadura también las adapta.
- **Avisos, nunca bloqueos**: si eliges algo marcado «evitar», la app te lo explica y decides tú.
- **Actividades estrella** (★), con motivo: «me aprovecha», «noto que avanzo» o «me sienta bien».
  - Se marcan desde el Grimorio, durante la sesión o al terminarla.
  - Salen más a menudo en las versiones que rotan y aparecen primero al cambiar un ejercicio.
  - Forman tu «Sesión de mis estrellas» y tienen su lista en la Hoja de personaje.
- **Misiones de la Forja**: 3 por semana, +40 XP cada una. Por ejemplo: fuerza, rodilla, hechizos, armadura, un ejercicio nuevo, tus sesiones, el jefe o tus estrellas.
- Las sesiones guardan qué ejercicios se hicieron, para las misiones y para el informe.

## Novedades v20 · Cocina en cuaderno

- **Cabecera limpia**: fuera la tira de temporada (ya vive en Huerto). Las 6 subpestañas caben en una fila deslizable y la lista de la compra es un icono.
- **Mi plato** (nueva): raciones sin calorías con la medida más cómoda en cada caso: la proteína por **peso** (130-150 g de ave, 150-175 g de pescado), el arroz y la pasta a **puñados**, el aceite con **cuchara** y la verdura sin medir. Tienen como base las raciones de la AESAN 2022 y la guía de raciones con la mano. Incluye la proteína del día (con ejemplos en gramos), consejos para bajar poco a poco y medidas privadas: cintura/altura según NICE (meta < 90 cm), hitos del −5 % y −10 % y una zona de peso orientativa.
- **Semana → La Cartera**: un solo marcador con las piezas que bajan el colesterol (avena, legumbre, frutos secos y soja, según la dieta Portfolio) y el resto del plato. Las sugerencias ahora son una receta por consejo.
- **Recetario compacto**: viñetas acuareladas en lugar de bloques de color, listas por momento del día que se pliegan, filtros en una fila y «Para ti» limitado a 3. La página pasa de unos 6.200 px a unos 2.900 px.
- **Ficha de receta**: un bloque «Tu ración» con lo que lleva cada plato y consejos para completarlo, y un bloque «Mientras cocinas» con **42 saberes** con fuente. En el modo paso a paso, cada paso trae un saber nuevo. La colección se ve en la Escuela.
- **Batch en 4 pasos**: Plan → Compra (por pasillos) → Domingo → Táperes, con un calendario de nevera y congelador. El arroz y la pasta se cuecen al momento y hay reglas nuevas de conservación.
- **Escuela compacta**: lecciones en casillas y 5 lecciones nuevas (la Cartera, el café y el filtro, raciones con peso y mano, el huevo y el colesterol, cocer y enfriar). La biblioteca queda plegable y filtrada a comida.
- **Saberes por sección**: los documentos y lecturas de caminar, sueño y hábitos están en **Viaje → Saberes**, y los de músculo, espalda y rodilla en **Forja → Saberes**.
- **14 referencias nuevas**:
  - legumbres y LDL (CMAJ 2014)
  - betaglucano de avena (EFSA)
  - colesterol dietético (AHA)
  - sal (OMS)
  - café sin filtrar
  - tomate y aceite (licopeno)
  - sofrito
  - polifenoles del aceite de oliva
  - arroz enfriado
  - batch cooking y seguridad
  - cintura/altura (NICE)
  - raciones con la mano
  - pérdida del 5-10 % (Look AHEAD)
  - proteína al perder peso
- **Supermercado**: revisados los 193 ingredientes. Tres nombres ajustados a lo que hay en Mercadona y Consum (cuscús, leche de coco, salsa de soja).

## Novedades v21 · Más compacto

- **Viaje**: «Otras aventuras» pasa a la cabecera de la ruta y los accesos (Logros, Personaje, Pasaporte, Crónicas, Saberes) caben en una sola línea. La zona en la que estás queda más arriba.
- **Forja**:
  - El nuevo orden es Campaña → accesos en una línea → Misiones → Estado de la armadura → Hoy te toca → Hechizos.
  - El informe para el fisio está ahora dentro de la armadura.
  - Los hechizos de bolsillo se suman con un toque y se quitan con el botón −.
- **Cocina**: las subpestañas son solapas de cuaderno rectangulares y caben todas en una línea, junto con la lista de la compra.

## Novedades v22

- **Recetario**: los 8 filtros (Todas, Favoritas, Sin probar, ≤ 15 min, Legumbre, Pescado, Verdura, Cenas) quedan en una cuadrícula de 4×2 que cabe en el móvil sin desplazarse hacia el lado. Los momentos del día ya se separan en las secciones plegables.
- **Batch**: «Elegir otro batch cooking» está justo debajo del plan seleccionado, plegado, en todos los pasos. Al elegir un plan se vuelve a plegar.

## Novedades v23 · Pestaña Nutrición (fase 1)

- **Nueva pestaña 🧪 Nutrición**, entre Cocina y Cofre. Comparte el nivel de Cocina.
- **Datos reales de alimentos:** `js/alimentos.js` contiene 111 alimentos de las recetas y del Huerto, con 30 nutrientes por 100 g sacados de la **tabla Ciqual 2020** (Anses), en datos abiertos. Se genera con `tools/build_alimentos.py`, que necesita el Excel de Ciqual.
  - Si Ciqual no daba las kcal, se calculan con los factores del Reglamento UE 1169/2011 y se marcan como calculadas.
  - Los nutrientes que faltaban se completan con una variante equivalente del mismo alimento, y queda registrado cuáles.
  - Se han excluido valores atípicos sin confirmar: la vitamina D, el potasio y el magnesio del jurel, y el calcio de las gambas.
- **🛡️ Escudo semanal:** una cesta de 7 cosas para músculo, tendones y menisco, columna, hueso e inflamación. Se llena sola con lo que apuntas en Hoy:
  1. Pescado azul.
  2. Lácteos.
  3. Vitamina C.
  4. Hoja verde.
  5. Legumbre.
  6. Frutos secos.
  7. Paseo al sol.

  Cada cosa tiene sugerencias de compra con el % que cubre una ración y un botón para añadir a la lista. Se puede marcar «lo tengo en casa». Debajo, **5 zonas del cuerpo** con las mejores fuentes de cada nutriente según Ciqual y las cantidades de referencia de la EFSA. Cada zona dice primero lo que más pesa, que casi nunca es la comida: la carga, la fuerza y el peso.
- **🧩 Sinergias con nivel de evidencia:** 26 sinergias, cada una con una etiqueta:
  - ❤️ beneficio demostrado
  - 🔓 se absorbe mejor
  - 🧩 se complementan
  - 🔥 se conserva mejor
  - 🔬 en investigación
  - ⚠️ se estorban
  - 🚫 mito

  Las nuevas son:
  - lino triturado
  - remojo de legumbres
  - vitamina D + calcio
  - gelatina + vitamina C (en investigación)
  - café con lentejas
  - calcio de las espinacas
  - pomelo + estatinas
  - 3 mitos

  Las recetas muestran la etiqueta de cada sinergia y enlazan a la pestaña.
- **Enlaces desde Cocina:** la Cartera de la semana lleva al escudo y cada receta lleva a las sinergias.
- **6 referencias nuevas:** Ciqual, valores de referencia de la EFSA, gelatina y colágeno (Shaw 2017), lino (Austria 2008), vitamina C y lesiones, e interacciones de las estatinas (Osakidetza).

## Novedades v24 · Nutrición fase 2: de la información a la cocina

- **Perfil de cada receta:** cada ingrediente se empareja con su alimento de la tabla y su cantidad se pasa a gramos («1 bote (400 g)» son unos 240 g escurridos, «2 dientes» son 10 g…). Con eso se calcula lo que aporta cada plato, sin contar lo que se pierde al cocinar. Solo 6 ingredientes de 47 recetas se quedan sin dato: edamame, maíz, pasas, menestra, verduras para wok y queso rallado.
- **🧭 El camino** (en el Escudo): tres hábitos que llenan seis de las siete franjas.
  1. Un desayuno escudo, con lácteo, vitamina C y frutos secos, usando tus recetas de desayuno.
  2. El batch del domingo: muestra cuánto pescado azul, legumbre y hoja verde trae tu plan, y si no llega, propone planes de temporada que lo llenan, con el botón «Usar».
  3. Un paseo de día.
- **Recetas en cada parte de la cesta y en cada zona:** «Recetas que lo cubren» y «Recetas que más te dan».
- **🎯 Potenciar** (solapa nueva): eliges un nutriente y salen las 8 recetas y los 8 alimentos que más aportan por plato, más consejos y sinergias para aprovecharlo.
- **🥫 Alimentos** (solapa nueva): las 111 fichas, con buscador y categorías. Cada ficha tiene:
  - kcal solo informativas, que nunca se suman;
  - lo que más aporta por ración;
  - la composición por 100 g y por ración;
  - las vitaminas y minerales;
  - cómo trabajarlo: preparación, combinación y qué evitar;
  - las sinergias con su evidencia;
  - las recetas donde aparece;
  - los avisos: pomelo con estatinas, mercurio del atún, oxalato de las espinacas…;
  - la fila exacta de Ciqual de la que salen los datos.
- **En cada receta, «🛡️ Lo que te da este plato»:** qué franjas del escudo llena, las barras de nutrientes y los ingredientes con enlace a su ficha.
- Las pipas y semillas cuentan como frutos secos.

## Novedades v87 · Forja, tanda 13 (suelo)
- Láminas nuevas del herrero: plancha lateral en la pared, puente con los pies en la pared, dead bug empujando la pared, ángel en el suelo, cojín entre las rodillas, curl de talón boca abajo y patada atrás boca abajo (72 láminas).

## Novedades v86 · Forja, tanda 12 (cardio suave)
- Láminas nuevas del herrero: marcha en el sitio, rodillas arriba con brazos, talones al glúteo, boxeo al aire, escalador en pared, paso atrás con brazos, puñetazos al techo y equilibrio en línea (65 láminas).

## Novedades v85 · Forja, tanda 11 (pared)
- Láminas nuevas del herrero: bird-dog de pie, talón al culo de pie, patada atrás de pie, rodilla contra la pared, empujar la pared, flexiones en la pared con codos pegados, brazos en Y en la pared y ángel en la pared (57 láminas).

## Novedades v84 · Forja, tanda 10
- Láminas nuevas del herrero: flexiones en el banco, paseo con bolsa, remo apoyado, press Pallof, nadador, puente a una pierna, deslizar el talón y basculación de pelvis (49 ejercicios con lámina).

## Novedades v83 · Forja, tanda 9
- Láminas nuevas del herrero: plancha, plancha lateral sobre rodillas, curl-up de McGill, rodillas al pecho, isquios con toalla, flexor de cadera, gemelo en la pared y puente con marcha (41 ejercicios con lámina).
- Los ejercicios tumbados usan viñetas apaisadas («ancha»), que se ven enteras en la ficha, en la sesión y en el «Así no».

## Novedades v82
- En **Crear**, debajo de «¿A quién se lo mandas?», las niñas tienen ahora un botón por cada invitado (abuela Teresa, tía Arancha…) para escribirle una carta. La carta va por el buzón.

## Novedades v81 · Buzón de cartas
- **Buzón** para Lucía y Mar, la tía Tania y los invitados (abuela Teresa, tía Arancha…). Cartas de solo texto, con hasta 3 sellos y P. D.; no lleva fotos ni audios.
- Se cargan las cartas de los **últimos 15 días**. Las que alguien marca con ★ pasan a la pestaña **Favoritas** (20 por persona) y no se borran.
- El móvil de casa borra una vez al día las cartas de más de 15 días que nadie tiene en favoritas.
- Las niñas escriben desde su rincón a la tía Tania y a los invitados; Tania y los invitados escriben a Lucía, a Mar o a las dos. Cada carta tiene botón «Contestar».
- En Ajustes › Invitados se pone el nombre con el que firma cada invitado (p. ej. «Abuela Teresa»).
- **Hay que publicar las reglas nuevas** (`firestore.rules`) en la consola de Firebase.

## Novedades v80

- **Las imágenes ya no salen rotas («?») al abrir la app justo después de una actualización.**
  - El instalador de la app solo guarda las imágenes que llegan bien.
  - Si una falla, usa la copia guardada en lugar de devolver la página de la app.
  - Además, una imagen que no carga se reintenta sola a los 2 y a los 6 segundos.

## Novedades v79

- **Ocho láminas de pared y goma:** plancha en pared, elevación de talones, curl de bíceps, press de pecho con goma, jalón con goma, puente con goma, bisagra tocando la pared y deslizar por la pared. Ya van 33 ejercicios con lámina.

## Novedades v78

- **Ocho láminas de fuerza:** sentadilla goblet, peso muerto rumano, remo a una mano, press de pecho en el suelo, press de hombros sentado, zancada estática, remo con goma sentado y paseo del granjero. Ya van 25 ejercicios con lámina.

## Novedades v77

- **Ocho láminas de la rodilla y el equilibrio:** cuádriceps con toalla, extensión sobre rollo, elevación de pierna recta, extensión de rodilla sentado, elevación lateral de pierna, equilibrio con apoyo, almeja y subir al escalón. Ya van 17 ejercicios con lámina.

## Novedades v76

- **Dos láminas más:** plancha sobre rodillas y sentadilla isométrica en pared. En los ejercicios que se aguantan, la fase «Aguanta» se queda el doble de tiempo. Ya van 9 ejercicios con lámina.

## Novedades v75

- **Seis láminas de técnica más:** puente de glúteo, bird-dog, bisagra de cadera, dead bug, gato-camello y flexiones contra la pared. Cada una con sus fases, el paso que se ilumina y su «Así no». Ya van 7 ejercicios con lámina.

## Novedades v74

- **Láminas de técnica en la Forja (piloto).** «Sentarse y levantarse de la silla» se ve con el maestro herrero pintado:
  - las tres fases se pasan solas como un folioscopio al ritmo del ejercicio, y el paso que toca se ilumina en la lista;
  - tocar el dibujo lo para, y con ‹ › se pasan las fases a mano;
  - debajo, «Así no», con el error típico y cómo corregirlo.
- Sale en la ficha del ejercicio, en la sesión y en las miniaturas. Los demás ejercicios siguen con su figura de siempre hasta tener lámina (`img/forja/`).

## Novedades v73

- **Lo que escribes en «Tu comida de hoy» ya no se pierde.**
  - Antes solo se guardaba al salir de la casilla. Si escribías y bloqueabas el móvil o cambiabas de app con la casilla abierta, no llegaba a guardarse.
  - Ahora se guarda mientras escribes, y también al bloquear el móvil o salir de la app.
- **Al saltar de una casilla a otra**, la pantalla ya no se redibuja: no se pierde lo que empiezas a escribir ni se cierra el teclado.

## Novedades v72

- **El mapa de la región ya no parpadea en el móvil.**
  - Fuera la inclinación con el giroscopio, que recalculaba la perspectiva del mapa sin parar.
  - El papel del pergamino (pliegues, brillo y vela) se pone a la vez que se dibuja el mapa, no un instante después.
  - El trazo del camino se anima una sola vez; en los refrescos siguientes aparece ya dibujado.
  - La vela de noche ya no titila.
  - Con dos mapas en la misma pantalla (la vista de las niñas), la animación de «pasar hoja» ya no salta en cada refresco.

## Novedades v71

- **Creador renovado, con iconos grabados.**
  - **Pantalla «Crear»:** tarjetas de pergamino con borde cosido. «Mensaje» pasa a llamarse «Carta», va la primera y a todo el ancho, y cada tarjeta dice qué tiene de especial.
  - **Forja de medallas:** 24 símbolos nuevos grabados en el metal (bota, huella, yunque, fuerza, caldero, hoja, manzana, zanahoria, pez, llama, corona, laureles, espadas, sol, luna, mapa, brújula, libro, destellos, montañas, dragón y lechuza). Los pasos y «Cómo se gana» llevan iconos.
  - **Retos:** iconos para los tres tipos (cinta métrica, gorro de bufón y casa), 24 símbolos nuevos y, en la tarjeta del reto, el símbolo en un lacre.
  - **Rutas:** el dibujo se elige entre 16 iconos (castillo, Rivendel, puerta redonda, casa seta, faro, isla, barco…), con la vista previa «Así la verá papá».
- Las medallas, retos y rutas ya enviados se siguen viendo como antes.

## Novedades v70

- **Cartas en lugar de mensajes.**
  - **A papá:** llega una carta de la Comarca, doblada y con lacre, que se abre rompiéndolo. Dentro: «Querido papá:», la firma de la niña con su nombre en runas, y sellos dibujados en tinta en el margen.
  - **A Tania:** llega un sobre de lechuza con la dirección en tinta verde y una carta con sellos de correos.
  - **En las dos:** P. D. opcional, y cada carta recuerda dónde estaba el caminante cuando le llegó.
- **Sellos en lugar de emojis.** 48 iconos de game-icons.net: 16 de sentimientos, 16 de la Tierra Media y 16 del mundo mágico. Se eligen hasta 3 por carta.
- **Pegatinas nuevas (v3).**
  - **Dibujos:** iconos grandes en cinco colecciones (Comarca y camino, Mundo mágico, Bestiario del bosque, Sentimientos, Fuerza y despensa), más los retratos de la Compañía.
  - **Formas:** troquelada, redonda, lacre, sello de correos, parche bordado, escudo y medallón con cinta.
  - **Acabados:** papel, oro, mithril y tinta de sello.
  - **Palabras:** distintas según la pegatina vaya a papá o a Tania.
- **Fuera las notas de voz.** Ya no se pueden grabar; las que ya se enviaron se siguen escuchando.
- **Créditos en Ajustes.** Iconos de game-icons.net (CC BY 3.0).
- Las cartas y pegatinas antiguas se siguen viendo como antes.

## Novedades v69

- **Bestiario del Anillo completo.** Los 22 jefes de papá ya tienen lámina. Las nuevas son las luces de las Ciénagas, el olifante, el jinete de Minas Morgul, Ella-Laraña, el Ojo que todo lo ve y los orcos de la llanura. Entre papá y Tania suman 40 láminas.

## Novedades v68

- **Seis láminas más para el Anillo.** El Guardián del Agua, el troll de las cavernas, el Balrog, los orcos que os persiguen, la sombra alada y la criatura. Ya tienen lámina 16 de los 22 jefes de papá.

## Novedades v67

- **Bestiario de Tania completo.** Sus 18 jefes ya tienen lámina. Las nuevas son el cementerio, la sapo rosa, los encapuchados del Ministerio, los inferi, la serpiente del Valle, el dragón de Gringotts, la batalla del castillo y la serpiente final.

## Novedades v66

- **Láminas para los jefes de Tania.** Los diez primeros tienen ilustración: la pandilla del primo, el trol de las mazmorras, el perro de tres cabezas, el Sauce Boxeador, las arañas del bosque, el basilisco, los dementores, el hombre lobo, el dragón de la primera prueba y los grindylows.
- En el aviso de aparición, las láminas apaisadas se ven enteras.
- La frase de la historia del jefe ya se lee sobre el tema oscuro de Tania.

## Novedades v65

- **Láminas del bestiario.** Los diez primeros jefes del Anillo tienen ilustración pintada, en tinta y acuarela sobre pergamino: el Jinete Negro, el Viejo Hombre-Sauce, los tumulares, los mosquitos de Moscagua, los Nueve, los Trolls de piedra, el Vado, los crebain, los huargos y el Caradhras.
- Salen en la tarjeta del jefe, en el aviso de su aparición y en el resumen de la semana. Están en `img/jefes/`.
- Si el jefe ya está superado, la lámina se apaga a sepia.

## Novedades v64

- **Jefes del camino.** Cada jefe dura 7 días desde que aparece, no de lunes a domingo, así que siempre hay tiempo de vencerlo. Cuando no abres la app, no corre el reloj de ninguno.
- **Salen en su tramo de la historia.** Por ejemplo, los Jinetes Negros en la Comarca, los Trolls de piedra camino de Rivendel o el Balrog en Moria. Tania tiene los suyos por cursos: el trol, el basilisco, los dementores, el dragón de la prueba…
- **Tres tipos, según la historia:**
  - ⚔️ **Derrótalo:** km, Forja y comida le quitan vida.
  - 🏃 **Escapa:** en la historia no se le vence ahí; solo cuentan los km.
  - 🛡️ **Aguanta:** cuentan los días que llegas a tu meta.
- **Aviso al aparecer.** Una ventana presenta a cada jefe nuevo y cuenta cómo acabó el anterior.
- **El jefe que había al actualizar** conserva el daño de esta semana y tiene al menos 5 días por delante.
- Las niñas ven en su resumen si papá lucha, huye o aguanta.

## Novedades v63

- **Las niñas (y mamá) ven los mapas nuevos.** En la pestaña «Papá», el mapa antiguo se cambia por la viñeta pintada de la parada y el atlas de Tobías, con su ritual del lacre.
- **Debajo, «¿Por dónde va la tía Tania?».** Su viñeta y el atlas de Aurelia. De la libreta de Tania solo se enseña por dónde va: ni comidas, ni ejercicios, ni diario.
- Tocar una región de un atlas ya no cambia la del otro.

## Novedades v62

- **Las 16 primeras paradas de Tania, todas pintadas.** Se suman La visita de Dobby (la tarta flotando sobre la cena) y El club de duelo (la serpiente de humo sobre la tarima).

## Novedades v61

- **Más viñetas pintadas.** Tania: la Madriguera, el Sauce Boxeador, el baño de Myrtle, el diario de Tom Ryddle, la Cámara de los Secretos y Tía Marge infla. Papá: Bree y el Poney Pisador, y los Pantanos de Moscagua. Las ocho primeras paradas del Anillo ya están completas.

## Novedades v60

- **Viñetas pintadas en el viaje del Anillo.** Diez paradas de papá ya tienen pintura propia: Bolsón Cerrado, el Bosque de la Comarca, la granja de Maggot, los Gamos y la balsa, el Bosque Viejo, las Quebradas de los Túmulos, Rivendel, el paso del Caradhras, las Minas de Moria e Ithilien. Salen en la parada de hoy, en la llegada, en el álbum de cromos y en el Libro. Están en `img/anillo/`.

## Novedades v59 · Ocho viñetas pintadas para Tania

- Cuatro pinturas más: el Sombrero Seleccionador, la primera clase de vuelo, el espejo de Oesed y la piedra filosofal. Ya están pintadas las 8 primeras paradas del primer curso.
- Sobre las viñetas pintadas, el rótulo «Estás en» es más pequeño y translúcido, para tapar menos la pintura.
- **Firebase:** sin cambios.

## Novedades v58 · Viñetas pintadas (prueba)

- Las cuatro primeras paradas de Tania (Privet Drive, la cabaña en la roca, el Callejón Diagon y el andén nueve y tres cuartos) tienen una pintura en lugar del dibujo a tinta. La pintura sale entera en la parada de hoy y recortada en la llegada a la parada, en el álbum de cromos, en el Libro y en la imagen del resumen de la noche.
- Para añadir más: guarda la imagen en `img/cursos/` (o `img/anillo/`) y apúntala en `js/imagenes.js` con el número de parada.
- En el camino de Tania, «Estás en» indica ahora la región del atlas (Little Whinging, El Londres mágico…) en lugar de «Campiña».
- **Firebase:** sin cambios.

## Novedades v57 · La compañía y las runas

- **🤝 Encuentros.** Los personajes se unen a tu compañía al llegar a su kilómetro, con un aviso y unas palabras del cronista. Cuando les toca, se despiden.
  - En el Anillo (12):
    - Sam y Pippin desde el principio, Merry en Los Gamos y Trancos en Bree;
    - Bill el poney, que se despide en las puertas de Moria;
    - Gandalf, Legolas, Gimli y Boromir en Rivendel;
    - Sméagol en las Emyn Muil, Faramir en Ithilien y las águilas al final.
  - En los cursos (12): Hagrid, Hedwig, Ron, Hermione, Neville, Dumbledore, Dobby, Ginny, Fawkes, Lupin, Sirius y Luna.
  - No se dibuja a ningún personaje: cada uno tiene un **emblema**, un objeto suyo dibujado a tinta (la sartén de Sam, el arco de Legolas, el sombrero de Gandalf, el calcetín de Dobby, las gafas de Luna…).
  - En Viaje, debajo de la cinta del tramo, aparece «Tu compañía» con los que van contigo y los que se despidieron. Tocando cada emblema se relee su nota. Los últimos cuatro te siguen en la cinta.
- **ᚱ Runas.** Hay una fuente de runas dibujada para la app (dominio público). Las runas transcriben el español según suena, como hizo Tolkien en el mapa de Thror.
  - Tobías usa las runas anglosajonas, las de El hobbit. Aurelia usa el futhark antiguo, el de Runas Antiguas.
  - Aparecen en el margen inferior de cada mapa del atlas (el nombre de la región; en el mapa general, una frase), en las firmas de los cronistas, en el lacre y el pergamino del ritual y en la portada del Libro.
  - Al pasar o mantener el dedo encima, se lee en castellano.
- **Firebase:** sin cambios.

## Novedades v56 · Desvíos, secretos, el Libro Rojo y el calendario de verdad

- **🧭 Desvíos** (10 en el Anillo y 8 en los cursos). Son sitios que la ruta se salta. Cuando entras en su tramo, aparece en Viaje una tarjeta con lo que hay que andar.
  - Si ese día andas tu meta y unos kilómetros más (2–4 según el sitio), el cronista te lleva: nota especial y cromo dorado en el álbum.
  - Si dejas atrás el tramo sin hacerlo, el desvío se pierde.
  - Del Anillo: el Árbol de la Fiesta, la casa de Tom Bombadil, Fornost, la Sala del Fuego, Ost-in-Edhil, los Campos Gladios, la casa de Bárbol, el Abismo de Helm, Minas Tirith y la sombra de Barad-dûr.
  - De los cursos: el zoo, la sala común, las cocinas, la lechucería (la casa de Aurelia), la Sección Prohibida, Cabeza de Puerco, Sortilegios Weasley y la boda de Bill y Fleur.
- **🗝️ Lugares secretos** (13 y 10). Son kilómetros que esconden algo y no avisan: al pasar, aparece la sorpresa.
  - Algunos son del libro: la runa de Gandalf, el broche de Tom, las letras de luna, el escalón trampa, la aldaba de Ravenclaw…
  - Otros son de la propia historia del cronista: la pluma de garza de Tobías, el eco de Amon Lhaw…
  - El álbum muestra cuántos llevas.
- **📕 El Libro Rojo / Historia de Hogwarts.** Es un botón nuevo, «Libro», en Viaje. Cada región terminada (o cada curso, en el caso de Tania) es un capítulo con:
  - fechas, kilómetros, días andando y el mejor día;
  - las ilustraciones de las paradas;
  - los capítulos de la historia del cronista leídos en ese tramo;
  - los desvíos y secretos.
  
  Al final del libro aparecen tus respuestas a las preguntas de la historia. Se puede imprimir o guardar en PDF.
- **📅 El calendario de verdad.** En las fechas de los libros hay una nota especial en Viaje y la viñeta se adorna:
  - Anillo: el cumpleaños de Bilbo y Frodo con fuegos de Gandalf, el 25 de marzo, la Compañía saliendo de Rivendel por Navidad…
  - Cursos: Halloween con calabazas y murciélagos, el 1 de septiembre, los cumpleaños de Harry, Ron, Hermione, Neville y Snape, la batalla del 2 de mayo…
  - Para los dos: San Juan, el Día del Libro y Reyes.
- **🌙 La luna de esta noche,** la de verdad y en su fase, en el cielo de la viñeta, con su nombre en la línea del mundo vivo.
- **Firebase:** sin cambios.

## Novedades v55 · La historia de los cronistas

Tobías y Aurelia tienen ahora una historia propia, contada por capítulos a lo largo del camino. Los capítulos aparecen en la crónica en su kilómetro, como el resto de notas.

- **📕 Tobías, «La carta de Amapola» (35 capítulos).** Hace cuarenta años, Tobías no se atrevió a salir de viaje hacia las Torres Blancas con su mejor amiga, Amapola, y desde entonces lleva en la alforja una carta suya sin abrir.
  - Sigue a Frodo para aprender a ser valiente.
  - Por el camino aprende a silbar, pregunta por ella a un elfo en Rivendel y le escribe una carta que no envía.
  - Le promete al caminante que abrirá la carta en el Monte del Destino.
- **✉️ Aurelia, «La carta sin entregar» (28 capítulos).** Desde una noche de tormenta de 1981, Aurelia guarda una carta de Eulalia, una alumna de Hufflepuff, para su hermano pequeño Tomás, un squib. La familia desapareció durante la guerra.
  - Aurelia sigue pistas: el heladero del Callejón Diagon, un viaje al faro de Fisterra, una relojería de Yorkshire.
  - La entrega el último día, en el andén nueve y tres cuartos.
- **Preguntas que vuelven.** Algunos capítulos hacen una pregunta. Tobías pregunta qué llevarías en la alforja, qué te cuesta más y con quién harías un camino largo. Aurelia, qué casa te tocaría, qué animal te llevarías y a quién escribirías una carta. Las respuestas reaparecen más adelante en la historia, y en el final de cada una.
- **El cartero.** Los capítulos llegan cerrados:
  - Los de Aurelia, en un sobre con sello de lacre que trae una lechuza volando.
  - Los de Tobías, en una hoja de su diario atada con un cordel y sellada con una amapola.
  
  Al abrirlos, suena el papel y la carta se despliega.
- **En el cuaderno** hay una sección nueva con los capítulos leídos, en orden, para releer la historia entera.
- **Firebase:** sin cambios. Las respuestas se guardan con el resto de los ajustes de cada libreta.

## Novedades v54 · Raíces y De aquí

Hay dos tipos de nota nuevos para los dos cronistas. Se leen en la crónica del camino, en el kilómetro donde vienen a cuento.

- **🌱 Raíces: de dónde viene cada cosa** (32 de Tobías y 25 de Aurelia).
  - Para Tobías: el anillo maldito de Andvari y la espada rota de los Volsungos, el anillo de Giges de Platón, el anillo de Silviano que estudió el propio Tolkien, el puente que rompe el gigante de fuego, Soria Moria, el Otro Mundo irlandés, «orþanc enta geweorc», Beowulf y Rohan, Macbeth y los ents…
  - Para Aurelia: Koschéi el Inmortal y los horrocruxes, Narciso y el espejo de Oesed, Licaón y Lupin, la Madre del Saúco, el gólem, abracadabra, Merlín, los nombres que esconden mitos (Dumbledore, Sirius, Hermione, Minerva)…
- **🏡 De aquí: el folklore de España** que se parece a lo que estás viviendo (18 de Tobías y 19 de Aurelia).
  - Para Tobías: el cuélebre, el trasgu, las xanas, los mouros y las mámoas, el ojáncanu, el nuberu, Mari, Basajaun, las lamias, la Santa Compaña, Guayota y el Teide, Las Médulas, Roncesvalles y el Camino de Santiago.
  - Para Aurelia: las meigas, Zugarramurdi, la cueva de Salamanca, el marqués de Villena, el basilisco de Madrid, el Coco, el lobishome, Sant Jordi, el Samaín, el Olentzero y el Tió, el Ratoncito Pérez, el busgosu…
- **Cómo se ven.** Cada nota lleva un grabado a tinta al estilo de los bestiarios antiguos (23 dibujos propios). Las de Raíces indican su fuente («📚 Saga de los Volsungos, s. XIII»). Las de De aquí llevan un mapita de España con el sitio marcado, incluidas Canarias y Baleares.
- Todo está escrito con palabras propias; las fuentes antiguas son de dominio público.
- **Firebase:** sin cambios.

## Novedades v53 · Más mapa, mejores viñetas y el ambiente de cada sitio

- **Ocho regiones en el atlas del Anillo** en lugar de cinco. Los dos tramos más largos se han partido:
  - «Lórien y el Río Grande» pasa a ser **Lothlórien** (el Espejo, el Nimrodel, el vado de cuerdas, Cerin Amroth, Caras Galadhon) y **El Río Grande** (el Campo de Celebrant, Sarn Gebir, el porteo, los Argonath, Nen Hithoel, Rauros).
  - «Hacia Mordor» pasa a ser **Emyn Muil y las Ciénagas** (el precipicio, las Ciénagas, Dagorlad, la Puerta Negra), **Ithilien** (Henneth Annûn, la Encrucijada, Minas Morgul, las escaleras, con Osgiliath y Minas Tirith al otro lado del río) y **Mordor** (Cirith Ungol, la torre, el Morgai, Gorgoroth, Barad-dûr y el Monte del Destino).
  - El mapa de la Tierra Media muestra ahora las ocho zonas.
- **Viñetas nuevas para Tania:**
  - Los dementores: el vagón helado y la luz del patronus.
  - Los horrocruxes: los seis objetos con su humo verde.
  - La Cámara de los Secretos: los pilares de serpientes, la estatua, el basilisco y el fénix.
  - La visita de Dobby y Tía Marge, que antes repetían el dibujo de Privet Drive.
- **El ambiente de cada sitio.** Mientras miras el mapa suena un fondo muy suave, creado por la propia app:
  - el arroyo de la Comarca;
  - las campanillas de Lórien;
  - el río;
  - las ranas de las Ciénagas;
  - el retumbar y el fuego de Mordor;
  - el rumor de Londres;
  - el castillo con su chimenea;
  - pájaros de día, y grillos y búhos de noche.
  
  Se para al salir del mapa o al cerrar la app.
- **Volumen.** El botón 🔊 del pie del mapa abre dos controles: Efectos (papel, pluma, lacre) y Ambiente, cada uno de 0 a 100, más «Silenciar todo». El volumen se guarda en el móvil.
- **Firebase:** sin cambios.

## Novedades v52 · Lectura para cada día

- **Tobías escribe mucho más.** Hay 174 notas nuevas del camino, de Bree al Monte del Destino, así que en total son 439: una cada 6,5 km de media. Antes salía una cada 11 km.
  - Rellenan los huecos más largos, como las Tierras Solitarias, Acebeda, el Anduin, las Ciénagas y Mordor.
  - Hay más notas de tipo «Mientras tanto» (Edoras, el Abismo de Helm, los ents, el Pelennor, las Casas de Curación) para seguir lo que pasa a la vez en Rohan y Gondor.
- **La alforja de Tobías tiene 57 notas nuevas** (126 en total): la vida del señor Tolkien, palabras élficas, los Días Antiguos, pueblos y bestias, cocina sana al estilo hobbit, las películas y consejos de caminante.
- **Más pergaminos para Tania.** Hay tres datos curiosos más en cada una de sus 47 paradas (141 nuevos). Ahora cada parada tiene cinco y se desbloquean a medida que anda, igual que los pergaminos del Anillo.
- Todo está escrito con palabras propias, sin copiar texto de los libros.
- **Firebase:** sin cambios.

## Novedades v51 · El pergamino vivo

- **El ritual de cada día.** La primera vez que abres el mapa cada día, está doblado y cerrado.
  - Papá rompe el lacre de Tobías: el sello se parte en dos y el mapa se despliega por sus pliegues.
  - Tania toca el pergamino y la tinta dormida de Aurelia despierta desde donde ha puesto el dedo.
  - Al llegar a una región nueva, el ritual vuelve a salir aunque ya se haya hecho ese día, y anuncia la región.
- **Papel de verdad.** Los pliegues quedan marcados. Al inclinar el móvil (o mover el ratón) el mapa se ladea y la luz resbala por el papel. Al cambiar de región, el papel pasa como una hoja.
- **La vela.** De noche el mapa se queda a oscuras y lo alumbra una vela. Empieza donde estás y sigue tu dedo. Se apaga con el botón 🕯️ del pie.
- **Sonido.** Suenan el papel, la pluma mientras se dibuja el trazo, el viento en las Montañas y en Mordor, el lacre al partirse y una lechuza de noche en Hogwarts.
  - Todo está sintetizado en la propia app, sin archivos de nadie.
  - Se quita con el botón 🔊 del pie del mapa.
- Si el móvil tiene activado «reducir movimiento», no hay animaciones.
- **Firebase:** sin cambios.

## Novedades v50 · El atlas, el mundo vivo y el álbum de cromos

- **Atlas por regiones.** El mapa en zigzag desaparece. Cada camino es ahora un atlas dibujado a mano, por regiones:
  - El Anillo: la Comarca, Eriador, las Montañas Nubladas, el Río Grande y Mordor, además de un mapa de toda la Tierra Media.
  - Los siete cursos: Little Whinging, Londres, Hogwarts y el campo, además de un mapa de Gran Bretaña con la ruta del expreso.
  - Lo que aún no has andado queda bajo la niebla.
  - El trazo se dibuja solo desde la última vez que miraste el mapa, y el botón «Ver el paseo de hoy» repite lo andado hoy.
  - Todos los mapas son dibujos propios. Los de las películas y los libros tienen derechos de autor y no se pueden copiar.
- **Letras y estilo de cada mundo.** El Anillo usa Almendra, Uncial e IM Fell, con tinta sepia. Hogwarts usa Cinzel y EB Garamond, con granate. Las letras van dentro de la app (licencia OFL) y funcionan sin conexión.
- **Viñetas nuevas.** Hay doce escenas a plumilla nuevas para el Anillo, de Lothlórien al Monte del Destino. Las 47 paradas de los siete cursos tienen su propia viñeta: Privet Drive, el andén, el Gran Comedor, el autobús noctámbulo, el cementerio, Grimmauld Place, la cueva, la batalla y muchas más.
- **El mundo vivo.** La viñeta sigue tu hora: amanece, atardece y se hace de noche contigo. Si lo activas en Ajustes, también sigue el tiempo real: si llueve donde estás, llueve en la Comarca.
  - El tiempo viene de Open-Meteo (gratis, sin clave).
  - La ubicación se guarda solo en el móvil, nunca en Firebase.
- **Álbum de cromos.** «Sellos» pasa a ser «Álbum». Cada parada alcanzada deja un cromo ilustrado con su fecha, y los dorados abren una región nueva del mapa. Los sellos siguen en su pestaña.
- **Resumen de la noche.** Hay un botón nuevo en Viaje que, a partir de las 19:00, avisa de que el resumen está listo. El resumen muestra:
  - dónde duermes;
  - los km y pasos del día;
  - el trozo de mapa andado, animado;
  - una línea del cronista con su firma.
  
  Con «Guardar imagen» se crea una tarjeta para guardarla o mandarla a la familia.
- **Voz del cronista.** El botón 🔊 de cada crónica la lee en voz alta, con la voz en español del móvil.
- **Firmas.** Las crónicas llevan la firma de Tobías o de Aurelia.
- **Cinta del tramo más limpia.** Ya no salen nombres repetidos ni pisados, y quedan huellas detrás de ti.
- **Firebase:** sin cambios.

## Novedades v49 · Los logros ya no se repiten al abrir

- Arreglado: al abrir la app, los logros ya conseguidos volvían a celebrarse. Pasaba porque la app comprobaba los logros antes de que llegaran todos los datos de Firebase. Ahora espera a tener la configuración, los días y los retos antes de celebrar nada (también hitos, pergaminos y retos).
- Además, cada móvil guarda su propia copia de los logros ya vistos, por si la nube tarda.

## Novedades v48 · Aurelia, casi una carta al día

- **131 cartas más** de Aurelia por los siete cursos: de 182 a 313, nunca más de 16 km sin carta.
- **60 notas más en su baúl**: de 60 a 120 (rodajes, la autora, criaturas del folclore, el dinero mágico, las asignaturas, cocina del castillo…).
- Con 3 km al día, Tania tiene ya una lectura casi todos los días del viaje.

## Novedades v47 · Mucho más que leer por el camino

- **Aurelia, la narradora de Tania**: de 35 a 182 cartas en los siete cursos (una cada pocos km, nunca más de 25 km sin carta) y de 10 a 60 notas en su baúl para los días sin parada. Dos tipos nuevos: «Del mundo real» (rodajes, lugares que inspiraron la saga, la autora) y «Mitos y leyendas» (de dónde vienen el fénix, el basilisco, el hipogrifo, las mandrágoras…).
- **Tobías**: su crónica se acababa en el Puente de Khazad-dûm (km 1.255). Ahora llega hasta el Monte del Destino (km 2.865): 141 notas nuevas, de 122 a 263, con «Mientras tanto» para seguir lo que pasa en Rohan y Gondor, y 29 notas más en la alforja (de 40 a 69).

## Novedades v46 · La forma de tai chi

- **El tai chi del domingo crece contigo**: cada sesión enseña un movimiento nuevo y repasa los anteriores. En 10 sesiones se aprende una forma completa; después se hace seguida, de principio a fin. Dura de 15 a 30 minutos.
- **10 movimientos nuevos** en postura alta (amable con el menisco): abrazar el árbol, separar la crin del caballo, la grulla abre las alas, cepillar la rodilla, tocar el laúd, repeler al mono, la cola del gorrión, el gallo dorado, empujar la montaña y cerrar.
- **Sello de la forma** al terminar cada lección y logros nuevos («Maestro de la forma» al completarla).
- Tai chi **todos los domingos** de la temporada; **Tania, dos días por semana**.
- **3 lecturas nuevas** en «Formas de moverse»: el tai chi y la espalda (Hall 2011), por qué la postura alta protege el menisco y por qué aprender una forma (Wang 2009).

## Novedades v45 · Formas de moverse (con ciencia)

- **Tai chi suave**: 4 ejercicios nuevos (subir y bajar los brazos, pasar el peso, manos como nubes y paso del gato) y una sesión de 10 minutos. Sale el domingo en los dos primeros actos de la Campaña.
- **«Por qué funciona»** en la ficha y en el reproductor de cada ejercicio: una frase con lo que dice la ciencia y un botón para leer más.
- **Tomo nuevo en el Archivo, «Formas de moverse»** (Ala del Cuerpo): 8 lecturas con su estudio. Isométricos y rodilla (Ding 2024), isométricos y tensión arterial (Edwards 2023), bajar despacio (Čretnik 2022), tai chi frente a fisioterapia (Wang 2016), equilibrio y caídas (Cochrane 2019), ratos cortos de movimiento (Stamatakis 2022), cada kilo y la rodilla (Messier 2005) y levantarse del suelo (Burton 2023).

## Novedades v44 · Contra la pared

- **15 ejercicios nuevos**, casi todos con una pared y sin material: empujar la pared como un coche (isométrico), deslizar por la pared, sentadilla alta en pared con cojín, bisagra tocando la pared, rodilla contra la pared, dead bug empujando la pared, puente con los pies en la pared, piernas en la pared, gemelo en la pared, brazos en Y, flexiones con codos pegados, press Pallof con goma, jalón con toalla, remo a una mano apoyado (con una garrafa) y paseo con una bolsa.
- **Sesión nueva «La muralla»** (18 min): todo de pie contra la pared, sin suelo. Entra una vez por semana desde el Acto II.
- Las sesiones de siempre suman estos ejercicios como alternativas que rotan cada semana.

## Novedades v43 · La Forja, más variada y más amable con la rodilla

- **Nunca el mismo ejercicio dos veces en una sesión.** Antes podía tocar, por ejemplo, el gato dos veces seguidas con repeticiones distintas. Ahora, si dos huecos coinciden, la app elige otro ejercicio equivalente. El gato sentado y el de cuatro patas cuentan como el mismo, y tampoco se repite nada dos pasos seguidos.
- **«Lado derecho» y «lado izquierdo» en un solo paso**, «por lado», con el tiempo de los dos.
- **21 ejercicios nuevos**, casi todos en el suelo o de pie con apoyo, sin arrodillarse ni impacto: bombeo de tobillos, basculación de pelvis, apretar un cojín, clavar los talones, deslizar el talón, puente con marcha, ángel en el suelo y en la pared, almeja, aductor de lado, plancha lateral en la pared, patada atrás boca abajo y de pie, curl de talón boca abajo y de pie, nadador alterno, gato-camello sentado, cojín entre las rodillas sentado, equilibrio en línea, paso atrás con brazos y puñetazos al techo.
- **Bajar y subir del suelo** como habilidad: dos ejercicios con silla y cojín, por etapas.
- **Sesión nueva «Suelo amable»** (20 min): empieza bajando al suelo y acaba levantándose. Entra una vez por semana en cada acto de la Campaña.
- **Más variedad semana a semana**: cada hueco de las sesiones suma alternativas equivalentes que van rotando. El gato de rodillas pasa a ser la alternativa; por defecto sale el gato sentado.
- La silueta de zonas reconoce aductores, parte alta de la espalda y movilidad de rodilla.

## Novedades v42 · Comprobar conexión

- En Ajustes hay una tarjeta **📡 Comprobar conexión**: dice si la app está instalada, si funciona sin internet y, con un botón, prueba Firebase paso a paso (configuración, sesión, leer y escribir una nota de prueba que se borra al momento). En el móvil de Tania prueba también su libreta.

## Novedades v41 · La libreta de Tania

- **Tania** tiene su propio perfil (🦉) con su clave de 4 números y su libreta aparte: nivel, logros, retos, Forja, comida y cofre, sin mezclarse con los de papá.
- **Su camino: «Los siete cursos»**. 1.400 km, 200 por curso, 47 paradas de la saga de Harry Potter con resúmenes y curiosidades (contiene todo el argumento).
- **Su narradora: Aurelia Plumagrís**, una lechuza del correo inventada para la app: 35 cartas en el camino, 10 en la alforja y un diario cada lunes.
- **Todo con su tema**: rangos de Hogwarts, de Quidditch y de las cocinas, jefes semanales de la saga, avatares y logros de fechas (31 de julio, 1 de septiembre, Halloween, 2 de mayo…).
- **Su Forja**: la misma, sin impacto y cuidando la rodilla. Sin la escala de zona lumbar ni la racha de cerveza, que son de papá. Su peso es opcional y solo lo ve ella.
- **Pegatinas de las niñas**: en «Crear» eligen «Papá» o «Tía Tania». A Tania le llega directo, sin pasar por Lorena. Si las niñas le mandan un reto, ella misma lo da por cumplido.
- **Acceso**: papá pone el correo de Google de Tania en Ajustes › Tania. En su móvil solo ve su perfil: escribe en su libreta y mira lo de la familia sin cambiarlo. Hay que volver a pegar `firestore.rules` en Firebase.
- La cabecera ya no corta el nivel cuando el rango es largo.

## Novedades v40 · Lista para internet

- **Acceso familiar**: tú y Lorena entráis con Gmail y sois administradores (se escriben en `firestore.rules`). El resto de la familia entra como **invitado de solo mirar**; los añades y quitas desde Ajustes › Invitados.
- **Modo visita**: un invitado ve una franja «De visita», puede mirar todas las pestañas y no guarda nada (la app avisa y las reglas lo impiden). No se le enseñan «Tus medidas».
- **Sin acceso**: una cuenta que no está en la lista ve «Aún no tienes acceso» y ningún dato.
- **Empezar de cero** (Ajustes): borra todo lo apuntado y pone la fecha de inicio del viaje (por defecto, 25 de diciembre). Conserva códigos, clave de Lorena, invitados, sesiones propias, favoritos y ajustes.
- La pantalla de entrada solo ofrece Google. Si el móvil bloquea la ventana de Google, entra por redirección.
- Guía de puesta en marcha paso a paso: documento «La Senda · Puesta en marcha paso a paso».

## Novedades v39 · Lo que pediste el 3 de diciembre

- **Tu comida de hoy**: vuelve a ser texto libre. Escribes lo que quieras, en cuadros de dos líneas, y el ejemplo gris ya no parece un plato puesto. Lo que escribes marca solo «Comer bien» (verdura, proteína buena, algo que baja el LDL) con 🔎; si se equivoca, tocas el check para quitarlo. Las sugerencias ya no ofrecen recetas del recetario.
- **Hoy**: los retos van arriba del todo. Tu comida va plegada en una línea («Apuntado: comida y cena · falta desayuno…») y se abre al tocarla.
- **Cabecera**: ahora pone tu rango seguido de «lvl 2», sin el nombre de la pestaña, para que se lea entero en el móvil.
- **Forja**: «Ver los ejercicios, ajustar o cambiar» abre la lista en modo ajustar (subir, bajar, cambiar o añadir) y baja hasta ella.
- **Código de papá o mamá**: el teclado ya no parpadea al pulsar cada número; solo se encienden los puntos. Si el código está mal, los puntos tiemblan y se vacían.

## Novedades v38 · Limpieza

- Fuera «Compañeros de viaje» del Viaje: la tarjeta y sus marcas en el mapa.
- El aviso de «Modo prueba» ya no sale en Hoy; sigue en Ajustes y en la pantalla de entrada.

## Novedades v37 · Acabados (fase 3)

- **Ejercicios**: miniaturas de 56 px en tinta más oscura, con la postura final. En la ficha de cada ejercicio hay una silueta de delante y de detrás con las zonas que trabaja coloreadas (y un corazón si es cardio).
- **Recetas**: como mucho tres emojis por fila y sin el sello 🆕 en cada una. Las recetas que ya has hecho dicen cuántas veces («✓ 2 veces»). Para ver las que no has probado, usa el filtro «Sin probar».
- **Marcapáginas**: la cinta roja solo aparece en la tarjeta de «lo de hoy» de cada pestaña (Tu día, Hoy toca en la Forja y el reto de la semana de las niñas).
- **Plato**: «Tus raciones», «Para bajar poco a poco», «Tus medidas» y «La Cartera en tu súper» se pliegan. Se abren al tocarlas y la app recuerda cómo las dejaste.
- **Alimentos**: cada categoría se pliega. Al buscar o filtrar se abren solas.

## Novedades v36 · Auditoría, fase 2: ordenar

- **Cabecera de una línea** en todas las pestañas (nivel, título, barra de XP y logros). Al tocarla se abren los niveles de las tres secciones y los logros.
- **Hoy en orden «hacer → comer → retos → leer»**: «Tu día» (pasos, km de cinta, cerveza, nota de Tobías e informe) → Comer bien → Retos → Lectura y Archivo.
- **Una sola lista de retos**: el reto de comida pasa a «Retos del día», y la exploración semanal a «Retos de la semana», con el jefe y los retos de la Compañía.
- **Una sola lista semanal de comida** en Cocina › Semana, que añade lácteos, vitamina C, hoja verde y paseo del escudo. Nutrición › Escudo explica el porqué y enlaza a ella.
- **Forja**: tarjeta «Hoy te toca · Empezar» arriba del todo, con tu orden de siempre debajo.
- **Logros**: cada colección muestra solo su siguiente medalla y el porcentaje.
- Solapas de Cocina renombradas: «Huerto» pasa a «Verduras» y «Escuela» a «Aprende».

## Novedades v35 · Auditoría, fase 1: leer y tocar mejor

- Gris secundario más oscuro (`--muted` #67513a): pasa de 4,4:1 a unos 6:1 de contraste sobre el papel.
- Letra mínima de 12 px en barra inferior, solapas, botones de sección, contadores y chips de evidencia; la semana de la Forja muestra una palabra completa por día.
- Escala de dolor en dos filas (0-5 y 6-10), con botones de 42 px, franja de color y leyenda en palabras («leve», «vigila», «para»). Con 6 o más aparece un recuadro de alarma con las señales de espalda y rodilla.
- Foco visible en todos los botones y enlaces; enlaces del texto más fáciles de tocar.
- Confeti más corto y ligero (16 piezas, 1,9 s) y desactivado si el móvil pide reducir movimiento.
- La sesión de ejercicios oculta la barra inferior.
- Consejos de los ejercicios con 💡, y ⚠️ solo cuando son avisos (13 de 58).
- Pasaporte de las niñas: barra y «3 de 10» en vez de puntitos.
- Quitada la nota caducada «Próxima fase» de Nutrición; el «Pasaporte» del Viaje pasa a llamarse «Sellos del camino».
- Corregido un fallo de la v26: la clase del sello de lacre del Archivo coincidía con los botones «Sella el día de papá», que salían sin texto.

## Novedades v34 · Reto semanal validado y auditoría global

- El **último paso del reto semanal** de las niñas pide el código de papá o mamá; los anteriores los marcan ellas. Al validar se confirman también los bocaditos pendientes.
- **Auditoría global** (2 de diciembre de 2026):
  - Revisión estática: todas las acciones tienen manejador, el service worker lista todos los scripts y los textos de las niñas se escapan. Eliminado código muerto (`bibliotecaHTML`, `saberesSeccion`, `vSaberes`, `irPlanes`, `borrarLienzo`).
  - Recorrido automático: 28 pantallas de los 4 perfiles y 605 clics, sin errores de JavaScript, sin desbordes a 375 px y sin botones sin nombre.
  - Rendimiento con un año simulado: unos 78 KB de almacenamiento y cambio de pestaña de 45 a 140 ms.
  - Contenido: sin títulos repetidos, edades correctas y ningún consejo que choque con la rodilla o la espalda.

## Novedades v33 · Carnes y más pescados en el pasaporte

- El pasaporte pasa de 40 a 60 alimentos. Nueva categoría **Carnes** (7): pollo, pavo, lomo de cerdo, ternera, albóndigas, conejo y cordero.
- **Pescados y mariscos** pasan de 6 a 19: se suman bacalao, dorada, lubina, atún en lata, caballa, pescadilla, rape, lenguado, trucha, calamar, sepia, pulpo y almejas. Sin emperador ni atún rojo, que la AESAN desaconseja a menores de 10 años por el mercurio.
- 5 retos semanales nuevos de carne y pescado, y 3 medallas nuevas: Carnívora valiente, Reina del mar y Pasaporte completo.

## Novedades v32 · Bocaditos con el código de papá o mamá

- Lucía y Mar eligen la cara, pero el bocadito queda **⏳ pendiente** hasta que papá o mamá ponen su código. Solo entonces cuenta como sello, da estrellas y suma a los trofeos.
- Si no hay nadie a mano, se puede dejar pendiente y confirmar luego: un solo código confirma todos los pendientes.
- Valen la clave de Lorena y el nuevo **código de papá** (Ajustes › Código de papá), guardados cifrados.
- «Quitar el último» solo borra bocaditos sin confirmar.
- El pasaporte de papá no pide código.

## Novedades v31 · Mi aventura (Lucía y Mar)

- **Pestaña «Mi aventura»**, la primera que ven Lucía (6) y Mar (9): rango y estrellas, reto de la semana, sus trofeos, «¿Sabías que…?» y el **Pasaporte de sabores**.
- **Pasaporte**: 40 alimentos de Mercadona y Consum. Cada bocadito es un sello y con 10 el alimento queda conquistado, aunque todavía no guste. Tras cada bocadito eligen cara: 😋 me gusta, 😐 más o menos, 🙂 todavía no. Se puede deshacer el último.
- **Curiosidades** por edad: frase corta para Lucía y algo más larga para Mar.
- **Reto semanal** (24 que rotan), todos centrados en probar, con lo que facilita aceptar alimentos nuevos: repetir, cocinar y probar, comer lo mismo que papá, mojar en algo conocido. Sin retos diarios.
- **Trofeos**: papá o Lorena los ponen con una condición y sin plazo (bocaditos, alimentos nuevos, conquistas, retos o un alimento concreto), con premio opcional. Cuentan desde que se crean.
- Estrellas: 1 por bocadito (máximo 5 al día), 10 por conquista, 15 por reto y 20 por trofeo. Cinco rangos y 13 medallas.
- Papá ve sus aventuras en el Cofre y Lorena en su inicio. Papá tiene también su propio pasaporte.
- Tomo Familia: 3 lecturas y documentos para padres (diez bocaditos, presionar sale al revés, premiar el bocadito y no el plato).
- Corregidas las edades en dos textos antiguos.
- Datos en `js/ninas.js`.

## Novedades v30 · Archivo, fase 3: más lecturas y la serie de espalda

- **Sinergias** estrena 8 lecturas: legumbre y cereal a lo largo del día, el café de la sobremesa, infusiones y hierro, naranja de postre, ensalada con aceite, cuánto aceite hace falta, vitamina D con grasa, y sinergias de verdad frente a las de marketing.
- **Caminar** (+6): 100 pasos por minuto, después mejor que antes, levantarse frente a caminar, el paseo como seguro de espalda, el plan progresivo y la hora de los que mantienen.
- **Peso** (+7): ultraprocesados, comer deprisa, sí se puede mantener, los cuatro hábitos de quienes no recuperan, pesarse con calma, el fin de semana y cocinar como ventaja.
- **Serie «12 semanas de espalda»** en el tomo Columna: una entrega cada lunes desde que la empiezas. No sale en la lectura del día ni cuenta para sellar el tomo.
- 19 documentos nuevos, 7 lecturas antiguas enlazadas a ellos y un matiz a «Cómo coger peso».
- Datos en `js/archivo5.js`.

## Novedades v29 · El Archivo que no se agota

- **Repaso del día** (tarjeta «El Archivo hoy» en Hoy): preguntas de las lecciones hechas y «¿verdad o mito?» con las ideas y mitos de los tomos que has empezado. Hasta 3 al día, como mucho 2 nuevas. Lo que aciertas vuelve a los 1, 3, 7, 14, 30, 60 y 120 días; lo que fallas, mañana. +3 XP por acierto.
- **Exploración de la semana**: 52 retos prácticos ligados a un tomo (coles, café con horario, mesa en familia, isométricos…), uno por semana durante un año. Se puede sumar y restar, y cambiar una vez por semana. +25 XP.
- **Diario de Tobías**: cada lunes, una página sobre tu semana anterior hecha con tus datos (km, Forja, cerveza, comidas, lecturas, repasos, exploración). En el Archivo se guardan las últimas 8.
- Datos en `js/archivo4.js`.

## Novedades v28 · Pergaminos completos

- Los 77 documentos del Archivo tienen ya sus cuatro partes: qué estudiaron, qué encontraron, qué significa para ti y sus límites.
- Datos en `js/archivo3.js`.

## Novedades v27 · Archivo, fase 2: todo dentro de la app

- **Pergaminos**: cada documento se lee entero dentro de la app, en cuatro partes: qué estudiaron, qué encontraron, qué significa para ti y sus límites. El enlace original queda como nota pequeña, marcando si está en español o en inglés (🇪🇸 en la lista).
- **Sueño** (de 3 a 11 lecturas), **Alcohol** (de 7 a 13), **Hábitos** (de 10 a 15) y **Familia** (de 3 a 8), cada uno con su segunda lección y con ideas, mitos y preguntas renovadas.
- 16 documentos nuevos, 7 de ellos en español (Ministerio de Sanidad, OMS, Sociedad Española de Neurología, Sociedad Española de Sueño, Manual MSD).
- Lecturas antiguas enlazadas a sus documentos.
- Datos en `js/archivo2.js`.

## Novedades v26 · El Archivo de Minas Tirith

- **Un solo Archivo con tres alas**: Cuerpo (Forja), Cocina (Cocina y Nutrición) y Camino (Viaje). Cada sección abre su ala; «Ver todo el Archivo» muestra las 15 estanterías.
- **15 tomos**, cada uno con portada («lo que más pesa»), ideas clave con etiqueta de evidencia, lecturas, lección para sellar, documentos con insignia de tipo de estudio, enlaces a la práctica, mitos y preguntas para el médico o fisio.
- **Sellos de lacre**: lee todas las lecturas de un tomo y responde su lección para sellarlo (+30 XP).
- **Foco de la semana**: eliges un ala y la lectura del día en Hoy sale de ella.
- **Tomos nuevos**: Hueso (6 lecturas), Inflamación (5), Tejido conectivo (5 más las 3 de rodilla) y Biodisponibilidad (5), con 16 documentos nuevos.
- **10 lecciones nuevas**, una por cada tomo que no tenía.
- Limpieza: referencias duplicadas fusionadas (`efsa_avena` → `efsaAvena`, `oms20` único); las bibliotecas sueltas de Forja, Viaje y Cocina pasan a ser el Archivo.
- Datos en `js/archivo.js`.

## Novedades v25 · Cocinar sin perder (Nutrición fase 3)

- **Datos:** `js/coccion.js` contiene los factores de la **tabla de retención de nutrientes del USDA (Release 6, 2007)**, a partir del CSV oficial. Son 14 tipos de alimento y 82 métodos, con lo que queda de vitamina C, folatos, B1, B6, B12, potasio, magnesio, hierro, betacaroteno y licopeno frente al crudo.
- **Solapa 🔥 Cocinar** en Nutrición:
  - **9 reglas prácticas**, con sus números sacados de la tabla: poca agua o aprovecharla, vapor antes que hervir, el microondas, menos tiempo, recalentar apenas resta, lo que se escurre se pierde, con piel, los polifenoles y lo que suma cocinar.
  - **Mapa de calor** por tipo de alimento: métodos en filas, nutrientes en columnas, en colores y con ★ en el que más conserva.
- **Fichas:** cada alimento cocinable trae «🔥 Cómo conservar más», con sus 5 mejores métodos.
- **4 referencias nuevas:** USDA, Lee 2018 (vitaminas y métodos de cocción), Rothwell 2015 (polifenoles, Phenol-Explorer) y Nutrition Bulletin 2022.
- Saber nuevo para leer mientras cocinas: «Recalentar apenas resta».
