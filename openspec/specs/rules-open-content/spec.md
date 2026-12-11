# rules-open-content Specification

## Purpose

Permitir citas literales de documentos de reglas con licencia abierta en la
sección de reglas, cumpliendo lo que exige cada licencia, e impedir que se
publique texto copiado sin una licencia que lo permita.

## Requirements

### Requirement: Qué se puede citar literalmente

Una definición o una respuesta SHALL poder incluir citas literales solo de
documentos publicados con una licencia abierta que permita copiarlos: CC-BY
4.0 (SRD 5.1 y SRD 5.2.1), OGL 1.0a (SRD 3.0, SRD 3.5 y obras que declaran
Open Game Content) y ORC. De los demás libros solo SHALL haber texto propio
con su referencia.

#### Scenario: Cita del SRD 5.2.1

- **WHEN** la definición de un concepto cita literalmente el SRD 5.2.1 en
  castellano
- **THEN** la cita se publica con su atribución

#### Scenario: Cita de un libro sin licencia abierta

- **WHEN** una cita literal procede de un libro de AD&D o de 4E
- **THEN** los tests fallan

### Requirement: Fuente de cada cita

Cada cita literal SHALL indicar su documento, la licencia con la que se
publicó, enlazada a su ficha en `/licencia/:slug`, y su sección o página. Su
texto SHALL coincidir con el del documento, sin cambios.

#### Scenario: Cita marcada

- **WHEN** se muestra una cita del SRD 3.5
- **THEN** aparece entre comillas, separada del texto propio, con el nombre
  del documento, su sección y un enlace a la ficha de la OGL 1.0a

### Requirement: Contenido abierto de la OGL

Las páginas con citas de documentos con OGL 1.0a SHALL indicar que solo esas
citas son Open Game Content y que el resto del texto, los nombres y el diseño
del sitio no lo son.

#### Scenario: Página con cita OGL

- **WHEN** un concepto incluye una cita del SRD 3.5
- **THEN** la página indica que la cita es Open Game Content y que el resto
  no lo es

### Requirement: Página de avisos de licencia

La sección SHALL tener una página de avisos con la atribución exigida por
cada documento CC-BY citado, el texto completo de la OGL 1.0a con su Section
15 y el aviso de cada obra con licencia ORC. Toda página con citas SHALL
enlazar a esta página.

#### Scenario: Atribución del SRD 5.2.1

- **WHEN** la sección cita el SRD 5.2.1
- **THEN** la página de avisos incluye su frase de atribución tal como la
  exige el documento

### Requirement: Avisos generados a partir de las citas

La lista de documentos de la Section 15 y las atribuciones de la página de
avisos SHALL generarse a partir de las citas publicadas, de modo que
cualquier documento citado aparezca y ninguno citado falte.

#### Scenario: Documento nuevo citado

- **WHEN** se añade la primera cita de un documento con OGL 1.0a
- **THEN** ese documento aparece en la Section 15 de la página de avisos sin
  editarla a mano

#### Scenario: Cita con licencia sin aviso

- **WHEN** una cita es de una licencia que no figura en la página de avisos
- **THEN** los tests fallan
