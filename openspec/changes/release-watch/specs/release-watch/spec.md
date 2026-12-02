# Spec Delta

## Purpose

Vigila cada día fuentes oficiales de novedades de D&D, en inglés y en castellano,
y avisa en privado de lo que no está en el catálogo o ha cambiado, para darlo de
alta cuanto antes.

## ADDED Requirements

### Requirement: Fuentes vigiladas

La vigilancia SHALL leer cada día estas fuentes y convertir lo que encuentre en
elementos con fuente, identificador estable, título, enlace y, si la fuente los da,
fecha de salida y SKU, EAN o ISBN:

- los productos de D&D de la WPN, con la fecha de salida y la de acceso anticipado
  de cada ficha;
- las entradas del RSS de noticias de D&D Beyond;
- los productos de D&D de Juegos de la Mesa Redonda;
- los libros de D&D de Minotauro en Planeta de Libros.

#### Scenario: Producto de la WPN

- **WHEN** la WPN lista un producto de D&D con SKU y fecha de salida
- **THEN** la pasada tiene un elemento con su título, enlace, SKU, UPC y fecha

### Requirement: Fuentes aisladas

Una fuente que falle o cambie de formato SHALL dejar de leerse solo en esa pasada,
sin impedir el resto, y el informe SHALL decir qué fuente ha fallado.

#### Scenario: Fuente caída

- **WHEN** Planeta de Libros no responde
- **THEN** se leen las otras tres fuentes y el informe avisa de que Planeta ha
  fallado

### Requirement: Cruce con el catálogo

Cada elemento SHALL marcarse según el catálogo de `data/`: «ya lo tenemos» si su
SKU, EAN, ISBN o enlace aparece en alguna ficha; «fecha distinta» si está pero con
otra fecha de salida; o «no está» si no aparece. Las noticias de D&D Beyond no se
cruzan con el catálogo.

#### Scenario: Edición en castellano nueva

- **WHEN** Planeta de Libros tiene un libro de D&D cuyo ISBN no está en ninguna
  ficha
- **THEN** el elemento se marca como «no está»

#### Scenario: Fecha movida

- **WHEN** la WPN da para un producto una fecha distinta de la de su ficha
- **THEN** el elemento se marca como «fecha distinta», con las dos fechas

### Requirement: Solo lo nuevo

El informe SHALL incluir solo los elementos que no estaban en la pasada anterior o
cuya fecha ha cambiado desde entonces, y de ellos solo los que no están marcados
como «ya lo tenemos». La primera pasada, sin estado anterior, SHALL guardar el estado
sin enviar nada. Si se pierde el estado, la siguiente pasada SHALL comportarse como
la primera.

#### Scenario: Sin cambios

- **WHEN** una pasada encuentra lo mismo que la anterior
- **THEN** no se envía nada

#### Scenario: Primera pasada

- **WHEN** no hay estado anterior
- **THEN** se guarda el estado y no se envía ningún mensaje

### Requirement: Informe privado por Telegram

Cuando haya algo que contar, SHALL enviarse un único mensaje al chat privado de
Telegram del informe de Umami, agrupado por fuente, con el título, el enlace, la
marca de cada elemento y las fechas. Nunca SHALL enviarse al canal público ni
publicarse en el repositorio, y el registro de la tarea no SHALL contener el
informe. Una receta local SHALL mostrar el informe en la terminal sin enviarlo.

#### Scenario: Novedad en castellano

- **WHEN** aparece en Juegos de la Mesa Redonda un producto de D&D que no está en el
  catálogo
- **THEN** llega al chat privado un mensaje con su título, su enlace y la marca
  «no está»

#### Scenario: Prueba en local

- **WHEN** se ejecuta la receta local
- **THEN** el informe sale en la terminal y no se envía nada

### Requirement: Uso respetuoso de las fuentes

La vigilancia SHALL hacer como mucho una pasada al día por fuente, sin reintentos
inmediatos, con un user-agent genérico sin datos personales y pidiendo la ficha de
un elemento solo cuando sea nuevo o le falten datos.

#### Scenario: Ficha ya conocida

- **WHEN** un libro de Planeta ya estaba en la pasada anterior con su ISBN
- **THEN** no se vuelve a pedir su ficha
