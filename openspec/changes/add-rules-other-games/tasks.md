# Tasks

## 1. Modelo y páginas

- [x] 1.1 Añadir `RULES_OTHER_GAMES` y `RULES_SYSTEMS` en `src/utils/rules.ts` y hacer que el test de cobertura recorra `RULES_SYSTEMS`, exigiendo de momento solo los sistemas de la fase 2 con alguna respuesta. Comprobación: test con datos de prueba que nombra el sistema y el tema que faltan, y `just rules-coverage` que lista los once sistemas.
- [x] 1.2 Hacer que `systemsInSpanish` solo cuente las ediciones en castellano sin fecha o con fecha igual o anterior a la del build. Comprobación: tests con una edición pasada, una sin fecha y una futura (Daggerheart, 2027).
- [x] 1.3 Marcar en el índice si cada sistema es edición de D&D y separar en dos bloques, D&D primero y otros juegos después, la portada, las páginas de tema, el comparador y las hojas de sistema, con la marca de «no es D&D oficial» en los otros juegos; ajustar el texto del enlace de `RpgSystemPage` para ellos. Comprobación: tests de las páginas con un sistema de cada tipo y revisión visual en `just dev`.
- [x] 1.4 Añadir a las fichas del Black Flag Reference Document y del A5E SRD los avisos de atribución que exige cada documento, copiados de él. Comprobación: test de avisos con una cita de prueba de cada uno. No hizo falta en esta fase: ninguna respuesta ni definición cita literalmente el Black Flag Reference Document ni el A5E SRD; se añadirán con la primera cita.

## 2. Paizo: Pathfinder y Starfinder

- [x] 2.1 Pathfinder 1E: los 22 temas comprobados en el Core Rulebook y en las Reglas Básicas de Devir, con `same_as` y referencias propias cuando la regla es la de D&D 3.5 y respuesta propia cuando cambia, y los términos de los conceptos existentes. Comprobación: `just rules-coverage` sin huecos para Pathfinder 1E y revisión del usuario.
- [x] 2.2 Pathfinder 2E: los 22 temas con el Player Core (Remaster) y variantes de la edición original (Core Rulebook y Reglas Básicas de Devir) donde difiera; conceptos nuevos que haga falta, como las acciones. Comprobación: igual que 2.1.
- [x] 2.3 Starfinder 1E: los 22 temas frente a Pathfinder 1E con su Core Rulebook y el Manual de Reglas Básicas de Devir. Comprobación: igual que 2.1.
- [x] 2.4 Starfinder 2E: los 22 temas frente a Pathfinder 2E con sus libros básicos, cuando estén en la biblioteca. Comprobación: igual que 2.1.

## 3. 13th Age y derivados de 5E

- [x] 3.1 13th Age: los 22 temas con el Core Rulebook y el Juego de Rol de Holocubierta. Comprobación: igual que 2.1.
- [x] 3.2 13th Age 2E: los 22 temas frente a 13th Age con el Heroes' Handbook y la Gamemaster's Guide, diciendo qué cambia en cada uno. Comprobación: igual que 2.1.
- [x] 3.3 Tales of the Valiant: los 22 temas frente a D&D 5E (2014) con la Player's Guide, la GM's Guide y la Guía del Jugador de Nosolorol; citas del Black Flag Reference Document donde ayuden. Comprobación: igual que 2.1.
- [x] 3.4 Level Up: los 22 temas frente a D&D 5E (2014) con la Adventurer's Guide, Trials & Treasures y la Dungeon Delver's Guide; citas del A5E SRD donde ayuden. Comprobación: igual que 2.1.

## 4. Daggerheart, DCC y Shadowdark

- [x] 4.1 Daggerheart: los 22 temas con el Core Rulebook, en inglés; conceptos nuevos que haga falta, como la Esperanza y el Miedo. Comprobación: igual que 2.1.
- [x] 4.2 Dungeon Crawl Classics: los 22 temas con el Core Rulebook y el Libro Básico de Other Selves. Comprobación: igual que 2.1.
- [x] 4.3 Shadowdark: los 22 temas con el Rulebook, en inglés. Comprobación: igual que 2.1.

## 5. Perfiles, introducciones y cierre

- [x] 5.1 Escribir el perfil de estilo de los once sistemas, con cada nivel justificado por temas. Comprobación: test de perfiles y revisión del usuario.
- [x] 5.2 Añadir a la introducción de cada tema un párrafo sobre cómo lo resuelven los otros juegos. Comprobación: tests de vocabulario en verde y revisión del usuario.
- [x] 5.3 Hacer estricto el test de cobertura para los once sistemas y actualizar `CLAUDE.md` y la skill `add-rules`. Comprobación: `just check`, `just build` (por debajo de 18.000 ficheros para Pages) y revisión en el navegador de una hoja de cada tipo, un tema y el comparador, en claro, oscuro y móvil.

## Workflow follow-up

- Tres PR: grupos 1 y 2 (Paizo), grupo 3 (13th Age y derivados de 5E) y grupos 4 y 5, con «Refs #219» en las dos primeras y en la última si #219 sigue abierta para las fases 3 y 4.
- Archivar el cambio con `/opsx:archive` cuando la última PR esté fusionada.
