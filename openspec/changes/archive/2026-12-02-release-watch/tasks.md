# Tasks

## 1. Lógica común

- [x] 1.1 Índice del catálogo desde `data/`: ISBN y EAN de 13 dígitos, SKU (`item_code`), URLs de la WPN, de Juegos de la Mesa Redonda y de Planeta, con la fecha de cada edición
- [x] 1.2 Cruce de un elemento con el índice: «ya lo tenemos», «fecha distinta» (con las dos fechas) o «no está»; las noticias no se cruzan
- [x] 1.3 Comparación con la pasada anterior: nuevos y con fecha cambiada, primera pasada sin avisar
- [x] 1.4 Formato del mensaje de Telegram (HTML, agrupado por fuente, como mucho unos 30 elementos y «y N más», fuentes fallidas)
- [x] 1.5 Tests de 1.1 a 1.4

## 2. Fuentes

- [x] 2.1 WPN: listado de D&D y fichas nuevas (SKU, UPC, fecha de salida y acceso anticipado), con HTML de ejemplo en los tests
- [x] 2.2 D&D Beyond: RSS de noticias
- [x] 2.3 Juegos de la Mesa Redonda: búsquedas paginadas y EAN de la URL
- [x] 2.4 Planeta de Libros: colección D&D Dragonlance, autores (Salvatore, Weis y Hickman) y buscador; ISBN y fecha solo de los libros nuevos; filtro de lo que no es de D&D
- [x] 2.5 Google Books: consultas fijas por novedad, filtro por editorial de la lista y por título de D&D, y salto con aviso si falta `GOOGLE_BOOKS_API_KEY`
- [x] 2.6 Cada fuente aislada: un fallo o un cambio de formato la marca como fallida sin parar el resto

## 3. Ejecución y aviso

- [x] 3.1 Script principal: lee el estado, recorre las fuentes, cruza, compara, guarda el estado y envía (o, en modo de prueba, imprime)
- [x] 3.2 Receta `just release-watch` que muestra el informe sin enviarlo
- [x] 3.3 ~~Workflow diario a las 6:00 UTC~~ (sustituido por el CronJob de casa, 3.5) con `workflow_dispatch`, caché del estado (`release-watch-<run_id>` y `restore-keys`), los secretos de Telegram y `GOOGLE_BOOKS_API_KEY`; sin el informe en el registro
- [x] 3.5 CronJob diario en el k3s de casa (`apps/home/catalogo/` en `k3s-logoff.cat`) con el Secret cifrado y el estado en rpi5; quitar el workflow de Actions
- [x] 3.4 Documentarlo en el README y en el CLAUDE.md (comandos y arquitectura)

## 4. Comprobación

- [x] 4.1 Pasada en local contra las webs reales: revisar que salen los productos esperados de cada fuente (la reedición de «Redención» de Minotauro y la de 2027 de «Rise of the King» deben salir como «no está» si siguen sin estar en el catálogo)
- [x] 4.2 `just check` en verde
- [x] 4.3 Tras desplegar, lanzar el CronJob a mano dos veces: la primera solo guarda el estado y la segunda no envía nada si no hay cambios
