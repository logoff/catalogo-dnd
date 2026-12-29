# CLAUDE.md

Este archivo proporciona orientación a Claude Code (claude.ai/code)
para trabajar con el código de este repositorio.

## Resumen del proyecto

Catálogo en castellano de libros y accesorios de Dungeons & Dragons
para las ediciones 5E (2014) y 5.5E (2024), de todos los videojuegos
oficiales de D&D, del merchandising con licencia, de las novelas
y los cómics oficiales, de las películas y series (oficiales y, aparte, no
oficiales) y de otros juegos de rol, de la familia de D&D con sus licencias
abiertas y de otras familias (sección separada de lo oficial). Se despliega en Cloudflare Pages en
<https://catalogodnd.es/>.

## Comandos

Se usa `just` como task runner. Ejecutar `just` para ver todas las
recetas disponibles.

- `just dev` — Servidor de desarrollo en <http://localhost:5173/>
- `just build` — Build de producción (incluye comprobación TypeScript,
  generación de sitemap y prerenderizado de cada página)
- `just test` — Ejecutar tests (vitest)
- `just test-watch` — Tests en modo watch
- `just lint` — ESLint
- `just lint-fix` — ESLint con auto-fix
- `just format` — Formatear con Prettier
- `just format-check` — Comprobar formato con Prettier
- `just check` — Todas las verificaciones (lint + format + typecheck
  y test)
- `just novedades` — Lista las novedades de 2024 a vigilar (sin fecha,
  fechas futuras, sin edición en castellano). La skill `novedades` parte
  de aquí para buscar información nueva
- `just video-thumbnails` — Descarga las miniaturas que falten de los
  vídeos de los videojuegos y los tráileres de cine y series
- `just affiliate-coverage` — Lista las fichas sin enlace a las tiendas
  de afiliados aceptadas (excepciones en `data/affiliate-exceptions.json`)
- `just covers-coverage` — Lista las fichas sin portada, cartel o imagen
  de todas las secciones. Las revisadas sin portada disponible van con su
  motivo en `data/cover-exceptions.json`; `scripts/covers.test.mjs` exige
  que toda ficha tenga portada o excepción y que no sobre ninguna
- `just check-videos` — Avisa de vídeos retirados, no empotrables o de
  otro canal (en Actions, sin bloquear)
- `just check-scores` — Avisa de notas de Metacritic u OpenCritic de los
  videojuegos que han cambiado o cuya página ya no existe (en Actions, sin
  bloquear)
- `just release-watch` — Lista las novedades de D&D por revisar (WPN, D&D
  Beyond, Juegos de la Mesa Redonda, Minotauro y Google Books) sin enviarlas.
  Un CronJob del k3s de casa lo hace cada día y avisa por Telegram de lo nuevo
- `just rules-coverage` — Lista los huecos de la sección de reglas: temas sin
  respuesta en cada edición de D&D, perfiles que faltan y conceptos sin término
  de alguna edición
- `just check-reviews` — Avisa de reseñas de libros y novelas con el
  enlace roto (en Actions, sin bloquear)
- `just reviews-coverage` — Lista los libros publicados sin reseñas
- `just product-images` — Convierte a WebP (1200 px como máximo) con
  miniatura `-thumb.webp` las portadas de los libros que aún sean PNG o JPG,
  cambia sus rutas en los JSON y borra el original
- `just novel-covers <slug> <isbn>=<url>…` — Descarga las portadas de las
  ediciones de una novela, las convierte a WebP con miniatura y las anota
  en su ficha (`--openlibrary` para las que falten, `--series <id>` para
  los recopilatorios)
- `just comic-covers <slug> <clave>=<url>… --source <página>` — Descarga
  portadas de un cómic (números, tomos por ISBN o `tomo-<n>`, grapas en
  castellano con `castellano-<n>`), las convierte a WebP con miniatura y
  las anota en su ficha (`--collection <id>` para los tomos de varias series)
- `just screen-posters <slug> --source <página> <idioma>=<url>…` — Descarga
  los carteles de una película o serie (`en`, `es` o `pt`), los convierte a
  WebP con miniatura y los anota en su ficha
