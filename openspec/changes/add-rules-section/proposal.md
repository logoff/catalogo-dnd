# Proposal: sección de reglas comparadas

## Why

El catálogo dice qué libros hay en cada edición de D&D, pero no en qué se diferencian sus reglas ni qué tipo de partida sale de cada una. En castellano no hay una referencia que compare las reglas edición a edición con el vocabulario oficial de cada una y la página del libro donde está cada regla. Es útil para quien duda qué edición jugar o comprar, y para quien busca un término concreto («qué es el GAC0»). Es la fase 1 de la incidencia #219: la sección, su modelo de datos y las nueve ediciones oficiales de D&D. Los demás juegos de la familia llegarán en cambios posteriores sobre el mismo modelo.

## What Changes

- Una sección nueva, `/reglas`, separada de las guías, que se lee por capas:
  - **Perfil de estilo** de cada sistema: qué tipo de partida favorece, en texto propio y presentado como valoración.
  - **Matriz por temas**: unos veinte temas planteados como preguntas («¿Cómo se resuelve un ataque?»), con una respuesta corta por sistema.
  - **Detalle de cada respuesta**: cómo funciona, con sus referencias.
  - **Página por tema**: cómo ha evolucionado esa regla a lo largo del árbol de sistemas.
- **Glosario de conceptos**: una página por concepto (`/reglas/<concepto>`) con su nombre en castellano y en inglés, su definición, el término oficial de cada edición con libro, idioma, impresión y página (enlazados a la ficha del libro cuando está en el catálogo) y los documentos abiertos en los que aparece.
- **Vocabulario estricto:**
  - La referencia es el SRD 5.2.1 en castellano. Después, el término oficial de cada edición, en castellano si se publicó.
  - Lo que nunca salió en castellano se nombra en inglés y toma el nombre en castellano de la traducción oficial de otra edición, citándola. No se inventan traducciones.
- **Herencia por el árbol:** cada sistema solo anota en qué se diferencia de su padre (`derived_from`); lo demás lo hereda y la página lo muestra como heredado.
- **Citas literales** de documentos abiertos donde la licencia lo permite, cumpliendo lo que exige cada una:
  - CC-BY-4.0: la atribución.
  - OGL 1.0a: el texto de la licencia, la Section 15 y el Open Game Content marcado.
  - ORC: su aviso.

  Los avisos se generan a partir de las citas, y un test impide publicar una cita sin fuente abierta. De lo que no tiene licencia abierta, solo resumen propio y página.

- **Hoja de reglas por sistema** (`/reglas/sistemas/<sistema>`) con su perfil de estilo y todas sus respuestas. Un **comparador** de dos sistemas, sin indexar.
- **Contenido de la fase 1:** los temas, los conceptos de esos temas y las nueve ediciones oficiales (D&D original, básico, AD&D 1.ª y 2.ª, 3.0, 3.5, 4E, 5E y 5.5E).
- **Indexación:** prerenderizado, sitemap, títulos y descripciones propios, datos `DefinedTerm`/`DefinedTermSet` de schema.org y conceptos en el buscador global, también por los términos de cada edición.
- La ficha de cada edición enlaza a su hoja de reglas, y la cabecera, a la sección.

## Capabilities

### New Capabilities

- `rules-records`: datos de la sección. Cubre los temas, los conceptos con sus nombres y términos por sistema, las respuestas de cada sistema con su herencia, las referencias a libros y las reglas de vocabulario.
- `rules-open-content`: citas literales de documentos abiertos. Cubre qué licencias lo permiten, cómo se marca cada cita y los avisos de licencia generados.
- `rules-pages`: páginas de la sección (portada, tema, concepto, hoja de sistema y comparador), navegación e indexación.

### Modified Capabilities

- `site-search`: la búsqueda cubre también los conceptos de reglas, en un grupo propio, por su nombre en castellano, en inglés y por los términos de cada edición.
- `dnd-editions`: la ficha de cada edición enlaza a su hoja de reglas.

## Impact

- **Datos:** `data/reglas/` (temas, conceptos y respuestas por sistema) con sus esquemas en `data/schemas/`, e inventario maestro. Se usan los sistemas de `data/rol/systems/`, las licencias de `data/rol/licenses/` y los libros del catálogo y de `data/rol/books/` como destino de las referencias.
- **Código:**
  - Un módulo virtual en `vite.config.ts` y un cargador como los de novelas y rol.
  - Las páginas en `src/pages/rules/` y las rutas en `AppRoutes.tsx`.
  - `scripts/generate-sitemap.mjs`, un adaptador en `src/utils/siteSearch.ts`, la cabecera y la ficha de edición (`RpgSystemPage`).
- **Contenido:** mucho texto propio y verificado en las fuentes. Las tareas de datos son la parte más larga del cambio.
- **Documentación:** `CLAUDE.md` y una skill nueva para dar de alta temas, conceptos y respuestas.
- Fuera de esta fase: Pathfinder y los demás juegos (fases 2 y 3), y los enlaces desde las fichas de libros y las recomendaciones «si te gusta X» (fase 4).
