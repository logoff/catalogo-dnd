import { afterEach, describe, it, expect, vi } from 'vitest'

// constants.ts lee VITE_IMAGES_URL al cargarse: cada caso carga los módulos de nuevo
afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

describe('URL de las imágenes según el entorno', () => {
  it('en producción, las imágenes de fichas y sus datos estructurados salen del dominio de imágenes', async () => {
    vi.stubEnv('VITE_IMAGES_URL', 'https://img.catalogodnd.es')
    const { imageUrl, absoluteImageUrl } = await import('./constants')
    const { videoObject } = await import('./youtube')

    expect(imageUrl('/images/novels/forgotten-realms/a/cover.webp')).toBe(
      'https://img.catalogodnd.es/images/novels/forgotten-realms/a/cover.webp'
    )
    expect(absoluteImageUrl('/images/og.png')).toBe('https://catalogodnd.es/images/og.png')
    expect(imageUrl('/images/platforms/steam.svg')).toBe('/images/platforms/steam.svg')
    expect(
      videoObject(
        {
          youtube: 'abc',
          title: 'Tráiler',
          channel: 'Larian',
          thumbnail: '/images/videogames/bg3/video-abc.jpg',
          date: '2023-08-03',
        },
        'Vídeo'
      ).thumbnailUrl
    ).toBe('https://img.catalogodnd.es/images/videogames/bg3/video-abc.jpg')
  })

  it('en local, todo sale del propio sitio', async () => {
    vi.stubEnv('VITE_IMAGES_URL', '')
    const { imageUrl, absoluteImageUrl } = await import('./constants')
    expect(imageUrl('/images/novels/a/cover.webp')).toBe('/images/novels/a/cover.webp')
    expect(absoluteImageUrl('/images/novels/a/cover.webp')).toBe(
      'https://catalogodnd.es/images/novels/a/cover.webp'
    )
    expect(imageUrl('https://example.com/a.jpg')).toBe('https://example.com/a.jpg')
  })
})
