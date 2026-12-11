import { createHash } from 'crypto'
import { readFileSync } from 'fs'
import HOSTED_IMAGE_FOLDERS from '../src/utils/hosted-image-folders.json' with { type: 'json' }

// Vistas previas og:image de las fichas: qué imagen la necesita, dónde se guarda y cuándo hay que
// rehacerla. Se generan en .previews/ (fuera de dist) y en producción se sirven desde R2

export { HOSTED_IMAGE_FOLDERS }

// Carpetas cuyas imágenes tienen vista previa. Las de los libros van en la raíz de previews/,
// como siempre, para que las URL ya compartidas en redes sigan valiendo
const PREVIEW_FOLDERS = HOSTED_IMAGE_FOLDERS.filter((folder) => folder !== 'previews')

// Ruta /images/… de una URL de og:image si es una imagen de ficha del sitio o del dominio de
// imágenes; null si es otra cosa (la imagen genérica del sitio, una URL externa…)
export function sourceImagePath(imageUrl, { siteUrl, imagesUrl }) {
  const base = [siteUrl, imagesUrl].filter(Boolean).find((url) => imageUrl.startsWith(`${url}/`))
  if (!base) return null
  const path = imageUrl.slice(base.length)
  return PREVIEW_FOLDERS.some((folder) => path.startsWith(`/images/${folder}/`)) ? path : null
}

// Ruta de la vista previa de una imagen de ficha: /images/previews/… en .jpg
export function previewPathFor(sourcePath) {
  return sourcePath
    .replace(/^\/images\/products\//, '/images/previews/')
    .replace(/^\/images\/(?!previews\/)/, '/images/previews/')
    .replace(/\.\w+$/, '.jpg')
}

export function contentHash(file) {
  return createHash('sha1').update(readFileSync(file)).digest('hex')
}

// Se rehace si no existe o si la portada de la que sale ha cambiado desde la última vez
export function needsPreview({ exists, previousHash, currentHash }) {
  return !exists || previousHash !== currentHash
}

// Fichero local de la imagen de og:image, para adjuntarla en las publicaciones en redes: las
// vistas previas están en .previews/ y el resto de imágenes del sitio, en dist/
export function localImageFile(imageUrl, { siteUrl, imagesUrl, distDir, previewsDir }) {
  const base = [imagesUrl, siteUrl].filter(Boolean).find((url) => imageUrl?.startsWith(`${url}/`))
  if (!base) return undefined
  const path = imageUrl.slice(base.length)
  if (path.startsWith('/images/previews/')) {
    return `${previewsDir}/${path.slice('/images/previews/'.length)}`
  }
  return base === siteUrl ? `${distDir}${path}` : undefined
}
