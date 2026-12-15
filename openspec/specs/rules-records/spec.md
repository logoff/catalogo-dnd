# rules-records Specification

## Purpose

Definir los datos de la sección de reglas: temas, conceptos, términos de cada
sistema, respuestas con su herencia por el árbol, referencias a libros y
perfiles de estilo, con un vocabulario estricto y verificable.

## Requirements

### Requirement: Temas como preguntas

La sección SHALL tener un catálogo cerrado de temas. Cada tema SHALL tener un
título en forma de pregunta, un identificador en castellano, un grupo
(personaje, resolución, combate, magia, aventura y campaña, o el Dungeon
Master), una descripción propia y su orden dentro del grupo.

#### Scenario: Tema de combate

- **WHEN** se carga el catálogo de temas
- **THEN** existe el tema «¿Cómo se resuelve un ataque?» en el grupo de
  combate

#### Scenario: Tema sin pregunta

- **WHEN** un tema tiene como título un nombre de mecánica sin signos de
  interrogación
- **THEN** los tests fallan

### Requirement: Conceptos

Cada concepto SHALL tener un identificador en castellano, su nombre en
castellano, su nombre en inglés, al menos un tema, una definición y, si los
hay, conceptos relacionados. Los relacionados SHALL existir en la sección.
Cada concepto SHALL tener además una comparación por bloques: un párrafo por
cada bloque de la sección (ediciones de D&D, otros juegos, OSR y NSR) en el que
algún sistema tenga término para el concepto. Un bloque sin términos MAY
tener párrafo si explica cómo resuelven lo mismo sus sistemas.

#### Scenario: Concepto completo

- **WHEN** se carga el concepto `clase-de-armadura`
- **THEN** tiene el nombre «clase de armadura», el nombre en inglés «Armor
  Class», el tema «¿Cómo te defiendes?», una definición y un párrafo de
  comparación para cada uno de los tres bloques

#### Scenario: Relacionado inexistente

- **WHEN** un concepto enlaza como relacionado un concepto que no existe
- **THEN** los tests fallan

#### Scenario: Bloque sin párrafo

- **WHEN** Shadowdark tiene término para un concepto y el concepto no tiene
  párrafo del bloque «Otros juegos»
- **THEN** los tests fallan y nombran el concepto y el bloque

### Requirement: Vocabulario de referencia

Si un concepto aparece en el SRD 5.2.1 en castellano, su nombre en castellano
SHALL ser el de ese documento, con la misma ortografía y las mismas
mayúsculas, y SHALL citar su página. Si no aparece, SHALL usarse el término
oficial en castellano más reciente que exista, citando su libro.

#### Scenario: Nombre del SRD

- **WHEN** un concepto está en el SRD 5.2.1 en castellano
- **THEN** su nombre en castellano coincide letra por letra con el del SRD y
  lleva la página donde aparece

#### Scenario: Concepto que el SRD no recoge

- **WHEN** un concepto solo existe en ediciones antiguas
- **THEN** su nombre en castellano es el de la edición más reciente que lo
  publicó en castellano, con su libro y su página

### Requirement: Término de cada sistema

Un concepto SHALL poder indicar, para cada sistema, el término oficial con el
que lo nombra, su idioma y su referencia. Si el sistema se ha publicado en
castellano, el término SHALL ser el de su edición en castellano y SHALL
guardarse también el original en inglés. Un sistema cuenta como publicado en
castellano cuando alguno de sus libros básicos tiene una edición en
castellano con fecha igual o anterior a la del build; una edición anunciada
para el futuro no cuenta. El término SHALL poder llevar una nota de una o dos
frases con lo que cambia en ese sistema respecto a la referencia; si la nota
se apoya en una página distinta de la del término, SHALL llevar sus propias
referencias.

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

#### Scenario: Nota con su página

- **WHEN** la nota de Daggerheart sobre la ventaja explica que se suma un d6 y
  esa regla está en otra página que la del término
