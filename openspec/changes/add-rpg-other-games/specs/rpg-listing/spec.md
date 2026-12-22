# Spec Delta

## ADDED Requirements

### Requirement: Dos bloques de sistemas

La página `/rol` SHALL presentar los sistemas en dos bloques con su título: «Familia de D&D», con los
OSR y NSR en su grupo propio, y «Otras familias», con los otros juegos de rol agrupados por familia. El listado de libros SHALL
seguir siendo uno solo, con los libros de los dos bloques y los mismos filtros.

#### Scenario: Bloques en la página

- **WHEN** un visitante abre `/rol`
- **THEN** ve Pathfinder y los OSR bajo «Familia de D&D» y Aquelarre bajo «Otras familias»

#### Scenario: Filtro por sistema

- **WHEN** el visitante elige una edición de Aquelarre en el filtro por sistema
- **THEN** ve solo los libros de esa edición

### Requirement: Textos de la sección sin limitarse a la familia de D&D

El título, la descripción de `/rol`, el bloque de la portada que enlaza a la sección y la página legal
SHALL describir la sección como juegos de rol que no son de Wizards of the Coast, de la familia de D&D y
de otras familias, sin decir que solo contiene juegos de la familia de D&D.

#### Scenario: Portada

- **WHEN** un visitante abre la portada
- **THEN** el bloque de otros juegos de rol no dice que todos sus sistemas sean de la familia de D&D
