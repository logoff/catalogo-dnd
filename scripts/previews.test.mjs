import { describe, it, expect } from 'vitest'
import { localImageFile, needsPreview, previewPathFor, sourceImagePath } from './previews.mjs'

const urls = { siteUrl: 'https://catalogodnd.es', imagesUrl: 'https://img.catalogodnd.es' }

describe('vistas previas og:image', () => {
  it('reconoce las imágenes de fichas en el sitio y en el dominio de imágenes', () => {
    expect(sourceImagePath('https://img.catalogodnd.es/images/novels/a/cover.webp', urls)).toBe(
      '/images/novels/a/cover.webp'
    )
    expect(sourceImagePath('https://catalogodnd.es/images/products/2014/phb/x.webp', urls)).toBe(
      '/images/products/2014/phb/x.webp'
    )
  })

  it('deja fuera la imagen genérica, las externas y las propias vistas previas', () => {
    expect(sourceImagePath('https://catalogodnd.es/images/og.png', urls)).toBeNull()
    expect(sourceImagePath('https://example.com/images/novels/a.webp', urls)).toBeNull()
    expect(sourceImagePath('https://img.catalogodnd.es/images/previews/a.jpg', urls)).toBeNull()
  })

  it('guarda las de los libros en la raíz de previews y las demás en su carpeta', () => {
    expect(previewPathFor('/images/products/2014/phb/pub0_img0.webp')).toBe(
      '/images/previews/2014/phb/pub0_img0.jpg'
    )
    expect(previewPathFor('/images/comics/idw/a/cover.png')).toBe(
      '/images/previews/comics/idw/a/cover.jpg'
    )
  })

  it('solo rehace las que faltan o cuya portada ha cambiado', () => {
    expect(needsPreview({ exists: false, previousHash: 'a', currentHash: 'a' })).toBe(true)
    expect(needsPreview({ exists: true, previousHash: 'a', currentHash: 'a' })).toBe(false)
    expect(needsPreview({ exists: true, previousHash: 'a', currentHash: 'b' })).toBe(true)
    expect(needsPreview({ exists: true, previousHash: undefined, currentHash: 'b' })).toBe(true)
  })
})

describe('imagen local de og:image para las redes', () => {
  const dirs = { ...urls, distDir: '/r/dist', previewsDir: '/r/.previews' }
  it('las vistas previas se leen de .previews, vengan del sitio o del dominio de imágenes', () => {
    expect(localImageFile('https://img.catalogodnd.es/images/previews/novels/a.jpg', dirs)).toBe(
      '/r/.previews/novels/a.jpg'
    )
    expect(localImageFile('https://catalogodnd.es/images/previews/2014/phb/x.jpg', dirs)).toBe(
      '/r/.previews/2014/phb/x.jpg'
    )
  })

  it('las imágenes del sitio se leen de dist y las externas no se adjuntan', () => {
    expect(localImageFile('https://catalogodnd.es/images/og.png', dirs)).toBe(
      '/r/dist/images/og.png'
    )
    expect(localImageFile('https://example.com/a.jpg', dirs)).toBeUndefined()
    expect(localImageFile(undefined, dirs)).toBeUndefined()
  })
})
