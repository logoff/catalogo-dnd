# Design

## Context

- `PurchaseButton` ya envía el evento «comprar» con `tienda`, `seccion` y un
  dato propio de cada sección con la ficha (`producto`, `novela`, `rol`…), y
  construye el enlace con `getPurchaseUrl(store, url)` de `src/utils/stores.ts`.
  Las tiendas de Adtraction usan `track.adtraction.com/t/t`, y las de Awin
  `awin1.com/cread.php`.
- El informe mensual (`scripts/send-umami-report.mjs`, con su lógica pura en
  `umami-report.mjs`) entra en Umami con un usuario de solo lectura y envía a
  Telegram. Se ejecuta el día 1 a las 7:00 UTC en `umami-report.yml`.
- Lo comprobado el 2026-12-01:
  - Adtraction v2 `POST https://api.adtraction.net/v2/partner/transactions/`
    (cabecera `X-Token`) devuelve `commission`, `currency`, `orderValue`,
    `transactionDate`, `lastUpdated`, `transactionStatus` (1 aprobada,
    2 pendiente, 5 rechazada), `uniqueId` y `click.{epi…epi5, programId}`.
  - Awin `GET /publishers/{id}/transactions` (token Bearer, 31 días por
    consulta, 20 consultas por minuto) devuelve las `clickRef` a `clickRef6`.
  - Umami 3.4 `/api/send`:
    - No pide autenticación, pero rechaza los User-Agent de bots.
    - Acepta `timestamp` (en segundos) y `tag`.
    - Guarda como ingreso todo evento con `revenue > 0` y `currency`.
    - `GET /websites/:id/revenue/stats?currency=` da el total, aunque no
      desglosa por datos del evento.
  - Amazon no tiene API. Su informe «Producto vinculado» se descarga en CSV.

## Goals / Non-Goals

**Goals:**

- Ingresos reales (comisión aprobada) en Umami, con fecha real y desglosables
  por tienda, sección y ficha en las vistas de eventos y de datos de eventos.
- Importación idempotente, sin estado en el repositorio.
- Un informe mensual que diga cuánto se ha ganado y dónde.

**Non-Goals:**

- Unir cada venta con la sesión o la campaña del visitante.
- Corregir en Umami una venta ya importada (por eso solo se importan las
  aprobadas).
- Avisos en tiempo real (callbacks de Adtraction).

## Decisions

### Identificador `seccion:ficha` en el enlace

`PurchaseButton` recibe una prop nueva y obligatoria `item` con la ficha (el
mismo valor que ya va en `tracking`). Con ella, `getPurchaseUrl(store, url,
ref)` añade `ref = "<seccion>:<item>"` como `epi` en Adtraction y como
`clickref2` en Awin.

- Se usa `clickref2` y no `clickref` porque este último llega a la página de
  la tienda, y los demás no.
- El resto de tiendas ignoran `ref`.
- El valor se recorta a 50 caracteres por prudencia: no hay límite
  documentado.

Alternativa descartada: añadir también la procedencia o la campaña del
visitante. Daría ingresos por canal, pero obliga a guardar la procedencia en el
navegador y abre la cuestión del consentimiento.

### Un evento «venta» por transacción, enviado por `/api/batch`

Cada venta aprobada se envía con estos campos:

- `name: "venta"`.
- `url`: la ruta de la ficha. La calcula una función pura `itemPath(seccion,
ficha)`, por ejemplo `/producto/2024/phb`, `/novela/<slug>` o
  `/rol/<sistema>/<libro>`.
- `hostname: "catalogodnd.es"`.
- `timestamp`: la fecha de la transacción.
- `tag: "importado"`, para poder excluir estas sesiones de las cifras de
  visitas.
- `data`: `{ revenue, currency, tienda, red, seccion, ficha, transaccion }`.

`transaccion` es `<red>:<id>`, con `uniqueId` en Adtraction e `id` en Awin. El
User-Agent es uno fijo de navegador con sufijo propio, para que no lo
descarten como bot.

