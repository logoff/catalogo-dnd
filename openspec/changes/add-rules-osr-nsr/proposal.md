# Proposal

## Why

La fase 2 de #219 cerró los once juegos grandes de la familia de D&D. La
fase 3 son los juegos OSR y NSR de `/rol`, que son los que mejor conservan el
estilo de las primeras ediciones y los que más se buscan para comparar con
ellas: Old-School Essentials frente al básico, Swords & Wizardry frente al
original, o qué cambia Knave, Cairn o Mörk Borg. Sin ellos, `/reglas` no
cumple la promesa de la incidencia de enlazar cada edición con los clones que
mantienen su estilo.

## What Changes

- Respuestas a los 22 temas, con perfil de estilo, de los juegos OSR y NSR de
  `data/rol/systems/` (los que tienen `movement`, salvo Dungeon Crawl Classics
  y Shadowdark, que ya están). Los compatibles con una edición de D&D o con
  otro juego responden con `same_as` y su propia página cuando la regla es
  igual, y con respuesta propia que empieza por lo que cambia cuando no.
- Cobertura obligatoria solo de los juegos cuyo libro básico está en la
  biblioteca; los demás entran cuando el usuario los consiga, sin bloquear.
- Un tercer bloque, «OSR y NSR», en la portada, las páginas de tema, el
  comparador y las hojas, con el mismo aviso de que no son D&D oficial, y las
  respuestas de cada tema agrupadas por movimiento para que la página siga
  siendo legible con más de cincuenta sistemas.
- Términos de los conceptos existentes para cada juego, en castellano cuando
  tenga edición publicada, y conceptos nuevos solo si un tema lo necesita.
- Avisos de licencia (OGL, CC-BY) de los juegos cuyos documentos se citen
  literalmente.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `rules-records`: la cobertura incluye los juegos OSR y NSR con libro
  básico disponible.
- `rules-pages`: la portada, los temas, el comparador y las hojas añaden el
  bloque «OSR y NSR».

## Impact

- `src/utils/rules.ts` (lista de juegos OSR y NSR con cobertura) y
  `src/utils/rulesIndex.ts` (tercer grupo de sistemas).
- Páginas de `src/pages/rules/` y sus tests.
- `data/reglas/sistemas/` (hasta 36 ficheros nuevos), `conceptos/` e
  `inventory.md`.
- `data/rol/licenses/` si alguna cita lo requiere.
- CLAUDE.md y la skill `add-rules`.
