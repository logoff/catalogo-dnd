# rules-pages Specification

## Purpose

Presentar la sección de reglas por capas, desde el perfil de estilo de cada
sistema hasta la referencia de cada regla, con páginas bien indexadas para
cada tema, concepto y sistema.

## Requirements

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

### Requirement: Evolución de un tema

La página de tema SHALL distinguir las respuestas que cambian respecto a su
antecesor de las heredadas, y cada heredada SHALL indicar de qué sistema
procede.

#### Scenario: Respuesta heredada

- **WHEN** D&D 3.5 hereda de D&D 3.0 la respuesta a un tema
- **THEN** la página la muestra como «igual que D&D 3.0», enlazada, y no
  como un cambio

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

### Requirement: Términos en inglés

Todo término en inglés SHALL mostrarse en cursiva y marcado como texto en
inglés para los lectores de pantalla y los buscadores.

#### Scenario: Término de D&D original

- **WHEN** se muestra _saving throw_ como término de D&D original
- **THEN** aparece en cursiva y marcado como texto en inglés

### Requirement: Hoja de reglas de un sistema

Cada sistema con respuestas SHALL tener una página
`/reglas/sistemas/:sistema` con su perfil de estilo, presentado como
valoración, con sus ejes y sus justificaciones enlazadas, sus
recomendaciones de sistemas parecidos («Si te gusta…, prueba…»), si las
tiene, y todas sus respuestas agrupadas por tema, propias y heredadas, y un
enlace a la ficha del sistema: `/ediciones/:edicion` para las ediciones de
D&D y `/rol/:sistema` para los otros juegos.

#### Scenario: Hoja de AD&D 2.ª edición

- **WHEN** un visitante abre `/reglas/sistemas/dnd-add2`
- **THEN** ve el perfil de estilo marcado como valoración, todas las
  respuestas por grupo de temas y un enlace a `/ediciones/dnd-add2`

#### Scenario: Hoja de Pathfinder 2E

- **WHEN** un visitante abre `/reglas/sistemas/pathfinder-2e`
- **THEN** ve su perfil y sus respuestas y un enlace a `/rol/pathfinder-2e`

#### Scenario: Recomendaciones en la hoja

- **WHEN** un visitante abre `/reglas/sistemas/dolmenwood`
- **THEN** ve, junto al perfil, hasta tres juegos parecidos con los ejes en
  que coinciden, cada uno enlazado a su hoja de reglas

### Requirement: Comparador de dos sistemas

El sitio SHALL tener una página `/reglas/comparar` en la que el visitante
elija dos sistemas con respuestas y vea, tema a tema, sus respuestas cara a
cara y sus perfiles de estilo. La elección SHALL reflejarse en la URL. La
página SHALL llevar `noindex` y no SHALL entrar en el sitemap.

#### Scenario: Comparar 3.5 con 5E

- **WHEN** un visitante elige D&D 3.5 y D&D 5E
- **THEN** la URL recoge los dos sistemas y la página muestra sus respuestas
  tema a tema, en dos columnas

#### Scenario: Sitemap sin parejas

- **WHEN** se genera el sitemap en el build
- **THEN** no contiene ninguna URL de `/reglas/comparar`

### Requirement: Página de avisos

El sitio SHALL publicar en `/reglas/avisos` la página de avisos de licencia
de la sección, enlazada desde el pie de la portada de la sección y desde
cada página con citas.

#### Scenario: Enlace a los avisos

- **WHEN** un visitante abre un concepto con una cita del SRD 5.2.1
- **THEN** la página enlaza a `/reglas/avisos`

### Requirement: Rutas reservadas

Ningún concepto SHALL tener como identificador `temas`, `sistemas`,
`comparar` ni `avisos`.

#### Scenario: Concepto con nombre reservado

- **WHEN** un concepto usa el identificador `comparar`
- **THEN** los tests fallan

### Requirement: Página no encontrada

Un tema, concepto o sistema inexistente, o un sistema sin respuestas, SHALL
mostrar la página de no encontrado.

#### Scenario: Concepto inexistente

- **WHEN** un visitante abre `/reglas/no-existe`
- **THEN** ve la página de no encontrado

### Requirement: Navegación

La cabecera SHALL enlazar a `/reglas` con el texto «Reglas comparadas»
dentro del grupo «Libros». Las páginas de la sección SHALL tener migas que
empiecen por «Reglas».

#### Scenario: Enlace en la cabecera

- **WHEN** un visitante abre cualquier página en escritorio o en móvil
- **THEN** el grupo «Libros» de la cabecera tiene un enlace «Reglas
  comparadas» a `/reglas`

### Requirement: Prerenderizado y metadatos

La portada, cada tema, cada concepto, cada hoja de sistema y la página de
avisos SHALL prerenderizarse, entrar en el sitemap y tener título y
descripción propios. El título de un concepto SHALL incluir su nombre en
castellano y en inglés.

#### Scenario: Título de un concepto

- **WHEN** se prerenderiza `/reglas/clase-de-armadura`
- **THEN** su título contiene «clase de armadura» y «Armor Class», y la URL
  está en el sitemap

### Requirement: Datos estructurados del glosario

Cada página de concepto SHALL incluir datos `DefinedTerm` de schema.org con
su nombre en castellano, su nombre en inglés y los términos de cada sistema
como nombres alternativos, y su pertenencia al conjunto de la sección. La
portada SHALL incluir el `DefinedTermSet` con todos los conceptos.

#### Scenario: Nombres alternativos

- **WHEN** se lee el JSON-LD de la página del concepto de la tirada para
  impactar a clase de armadura 0
- **THEN** incluye como nombres alternativos los términos de cada edición
  que lo nombra

### Requirement: Juegos que no son D&D

Las respuestas, hojas y bloques de los sistemas que no son ediciones de D&D
SHALL distinguirse a simple vista de las de D&D e indicar que no son
productos de Wizards of the Coast.

#### Scenario: Hoja de Shadowdark

- **WHEN** un visitante abre `/reglas/sistemas/shadowdark`
- **THEN** ve que Shadowdark no es D&D oficial

### Requirement: Juegos OSR y NSR en las páginas

Las hojas, el comparador y los bloques de los juegos OSR y NSR SHALL indicar
que no son productos de Wizards of the Coast, como los otros juegos, y SHALL
nombrar el movimiento al que pertenecen.

#### Scenario: Hoja de Old-School Essentials

- **WHEN** un visitante abre `/reglas/sistemas/old-school-essentials`
- **THEN** ve que no es D&D oficial, que es un juego OSR y un enlace a
  `/rol/old-school-essentials`
