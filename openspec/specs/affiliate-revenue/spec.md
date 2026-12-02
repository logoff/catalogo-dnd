# affiliate-revenue Specification

## Purpose

Lleva a la analítica propia (Umami) las ventas que generan los enlaces de
afiliado, como ingresos por tienda, sección y ficha, y las resume en el informe
mensual, sin identificar a los visitantes ni publicar datos en el repositorio.

## Requirements

### Requirement: Importación de ventas de Adtraction y Awin

Una importación SHALL leer de las APIs de Adtraction y Awin las transacciones de
los últimos 120 días y enviar a Umami un evento «venta» por cada transacción
aprobada. El evento SHALL llevar como ingreso la comisión del catálogo (no el
importe del pedido) con su moneda, la fecha de la transacción, la tienda, la
red, la sección y la ficha (sacadas del identificador de clic), y el
identificador de la transacción. Las transacciones pendientes o rechazadas no
SHALL enviarse.

#### Scenario: Venta aprobada con identificador de clic

- **WHEN** Adtraction tiene una transacción aprobada de Juegos de la Mesa
  Redonda con `epi` `libros:2024/PHB` y 1,20 € de comisión
- **THEN** Umami recibe un evento «venta» con ingreso 1,20 EUR, tienda
  `juegos_mesa_redonda`, sección `libros`, ficha `2024/PHB`, la ruta
  `/producto/2024/phb` y la fecha de la transacción

#### Scenario: Venta sin identificador de clic

- **WHEN** una transacción aprobada no trae identificador de clic (enlace
  anterior al cambio o de fuera del catálogo)
- **THEN** se envía igualmente, con sección y ficha vacías

#### Scenario: Venta pendiente o rechazada

- **WHEN** una transacción está pendiente o rechazada
- **THEN** no se envía a Umami

#### Scenario: Red sin credenciales

- **WHEN** falta el token de una red
- **THEN** la importación se salta esa red, avisa de que falta y sigue con la
  otra

### Requirement: Sin ventas duplicadas

Antes de enviar, la importación SHALL consultar en Umami los identificadores de
transacción ya importados y no SHALL enviar de nuevo ninguno, de modo que
ejecutarla varias veces sobre el mismo periodo no cambie los ingresos.

#### Scenario: Segunda ejecución del mismo mes

- **WHEN** la importación se ejecuta dos veces seguidas
- **THEN** la segunda no envía ningún evento

#### Scenario: Venta aprobada después

- **WHEN** una transacción pendiente en una ejecución está aprobada en la
  siguiente
- **THEN** se envía en la siguiente, una sola vez

### Requirement: Importación del informe de Amazon

Una receta SHALL importar a Umami el informe «Producto vinculado» de Amazon
Afiliados descargado a mano, enviando un evento «venta» por producto y mes con
los ingresos del informe, la tienda `amazon` y la sección y la ficha del
catálogo cuyo enlace de Amazon apunta a ese producto. Los productos que no
estén en el catálogo SHALL importarse sin sección ni ficha. Importar dos veces
el mismo informe no SHALL duplicar ingresos.

#### Scenario: Producto del catálogo

- **WHEN** el informe tiene ingresos de un producto cuyo ASIN está en el enlace
  de Amazon de una novela
- **THEN** Umami recibe una «venta» de Amazon con sección `novelas` y la ficha de
  esa novela

#### Scenario: Informe repetido

- **WHEN** se importa dos veces el mismo informe
- **THEN** la segunda vez no se envía nada

#### Scenario: Varias ventas en una fila

- **WHEN** el informe junta tres artículos enviados en una sola fila (como la
  fila «Other» que Amazon da con poco tráfico)
- **THEN** la «venta» lleva `unidades` 3 y el informe mensual la cuenta como
  tres ventas

### Requirement: Privacidad de los datos de ventas

Los datos de ventas (importes, productos, número de transacciones) no SHALL
escribirse en el repositorio, en los registros de GitHub Actions ni en
artefactos. En Actions la importación SHALL informar solo de si ha terminado
bien o del error, sin cifras. Los eventos de venta no SHALL llevar datos del
comprador ni del visitante.

#### Scenario: Importación en Actions

- **WHEN** la importación termina en GitHub Actions
- **THEN** el registro dice si ha ido bien o qué ha fallado, sin importes ni
  número de ventas

#### Scenario: Prueba en local

- **WHEN** se ejecuta la importación en local en modo de prueba
- **THEN** muestra en la terminal lo que enviaría, sin enviar nada

### Requirement: Comisiones en el informe mensual

El informe mensual de Telegram SHALL incluir las comisiones del mes de Adtraction
y Awin, separando aprobadas y pendientes, por tienda y por sección, y el total
de ingresos que tiene Umami para el mes (que incluye Amazon si se ha importado).
Si no hay credenciales de una red o su API falla, el informe SHALL enviarse sin
esa parte.

#### Scenario: Mes con ventas

- **WHEN** en noviembre hubo ventas aprobadas y pendientes en Adtraction
- **THEN** el informe de noviembre muestra las comisiones aprobadas y pendientes
  por tienda y por sección

#### Scenario: API de una red caída

- **WHEN** la API de Awin falla al preparar el informe
- **THEN** el informe se envía sin las comisiones de Awin
