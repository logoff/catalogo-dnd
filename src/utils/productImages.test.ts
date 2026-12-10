import { describe, expect, it } from 'vitest'
import { getAllProducts } from '@/services/dataLoader'
import { productThumbnailOf } from './productImages'

const files = new Set(
  Object.keys(import.meta.glob('/public/images/products/**/*')).map((path) =>
    path.replace(/^\/public/, '')
  )
)
const publicFile = (path: string) => files.has(path)

describe('portadas de los libros', () => {
  const images = getAllProducts().flatMap((product) =>
    product.publications.flatMap((publication) => [
      ...(publication.images ?? []),
      ...(publication.sub_publications ?? []).flatMap((sub) => sub.images ?? []),
    ])
  )

  it('son WebP locales con su miniatura', () => {
    const problems = images
      .filter((image) => image.startsWith('/images/products/'))
      .flatMap((image) => [
        ...(image.endsWith('.webp') ? [] : [`${image}: no es WebP`]),
        ...(publicFile(image) ? [] : [`falta ${image}`]),
        ...(publicFile(productThumbnailOf(image)) ? [] : [`falta ${productThumbnailOf(image)}`]),
      ])
    expect(problems).toEqual([])
  })

  it('la miniatura solo cambia las portadas locales', () => {
    expect(productThumbnailOf('/images/products/2024/phb/pub0_img0.webp')).toBe(
      '/images/products/2024/phb/pub0_img0-thumb.webp'
    )
    expect(productThumbnailOf('/images/sin-portada.svg')).toBe('/images/sin-portada.svg')
  })
})
