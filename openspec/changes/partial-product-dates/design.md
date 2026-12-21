# Design

## Context

Los productos de 2014 y 2024 (`data/{2014,2024}/products/`) guardan la fecha de
cada publicación como `"format": "date"` en `product.jsonschema`. Los
videojuegos y los libros de rol ya usan un `partialDate` (`^\d{4}(-MM(-DD)?)?$`),
`formatPartialDate` (`videogameTranslations.ts`) las pinta y
`scripts/releases.mjs` ya las trata: las de mes cuentan desde el día 1 y las de
año posterior al actual van entre los anunciados.

Hoy el código de productos compara fechas como texto en varios sitios
(`spanish.date <= today` en `productMeta.ts`, `entry.date > today` en
`Timeline.tsx`, `p.english?.date > today` en `novedades.mjs`, `localeCompare`
para ordenar). Con fechas incompletas eso falla: `"2027" <= "2027-06-10"` es
verdad, así que un libro de 2027 contaría como salido en junio. El comentario de
`productMetaLead` ya contempla fechas de año o mes y las da por salidas cuando
empieza su periodo.

## Goals / Non-Goals

**Goals:**

- Aceptar año, mes o día en las publicaciones de productos con el mismo patrón
  que videojuegos y rol.
- Un único sitio que decida si una fecha incompleta ya ha pasado y cómo se
  ordena, usado por todos los consumidores de fechas de productos.
- Un dato para el anuncio oficial de la edición en castellano sin título.

**Non-Goals:**

- Novelas, cómics, merchandising y el resto de secciones.
- Cambiar la regla de `/novedades` de que las fechas de mes cuentan desde el día
  1 (está en la especificación `releases-page` y agrupa por mes, así que no
  muestra un día falso).

## Decisions

### Patrón compartido

`product.jsonschema` define un `partialDate` idéntico al de `rpg-book.jsonschema`
y lo usan `publication.date` y `spanish_announcement.date`. Se copia en vez de
referenciarlo entre esquemas para no acoplar los esquemas de secciones
distintas; un test comprueba que los patrones coinciden.

### Utilidades de fecha en un módulo

`src/utils/partialDates.ts` (con tests) reúne:

- `periodEnd(date)`: último día del periodo (`2027` → `2027-12-31`, `2027-02` →
  `2027-02-28/29`, día → el mismo día).
- `isPast(date, today)`: una fecha de día cuenta como publicada ese mismo día
  (`date <= today`, como hasta ahora); una de año o de mes, cuando su periodo
  ha terminado (`periodEnd(date) < today`).
- `compareDates(a, b)`: ordena por `periodEnd` y, a igual fin, la fecha más
  precisa primero; las vacías al final.
- `formatPartialDate` se mueve aquí desde `videogameTranslations.ts` (que la
  reexporta para no tocar a sus consumidores).

Alternativa descartada: normalizar al cargar (convertir `2027` en
`2027-12-31`). Perdería la precisión para mostrar y el JSON-LD daría un día
inventado.

### «Salió» solo cuando acaba el periodo

`productMetaLead`, la ficha, la guía y `Timeline` pasan a `isPast`. Esto cambia
el criterio del comentario actual de `productMetaLead` (contaba desde que
empieza el periodo): es preferible decir «Sale en febrero de 2027» hasta que
acabe febrero que afirmar que ha salido sin saber el día. `/novedades` mantiene
su regla de día 1 (no-objetivo).

### Anuncio de la edición en castellano

Campo de producto, no de publicación:

```json
"spanish_announcement": {
  "date": "2027",
  "source": "https://www.dndbeyond.com/posts/2205-everything-you-need-to-know-about-d-d-world-of-warcraft"
}
```

Alternativa descartada: una publicación en castellano sin título. `title` es
obligatorio y lo leen decenas de consumidores (`primaryTitle`, buscador,
sitemap, meta, listados); hacerlo opcional obligaría a tocarlos todos y
arriesgaría que apareciera un título vacío o el inglés como si fuera el
castellano.

Un test de datos exige que un producto no tenga a la vez el anuncio y una
publicación en castellano, y que la fuente sea de `wizards.com`,
`dndbeyond.com` o `wpn.wizards.com`.

Dónde se muestra:

- Ficha: en el bloque de castellano, «Edición en castellano anunciada para
  2027» con enlace «Fuente».
- `productMetaLead`: «Edición en castellano anunciada para 2027.» en vez de
  «Aún sin edición en castellano anunciada.»; `productMetaTitle` no cambia.
- Guía «¿Cuándo sale en castellano?»: en la columna de castellano, el mismo
  texto con enlace; no entra en `translationDelays` ni cuenta como traducido.
- `scripts/releases.mjs`: `editions()` genera para el anuncio una edición en
  castellano con el título del producto y la fecha del anuncio, marcada como
  anuncio para que la página la rotule «edición en castellano» y para que
  `feed.mjs` la excluya.
- `just novedades`: nueva sección «Edición en castellano anunciada sin título».

### Listados y guías

- `dataLoader.ts`: `dateRange` ordena con `compareDates`.
- `formatDate`/`formatShortDate`/`formatDateRange` de los componentes de
  productos pasan a `formatPartialDate` (y una variante corta para la tabla de
  ediciones: `2027`, `02/2027`, `16/02/2027`).
- `WorldGuide`, `Timeline` y `EdgeWizardsGuide` ordenan con `compareDates`.
- `translationDelays` (`releases.ts`) ignora los productos con alguna de las dos
  fechas incompletas.

### Datos

- Dark Sun (DSBaP, DSEoO, DSDMS, DSMP), D&D | Star Wars (DDSWCR, DDSWTS) y
  Greyhawk (GCotWQ): fecha `2027` en la publicación en inglés, solo si la fuente
  oficial (anuncio de Wizards o D&D Beyond) da el año; la descripción deja de
  decir «fecha pendiente de confirmar» donde ya no aplique.
- D&D: World of Warcraft (DDWoW): `spanish_announcement` `2027` con el artículo
  de D&D Beyond. Sus accesorios (pantalla y mapas) no, porque el anuncio habla
  del libro.
- Dark Sun en castellano solo con fuente oficial expresa.

## Risks / Trade-offs

- [Comparaciones de texto que se escapen] → buscar todos los `.date` de
  productos (`grep`) y cubrir con tests las de la ficha, la guía, los
  metadatos y `novedades.mjs`; un test de `partialDates` con años, meses
  (incluido febrero bisiesto) y días.
- [Dos criterios de «publicado» (`/novedades` desde el día 1, el resto al
  final del periodo)] → documentado; afecta solo a fechas de mes durante ese
  mes, poco frecuente en productos.
- [Sitemap o `lastmod` con fechas parciales] → el sitemap no usa las fechas de
  publicación; se comprueba en el build.
