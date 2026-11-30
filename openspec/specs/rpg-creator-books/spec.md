# rpg-creator-books Specification

## Purpose

Recoger en «Otros juegos de rol» lo que los creadores originales de los mundos de D&D publican por su cuenta para 5E y 5.5E, separado de lo oficial y con su autoría visible.

## Requirements

### Requirement: Lista de creadores

El catálogo SHALL mantener una lista cerrada de creadores originales de mundos de D&D, cada uno con su nombre y su mundo. La lista SHALL empezar con Keith Baker (Eberron) y Ed Greenwood (Reinos Olvidados).

#### Scenario: Creador fuera de la lista

- **WHEN** un libro indica un creador que no está en la lista
- **THEN** los tests del proyecto fallan

### Requirement: Criterio de autoría

Un libro SHALL entrar como libro de un creador solo si es para 5E o 5.5E, no es de Wizards of the Coast y el creador firma en primer lugar o es uno de tres autores como máximo. Las ediciones digitales para plataformas de juego en línea (Roll20, Fantasy Grounds), los lotes y las traducciones a otros idiomas que no sean el castellano no SHALL entrar como libros aparte.

#### Scenario: Libro de Keith Baker con coautora

- **WHEN** un libro de Eberron para 5E lo firman Keith Baker e Imogen Gingell
- **THEN** entra como libro de Keith Baker

#### Scenario: Antología comunitaria con muchos autores

- **WHEN** Ed Greenwood es uno de siete autores y no firma en primer lugar
- **THEN** el libro no entra en el catálogo

#### Scenario: Versión para Roll20

- **WHEN** DMs Guild vende la versión para Roll20 de un libro que ya está
- **THEN** no se crea otra ficha

### Requirement: Mundo del creador

Cada libro de un creador SHALL incluir el mundo de ese creador en sus `settings`, así que SHALL aparecer en la guía de esa ambientación.

#### Scenario: Libro de Eberron sin su mundo

- **WHEN** un libro de Keith Baker no indica Eberron en `settings`
- **THEN** los tests del proyecto fallan

### Requirement: Autoría visible en la ficha

La ficha y el listado de un libro de un creador SHALL indicar de quién es y qué mundo creó, y la ficha SHALL aclarar que no es un producto oficial de Wizards of the Coast.

#### Scenario: Ficha de Exploring Eberron

- **WHEN** un visitante abre la ficha de _Exploring Eberron_
- **THEN** ve que es de Keith Baker, creador de Eberron, y que no es oficial de Wizards

### Requirement: Compra en DMs Guild

Las ediciones de los libros de un creador SHALL poder enlazar a DMs Guild y a DriveThruRPG con el identificador de afiliado de DriveThru. El informe de cobertura SHALL listar los libros de un creador sin enlace a DMs Guild.

#### Scenario: Libro a la venta en DMs Guild

- **WHEN** un libro de un creador se vende en DMs Guild
- **THEN** su edición en inglés muestra el botón de DMs Guild con el aviso de afiliado

#### Scenario: DMs Guild en un libro que no es de un creador

- **WHEN** un libro de la sección que no es de una edición anterior ni de un creador enlaza a DMs Guild
- **THEN** los tests del proyecto fallan
