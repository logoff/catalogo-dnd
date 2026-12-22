# Spec Delta

## MODIFIED Requirements

### Requirement: Alcance de los libros

La sección SHALL incluir todo libro publicado en castellano de un sistema de
la sección y, de lo que solo está en inglés, los libros principales (básicos
y caja de inicio) de los sistemas grandes y el catálogo impreso principal de
las editoriales de 5E destacadas, empezando por Kobold Press. Los sistemas
OSR y NSR y los del bloque de otros juegos de rol siguen su propia regla de
alcance. El contenido solo digital de plataformas comunitarias queda fuera,
salvo los libros de los creadores originales de los mundos de D&D, que siguen
su propia regla. Los libros oficiales de Wizards of the Coast no SHALL estar
en la sección.

#### Scenario: Suplemento en castellano

- **WHEN** un suplemento de cualquier sistema de la sección se publicó en
  castellano
- **THEN** entra en la sección con sus ediciones en inglés y en castellano

#### Scenario: Suplemento solo en inglés

- **WHEN** un suplemento de un sistema grande de la familia de D&D que no es
  OSR ni NSR solo está en inglés y no es de un creador original de un mundo
  de D&D
- **THEN** no entra en la sección

#### Scenario: Suplemento solo en inglés de otro juego de rol

- **WHEN** un suplemento de un sistema del bloque de otros juegos de rol solo
  está en inglés y es de una editorial con licencia del juego
- **THEN** entra en la sección

#### Scenario: Básico solo en inglés

- **WHEN** el libro básico de un sistema grande solo está en inglés
- **THEN** entra en la sección marcado como principal

#### Scenario: Libro de Kobold Press solo en inglés

- **WHEN** un libro impreso de Kobold Press para 5E solo está en inglés
- **THEN** entra en la sección, aunque no sea un libro básico

#### Scenario: Libro de un creador en DMs Guild

- **WHEN** Keith Baker publica en DMs Guild un suplemento de Eberron para 5E
  solo en inglés y solo en PDF
- **THEN** entra en la sección como libro de su creador

#### Scenario: Libro oficial de una edición anterior de D&D

- **WHEN** un libro es de Wizards of the Coast para D&D 3.5
- **THEN** no aparece en la sección, sino en la de ediciones anteriores

#### Scenario: Libro de Wizards para 5E

- **WHEN** un libro de Wizards of the Coast cuelga de un sistema de 5E de la
  sección
- **THEN** los tests del proyecto fallan
