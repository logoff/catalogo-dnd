import { describe, it, expect } from 'vitest'
import { absoluteImageUrlFor, hostedImageUrl, isHostedImage } from './imageHosting'

const IMAGES = 'https://img.catalogodnd.es'
const SITE = 'https://catalogodnd.es'

describe('imágenes servidas desde el dominio de imágenes', () => {
  it('reconoce las carpetas de las fichas y deja fuera las del sitio', () => {
    expect(isHostedImage('/images/novels/forgotten-realms/x/cover.webp')).toBe(true)
    expect(isHostedImage('images/products/2014/phb/pub0_img0.webp')).toBe(true)
    expect(isHostedImage('/images/previews/novels/x.jpg')).toBe(true)
    expect(isHostedImage('/images/logo.svg')).toBe(false)
    expect(isHostedImage('/images/platforms/steam.svg')).toBe(false)
    expect(isHostedImage('/images/novelsx/a.webp')).toBe(false)
  })

  it('con dominio, las imágenes de fichas salen de él con la misma ruta', () => {
    expect(hostedImageUrl('/images/comics/idw/a.webp', IMAGES)).toBe(
      'https://img.catalogodnd.es/images/comics/idw/a.webp'
    )
    expect(hostedImageUrl('images/rol/a.webp', `${IMAGES}/`)).toBe(
      'https://img.catalogodnd.es/images/rol/a.webp'
    )
  })

  it('sin dominio, las del sitio o las externas no se tocan', () => {
    expect(hostedImageUrl('/images/comics/idw/a.webp', undefined)).toBeUndefined()
    expect(hostedImageUrl('/images/og.png', IMAGES)).toBeUndefined()
    expect(hostedImageUrl('https://example.com/a.jpg', IMAGES)).toBeUndefined()
  })

  it('la URL absoluta usa el dominio de imágenes, el del sitio o la externa', () => {
    expect(absoluteImageUrlFor('/images/screen/a/poster-es.webp', SITE, IMAGES)).toBe(
      'https://img.catalogodnd.es/images/screen/a/poster-es.webp'
    )
    expect(absoluteImageUrlFor('/images/screen/a/poster-es.webp', SITE, undefined)).toBe(
      'https://catalogodnd.es/images/screen/a/poster-es.webp'
    )
    expect(absoluteImageUrlFor('/images/og.png', SITE, IMAGES)).toBe(
      'https://catalogodnd.es/images/og.png'
    )
    expect(absoluteImageUrlFor('https://example.com/a.jpg', SITE, IMAGES)).toBe(
      'https://example.com/a.jpg'
    )
  })

  it('las carpetas de fichas existen en public/images', () => {
    const files = Object.keys(import.meta.glob('/public/images/*/**/*.{webp,jpg,png}'))
    for (const folder of [
      'products',
      'videogames',
      'merchandising',
      'novels',
      'comics',
      'rol',
      'screen',
    ]) {
      expect(files.some((f) => f.startsWith(`/public/images/${folder}/`))).toBe(true)
    }
  })
})
