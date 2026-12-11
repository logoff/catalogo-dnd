import { describe, expect, it } from 'vitest'
import { getAllProducts } from '@/services/dataLoader'

// Solo las rutas: los módulos no se cargan
const files = new Set(
  Object.keys(import.meta.glob('/public/images/products/**/*')).map((path) =>
    path.replace(/^\/public/, '')
  )
)

describe('portadas de los libros', () => {
  it('son WebP locales', () => {
    const problems = getAllProducts()
      .flatMap((product) =>
        product.publications.flatMap((publication) => [
          ...(publication.images ?? []),
          ...(publication.sub_publications ?? []).flatMap((sub) => sub.images ?? []),
        ])
      )
      .filter((image) => image.startsWith('/images/products/'))
      .flatMap((image) => [
        ...(image.endsWith('.webp') ? [] : [`${image}: no es WebP`]),
        ...(files.has(image) ? [] : [`falta ${image}`]),
      ])
    expect(problems).toEqual([])
  })
})
