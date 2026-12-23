# Catálogo Dungeons & Dragons

[![Deploy](https://github.com/logoff/catalogo-dnd/actions/workflows/deploy.yml/badge.svg)](https://github.com/logoff/catalogo-dnd/actions/workflows/deploy.yml)

Te encuentras en el repositorio del **Catálogo Dungeons & Dragons**,
que ofrece una lista completa de todos los libros y accesorios publicados
en inglés y en castellano de Dungeons & Dragons de las ediciones
5E (2014) y 5.5E (2024), de todos los videojuegos oficiales de D&D,
con las plataformas, si están en castellano y dónde comprarlos, y del
merchandising con licencia oficial (libros de cocina y de arte, figuras,
LEGO y juegos de mesa), de las novelas oficiales de D&D en inglés con
todas sus ediciones en castellano, de los cómics oficiales de D&D con
sus tomos en inglés y en castellano, de las películas, series y documentales
de D&D (y, aparte, los no oficiales sobre el juego) y de otros juegos de rol
de la familia
de D&D (Pathfinder, Tales of the Valiant, Daggerheart…) con sus licencias
abiertas.

**🌐 Consulta el catálogo en [catalogodnd.es](https://catalogodnd.es/)**

## Cómo poner en marcha el proyecto

### Requisitos

- [Node.js](https://nodejs.org/) 22+
- [just](https://just.systems/)
- [Docker](https://www.docker.com/) (opcional)

### Desarrollo local

```sh
just dev
```

Abrir <http://localhost:5173/>.

### Con Docker

```sh
just docker-run
```

Abrir <http://localhost:5173/>.

## Comandos disponibles

- `just dev` - Servidor de desarrollo
- `just build` - Construir para producción
- `just preview` - Previsualizar build
- `just docker-run` - Ejecutar con Docker
- `just deploy` - Publicar en Cloudflare Pages
- `just indexnow` - Avisar a Bing y otros buscadores (IndexNow) de todas las URLs del sitemap
- `just video-thumbnails` - Descargar las miniaturas que falten de los vídeos de los videojuegos y los tráileres de cine y series
- `just check-videos` - Comprobar que los vídeos de los videojuegos y los tráileres siguen disponibles en YouTube
- `just screen-posters <slug> --source <página> <idioma>=<url>…` - Descargar los carteles de una película o serie
- `just check-scores` - Comprobar que las notas de Metacritic y OpenCritic de los videojuegos siguen al día
- `just release-watch` - Ver las novedades de D&D por revisar de todas las fuentes vigiladas, sin enviarlas a Telegram
- `just screenshots <slug> --steam` - Descargar las capturas oficiales de un videojuego desde Steam (o `--source <página> <url>…` para otras fuentes)
- `just check-reviews` - Comprobar que los enlaces de las reseñas de libros y novelas siguen vivos
- `just reviews-coverage` - Listar los libros publicados que aún no tienen reseñas

## Reseñas de los libros

Los libros de 2014 y 2024 llevan en el campo `reviews` reseñas de medios
reputados: el medio, el enlace, el idioma, la fecha, el autor y la nota
en la escala del propio medio si la tiene, más un resumen propio en
castellano. La marca `spanish_edition` indica las que valoran la edición
en castellano o su traducción. Los medios aceptados, con su escala, están
en `data/review-outlets.json`, y los tests rechazan las reseñas de medios
que no están en la lista. La ficha muestra cada reseña por separado: no
se calcula ninguna media ni se emiten datos estructurados de valoración.
Las reseñas se dan de alta con la skill `add-review`.

`just check-reviews` avisa de las reseñas que ya no existen (404 o 410),
que redirigen a la portada del medio o cuyo dominio no responde. Los
bloqueos (403, 429) no se cuentan como enlaces rotos. En GitHub Actions
se ejecuta en cada PR, pero nunca hace fallar la build.

## Reseñas y superventas de las novelas

Las novelas pueden llevar reseñas de medios con el mismo formato y la
misma lista de medios que los libros de rol, pero solo las que tengan
una reseña enlazable: no hay cobertura obligatoria. Las que entraron en
la lista de superventas de The New York Times llevan `bestseller`, con la
primera semana, la lista (tapa dura o bolsillo) y la fuente; la ficha
muestra «Superventas de The New York Times» con su enlace. No se muestran
valoraciones de usuarios de ningún sitio.

## Vídeos de los videojuegos

Las fichas de videojuegos pueden llevar hasta tres vídeos oficiales de
YouTube en el campo `videos` (identificador, tipo, título, canal y
fecha). Solo entran vídeos de la editora, la desarrolladora, una
plataforma o Wizards of the Coast. Cada vídeo tiene su miniatura en
`public/images/videogames/<slug>/video-<id>.jpg`, que se descarga con
`just video-thumbnails`: la ficha muestra esa copia local y no carga el
reproductor de `youtube-nocookie.com` hasta que se pulsa reproducir.

`just check-videos` consulta el oEmbed de YouTube y avisa de los vídeos
retirados, no empotrables o de otro canal. En GitHub Actions se ejecuta
en cada PR y deja anotaciones, pero nunca hace fallar la build.

## Notas de los videojuegos

Las fichas de videojuegos muestran las notas de Metacritic y OpenCritic
de cada juego que tenga página en esos agregadores, como dato citado: la
cifra, el nombre del agregador y el enlace a su página. En Metacritic se
guarda la nota de la plataforma principal y, si difieren, las de otras
plataformas; las Enhanced Edition con página propia llevan su nota
aparte.

`just check-scores` lee la nota del JSON-LD de cada página y avisa si ya
no coincide con la guardada o si el enlace ha dejado de existir. En
GitHub Actions se ejecuta en cada PR, pero nunca hace fallar la build.

## Capturas de los videojuegos

Las fichas pueden llevar hasta seis capturas oficiales en el campo
`screenshots`, cada una con su imagen y la página de donde sale (Steam,
GOG, web oficial o kit de prensa). `just screenshots` las descarga, las
convierte con `sharp` a WebP en dos tamaños
(`public/images/videogames/<slug>/screenshot-N.webp` y
`screenshot-N-thumb.webp`) y las añade a la ficha. La ficha muestra las
miniaturas y abre la captura ampliada en el visor.

## Despliegue

Cada push a `main` construye el sitio y lo publica en el proyecto
`catalogodnd` de Cloudflare Pages, que sirve `catalogodnd.es`.
`catalogodnd.com` redirige al `.es` con una regla de Cloudflare. El
workflow necesita los secretos del repositorio `CLOUDFLARE_API_TOKEN`
(permiso _Cloudflare Pages: Edit_) y `CLOUDFLARE_ACCOUNT_ID`.

Las imágenes de las fichas se sirven desde el bucket de R2
`catalogodnd-images`, con el dominio propio `img.catalogodnd.es`, para no
pasar del límite de 20.000 ficheros por despliegue de Pages. El workflow sube
las nuevas o cambiadas con rclone antes de publicar el HTML y necesita los
secretos `R2_ACCESS_KEY_ID` y `R2_SECRET_ACCESS_KEY` (una clave de API de R2
de lectura y escritura limitada a ese bucket). En local no hace falta: sin la
variable `VITE_IMAGES_URL`, las imágenes salen de `public/`. El build falla si
lo que iría a Pages pasa de 18.000 ficheros.

La antigua dirección `logoff.github.io/catalogo-dnd/` sirve una página
que redirige cada ruta al dominio nuevo. Se publica ejecutando a mano
el workflow _Redirección desde GitHub Pages_.

## Merchandising

La sección `/merchandising` reúne productos con licencia oficial de D&D
desde 2014 que no son de reglas: libros licenciados, figuras y juguetes,
y juegos de mesa y cartas. Cada artículo es un JSON en
`data/merchandising/items/<grupo>/<slug>.json` con sus ediciones por
idioma; las ediciones en castellano indican si se publicaron en España.
La lista maestra es `data/merchandising/inventory.md`, y la skill
`add-merchandise` explica cómo dar de alta artículos.

## Novelas

La sección `/novelas` reúne todas las novelas oficiales de D&D en inglés
(Dragonlance, Reinos Olvidados, Eberron…) con todas sus ediciones en
inglés y en castellano. Cada novela es un JSON en
`data/novels/<mundo>/<slug>.json`; las series y sus recopilatorios están
en `data/novels/series.json`. La lista maestra es
`data/novels/inventory.md`, la skill `add-novel` explica cómo dar de alta
novelas y `just novel-covers` descarga y convierte sus portadas.

## Cómics

La sección `/comics` reúne los cómics oficiales de D&D en inglés (TSR, DC,
Devil's Due, IDW, Dark Horse…) y todo lo publicado en castellano, con una
ficha por serie: sus números y los tomos que los recogen, en inglés y en
castellano. Cada serie es un JSON en `data/comics/<editorial>/<slug>.json`
y los tomos de varias series están en `data/comics/collections.json`. La
lista maestra es `data/comics/inventory.md`, la skill `add-comic` explica
cómo dar de alta cómics y `just comic-covers` descarga y convierte sus
portadas.

## Cine y series

La sección `/cine-y-series` reúne las películas, series, documentales y
episodios sueltos con licencia oficial de D&D y, en un bloque aparte, las
obras sin licencia cuyo tema principal es D&D, cada una con el motivo por
el que no es oficial. Cada obra es un JSON en
`data/screen/<tipo>/<slug>.json` con sus títulos, una sinopsis propia, sus
estrenos en EE. UU. y en España, carteles, tráileres oficiales, ediciones
físicas en España y enlaces a IMDb y FilmAffinity. Las relaciones con
novelas, merchandising y videojuegos solo se guardan en la ficha de la
obra. La lista maestra es `data/screen/inventory.md` y la skill
`add-screen` explica cómo dar de alta obras.

## Otros juegos de rol

La sección `/rol` reúne juegos de la familia de D&D que no son de Wizards
of the Coast (Pathfinder, Starfinder, Tales of the Valiant, Daggerheart,
13th Age, Level Up), los juegos OSR y NSR (Old-School Essentials, Dungeon
Crawl Classics, Aventuras en la Marca del Este, Mörk Borg, Cairn…) con la
línea impresa de cada uno y libros de otras editoriales para 5E, con sus
ediciones en inglés y en castellano, y `/licencias` explica las licencias
abiertas (OGL, SRD, ORC…) que los relacionan. Los datos están en
`data/rol/`: licencias en `licenses/`, sistemas en `systems/` y libros en
`books/<sistema>/`. La lista maestra es `data/rol/inventory.md` y la skill
`add-rpg` explica cómo dar de alta licencias, sistemas y libros.

## Feed de novedades

El build genera `dist/feed.xml`, un feed Atom con las 50 últimas novedades
de todas las secciones (ediciones en inglés y en castellano con fecha de
día o de mes, sin las futuras). Lo hace `scripts/generate-feed.mjs` con la
lógica de `scripts/feed.mjs`; sus enlaces llevan
`utm_source=rss&utm_medium=feed&utm_campaign=novedades` para medirlo en
Umami. Se anuncia en el `<head>` y se enlaza en el pie de página.

La página `/novedades` y el bloque «Novedades» de la portada usan la misma
lógica (`scripts/releases.mjs`): lo salido en los últimos 90 días, lo que
tiene fecha futura y lo anunciado sin fecha, en inglés y en castellano. Las
fechas se calculan en el build, así que el sitio se despliega también cada
día (`schedule` de `deploy.yml`) para que avance solo.

Cada mes completo desde noviembre de 2026 tiene su resumen en
`/novedades/AAAA-MM` («Este mes en el catálogo»): fichas nuevas por sección,
ediciones y fechas en castellano y reseñas añadidas. Se calcula en el build
comparando cómo estaba `data/` al empezar y al acabar el mes según el
historial de git (`scripts/monthly-summary.mjs` y `scripts/git-history.mjs`),
así que el despliegue clona el historial completo (`fetch-depth: 0`). Con
`SUMMARY_TODAY=AAAA-MM-DD npm run build` se ve en local cómo quedará un mes
antes de que acabe.

## Canal de Telegram y Bluesky

El build genera también `dist/feed.json`, las mismas entradas en JSON Feed.
Tras cada despliegue, `scripts/publish-releases.mjs` compara el `feed.json`
que estaba publicado (lo descarga `deploy.yml` antes de desplegar) con el
nuevo y publica lo que acaba de entrar en un canal de Telegram y en Bluesky:
como mucho cuatro novedades y, si hay más, un aviso que enlaza a
`/novedades`. Con más de 20 a la vez, o sin el feed anterior, no publica
nada. Los enlaces llevan `utm_source=telegram` o `bluesky`,
`utm_medium=canal`, `utm_campaign=novedades-AAAA-MM-DD` (una campaña por tanda,
con el día en hora de Madrid) y `utm_content=catalogodnd`. La
lógica está en `scripts/release-channels.mjs` y cada red en
`scripts/release-publishers.mjs`. `just publish-releases-dry` enseña lo que
se publicaría con el `dist/` local.

Para que una ampliación grande no salga a trozos y se anuncie después con su
campaña, la variable del repositorio `RELEASE_CHANNELS_SKIP` (prefijos de ruta
separados por comas, como `/rol/`) deja fuera del canal esas fichas. Lo que se
salte no se publica después: al quitar la variable solo salen las novedades
nuevas desde entonces.

Para ponerlo en marcha:

1. **Telegram:** crear un canal público y un bot propio con @BotFather (no el
   del informe de Umami), y añadir el bot como administrador solo con permiso
   para publicar. Dar de alta los secretos `TELEGRAM_CHANNEL_BOT_TOKEN` (el
   token del bot) y `TELEGRAM_CHANNEL_ID` (`@catalogodnd`). En el canal, los
   mensajes salen con el nombre del canal, no con el del bot.
2. **Bluesky:** crear la cuenta y, en Ajustes > Privacidad y seguridad >
   Contraseñas de app, una contraseña de aplicación. Poner el DID de la cuenta
   en `public/.well-known/atproto-did` y, una vez desplegado, cambiar el
   nombre a `catalogodnd.es` en Ajustes > Cuenta > Nombre de usuario > «Tengo
   mi propio dominio» > «Sin DNS». Dar de alta `BLUESKY_HANDLE`
   (`catalogodnd.es`) y `BLUESKY_APP_PASSWORD`. La biografía debe decir que
   es una cuenta automática.

Una red sin sus secretos se omite sin fallar; para desactivarla basta con
borrarlos.

## Enlaces de afiliado

Los botones de compra llevan ID de afiliado solo si están definidas
estas variables en el build. Si falta alguna, el enlace de esa tienda
se publica sin afiliado:

| Variable                                     | Uso                                                                        |
| -------------------------------------------- | -------------------------------------------------------------------------- |
| `VITE_AFFILIATE_AMAZON_TAG`                  | Tag de Amazon Afiliados                                                    |
| `VITE_AFFILIATE_ADTRACTION_CHANNEL`          | ID de canal en Adtraction (común a sus tiendas)                            |
| `VITE_AFFILIATE_GENERACION_X_PROGRAM`        | ID del programa de Generación X en Adtraction                              |
| `VITE_AFFILIATE_JUEGOS_MESA_REDONDA_PROGRAM` | ID del programa de Juegos de la Mesa Redonda                               |
| `VITE_AFFILIATE_GOG_PROGRAM`                 | ID del programa de GOG en Adtraction                                       |
| `VITE_AFFILIATE_INSTANT_GAMING_REFERRAL`     | Código de referido de Instant Gaming (`igr`)                               |
| `VITE_AFFILIATE_AWIN_PUBLISHER`              | ID de publisher en Awin (común a sus tiendas)                              |
| `VITE_AFFILIATE_FANATICAL_PROGRAM`           | ID del anunciante Fanatical en Awin                                        |
| `VITE_AFFILIATE_CASA_DEL_LIBRO_PROGRAM`      | ID del anunciante Casa del Libro en Awin                                   |
| `VITE_AFFILIATE_NEXTORY_PROGRAM`             | ID del programa de Nextory en Adtraction                                   |
| `VITE_AFFILIATE_NOSOLOROL_PROGRAM`           | ID del programa de NoSoloRol en Adtraction                                 |
| `VITE_AFFILIATE_DRIVETHRU_ID`                | ID de afiliado de DriveThru (DMsGuild, DriveThruRPG y Pathfinder Infinite) |

En el despliegue se leen de los secretos del repositorio con el mismo
nombre sin el prefijo `VITE_`. En local se pueden poner en `.env`.

Los enlaces de Adtraction y Awin llevan además un identificador de clic
con la sección y la ficha (`libros:2024/PHB`, `novelas:<slug>`): `epi` en
Adtraction y `clickref2` en Awin (no `clickref`, que llega a la tienda).
Nunca lleva datos del visitante. Las ventas que devuelven sus APIs traen
ese identificador, y así se sabe qué ficha genera cada comisión. Las demás
tiendas no lo admiten y no cambian.

## Vigilancia de novedades

Cada día a las 7:00 (hora de Madrid), un CronJob del clúster k3s de casa
(`apps/home/catalogo/release-watch.yaml` en el repo de infraestructura) lee la WPN (productos
de D&D con SKU, UPC y fechas), el RSS de noticias de D&D Beyond, el catálogo
de D&D de Juegos de la Mesa Redonda, los libros de D&D de Minotauro en Planeta
de Libros y las novedades de Google Books de las editoriales de las novelas y
los libros licenciados. Cruza cada elemento con `data/` (por ISBN, EAN, UPC,
SKU o enlace) y con la pasada anterior, y envía al chat privado de Telegram del
informe de Umami lo nuevo que no está en el catálogo o cuya fecha ha cambiado.
Sin novedades no envía nada, y la primera pasada solo guarda el estado (en un
fichero del nodo, con `--state`). No corre en GitHub Actions porque Juegos de la
Mesa Redonda (Cloudflare) y Planeta de Libros bloquean las IP de centros de
datos. Usa las variables `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` y
`GOOGLE_BOOKS_API_KEY` (clave de Google Cloud restringida a Books API; sin ella
se salta esa fuente). Con `just release-watch` se ve en la terminal todo lo que
no está en el catálogo, sin enviarlo.

## Analítica

El sitio publicado mide visitas con [Umami](https://umami.is/). El
script se añade en el build solo si
están definidas las variables `VITE_UMAMI_URL` y
`VITE_UMAMI_WEBSITE_ID`. En el despliegue se leen de los secretos
del repositorio `UMAMI_URL` y `UMAMI_WEBSITE_ID`. En desarrollo local
no se envía nada.

El día 1 de cada mes, la Action `umami-report.yml` consulta la API de
Umami y envía a un chat privado de Telegram el resumen del mes anterior:
visitantes, visitas y páginas vistas (con la variación respecto al mes
anterior), páginas más vistas, procedencia y clics en «comprar» por
tienda y por sección, y clics en cada enlace del menú principal. El repositorio es público, así que el informe
nunca se escribe en el registro de Actions ni se guarda como artefacto.
Usa los secretos `UMAMI_URL`, `UMAMI_WEBSITE_ID`, `UMAMI_USERNAME` y
`UMAMI_PASSWORD` (mejor un usuario de solo lectura), `TELEGRAM_BOT_TOKEN`
y `TELEGRAM_CHAT_ID`. Con `just umami-report` se ve el informe en la
terminal sin enviarlo, leyendo esas variables de `.env`.

Antes del informe, la misma Action importa a Umami las ventas aprobadas de
Adtraction y Awin de los últimos 120 días como eventos «venta», con la
comisión como ingreso (`revenue` y `currency`), la fecha de la venta, la
tienda y la sección y la ficha del identificador de clic. Llevan la
etiqueta `importado` y no se repiten: antes de enviar se leen en Umami las
ya importadas. Solo entran las aprobadas, porque una venta enviada no se
puede corregir. Usa además los secretos `ADTRACTION_API_TOKEN` (Account →
Settings → API en Adtraction), `AWIN_API_TOKEN` (token de ui.awin.com/awin-api),
`AFFILIATE_AWIN_PUBLISHER` y los `AFFILIATE_*_PROGRAM` de las tiendas de las
dos redes. Si falta el token de una red, se la salta. Con `just import-sales`
se ven en la terminal las ventas que se importarían, sin enviarlas.

Amazon no tiene API: su informe «Producto vinculado» se descarga a mano en
Associates Central (Informes → Descargar informes, con el intervalo de un
mes y en CSV) y se importa en local con
`just import-amazon <informe.csv> --month AAAA-MM` (`--dry-run` para ver lo
que enviaría). Cada ASIN del informe que esté en un enlace de Amazon del
catálogo va con su ficha. Con poco tráfico Amazon no desglosa y da una sola
fila (`Other`), que se importa como venta de Amazon sin ficha. El CSV tiene
datos de ventas: nunca se sube al repositorio.

Amazon apunta las devoluciones en el mes en que se devuelve el producto,
restadas de la comisión. Umami no guarda ingresos negativos, así que la
importación no las resta: importa la comisión de lo enviado y avisa de cada
devolución (fecha, ASIN e importe). La venta original se corrige a mano en la
base de datos de Umami, restando la comisión devuelta y una unidad. Por
ejemplo, para una devolución de 1,14 € de una venta de noviembre de 2026 sin
desglose:

```sql
BEGIN;
UPDATE revenue SET revenue = revenue - 1.14
  WHERE event_id IN (SELECT website_event_id FROM event_data
    WHERE data_key = 'transaccion' AND string_value = 'amazon:2026-11:Other');
UPDATE event_data SET number_value = number_value - 1.14
  WHERE data_key = 'revenue' AND website_event_id IN (SELECT website_event_id
    FROM event_data WHERE data_key = 'transaccion' AND string_value = 'amazon:2026-11:Other');
UPDATE event_data SET number_value = number_value - 1
  WHERE data_key = 'unidades' AND website_event_id IN (SELECT website_event_id
    FROM event_data WHERE data_key = 'transaccion' AND string_value = 'amazon:2026-11:Other');
COMMIT;
```

Si la venta original era de una sola unidad, la última sentencia no cambia
nada. En ese caso, y si se queda sin comisión, hay que borrar el evento.
