# Design

## Context

Ver proposal.md (Why). Lo comprobado el 2026-12-02 al explorar:

- **WPN**: `wpn.wizards.com/en/products?type=dungeons-and-dragons` es Nuxt con
  Contentful y trae los datos en el HTML (`window.__NUXT__`), sin llamadas a API. El
  listado enlaza unas ocho fichas de D&D (`/products/<slug>`), y cada ficha lleva
  «Release Date», el acceso anticipado en tiendas, `SKU`, el UPC y la fecha en ISO.
  Ya hay 65 fichas del catálogo con `wpn_url`.
- **D&D Beyond**: `https://www.dndbeyond.com/posts.rss` es RSS válido, con título,
  fecha y enlace.
- **Juegos de la Mesa Redonda**: `buscar?controller=search&s=<consulta>&page=N` es
  HTML de servidor. Las URLs de producto acaban en el EAN y las existencias están en
  el JSON-LD de cada ficha. Con «dungeons dragons», «dungeons and dragons» y «d&d»
  salen unos 137 productos.
- **Planeta de Libros**: las páginas de colección (`/coleccion-d-d-dragonlance/DRAGONLANC`),
  de autor (`/autor/r-a-salvatore/000003645`, Weis y Hickman) y el buscador
  (`/buscar?textoBuscador=`) son HTML de servidor, con enlaces
  `/libro-<slug>/<id>`. El ISBN solo está en la ficha. Nuestras fichas casi nunca
  enlazan a Planeta, así que el cruce va por ISBN.
- **Google Books** (`/books/v1/volumes`, con `GOOGLE_BOOKS_API_KEY`): sin clave la
  cuota anónima compartida está agotada. Con clave, `q="dungeons & dragons"` y
  `q=inpublisher:minotauro` con `orderBy=newest` sacan novedades reales (la reedición
  de «Rise of the King» de 2027, otro ISBN de «Redención»), pero con mucho ruido: LitRPG,
  autoedición y libros de Minotauro que no son de D&D. `intitle:` e `inpublisher:"Random
House Worlds"` combinados con D&D no devuelven nada.
- Ya existen patrones a reutilizar: `umami-report.yml` (Action con Telegram al chat
  privado, sin datos en el registro), `check-videos` y `check-scores` (avisos sin
  bloquear) y la publicación de novedades (la primera pasada no publica).

## Goals / Non-Goals

**Goals:**

- Adaptadores independientes por fuente con una salida común, fáciles de añadir
  (Steam, por ejemplo) sin tocar el resto.
- Lógica pura y con tests para el cruce con el catálogo, la comparación con la pasada
  anterior y el formato del mensaje.

**Non-Goals:**

- Crear o editar fichas, abrir issues o publicar en el canal público.
- Leer fuentes que necesiten JavaScript, claves o resolver un captcha.

## Decisions

- **Dónde corre (cambiado al implementar, 2026-12-02)**: la primera ejecución en GitHub
  Actions recibió un 403 de Juegos de la Mesa Redonda (Cloudflare) y un corte de conexión de
  Planeta: bloquean las IP de centros de datos. Corre como CronJob en el clúster k3s de casa
  (`apps/home/catalogo/release-watch.yaml` en `k3s-logoff.cat`), con IP doméstica: clona el
  repo público (solo `scripts` y `data`), corre el script con `--state` en un `hostPath` de
  rpi5 y lee los secretos de un Secret cifrado con sops. _Alternativas:_ runner propio de
  Actions (arriesgado en un repo público) o repartir las fuentes entre Actions y casa (dos
  avisos y dos estados).
- **Estado de la pasada anterior en la caché de Actions** (descartado al pasar a casa; queda
  como referencia), con una clave que cambia
  en cada pasada (`release-watch-<run_id>`) y `restore-keys: release-watch-` para
  recuperar la última. _Alternativas:_ subirlo al repositorio dispararía un despliegue
  cada día y ensuciaría el historial; un artefacto caduca y no se recupera fácil
  entre ejecuciones. Si la caché se pierde (7 días sin uso), la siguiente pasada solo
  guarda el estado, sin avisar.
