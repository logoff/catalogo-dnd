# Proposal: libros de los creadores originales

## Why

Algunos creadores de mundos de D&D siguen publicando material para 5E por su cuenta, fuera de Wizards of the Coast, sobre todo en DMs Guild. Es lo más cercano a lo oficial que hay: Keith Baker con Eberron y Ed Greenwood con los Reinos Olvidados. Ahora el catálogo no lo recoge, porque la sección de rol deja fuera el contenido de plataformas comunitarias y DMs Guild solo se enlaza en las ediciones anteriores. Además, el afiliado de DMs Guild ya está aceptado (issue #189).

## What Changes

- Una excepción al alcance de «Otros juegos de rol»: entran los libros para 5E y 5.5E de los creadores originales de un mundo de D&D, aunque solo estén en inglés y se publiquen en DMs Guild, también los que solo salen en PDF.
- Una lista cerrada de creadores, cada uno con su mundo. Empieza con Keith Baker (Eberron) y Ed Greenwood (Reinos Olvidados). Ninguno más cumple el criterio: en DMs Guild, Jeff Grubb, Tracy Hickman, Margaret Weis y Frank Mentzer solo tienen libros antiguos de TSR reeditados por Wizards.
- Criterio de autoría: el creador firma en primer lugar o es uno de tres autores como máximo. Así quedan fuera las antologías comunitarias con decenas de autores, como _Elminster's Candlekeep Companion_, _Darkhold_ o la serie _Amarune's Almanac_.
- Cada libro indica de qué creador es. Su ficha lo dice («De Keith Baker, creador de Eberron») y aclara que no es oficial de Wizards.
- Estos libros pueden enlazar a DMs Guild con el afiliado de DriveThru, que ahora solo se admite en las ediciones anteriores.
- Primera carga, cerrada tras revisar todo lo que DMs Guild atribuye a cada autor el 2026-11-30 (27 entradas):
  - **Keith Baker** (9): _Exploring Eberron_, _Exploring Eberron (5.5e)_, _Chronicles of Eberron_, _Frontiers of Eberron: Quickstone_, _Morgrave Miscellany_, _Dread Metrol: Into the Mists_, _Eberron Confidential_, _Magic Sword_, _Curtain Call_ y _Trust No One_.
  - **Ed Greenwood** (18): _The Border Kingdoms_, _Thay: Land of the Red Wizards_, _Souls for the Taking_ (Larloch 1), _Monsters of Faerûn_, _Mulhorand Campaign Guide_, _Halflings & Hops: Gazetteer of Luiren_, _The Adventurer's Cocktail Guide_, _Adventurer's Guide to Food of the Forgotten Realms_, las tres guías de Thetford sobre la Infraoscuridad (_Cheese of the Underdark_, _Cocktails of the Underdark_ y _Cocktails from the Dark Side_), las cinco aventuras CCC-GHC de Gamehole Con con su firma (_Facing the Dark_, _Skulljaw Hill_, _Swamp of Death_, _Death in the Ruins_ y _The River Runs Red_), _Umbrous Unpleasantness at Undreth's Unicorn_ y _Tyrants in Scarlet_.
  - **Quedan fuera:** lo de Wizards (reediciones de TSR, 3.5, 4E y _Wayfinder's Guide_), las versiones para Roll20 y Fantasy Grounds, los lotes, las traducciones al italiano (_Esplorando Eberron_) y al ruso (_Thay_) y las antologías con más de tres autores en las que el creador no firma primero (_Elminster's Candlekeep Companion_, _Darkhold_, _Rashemen_, _Amarune's Almanac_).

## Capabilities

### New Capabilities

- `rpg-creator-books`: libros de los creadores originales de los mundos de D&D. Cubre la lista de creadores, el criterio de autoría, cómo se marcan en la ficha y la tienda que se permite.

### Modified Capabilities

- `rpg-books`: el alcance de los libros admite la excepción de los creadores originales frente a la regla del contenido de plataformas comunitarias.

## Impact

- **Datos:** fichas nuevas en `data/rol/books/dnd-5e-2014/` y `dnd-5e-2024/`, con `settings`, portadas de DMs Guild en `public/images/rol/<slug>/` y entradas en `data/rol/inventory.md`.
- **Esquema y código:** un campo `creator` en `rpg-book.jsonschema`, la lista de creadores en `src/utils/rpg.ts`, el aviso en `RpgBookPage`, los tests de `rpgLoader.test.ts` (alcance y tiendas) y `scripts/affiliate-coverage.mjs`.
- **Documentación:** `CLAUDE.md` y la skill `add-rpg`.
- Las guías por ambientación los muestran en un apartado propio, «De los creadores de los mundos, fuera de Wizards» (`WorldGuide.tsx`).
