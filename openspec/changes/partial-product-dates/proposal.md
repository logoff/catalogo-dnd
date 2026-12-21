# Proposal

## Why

Las fichas de los libros y accesorios de 2014 y 2024 solo admiten fechas de día
completo, así que lo que Wizards anuncia con menos precisión se queda fuera:
Dark Sun, D&D | Star Wars y Greyhawk salen en 2027 y figuran como «sin fecha», y
la edición en castellano de D&D: World of Warcraft, anunciada oficialmente para
2027 en D&D Beyond, no aparece en ningún sitio porque aún no
tiene título en castellano y nunca se traduce uno por nuestra cuenta. Los
videojuegos y los libros de rol ya aceptan fechas incompletas; los productos
son la sección donde más falta hace, sobre todo en la guía «¿Cuándo sale en
castellano?».

## What Changes

- Las publicaciones de los productos de 2014 y 2024 aceptan fechas de año
  («2027»), de mes («2027-02») o de día, con el mismo formato que los
  videojuegos y los libros de rol.
- Una fecha incompleta cuenta como publicada solo cuando ha pasado todo su
  periodo (el año o el mes enteros), nunca por comparar el texto.
- Nuevo dato de producto: el anuncio oficial de la edición en castellano sin
  título (`spanish_announcement`, con fecha incompleta y enlace a la fuente
  oficial). Desaparece cuando se da de alta la publicación en castellano: no
  pueden convivir.
- La ficha del producto, los listados, la guía «¿Cuándo sale en castellano?»,
  el JSON-LD y `just novedades` muestran las fechas con la precisión que se
  conoce («2027», «febrero de 2027») y el anuncio como «Edición en castellano
  anunciada para 2027».
- `/novedades` incluye el anuncio en castellano entre los
  anunciados, en el filtro de castellano.
- Se cargan los casos reales: Dark Sun (sus cuatro productos), D&D | Star Wars
  (dos) y Greyhawk en 2027, y el anuncio en castellano de World of Warcraft. El
  de Dark Sun solo entra si una fuente oficial lo dice de forma expresa (las
  que se han visto hasta ahora son de terceros).

Fuera de alcance: las novelas, los cómics y el resto de secciones, que siguen
con sus formatos actuales.

## Capabilities

### New Capabilities

- `product-records`: datos de las fichas de libros, cajas y accesorios de 2014 y
  2024 en lo que toca a las fechas de sus publicaciones y al anuncio de la
  edición en castellano, y cómo se muestran en la ficha, los listados y la guía
  «¿Cuándo sale en castellano?».

### Modified Capabilities

- `releases-page`: los anuncios de edición en castellano sin título entran
  entre los anunciados de `/novedades`.

## Impact

- Esquema `data/schemas/product.jsonschema` y tipos de `src/types`.
- `src/services/dataLoader.ts` (rango de fechas), `src/utils/releases.ts`
  (retrasos de traducción), `src/utils/productMeta.ts` (frases de fecha),
  `src/pages/guides/SpanishReleases.tsx`, `ProductDetail`, `ProductListItem`,
  `ProductDetailPage` (JSON-LD) y las guías que ordenan por fecha
  (`Timeline`, `WorldGuide`, `EdgeWizardsGuide`).
- `scripts/releases.mjs` (anuncio en castellano), `scripts/novedades.mjs` y sus
  tests; skills `novedades` y `add-product` y `CLAUDE.md`.
- Datos: los productos de 2024 de Dark Sun, Star Wars, Greyhawk y World of
  Warcraft.