- `just import-sales` — Muestra las ventas aprobadas de Adtraction y Awin
  que se importarían a Umami, sin enviarlas (la importación real la hace
  `umami-report.yml` cada mes)
- `just import-amazon <csv> --month AAAA-MM` — Importa a Umami el informe
  «Producto vinculado» de Amazon de ese mes (descargado a mano en CSV, con
  el intervalo de ese mes; `--dry-run` para probar). El CSV nunca se sube
- `just screenshots <slug> --steam` — Descarga capturas oficiales de un
  videojuego, las convierte a WebP y las anota en su ficha (`--source
<página> <url>…` para GOG, webs oficiales o kits de prensa)

Ejecutar un test individual:
`npx vitest run src/utils/imageResolver.test.ts`

## Arquitectura

**Diseño:** sistema propio sobre Tailwind 4. Los colores son tokens
semánticos (`bg`, `surface`, `well`, `fg`, `prose`, `muted`, `line`, `accent`,
`accent-solid`, `on-accent`, `accent-soft`, `focus`) definidos para el
tema claro y el oscuro en `src/styles/globals.css`; los componentes no usan
otros colores ni la variante `dark:` para ellos, y `contrast.test.ts` exige
AA. El rojo es el único acento: acción principal (comprar), castellano,
elemento activo y foco. Fuentes Geist y Geist Mono (cifras, fechas, ISBN).
Los títulos usan la escala de `headingClass` (`styles.ts`): sección, título de
bloque, grupo de una lista (versalitas grises) y elemento; nada de tamaños
sueltos. En las listas de libros va primero el título original y, debajo, el de
castellano con `SpanishMark`. Los componentes base están en `src/components/ui/` (botón, tarjeta,
insignia, buscador, control segmentado, navegación por secciones, tablas,
cabecera de página). Sin animaciones de entrada ni degradados. El tema se
aplica antes de pintar con el script en línea de `index.html` (el mismo
criterio que `src/utils/theme.ts`) y el botón usa `useTheme`.

**Stack:** React 18 + TypeScript + Vite + Tailwind CSS + Zustand
(estado) + React Router v6

**Capa de datos:** Los productos están en archivos JSON en
`data/{2014,2024}/products/`, organizados por directorios numerados
de categoría (ej. `01_books/01_core_rules/001_phb.json`). Cada JSON
sigue el esquema de `data/schemas/product.jsonschema`. Los archivos
se importan en tiempo de build mediante `import.meta.glob` de Vite.
El servicio `dataLoader.ts` enriquece los datos `Product` en objetos
`ProductWithMeta` con campos derivados (slug, idiomas, rango de fechas).

**Estructura de producto:** Cada producto tiene un `code` (ej. "PHB")
y un array de `publications` — múltiples ediciones/idiomas/portadas
del mismo producto. Tipos de publicación: `book`, `boxed_set`,
`accessory`. Ediciones: `5e` (2014) y `2024`. La fecha de cada publicación
puede ser un año, un mes o un día (`2027`, `2027-02`, `2027-02-16`); una de año
o de mes cuenta como salida cuando acaba su periodo, y se compara, ordena y
muestra siempre con `src/utils/partialDates.ts`, nunca como texto. La edición
en castellano anunciada por Wizards sin título va en `spanish_announcement`
(fecha y fuente oficial) y se quita al dar de alta la publicación en
castellano: nunca se traduce un título.

**Reseñas:** los libros de 2014 y 2024 llevan en `reviews` reseñas de
medios de la lista cerrada `data/review-outlets.json` (esquema
`review-outlets.jsonschema`, con la escala de la nota de cada medio). Cada
una lleva un resumen propio en castellano (nunca texto copiado del medio)
y la nota tal cual la da el medio. No se calculan medias ni se emiten
como `Review`/`AggregateRating`. Los tests validan los productos contra
`product.jsonschema` y las reglas cruzadas de las reseñas, y exigen al
menos una a todo libro publicado hace más de 90 días. `MediaReviews.tsx` las pinta en
la ficha. Para darlas de alta, usar la skill `add-review`.

