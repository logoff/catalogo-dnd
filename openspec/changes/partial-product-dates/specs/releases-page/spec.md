# Spec Delta

## ADDED Requirements

### Requirement: Anuncios de edición en castellano

Los anuncios oficiales de edición en castellano sin título de los productos de
2014 y 2024 SHALL aparecer en el bloque de anunciados de `/novedades` como
entradas en castellano, con el título del producto, la indicación de que es la
edición en castellano y la fecha anunciada. Con fecha de mes o de día SHALL
aparecer entre los próximos de su mes. NO SHALL salir en el feed Atom hasta que
haya una publicación en castellano con fecha pasada.

#### Scenario: Anuncio con año

- **WHEN** D&D: World of Warcraft lleva el anuncio en castellano con fecha `2027` y hoy es 2026-12-21
- **THEN** `/novedades` lo muestra entre los anunciados de 2027 en castellano
- **AND** el filtro «Solo castellano» lo mantiene y «Solo inglés» lo oculta

#### Scenario: Anuncio con mes

- **WHEN** el anuncio tiene la fecha `2027-05` y hoy es 2026-12-21
- **THEN** `/novedades` lo muestra en «Próximamente», en mayo de 2027, sin día

### Requirement: Libros oficiales con el año en curso

Las ediciones de los libros oficiales con solo un año SHALL seguir entre los
anunciados durante ese mismo año, porque no se pueden dar por salidas hasta que
acabe.

#### Scenario: Año en curso

- **WHEN** un libro oficial tiene la fecha `2027` y hoy es 2027-06-10
- **THEN** `/novedades` lo muestra entre los anunciados de 2027
