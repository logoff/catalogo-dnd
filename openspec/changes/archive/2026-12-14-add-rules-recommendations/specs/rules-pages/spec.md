# Spec Delta

## MODIFIED Requirements

### Requirement: Página de concepto

Cada concepto SHALL tener una página `/reglas/:concepto` con su nombre en
castellano y en inglés, su definición, una tabla con el término de cada
sistema y sus referencias, los documentos abiertos en los que aparece, sus
temas y sus conceptos relacionados. Cada sistema de la tabla SHALL enlazar a
su hoja de reglas y a su ficha (`/ediciones/:edicion` para las ediciones de
D&D, `/rol/:sistema` para los demás).

#### Scenario: Ficha del glosario

- **WHEN** un visitante abre `/reglas/clase-de-armadura`
- **THEN** ve «clase de armadura» y «Armor Class», la definición, el término
  de cada edición con su libro y su página, y los SRD que lo recogen

#### Scenario: Del glosario a la ficha del juego

- **WHEN** un visitante abre `/reglas/clase-de-armadura` y busca el término
  de Basic Fantasy
- **THEN** encuentra un enlace a `/reglas/sistemas/basic-fantasy` y otro a
  `/rol/basic-fantasy`

### Requirement: Hoja de reglas de un sistema

Cada sistema con respuestas SHALL tener una página
`/reglas/sistemas/:sistema` con su perfil de estilo, presentado como
valoración, con sus ejes y sus justificaciones enlazadas, sus
recomendaciones de sistemas parecidos («Si te gusta…, prueba…»), si las
tiene, y todas sus respuestas agrupadas por tema, propias y heredadas, y un
enlace a la ficha del sistema: `/ediciones/:edicion` para las ediciones de
D&D y `/rol/:sistema` para los otros juegos.

#### Scenario: Hoja de AD&D 2.ª edición

- **WHEN** un visitante abre `/reglas/sistemas/dnd-add2`
- **THEN** ve el perfil de estilo marcado como valoración, todas las
  respuestas por grupo de temas y un enlace a `/ediciones/dnd-add2`

#### Scenario: Hoja de Pathfinder 2E

- **WHEN** un visitante abre `/reglas/sistemas/pathfinder-2e`
- **THEN** ve su perfil y sus respuestas y un enlace a `/rol/pathfinder-2e`

#### Scenario: Recomendaciones en la hoja

- **WHEN** un visitante abre `/reglas/sistemas/dolmenwood`
- **THEN** ve, junto al perfil, hasta tres juegos parecidos con los ejes en
  que coinciden, cada uno enlazado a su hoja de reglas
