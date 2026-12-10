# Design: sección de reglas comparadas

## Context

- Las nueve ediciones oficiales ya son sistemas en `data/rol/systems/`, cada una con su derivación tipada (`derived_from`: `revision`, `compatible`, `major_rewrite` o `inspiration`). Las licencias y los documentos abiertos (SRD 3.0, 3.5, 5.1 y 5.2, OGL 1.0a, ORC, CC-BY-4.0) tienen ficha en `data/rol/licenses/`.
- Los libros que se citarán ya tienen ficha casi todos: los de 5E y 2024 en `data/{2014,2024}/products/`, los de ediciones anteriores en `data/rol/books/<sistema>/`, con sus ediciones por idioma.
- Las secciones grandes (novelas, cómics, rol) cargan un índice ligero desde un módulo virtual de `vite.config.ts` y cada ficha en un trozo aparte. `entry-server.tsx` llena la caché entera para prerenderizar.
- El SRD 5.2.1 en castellano (CC-BY-4.0) es la referencia de vocabulario. El D&D básico tiene varias versiones (Holmes, Moldvay y Cook, BECMI y Rules Cyclopedia) bajo un solo sistema.

## Goals / Non-Goals

**Goals:**

- Un modelo de datos que admita después Pathfinder, los clones OSR y los demás juegos sin cambiar su forma, solo añadiendo datos.
- Que todo lo verificable lo vigilen los tests: vocabulario, referencias, licencias de las citas, herencia y cobertura.
- Separar en las páginas los hechos (respuestas, términos, citas) de la valoración (perfil de estilo).

**Non-Goals:**

