# rpg-other-games Specification

## Purpose

Abrir la sección `/rol` a juegos de rol sin relación genealógica con D&D, en un bloque propio separado de la
familia de D&D, con el catálogo completo de cada juego en inglés y en castellano.

## Requirements

### Requirement: Bloque de otros juegos de rol

La sección SHALL distinguir dos bloques de sistemas: la familia de D&D y otros juegos de rol. Cada sistema
del bloque de otros juegos de rol SHALL llevar en su ficha una marca explícita de bloque; un sistema sin
ella SHALL ser de la familia de D&D. La pertenencia a un bloque no SHALL deducirse de las licencias ni de
las derivaciones.

#### Scenario: Juego con licencia abierta fuera de la familia

- **WHEN** un juego sin relación con D&D publica sus reglas bajo la ORC, como Basic Roleplaying
- **THEN** está en el bloque de otros juegos de rol porque su ficha lo marca, no por su licencia

#### Scenario: Sistema existente sin marca

- **WHEN** se abre la ficha de Pathfinder 2E, que no lleva la marca
- **THEN** sigue en el bloque de la familia de D&D

### Requirement: Sistemas del bloque de otros juegos de rol

El bloque de otros juegos de rol SHALL incluir los juegos de rol sin relación genealógica con D&D que el
catálogo decida cubrir, con una ficha por edición del juego. Un sistema del bloque no SHALL llevar
movimiento OSR o NSR ni ser una edición de D&D.

#### Scenario: Ediciones de un juego

- **WHEN** Aquelarre tiene varias ediciones con reglas distintas
- **THEN** cada una es un sistema del bloque, agrupado en la misma familia

#### Scenario: Movimiento en el bloque nuevo

- **WHEN** un sistema marcado como de otros juegos de rol lleva la etiqueta OSR
- **THEN** los tests del proyecto fallan

### Requirement: Editoriales con licencia

Cada sistema del bloque de otros juegos de rol SHALL declarar las editoriales con licencia de su línea: la
titular y las que publican con licencia oficial, en cualquier idioma. Toda edición de un libro del sistema
SHALL ser de una de esas editoriales.

#### Scenario: Edición de una editorial con licencia

- **WHEN** un libro de Aquelarre tiene una edición de Nosolorol, declarada como editorial con licencia
- **THEN** el libro entra en la sección

#### Scenario: Contenido comunitario

- **WHEN** un libro de un juego del bloque es de un autor que publica en un programa comunitario, sin estar
  entre las editoriales con licencia
- **THEN** los tests del proyecto fallan

### Requirement: Alcance completo de los libros

De un sistema del bloque de otros juegos de rol SHALL entrar todo su catálogo de rol, en inglés y en
castellano: libros básicos, suplementos, aventuras, ambientaciones, cajas y accesorios de juego como
pantallas o mapas, impresos o en PDF de la editorial. No SHALL entrar el contenido de programas
comunitarios, ni novelas, juegos de mesa o de cartas, ni revistas.

#### Scenario: Suplemento solo en inglés

- **WHEN** un suplemento de un juego del bloque solo se publicó en inglés por su editorial titular
- **THEN** entra en la sección, aunque no sea un libro básico

#### Scenario: Pantalla del juego

- **WHEN** la editorial publicó una pantalla del director de juego
- **THEN** entra en la sección con formato de pantalla

#### Scenario: Novela del mundo del juego

- **WHEN** una editorial con licencia publica una novela ambientada en el juego
- **THEN** no entra en la sección

### Requirement: Fuera del árbol y de las reglas comparadas

Los sistemas del bloque de otros juegos de rol no SHALL aparecer en el árbol genealógico ni en la sección
de reglas comparadas. Sus fichas SHALL funcionar igual que las demás de `/rol`: libros, ediciones,
licencias si las tienen, otras ediciones de su familia y derivaciones entre sistemas del mismo bloque.

#### Scenario: Árbol

- **WHEN** un visitante abre `/rol/arbol`
- **THEN** no ve Aquelarre

#### Scenario: Ficha del sistema

- **WHEN** un visitante abre la ficha de una edición de Aquelarre
- **THEN** ve su descripción, sus libros, las otras ediciones de Aquelarre y de qué edición deriva, sin
  enlace a una hoja de reglas

### Requirement: Separación del catálogo oficial en el bloque nuevo

Las fichas de sistema y de libro del bloque de otros juegos de rol SHALL indicar que no son productos de
Dungeons & Dragons ni de Wizards of the Coast, sin presentarlos como juegos de la familia de D&D.

#### Scenario: Aviso en una ficha de Aquelarre

- **WHEN** un visitante abre la ficha de un libro de Aquelarre
- **THEN** ve el aviso de que no es un producto oficial de D&D, y en ningún sitio de la ficha se dice que
  sea de la familia de D&D

### Requirement: Aquelarre como primer juego

El bloque de otros juegos de rol SHALL estrenarse con Aquelarre completo: todas sus ediciones como sistemas
y todos sus libros de rol con sus ediciones en castellano y en inglés, cada una con una fuente que la
confirme.

#### Scenario: Libro de Aquelarre en castellano

- **WHEN** un suplemento de Aquelarre se publicó en castellano
- **THEN** tiene ficha con su edición, su editorial, su fecha y su enlace de compra si sigue a la venta en
  una tienda aceptada
