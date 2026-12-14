# Proposal

## Why

La sección de reglas compara ya 51 sistemas con un perfil de estilo cada uno,
pero ese perfil solo se ve en la hoja de reglas y no ayuda a dar el paso
siguiente: si a alguien le gusta un juego, no hay nada que le proponga otros
parecidos de fuera de su familia. Es la fase 4 de #219.

## What Changes

- Recomendaciones «Si te gusta X, prueba…»: para cada sistema con perfil,
  hasta tres sistemas con el perfil más parecido, con preferencia por los que
  no son de su misma familia ni de su linaje de reglas (los retroclones de una
  misma edición) ni derivan directamente de él o él de ellos, y la
  explicación de en qué se parecen (los ejes que comparten).
- Se calculan en el build, a partir de los perfiles de `data/reglas/sistemas`
  y del árbol de `data/rol/systems`, con una lógica pura y probada.
- Se muestran en la hoja de reglas (`/reglas/sistemas/:sistema`) y en la ficha
  del sistema (`/rol/:sistema` y `/ediciones/:edicion`), donde además el
  enlace que ya existe a la hoja de reglas pasa a ir acompañado del resumen
  del perfil de estilo.
- En la página de cada concepto, cada sistema de la tabla de términos enlaza
  también a su ficha, además de a su hoja de reglas.
- Fuera de alcance: enlaces desde las fichas de libros y desde el catálogo
  oficial, y un buscador de juegos por ejes.

## Capabilities

### New Capabilities

- `rules-recommendations`: cálculo de los sistemas parecidos por perfil de
  estilo, con su criterio de parecido, de desempate y de explicación.

### Modified Capabilities

- `rules-pages`: la hoja de reglas muestra las recomendaciones y la página de
  concepto enlaza a la ficha de cada sistema.
- `rpg-systems`: la ficha del sistema muestra el resumen del perfil y las
  recomendaciones junto al enlace a su hoja de reglas.
- `dnd-editions`: la ficha de la edición muestra lo mismo.

## Impact

- Código: nueva lógica en `src/utils/rulesRecommendations.ts` con tests;
  `vite.config.ts` (índice de reglas y un módulo virtual pequeño con perfiles
  y recomendaciones para las fichas); `RulesSystemPage`, `RulesConceptPage`,
  `RpgSystemPage`; un componente común para el bloque de recomendaciones.
- Bundle: las fichas de `/rol` y `/ediciones` necesitan el resumen de los 51
  perfiles y sus recomendaciones, unos pocos kilobytes.
- Datos: ninguno nuevo; se usan los perfiles existentes.
- Documentación: CLAUDE.md (sección de reglas comparadas) y la skill
  `add-rules`.