Alternativa descartada: guardar los ingresos solo en el informe de Telegram.
Así se perderían las vistas de ingresos de Umami y el cruce con los clics por
ficha.

### Idempotencia leyendo Umami

Antes de enviar, se consultan con el usuario de solo lectura los valores de
`transaccion` del evento «venta» en los mismos 120 días
(`/event-data/values?event=venta&propertyName=transaccion`), por tramos de 30
días porque Umami devuelve como mucho 100 valores por consulta. Si un tramo
llega al límite, la importación para sin enviar nada. El periodo es el mismo
que el de las redes porque cada evento lleva la fecha de su transacción.

La ventana de 120 días recoge las ventas que se aprueban tarde. Como solo se
envían las aprobadas, una venta nunca cambia después de importarse.

Alternativa descartada: guardar un fichero de estado con lo importado. El
repositorio es público y no hay otro almacén.

### Comisiones del informe sacadas de las redes

Umami no desglosa los ingresos por datos del evento. Por eso el informe pide a
Adtraction y Awin las transacciones del mes (aprobadas y pendientes) y las
agrupa por tienda y sección con una función pura. El total de Umami
(`revenue/stats` en EUR) se muestra aparte, porque incluye Amazon.

La importación y el informe comparten el cliente de las redes en un módulo
propio.

### Amazon por receta local

`just import-amazon <csv> --month AAAA-MM` hace lo siguiente:

1. Lee el informe «Producto vinculado» del mes.
2. Cruza cada producto con los enlaces `amazon.es/dp/<ASIN>` de todos los
   datos del catálogo (`data/**`).
3. Envía una «venta» por producto con ingresos mayores que 0, con
   `transaccion = amazon:<mes>:<ASIN>` (`Other` para la fila agregada) y fecha del último día del mes.

Corre en local (el CSV nunca se sube) y admite `--dry-run`.

### Orden en Actions

`umami-report.yml` ejecuta primero la importación de Adtraction y Awin y
después el informe, en el mismo job. Si la importación falla, el informe se
envía igualmente: son dos pasos, y el segundo lleva `if: ${{ !cancelled() }}`.

## Risks / Trade-offs

- [Con poco tráfico, Amazon no desglosa por producto] → Comprobado el
  2026-12-01: el informe de noviembre trae una sola fila con ASIN `Other` y
  título `-` (las ventas fueron indirectas), y «Los más vendidos» sale vacío.
  Esa fila se importa como venta de Amazon sin ficha; el cruce por ASIN
  funcionará cuando Amazon dé el desglose. El informe tiene que ser de un solo
  mes: si se descarga el año, la fila agregada lleva la fecha del último día y
  no se puede distinguir.
- [Campos exactos de la respuesta de Awin y límite de `epi` y `clickref2` sin
  confirmar] → Los clientes validan la forma de la respuesta y fallan con un
  error claro. La primera ejecución real se hace en local en modo de prueba.
- [Las ventas importadas cuentan como sesiones, y su país sale de la IP del
  runner] → Llevan `tag: "importado"` para filtrarlas. El volumen es mínimo.
- [Los tokens personales de Adtraction y Awin dan acceso a toda la cuenta] →
  Solo se usan en Actions como secretos, y los scripts nunca los escriben en
  la salida.
- [Una venta aprobada que la tienda anule después quedaría en Umami] → Es
  raro tras la aprobación. Se acepta y se puede corregir a mano en el panel.

## Migration Plan

1. Desplegar el identificador de clic. Las ventas de clics anteriores llegan
   sin ficha.
2. El usuario crea `ADTRACTION_API_TOKEN` y `AWIN_API_TOKEN` en los secretos.
3. Primera importación en local con `--dry-run`, y luego real con
   `workflow_dispatch`.
4. Marcha atrás: quitar el paso de importación del workflow. Los eventos ya
   enviados se pueden borrar en Umami.
