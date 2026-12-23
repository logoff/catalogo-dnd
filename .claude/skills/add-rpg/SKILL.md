---
name: add-rpg
description: Añadir licencias abiertas, sistemas o libros a la sección «Otros juegos de rol» (Pathfinder, Starfinder, Tales of the Valiant, Daggerheart, 13th Age, Level Up, libros de terceros para 5E, y juegos de otras familias como Aquelarre, La Llamada de Cthulhu, Traveller, Vampiro o los de la Tierra Media). Usa esta skill cuando el usuario quiera dar de alta un juego, una licencia o un libro de la sección, completar una entrada del inventario o cargar un lote.
argument-hint: "[título, sistema o lote del inventario]"
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, WebFetch, WebSearch
---

# Añadir a «Otros juegos de rol»

La lista maestra está en `data/rol/inventory.md`: toda licencia, sistema
o libro que se añada debe estar ahí. Si no está, consulta al usuario si
entra según el alcance de `rpg-systems` y `rpg-books` (specs en
`openspec/specs/` o, mientras no se haya archivado la change, en
`openspec/changes/<cambio>/specs/`).

## Argumentos

`$ARGUMENTS`

## Alcance

- **Sistemas de la familia de D&D:** los que derivan de D&D o se publican
  bajo sus licencias abiertas (OGL, SRD, ORC) y los grandes juegos de
  fantasía comparables, como Daggerheart. Los juegos de otras familias van
  en su propio bloque (abajo).
- **Otras familias** (bloque «Otras familias» de `/rol`): juegos sin
  relación genealógica con D&D que el catálogo cubre por oleadas (Aquelarre,
  la Tierra Media, La Llamada de Cthulhu, Traveller, Vampiro/Mundo de
  Tinieblas). Su sistema lleva **`dnd_family: false`** (sin el campo, el
  sistema entra en el árbol de D&D) y nunca `movement`, `official` ni
  `official_catalog`; solo deriva de sistemas de su mismo bloque. No entran
  en `/rol/arbol` ni en `/reglas`. Entra **todo su catálogo de rol, en inglés
  y en castellano**: básicos, suplementos, aventuras, ambientaciones, cajas y
  accesorios de juego (pantallas, mapas), impresos o en PDF de la editorial,
  con `format` en cada edición. `line_publishers` lista las editoriales con
  licencia de la línea en cualquier idioma, la titular incluida (por
  defecto, `publisher`), y toda edición de sus libros tiene que ser de una de
  ellas, con la misma grafía (lo comprueba `otherGameBookProblem`). Fuera:
  programas comunitarios (Miskatonic Repository, Storytellers Vault, el de
  Mongoose en DriveThru), novelas, juegos de mesa y de cartas y revistas. Si
  un juego tiene versiones para 5E (Adventures in Middle-earth), esas van en
  la familia de D&D, colgando de `dnd-5e-2014` o `dnd-5e-2024`.
- **OSR y NSR:** sistemas con `movement` (`osr` si derivan de una edición
  de D&D y siguen siendo compatibles, directamente o a través de otro OSR;
  `nsr` si solo se inspiran en ellas, con derivación `inspiration`). La
  definición no es precisa: ante la duda, pregunta al usuario. Entra todo
  lo publicado en castellano y la línea impresa propia en inglés (la
  editorial del sistema o las de `line_publishers`): suplementos,
  aventuras, cajas y pantallas (`format: screen`). Cada edición lleva
  `format` y al menos una debe ser impresa (vale la impresión bajo
  demanda). Entra todo lo publicado en castellano aunque esté agotado, también los zines impresos. Fuera: material de terceros solo en inglés y libros solo en PDF. La constancia de la impresión sale de la tienda de la
  editorial, del formato impreso en DriveThruRPG o de un ISBN.
- **Libros:** todo lo publicado o anunciado en castellano de esos
  sistemas; de lo que solo está en inglés, los principales (básicos y caja
  de inicio, con `core: true`) de los sistemas grandes y el catálogo
  impreso principal de las editoriales destacadas (`FEATURED_PUBLISHERS`
  en `src/utils/rpg.ts`, hoy Kobold Press). De los sistemas de
  `FULL_CATALOG_SYSTEMS` (Adventures in Middle-earth y The Lord of the Rings
  Roleplaying) entra todo su catálogo, como de los juegos de otras familias.
  Sin packs de tienda,
  suscripciones ni contenido solo digital de plataformas comunitarias.
