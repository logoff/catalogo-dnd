# Tasks: sección de reglas comparadas

## 1. Modelo de datos y validación

- [x] 1.1 Crear los esquemas `rules-topic`, `rules-concept` y `rules-system` en `data/schemas/` (referencias tipadas a producto, libro de rol y cita literal; variantes; `igualQue`; perfil con ejes). Crear `data/reglas/` con `temas.json`, `ejes.json`, `vocabulario-vigilado.json` e `inventory.md` vacíos. Comprobación: los esquemas validan un tema, un concepto y una respuesta de ejemplo en un test.
- [x] 1.2 Escribir en `src/utils/rules.ts` la resolución de la herencia (solo por `revision` y `compatible`, con `heredadaDe`) y el cálculo de «cambia respecto al antecesor». Comprobación: tests de 3.5 heredando de 3.0, de 4E sin heredar de 3.5 y de `igualQue`.
- [x] 1.3 Escribir los tests de datos:
  - esquemas;
  - temas como preguntas;
  - relacionados, sistemas, libros y documentos existentes;
  - referencias con página e impresión cuando hace falta;
  - términos y nombres con referencia;
  - vocabulario vigilado;
  - rutas reservadas;
  - inventario en los dos sentidos;
  - perfiles con ejes justificados.

  Comprobación: un dato de prueba que rompe cada regla hace fallar su test.

- [x] 1.4 Escribir el test de cobertura de la fase 1: las nueve ediciones responden a todos los temas, con respuesta propia o heredada, y tienen perfil. Hasta cerrar el grupo 5, el test solo comprueba los temas ya cargados. Añadir `just rules-coverage`, que lista los huecos. Comprobación: el test nombra la edición y el tema que faltan.

## 2. Citas literales y avisos de licencia

- [x] 2.1 Añadir a las fichas de `data/rol/licenses/` los campos de aviso que hacen falta: texto de la OGL 1.0a, líneas de la Section 15 de cada documento OGL, frase de atribución CC-BY del SRD 5.2.1 y del 5.1, y aviso ORC. Actualizar su esquema. Comprobación: `just check`.
- [x] 2.2 Escribir la función que reúne los avisos a partir de las citas y los tests: cita de un documento sin licencia abierta, cita sin aviso y documento citado que falta en la Section 15. Comprobación: los tres casos fallan con datos de prueba.

## 3. Cargador y páginas

- [x] 3.1 Crear el plugin `virtual:rules-index` en `vite.config.ts` y `src/services/rulesLoader.ts` (`useRulesIndex`, `useRulesConcept`, `useRulesSystem`), con la caché llena en `entry-server.tsx` y la precarga por ruta en `main.tsx`. Comprobación: tests del cargador y `just build` sin avisos de hidratación en `/reglas`.
- [x] 3.2 Crear la portada `/reglas` y la página de tema `/reglas/temas/:tema` (tabla en escritorio, tarjetas en móvil, detalle desplegable, heredadas marcadas, conceptos del tema). Comprobación: tests de las dos páginas y revisión visual en `just dev`.
- [x] 3.3 Crear la página de concepto `/reglas/:concepto` (nombres, definición, tabla de términos con referencias, documentos abiertos, temas, relacionados) y el componente de término en inglés con `<i lang="en">`. Comprobación: tests de la página y del componente.
- [x] 3.4 Crear la hoja de sistema `/reglas/sistemas/:sistema`, con el perfil marcado como «Valoración», y el comparador `/reglas/comparar` con `?a=&b=`, prerenderizado vacío y `noindex`. Comprobación: tests de las dos páginas, incluida la URL del comparador.
- [x] 3.5 Crear `/reglas/avisos` con los avisos generados y enlazarla desde las páginas con citas y desde la portada. Comprobación: test que exige el enlace en un concepto con cita.
- [x] 3.6 Añadir las rutas a `AppRoutes.tsx`, con la página de no encontrado para temas, conceptos y sistemas inexistentes o sin respuestas. Comprobación: tests de rutas.

## 4. Indexación, buscador y enlaces