**Videojuegos:** cada juego es un JSON en
`data/videogames/games/<década>/<slug>.json` (esquema
`data/schemas/videogame.jsonschema`) con sus lanzamientos por plataforma
y edición, el castellano de cada uno (solo si está confirmado; sin dato
cuenta como solo en inglés), notas y enlaces de compra. Las notas son
solo de Metacritic y OpenCritic (cifra, escala y enlace a la página del
agregador); en Metacritic la primera de cada URL es la de la plataforma
principal, la que `just check-scores` compara con el JSON-LD.
`videogameLoader.ts` los enriquece en `VideogameWithMeta`.
Pueden llevar hasta tres vídeos oficiales de YouTube (`videos`), solo de
la editora, la desarrolladora, una plataforma o Wizards; su miniatura se
guarda en `public/images/videogames/<slug>/video-<id>.jpg` y el
reproductor de `youtube-nocookie.com` solo se carga al pulsar
(`YouTubeVideo.tsx`), para no contactar con YouTube antes.
También hasta seis capturas oficiales (`screenshots`, con su página de
origen) en WebP con miniatura `-thumb.webp`, en `ScreenshotGallery.tsx`.
`data/videogames/inventory.md` es la lista maestra: un test exige que
cada ficha esté en ella y al revés. Para dar de alta juegos, usar la
skill `add-videogame`.

**Merchandising:** productos con licencia oficial de D&D desde 2014 que
no son de reglas (libros licenciados y librojuegos, figuras y juguetes,
juegos de mesa y cartas, dados y accesorios de dados, y papelería y regalo:
diarios, puzles, tarot, postales). Los dados solo entran si se
pueden comprar en España, con enlace de compra. Cada artículo es un JSON en
`data/merchandising/items/<grupo>/<slug>.json` (esquema
`data/schemas/merchandise.jsonschema`) con sus ediciones por idioma; las
de castellano indican si salieron en España (`spain`).
`merchandiseLoader.ts` los enriquece en `MerchandiseWithMeta`.
`data/merchandising/inventory.md` es la lista maestra (un test exige que
cada ficha esté en ella y al revés). Para dar de alta artículos, usar la
skill `add-merchandise`.

**Novelas:** todas las novelas oficiales de D&D en inglés (desde 1978)
con todas sus ediciones en inglés y en castellano. Cada novela es un JSON
en `data/novels/<mundo>/<slug>.json` (esquema
`data/schemas/novel.jsonschema`); las series y sus recopilatorios
(volúmenes con varias novelas, que se guardan una sola vez) están en
`data/novels/series.json`. Las antologías de relatos no tienen ficha:
están en `data/novels/anthologies.json` (esquema
`novel-anthology.jsonschema`) y se muestran en las fichas de las novelas
de las series o novelas con las que se relacionan. Son cientos de fichas,
así que sus datos no van en el bundle principal: un plugin de `vite.config.ts` genera
`virtual:novels-index` (índice ligero del listado, en un trozo aparte) y
`virtual:novels-latest` (total y últimas, para la portada); cada ficha y
`series.json` son trozos aparte. Las páginas leen de la caché síncrona de
`novelLoader.ts` (`useNovelIndex`, `useNovel`); `entry-server.tsx` la
llena entera y `main.tsx` precarga lo de la ruta antes de hidratar.
`data/novels/inventory.md` es la lista maestra (un test exige que cada
ficha esté en ella y al revés). Para dar de alta novelas, usar la skill
`add-novel`.
Las novelas pueden llevar `reviews` (mismo esquema común
`review.jsonschema` y medios que los libros, pero sin cobertura
obligatoria y solo con URL pública) y `bestseller`: la primera semana en
la lista de superventas del NYT, con la lista (tapa dura o bolsillo) y su
fuente, normalmente el PDF semanal de hawes.com. Nunca valoraciones de
usuarios (Goodreads, Amazon…). La lista de medios está en
`src/services/reviewOutlets.ts` y el componente de reseñas, compartido con
los libros, es `src/components/common/MediaReviews.tsx`.
Las guías de orden de lectura (`/guias/orden-de-lectura-*`) y la de
novelas en castellano se generan desde el índice; el orden de cada una
está en `data/novels/reading-orders.json` (series enteras o novelas
sueltas).

