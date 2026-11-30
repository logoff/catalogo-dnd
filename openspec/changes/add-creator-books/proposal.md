# Proposal: libros de los creadores originales

## Why

Algunos creadores de mundos de D&D siguen publicando material para 5E por su cuenta, fuera de Wizards of the Coast, sobre todo en DMs Guild. Es lo más cercano a lo oficial que hay: Keith Baker con Eberron y Ed Greenwood con los Reinos Olvidados. Ahora el catálogo no lo recoge, porque la sección de rol deja fuera el contenido de plataformas comunitarias y DMs Guild solo se enlaza en las ediciones anteriores. Además, el afiliado de DMs Guild ya está aceptado (issue #189).

## What Changes

- Una excepción al alcance de «Otros juegos de rol»: entran los libros para 5E y 5.5E de los creadores originales de un mundo de D&D, aunque solo estén en inglés y se publiquen en DMs Guild, también los que solo salen en PDF.
- Una lista cerrada de creadores, cada uno con su mundo. Empieza con Keith Baker (Eberron) y Ed Greenwood (Reinos Olvidados). Ninguno más cumple el criterio: en DMs Guild, Jeff Grubb, Tracy Hickman, Margaret Weis y Frank Mentzer solo tienen libros antiguos de TSR reeditados por Wizards.
- Criterio de autoría: el creador firma en primer lugar o es uno de tres autores como máximo. Así quedan fuera las antologías comunitarias con decenas de autores, como _Elminster's Candlekeep Companion_, _Darkhold_ o la serie _Amarune's Almanac_.
- Cada libro indica de qué creador es. Su ficha lo dice («De Keith Baker, creador de Eberron») y aclara que no es oficial de Wizards.
- Estos libros pueden enlazar a DMs Guild con el afiliado de DriveThru, que ahora solo se admite en las ediciones anteriores.
- Primera carga de unos 13 libros:
  - Keith Baker: _Exploring Eberron_ (también su versión para 5.5E), _Chronicles of Eberron_, _Frontiers of Eberron: Quickstone_, _Morgrave Miscellany_, _Dread Metrol_, _Eberron Confidential_, _Magic Sword_, _Curtain Call_ y _Trust No One_.
  - Ed Greenwood: _The Border Kingdoms_, _Thay: Land of the Red Wizards_, _Mulhorand Campaign Guide_, _Souls for the Taking_ y _Monsters of Faerûn_.

## Capabilities

### New Capabilities

- `rpg-creator-books`: libros de los creadores originales de los mundos de D&D. Cubre la lista de creadores, el criterio de autoría, cómo se marcan en la ficha y la tienda que se permite.

### Modified Capabilities

- `rpg-books`: el alcance de los libros admite la excepción de los creadores originales frente a la regla del contenido de plataformas comunitarias.

## Impact

- **Datos:** fichas nuevas en `data/rol/books/dnd-5e-2014/` y `dnd-5e-2024/`, con `settings`, portadas de DMs Guild en `public/images/rol/<slug>/` y entradas en `data/rol/inventory.md`.
- **Esquema y código:** un campo `creator` en `rpg-book.jsonschema`, la lista de creadores en `src/utils/rpg.ts`, el aviso en `RpgBookPage`, los tests de `rpgLoader.test.ts` (alcance y tiendas) y `scripts/affiliate-coverage.mjs`.
- **Documentación:** `CLAUDE.md` y la skill `add-rpg`.
- Las guías por ambientación los recogen solas por `settings`.
