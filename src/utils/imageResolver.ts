import { imageUrl } from './constants'

/**
 * Resuelve la URL de una imagen para <img>: las URL externas no cambian, las de las fichas salen
 * del dominio de imágenes si está configurado y el resto, del propio sitio con su base path.
 */
export function resolveImageSrc(src: string): string {
  return imageUrl(src)
}