**Cómics:** todos los cómics oficiales de D&D en inglés y todo lo publicado
en castellano (también las series solo españolas, con `language`), una
ficha por serie en `data/comics/<editorial>/<slug>.json` (esquema
`data/schemas/comic.jsonschema`) con sus números (`issues`) y sus ediciones:
tomos con `contents` (qué números recogen) y grapas en castellano
(`format: "issue"` con sus propios números). Los tomos de varias series van
una vez en `data/comics/collections.json`. Como novelas, un plugin de
`vite.config.ts` genera `virtual:comics-index` (listado, en un trozo aparte),
`virtual:comics-stats` (portada) y `virtual:comics-related` (los cómics que
enlazan a cada novela, videojuego, artículo o libro, para sus fichas); cada
serie es un trozo aparte y las páginas leen de la caché de `comicLoader.ts`.
`data/comics/inventory.md` es la lista maestra. Las series sin ninguna
portada están en `PENDING_COVERS` de `comicLoader.test.ts`. Para dar de alta,
usar la skill `add-comic`.

**Cine y series:** películas, series, documentales y episodios sueltos
de D&D. Cada obra es un JSON en `data/screen/<tipo>/<slug>.json` (tipos
`films`, `series`, `documentaries`, `episodes`; esquema
`data/schemas/screen.jsonschema`), oficial (licencia de TSR, Wizards o
Hasbro) o no oficial (sin licencia pero con D&D como tema principal, con
`unofficial_reason`). Lleva sinopsis propia, estrenos por país y medio,
ediciones físicas en España (solo Amazon), hasta dos carteles
(`poster-<idioma>.webp` en `public/images/screen/<slug>/`), hasta tres
tráileres de canales oficiales con su idioma (mismo reproductor y
miniaturas locales que los videojuegos, `src/components/common/YouTubeVideo.tsx`)
enlaces a IMDb y FilmAffinity y su web oficial (`official_url`) si sigue
activa. Las relaciones con novelas,
merchandising y videojuegos solo se guardan en la ficha de la obra;
`screenLoader.ts` calcula el sentido inverso. Va en el bundle principal.
`data/screen/inventory.md` es la lista maestra (un test exige que cada
ficha esté en ella y al revés). Para dar de alta obras, usar la skill
`add-screen`. Prime Video y otras plataformas solo se enlazan si se acepta
su programa de afiliados.