- Sistemas que no sean las nueve ediciones de D&D (fases 2 y 3 de #219).
- Enlaces desde las fichas de libros a sus conceptos y recomendaciones «si te gusta X» (fase 4).
- Reglas opcionales de revistas (Dragon, Dungeon) o de suplementos menores, salvo que un tema las necesite para entenderse.

## Decisions

### Datos en `data/reglas/`

```text
data/reglas/
  temas.json                  catálogo cerrado de temas (id, pregunta, grupo, orden, introducción)
  ejes.json                   catálogo cerrado de ejes de estilo y sus niveles
  conceptos/<id>.json         un concepto: nombres, definición, términos por sistema, temas, relacionados
  sistemas/<sistema>.json     respuestas del sistema por tema y su perfil de estilo
  vocabulario-vigilado.json   formas incorrectas y su forma correcta
  inventory.md                lista maestra de temas y conceptos
```

Los esquemas van en `data/schemas/` (`rules-topic`, `rules-concept`, `rules-system`). Los temas tienen ficha conjunta porque son pocos y se editan juntos. Los conceptos y los sistemas, una ficha cada uno, como en el resto del catálogo.

La alternativa era guardar las respuestas dentro de cada concepto, pero un tema reúne varios conceptos y la herencia se resuelve por sistema, así que las respuestas van por sistema.

### Referencias como datos tipados

Una referencia apunta a un libro existente, y los tests comprueban que exista:

- `{ "producto": "2024/PHB" }` para los libros de 5E y 2024.
- `{ "rol": "dnd-add2/players-handbook" }` para los de `data/rol/books/`.

Además lleva `idioma`, `impresion` (solo si hay varias con distinta paginación) y `paginas` (`"27"` o `"27-29"`).

Una cita literal es otro tipo: `{ "cita": "…", "documento": "srd-5-2", "version": "5.2.1", "idioma": "es", "seccion": "…", "paginas": "…" }`. Su documento es una ficha de `data/rol/licenses/`, y su licencia sale de esa ficha.

Si un libro no tiene ficha en el catálogo, se da de alta primero con la skill que le corresponda: no se admiten referencias a texto libre.

### Herencia resuelta por una función pura

`src/utils/rules.ts` resuelve la respuesta efectiva de un sistema a un tema. Si tiene respuesta propia, se usa esa. Si no, se sigue su primera derivación mientras sea `revision` o `compatible` (ver la spec `rules-records`). El resultado lleva `heredadaDe`.

La misma función calcula si una respuesta propia «cambia» respecto a la del antecesor, para la vista de evolución. Una respuesta propia puede declarar `igualQue: "<sistema>"` cuando, tras una reescritura, la regla coincide con la de otro sistema. Así se distingue «no lo hemos escrito» de «es igual», que es un hecho verificado con su propia referencia.

### Variantes dentro de un sistema

Una respuesta puede llevar `variantes`: notas para una versión concreta (por ejemplo, «Rules Cyclopedia» en el básico o «revisión de 1995» en AD&D 2.ª), cada una con sus referencias.

La alternativa era partir el básico en cuatro sistemas, pero eso rompería el árbol y la sección de ediciones, que los tratan como uno.

### Vocabulario vigilado por un test

- `vocabulario-vigilado.json` lista las formas incorrectas («Clase de Armadura» en mitad de frase, «Bonificador de competencia»…) con la forma del SRD 5.2.1 en castellano y su página. Un test recorre todos los textos de `data/reglas/` y falla si encuentra una.
- Los nombres en castellano de los conceptos que están en el SRD se comprueban a mano contra el documento al darlos de alta. La skill lo exige con la página del SRD en la referencia.

### Perfil de estilo con ejes cualitativos

Los ejes tienen tres niveles con nombre, sin cifras, para no aparentar una precisión que una valoración no tiene. Propuesta inicial de ejes, que se revisará con el usuario antes de escribir los perfiles:

- **Letalidad:** cuánto cuesta morir.
- **Peso del combate táctico:** posición, cuadrícula y opciones por turno.
- **Exploración y recursos:** luz, carga, tiempo y provisiones.
- **Criterio del Dungeon Master frente a reglas escritas.**
- **Complejidad del personaje:** decisiones al crearlo y al subir de nivel.

Cada nivel enlaza a los temas que lo justifican, y el texto del perfil se presenta con la etiqueta «Valoración».

### Carga y prerenderizado

- **Módulo `virtual:rules-index`**, en un trozo aparte que solo descarga la sección y el buscador: temas, ejes, nombres y términos de los conceptos, y el resumen corto de cada respuesta.
- **Fichas de concepto y hojas de sistema**, cada una en su trozo con `import.meta.glob`.
- **Caché síncrona** en `src/services/rulesLoader.ts` (`useRulesIndex`, `useRulesConcept`, `useRulesSystem`), con el mismo patrón que `rpgLoader.ts`.
- **Prerenderizado:** `entry-server.tsx` llena la caché y `main.tsx` precarga lo de la ruta antes de hidratar.
- **El comparador** se prerenderiza vacío y lee `?a=&b=` tras hidratar, como `/buscar` (`UNLISTED_PATHS` en `scripts/prerender.mjs`).

### Páginas y componentes

- Las páginas van en `src/pages/rules/`, con los componentes base de `src/components/ui/`, los tokens y `headingClass`.
- En escritorio, la matriz de un tema es una tabla, con el detalle desplegable en la propia fila. En móvil, una lista de tarjetas.
- Los términos en inglés usan un componente propio que pinta `<i lang="en">`.
- El JSON-LD `DefinedTerm` y `DefinedTermSet` lo generan funciones puras con tests, como las del resto de metadatos.

### Página de avisos generada

- `/reglas/avisos` reúne las atribuciones CC-BY, el texto de la OGL 1.0a y los avisos ORC de los documentos realmente citados, que salen de las citas.
- El texto de la OGL 1.0a, las líneas de la Section 15 de cada documento y los avisos ORC se guardan en sus fichas de `data/rol/licenses/`, con campos nuevos.
- Un test cruza las citas con los avisos.

### Navegación y guías

- La cabecera añade «Reglas comparadas» en el grupo «Libros», sin tocar la estructura del menú, que está en medición (#101).
- `/guias/2014-vs-2024` sigue donde está y enlaza a la sección, y la hoja de la 5.5E enlaza a la guía.

### Herramientas

- La skill `add-rules` explica cómo dar de alta temas, conceptos y respuestas: comprobar cada dato en el libro, citar libro, idioma, impresión y página, usar el vocabulario del SRD 5.2.1 y preguntar al usuario ante cualquier duda de traducción o de regla.
- `just rules-coverage` lista los temas sin responder por sistema y los conceptos sin término en alguna edición.

## Risks / Trade-offs

- **[Un error de reglas o de vocabulario resta credibilidad a toda la sección]** → Cada dato lleva su referencia, y los tests exigen referencias y vigilan el vocabulario. Las dudas se le preguntan al usuario y lo no verificado no se publica.
- **[El volumen de contenido es grande: unos 20 temas por 9 sistemas, más los conceptos]** → La herencia reduce las respuestas de 3.5 y 5.5E. El trabajo se reparte en lotes por grupo de temas, cada uno con su revisión.
- **[La paginación cambia entre impresiones y traducciones]** → El campo `impresion` es obligatorio cuando el libro tiene varias. La referencia dice el idioma.
- **[Cumplir la OGL es engorroso y fácil de romper]** → La página de avisos se genera, y un test impide citas sin documento abierto y documentos citados sin aviso.
- **[Fichas de concepto con poco contenido que Google trate como flojas]** → Cada concepto exige definición, al menos un tema y términos de varias ediciones. Los conceptos que solo existen en una edición se explican dentro de su tema y no tienen ficha propia.
- **[Que la valoración parezca una guerra de ediciones]** → Ejes cualitativos, etiqueta «Valoración», justificación enlazada a los hechos y redacción en términos de «favorece», nunca de «es mejor».
- **[El tamaño del índice crece con las fases siguientes]** → El índice solo lleva resúmenes. Si pasa de un tamaño razonable, se parte por grupo de temas.

## Migration Plan

No hay datos que migrar. Se despliega en varias PR sobre la misma change:

1. Modelo, esquemas, tests, cargador y páginas vacías con un tema de prueba.
2. Lotes de contenido por grupo de temas.
3. Indexación, buscador y avisos.

La sección no se enlaza en la cabecera hasta que las nueve ediciones respondan a todos los temas. Para dar marcha atrás, basta con quitar las rutas y el enlace.

## Open Questions

- **Lista definitiva de conceptos de la fase 1.** Sale al escribir cada grupo de temas y se revisa con el usuario en cada lote.
- **Nombres finales de los ejes de estilo y de sus niveles.** Se revisan con el usuario antes de escribir los perfiles.
