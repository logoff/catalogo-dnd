# Spec Delta

## MODIFIED Requirements

### Requirement: Ficha de la edición

El sitio SHALL tener una ficha por edición en `/ediciones/:edicion` con su
descripción, sus características, sus datos, sus licencias enlazadas, sus
derivaciones en los dos sentidos, las otras ediciones de D&D y sus libros
agrupados por tipo. Las derivaciones hacia juegos de otras familias SHALL
enlazar a su ficha en otros juegos de rol. Si la edición tiene respuestas en
la sección de reglas, la ficha SHALL enlazar a su hoja de reglas y SHALL
mostrar junto al enlace el resumen de su perfil de estilo, presentado como
valoración, y sus recomendaciones de sistemas parecidos, si las tiene.

#### Scenario: Juegos derivados de 3.5

- **WHEN** un visitante abre la ficha de D&D 3.5
- **THEN** ve Pathfinder 1E entre los sistemas que derivan de ella,
  enlazado a `/rol/pathfinder-1e`

#### Scenario: Edición inexistente

- **WHEN** un visitante abre `/ediciones/` con una edición que no existe o
  que no es de la sección
- **THEN** ve la página de no encontrado

#### Scenario: Enlace a las reglas

- **WHEN** un visitante abre la ficha de AD&D 2.ª edición
- **THEN** ve un enlace a su hoja de reglas en `/reglas/sistemas/dnd-add2`,
  el resumen de su perfil de estilo y los juegos parecidos que se le
  recomiendan
