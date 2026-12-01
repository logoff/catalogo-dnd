# Tasks

## 1. Identificador de clic en los enlaces

- [x] 1.1 Añadir a `getPurchaseUrl` un tercer argumento `ref` y aplicarlo como `epi` en `adtractionAffiliate` y como `clickref2` en `awinAffiliate`, recortado a 50 caracteres e ignorado por el resto de tiendas. Verificar con tests en `src/utils/stores.test.ts` (Adtraction, Awin, Amazon sin cambios y build sin variables).
- [x] 1.2 Añadir a `PurchaseButton` la prop obligatoria `item`, pasar `<seccion>:<item>` a `getPurchaseUrl` y darle valor en las 8 fichas que lo usan (el mismo que su dato de `tracking`). Verificar con `npx tsc -b` y un test de `PurchaseButton.test.tsx` que comprueba el `epi` de Juegos de la Mesa Redonda y el `clickref2` de Casa del Libro.
- [x] 1.3 Documentar el identificador de clic en el apartado de afiliados del README y comprobar con `just check`.

## 2. Cliente de las redes y lógica pura de las ventas

- [x] 2.1 Crear `scripts/affiliate-sales.mjs` (lógica pura) con: `parseRef` (`seccion:ficha` → sección y ficha), `itemPath(seccion, ficha)` (ruta de la ficha en cada sección), la normalización de transacciones de Adtraction y de Awin a `{ red, id, tienda, estado, comision, moneda, fecha, seccion, ficha }`, la tienda a partir de `programId` y del anunciante (con los mismos IDs que los secretos del despliegue), el filtrado de aprobadas y no importadas, y la construcción del evento «venta». Verificar con `scripts/affiliate-sales.test.mjs` usando respuestas de ejemplo de las dos APIs.
- [x] 2.2 Crear `scripts/affiliate-networks.mjs` con la descarga de transacciones de Adtraction (v2, `X-Token`, últimos 120 días) y de Awin (Bearer, en tramos de 31 días respetando su límite), con errores que solo dicen la red, la ruta y el código, nunca la respuesta. Verificar con tests que simulan `fetch` (respuesta correcta, 401, forma inesperada).

## 3. Importación a Umami y workflow

- [x] 3.1 Crear `scripts/import-affiliate-sales.mjs`, que lee los identificadores ya importados en Umami, envía las ventas nuevas por `/api/batch` con `timestamp`, `tag: "importado"` y un User-Agent de navegador, admite `--dry-run` (solo en local), se salta la red que no tenga token y en Actions solo informa de si ha terminado bien. Verificar con tests de la composición, sin red, y una ejecución en local con `--dry-run` contra las APIs reales.
- [x] 3.2 Añadir `just import-sales` (en modo de prueba) y el paso de importación a `umami-report.yml`, antes del informe, con `ADTRACTION_API_TOKEN`, `AWIN_API_TOKEN` y `AFFILIATE_AWIN_PUBLISHER`, y el informe con `if: ${{ !cancelled() }}`. Verificar con `actionlint` (o leyendo el workflow) y documentar los secretos en el README.
- [ ] 3.3 Con los secretos creados por el usuario, lanzar el workflow a mano y comprobar en el panel de Umami que aparecen las ventas en Ingresos y que una segunda ejecución no añade ninguna.

## 4. Importación de Amazon

- [x] 4.1 Pedir al usuario un informe «Producto vinculado» real en CSV de un mes y fijar con él el formato (columnas, si trae ASIN). Verificar anotando las columnas en el comentario del parser, sin subir el archivo.
- [x] 4.2 Crear la lógica pura del cruce: índice ASIN → `{ seccion, ficha }` a partir de los enlaces `amazon.es/dp/` de `data/**`, lectura del CSV y eventos «venta» con `transaccion = amazon:<mes>:<ASIN>`. Verificar con tests y un CSV de ejemplo inventado.
- [x] 4.3 Añadir `just import-amazon <csv> --month AAAA-MM` (con `--dry-run`), que envía sin duplicados igual que 3.1. Verificar con una ejecución en modo de prueba con el informe real, y documentar la receta en `CLAUDE.md` y en el README.

## 5. Comisiones en el informe mensual

- [x] 5.1 Añadir a `umami-report.mjs` la agrupación de las transacciones del mes por tienda y por sección, separando aprobadas y pendientes, y su bloque en `formatReport` (que se omite si no hay datos de las redes). Verificar con tests en `umami-report.test.mjs`.
- [x] 5.2 En `send-umami-report.mjs`, pedir las transacciones del mes a las redes (sin romper el informe si una falla) y el total de `revenue/stats?currency=EUR`. Verificar con `just umami-report` en local y con `just check`.

## Workflow follow-up

- Archivar el cambio con `/opsx:archive` cuando esté fusionado y haya llegado el
  primer informe con comisiones.
