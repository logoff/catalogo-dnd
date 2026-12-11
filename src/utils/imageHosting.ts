// Dónde se sirven las imágenes de las fichas. Sin dependencias de Vite; los scripts de Node
// (vistas previas y recuento de dist) leen la misma lista de carpetas del JSON
import hostedImageFolders from './hosted-image-folders.json'

// Carpetas de public/images/ que en producción se sirven desde el dominio de imágenes (R2). Las
// imágenes del propio sitio (logo, og.png, sin-portada.svg, platforms/) se quedan en Pages
export const HOSTED_IMAGE_FOLDERS: readonly string[] = hostedImageFolders

const isExternal = (path: string) => path.startsWith('http://') || path.startsWith('https://')

// Ruta con la barra inicial: las fichas guardan «/images/…», pero algunas rutas llegan sin ella
const withSlash = (path: string) => (path.startsWith('/') ? path : `/${path}`)

export function isHostedImage(path: string): boolean {
  const normalized = withSlash(path)
  return HOSTED_IMAGE_FOLDERS.some((folder) => normalized.startsWith(`/images/${folder}/`))
}

// URL de la imagen en el dominio de imágenes, o undefined si no se sirve desde allí (sin dominio
// configurado, imagen del sitio o URL externa)
export function hostedImageUrl(path: string, imagesUrl: string | undefined): string | undefined {
  if (!imagesUrl || isExternal(path) || !isHostedImage(path)) return undefined
  return `${imagesUrl.replace(/\/+$/, '')}${withSlash(path)}`
}

// URL absoluta de una imagen para og:image, JSON-LD y redes
export function absoluteImageUrlFor(
  path: string,
  siteUrl: string,
  imagesUrl: string | undefined
): string {
  if (isExternal(path)) return path
  return hostedImageUrl(path, imagesUrl) ?? `${siteUrl}${withSlash(path)}`
}
