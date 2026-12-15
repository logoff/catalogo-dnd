# Spec Delta

## MODIFIED Requirements

### Requirement: Página de concepto

Cada concepto SHALL tener una página `/reglas/:concepto` con su nombre en
castellano y en inglés, su definición, una sección «Cómo funciona en cada
juego» con el párrafo de cada bloque y sus referencias, una tabla con el
término de cada sistema, su nota y sus referencias, los documentos abiertos en
los que aparece, sus temas y sus conceptos relacionados. Los bloques SHALL
aparecer en el orden de la sección (ediciones de D&D, otros juegos, OSR y NSR),
y los de juegos que no son D&D SHALL indicar que no son oficiales. Cada sistema
de la tabla SHALL enlazar a su hoja de reglas y a su ficha
(`/ediciones/:edicion` para las ediciones de D&D, `/rol/:sistema` para los
demás).

#### Scenario: Ficha del glosario

- **WHEN** un visitante abre `/reglas/clase-de-armadura`
- **THEN** ve «clase de armadura» y «Armor Class», la definición, cómo
  funciona en las ediciones de D&D, en otros juegos y en los OSR y NSR, el
  término de cada edición con su libro y su página, y los SRD que lo recogen

#### Scenario: Concepto de un solo bloque

- **WHEN** un visitante abre `/reglas/duality-dice`, que solo tiene término en
  Daggerheart
- **THEN** la sección «Cómo funciona en cada juego» muestra solo el bloque de
  otros juegos

#### Scenario: Del glosario a la ficha del juego

- **WHEN** un visitante abre `/reglas/clase-de-armadura` y busca el término
  de Basic Fantasy
- **THEN** encuentra un enlace a `/reglas/sistemas/basic-fantasy` y otro a
  `/rol/basic-fantasy`
