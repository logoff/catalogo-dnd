import type { ProductWithMeta } from '@/types'

// Primera portada de un producto, para tarjetas, listas y el buscador. Los libros no llevan
// miniatura aparte: Cloudflare Pages limita los ficheros de cada despliegue
export function productCover(product: ProductWithMeta): string | null {
  return product.publications[0]?.images?.[0] ?? null
}