- **Lo oficial de D&D no se duplica:** los sistemas de D&D de 5E tienen
  ficha mínima con `official` y `official_catalog`, y sus libros siguen en
  el catálogo oficial. Los libros de otras editoriales para 5E cuelgan de
  `dnd-5e-2014` o `dnd-5e-2024`.
- **Creadores originales de un mundo** (`SETTING_CREATORS` en
  `src/utils/rpg.ts`: Keith Baker con Eberron y Ed Greenwood con los Reinos
  Olvidados): entra todo lo que publican por su cuenta para 5E y 5.5E,
  aunque solo esté en inglés o en PDF de DMs Guild, si el creador firma
  primero o es uno de tres autores como máximo. Fuera las versiones para
  Roll20 y Fantasy Grounds, los lotes, las traducciones a otros idiomas y lo
  que solo se vende como módulo de mesa virtual. Llevan `creator`, el mundo
  del creador en `settings` y el enlace de DMs Guild en la edición inglesa,
  con `format` (`pdf`, o `hardcover`/`paperback` si hay impresión bajo
  demanda). Para encontrarlos, la búsqueda por autor de DMs Guild en Chrome
  (`/en/browse?authorName="<nombre>"`, 30 por página; las fichas son una SPA
  y se leen con `innerText` tras navegar). Las portadas están en
  `d1vzi28wh99zvq.cloudfront.net/images/8957/<id>.webp`, que responde a curl.
