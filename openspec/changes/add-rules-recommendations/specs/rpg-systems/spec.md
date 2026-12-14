# Spec Delta

## MODIFIED Requirements

### Requirement: Ficha del sistema

El sitio SHALL tener una ficha por sistema en `/rol/:sistema`, con su
descripción, sus características, sus datos, sus licencias enlazadas, sus
derivaciones en los dos sentidos (de qué deriva y qué deriva de él), las
otras ediciones de su familia y sus libros. Una derivación de una edición
anterior de D&D SHALL enlazar a su ficha en `/ediciones`. Si el sistema tiene
respuestas en la sección de reglas, la ficha SHALL enlazar a su hoja de
reglas en `/reglas/sistemas/:sistema` y SHALL mostrar junto al enlace el
resumen de su perfil de estilo, presentado como valoración, y sus
recomendaciones de sistemas parecidos, si las tiene.

#### Scenario: Sistemas derivados

- **WHEN** un visitante abre la ficha de Pathfinder 1E
- **THEN** ve Starfinder 1E entre los sistemas que derivan de él

#### Scenario: Derivación de una edición anterior de D&D

- **WHEN** un visitante abre la ficha de Pathfinder 1E
- **THEN** ve que deriva de D&D 3.5, enlazado a `/ediciones/dnd-3-5`

#### Scenario: Sistema inexistente

- **WHEN** un visitante abre `/rol/` con un sistema que no existe
- **THEN** ve la página de no encontrado

#### Scenario: Sistema con hoja de reglas

- **WHEN** un visitante abre la ficha de Daggerheart y Daggerheart tiene
  respuestas en la sección de reglas
- **THEN** ve un enlace a `/reglas/sistemas/daggerheart`, el resumen de su
  perfil de estilo y los juegos parecidos que se le recomiendan

#### Scenario: Sistema sin hoja de reglas

- **WHEN** un visitante abre la ficha de un sistema sin respuestas en la
  sección de reglas
- **THEN** no ve ni el enlace, ni el perfil, ni recomendaciones