- **THEN** la nota lleva la referencia a esa página, que se valida como las
  demás

### Requirement: Sistemas sin edición en castellano

Si un sistema no se publicó en castellano, su término SHALL mostrarse en
inglés, y el nombre en castellano del concepto SHALL salir de la traducción
oficial de otra edición, citada. No SHALL publicarse ninguna traducción que
no proceda de una publicación oficial.

#### Scenario: D&D original

- **WHEN** se muestra el término de D&D original para las tiradas de
  salvación
- **THEN** aparece _saving throw_ en inglés, junto al nombre en castellano
  tomado de una edición publicada en castellano, con su referencia

#### Scenario: Traducción sin fuente

- **WHEN** un término en castellano no tiene referencia a una publicación
  oficial
- **THEN** los tests fallan

### Requirement: Respuestas de cada sistema

Para cada tema, un sistema SHALL poder dar una respuesta con un resumen
corto, una explicación propia y sus referencias. Si el tema no tiene sentido
en ese sistema, la respuesta SHALL decir cómo lo resuelve el sistema en su
lugar, nunca quedar vacía.

#### Scenario: Respuesta completa

- **WHEN** se carga la respuesta de D&D 3.5 a «¿Cómo se resuelve un ataque?»
- **THEN** tiene un resumen corto, una explicación y al menos una referencia

#### Scenario: Tema que no se aplica igual

- **WHEN** un sistema resuelve un tema de forma distinta a la pregunta
- **THEN** su respuesta explica cómo lo resuelve en su lugar

### Requirement: Herencia por el árbol

Si un sistema no da respuesta a un tema, SHALL heredar la de su primera
derivación de `data/rol/systems/`, y así hacia atrás, solo mientras la
derivación sea de tipo «revisión» o «compatible». Tras una reescritura o una
inspiración no SHALL heredarse nada. La respuesta heredada SHALL indicar de
qué sistema procede.

#### Scenario: D&D 3.5 hereda de 3.0

- **WHEN** D&D 3.5 no tiene respuesta propia a un tema y D&D 3.0 sí
- **THEN** la respuesta de D&D 3.5 a ese tema es la de D&D 3.0, marcada como
  heredada de D&D 3.0

#### Scenario: Sin herencia tras una reescritura

- **WHEN** D&D 4E, que deriva de D&D 3.5 como reescritura, no tiene
  respuesta propia a un tema
- **THEN** no hereda la de D&D 3.5 y queda sin respuesta para ese tema

#### Scenario: Sin antecesor con respuesta

- **WHEN** ni el sistema ni ninguno de sus antecesores responde a un tema
- **THEN** el sistema queda sin respuesta para ese tema y el informe de
  cobertura lo lista

### Requirement: Referencias a libros

Cada referencia SHALL indicar el libro, el idioma, la impresión cuando hay
varias con distinta paginación, y la página o el intervalo de páginas. Si el
libro tiene ficha en el catálogo, la referencia SHALL enlazar a ella.

#### Scenario: Libro del catálogo

- **WHEN** una referencia cita el Manual del Jugador de D&D 3.5 en castellano
- **THEN** indica su página y enlaza a la ficha del libro en el catálogo

#### Scenario: Referencia sin página

- **WHEN** una referencia no tiene página
- **THEN** los tests fallan

### Requirement: Referencias obligatorias

Todo término, nombre en castellano y respuesta publicados SHALL tener al
menos una referencia. Lo que no se haya podido comprobar en una fuente no
SHALL publicarse.

#### Scenario: Respuesta sin referencia

- **WHEN** una respuesta no tiene ninguna referencia
- **THEN** los tests fallan

### Requirement: Perfil de estilo

Cada sistema con respuestas SHALL tener un perfil de estilo: un texto propio,
presentado como valoración, sobre el tipo de partida que favorece, y un
nivel en cada eje de un catálogo cerrado de ejes de estilo. Cada nivel SHALL
justificarse enlazando al menos un tema.