**Otros juegos de rol:** juegos de la familia de D&D que no son de
Wizards (los que derivan de D&D o usan sus licencias abiertas, y grandes
de fantasía como Daggerheart), juegos de otras familias (más abajo) y libros
de otras editoriales para 5E,
claramente separados de lo oficial. Tres tipos de ficha en `data/rol/`:
licencias (`licenses/<slug>.json`, esquema `license.jsonschema`),
sistemas, una ficha por edición de un juego, con sus licencias y sus
derivaciones tipadas (`systems/<slug>.json`, `rpg-system.jsonschema`) y
libros con sus ediciones en inglés y en castellano
(`books/<sistema>/<slug>.json`, `rpg-book.jsonschema`). Entra todo lo
publicado en castellano y, de lo que solo está en inglés, los libros
principales (`core`) de los sistemas grandes y el catálogo de las
editoriales destacadas (`FEATURED_PUBLISHERS` en `src/utils/rpg.ts`). De las
dos adaptaciones a 5E de El Anillo Único (Adventures in Middle-earth y The Lord
of the Rings Roleplaying, `FULL_CATALOG_SYSTEMS`) entra todo, como del resto de
la Tierra Media.
Los juegos OSR y NSR llevan `movement` en su sistema (con texto propio
en `/rol#osr-y-nsr` que avisa de que la definición no es precisa) y de
ellos entra, además, la línea impresa propia en inglés (editorial del
sistema o `line_publishers`), con `format` en cada edición y al menos una
impresa (`movementBookProblem` en `src/utils/rpg.ts`). Si la editorial o el
autor ofrecen el libro gratis (Codex de la Marca, su web), la edición lo
enlaza con `free_download`, un botón aparte que no es de compra. Las ediciones
financiadas en micromecenazgo llevan `crowdfunding` (plataforma, enlace y
fecha de cierre): la ficha dice «En campaña en…» o «Financiado en…» comparando
con `virtual:build-date`, y las abiertas salen en «En micromecenazgo» de
`/novedades` (`campaignEntries` en `scripts/releases.mjs`). De los juegos de La
Marca del Este entra todo lo oficial, también accesorios (formato
`accessory`), novelas y PDF liberados en Codex.
Los libros que los creadores originales de un mundo publican por su cuenta
para 5E y 5.5E (Keith Baker con Eberron y Ed Greenwood con los Reinos Olvidados,
`SETTING_CREATORS` en `src/utils/rpg.ts`) entran aunque solo estén en inglés o en
PDF de DMs Guild, si el creador firma primero o es uno de tres autores como
máximo. Llevan `creator` y el mundo del creador en `settings`, cuelgan de
`dnd-5e-2014` o `dnd-5e-2024`, enlazan a DMs Guild y su ficha avisa de que no son
oficiales.
Los juegos sin relación con D&D (Aquelarre y, por oleadas, la Tierra Media, La
Llamada de Cthulhu, Traveller y Vampiro) van en el bloque «Otras familias» de
`/rol`: su sistema lleva `dnd_family: false` (`isOtherGame`), entra todo su
catálogo de rol en inglés y en castellano (y las ediciones en catalán de Devir,
`language: catalan`), y `line_publishers` lista las
editoriales con licencia, de las que tiene que ser toda edición
(`otherGameBookProblem`), lo que deja fuera los programas comunitarios. No salen
en el árbol (`treeSystems` en `src/utils/rpgTree.ts`) ni en `/reglas`.
Los sistemas de D&D tienen ficha mínima que enlaza al catálogo oficial
(`official_catalog`). Como en novelas, un plugin de `vite.config.ts`
genera `virtual:rpg-index` (licencias, sistemas y resumen de los libros)
y `virtual:rpg-stats` (recuentos para la portada); cada libro es un trozo
aparte y las páginas leen de la caché de `rpgLoader.ts` (`useRpgIndex`,
`useRpgBook`). `data/rol/inventory.md` es la lista maestra (un test exige
que cada ficha esté en ella y al revés). Para dar de alta, usar la skill
`add-rpg`.

**Ediciones anteriores de D&D:** sección propia en `/ediciones`, fuera de
«Otros juegos de rol», con el mismo modelo y los mismos datos de `data/rol/`:
una edición es un sistema con `official: true` y sin `official_catalog`
(`isDndEdition` en `src/utils/rpg.ts`, que con `systemPath` y `bookPath` da
la URL de cada sistema y libro). Llevan todos los libros impresos de Wizards
de la edición, aunque solo salieran en inglés, con su edición de Devir si la
hubo. Están descatalogados: el único enlace de compra permitido es el de
DMsGuild (PDF e impresión bajo demanda de Wizards), en la edición en inglés;
un test lo exige y `just affiliate-coverage` solo revisa esa tienda. Las fichas son `RpgSystemPage` y
`RpgBookPage` con `section="ediciones"`; `/rol/dnd-3-5` redirige con
`public/_redirects`.

