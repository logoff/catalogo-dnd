# Spec Delta

## RENAMED Requirements

- FROM: `### Requirement: Cobertura de la fase 1`
- TO: `### Requirement: Cobertura de los sistemas de la sección`

## MODIFIED Requirements

### Requirement: Cobertura de los sistemas de la sección

Cada sistema de la sección SHALL responder a todos los temas, con una
respuesta propia o heredada, y tener su perfil de estilo. Los sistemas de la
sección son las nueve ediciones oficiales de D&D (original, básico, AD&D 1.ª
y 2.ª, 3.0, 3.5, 4E, 5E y 5.5E) y los de la fase 2: Pathfinder 1E y 2E,
Starfinder 1E y 2E, 13th Age y 13th Age 2E, Tales of the Valiant, Level Up:
Advanced 5th Edition, Daggerheart, Dungeon Crawl Classics y Shadowdark.

#### Scenario: Tema sin cubrir

- **WHEN** a un sistema de la sección le falta la respuesta a un tema
- **THEN** los tests fallan y nombran el sistema y el tema

#### Scenario: Sistema de la fase 2 sin perfil

- **WHEN** Daggerheart responde a todos los temas pero no tiene perfil de
  estilo
- **THEN** los tests fallan y nombran Daggerheart

### Requirement: Término de cada sistema

Un concepto SHALL poder indicar, para cada sistema, el término oficial con el
que lo nombra, su idioma y su referencia. Si el sistema se ha publicado en
castellano, el término SHALL ser el de su edición en castellano y SHALL
guardarse también el original en inglés. Un sistema cuenta como publicado en
castellano cuando alguno de sus libros básicos tiene una edición en
castellano con fecha igual o anterior a la del build; una edición anunciada
para el futuro no cuenta.

#### Scenario: Término propio de una edición

- **WHEN** AD&D 2.ª edición nombra un concepto con un término propio en su
  edición en castellano
- **THEN** el concepto guarda ese término en castellano y el original en
  inglés, cada uno con su referencia

#### Scenario: Edición en castellano anunciada

- **WHEN** un sistema solo tiene anunciada su edición en castellano para una
  fecha posterior al build, como Daggerheart
- **THEN** sus términos se guardan solo en inglés y los tests no exigen la
  forma en castellano

## ADDED Requirements

### Requirement: Diferencias entre ediciones cercanas

Un sistema que hereda de otro SHALL comprobar cada tema en sus propios
libros. Si su regla difiere de la heredada, aunque sea una revisión o una
edición compatible, SHALL tener respuesta propia que diga qué cambia
respecto a la del sistema del que hereda.

#### Scenario: Revisión con cambios

- **WHEN** 13th Age 2E cambia una regla de un tema respecto a 13th Age
- **THEN** 13th Age 2E tiene respuesta propia a ese tema que explica el
  cambio, en lugar de heredar la de 13th Age

#### Scenario: Compatible sin cambios

- **WHEN** Tales of the Valiant resuelve un tema igual que D&D 5E (2014)
- **THEN** puede heredar la respuesta, marcada como heredada de D&D 5E (2014)

### Requirement: Versión de referencia y variantes

Cuando un sistema tiene varias versiones con reglas distintas dentro de la
misma edición, SHALL tomar una como referencia para sus respuestas y SHALL
recoger las diferencias de las demás como variantes, cada una con sus
referencias.

#### Scenario: Remaster de Pathfinder 2E

- **WHEN** la edición original de Pathfinder 2E (2019) resuelve un tema de
  forma distinta al Remaster (Player Core, 2023)
- **THEN** la respuesta describe el Remaster y añade una variante de la
  edición original con su página
