# Design

## Context

- Las guías viven en `src/pages/guides/`, se registran en `guides.ts` (grupo, título y resumen), tienen su ruta en `src/AppRoutes.tsx` y su entrada en `scripts/generate-sitemap.mjs`. `GuideLayout` pone la cabecera y las etiquetas `<head>`.
- Los libros oficiales de 2014 y 2024 van en el bundle principal con sus `publications` y `purchase_links`, así que se pueden leer directamente.
- Los libros de rol son trozos aparte. `virtual:rpg-index` solo lleva un resumen, sin ediciones ni enlaces de compra (`RpgBookSummary`). Cargar los ~3.700 libros en una guía no es viable.
- El primer render tiene que coincidir en servidor y navegador. Novelas y rol lo resuelven con una caché síncrona que `entry-server.tsx` llena entera y `main.tsx` precarga según la ruta antes de hidratar.

## Goals / Non-Goals

**Goals:**

- Que las tres guías salgan de los datos, sin listas a mano, para que crezcan solas con cada alta o revisión de tiendas.
- Un trozo de datos pequeño que solo cargan las guías.

**Non-Goals:**

- Precios o existencias en tiempo real.
- Filtros o buscador dentro de las guías: son páginas de entrada, no listados.
- Cambiar «Por dónde empezar», más allá de enlazar a las nuevas.

## Decisions

1. **Un módulo virtual `virtual:spanish-guides`**, calculado en el build por un plugin de `vite.config.ts`. Lleva solo lo que pintan las guías: libros de rol con edición en castellano a la venta (slug, sistema, tipo, título original y en castellano, editorial, fecha, miniatura y enlaces de compra limpios) y, por sistema, el recuento y el libro para empezar. Va en un trozo aparte con la misma caché síncrona que rol (`useSpanishGuides`); `entry-server.tsx` lo llena y `main.tsx` lo precarga en las rutas de las tres guías.
   - Alternativa descartada: añadir los enlaces a `virtual:rpg-index`. Haría crecer el índice que descargan `/rol` y el buscador, y no lo necesitan.
   - Alternativa descartada: importar los JSON en cada guía. Metería todo rol en el trozo de la guía.
2. **La lógica de selección va en `src/utils/spanishGuides.ts`**, con funciones puras y tests: qué cuenta como «a la venta en castellano», el orden por número de libros, el libro para empezar (caja de inicio, si no el básico, si no ninguno) y la separación entre oficial y no oficial. El plugin la reutiliza, y así los tests no dependen del build.
3. **Los botones de compra usan `src/utils/stores.ts`**, el mismo que las fichas, para que lleven los IDs de afiliado y `rel="sponsored"` igual que en el resto del sitio. Las guías no destacan ninguna tienda sobre otra (orden de las tiendas como en la ficha).
4. **Las aventuras oficiales** salen de los productos de 2014 (`04_adventures`) y de 2024 (`06_adventure_anthology` y `07_adventure_expansion`), y las cajas de inicio oficiales de los `starter_sets`, con su publicación en castellano. Las de rol salen de `kind: adventure` en los sistemas `dnd-5e-2014`, `dnd-5e-2024` y `tales-of-the-valiant`, y de `kind: starter` en todos.
5. **JSON-LD `ItemList`** con las fichas enlazadas, sin `Review` ni `AggregateRating`.

## Risks / Trade-offs

- [Un enlace puede quedar viejo entre revisiones mensuales] → la guía lo avisa en el texto, y `just affiliate-coverage` y la revisión de #97 lo mantienen.
- [Una guía con pocas entradas parece pobre, sobre todo la de cajas de inicio, con unas 12 a la venta] → se completa con un párrafo propio por bloque que explique qué trae una caja de inicio y enlace a «Por dónde empezar». Un test falla si alguna se queda vacía.
- [Contenido duplicado con las fichas] → cada entrada lleva una línea de contexto (juego, editorial, año) y el texto introductorio es propio, no se repiten descripciones.
- [Coste de build] → el plugin recorre los JSON de rol una vez, como `virtual:rpg-index`.