**Reglas comparadas:** sección `/reglas` que compara cómo resuelve cada
sistema las mismas preguntas: las nueve ediciones oficiales de D&D
(`RULES_DND_EDITIONS`) y, aparte y marcados como no oficiales, once juegos de
la familia (`RULES_OTHER_GAMES`: Pathfinder 1E y 2E, Starfinder 1E y 2E,
13th Age y 13th Age 2E, Tales of the Valiant, Level Up, Daggerheart, Dungeon
Crawl Classics y Shadowdark) y, en un tercer bloque agrupado por movimiento,
los juegos OSR y NSR de `/rol` con libro básico disponible (`RULES_OSR_NSR`;
los demás se añaden cuando llega su libro). Los tests exigen a todos los 22
temas y perfil.
Datos en `data/reglas/`: `temas.json` (catálogo cerrado de temas en forma de
pregunta), `ejes.json` (ejes del perfil de estilo), `conceptos/<id>.json`
(glosario: nombre en castellano, en inglés, término oficial de cada sistema con
una nota donde la regla cambia, y un párrafo comparativo por bloque, `comparison`:
ediciones de D&D, otros juegos y OSR y NSR, obligatorio en cada bloque con
términos),
`sistemas/<slug>.json` (respuestas y perfil de estilo), `impresiones.json` y
`vocabulario-vigilado.json`, con esquemas `rules-*.jsonschema`. Todo dato
lleva referencia (libro del catálogo, idioma, impresión y página). El
vocabulario de referencia es el SRD 5.2.1 en castellano; el término de cada
sistema solo se exige en castellano si tiene un libro básico ya publicado en
castellano (`systemsInSpanish` mira la fecha). Lo que un sistema no
responde lo hereda de su derivación solo si es `revision` o `compatible`
(`src/utils/rules.ts`). Las citas literales solo salen de documentos con
licencia abierta, y `/reglas/avisos` reúne sus avisos (CC-BY, OGL con Section
15, ORC) a partir de las citas (`src/utils/rulesLicenses.ts`). Los tests
validan esquemas, referencias, términos, vocabulario, inventario y cobertura
(`src/services/rulesData.test.ts`). `virtual:rules-index` (temas, sistemas,
resumen de conceptos, títulos y enlaces de los libros citados y avisos) va en
un trozo aparte; conceptos y respuestas, en trozos propios
(`rulesLoader.ts`). El comparador (`/reglas/comparar`) lleva `noindex` y se
prerenderiza vacío. Los perfiles dan las recomendaciones «Si te gusta…,
prueba…» (`src/utils/rulesRecommendations.ts`): hasta tres sistemas a distancia
2 como mucho (suma de diferencias de nivel por eje), primero los no relacionados
(otra `family`, otro linaje y sin derivación directa), uno por familia y por
linaje, por fecha y nombre. El linaje sube las derivaciones `compatible` y
`revision` hasta una edición oficial de D&D: agrupa los retroclones (OSE,
Labyrinth Lord… con D&D básico) y los juegos de Into the Odd.
Salen en la hoja de reglas (`recommendations` del índice) y, con el resumen del
perfil y las «Reglas en breve» (el `summary` de los temas de `BRIEF_TOPICS`), en las
fichas de `/rol` y `/ediciones` mediante `virtual:rules-profiles`, un módulo pequeño
que se importa de forma estática. El glosario enlaza cada
sistema a su hoja y a su ficha. Para dar de alta, usar la skill `add-rules`.

**Rutas:** `/catalogo` (catálogo completo), `/2014` y `/2024` (páginas
de edición con categoría opcional), `/producto/:edition/:code` (detalle
de producto), `/videojuegos` (listado), `/videojuego/:slug` (ficha), `/merchandising`
(listado), `/merchandising/:slug` (ficha), `/novelas` (listado, con
`?mundo=` y `?serie=`), `/novela/:slug` (ficha), `/comics` (listado, con
`?editorial=`, `?mundo=` y `?epoca=`), `/comic/:slug` (ficha), `/cine-y-series` (listado),
`/cine-y-series/:slug` (ficha), `/rol` (otros juegos de
rol), `/rol/:sistema` y `/rol/:sistema/:libro` (fichas), `/ediciones`
(ediciones anteriores de D&D), `/ediciones/:edicion` y
`/ediciones/:edicion/:libro` (fichas), `/licencias` y `/licencia/:slug`,
`/novedades` y `/novedades/:mes` (resumen mensual), `/reglas` (reglas
comparadas), `/reglas/temas/:tema`, `/reglas/:concepto`,
`/reglas/sistemas/:sistema`, `/reglas/comparar` y `/reglas/avisos`, `/buscar?q=` (buscador
global, con `noindex` y fuera del sitemap).

