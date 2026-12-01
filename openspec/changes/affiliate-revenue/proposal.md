# Proposal

## Why

Umami ya mide los clics en «comprar» por tienda, sección y ficha (#195), pero
no sabe cuáles acaban en una venta ni cuánto se cobra por ellas: la venta
ocurre en la tienda y solo la ven las redes de afiliados. Con Adtraction y Awin,
que admiten un identificador de clic y tienen API de transacciones, se puede
cerrar el círculo clic → venta → comisión sin identificar a nadie.

## What Changes

- Los enlaces de Adtraction (Juegos de la Mesa Redonda, NoSoloRol, Nextory,
  GOG) y de Awin (Casa del Libro, Fanatical) llevan un identificador de clic con
  la sección y la ficha (`epi` en Adtraction, `clickref2` en Awin), el mismo
  dato que ya va en el evento «comprar». Nunca datos del visitante.
- Una importación descarga las transacciones aprobadas de Adtraction y Awin y
  envía a Umami un evento «venta» por cada una, con la comisión como ingreso
  (`revenue` y `currency`), su fecha real y la tienda, la sección y la ficha. No
  repite ventas ya importadas ni envía las rechazadas o pendientes.
- Una receta `just` importa a Umami el informe «Producto vinculado» de Amazon
  (descarga manual en Associates Central, que no tiene API), cruzando cada
  producto con su ficha del catálogo.
- El informe mensual de Telegram añade las comisiones del mes (aprobadas y
  pendientes) por tienda y por sección, y el total de ingresos que tiene Umami.
- Fuera de alcance: DriveThru/DMsGuild e Instant Gaming (sin API, sin
  identificador de clic ni exportación por venta), los avisos en tiempo real
  (callbacks) y la atribución de ventas a visitantes o campañas concretas.

## Capabilities

### New Capabilities

- `affiliate-revenue`: importación de las ventas de las redes de afiliados a la
  analítica como ingresos y su resumen en el informe mensual.

### Modified Capabilities

- `affiliate-links`: los enlaces de las redes que lo admiten llevan un
  identificador de clic con la sección y la ficha.

## Impact

- `src/utils/stores.ts` y `src/components/common/PurchaseButton.tsx`: el enlace
  de afiliado recibe la sección y la ficha.
- Scripts nuevos en `scripts/` (importación de Adtraction, Awin y Amazon, con
  tests de su lógica pura) y cambios en `scripts/umami-report.mjs` y
  `scripts/send-umami-report.mjs`.
- `.github/workflows/umami-report.yml`: importación antes del informe, con los
  secretos nuevos `ADTRACTION_API_TOKEN` y `AWIN_API_TOKEN` (los crea el
  usuario) y el existente `AFFILIATE_AWIN_PUBLISHER`.
- `justfile` (recetas de importación) y README (cómo se importa Amazon).
- Umami propio: eventos «venta» con ingresos; ningún dato en el repositorio ni
  en los registros de Actions, que son públicos.
