# Spec Delta

## MODIFIED Requirements

### Requirement: Árbol genealógico de sistemas

El sitio SHALL tener una página en `/rol/arbol` con todos los sistemas de la
familia de D&D de `data/rol/systems/` ordenados por fecha, cada uno con su
nombre, su año y sus licencias abiertas, y cada derivación dibujada como una
línea entre el sistema padre y el derivado, con un trazo distinto por tipo y
una leyenda. Los sistemas del bloque de otros juegos de rol no SHALL
aparecer en él.

#### Scenario: Derivación tipada

- **WHEN** un visitante abre `/rol/arbol`
- **THEN** ve una línea de Pathfinder 1E a Pathfinder 2E con el trazo de
  «cambio mayor de reglas»

#### Scenario: Sistema nuevo

- **WHEN** se añade una ficha de sistema con su derivación
- **THEN** el árbol la muestra en su año sin tocar el código

#### Scenario: Otro juego de rol

- **WHEN** se añade una ficha de una edición de Aquelarre, marcada como de
  otros juegos de rol
- **THEN** el árbol no la muestra, ni a sus derivaciones
