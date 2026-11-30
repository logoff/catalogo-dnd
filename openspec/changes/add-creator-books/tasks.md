# Tasks: libros de los creadores originales

## 1. Modelo y reglas

- [ ] 1.1 Añadir `SETTING_CREATORS` (Keith Baker con Eberron y Ed Greenwood con los Reinos Olvidados) a `src/utils/rpg.ts`, y `creator` a `data/schemas/rpg-book.jsonschema` y a los tipos. Comprobación: `just typecheck`.
- [ ] 1.2 En `rpgLoader.test.ts`: el creador tiene que estar en la lista, su mundo en `settings`, el test de alcance solo en inglés exime a los libros con `creator` y el de tiendas permite DMs Guild en ellos. Comprobación: un libro de prueba sin su mundo hace fallar el test.
- [ ] 1.3 Revisar DMs Guild en los libros con `creator` en `scripts/affiliate-coverage.mjs`. Comprobación: `just affiliate-coverage` los lista mientras no tengan enlace.

## 2. Ficha y listado

- [ ] 2.1 Mostrar en `RpgBookPage` la línea de autoría y el aviso de que no es oficial de Wizards, y el nombre del creador en el listado. Comprobación: un test en `RpgBookPage.test.tsx` y una revisión visual en `just dev`.

## 3. Datos

- [ ] 3.1 Comprobar los códigos y las URL de DMs Guild de las cinco aventuras CCC-GHC con firma de Ed Greenwood (ids 200739, 200738, 228108, 228107 y 228106). Comprobación: los cinco títulos con su código anotados en el PR.
- [ ] 3.2 Dar de alta los libros de Keith Baker con la skill `add-rpg`: ficha, `creator`, `settings`, edición en inglés con formato, enlace a DMs Guild, portada WebP con miniatura y entrada en `data/rol/inventory.md`. Comprobación: `just check`.
- [ ] 3.3 Dar de alta los libros de Ed Greenwood de la misma forma. Comprobación: `just check`.
- [ ] 3.4 Buscar ediciones en castellano de estos libros y añadirlas si existen. Comprobación: anotado en el PR.

## 4. Documentación y comprobación final

- [ ] 4.1 Documentar el criterio en `CLAUDE.md` y en la skill `add-rpg`. Comprobación: los dos textos lo recogen.
- [ ] 4.2 Ejecutar `just check`, `npm run build`, `just covers-coverage` y `just affiliate-coverage` sin avisos nuevos, y revisar en el navegador la guía de Eberron y una ficha. Comprobación: todo en verde y revisión del usuario.

## Workflow follow-up

- Abrir el PR, archivar la change con `/opsx:archive` cuando esté fusionado y cerrar la #189.