- **Índice del catálogo leyendo `data/` en cada pasada**: todos los ISBN y EAN
  (13 dígitos), los SKU de las fichas (`item_code`), las URLs de la WPN, de Juegos de
  la Mesa Redonda y de Planeta, y la fecha de cada edición. Es lo mismo que ya hacen
  `affiliate-coverage` y la importación de Amazon. _Alternativa:_ un índice
  precalculado en el build, que no compensa para unos pocos miles de ficheros.
- **WPN**: del HTML se sacan los enlaces `/products/<slug>` y de cada ficha nueva, el
  SKU, el UPC y las fechas, buscando con expresiones regulares en el texto. Así no hay
  que reconstruir el payload de Nuxt, que está deduplicado con referencias. Si no
  salen ni slugs ni fechas, la fuente cuenta como fallida (señal de que ha cambiado el
  formato).
- **Planeta**: se recogen los `/libro-<slug>/<id>` de las páginas configuradas, y solo
  de los identificadores que no estaban en el estado se pide la ficha para leer el
  ISBN y la fecha. Las páginas que se vigilan están en una lista del propio script.
- **Google Books**: pocas consultas fijas (`"dungeons & dragons"`,
  `inpublisher:minotauro`, `dragonlance`, `"forgotten realms"`) ordenadas por novedad,
  con 40 resultados como mucho cada una. Se queda lo que cumpla las dos condiciones:
  editorial de una lista (Random House Worlds, Random House, Del Rey, Penguin, Harper
  Voyager, HarperCollins, Titan Books, Ten Speed Press, Minotauro, Timun Mas, DK) y
  título o subtítulo con «Dungeons & Dragons», «D&D», Dragonlance, Forgotten Realms,
  Reinos Olvidados o el título de una novela o serie del catálogo. _Alternativa:_
  confiar solo en la editorial, que en Minotauro trae medio catálogo de fantasía.
- **Google Books no es estable (visto al desplegar, 2026-12-02)**: cuatro llamadas seguidas
  dieron entre 8 y 11 libros, la mitad solo una vez, y casi todos antiguos. De esa fuente solo
  se avisa de libros con fecha de los últimos 90 días o futura; el resto se guarda en el estado
  sin avisar. _Alternativa:_ exigir que un libro aparezca varios días seguidos antes de avisar,
  que retrasa las novedades y sigue colando el fondo de catálogo.
- **Mensaje**: HTML de Telegram como el informe de Umami, agrupado por fuente, con
  como mucho unos 30 elementos (con «y N más» si hay más) para no pasar del límite de
  4096 caracteres.
- **Horario**: cron diario a las 6:00 UTC, después del despliegue diario de las
  4:00, aunque no depende de él. Con `workflow_dispatch` para lanzarlo a mano.
- **Fallos**: cada adaptador va en su propio try/catch. La tarea solo falla (en rojo)
  si fallan todas las fuentes o el envío a Telegram.

## Risks / Trade-offs

- [Cambio de formato en una web] → El adaptador falla de forma visible en el informe
  y en el registro, sin tumbar el resto. Los tests usan HTML de ejemplo guardado.
- [Bloqueo de las IP de Actions] → Una pasada al día con pocas peticiones; si una web
  bloquea, se ve como fuente fallida y se decide entonces (por ejemplo, correrlo en el
  homelab).
- [Falsos «no está»] → Elementos de la WPN sin SKU ni UPC solo se pueden cruzar por
  URL o título; se marcan «no está» y el aviso puede sobrar. Se acepta: es mejor un
  aviso de más que uno de menos, y solo se repite si cambia algo.
- [El buscador de Planeta trae libros que no son de D&D (Warhammer, Navidad)] → Se
  filtra por colección, autor o palabras de D&D en el título o el slug; lo dudoso se
  avisa igualmente.
