# Tasks

## 1. Modelo y páginas

- [x] 1.1 Añadir `RULES_OSR_NSR` en `src/utils/rules.ts` y hacer que el test de cobertura la recorra. Comprobación: test con datos de prueba que nombra el sistema y el tema que faltan, y `just rules-coverage` que la lista.
- [x] 1.2 Marcar en el índice el grupo de cada sistema (D&D, otros juegos, OSR o NSR) y mostrar el tercer bloque en la portada, los temas, el comparador y las hojas, con el aviso y el movimiento. Comprobación: tests de las páginas con un sistema de cada grupo y revisión en `just dev`.

## 2. Clones de B/X

- [x] 2.1 Old-School Essentials frente a D&D básico, con sus términos (castellano si hay edición publicada). Comprobación: `just rules-coverage` sin huecos y revisión del usuario.
- [ ] 2.2 Basic Fantasy frente a D&D básico. Comprobación: igual que 2.1.
- [x] 2.3 Axis Mundi frente a D&D básico, con sus términos en castellano. Comprobación: igual que 2.1.

## 3. La Marca del Este

- [ ] 3.1 Aventuras en la Marca del Este (cajas roja, azul y verde). Comprobación: igual que 2.1.
- [ ] 3.2 Leyendas y Crónicas de la Marca del Este y La Marca Estelar. Comprobación: igual que 2.1.

## 4. D&D original y AD&D

- [ ] 4.1 Swords & Wizardry y Vieja Escuela frente al D&D original. Comprobación: igual que 2.1.
- [ ] 4.2 Castles & Crusades. Comprobación: igual que 2.1.

## 5. NSR

- [ ] 5.1 Mörk Borg y Runecairn. Comprobación: igual que 2.1.

## 6. Cierre

- [ ] 6.1 Perfiles de estilo de todos los juegos del lote y párrafo OSR/NSR en la introducción de cada tema. Comprobación: tests en verde y revisión del usuario.
- [ ] 6.2 Actualizar CLAUDE.md, la skill `add-rules` y el inventario con los juegos que faltan por libro. Comprobación: `just check`, `just build` por debajo de 18.000 ficheros y revisión en el navegador.

## Workflow follow-up

- PR apiladas por grupo, con «Refs #219».
- Archivar el cambio con `/opsx:archive` cuando la última esté fusionada; los juegos que lleguen después irán en cambios pequeños.
