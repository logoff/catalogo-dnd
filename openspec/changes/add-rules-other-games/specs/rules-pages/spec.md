# Spec Delta

## MODIFIED Requirements

### Requirement: Portada de la sección

El sitio SHALL tener una página `/reglas` que explique qué es la sección y
cómo leerla y que enlace a los temas agrupados, a la hoja de cada sistema con
respuestas, al glosario de conceptos en orden alfabético, al comparador y a
la página de avisos de licencia. Las hojas de sistema SHALL presentarse en
dos bloques: las ediciones de D&D y, aparte, los otros juegos.

#### Scenario: Entrar en la sección

- **WHEN** un visitante abre `/reglas`
- **THEN** ve los temas por grupo, las nueve ediciones de D&D, los otros
  juegos en un bloque aparte y el glosario, cada uno enlazado a su página

### Requirement: Página de tema

Cada tema SHALL tener una página `/reglas/temas/:tema` con su pregunta, una
introducción propia, la respuesta corta de cada sistema, con su detalle y
referencias a un clic, y los conceptos del tema enlazados. Las respuestas de
las ediciones de D&D SHALL ir primero, en orden cronológico, y las de los
otros juegos después, en un bloque aparte.

#### Scenario: Comparar un tema

- **WHEN** un visitante abre `/reglas/temas/como-se-resuelve-un-ataque`
- **THEN** ve la respuesta corta de cada edición de D&D, de 1974 a 2024, y
  después la de los otros juegos, y puede desplegar el detalle de cada una
  con sus referencias

### Requirement: Hoja de reglas de un sistema

Cada sistema con respuestas SHALL tener una página
`/reglas/sistemas/:sistema` con su perfil de estilo, presentado como
valoración, con sus ejes y sus justificaciones enlazadas, y todas sus
respuestas agrupadas por tema, propias y heredadas, y un enlace a la ficha
del sistema: `/ediciones/:edicion` para las ediciones de D&D y
`/rol/:sistema` para los otros juegos.

#### Scenario: Hoja de AD&D 2.ª edición

- **WHEN** un visitante abre `/reglas/sistemas/dnd-add2`
- **THEN** ve el perfil de estilo marcado como valoración, todas las
  respuestas por grupo de temas y un enlace a `/ediciones/dnd-add2`

#### Scenario: Hoja de Pathfinder 2E

- **WHEN** un visitante abre `/reglas/sistemas/pathfinder-2e`
- **THEN** ve su perfil y sus respuestas y un enlace a `/rol/pathfinder-2e`

## ADDED Requirements

### Requirement: Juegos que no son D&D

Las respuestas, hojas y bloques de los sistemas que no son ediciones de D&D
SHALL distinguirse a simple vista de las de D&D e indicar que no son
productos de Wizards of the Coast.

#### Scenario: Hoja de Shadowdark

- **WHEN** un visitante abre `/reglas/sistemas/shadowdark`
- **THEN** ve que Shadowdark no es D&D oficial
