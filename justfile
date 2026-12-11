# Catálogo D&D 5E - Comandos comunes

# Versión del proyecto (extraída de package.json)
version := `node -p "require('./package.json').version"`
image_name := "catalogo-dnd:" + version

# Mostrar ayuda
default:
    @just --list

# === Desarrollo local ===

# Instalar dependencias
install:
    npm install

# Iniciar servidor de desarrollo (instala dependencias si es necesario)
dev: install
    npm run dev

# Iniciar servidor de desarrollo (accesible desde red local)
dev-host: install
    npm run dev -- --host

# === Build y verificación ===

# Construir el sitio para producción
build: install
    npm run build

# Previsualizar build de producción
preview: build
    npm run preview

# Verificar tipos TypeScript
typecheck: install
    npx tsc --noEmit

# Ejecutar tests
test: install
    npm run test

# Ejecutar tests en modo watch
test-watch: install
    npm run test:watch

# Linter (ESLint)
lint: install
    npm run lint

# Corregir errores de linter automáticamente
lint-fix: install
    npm run lint:fix

# Verificar formato (Prettier)
format-check: install
    npm run format:check

# Formatear código (Prettier)
format: install
    npm run format

# Ejecutar todas las verificaciones (lint, format, typecheck, test)
check: lint format-check typecheck test

# === Docker ===

# Construir imagen Docker
docker-build:
    docker image build \
        -t {{ image_name }} \
        .

# Ejecutar servidor de desarrollo con Docker (construye imagen si es necesario)
# El volumen anónimo en /app/node_modules evita que el node_modules del host (con binarios
# nativos de otro sistema) tape el de la imagen
docker-run: docker-build
    docker container run \
        -it \
        --rm \
        -p 5173:5173 \
        -v $(pwd):/app \
        -v /app/node_modules \
        {{ image_name }}

# Ejecutar en background
docker-run-detached: docker-build
    docker container run \
        -d \
        -p 5173:5173 \
        -v $(pwd):/app \
        -v /app/node_modules \
        --name catalogo-dnd \
        {{ image_name }}

# Parar contenedor Docker
docker-stop:
    docker container stop catalogo-dnd \
    && docker container rm catalogo-dnd

# === Despliegue ===

# Lanzar deploy a Cloudflare Pages (via GitHub Actions)
deploy:
    gh workflow run deploy.yml
    @echo "Deploy iniciado. Ver progreso en: https://github.com/logoff/catalogo-dnd/actions"

# Avisar a los buscadores de IndexNow (Bing...) de todas las URLs del sitemap publicado
indexnow:
    node scripts/indexnow.mjs

# Listar las novedades de 2024 a vigilar (sin fecha, fechas futuras, sin castellano)
novedades:
    node scripts/novedades.mjs

# Descargar las miniaturas que falten de los vídeos de los videojuegos
video-thumbnails:
    node scripts/download-video-thumbnails.mjs

# Listar las fichas sin enlace a las tiendas de afiliados aceptadas
affiliate-coverage:
    node scripts/affiliate-coverage.mjs

# Listar las fichas sin portada (excepciones con su motivo en data/cover-exceptions.json)
covers-coverage:
    node scripts/covers-coverage.mjs

# Comprobar que los vídeos de los videojuegos siguen disponibles en YouTube (solo avisa)
check-videos:
    node scripts/check-videos.mjs

# Comprobar que los enlaces de las reseñas de los libros siguen vivos (solo avisa)
check-reviews:
    node scripts/check-reviews.mjs

# Ver qué se publicaría en Telegram y Bluesky con el build de dist/ frente al feed publicado
# (--previous <feed.json> para comparar con otro)
publish-releases-dry *args:
    node scripts/publish-releases.mjs --dry-run {{args}}

# Ver las novedades de D&D por revisar de todas las fuentes, sin enviarlas a Telegram
release-watch:
    node --env-file-if-exists=.env scripts/run-release-watch.mjs --dry-run

# Comprobar que las notas de Metacritic y OpenCritic siguen al día (solo avisa)
check-scores:
    node scripts/check-scores.mjs

# Ver en la terminal el informe de Umami del mes anterior sin enviarlo (--month AAAA-MM para otro)
umami-report *args:
    node --env-file-if-exists=.env scripts/send-umami-report.mjs --dry-run {{args}}

# Ver en la terminal las ventas de Adtraction y Awin que se importarían a Umami, sin enviarlas
import-sales:
    node --env-file-if-exists=.env scripts/import-affiliate-sales.mjs --dry-run

# Importar a Umami el informe «Producto vinculado» de Amazon de un mes (CSV descargado a mano;
# --dry-run para ver lo que enviaría): just import-amazon <csv> --month AAAA-MM
import-amazon *args:
    node --env-file-if-exists=.env scripts/import-amazon-sales.mjs {{args}}

# Listar los libros publicados que aún no tienen reseñas
reviews-coverage:
    node scripts/reviews-coverage.mjs

# Descargar capturas oficiales de un videojuego: just screenshots <slug> --steam | --source <página> <url>...
screenshots slug +args:
    node scripts/download-screenshots.mjs {{slug}} {{args}}

# Descargar portadas de un cómic: just comic-covers <slug> <número|isbn|tomo-n|castellano-n>=<url>... [--source <url>] | --collection <id> <url>
comic-covers +args:
    node scripts/download-comic-covers.mjs {{args}}

# Convertir a WebP con miniatura las portadas de los libros que aún sean PNG o JPG: just product-images [--dry-run]
product-images *args:
    node scripts/product-images-webp.mjs {{args}}

# Descargar portadas de una novela: just novel-covers <slug> <isbn>=<url>... | <slug> --openlibrary | --series <id> <isbn>=<url>... | --anthology <id> <clave>=<url>...
novel-covers +args:
    node scripts/download-novel-covers.mjs {{args}}

# Descargar carteles de una película o serie: just screen-posters <slug> --source <página> <idioma>=<url>...
screen-posters slug +args:
    node scripts/download-screen-posters.mjs {{slug}} {{args}}

# Lista los huecos de la sección de reglas: temas sin respuesta, perfiles y términos que faltan
rules-coverage:
    node scripts/rules-coverage.mjs

