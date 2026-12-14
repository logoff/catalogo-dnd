# Design

## Context

- Cada uno de los 51 sistemas de `data/reglas/sistemas` tiene un perfil con
  cinco ejes (`data/reglas/ejes.json`) de nivel `low`, `medium` o `high`.
- Las fichas de `/rol` y `/ediciones` ya enlazan a la hoja de reglas con
  `hasRulesSheet` (`src/services/rulesLoader.ts`), que solo conoce los nombres
  de archivo y no carga ningún dato. El índice `virtual:rules-index` es un
  trozo aparte que solo descargan las páginas de reglas y el buscador.
- La familia (`family`) y las derivaciones (`derived_from`) están en
  `data/rol/systems`.
- Con los datos actuales solo hay 26 perfiles distintos para 51 sistemas: los
  empates son la norma, no la excepción. Por ejemplo, Old-School Essentials,
  D&D original, Cairn y Electric Bastionland tienen el mismo perfil.

## Goals / Non-Goals

**Goals:**

- Recomendaciones deterministas, explicables y baratas de calcular.
- Que la ficha de un juego en `/rol` o `/ediciones` muestre su estilo y a
  dónde ir después, sin descargar todo el índice de reglas.

**Non-Goals:**

- Enlaces desde las fichas de libros y del catálogo oficial.
- Un buscador o filtro de juegos por ejes.
- Cambiar los perfiles o añadir ejes.

## Decisions

1. **Distancia de Manhattan sobre niveles 0-1-2.** Con cinco ejes de tres
   niveles es la medida más fácil de explicar («coinciden en cuatro ejes y
   el quinto está a un paso»). Alternativa descartada: pesos por eje, que
   piden una decisión editorial que no hay. Umbral: distancia 2 como máximo,
   porque con 3 o más los juegos ya no se parecen de forma reconocible. Con los
   datos actuales y con el linaje, 48 de los 51 sistemas reciben tres
   recomendaciones; OSRIC, Pathfinder 2E y Starfinder 2E reciben dos.
2. **Orden: primero los no relacionados y después, solo para completar, los
   relacionados; dentro de cada grupo, distancia, después más reciente y
   después nombre.** Así lo pide la spec: un juego de la misma familia a
   distancia 0 no pasa por delante de uno de otra familia a distancia 1.
   «Relacionado» es misma `family`, mismo linaje o derivación directa en
   cualquier sentido. La fecha es la del sistema en `data/rol/systems`; se
   prefiere lo más reciente (decisión del usuario, aunque los clásicos salgan
   menos).
3. **Variedad: un sistema por familia y por linaje.** El linaje sube las
   derivaciones `compatible` y `revision` hasta una edición oficial de D&D o
   hasta que no haya más; `inspiration` y `major_rewrite` lo cortan. Agrupa
   los retroclones que «son lo mismo» (Labyrinth Lord, Aventuras en la Marca
   del Este, OSE, Basic Fantasy… con D&D básico; S&W y Vieja Escuela con D&D
   original; OSRIC e Hyperborea con AD&D 1.ª) y los juegos de Into the Odd
   (Cairn, Mausritter, Electric Bastionland…). Con la familia sola, casi cada
   clon tenía la suya y se recomendaban entre ellos. Coste aceptado: Shadowdark,
   sin linaje compartido, sale en más fichas.
4. **Explicación por ejes coincidentes**, con los nombres y niveles de
   `ejes.json` («letalidad alta, exploración alta»). Si coinciden los cinco
   ejes, se dice que tienen el mismo perfil.
5. **Dónde se calcula:** una función pura `recommendSystems(perfiles,
sistemas)` en `src/utils/rulesRecommendations.ts`. El plugin del índice de
   reglas la usa para añadir `recommendations` a cada sistema del índice
   (páginas de reglas), y un módulo virtual nuevo y pequeño,
   `virtual:rules-profiles`, expone para las fichas solo el texto del perfil,
   los cinco niveles y las recomendaciones (nombre, enlace y ejes). Se importa
   de forma estática en la ficha del sistema: son unos pocos kilobytes y así el
   prerenderizado y la hidratación ven lo mismo sin esperar a nada.
   Alternativa descartada: cargar `virtual:rules-index` en las fichas, que
   arrastra temas, conceptos y fuentes que no necesitan.
6. **Un componente común** para el bloque «Si te gusta…, prueba…» en la hoja
   de reglas y en la ficha, con los tokens de diseño de siempre.
7. **Glosario:** en `RulesConceptPage`, el nombre del sistema sigue enlazando a
   su hoja de reglas y se añade un enlace corto a su ficha (`path` del
   resumen del sistema, que ya existe en el índice).

## Risks / Trade-offs

- **Perfiles gruesos:** con tres niveles por eje, juegos muy distintos pueden
  empatar (Old-School Essentials y Electric Bastionland). La explicación por
  ejes deja claro en qué se parecen y en qué no; si con el uso resulta pobre,
  se puede afinar después con más ejes o con las respuestas.
- **Recomendaciones que cambian al añadir sistemas:** es lo esperado; el orden
  estable evita que cambien sin motivo.
- **Peso en el bundle de las fichas:** acotado a los 51 sistemas; si crece
  mucho, se puede pasar a un trozo aparte precargado como los demás.
