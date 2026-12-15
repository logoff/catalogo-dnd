# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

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
