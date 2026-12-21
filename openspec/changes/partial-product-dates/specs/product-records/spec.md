# Spec Delta

## Purpose

Define cómo guardan y muestran las fichas de libros, cajas y accesorios de 2014 y
2024 las fechas de sus publicaciones, con la precisión que se conozca, y el
anuncio oficial de su edición en castellano cuando aún no tiene título.

## ADDED Requirements

### Requirement: Fechas con la precisión conocida

La fecha de cada publicación de un producto SHALL poder ser un año (`AAAA`), un
mes (`AAAA-MM`) o un día (`AAAA-MM-DD`). La validación de los datos SHALL
rechazar cualquier otro formato.

#### Scenario: Libro anunciado para un año

- **WHEN** un libro en inglés tiene la fecha `2027`
- **THEN** los datos son válidos y la ficha muestra «2027» como fecha de salida

#### Scenario: Libro con mes

- **WHEN** una publicación tiene la fecha `2027-02`
- **THEN** la ficha muestra «febrero de 2027», sin inventar un día

#### Scenario: Formato inválido

- **WHEN** una publicación tiene la fecha `2027-13` o `principios de 2027`
- **THEN** la validación de los datos falla

### Requirement: Publicada solo cuando pasa todo su periodo

Una publicación con fecha incompleta SHALL contar como publicada solo cuando ha
terminado el periodo que indica: el año entero para una fecha de año y el mes
entero para una de mes. Hasta entonces SHALL contar como futura en la ficha, en
los listados y en la guía «¿Cuándo sale en castellano?».

#### Scenario: Año en curso

- **WHEN** hoy es 2027-06-10 y una publicación tiene la fecha `2027`
- **THEN** la publicación cuenta como futura («Sale en 2027»)

#### Scenario: Mes pasado

- **WHEN** hoy es 2027-03-01 y una publicación tiene la fecha `2027-02`
- **THEN** la publicación cuenta como publicada

### Requirement: Orden con fechas incompletas

Las listas que ordenan productos por fecha SHALL colocar una fecha incompleta
después de las fechas de día y de mes que caen dentro de su periodo, y antes de
los productos sin fecha.

#### Scenario: Orden ascendente

- **WHEN** se ordenan productos con las fechas `2027-02-16`, `2027` y sin fecha
- **THEN** el orden es `2027-02-16`, `2027` y el producto sin fecha

### Requirement: Anuncio de la edición en castellano

Un producto SHALL poder llevar el anuncio oficial de su edición en castellano sin
título, con una fecha de año, mes o día y el enlace a la fuente oficial
(Wizards of the Coast, D&D Beyond o WPN). La validación SHALL rechazar un
producto que tenga a la vez el anuncio y una publicación en castellano.

#### Scenario: Anuncio válido

- **WHEN** un producto lleva el anuncio con fecha `2027` y la URL del artículo de D&D Beyond
- **THEN** los datos son válidos

#### Scenario: Anuncio y edición a la vez

- **WHEN** un producto tiene el anuncio y también una publicación en castellano
- **THEN** la validación falla y pide quitar el anuncio

### Requirement: Anuncio en la ficha y en la guía

La ficha del producto y la guía «¿Cuándo sale en castellano?» SHALL mostrar el
anuncio como «Edición en castellano anunciada para AAAA», con la fecha en la
precisión conocida y un enlace a la fuente, sin título en castellano. El
producto SHALL seguir sin contar como traducido en los recuentos de la guía.

#### Scenario: Guía con anuncio

- **WHEN** D&D: World of Warcraft lleva el anuncio con fecha `2027`
- **THEN** su fila de la guía dice «Edición en castellano anunciada para 2027» con enlace a la fuente
- **AND** no entra en el cálculo de cuánto tardan las traducciones

#### Scenario: Retraso de traducción con fechas incompletas

- **WHEN** un producto tiene la edición en inglés o en castellano con fecha incompleta
- **THEN** la guía no lo usa para calcular cuántos meses tarda la traducción

### Requirement: Datos estructurados con la fecha conocida

El JSON-LD de la ficha SHALL dar como `datePublished` la fecha tal como se
conoce (año, mes o día) y SHALL omitirla si la publicación no tiene fecha. El
anuncio en castellano NO SHALL aparecer en el JSON-LD.

#### Scenario: Fecha de año en el JSON-LD

- **WHEN** la edición en inglés tiene la fecha `2027`
- **THEN** el JSON-LD lleva `"datePublished": "2027"`
