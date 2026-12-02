# Proposal

## Why

Hoy las novedades se buscan a mano con la skill `novedades`, así que se escapan
cosas: en la exploración del 2026-12-02 apareció en Planeta una reedición en
castellano de «La saga de Dhamon 3: Redención» (9788445022788) que no estaba en el
catálogo. Varias fuentes se pueden leer sin JavaScript (Google Books, con una clave
gratuita), y un aviso diario permitiría dar de alta las novedades, y sobre todo
las fechas en castellano, en cuanto aparecen.

## What Changes

- Una tarea diaria lee cinco fuentes:
  - la WPN (listado de productos de D&D y la ficha de cada uno, con SKU, UPC,
    fecha de salida y acceso anticipado en tiendas);
  - el RSS de noticias de D&D Beyond;
  - el catálogo de D&D de Juegos de la Mesa Redonda (primera señal de las ediciones
    en castellano, con su EAN);
  - Minotauro en Planeta de Libros (colección D&D Dragonlance, páginas de autor y
    buscador, con el ISBN de cada libro);
  - Google Books, con clave, ordenado por novedad y filtrado por editoriales de una
    lista (Random House Worlds, Minotauro…) y por títulos de D&D. Cubre las novelas en
    inglés y sirve de red de seguridad para Minotauro. En la exploración encontró la
    reedición de 2027 de «Rise of the King» (9798217481569), que no estaba en el
    catálogo.
- Cada elemento se compara con la pasada anterior (nuevo o con la fecha cambiada) y
  con `data/` (no está en el catálogo, fecha distinta o ya lo tenemos).
- Si hay algo nuevo, se envía un informe breve por Telegram al chat privado del
  informe de Umami. Sin cambios no se envía nada. La primera pasada solo guarda el
  estado.
- Una receta de `just` para ver el informe en local sin enviarlo.
- Fuera de esta versión: Steam (para después); la web de Penguin Random House (su
  búsqueda necesita JavaScript; sus libros llegan por Google Books); cómics (poco
  volumen); Amazon y Casa del Libro (captcha y JavaScript). Tampoco se crean issues
  ni se cambian datos solos: el informe dice qué mirar y las fichas se dan de alta con las skills de
  siempre.

## Capabilities

### New Capabilities

- `release-watch`: vigilancia diaria de fuentes oficiales de novedades de D&D y aviso
  privado de lo que falta o ha cambiado respecto al catálogo.

### Modified Capabilities

Ninguna.

## Impact

- Scripts nuevos en `scripts/` (adaptadores por fuente, comparación y envío) con sus
  tests, y una receta nueva en el `justfile`.
- Un CronJob diario en el clúster k3s de casa (repo de infraestructura), con el estado
  de la pasada anterior en un fichero del nodo. Al implementarlo se descartó GitHub
  Actions porque dos fuentes bloquean sus IP (ver design.md). Usa el token y el chat de
  Telegram del informe de Umami y el nuevo `GOOGLE_BOOKS_API_KEY` (creado el
  2026-12-02, restringido a Books API).
- Unas decenas de peticiones al día a cuatro webs públicas y a Google Books (cuota
  gratuita de 1000 consultas diarias), identificadas y sin reintentos agresivos.
- No cambia la web ni los datos.
