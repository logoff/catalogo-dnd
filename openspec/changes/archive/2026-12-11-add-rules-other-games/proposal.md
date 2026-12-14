# Proposal

## Why

La sección `/reglas` compara ya las nueve ediciones de D&D (fase 1 de #219),
pero quien llega desde D&D quiere saber también en qué se parecen y en qué se
apartan los juegos que derivan de él o compiten con él. La fase 2 suma los
grandes juegos de la familia que el catálogo ya recoge en «Otros juegos de
rol», con el mismo rigor: cada dato comprobado en su libro, con su página y
el vocabulario oficial de cada edición. Ahora es posible: el límite de
ficheros de Pages está resuelto (#225) y los libros básicos de todos ellos
están en la biblioteca.

## What Changes

- Responden a los 22 temas, con perfil de estilo, once sistemas de
  `data/rol/systems/`: Pathfinder 1E y 2E, Starfinder 1E y 2E, 13th Age y
  13th Age 2E, Tales of the Valiant, Level Up: Advanced 5th Edition,
  Daggerheart, Dungeon Crawl Classics y Shadowdark.
- La herencia por el árbol se mantiene (Pathfinder 1E hereda de D&D 3.5,
  Starfinder 2E de Pathfinder 2E, Tales of the Valiant y Level Up de 5E…), pero
  cada tema se comprueba en el libro del sistema que hereda: si su regla
  difiere, aunque sea una edición cercana, lleva respuesta propia que dice qué
  cambia.
- Pathfinder 2E toma como referencia el Remaster (Player Core, 2023); cuando
  la edición original de 2019 difiere, va como variante con su página.
- La portada, las páginas de tema y la hoja de cada sistema separan a simple
  vista las ediciones de D&D de los otros juegos, que se marcan como no
  oficiales. La ficha de cada sistema en `/rol` enlaza a su hoja de reglas.
- Un sistema cuenta como publicado en castellano solo si su edición en
  castellano ya ha salido: Daggerheart, anunciado por Devir para 2027, lleva
  sus términos en inglés hasta entonces.
- El glosario suma los términos de los nuevos sistemas en los conceptos
  existentes y los conceptos propios que hagan falta para explicar sus temas
  (por ejemplo, las acciones de Pathfinder 2E o la Esperanza y el Miedo de
  Daggerheart).
- Las citas literales de los documentos abiertos de la fase (Black Flag
  Reference Document y A5E SRD) llevan su aviso en `/reglas/avisos`.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `rules-records`: la cobertura pasa de las nueve ediciones de D&D a todos los
  sistemas de la sección; las diferencias entre ediciones cercanas se
  responden aunque haya herencia; una edición puede tener una versión de
  referencia y variantes; «salió en castellano» exige una edición ya
  publicada.
- `rules-pages`: portada, páginas de tema y hojas de sistema separan D&D de
  los otros juegos y marcan estos como no oficiales.
- `rpg-systems`: la ficha de un sistema con respuestas enlaza a su hoja de
  reglas.

## Impact

- **Datos:** `data/reglas/sistemas/` (once ficheros nuevos),
  `data/reglas/conceptos/`, `data/reglas/impresiones.json` (Remaster y
  original de Pathfinder 2E), `data/reglas/inventory.md` y los avisos de
  `data/rol/licenses/` (Black Flag Reference Document y A5E SRD).
- **Código:** `src/utils/rules.ts` (lista de sistemas con cobertura
  obligatoria), `src/utils/rulesValidation.ts` (castellano publicado),
  `src/pages/rules/*` (separación de D&D y otros juegos) y `RpgSystemPage`
  (enlace a la hoja de reglas).
- **Fuentes:** libros básicos en inglés y castellano de la biblioteca de la
  rpi5, solo para consulta; Starfinder 2E se está descargando.
- **Documentación:** `CLAUDE.md` y la skill `add-rules`.
