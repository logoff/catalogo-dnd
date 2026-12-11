# image-hosting Specification

## Purpose

Definir desde dónde se sirven las imágenes de las fichas y sus vistas previas,
cómo se forma su URL en producción y en local, cómo llegan al almacenamiento de
imágenes en cada despliegue y cuántos ficheros puede enviarse a Pages.

## Requirements

### Requirement: Imágenes de las fichas fuera de Pages

En producción, las imágenes de las fichas (portadas de libros, novelas, cómics y
libros de rol, imágenes de merchandising, capturas, miniaturas de vídeos y
carteles) y sus vistas previas para redes SHALL servirse desde el dominio de
imágenes `https://img.catalogodnd.es`, con la misma ruta que tienen bajo
`/images/`. Las imágenes del propio sitio (logo, imagen por defecto para redes,
imagen sin portada y logos de plataformas) SHALL seguir sirviéndose desde el
dominio principal.

#### Scenario: Portada de un libro en producción

- **WHEN** un visitante abre la ficha del Manual del Jugador de 2014 en
  `catalogodnd.es`
- **THEN** su portada se carga desde
  `https://img.catalogodnd.es/images/products/2014/...`

#### Scenario: Logo del sitio

- **WHEN** se carga cualquier página en producción
- **THEN** el logo se sirve desde `catalogodnd.es/images/logo.svg`

### Requirement: Imágenes en local

Fuera de producción (servidor de desarrollo y vista previa local del build),
todas las imágenes SHALL servirse desde `public/` con su ruta `/images/...`,
sin depender del dominio de imágenes.

#### Scenario: Servidor de desarrollo

- **WHEN** se abre una ficha en `just dev`
- **THEN** su portada se carga desde `/images/...` del propio servidor local

### Requirement: Una sola forma de formar la URL de una imagen

Toda URL de imagen de ficha que publique el sitio SHALL apuntar al mismo sitio
según el entorno: las etiquetas `<img>`, `og:image`, los datos estructurados
(`image`), el feed y las publicaciones en el canal de Telegram y en Bluesky. Las
URL externas (`http://`, `https://`) SHALL publicarse sin cambios.

#### Scenario: Datos estructurados de una novela

- **WHEN** se prerenderiza la ficha de una novela con portada en producción
- **THEN** la propiedad `image` de su JSON-LD empieza por
  `https://img.catalogodnd.es/images/novels/`

#### Scenario: Imagen externa

- **WHEN** una ficha guarda su imagen como una URL `https://` de otro dominio
- **THEN** la página la publica tal cual

### Requirement: Vistas previas para redes

La vista previa `og:image` de cada ficha con imagen SHALL ser una imagen ligera
de 1200 × 630 servida desde el dominio de imágenes, y SHALL generarse solo la
primera vez que hace falta: un despliegue sin fichas ni imágenes nuevas no
SHALL rehacer las vistas previas existentes.

#### Scenario: Ficha nueva

- **WHEN** se despliega una ficha nueva con portada
- **THEN** se genera su vista previa y queda disponible en el dominio de
  imágenes antes de que se publique su página

#### Scenario: Despliegue sin cambios de imágenes

- **WHEN** se despliega un cambio que solo toca el código
- **THEN** no se regenera ni se vuelve a subir ninguna vista previa

### Requirement: Sincronización en el despliegue

Cada despliegue SHALL subir al almacenamiento de imágenes las imágenes y vistas
previas nuevas o cambiadas antes de publicar el HTML en Pages, y SHALL dejarlas
fuera de los ficheros enviados a Pages. Si la subida falla, el despliegue SHALL
detenerse sin publicar el HTML. Las imágenes que desaparecen del repositorio no
SHALL borrarse del almacenamiento, para que las páginas que aún estén en caché
no pierdan su imagen.

#### Scenario: Imagen nueva

- **WHEN** se fusiona una ficha con una portada nueva
- **THEN** la portada está en el dominio de imágenes antes de que la página que
  la enlaza llegue a Pages

#### Scenario: Fallo al subir

- **WHEN** la subida al almacenamiento de imágenes falla
- **THEN** el despliegue se detiene y el sitio publicado no cambia

### Requirement: Límite de ficheros de Pages

El build SHALL fallar con un mensaje que indique cuántos ficheros hay y cuál es
el umbral si los ficheros que se van a enviar a Pages pasan de 18.000, por
debajo del límite de 20.000 de Cloudflare Pages.

#### Scenario: Demasiados ficheros

- **WHEN** lo que se va a enviar a Pages suma 18.001 ficheros
- **THEN** el build falla e informa de los 18.001 ficheros y del umbral de
  18.000

### Requirement: Miniaturas de las portadas de los libros

Las portadas de los libros de 5E y 5.5E SHALL tener una miniatura WebP de
`-thumb.webp`, y las tarjetas, las listas, el buscador y la guía de regalos
SHALL usar la miniatura en lugar de la portada completa. La ficha del libro
SHALL seguir mostrando la portada completa.

#### Scenario: Tarjeta de un libro

- **WHEN** se muestra un libro de 2024 en el catálogo
- **THEN** su tarjeta carga la miniatura `-thumb.webp` de su portada
