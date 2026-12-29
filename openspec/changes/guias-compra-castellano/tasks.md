# Tasks

## 1. Datos

- [x] 1.1 `src/utils/spanishGuides.ts` con las funciones puras (a la venta en castellano, recuento y orden por juego, libro para empezar, aventuras oficiales y no oficiales, cajas de inicio) y sus tests en `spanishGuides.test.ts`. Verificar: `npx vitest run src/utils/spanishGuides.test.ts`.
- [x] 1.2 Plugin `virtual:spanish-guides` en `vite.config.ts`, con su tipo, y caché `useSpanishGuides` cargada en `entry-server.tsx` y precargada en `main.tsx` para las tres rutas. Verificar: `just build` sin errores y el trozo aparte en `dist/assets`.

## 2. Páginas

- [x] 2.1 Guía «Juegos de rol en castellano a la venta» (`/guias/rol-en-castellano`): D&D primero, familia de D&D y otras familias, por dónde empezar y recuento, con enlaces y tiendas. Verificar en `just dev`.
- [x] 2.2 Guía «Aventuras de 5E en castellano» (`/guias/aventuras-5e-en-castellano`): bloque oficial y bloque no oficial, separados y marcados. Verificar en `just dev`.
- [x] 2.3 Guía «Cajas de inicio de rol en castellano» (`/guias/cajas-de-inicio-en-castellano`): oficiales primero y después las de otros juegos. Verificar en `just dev`.
- [x] 2.4 Texto propio de cada guía (introducción, aviso de revisión mensual de los enlaces), título y descripción para buscadores y JSON-LD `ItemList`. Verificar con los tests de `MetaTags` y el HTML prerenderizado.

## 3. Enlaces y descubrimiento

- [x] 3.1 Grupo nuevo en `guides.ts` con las tres guías, rutas en `AppRoutes.tsx` y entradas en `generate-sitemap.mjs`. Verificar: `/guias` las lista y `dist/sitemap.xml` las incluye.
- [x] 3.2 Enlaces entre las tres guías, desde `/rol` y desde «Por dónde empezar». Verificar en `just dev`.
- [x] 3.3 Test que falla si alguna guía se queda sin entradas. Verificar: `just test`.

## 4. Cierre

- [x] 4.1 `just check` y `just build` pasan, y el HTML prerenderizado de las tres guías tiene contenido. Revisar las páginas en tema claro y oscuro.
- [x] 4.2 Actualizar `CLAUDE.md`: guías generadas desde los datos y el módulo `virtual:spanish-guides`.

## Workflow follow-up

- Pedir la indexación de las tres guías en Search Console y Bing tras desplegar.
- Archivar el cambio con `/opsx:archive`.
