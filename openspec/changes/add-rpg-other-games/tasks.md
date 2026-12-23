# Tasks

## 1. Esquema y reglas del bloque

- [ ] 1.1 Añadir a `data/schemas/rpg-system.jsonschema` el campo opcional `dnd_family` (solo `false`) y
      ampliar la descripción de `line_publishers` a las editoriales con licencia del bloque nuevo, con su tipo
      en `src/types/rpg.ts`; los 58 sistemas siguen validando (`just test`)
- [ ] 1.2 Añadir a `src/utils/rpg.ts` `isOtherGame`, permitir `line_publishers` sin `movement` en los
      sistemas del bloque nuevo dentro de `movementProblem` y crear `otherGameBookProblem` (toda edición de una
      editorial de `linePublishers`), con casos en `src/utils/rpg.test.ts` para una edición válida, una de
      editorial ajena y un sistema sin `line_publishers`
- [ ] 1.3 Ajustar `src/services/rpgLoader.test.ts`: eximir al bloque nuevo del test de libros solo en
      inglés y añadir tests de que un sistema del bloque no lleva `movement`, `official` ni `official_catalog`,
      de que sus derivaciones apuntan al mismo bloque, de que sus libros cumplen `otherGameBookProblem` y de que
      todo sistema de la familia sin `movement` ni `official` tiene derivaciones o está en la lista de
      excepciones (Daggerheart); `just test` en verde sin datos nuevos

## 2. Árbol y página de la sección

- [ ] 2.1 Filtrar en `src/pages/RpgTreePage.tsx` los sistemas de `isOtherGame` antes del control «Sin OSR
      ni NSR» (con `treeSystems` de `src/utils/rpgTree.ts`), con un test en `src/utils/rpgTree.test.ts` de que
      un sistema marcado no aparece; con datos reales se comprueba en la tarea 6.1
- [ ] 2.2 Dividir la sección «Sistemas» de `src/pages/RpgSectionPage.tsx` en «Familia de D&D» (familias y
      grupo OSR/NSR, como ahora) y «Otras familias» (los otros juegos de rol), con títulos `headingClass('title')`, y
      ocultar el bloque nuevo si no tiene sistemas; test en `src/pages/RpgSectionPage.test.tsx` de que cada
      sistema sale en su bloque y de que el filtro por sistema lista los dos
- [ ] 2.3 Cambiar los textos de la descripción y el meta de `/rol`, de la tarjeta de la portada
      (`src/pages/HomePage.tsx`) y de `src/pages/LegalPage.tsx` para que no digan que todo es de la familia de
      D&D; comprobar con `grep -rn "familia de D&D" src` que solo quedan los usos correctos (reglas, bloque de
      la familia)

## 3. Documentación del bloque

- [ ] 3.1 Actualizar `.claude/skills/add-rpg/SKILL.md`: el bloque nuevo, `dnd_family: false`,
      `line_publishers` como editoriales con licencia, alcance completo en inglés y castellano y lo que queda
      fuera (comunitario, novelas, juegos de mesa, revistas)
- [ ] 3.2 Actualizar el apartado «Alcance» de `data/rol/inventory.md` y la sección «Otros juegos de rol»
      de `CLAUDE.md` con el bloque nuevo; `just format-check` y markdownlint en verde

## 4. Aquelarre: inventario

- [ ] 4.1 Reunir todas las ediciones de Aquelarre (sus editoriales en castellano, la edición inglesa si la
      hay, fechas y si las reglas cambian) con su fuente, y decidir cuántos sistemas son y cómo derivan entre
      sí; anotarlo en `data/rol/inventory.md`
- [ ] 4.2 Reunir el catálogo de rol completo de cada edición (básicos, suplementos, aventuras,
      ambientaciones, cajas, pantallas y PDF de la editorial) con ISBN, fecha y fuente, dejar fuera novelas y
      material no oficial y añadirlo al inventario con «pendiente»; revisar la lista con el usuario antes de
      crear fichas

## 5. Aquelarre: fichas

- [ ] 5.1 Crear los sistemas de Aquelarre en `data/rol/systems/` con `dnd_family: false`, familia
      `aquelarre`, `line_publishers`, descripción propia de dos párrafos, características, enlaces y
      derivaciones entre ediciones; `just test` en verde
- [ ] 5.2 Crear los libros en `data/rol/books/<sistema>/` con descripción propia, ediciones en castellano
      y en inglés confirmadas por una fuente, formato y enlaces de compra a tiendas aceptadas (NoSoloRol,
      Amazon, Casa del Libro, JMR, DriveThruRPG) o `free_download` si la editorial lo libera; marcar el
      inventario y pasar `just test`
- [ ] 5.3 Añadir las portadas en `public/images/rol/` con `just product-images` y, para las que no haya,
      su motivo en `data/cover-exceptions.json`; `just covers-coverage` sin huecos de Aquelarre
- [ ] 5.4 Revisar con `just affiliate-coverage` que los libros a la venta tienen enlace o excepción
      justificada en `data/affiliate-exceptions.json`

## 6. Verificación

- [ ] 6.1 `just check` y `just build` en verde; en `just dev`, comprobar `/rol` con los dos bloques,
      `/rol/arbol` sin Aquelarre, una ficha de sistema y una de libro de Aquelarre con el aviso de que no es
      oficial y sin enlace a reglas, y el buscador global encontrando Aquelarre
- [ ] 6.2 Comprobar en `dist/` que las fichas de Aquelarre están prerenderizadas y en el sitemap, y que
      `scripts/check-dist.mjs` sigue por debajo del límite de ficheros

## Workflow follow-up

- Abrir las PR por partes (estructura en las tareas 1 a 3 y Aquelarre en las 4 a 5) con una descripción
  breve, y archivar el cambio con `/opsx:archive` cuando estén fusionadas.
- Siguiente oleada: la Tierra Media, en su propio cambio o con la skill `add-rpg`.
