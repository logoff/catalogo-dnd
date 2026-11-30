# Design: libros de los creadores originales

## Context

Los libros de terceros para 5E ya viven en `data/rol/books/dnd-5e-2014/` (Kobold Press y otros) y cuelgan de sistemas con ficha mínima. El alcance de los libros solo en inglés lo vigila un test con `FEATURED_PUBLISHERS`, y otro test limita DMs Guild a las ediciones anteriores (`isDndEdition`). Los libros ya pueden indicar sus mundos en `settings`, que alimenta las guías por ambientación. DMs Guild carga con JavaScript y su API está bloqueada desde la terminal, así que los datos y las portadas se sacan con Chrome.

## Goals / Non-Goals

**Goals:**

- Marcar la autoría del creador con un dato propio que puedan comprobar los tests.
- Reutilizar el modelo de libro, los sistemas y la ficha existentes, sin crear sección ni rutas nuevas.

**Non-Goals:**

- Contenido comunitario de DMs Guild en general.
- Los libros anunciados que aún no están a la venta. Por ejemplo, _Guide to the Dalelands_ de RealmsBound (Ed Greenwood) entrará cuando salga.
- Las ediciones en otros idiomas que no sean el castellano (_Esplorando Eberron_).

## Decisions

- **Campo `creator` en el libro, con una lista cerrada en `src/utils/rpg.ts`.** Cada elemento de `SETTING_CREATORS` lleva `{ id, name, setting }`, por ejemplo `keith-baker`, «Keith Baker» y `eberron`. El esquema solo exige un identificador con el formato de slug; el test exige que esté en la lista y que el libro tenga ese mundo en `settings`. La alternativa era deducirlo de `publisher`, pero la editorial varía (KB Presents, Dungeon Masters Guild, coeditores) y no dice quién lo escribe.
- **Sistema según la edición de reglas**: `dnd-5e-2014` para lo de 5E y `dnd-5e-2024` para lo de 5.5E. _Exploring Eberron (5.5e)_ es un producto aparte en DMs Guild, con más páginas y reglas revisadas, así que va como libro propio en `dnd-5e-2024` y no como otra edición del de 2014, porque las ediciones del modelo son por idioma.
- **Editorial**: el sello que figure en la ficha de DMs Guild (KB Presents en los de Baker hasta 2023). Si no hay sello, «Dungeon Masters Guild».
- **Formato**: `format` en cada edición (`pdf` o impresión bajo demanda), con el mismo valor que en los libros OSR.
- **Tests**: el de alcance solo en inglés exime los libros con `creator`; el de tiendas permite `dmsguild` si el sistema es una edición anterior o el libro tiene `creator`. `affiliate-coverage.mjs` revisa DMs Guild en estos libros.
- **Ficha**: una línea bajo el título («De Keith Baker, creador de Eberron · No es oficial de Wizards of the Coast»), con los tokens y la escala tipográfica que ya existen. En el listado se muestra el nombre del creador en lugar de la editorial.
- **Descripción**: propia y en castellano, como en el resto de la sección. Los títulos no se traducen.

## Risks / Trade-offs

- [El criterio de autoría por número de firmantes es mecánico] → Es fácil de comprobar en la ficha de DMs Guild. Los casos dudosos se le plantean al usuario.
- [Faltan libros de Ed Greenwood si su listado tiene más páginas] → Una tarea revisa la página 2 y la búsqueda por su nombre antes de cerrar la lista.
- [Las portadas de DMs Guild solo se sacan en Chrome] → Se descargan de cloudfront (`d1vzi28wh99zvq.cloudfront.net/images/8957/<id>.webp`), que responde sin JavaScript.
