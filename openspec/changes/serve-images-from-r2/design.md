# Design

## Context

- `public/images/` tiene 11.603 ficheros (528 MB) y Vite los copia enteros a
  `dist/`. Las imágenes del sitio son seis ficheros sueltos en la raíz de
  `public/images/` más `platforms/` (44); el resto son de las fichas:
  `products/`, `videogames/`, `merchandising/`, `novels/`, `comics/`, `rol/` y
  `screen/`.
- `scripts/prerender.mjs` genera en cada build una vista previa de 1200 × 630
  por ficha con imagen (unas 2.750) en `dist/images/previews/`, leyendo la
  portada desde `dist/`, y sustituye por ella la URL de `og:image`.
- Las URL de imagen se forman de dos maneras: `resolveImageSrc`/`getAssetPath`
  para las etiquetas `<img>` (rutas relativas) y `${SITE_URL}${ruta}` repetido en
  cada página o utilidad para `og:image` y JSON-LD (`ProductDetailPage`,
  `MerchandiseDetailPage`, `ScreenDetailPage`, `RpgBookPage`, `screen.ts`,
  `novelStructuredData.ts` y otras).
- `scripts/publish-releases.mjs` lee la vista previa de cada novedad desde
  `dist/` para adjuntarla a Telegram y Bluesky.
- El despliegue usa `wrangler pages deploy dist` con `CLOUDFLARE_API_TOKEN` y
  `CLOUDFLARE_ACCOUNT_ID`.

## Goals / Non-Goals

**Goals:**

- Que Pages reciba solo HTML, JS, CSS y las imágenes del sitio.
- Que un despliegue normal suba a R2 solo lo que ha cambiado y no rehaga las
  vistas previas.
- Que local siga funcionando sin R2 ni credenciales.

**Non-Goals:**

- Cambiar dónde se guardan las imágenes: siguen en el repositorio.
- Mover a R2 el HTML, los trozos JS o las imágenes del propio sitio.
- Borrar de R2 las imágenes que se quitan del repositorio.
- Transformar imágenes al vuelo (Cloudflare Images o redimensionado en el
  borde).

## Decisions

### 1. Dominio propio del bucket: `img.catalogodnd.es`

El bucket (`catalogodnd-images`) se publica con un dominio propio conectado
desde el panel de R2, con la caché de Cloudflare delante. Se descarta la URL
pública `r2.dev`, que tiene límites de tráfico y no pasa por la caché, y servir
las imágenes con un Worker o una Pages Function delante de R2, que añade código
sin necesidad. Las rutas dentro del bucket son las mismas que bajo `public/`
(`images/novels/...`), así que la URL de producción es el dominio de imágenes
más la ruta de siempre.

### 2. Una función para la URL de las imágenes, activada por `VITE_IMAGES_URL`

`src/utils/constants.ts` gana `imageUrl(ruta)` (para `<img>`) y
`absoluteImageUrl(ruta)` (para `og:image` y JSON-LD). Si `VITE_IMAGES_URL` está
definida y la ruta empieza por uno de los prefijos de fichas, devuelven
`VITE_IMAGES_URL + ruta`; si no, lo de hoy (`getAssetPath(ruta)` o
`SITE_URL + ruta`). Las URL externas pasan sin cambios. `resolveImageSrc` llama
a `imageUrl`, y cada `${SITE_URL}${imagen}` de las páginas se sustituye por
`absoluteImageUrl`. La lista de prefijos vive en un módulo compartido que
también leen los scripts de Node.

`deploy.yml` define `VITE_IMAGES_URL=https://img.catalogodnd.es` en el paso de
build; en local no está definida, así que `just dev` y `just build` siguen
usando `public/`. Se prefiere una variable de entorno a decidirlo por el modo de
Vite porque permite probar en local el build de producción con o sin R2, y se
retira el cambio con solo quitar la variable.

### 3. Vistas previas fuera de `dist`, con manifiesto y caché de Actions

`prerender.mjs` deja de escribir en `dist/images/previews/` y genera las vistas
previas en `.previews/` (en `.gitignore`), leyendo la portada desde `public/`.
Junto a ellas guarda `.previews/manifest.json` con el hash del contenido de cada
portada de origen: una vista previa se regenera solo si falta o si el hash de su
portada ha cambiado. En Actions, `.previews/` se conserva entre ejecuciones con
`actions/cache` (clave por ejecución y `restore-keys` con el prefijo, para
restaurar siempre la última). La URL de `og:image` pasa a ser
`absoluteImageUrl('/images/previews/...')`.