**Buscador global:** la caja de la cabecera y de la portada (`SearchBar`,
con `useSiteSearchInput`) lleva a `/buscar?q=` (`SearchPage`), que busca en
todas las secciones a la vez con `src/utils/siteSearch.ts`: un adaptador por
sección convierte sus fichas en entradas comunes (título, castellano, enlace,
miniatura y texto de búsqueda con títulos, autores o editoriales e ISBN) y
`searchSite` las agrupa por sección. Novelas, cómics y rol aportan el
`searchText` de su índice, que se descarga al abrir la página. El texto de la
URL se aplica tras hidratar, porque `/buscar` se prerenderiza vacía
(`UNLISTED_PATHS` en `scripts/prerender.mjs`). Cada listado conserva su propio
buscador; el de `/catalogo`, `/2014` y `/2024` está en `FilterPanel`.

**Guías de compra en castellano:** `/guias/rol-en-castellano`,
`/guias/aventuras-5e-en-castellano` y `/guias/cajas-de-inicio-en-castellano` se
generan desde los datos: solo salen ediciones en castellano con enlace de compra
(`src/utils/spanishGuides.ts`, con tests). Lo oficial sale de los productos; lo de rol,
de `virtual:spanish-guides`, un trozo aparte con los libros de rol a la venta en
castellano (el índice de rol no lleva enlaces de compra), que `entry-server.tsx` carga y
`main.tsx` precarga en sus rutas (`spanishGuidesLoader.ts`). Un test exige que ninguna
se quede vacía.

**Tiendas y afiliados:** `src/utils/stores.ts` resuelve el enlace de
cada tienda (Amazon, Adtraction, Awin, Instant Gaming, DriveThru; NoSoloRol y
DriveThruRPG solo en otros juegos de rol, Pathfinder Infinite, con el mismo
afiliado, solo en los PDF de Paizo de las ediciones en inglés de Pathfinder y
Starfinder, DMsGuild solo en ediciones
anteriores y en los libros de los creadores de los mundos, Tesoros de la Marca,
sin afiliado y sin `rel="sponsored"`, solo en los juegos de La Marca del Este, `MARCA_DEL_ESTE_SYSTEMS`); los JSON guardan
siempre la URL limpia y los IDs llegan por variables `VITE_AFFILIATE_*`
(ver README).

**Planificación:** las funcionalidades grandes se planifican con
OpenSpec en `openspec/` (`/opsx:propose`, `/opsx:apply`,
`/opsx:archive`).

**Alias de ruta:** `@` apunta a `./src` (configurado en vite.config.ts).

**Prerenderizado:** tras el build del cliente se hace un build de servidor
de `src/entry-server.tsx` (en `dist-ssr/`) y `scripts/prerender.mjs`
genera un HTML por cada URL del sitemap (`dist/producto/2014/phb.html`,
etc.) con su contenido y sus etiquetas `<head>`. Las portadas que usan
las fichas como `og:image` se convierten con `sharp` en vistas previas
ligeras de 1200×630 en `.previews/` (fuera de `dist`, en `.gitignore`), con
`manifest.json` para rehacer solo las que faltan o cuya portada cambia
(`scripts/previews.mjs`). `main.tsx` hidrata ese
HTML. Lo que pinte el primer render debe coincidir en servidor y
navegador: nada de `window` ni `localStorage` durante el render.

