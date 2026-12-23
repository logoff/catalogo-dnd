# rpg-books Specification

## Purpose

Define qué libros de otros juegos de rol entran en la sección según el
alcance, qué datos se guardan de cada uno con sus ediciones en inglés y en
castellano, y qué muestra su ficha.

## Requirements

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

### Requirement: Datos del libro

Cada libro SHALL guardar su sistema, su título original, su tipo de una lista
cerrada (básico, caja de inicio, suplemento, aventura, ambientación u otro),
si es principal y una fuente oficial de la editorial o, solo si no existe,
de una tienda. SHALL poder guardar el título en castellano.

#### Scenario: Sistema inexistente

- **WHEN** un libro indica un sistema que no tiene ficha
- **THEN** los tests del proyecto fallan

#### Scenario: Libro solo en inglés no principal

- **WHEN** un libro de un sistema de la sección que no es OSR ni NSR no
  tiene edición en castellano, no está marcado como principal y no es de una
  editorial destacada
- **THEN** los tests del proyecto fallan

### Requirement: Ediciones por idioma

Un libro SHALL poder tener varias ediciones, cada una con su idioma (inglés o
castellano), su editorial, su fecha, su ISBN si lo tiene, su portada y sus
enlaces de compra. Solo SHALL constar una edición en castellano cuando una
fuente la confirme.

#### Scenario: Traducción de otra editorial

- **WHEN** un libro de Paizo lo publica en castellano otra editorial
- **THEN** cada edición muestra su propia editorial y su fecha

### Requirement: Descripción propia

Cada libro SHALL tener una descripción propia en castellano de qué trae y
para quién es, sin copiar textos de tiendas ni de la editorial.

#### Scenario: Libro sin descripción

- **WHEN** un libro no tiene descripción
- **THEN** los tests del proyecto fallan

### Requirement: Licencia propia del libro

Un libro SHALL heredar las licencias de su sistema y SHALL poder indicar otra
cuando no la use, por ejemplo un libro de terceros que solo se declara
compatible. La licencia indicada SHALL tener ficha.

#### Scenario: Libro solo compatible

- **WHEN** un libro de terceros para 5E no usa ninguna licencia abierta
- **THEN** su ficha lo indica en lugar de mostrar la licencia del sistema

### Requirement: URLs de compra limpias

Los enlaces de compra SHALL guardarse sin parámetros de afiliado y solo a
tiendas que el sitio ya conoce; el afiliado se añade al construir el enlace.

#### Scenario: Enlace con afiliado en los datos

- **WHEN** un enlace de compra lleva un parámetro de afiliado
- **THEN** los tests del proyecto fallan

### Requirement: Ficha del libro

El sitio SHALL tener una ficha por libro en `/rol/:sistema/:libro`, con su
portada, su descripción, su sistema y su licencia enlazados, sus ediciones
por idioma y sus botones de compra con el aviso de afiliado junto a ellos.

#### Scenario: Libro con edición en castellano a la venta

- **WHEN** un visitante abre la ficha de un libro con edición en castellano
  a la venta
- **THEN** ve primero la edición en castellano, con sus botones de compra y
  el aviso de afiliado

#### Scenario: Libro de otro sistema en la URL

- **WHEN** un visitante abre `/rol/:sistema/:libro` con un libro que no es
  de ese sistema
- **THEN** ve la página de no encontrado

### Requirement: Inventario maestro

El proyecto SHALL tener un inventario de las licencias, los sistemas y los
libros de la sección, con su fuente, y cada ficha SHALL figurar en él y al
revés.

#### Scenario: Ficha fuera del inventario

- **WHEN** existe la ficha de un libro que no está en el inventario
- **THEN** los tests del proyecto fallan

### Requirement: Prerenderizado y metadatos de los libros

Cada ficha de libro SHALL prerenderizarse, entrar en el sitemap y tener
título, descripción e imagen para compartir propios.

#### Scenario: Ficha en el sitemap

- **WHEN** se genera el build
- **THEN** el sitemap incluye `/rol/:sistema/:libro` de cada libro

### Requirement: Alcance de los libros OSR y NSR

De un sistema OSR o NSR SHALL entrar todo libro con edición en castellano y
toda la línea impresa en inglés de la editorial del sistema (básicos,
suplementos, aventuras, cajas y pantallas). Un libro solo en inglés de otra
editorial no SHALL entrar, ni un libro sin ninguna edición impresa.

#### Scenario: Suplemento de la línea propia

- **WHEN** Necrotic Gnome publica un suplemento impreso de Old-School
  Essentials solo en inglés
- **THEN** entra en la sección

#### Scenario: Aventura de terceros en castellano

- **WHEN** una editorial española publica una aventura para Old-School
  Essentials
- **THEN** entra en la sección

#### Scenario: Suplemento de terceros solo en inglés

- **WHEN** un libro de un sistema OSR solo tiene edición en inglés de una
  editorial distinta de la del sistema
- **THEN** los tests del proyecto fallan

#### Scenario: Zine solo en PDF

- **WHEN** un libro de un sistema NSR solo tiene ediciones en PDF
- **THEN** los tests del proyecto fallan

#### Scenario: Impresión bajo demanda

- **WHEN** un libro de la línea propia solo se vende impreso bajo demanda
- **THEN** cuenta como edición impresa y entra en la sección

### Requirement: Descarga gratuita de la editorial o del autor

Si la editorial o el autor ofrecen gratis y de forma legal el libro (en Codex
de la Marca, en su web o con un enlace de descarga), la edición SHALL enlazarlo
con un botón «Descarga gratuita» aparte de los de compra, sin afiliado. La
descarga no SHALL contar como enlace de compra. En los libros OSR y NSR, una
edición con descarga gratuita SHALL bastar aunque no haya edición impresa.

#### Scenario: Reglamento gratuito en la web del autor

- **WHEN** el autor de un retroclón ofrece el PDF del reglamento en su web
- **THEN** la ficha muestra «Descarga gratuita» enlazado a esa descarga

#### Scenario: Copia liberada en Codex de la Marca

- **WHEN** La Marca del Este ha liberado un libro en Codex de la Marca
- **THEN** el botón dice «Descarga gratuita en Codex de la Marca»
