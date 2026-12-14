# Tasks

## 1. Cálculo

- [x] 1.1 Escribir `recommendSystems` en `src/utils/rulesRecommendations.ts`: distancia por ejes (0-1-2), umbral 2, preferencia por sistemas no relacionados (misma familia, mismo linaje o derivación directa), un sistema por familia y por linaje, desempate por fecha y nombre, y los ejes coincidentes de cada recomendación. Comprobación: tests con perfiles de prueba para distancia, umbral, preferencia, variedad, orden estable y explicación.
- [x] 1.2 Añadir `recommendations` a cada sistema de `virtual:rules-index` y crear `virtual:rules-profiles` con el texto del perfil, los niveles y las recomendaciones para las fichas, con sus tipos. Comprobación: test de `buildRulesIndex` con datos reales que comprueba que los 51 sistemas tienen su entrada y que ninguno se recomienda a sí mismo.

## 2. Páginas

- [x] 2.1 Componente común «Si te gusta…, prueba…» con los ejes coincidentes y el enlace a la hoja de reglas, presentado como orientación. Comprobación: test del componente y revisión en `just dev` en tema claro y oscuro.
- [x] 2.2 Mostrar el bloque en `/reglas/sistemas/:sistema`, junto al perfil. Comprobación: test de la página con un sistema con recomendaciones y otro sin ellas.
- [x] 2.3 En `/rol/:sistema` y `/ediciones/:edicion`, acompañar el enlace a la hoja de reglas con el resumen del perfil y el bloque de recomendaciones; nada si el sistema no tiene hoja. Comprobación: tests de `RpgSystemPage` en las dos secciones y revisión en `just dev`.
- [x] 2.4 En `/reglas/:concepto`, añadir a cada sistema de la tabla de términos el enlace a su ficha. Comprobación: test de la página de concepto con una edición de D&D y un juego de `/rol`.

## 3. Cierre

- [x] 3.1 Actualizar CLAUDE.md (sección de reglas comparadas) y la skill `add-rules` con las recomendaciones y su criterio. Comprobación: `just check` y `just build` por debajo de 18.000 ficheros, sin errores de hidratación en la consola.
- [x] 3.2 Revisar con el usuario las recomendaciones de una muestra de sistemas (por ejemplo, 5E, Old-School Essentials, Cairn, Daggerheart y Dolmenwood) antes de publicar. Comprobación: visto bueno del usuario.

## Workflow follow-up

- Una PR para la implementación, con «Refs #219», apilada sobre la propuesta.
- Archivar el cambio con `/opsx:archive` cuando esté fusionada y cerrar #219 si no quedan fases.