Alternativas descartadas: comprobar en R2 con una petición por ficha si la vista
previa existe (unas 2.750 peticiones en cada build) y guardar las vistas previas
en el repositorio (2.750 ficheros más y 100 MB en git).

### 4. Subida con rclone y la API S3 de R2, sin borrar

Un paso de `deploy.yml` instala rclone y ejecuta `rclone copy --checksum` de
cada carpeta de fichas de `public/images/` y de `.previews/` al bucket.
`--checksum` compara el MD5 local con el ETag de R2, así que solo sube lo nuevo
o cambiado aunque el checkout cambie las fechas de los ficheros. `copy` y no
`sync`: nunca borra. Cada objeto se sube con
`Cache-Control: public, max-age=604800` (una semana), porque algunas portadas
se sustituyen con el mismo nombre. Las credenciales son una clave de API de R2
de lectura y escritura limitada a este bucket (`R2_ACCESS_KEY_ID` y
`R2_SECRET_ACCESS_KEY`), con el endpoint
`https://<CLOUDFLARE_ACCOUNT_ID>.r2.cloudflarestorage.com`.

Alternativas descartadas: `wrangler r2 object put`, que sube de uno en uno y no
compara, y `aws s3 sync`, que compara por tamaño y fecha y lo volvería a subir
todo en cada checkout.

### 5. `dist` sin imágenes de fichas y comprobación del número de ficheros

Un script al final del build (`scripts/check-dist.mjs`) hace dos cosas. Si
`VITE_IMAGES_URL` está definida, borra de `dist/images/` las carpetas de fichas.
Después cuenta los ficheros que se enviarían a Pages, sin contar las carpetas de
fichas aunque estén (en local siguen ahí), y falla por encima de 18.000 con el
número y el umbral. Así la comprobación vale igual en local y en Actions.

### 6. Orden del despliegue

Build (con `VITE_IMAGES_URL`) → restaurar y guardar `.previews/` con la caché →
subir a R2 → `wrangler pages deploy dist` → publicar novedades. Si la subida
falla, el paso falla y no se llega a Pages. `publish-releases.mjs` lee la vista
previa desde `.previews/` en lugar de `dist/`.

### 7. Miniaturas de los libros

Se revierte #226 (miniaturas `-thumb.webp`, `productThumbnail` y sus usos en
tarjetas, lista, buscador y guía de regalos), una vez que el sitio ya sirve las
imágenes desde R2.

## Risks / Trade-offs

- [Imagen subida pero dominio mal configurado y el sitio sin imágenes] → Antes
  de activar `VITE_IMAGES_URL`, la primera subida se hace a mano y se comprueba
  que una portada responde 200 en `img.catalogodnd.es`.
- [La caché de Actions caduca a los 7 días sin uso o se desaloja] → Se
  regeneran todas las vistas previas en ese build (unos minutos más) y rclone no
  sube nada porque su contenido es idéntico; solo cuesta tiempo.
- [Una portada se sustituye con el mismo nombre y los navegadores ven la vieja
  hasta una semana] → Aceptable; la herramienta de descarga puede cambiar el
  nombre cuando haga falta forzarlo.
- [Objetos huérfanos en R2] → Ocupan poco frente a los 10 GB gratuitos; se
  podría añadir una limpieza manual más adelante.
- [Vistas previas de Telegram y Bluesky] → Siguen leyéndose de disco, desde
  `.previews/`.

## Migration Plan

1. El usuario crea el bucket `catalogodnd-images`, conecta
   `img.catalogodnd.es`, crea la clave de API de R2 y añade `R2_ACCESS_KEY_ID` y
   `R2_SECRET_ACCESS_KEY` a los secretos del repositorio.
2. PR con la función de URL, las vistas previas en `.previews/`, el script de
   `dist` y el paso de rclone, con `VITE_IMAGES_URL` definida. Antes de fusionar,
   se sube todo a mano con rclone y se comprueba el dominio.
3. Tras fusionar: comprobar que el despliegue envía unos 5.500 ficheros a Pages
   y que las fichas cargan sus imágenes desde `img.catalogodnd.es`.
4. PR aparte que revierte #226 y recupera las miniaturas.

Vuelta atrás: quitar `VITE_IMAGES_URL` de `deploy.yml` devuelve las imágenes a
Pages, siempre que todavía quepan (antes de recuperar las miniaturas).
