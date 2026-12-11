import { describe, it, expect } from 'vitest'
import { checkFileCount, isHostedFile, pagesFiles, PAGES_FILE_LIMIT } from './dist-files.mjs'

describe('ficheros que van a Pages', () => {
  it('no cuenta las imágenes de fichas, que se sirven desde R2', () => {
    const files = [
      'index.html',
      'novela/a.html',
      'assets/index-abc.js',
      'images/logo.svg',
      'images/platforms/steam.svg',
      'images/novels/a/cover.webp',
      'images/previews/2014/phb/x.jpg',
      'images/products/2014/phb/pub0_img0.webp',
    ]
    expect(pagesFiles(files)).toEqual([
      'index.html',
      'novela/a.html',
      'assets/index-abc.js',
      'images/logo.svg',
      'images/platforms/steam.svg',
    ])
    expect(isHostedFile('images/novelsx/a.webp')).toBe(false)
  })

  it('falla solo por encima del umbral, con el número y el umbral', () => {
    expect(PAGES_FILE_LIMIT).toBe(18_000)
    expect(checkFileCount(17_999)).toBeNull()
    expect(checkFileCount(18_000)).toBeNull()
    const problem = checkFileCount(18_001)
    expect(problem).toContain('18.001')
    expect(problem).toContain('18.000')
  })
})
