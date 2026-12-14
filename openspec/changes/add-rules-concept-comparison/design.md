# Design

## Context

Ver proposal.md, «Why». Hoy un concepto de `data/reglas/conceptos/` tiene
definición (cita del SRD 5.2.1 y texto propio con referencias) y una lista de
términos con `note` opcional sin referencias propias; solo hay notas en 61 de
unos 400 términos. Las respuestas de los sistemas (`data/reglas/sistemas/`) ya
tienen, tema a tema, cómo funciona cada regla con su página: son la fuente
principal para escribir la comparación, sin volver a leerlo todo.

La sección ya separa los sistemas en tres bloques con `splitSystems`
(`src/utils/rulesIndex.ts`): ediciones de D&D (`dnd`), otros juegos y OSR y NSR
(`movement`). La página de concepto se prerenderiza con el concepto completo,
que va en su propio trozo.

## Goals / Non-Goals

**Goals:**

- Un párrafo comparativo por bloque, legible de corrido, con la página de cada
  regla.
- Notas cortas en la tabla donde la regla cambia, con su página si no es la del
  término.
- Que la validación de referencias, términos y vocabulario vigilado cubra el
  texto nuevo igual que el existente.

**Non-Goals:**

- Cambiar la definición, el vocabulario de referencia o los términos.
- Exigir nota en todos los términos: sin nota significa «igual que la
  referencia».
- Llevar la comparación al índice, al buscador o a los datos estructurados
  (`DefinedTerm` sigue con la definición).

## Decisions

1. **Datos:** campo `comparison` en el concepto, un objeto con las claves
   `dnd`, `other` y `osr_nsr`, cada una `{ text, references }` con la misma
   forma que `definition` sin cita. Alternativa descartada: una lista de
   párrafos con su bloque, que obliga a validar duplicados y orden. Texto en
   uno o varios párrafos separados por `\n\n`.
2. **Bloque de cada sistema:** el mismo criterio que `splitSystems` (edición
   oficial de D&D, juego de `RULES_OSR_NSR` con movimiento, resto). Los tests
   exigen el párrafo de cada bloque con al menos un término; un bloque sin
   términos puede tenerlo.
3. **Notas con referencias:** campo opcional `note_references` en el término.
   La nota sigue siendo una o dos frases; si se apoya en la página del término,
   no hace falta repetirla.
4. **Página:** sección «Cómo funciona en cada juego» después de «Definición»,
   con un subtítulo por bloque en el orden de la sección y las referencias de
   cada párrafo con el componente `References` de siempre. Los bloques de otros
   juegos y de OSR y NSR llevan el aviso corto de que no son D&D oficial, como en
   las páginas de tema. Las notas siguen debajo del término en la tabla, con sus
   referencias en la columna «Dónde».
5. **Validación:** el texto de `comparison` y las notas entran en la
   comprobación de vocabulario vigilado; sus referencias, en la de referencias
   (libro del catálogo, idioma, impresión). Sin comprobar longitud de las notas:
   lo revisa el usuario.
6. **Cobertura:** `just rules-coverage` añade «bloques sin párrafo» (debería
   salir vacío tras el contenido) y «términos sin nota», por concepto, para
   decidir a mano si falta matiz.
7. **Contenido por grupos**, una PR apilada cada uno, en este orden: pruebas y
   tiradas (8 conceptos, con ventaja y prueba de característica como muestra
   para revisar el tono con el usuario antes de seguir), combate (10),
   personaje (9) y magia (4). Primero se escribe desde las respuestas ya
   referenciadas; lo que no esté en ellas se lee en los libros de la
   biblioteca.

## Risks / Trade-offs

- [Párrafos que repiten la tabla] → El párrafo compara y agrupa («todos los
  retroclones de B/X…, salvo…»); la tabla da el término y el matiz de cada uno.
- [Afirmaciones generalizadas sin página para cada juego] → Cada juego nombrado
  lleva su referencia; lo que no se haya leído no se afirma. Lección de la fase
  3: generalizar «todos los OSR» falló varias veces.
- [Mucho contenido nuevo de golpe] → PR por grupos y muestra revisada por el
  usuario en la primera.
- [Hidratación] → El texto sale del mismo trozo del concepto en el servidor y
  en el navegador; sin cambios en la carga.

## Migration Plan

Campo nuevo opcional en el esquema y obligatorio por test solo cuando el
contenido del último grupo esté escrito: hasta entonces el test de bloques se
salta los conceptos aún sin `comparison`, con una lista de pendientes que se
vacía en cada PR (como `PENDING_COVERS` en cómics). La campaña de difusión de
`/reglas` sale cuando se publique la última PR.