- **Ediciones anteriores de D&D** (sección `/ediciones`, inventario en su
  propia lista): sistemas con `official: true` y sin `official_catalog`
  (`dnd-3e`, `dnd-3-5`…). Entran todos los libros impresos de Wizards de
  la edición (básicos, cajas de inicio, suplementos, ambientaciones y
  aventuras), aunque solo salieran en inglés; fuera pantallas, hojas de
  personaje, miniaturas, Dungeon Tiles, revistas y material con licencia
  de otras editoriales (Dragonlance de Sovereign Press). **Solo DMsGuild**:
  están descatalogados; si DMsGuild vende el PDF o la impresión bajo demanda
  de Wizards, su enlace va en la edición en inglés (ningún otro). Si una
  caja solo se vende por partes, un enlace por libro con `variant` («Player's
  Manual», «DM's Rulebook»). Para buscar, la API pública
  `api.drivethrurpg.com/api/vBeta/products?keyword=…&siteId=10` (Wizards es
  `publisherId` 44); la web da 403 a curl. Los básicos llevan sufijo de edición en
  el slug (`players-handbook-3-5`) y `core: true`.

## Reglas de los datos

- **Nada inventado.** Cada dato sale de una fuente citable: la web de la
  editorial o del titular de la licencia y, solo si no existe, una tienda.
  Si no se encuentra, el campo se omite. La web de Devir y algunas otras
  necesitan Chrome; holocubierta.com está bloqueada para la extensión:
  usa tiendas y distribuidoras (SD Distribuciones, Dracotienda, Agapea).
- **Textos propios en castellano**, sin copiar a la editorial ni a las
  tiendas, y siempre en dos párrafos separados por `\n\n`:
  - licencia: qué es y qué permite; qué no permite y quién la usa. Sin
    interpretación jurídica.
  - sistema: qué es y cómo se juega; por qué importa y si está en
    castellano.
  - libro: qué trae; para quién es y con qué se complementa.
- **Licencias:**
  - `kind`: `license` (texto legal), `reference_document` (SRD, con
    `published_under` y la fecha desde la que se publica bajo cada
    licencia) o `community_license` (licencia de un editor para su juego).
  - Al menos un enlace oficial. Los cambios de estado (revocaciones
    anunciadas o retiradas, cambios de versión) van en `status_notes` con
    fecha y fuente.
- **Sistemas:**
  - Una ficha por edición de un juego (`pathfinder-1e`, `pathfinder-2e`),
    con `family` común.
  - `features`: tres o cuatro características cortas.
  - `movement` y `line_publishers` solo en los OSR y NSR (los tests
    comprueban que el OSR llega a D&D sin pasar por `inspiration` y que el
    NSR llega con ella).
  - `licenses`: cada una con `since` (fecha o versión, como «Remaster
    (2023)») y `note` si hace falta. Vacío si no tiene licencia abierta.
  - `derived_from`: solo la relación directa y reconocida, con `kind`
    (`revision`, `compatible`, `major_rewrite`, `inspiration`),
    `via_license` si deriva a través de una licencia y `note` que la
    matice (obligatoria en `inspiration`). Si la relación es difusa, mejor
    `inspiration` con nota que un tipo más fuerte; ante la duda, pregunta
    al usuario.
- **Libros:**
  - En los juegos de otras familias entran también las ediciones en catalán de Devir
    (`language: catalan`); fuera las de otras editoriales.
  - Un libro con edición en inglés y en castellano es una sola ficha con
    las dos ediciones (cada una con su editorial, fecha, formato, ISBN y
    portada). Los tomos de una senda de aventuras tienen ficha propia.
  - `license` solo si el libro no usa las licencias de su sistema (por
    ejemplo, un libro del Remaster de Pathfinder 2E usa `orc`) o `none`
    si solo se declara compatible.
  - Portadas en `public/images/rol/<slug>/<idioma>.webp` (600 px de ancho)
    con miniatura `<idioma>-thumb.webp` (240 px), convertidas con `sharp`.
  - **URLs de compra limpias**, sin parámetros de afiliado, y solo a
    tiendas del esquema: `amazon`, `juegos_mesa_redonda`, `nosolorol`,
    `casa_del_libro` y `drivethrurpg` (ediciones anteriores: solo
    `dmsguild`; juegos de La Marca del Este: también
    `tesoros_de_la_marca`, la tienda del grupo, sin afiliado). En los OSR y NSR se revisa DriveThruRPG en las ediciones
    en inglés en lugar de Amazon, y JMR y Casa del Libro en las de
    castellano. `just affiliate-coverage` lista las que faltan; lo
    que se revisa y no está a la venta va con su motivo en
    `data/affiliate-exceptions.json`.
  - **Descarga gratuita:** si la editorial o el autor ofrecen gratis y de
    forma legal el libro (Codex de la Marca, su web, un enlace de Google
    Drive publicado por el autor), la edición lleva `free_download` con esa
    URL. No es una tienda ni cuenta como enlace de compra. En los OSR y NSR
    basta para que entre un libro solo en PDF.
  - **Micromecenazgo y preventas:** si la edición se financió o se está financiando en una campaña (Verkami, Kickstarter, Gamefound, BackerKit, Lánzanos, Ulule o el mecenazgo de la propia editorial en su tienda, `editorial`, como hacen Nosolorol o The Hills Press), lleva `crowdfunding` con `platform`, `url` y `end` (fecha de
    cierre, AAAA-MM-DD). Solo campañas conseguidas o abiertas; si la página
    no da la fecha de cierre, se toma de «Proyecto conseguido el…» o de los
    días que quedan. Mientras sigue abierta, sale en «En micromecenazgo» de
    `/novedades`; no es una tienda ni cuenta como enlace de compra. La lista de proyectos financiados de Verkami (`/discover/projects/by/money_raised/category/47-rpgs?page=N`) sirve para encontrar las campañas. Las fechas de las ediciones en castellano salen de la campaña o la preventa y, si no hay, del alta del producto en la tienda de la editorial (en WooCommerce, `/wp-json/wp/v2/product/<id>?_fields=date`).
  - **Rol español de la familia de D&D:** entra todo, también lo pequeño y lo
    que solo se vende en Lulu o en la tienda de la editorial (con su
    excepción de afiliado); los libros de aventuras «para D&D o cualquier
    juego de fantasía» cuelgan de `dnd-5e-2014` con `license: none`.
  - **La Marca del Este** (`MARCA_DEL_ESTE_SYSTEMS` en `src/utils/rpg.ts`):
    entra todo lo oficial del grupo, también accesorios (`format:
    accessory`, `kind: other`), novelas y aventuras solo en PDF si están
    liberadas en Codex; fuera el material no oficial de la comunidad.
    Tesoros de la Marca expone su catálogo en
    `/wp-json/wc/store/v1/products?category=193` (enlace solo si
    `is_in_stock` y `is_purchasable`).

## Fuentes recomendadas

- **Ediciones anteriores de D&D:** páginas de producto de wizards.com
  archivadas en archive.org (fecha, ISBN, portada) y, si no hay copia, Open
  Library por ISBN. Las ediciones de Devir ya no están en su web: tiendas,
  distribuidoras o catálogos archivados, solo para título, fecha e ISBN.
- **Paizo:** `store.paizo.com/<producto>/` (fecha, ISBN en la página y
  portada en `og:image`).
- **Devir:** catálogo de cada línea (`devir.es/pathfinder-2-ed`) y su
  buscador (`/catalogsearch/result/?q=`), con Chrome.
- **Nosolorol:** `nosolorol.com/srd-5-edicion` y
  `nosolorol.com/talesofthevaliant`.
- **Kobold Press:** su tienda (`koboldpress.com/kpstore/`) y la lista de
  Wikipedia como apoyo.
- **OSR y NSR:** la tienda de cada editorial (muchas son Shopify:
  `/products.json` da títulos, formatos y portadas), las páginas de
  editorial de DriveThruRPG (fecha, páginas, autores, formatos e ISBN) y,
  para La Marca del Este, su web y su blog (`/wp-json/wp/v2/posts?search=`),
  Tesoros de la Marca, las tiendas españolas y Codex de la Marca
  (`codexdelamarca.com/index.xml` lista todas las entradas).
- **La Llamada de Cthulhu:** la biblioteca de rol de leyenda.net
  (`/cthulhu/biblio_lista_volumenes.php?tipo=1&pagina=N` lista todo, y cada
  `biblio_volumen.php?id=` da editorial, mes, páginas, ISBN y las ediciones
  en otros idiomas enlazadas; sus portadas son miniaturas de 150 px), la API de
  DriveThruRPG (Chaosium es `publisherId` 2 y Edge 17946; el campo `image`
  de `/products/<id>` da la portada) y la tienda de Shadowlands
  (`/wp-json/wc/store/v1/products?category=234`; la fecha está en el
  `datePublished` de cada página).
- **Licencias:** páginas de Wizards y D&D Beyond (OGL, SRD), Paizo
  (ORC), Creative Commons, Kobold Press (Black Flag), Darrington Press
  (DPCGL) y EN Publishing (A5E SRD).

## Pasos

1. **Buscar la entrada en el inventario** y comprobar que entra en el
   alcance.
2. **Dar de alta lo que falte antes**: la licencia antes que el sistema
   que la usa, y el sistema antes que sus libros (los tests exigen que
   todas las referencias existan).
3. **Reunir los datos** con las fuentes de arriba y descargar las
   portadas fuera del repositorio (en el directorio temporal), antes de
   convertirlas.
4. **Escribir el JSON**:
   - `data/rol/licenses/<slug>.json` (`license.jsonschema`)
   - `data/rol/systems/<slug>.json` (`rpg-system.jsonschema`)
   - `data/rol/books/<sistema>/<slug>.json` (`rpg-book.jsonschema`)
5. **Pedir al usuario que revise** las descripciones y las derivaciones.
6. **Marcar la ficha en el inventario**: cambia `pendiente` por el slug en
   la columna «Ficha».
7. **Verificar** con `just check` (esquemas, nombres de archivo,
   referencias, ciclos de derivación, alcance de los libros solo en
   inglés, descripciones, ISBN, portadas, URLs e inventario) y, si hace
   falta, mira la ficha con `just dev` en `/rol/<sistema>/<libro>`,
   `/rol/<sistema>` o `/licencia/<slug>`.

## Ejemplos

- `data/rol/licenses/srd-5-1.json`: documento de referencia publicado
  bajo dos licencias, con su fecha.
- `data/rol/systems/pathfinder-2e.json`: sistema con cambio de licencia
  en una revisión y derivación de su primera edición.
- `data/rol/books/pathfinder-2e/player-core.json`: libro principal con
  edición en inglés y en castellano y licencia propia.