- [x] 4.1 Añadir a `scripts/generate-sitemap.mjs` la portada, los temas, los conceptos, las hojas de sistema y los avisos, sin el comparador. Añadir títulos y descripciones propios, con el nombre en castellano y en inglés en los conceptos. Comprobación: test del sitemap y del `<head>` de un concepto prerenderizado.
- [ ] 4.2 Generar el JSON-LD `DefinedTerm` en cada concepto y `DefinedTermSet` en la portada, con funciones puras. Comprobación: tests de las funciones y el JSON-LD de un concepto validado con la herramienta de resultados enriquecidos de Google.
- [x] 4.3 Añadir el adaptador de conceptos en `src/utils/siteSearch.ts` (nombre en castellano, nombre en inglés y términos de cada sistema) y el grupo «Reglas», al final del orden de grupos. Comprobación: tests de «armor class» y «thac0» en `siteSearch.test.ts`.
- [x] 4.4 Enlazar la hoja de reglas desde la ficha de cada edición (`RpgSystemPage`), y en los dos sentidos entre `/guias/2014-vs-2024` y la hoja de la 5.5E. Comprobación: test de la ficha de AD&D 2.ª edición.

## 5. Contenido de la fase 1

Cada lote se comprueba en los libros oficiales y en el SRD 5.2.1 en castellano, y se presenta al usuario con las dudas de traducción o de regla antes de cerrarlo.

- [x] 5.1 Cerrar con el usuario el catálogo de temas (unos veinte, en forma de pregunta, por grupo) y los ejes de estilo con sus niveles, y cargarlos en `temas.json` y `ejes.json`. Comprobación: tests de datos en verde y visto bueno del usuario.
- [x] 5.2 Grupo «Resolución» y «Personaje»: conceptos y respuestas de las nueve ediciones. Comprobación: `just rules-coverage` sin huecos en esos grupos y revisión del usuario.
- [x] 5.3 Grupo «Combate»: conceptos y respuestas de las nueve ediciones. Comprobación: igual que 5.2.
- [x] 5.4 Grupos «Magia» y «Aventura y campaña»: conceptos y respuestas de las nueve ediciones. Comprobación: igual que 5.2.
- [x] 5.5 Grupo «El Dungeon Master»: conceptos y respuestas de las nueve ediciones. Comprobación: igual que 5.2.
- [x] 5.6 Escribir el perfil de estilo de las nueve ediciones, con cada nivel justificado. Comprobación: test de perfiles y revisión del usuario.
- [ ] 5.7 Escribir la introducción de cada tema y la portada. Comprobación: test de cobertura completo en verde y revisión del usuario.

## 6. Documentación y herramientas

- [x] 6.1 Crear la skill `add-rules`: cómo comprobar en el libro, cómo citar (libro, idioma, impresión y página), vocabulario del SRD 5.2.1, citas literales y licencias, herencia e `igualQue`, y preguntar al usuario ante cualquier duda. Comprobación: la skill aparece en la lista y describe cada paso.
- [x] 6.2 Documentar la sección en `CLAUDE.md` (datos, herencia, vocabulario, citas y avisos, rutas, `just rules-coverage`). Comprobación: el apartado existe y la ruta figura en «Rutas».

## 7. Integración y publicación

- [ ] 7.1 Hacer que el test de cobertura exija todos los temas, no solo los que ya tienen respuestas, y añadir «Reglas comparadas» al grupo «Libros» de la cabecera cuando esté en verde. Comprobación: test de la cabecera.
- [ ] 7.2 Ejecutar `just check` y `just build`, y revisar en el navegador la portada, un tema, un concepto con cita, una hoja de sistema, el comparador y los avisos, en tema claro y oscuro y en móvil. Comprobación: todo en verde y visto bueno del usuario.

## Workflow follow-up

- Abrir las PR por fases (modelo y páginas; lotes de contenido; indexación) con «Closes #219» solo en la última de la fase 1 si la incidencia se reescribe para la fase 1, o enlazándola si sigue abierta para las fases 2 a 4.
- Archivar la change con `/opsx:archive` cuando esté fusionada y abrir la change de la fase 2.
