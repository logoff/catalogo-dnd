# Tasks

## 1. Modelo y utilidades

- [x] 1.1 `partialDate` en `product.jsonschema` para `publication.date` y nuevo `spanish_announcement` (`date`, `source`), con sus tipos en `src/types`; un test comprueba que el patrón coincide con el de `rpg-book.jsonschema` y que `2027-13` falla. Verificación: `npx vitest run` de los tests de esquemas.
- [x] 1.2 `src/utils/partialDates.ts` con `periodEnd`, `isPast`, `compareDates`, `formatPartialDate` (movida desde `videogameTranslations.ts`, que la reexporta) y una variante corta para tablas; tests con año, mes, febrero bisiesto, día y vacías. Verificación: `npx vitest run src/utils/partialDates.test.ts`.
- [x] 1.3 Test de datos: ningún producto tiene a la vez `spanish_announcement` y publicación en castellano, y la fuente es de `wizards.com`, `dndbeyond.com` o `wpn.wizards.com`. Verificación: el test falla con un caso inventado y pasa con los datos reales.

## 2. Ficha, listados y guías

- [x] 2.1 `dataLoader.ts` ordena `dateRange` con `compareDates`; `ProductListItem` y la tabla de ediciones de `ProductDetailPage` muestran la fecha con su precisión. Verificación: test del cargador con un producto de fecha `2027`.
- [x] 2.2 `ProductDetail` y `productMetaLead` usan `isPast` y `formatPartialDate`, y muestran «Edición en castellano anunciada para AAAA» con enlace a la fuente. Verificación: tests de `productMeta` («Sale en 2027» en junio de 2027). Las fichas de productos no publican JSON-LD, así que no hay `datePublished` que tocar.
- [x] 2.3 Guía «¿Cuándo sale en castellano?»: fechas con precisión, orden con `compareDates`, el anuncio en la columna de castellano y `translationDelays` sin fechas incompletas. Verificación: test de `releases.ts` y revisión visual de `/guias/cuando-sale-en-castellano` con `just dev`.
- [x] 2.4 `Timeline`, `WorldGuide` y `EdgeWizardsGuide` ordenan con `compareDates` y usan `isPast` para «próximamente». Verificación: `grep` sin comparaciones de texto de fechas de productos (`date >`, `date <=`, `localeCompare` sobre fechas) y revisión visual de una guía por ambientación con Dark Sun.

## 3. Novedades y scripts

- [x] 3.1 `scripts/releases.mjs` genera el anuncio en castellano como edición marcada (título del producto, rotulada «edición en castellano») y `feed.mjs` la excluye. Verificación: tests en `scripts/releases.test.mjs` para año y mes, y en el del feed.
- [x] 3.2 `scripts/novedades.mjs`: comparaciones con la misma regla de periodo y sección «Edición en castellano anunciada sin título». Verificación: `just novedades` con los datos de la tarea 4.

## 4. Datos

- [x] 4.1 Fecha `2027` en la publicación en inglés de DSBaP, DSEoO, DSDMS, DSMP, DDSWCR, DDSWTS y GCotWQ, comprobando para cada una que el anuncio oficial da el año, y descripciones al día. Verificación: `just check`. Hecho: DSBaP, DSEoO, DDSWCR y DDSWTS (resumen de la keynote de D&D Beyond, post 2215); GCotWQ, DSDMS y DSMP siguen sin fecha porque ninguna fuente oficial da el año.
- [x] 4.2 `spanish_announcement` `2027` en DDWoW con el artículo de D&D Beyond; Dark Sun solo con fuente oficial expresa (si no la hay, se deja anotado en la PR). Hecho: DDWoW (post 2205) y los dos libros de Dark Sun, cuya edición en castellano anuncia para «más adelante en 2027» el post 2215. Verificación: la ficha y la guía muestran el anuncio en `just dev`.

## 5. Documentación y cierre

- [x] 5.1 `CLAUDE.md` (capa de datos), skills `add-product` y `novedades` (fechas incompletas y anuncio en castellano: cuándo se usa y que se quita al llegar la edición). Verificación: `just format-check` y markdownlint.
- [x] 5.2 `just check` y `npm run build` sin errores, y revisión visual de la ficha de DDWoW, de DSBaP y de `/novedades` con el filtro de castellano.

## Workflow follow-up

- Archivar el cambio (`/opsx:archive`) tras fusionar la PR de implementación.