**Feed y página de novedades:** qué es una novedad lo decide la lógica
pura de `scripts/releases.mjs` (con tests en `scripts/releases.test.mjs`):
ediciones con fecha de mes o de día de todas las secciones y anunciados sin
fecha. `scripts/generate-feed.mjs` genera en el build `dist/feed.xml`
(Atom) con las 50 últimas ya publicadas (`scripts/feed.mjs`); se anuncia en
el `<head>` de `index.html` y en el pie. `/novedades` (`ReleasesPage`) y el
bloque de la portada leen `virtual:releases`, que un plugin de
`vite.config.ts` calcula con «hoy» en hora de Madrid: lo salido en 90 días,
lo que tiene fecha futura y lo anunciado. Como la fecha se fija en el build,
`deploy.yml` despliega también cada día a las 4:00 UTC.

**Vigilancia de novedades:** `scripts/release-watch-sources.mjs` tiene un
adaptador por fuente (WPN, RSS de D&D Beyond, Juegos de la Mesa Redonda,
Minotauro en Planeta de Libros y Google Books, con `GOOGLE_BOOKS_API_KEY`) que
devuelve elementos comunes; `scripts/release-watch.mjs` es la lógica pura (índice
de códigos y enlaces de `data/`, cruce, comparación con la pasada anterior y
mensaje). Lo corre cada día un CronJob del clúster k3s de casa
(`apps/home/catalogo/` en `k3s-logoff.cat`), con el estado en un fichero del
nodo, y avisa al chat privado de Telegram; la primera pasada solo guarda el
estado. No va en GitHub Actions: Juegos de la Mesa Redonda y Planeta bloquean
sus IP. Lo que avise se da de alta con las skills de siempre.

**Resumen mensual:** `/novedades/AAAA-MM` (`MonthlySummaryPage`) cuenta lo
que cambió en `data/` cada mes completo desde noviembre de 2026: fichas
nuevas por sección (recuento y diez de ejemplo), ediciones y fechas en
castellano y reseñas. `virtual:monthly-summaries` lo calcula en el build con
el historial de git (`scripts/git-history.mjs` compara la última revisión
anterior al día 1 de cada mes en hora de Madrid; `scripts/monthly-summary.mjs`
es la lógica pura, con tests). Por eso `deploy.yml` clona con
`fetch-depth: 0`; en un clon superficial el build de producción falla.
`SUMMARY_TODAY=AAAA-MM-DD` simula otro día en local.

**Despliegue:** Cloudflare Pages (proyecto `catalogodnd`) en
`catalogodnd.es`; el base path es `/` en todos los entornos.

**Imágenes en R2:** las imágenes de las fichas (carpetas de
`src/utils/hosted-image-folders.json`: `products`, `videogames`,
`merchandising`, `novels`, `comics`, `rol`, `screen` y `previews`) se guardan
en `public/images/`, pero en producción se sirven desde el bucket de R2
`catalogodnd-images` en `https://img.catalogodnd.es`, con la misma ruta. Lo
decide `VITE_IMAGES_URL`, que solo define `deploy.yml`: sin ella (`just dev`,
`just build` en local) todo sale de `public/`. Las URL se forman siempre con
`imageUrl` (`<img>`, vía `resolveImageSrc`) y `absoluteImageUrl` (`og:image`,
JSON-LD) de `constants.ts`; nunca `${SITE_URL}${imagen}`. Las imágenes del
sitio (logo, `og.png`, `sin-portada.svg`, `platforms/`) siguen en Pages. El
despliegue restaura `.previews/` de la caché de Actions, construye, sube a R2
con rclone (`copy --checksum`, nunca borra) lo nuevo o cambiado y después
publica en Pages. `scripts/check-dist.mjs`, al final del build, quita de `dist`
las imágenes de fichas si está `VITE_IMAGES_URL` y falla si lo que va a Pages
pasa de 18.000 ficheros (el límite de Pages es 20.000).

## Pre-commit

Husky + lint-staged ejecuta ESLint y Prettier sobre archivos `.ts`,
`.tsx`, `.js`, `.jsx`, `.mjs` staged antes de cada commit. Los archivos
`.md` pasan por markdownlint y Prettier.

## Idioma

La interfaz, el README, los mensajes de commit y todo el contenido
visible al usuario están en castellano. Los datos de productos incluyen
publicaciones tanto en inglés como en castellano.
