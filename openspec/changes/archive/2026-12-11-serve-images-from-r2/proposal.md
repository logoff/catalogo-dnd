# Proposal

## Why

Cloudflare Pages admite como máximo 20.000 ficheros por despliegue en el plan
gratuito, y el sitio ya genera 19.817. El 2026-12-10 un despliegue falló con
20.082 y hubo que quitar las miniaturas de las portadas de los libros (#226).
Cada ficha nueva suma entre cuatro y seis ficheros, así que el próximo lote
grande, como la fase 2 de las reglas comparadas (#219), volverá a romper el
despliegue. Unos 11.600 de esos ficheros son imágenes y otros 2.750, vistas
previas `og:image` generadas en el build. Si se sirven desde R2, que no limita
el número de ficheros, no cobra el tráfico y es gratis hasta 10 GB, Pages se
queda con unos 5.500 (incidencia #225).

## What Changes

- Las imágenes de las fichas (`/images/products/`, `videogames/`,
  `merchandising/`, `novels/`, `comics/`, `rol/` y `screen/`) y las vistas
  previas `og:image` (`/images/previews/`) se sirven en producción desde un
  bucket de R2 con dominio propio (`img.catalogodnd.es`). Las imágenes del
  propio sitio (logo, `og.png`, imagen sin portada, logos de plataformas) siguen
  en Pages.
- Una sola función decide la URL de cada imagen: en producción apunta al dominio
  de R2 y en local, a `public/`, como hasta ahora. La usan las etiquetas `<img>`,
  `og:image`, los datos estructurados, el feed y las publicaciones en redes.
- El despliegue sube a R2 solo las imágenes nuevas o cambiadas, antes de
  publicar el HTML, y las saca de lo que se envía a Pages.
- Las vistas previas `og:image` solo se generan cuando faltan: se conservan
  entre despliegues y no se rehacen en cada build.
- El build falla con un mensaje claro si lo que se va a enviar a Pages pasa de
  18.000 ficheros.
- Vuelven las miniaturas `-thumb.webp` de las portadas de los libros que quitó
  #226, para que las tarjetas y las listas no carguen la portada de 1200 px.
- Las imágenes siguen guardadas en el repositorio (`public/images/`): R2 es una
  copia que sirve el sitio, no la fuente.

## Capabilities

### New Capabilities

- `image-hosting`: dónde se sirven las imágenes de las fichas y sus vistas
  previas, cómo se forma su URL en producción y en local, cómo llegan a R2 en
  cada despliegue y el límite de ficheros que se envían a Pages.

### Modified Capabilities

Ninguna. Las specs de cada sección describen dónde se guarda cada imagen en el
repositorio (`public/images/...`) y que la ficha la muestra, y eso no cambia.

## Impact

- **Código:** `src/utils/constants.ts` e `imageResolver.ts` (URL de las
  imágenes), las páginas y utilidades que montan `${SITE_URL}${imagen}` para
  `og:image` y JSON-LD (`ProductDetailPage`, `MerchandiseDetailPage`,
  `ScreenDetailPage`, `RpgBookPage`, `screen.ts`, `novelStructuredData.ts` y las
  de cómics y videojuegos), `scripts/prerender.mjs` (vistas previas),
  `scripts/feed.mjs` y `scripts/publish-releases.mjs` (que hoy lee las vistas
  previas de `dist`), y `src/utils/productImages.ts` con las miniaturas de los
  libros.
- **Despliegue:** `.github/workflows/deploy.yml` gana un paso de sincronización
  con R2 (rclone con la API S3 de R2) y una caché de las vistas previas.
- **Cloudflare, a mano por el usuario:** crear el bucket, conectarle
  `img.catalogodnd.es`, crear una clave de API de R2 y añadir sus secretos al
  repositorio.
- **Documentación:** `CLAUDE.md`, README y las skills que descargan portadas.
