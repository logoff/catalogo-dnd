import type { ProductWithMeta } from '@/types'

// Las portadas de los libros son WebP y llevan al lado su miniatura <nombre>-thumb.webp
export function productThumbnailOf(image: string): string {
  return image.replace(/^(\/images\/products\/.+)\.webp$/, '$1-thumb.webp')
}

// Miniatura de la primera portada de un producto, para tarjetas, listas y el buscador
export function productThumbnail(product: ProductWithMeta): string | null {
  const image = product.publications[0]?.images?.[0]
  return image ? productThumbnailOf(image) : null
}
