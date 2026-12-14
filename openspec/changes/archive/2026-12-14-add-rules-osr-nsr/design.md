# Design

## Context

- La fase 2 (`add-rules-other-games`, archivada) dejó la sección con veinte
  sistemas en dos bloques (D&D y otros juegos), cobertura estricta para los
  veinte y el castellano exigido solo con edición publicada.
- En `data/rol/systems/` hay 38 sistemas con `movement` (27 OSR y 11 NSR).
  Dungeon Crawl Classics y Shadowdark ya están en la sección; quedan 36.
- Casi todos derivan de una edición de D&D o de otro juego del movimiento:
  los clones de B/X (`compatible` con `dnd-basic`), los del D&D original o de
  AD&D, la familia de The Black Hack, la de La Marca del Este y la de Into the
  Odd y Cairn. Unos pocos son reescrituras (`major_rewrite`) o inspiraciones.
- Biblioteca: tienen libro básico Old-School Essentials, Basic Fantasy,
  Swords & Wizardry, Vieja Escuela, Castles & Crusades, Aventuras en la Marca
  del Este, Leyendas y Crónicas de la Marca del Este, La Marca Estelar, Axis
  Mundi, Mörk Borg y Runecairn (Dolmenwood solo con el avance). Faltan, entre
  otros, Labyrinth Lord, Lamentations of the Flame Princess, OSRIC,
  Hyperborea, Knave, Cairn, Into the Odd, Mausritter, The Black Hack y Worlds
  Without Number.

## Goals / Non-Goals

**Goals:**

- Los juegos OSR y NSR con libro disponible responden a los 22 temas con el
  mismo rigor que el resto, diciendo siempre qué cambian respecto a su
  edición de origen.
- Que las páginas sigan siendo legibles con más de cincuenta sistemas.

**Non-Goals:**

- Conseguir libros: los que faltan los aporta el usuario cuando quiera.
- Juegos que no son OSR ni NSR ni están ya en la sección.
- Enlaces inversos desde las fichas de libros (fase 4).

## Decisions

### 1. Cobertura por disponibilidad

`src/utils/rules.ts` gana `RULES_OSR_NSR` con los juegos que tienen libro
básico disponible. El test de cobertura los exige como a los demás. Añadir un
juego cuando llegue su libro es añadirlo a la lista y escribir sus
respuestas. Se descarta exigir los 36 desde el principio porque bloquearía la
fase por libros que no están.

### 2. Respuestas: misma regla que la fase 2

Cada tema se comprueba en el libro del juego. Si coincide con su origen,
`same_as` y la página propia; si difiere, respuesta que empieza por «Cambia
respecto a…». Los clones de B/X y del D&D original repiten muchas reglas: se
espera mucho `same_as`, pero nunca sin abrir su libro.

### 3. Tercer bloque, agrupado por movimiento

El índice marca cada sistema como D&D, otro juego u OSR/NSR (con su
movimiento). La portada, los temas, el comparador y las hojas muestran el
tercer bloque aparte, con subtítulos «OSR» y «NSR». En las páginas de tema,
las respuestas de este bloque se ordenan por fecha dentro de cada
movimiento.

### 4. Vocabulario

Juegos con edición en castellano (Old-School Essentials de The Hills Press,
Swords & Wizardry, Vieja Escuela, Axis Mundi, La Marca del Este y
Runecairn de Outremer): términos de su
edición en castellano. Sin castellano publicado: en inglés, sin traducir los
términos propios.

### 5. Lotes y PR

Lotes por familia, cada uno su PR apilada: clones de B/X (OSE, Basic Fantasy,
Axis Mundi, Dolmenwood si llega su libro); La Marca del Este (Aventuras,
Leyendas, Crónicas, La Marca Estelar); D&D original y AD&D (Swords &
Wizardry, Vieja Escuela, Castles & Crusades); NSR (Mörk Borg, Runecairn).
Después, los que vaya aportando el usuario.

## Risks / Trade-offs

- [Páginas de tema muy largas] → Tercer bloque agrupado y al final; si sigue
  siendo largo, se propondrá plegarlo en otra fase.
- [Muchos sistemas casi iguales] → `same_as` con página propia y perfiles que
  remiten a su origen; el valor está en las diferencias.
- [Biblioteca incompleta] → Cobertura por disponibilidad; el inventario
  lista los que faltan.

## Migration Plan

Sin migración: ficheros nuevos y una lista nueva en `rules.ts`.
