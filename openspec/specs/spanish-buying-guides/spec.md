# spanish-buying-guides Specification

## Purpose

Guías generadas desde los datos que responden a las búsquedas en castellano con intención de compra (juegos de rol, aventuras de 5E y cajas de inicio) y llevan a las fichas y a las tiendas.

## Requirements

### Requirement: A la venta en castellano

Una edición SHALL contar como «a la venta en castellano» en estas guías cuando su idioma es castellano y tiene al menos un enlace de compra. Las guías SHALL avisar de que los enlaces se revisan cada mes y de que las existencias pueden cambiar.

#### Scenario: Edición en castellano sin enlace

- **WHEN** un libro tiene edición en castellano pero ningún enlace de compra en ella
- **THEN** no cuenta como a la venta en ninguna guía

#### Scenario: Solo la edición inglesa tiene enlace

- **WHEN** un libro solo tiene enlaces de compra en su edición en inglés
- **THEN** no aparece en las guías como a la venta en castellano

### Requirement: Guía de juegos de rol en castellano

El sitio SHALL ofrecer en `/guias/rol-en-castellano` una guía con cada juego de `/rol` que tenga algún libro a la venta en castellano, agrupados en la familia de D&D y en otras familias. De cada juego SHALL mostrar su nombre en castellano, por dónde empezar (su caja de inicio o, si no la hay, su libro básico a la venta en castellano) y cuántos libros tiene a la venta en castellano, todo enlazado a sus fichas.

#### Scenario: Orden de los juegos

- **WHEN** se genera la guía
- **THEN** Dungeons & Dragons sale primero, enlazado al catálogo oficial de 5.5E, y los demás juegos van de más a menos libros a la venta

#### Scenario: Juego con caja de inicio

- **WHEN** un juego tiene una caja de inicio a la venta en castellano
- **THEN** la guía la propone para empezar, con enlace a su ficha y a sus tiendas

#### Scenario: Juego sin nada a la venta

- **WHEN** ningún libro en castellano de un juego tiene enlace de compra
- **THEN** el juego no aparece en la guía

#### Scenario: Ediciones anteriores de D&D

- **WHEN** se genera la guía
- **THEN** no incluye las ediciones anteriores de D&D de `/ediciones`

### Requirement: Guía de aventuras de 5E en castellano

El sitio SHALL ofrecer en `/guias/aventuras-5e-en-castellano` las aventuras a la venta en castellano para 5E y 5.5E: en un bloque las oficiales de Wizards de 2014 y 2024, y en otro, separado y marcado como no oficial, las de otras editoriales para 5E, 5.5E y Tales of the Valiant. Cada aventura SHALL mostrar su título en castellano, su título original, su editorial, su año en castellano, el enlace a su ficha y sus tiendas.

#### Scenario: Aventura oficial

- **WHEN** una aventura oficial de 2014 tiene edición en castellano con enlace de compra
- **THEN** aparece en el bloque oficial con enlace a `/producto/2014/<código>`

#### Scenario: Aventura de otra editorial

- **WHEN** un libro de aventura de `/rol` para 5E tiene edición en castellano a la venta
- **THEN** aparece en el bloque no oficial con enlace a su ficha de `/rol`

### Requirement: Guía de cajas de inicio en castellano

El sitio SHALL ofrecer en `/guias/cajas-de-inicio-en-castellano` las cajas de inicio a la venta en castellano: primero las oficiales de D&D y después las de otros juegos de `/rol`, cada una con su juego, su editorial, enlace a su ficha y sus tiendas.

#### Scenario: Caja de inicio de otro juego

- **WHEN** un libro de `/rol` de tipo caja de inicio tiene edición en castellano a la venta
- **THEN** aparece en la guía con el nombre de su juego y enlace a su ficha

### Requirement: Enlaces y descubrimiento

Las tres guías SHALL salir en `/guias` en un grupo propio, SHALL enlazarse entre sí y SHALL entrar en el sitemap. `/rol` SHALL enlazar a la guía de juegos de rol en castellano, y «Por dónde empezar» SHALL enlazar a las de cajas de inicio y aventuras. Cada guía SHALL tener título y descripción propios para buscadores.

#### Scenario: Guía en el sitemap

- **WHEN** se genera el build
- **THEN** el sitemap incluye las tres guías y su HTML prerenderizado lleva el contenido y sus etiquetas `<head>`

#### Scenario: Guía vacía

- **WHEN** una guía se quedara sin ninguna entrada con los datos actuales
- **THEN** los tests del proyecto fallan
