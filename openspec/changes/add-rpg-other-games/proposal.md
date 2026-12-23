# Proposal

## Why

El sitio quiere ser, poco a poco, el sitio de referencia del rol publicado en castellano, empezando por D&D.
Hoy `/rol` solo admite la familia de D&D, y su especificación deja fuera de forma expresa juegos muy
importantes en España como La Llamada de Cthulhu, Vampiro, Aquelarre, Traveller o los de la Tierra Media.
Este cambio es la oleada 0: abre `/rol` a esos juegos sin perder la identidad de la familia de D&D (árbol,
licencias, OSR y NSR, reglas comparadas) y estrena el bloque nuevo con Aquelarre, que es pequeño, casi todo
en castellano y se compra en tiendas que el sitio ya enlaza.

## What Changes

- `/rol` pasa a tener dos bloques de sistemas: **«Familia de D&D»**, que es lo de ahora, y **«Otros juegos
  de rol»**, nuevo, con juegos sin relación genealógica con D&D. El nombre del sitio y las URL
  (`/rol/:sistema`, `/rol/:sistema/:libro`) no cambian.
- Cada sistema del bloque nuevo lleva una marca explícita en su ficha. Pertenecer a un bloque no se deduce
  de las licencias, porque Traveller tuvo SRD bajo OGL y Basic Roleplaying usa la ORC.
- Alcance del bloque nuevo: el catálogo de rol **completo** de cada juego, en inglés y en castellano, de la
  editorial titular y de las editoriales con licencia oficial. Entran libros, cajas y accesorios de juego
  (pantallas, mapas). Quedan fuera los programas comunitarios (Miskatonic Repository, Storytellers Vault…),
  las novelas, los juegos de mesa y de cartas y las revistas. Es una regla distinta de la de la familia de
  D&D, que sigue igual.
- Cada sistema del bloque nuevo declara qué editoriales tienen licencia de su línea. Un test exige que toda
  edición de sus libros sea de una de ellas, y eso sirve de barrera frente al contenido comunitario.
- El árbol genealógico `/rol/arbol` sigue siendo solo de la familia de D&D: los sistemas del bloque nuevo
  no aparecen en él. `/reglas` tampoco los incluye.
- La portada, la página legal y los textos de `/rol` dejan de decir que la sección es solo de la familia de
  D&D.
- **Aquelarre** completo, todas sus ediciones, en castellano y en la edición inglesa si la hay, como primer
  juego del bloque nuevo.
- La skill `add-rpg`, el inventario `data/rol/inventory.md` y `CLAUDE.md` recogen el bloque nuevo y su
  regla de alcance.

Fuera de este cambio, en oleadas posteriores, cada una en su propio cambio o PR: la Tierra Media (MERP,
Decipher y El Anillo Único en el bloque nuevo; Adventures in Middle-earth y The Lord of the Rings RPG para
5E en la familia de D&D), La Llamada de Cthulhu, Traveller y Vampiro/Mundo de Tinieblas. También queda
pendiente una vista conjunta de los juegos de un mismo mundo repartidos entre bloques, cómo presentar
`/rol` cuando tenga cientos de libros más y qué hacer con los programas comunitarios.

## Capabilities

### New Capabilities

- `rpg-other-games`: el bloque de otros juegos de rol dentro de `/rol`, que define qué sistemas entran,
  la marca de bloque, las editoriales con licencia y el alcance completo de sus libros, y que quedan fuera
  del árbol y de las reglas comparadas.

### Modified Capabilities

- `rpg-systems`: el alcance de los sistemas ya no excluye los juegos de otras familias. Entran en el bloque
  de otros juegos de rol.
- `rpg-books`: el alcance de los libros remite a la regla propia del bloque de otros juegos de rol.
- `rpg-listing`: `/rol` presenta los sistemas en dos bloques, y los textos de la sección y de la portada
  dejan de limitarse a la familia de D&D.
- `rpg-family-tree`: el árbol solo incluye los sistemas de la familia de D&D.

## Impact

- **Datos:** `data/schemas/rpg-system.jsonschema` (marca de bloque y editoriales con licencia), sistemas y
  libros nuevos de Aquelarre en `data/rol/` con sus portadas en `public/images/rol/`, y
  `data/rol/inventory.md`.
- **Código:** `src/utils/rpg.ts` (bloque de un sistema y regla de editoriales), `src/types/rpg.ts`,
  `src/pages/RpgSectionPage.tsx`, `src/pages/RpgTreePage.tsx`, `src/pages/HomePage.tsx` y
  `src/pages/LegalPage.tsx`, y los tests `src/services/rpgLoader.test.ts`, `src/utils/rpg.test.ts`,
  `src/utils/rpgTree.test.ts` y `src/pages/RpgSectionPage.test.tsx`.
- **Documentación:** `.claude/skills/add-rpg/SKILL.md` y `CLAUDE.md`.
- No cambian: `/ediciones`, `/reglas`, `/licencias`, el buscador global (los sistemas nuevos entran solos
  por el índice de rol), el sitemap y el prerenderizado (las fichas nuevas entran solas).