#### Scenario: Eje justificado

- **WHEN** el perfil de AD&D 1.ª edición marca un nivel alto de letalidad
- **THEN** ese nivel enlaza a los temas que lo explican, como el de la muerte
  y las heridas

#### Scenario: Eje sin justificar

- **WHEN** un nivel de un eje no enlaza a ningún tema
- **THEN** los tests fallan

### Requirement: Cobertura de los sistemas de la sección

Cada sistema de la sección SHALL responder a todos los temas, con una
respuesta propia o heredada, y tener su perfil de estilo. Los sistemas de la
sección son las nueve ediciones oficiales de D&D (original, básico, AD&D 1.ª
y 2.ª, 3.0, 3.5, 4E, 5E y 5.5E), los once juegos de la fase 2 (Pathfinder 1E
y 2E, Starfinder 1E y 2E, 13th Age y 13th Age 2E, Tales of the Valiant, Level
Up: Advanced 5th Edition, Daggerheart, Dungeon Crawl Classics y Shadowdark) y
los juegos OSR y NSR de la sección «Otros juegos de rol» cuyo libro básico
esté disponible para consultarlo. Un juego OSR o NSR sin libro básico
disponible SHALL quedar fuera de la cobertura obligatoria hasta que lo esté.

#### Scenario: Tema sin cubrir

- **WHEN** a un sistema de la sección le falta la respuesta a un tema
- **THEN** los tests fallan y nombran el sistema y el tema

#### Scenario: Sistema de la fase 2 sin perfil

- **WHEN** Daggerheart responde a todos los temas pero no tiene perfil de
  estilo
- **THEN** los tests fallan y nombran Daggerheart

#### Scenario: Juego OSR sin libro disponible

- **WHEN** un juego OSR no tiene su libro básico en la biblioteca y no
  tiene respuestas
- **THEN** los tests no lo exigen y la sección no lo muestra

### Requirement: Validación e inventario

Los temas, los conceptos, las respuestas y los perfiles SHALL validarse
contra sus esquemas. Los sistemas, libros y licencias a los que remiten
SHALL existir. Un inventario maestro SHALL listar los temas y los conceptos,
y cada ficha SHALL estar en él y al revés.

#### Scenario: Sistema inexistente

- **WHEN** una respuesta es de un sistema que no existe en
  `data/rol/systems/`
- **THEN** los tests fallan

#### Scenario: Concepto fuera del inventario

- **WHEN** existe un concepto que no está en el inventario
- **THEN** los tests fallan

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

### Requirement: Comparación por bloques

El párrafo de cada bloque SHALL ser texto propio en castellano que explique
cómo funciona el concepto en los sistemas del bloque y en qué se diferencian
entre sí y de la referencia (5E y el SRD 5.2.1), con el vocabulario de
referencia y el término oficial de cada sistema. Cada afirmación SHALL
apoyarse en referencias a páginas leídas, validadas como las demás.

#### Scenario: Juegos sin el término

- **WHEN** el bloque OSR y NSR del concepto «ventaja» explica que esos juegos
  no tienen ventaja y usan bonificadores o el criterio del máster
- **THEN** cada afirmación lleva la página del libro de cada juego que cita

#### Scenario: Referencia inexistente

- **WHEN** el párrafo de un bloque cita un libro que no está en el catálogo
- **THEN** los tests fallan

### Requirement: Revisión de la comparación

La revisión de cobertura de la sección SHALL listar los bloques sin párrafo y
los términos sin nota de cada concepto, para revisarlos a mano. Un término sin
nota SHALL ser válido: significa que la regla no cambia respecto a la
referencia.

#### Scenario: Término sin nota

- **WHEN** Tales of the Valiant usa la ventaja igual que 5E y su término no
  tiene nota
- **THEN** los tests pasan y la revisión de cobertura lo lista como término
  sin nota
