# Spec Delta

## ADDED Requirements

### Requirement: Campos de búsqueda de los conceptos

Cada concepto de reglas SHALL coincidir si el texto buscado aparece en su
nombre en castellano, en su nombre en inglés o en el término de alguno de
los sistemas, ignorando tildes y mayúsculas. No SHALL buscarse en su
definición ni en las respuestas.

#### Scenario: Por el término de una edición

- **WHEN** se busca «thac0»
- **THEN** aparece en el grupo de reglas el concepto que AD&D 2.ª edición
  nombra con ese término

## MODIFIED Requirements

### Requirement: Secciones en las que se busca

La búsqueda SHALL cubrir los libros de 5E y 2024, las ediciones anteriores
de D&D, los videojuegos, el merchandising, las novelas, los cómics, el cine y
las series, los libros y sistemas de otros juegos de rol, las licencias
abiertas y los conceptos de reglas.

#### Scenario: Una novela

- **WHEN** se busca «homeland»
- **THEN** aparece la novela _Homeland_ en el grupo de novelas

#### Scenario: Un libro de una edición anterior

- **WHEN** se busca un libro de AD&D 2.ª edición por su título
- **THEN** aparece en el grupo de ediciones anteriores, enlazado a su ficha
  en `/ediciones/...`, y no en el de otros juegos de rol

#### Scenario: Una película por su título en España

- **WHEN** se busca «honor entre ladrones»
- **THEN** aparece _Dungeons & Dragons: Honor Among Thieves_ en el grupo de
  cine y series

#### Scenario: Un sistema de otro juego de rol

- **WHEN** se busca «pathfinder»
- **THEN** el grupo de otros juegos de rol incluye el sistema Pathfinder y
  sus libros

#### Scenario: Un concepto de reglas

- **WHEN** se busca «armor class»
- **THEN** aparece el concepto «clase de armadura» en el grupo de reglas,
  enlazado a `/reglas/clase-de-armadura`

### Requirement: Agrupación y orden de los resultados

Los resultados SHALL agruparse por sección en este orden: libros de 5E y
2024, ediciones anteriores, videojuegos, merchandising, novelas, cómics,
cine y series, otros juegos de rol, licencias y reglas. Cada grupo SHALL indicar cuántas fichas
tiene y no SHALL mostrarse si no tiene ninguna. Dentro de un grupo, las
fichas cuyo título empieza por el texto buscado SHALL ir primero.

#### Scenario: Grupos vacíos ocultos

- **WHEN** una búsqueda solo encuentra novelas y cómics
- **THEN** solo se muestran esos dos grupos, cada uno con su recuento

#### Scenario: Coincidencia al principio del título

- **WHEN** se busca «tomb»
- **THEN** en su grupo, una ficha titulada _Tomb of Annihilation_ va antes
  que una que solo contiene «tomb» en mitad del título
