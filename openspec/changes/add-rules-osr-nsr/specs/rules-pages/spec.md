# Spec Delta

## MODIFIED Requirements

### Requirement: Portada de la sección

El sitio SHALL tener una página `/reglas` que explique qué es la sección y
cómo leerla y que enlace a los temas agrupados, a la hoja de cada sistema con
respuestas, al glosario de conceptos en orden alfabético, al comparador y a
la página de avisos de licencia. Las hojas de sistema SHALL presentarse en
tres bloques: las ediciones de D&D, los otros juegos y, aparte, los juegos
OSR y NSR.

#### Scenario: Entrar en la sección

- **WHEN** un visitante abre `/reglas`
- **THEN** ve los temas por grupo, las nueve ediciones de D&D, los otros
  juegos, los juegos OSR y NSR en un bloque aparte y el glosario, cada uno
  enlazado a su página

### Requirement: Página de tema

Cada tema SHALL tener una página `/reglas/temas/:tema` con su pregunta, una
introducción propia, la respuesta corta de cada sistema, con su detalle y
referencias a un clic, y los conceptos del tema enlazados. Las respuestas de
las ediciones de D&D SHALL ir primero, en orden cronológico, después las de
los otros juegos y al final las de los juegos OSR y NSR, agrupadas por
movimiento.

#### Scenario: Comparar un tema

- **WHEN** un visitante abre `/reglas/temas/como-se-resuelve-un-ataque`
- **THEN** ve la respuesta corta de cada edición de D&D, de 1974 a 2024,
  después la de los otros juegos y después la de los juegos OSR y NSR, y
  puede desplegar el detalle de cada una con sus referencias

## ADDED Requirements

### Requirement: Juegos OSR y NSR en las páginas

Las hojas, el comparador y los bloques de los juegos OSR y NSR SHALL indicar
que no son productos de Wizards of the Coast, como los otros juegos, y SHALL
nombrar el movimiento al que pertenecen.

#### Scenario: Hoja de Old-School Essentials

- **WHEN** un visitante abre `/reglas/sistemas/old-school-essentials`
- **THEN** ve que no es D&D oficial, que es un juego OSR y un enlace a
  `/rol/old-school-essentials`
