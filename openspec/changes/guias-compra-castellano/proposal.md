# Proposal

## Why

El catálogo tiene miles de fichas, pero recibe muy poco tráfico de búsqueda: Google indexa unas 256 páginas y deja 2.717 como «descubiertas, sin indexar», sobre todo por falta de autoridad y de páginas de entrada. Las búsquedas en castellano con intención de compra («juegos de rol en castellano», «aventuras 5e en castellano», «caja de inicio rol») no tienen hoy ninguna página que las responda. Ya tenemos los datos para responderlas, incluidos los enlaces de compra (más de 370 de Amazon en rol desde el 2026-12-29).

## What Changes

- Tres guías nuevas en `/guias`, generadas desde los datos y prerenderizadas:
  - **Juegos de rol en castellano a la venta** (`/guias/rol-en-castellano`): cada juego de `/rol` con libros en castellano a la venta, agrupados por familia. De cada juego, por dónde empezar (caja de inicio o básico) y cuántos libros tiene en castellano a la venta, enlazados a su ficha.
  - **Aventuras de 5E en castellano** (`/guias/aventuras-5e-en-castellano`): las aventuras oficiales de 2014 y 2024 en castellano y las de otras editoriales para 5E, 5.5E y Tales of the Valiant, con tienda.
  - **Cajas de inicio de rol en castellano** (`/guias/cajas-de-inicio-en-castellano`): las cajas de inicio oficiales de D&D y las de los demás juegos, para quien busca empezar.
- «A la venta» significa que la edición en castellano tiene algún enlace de compra. Los enlaces solo se ponen si el producto está a la venta y se revisan cada mes (#97), así que la guía no promete existencias en tiempo real y lo dice.
- Las guías se enlazan entre sí, desde `/guias` en un grupo nuevo, desde `/rol` y desde la guía «Por dónde empezar». Entran en el sitemap.
- Fuera de alcance: una guía nueva de «Por dónde empezar con D&D», porque ya existe (`/guias/por-donde-empezar`, escrita a mano); solo se enlaza a las nuevas. Tampoco entran ediciones anteriores de D&D (solo DMsGuild en inglés) ni precios.

## Capabilities

### New Capabilities

- `spanish-buying-guides`: guías generadas desde los datos que reúnen lo que se puede comprar en castellano (juegos de rol, aventuras de 5E y cajas de inicio), con sus enlaces de compra y a las fichas.

### Modified Capabilities

(ninguna)

## Impact

- Páginas nuevas en `src/pages/guides/`, rutas en `src/AppRoutes.tsx`, entradas en `guides.ts` y en `scripts/generate-sitemap.mjs`.
- Datos: un módulo virtual nuevo en `vite.config.ts` con solo los libros de las guías. El índice de rol no lleva enlaces de compra, y meterlos en el bundle principal pesaría demasiado.
- Prerenderizado: `entry-server.tsx` y `main.tsx` cargan ese trozo para las rutas de las guías, como ya hacen novelas y rol.
- Sin cambios en los esquemas ni en los datos.
