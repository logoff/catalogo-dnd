import { readdirSync } from 'fs'
import { join, relative, sep } from 'path'
import HOSTED_IMAGE_FOLDERS from '../src/utils/hosted-image-folders.json' with { type: 'json' }

// Cloudflare Pages rechaza más de 20.000 ficheros por despliegue en el plan gratuito; el build
// avisa antes, con margen para un lote de fichas
export const PAGES_FILE_LIMIT = 18_000

export { HOSTED_IMAGE_FOLDERS }

// ¿Es una imagen de ficha, que en producción se sirve desde R2 y no va a Pages? (ruta relativa a dist)
export function isHostedFile(relativePath) {
  const path = relativePath.split(sep).join('/')
  return HOSTED_IMAGE_FOLDERS.some((folder) => path.startsWith(`images/${folder}/`))
}

// Ficheros que se enviarían a Pages: todo dist menos las imágenes de fichas
export function pagesFiles(relativePaths) {
  return relativePaths.filter((path) => !isHostedFile(path))
}

export function checkFileCount(count, limit = PAGES_FILE_LIMIT) {
  return count > limit
    ? `dist tiene ${count.toLocaleString('es-ES')} ficheros para Pages y el umbral es ${limit.toLocaleString('es-ES')} (el límite de Cloudflare Pages es 20.000). Sirve más ficheros desde R2 o reduce los que genera el build.`
    : null
}

export function listFiles(dir) {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)))
}
