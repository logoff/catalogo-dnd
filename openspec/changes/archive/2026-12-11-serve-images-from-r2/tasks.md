# Tasks

## 1. Preparación en Cloudflare (a mano, el usuario)

- [x] 1.1 Crear el bucket `catalogodnd-images` en R2, conectarle el dominio propio `img.catalogodnd.es`, crear una clave de API de R2 de lectura y escritura limitada a ese bucket y añadir `R2_ACCESS_KEY_ID` y `R2_SECRET_ACCESS_KEY` a los secretos del repositorio. Comprobación: el bucket aparece en el panel, el dominio está activo y `gh secret list` muestra los dos secretos.

## 2. URL de las imágenes

- [x] 2.1 Crear el módulo compartido con los prefijos de las carpetas de fichas (`products`, `videogames`, `merchandising`, `novels`, `comics`, `rol`, `screen` y `previews`) y, en `src/utils/constants.ts`, `imageUrl` y `absoluteImageUrl`, que usan `VITE_IMAGES_URL` para esas rutas y dejan igual las del sitio y las externas. Comprobación: tests con y sin la variable, de una portada, del logo, de un logo de plataforma y de una URL externa.
- [x] 2.2 Hacer que `resolveImageSrc` use `imageUrl` y sustituir cada `${SITE_URL}${imagen}` de `og:image` y JSON-LD por `absoluteImageUrl` (`ProductDetailPage`, `MerchandiseDetailPage`, `ScreenDetailPage`, `RpgBookPage`, `screen.ts`, `novelStructuredData.ts`, `comicStructuredData.ts` y los demás que aparezcan con `grep`). Comprobación: test del JSON-LD de una novela con la variable definida y `grep` sin restos de `${SITE_URL}` seguido de una ruta de imagen.

## 3. Vistas previas

- [x] 3.1 Hacer que `scripts/prerender.mjs` genere las vistas previas en `.previews/` leyendo la portada desde `public/`, con `.previews/manifest.json` (hash de cada portada) para regenerar solo las que faltan o cuya portada ha cambiado, y que `og:image` use la URL de la vista previa en el dominio que toque. Añadir `.previews/` a `.gitignore`. Comprobación: tests de la decisión de regenerar (falta, hash igual, hash distinto) y un segundo `just build` que no regenera ninguna.
- [x] 3.2 Hacer que `scripts/publish-releases.mjs` lea la vista previa desde `.previews/`. Comprobación: su test con una vista previa en `.previews/`.

## 4. Build y despliegue

- [x] 4.1 Crear `scripts/check-dist.mjs`, que se ejecuta al final de `npm run build`: con `VITE_IMAGES_URL` borra de `dist/images/` las carpetas de fichas; siempre cuenta los ficheros que irían a Pages sin esas carpetas y falla por encima de 18.000 con el número y el umbral. Comprobación: tests de la lógica de recuento con un árbol de prueba (por debajo, justo en el umbral y por encima) y `just build` en verde en local.
- [x] 4.2 Añadir a `deploy.yml` `VITE_IMAGES_URL=https://img.catalogodnd.es` en el build, la caché de `.previews/` con `actions/cache`, la comprobación de los secretos de R2 y el paso de rclone (`copy --checksum`, `Cache-Control: public, max-age=604800`) antes de `wrangler pages deploy`. Comprobación: `actionlint` o revisión del YAML, y la ejecución tras fusionar.
- [x] 4.3 Subir a mano con rclone todas las imágenes de fichas y las vistas previas al bucket y comprobar con `curl` que una portada de cada carpeta responde 200 en `img.catalogodnd.es` con su `Cache-Control`. Comprobación: los `curl` y el recuento de objetos del bucket.
- [x] 4.4 Documentar en `CLAUDE.md` y README dónde se sirven las imágenes, `VITE_IMAGES_URL`, `.previews/`, los secretos de R2 y el umbral de 18.000. Comprobación: los apartados existen y `just check` pasa.

## 5. Verificación y miniaturas

- [x] 5.1 Tras fusionar, comprobar que el despliegue envía unos 5.500 ficheros a Pages, que un segundo despliegue sin cambios de imágenes no sube nada a R2 ni regenera vistas previas, y que una ficha de cada sección carga su imagen y su `og:image` desde `img.catalogodnd.es`. Comprobación: los registros de Actions y `curl` de las páginas publicadas.
- [x] 5.2 Revertir #226 para recuperar las miniaturas `-thumb.webp` de las portadas de los libros y su uso en tarjetas, lista, buscador y guía de regalos, en una PR aparte. Comprobación: los tests de `productImages`, `just build` por debajo de 18.000 ficheros y una tarjeta del catálogo que carga la miniatura.

## Workflow follow-up

- Cerrar #225 con «Closes #225» en la PR de la tarea 5.2.
- Archivar el cambio con `/opsx:archive` cuando las dos PR estén fusionadas.
