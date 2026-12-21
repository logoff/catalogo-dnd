import { describe, it, expect } from 'vitest'
import {
  ddbPosts,
  dndTitleMatcher,
  englishDate,
  gbooksVolumes,
  jmrProducts,
  loadGbooks,
  loadPlaneta,
  loadWpn,
  planetaBook,
  planetaLinks,
  spanishDate,
  visibleText,
  wpnProduct,
  wpnSlugs,
  isDndProduct,
  wpnNeedsFetch,
  WPN_SITEMAP as WPN_SITEMAP_URL,
} from './release-watch-sources.mjs'

// Fragmentos con la misma forma que las páginas reales (vistas el 2026-12-02); los textos son
// inventados
const WPN_SITEMAP = `<urlset>
  <url><loc>https://wpn.web-prod.tiamat-origin.cloud/en/products/arcana-unleashed</loc></url>
  <url><loc>https://wpn.web-prod.tiamat-origin.cloud/en/products/bloomburrow</loc></url>
  <url><loc>https://wpn.web-prod.tiamat-origin.cloud/en/products/arcana-unleashed</loc></url>
  <url><loc>https://wpn.web-prod.tiamat-origin.cloud/en/articles/una-noticia</loc></url></urlset>`

const WPN_PRODUCT = `<html><head><title>Dungeons &amp; Dragons®: Arcana Unleashed | WPN</title></head>
  <body><div>Release Date: Sep 15, 2026</div>
  <div>Local game store early access (US, Canada, Europe, Asia Pacific): September 1,
    2026</div>
  <script>window.__NUXT__=["Brand Tag | Dungeons & Dragons","dungeons-and-dragons","20 books per carton","D60310000","978 0 7869 7006 3",
  "1 95166 33484 4","D60330000","2026-09-15T00:00-07:00"]</script></body></html>`

const DDB_RSS = `<rss><channel><title>Posts</title>
  <item><title>Dungeons &amp; Dragons: World of Warcraft In-Store Product Delays</title>
  <link>http://www.dndbeyond.com/posts/2270-delays</link>
  <pubDate>Tue, 27 Oct 2026 22:15:15 Z</pubDate></item>
  <item><title><![CDATA[Otra noticia]]></title><link>http://www.dndbeyond.com/posts/2271-otra</link>
  <pubDate>no es una fecha</pubDate></item>
  <item><title>Q1 2027: Partnered Content Release Schedule</title>
  <link>http://www.dndbeyond.com/posts/2295-socios</link>
  <pubDate>Fri, 18 Dec 2026 17:00:00 Z</pubDate></item></channel></rss>`

const JMR_PAGE = `
  <a href="https://juegosdelamesaredonda.com/18597-dungeons-and-dragons-heroes-de-las-tierras-fronterizas-caja-de-inicio-5010996391728.html">x</a>
  <a href="https://juegosdelamesaredonda.com/18597-dungeons-and-dragons-heroes-de-las-tierras-fronterizas-caja-de-inicio-5010996391728.html">x</a>
  <a href="https://juegosdelamesaredonda.com/10232-the-red-cathedral-8436589621046.html">otro juego</a>`

const PLANETA_LIST = `
  <a href="https://www.planetadelibros.com/libro-la-saga-de-dhamon-n-0303-redencion/457107">a</a>
  <a href="https://www.planetadelibros.com/libro-la-saga-de-dhamon-n-0303-redencion/457107?soporte=1">b</a>
  <a href="/libro-warhammer-verminslayer/400000">c</a>`

const PLANETA_BOOK = `<html><head><title>La Saga de Dhamon nº 03/03 Redención - Jean Rabe | PlanetadeLibros</title></head>
  <body><h2>Ficha Técnica</h2><dl>
  <dt>Temática</dt><dd>Fantasía</dd>
  <dt>Publicación</dt><dd>11 noviembre 2026</dd>
  <dt>Colección</dt><dd>D&amp;D Dragonlance</dd>
  <dt>Editorial</dt><dd>Minotauro</dd>
  <dt>ISBN</dt><dd>978-84-450-2278-8</dd></dl></body></html>`

const response = (body, status = 200) => ({
  ok: status < 400,
  status,
  text: async () => body,
  body: { cancel() {} },
})

describe('fechas', () => {
  it('lee fechas en inglés y en castellano', () => {
    expect(englishDate('Sep 15, 2026')).toBe('2026-09-15')
    expect(englishDate('September 1, 2026')).toBe('2026-09-01')
    expect(spanishDate('11 noviembre 2026')).toBe('2026-11-11')
    expect(spanishDate('3 de marzo de 2027')).toBe('2027-03-03')
    expect(englishDate('pronto')).toBeUndefined()
  })
})

describe('texto visible', () => {
  it('quita scripts y estilos en mayúsculas o con espacios y no deja etiquetas', () => {
    const text = visibleText('<p>a</p><SCRIPT type="x">b</SCRIPT ><style>c</style><<b>d</b>>')
    expect(text).not.toMatch(/[<>]|b\n|c/)
    expect(text).toContain('a')
    expect(text).toContain('d')
  })
})

describe('WPN', () => {
  it('toma los productos del sitemap, sin repetir ni coger otras páginas', () => {
    expect(wpnSlugs(WPN_SITEMAP)).toEqual(['arcana-unleashed', 'bloomburrow'])
  })

  it('reconoce las fichas de D&D por su etiqueta de marca', () => {
    expect(isDndProduct(WPN_PRODUCT)).toBe(true)
    expect(isDndProduct('<script>["Brand Tag | Magic: The Gathering","magic"]</script>')).toBe(
      false
    )
  })

  it('solo devuelve las fichas de D&D', async () => {
    const pages = {
      [WPN_SITEMAP_URL]: WPN_SITEMAP,
      'https://wpn.wizards.com/en/products/arcana-unleashed': WPN_PRODUCT,
      'https://wpn.wizards.com/en/products/bloomburrow':
        '<script>["Brand Tag | Magic: The Gathering"]</script>',
    }
    const items = await loadWpn({ fetchImpl: async (url) => response(pages[url]), delay: 0 })
    expect(items.filter((item) => item.dnd !== false).map((item) => item.id)).toEqual([
      'arcana-unleashed',
    ])
    expect(items.find((item) => item.id === 'bloomburrow')).toMatchObject({ dnd: false })
  })

  it('lee título, fechas y códigos de la ficha', () => {
    expect(wpnProduct(WPN_PRODUCT, 'arcana-unleashed')).toEqual({
      fuente: 'wpn',
      id: 'arcana-unleashed',
      titulo: 'Dungeons & Dragons: Arcana Unleashed',
      url: 'https://wpn.wizards.com/en/products/arcana-unleashed',
      fecha: '2026-09-15',
      acceso: '2026-09-01',
      codigos: ['9780786970063', '195166334844', 'D60310000', 'D60330000'],
    })
  })

  it('no vuelve a pedir las fichas de otras marcas ni las de D&D ya publicadas', async () => {
    const today = new Date('2026-12-15')
    expect(wpnNeedsFetch(undefined, today)).toBe(true)
    expect(wpnNeedsFetch({ dnd: false }, today)).toBe(false)
    expect(wpnNeedsFetch({ fecha: '2020-10-20' }, today)).toBe(false)
    expect(wpnNeedsFetch({ fecha: '2027-01-16' }, today)).toBe(true)
    expect(wpnNeedsFetch({ fecha: null }, today)).toBe(true)
    const asked = []
    const known = {
      'wpn:arcana-unleashed': {
        titulo: 'Arcana Unleashed',
        url: 'u',
        fecha: '2026-09-15',
        codigos: [],
      },
      'wpn:bloomburrow': { titulo: 'bloomburrow', url: 'u', fecha: null, codigos: [], dnd: false },
    }
    const items = await loadWpn({
      fetchImpl: async (url) => (asked.push(url), response(WPN_SITEMAP)),
      known,
      today,
      delay: 0,
    })
    expect(asked).toEqual([WPN_SITEMAP_URL])
    expect(items).toHaveLength(2)
  })

  it('falla si la página cambia y ya no lista productos', async () => {
    await expect(loadWpn({ fetchImpl: async () => response('<html></html>') })).rejects.toThrow(
      '¿ha cambiado la página?'
    )
  })
})

describe('D&D Beyond', () => {
  it('lee título, enlace y fecha de cada entrada, sin las del contenido de socios', () => {
    expect(ddbPosts(DDB_RSS)).toEqual([
      {
        fuente: 'ddb',
        id: 'http://www.dndbeyond.com/posts/2270-delays',
        titulo: 'Dungeons & Dragons: World of Warcraft In-Store Product Delays',
        url: 'http://www.dndbeyond.com/posts/2270-delays',
        fecha: '2026-10-27',
      },
      {
        fuente: 'ddb',
        id: 'http://www.dndbeyond.com/posts/2271-otra',
        titulo: 'Otra noticia',
        url: 'http://www.dndbeyond.com/posts/2271-otra',
        fecha: undefined,
      },
    ])
  })
})

describe('Juegos de la Mesa Redonda', () => {
  it('saca el EAN de la URL y deja fuera lo que no es de D&D', () => {
    expect(jmrProducts(JMR_PAGE)).toEqual([
      {
        fuente: 'jmr',
        id: '5010996391728',
        titulo: 'Dungeons and dragons heroes de las tierras fronterizas caja de inicio',
        url: 'https://juegosdelamesaredonda.com/18597-dungeons-and-dragons-heroes-de-las-tierras-fronterizas-caja-de-inicio-5010996391728.html',
        codigos: ['5010996391728'],
      },
    ])
  })
})

describe('Planeta de Libros', () => {
  it('recoge las fichas enlazadas sin repetir', () => {
    expect(planetaLinks(PLANETA_LIST).map((l) => l.id)).toEqual(['457107', '400000'])
  })

  it('lee la ficha técnica y sabe si es de D&D', () => {
    const link = { id: '457107', url: 'https://www.planetadelibros.com/libro-x/457107' }
    expect(planetaBook(PLANETA_BOOK, link)).toEqual({
      fuente: 'planeta',
      id: '457107',
      titulo: 'La Saga de Dhamon nº 03/03 Redención',
      url: link.url,
      fecha: '2026-11-11',
      codigos: ['9788445022788'],
      dnd: true,
    })
    const other = PLANETA_BOOK.replace('D&amp;D Dragonlance', 'Biblioteca Fantasía').replace(
      'Dhamon',
      'Gotrek'
    )
    expect(planetaBook(other, { id: '1', url: 'https://x/libro-gotrek/1' }).dnd).toBe(false)
  })

  it('no vuelve a pedir las fichas que ya conoce', async () => {
    const requested = []
    const fetchImpl = async (url) => {
      requested.push(url)
      return response(url.includes('/libro-') ? PLANETA_BOOK : PLANETA_LIST)
    }
    const known = { 'planeta:457107': { titulo: 'Redención', fecha: '2026-11-11', codigos: [] } }
    const books = await loadPlaneta({ fetchImpl, known })
    expect(books.find((b) => b.id === '457107').titulo).toBe('Redención')
    expect(requested.filter((u) => u.includes('/libro-'))).toEqual([
      'https://www.planetadelibros.com/libro-warhammer-verminslayer/400000',
    ])
  })
})

describe('Google Books', () => {
  const isDnd = dndTitleMatcher(['La Saga de Dhamon', 'Corto'])
  const volume = (title, publisher, extra = {}) => ({
    id: title,
    volumeInfo: {
      title,
      publisher,
      publishedDate: '2027-06-08',
      industryIdentifiers: [{ type: 'ISBN_13', identifier: '9798217481569' }],
      ...extra,
    },
  })

  it('reconoce títulos de D&D por palabras clave o por series del catálogo', () => {
    expect(isDnd('Rise of the King: Dungeons & Dragons')).toBe(true)
    expect(isDnd('La Saga de Dhamon nº 03/03 Redención')).toBe(true)
    expect(isDnd('Corto y otras historias')).toBe(false)
  })

  it('se queda con lo que es de una editorial de la lista y de D&D', () => {
    const items = gbooksVolumes(
      {
        items: [
          volume('Rise of the King', 'Random House Worlds', { subtitle: 'Dungeons & Dragons' }),
          volume('Shadow Slave: Forgotten Realms of Dungeons', 'AETHON: Vault'),
          volume('Super-Cannes', 'Minotauro'),
        ],
      },
      isDnd
    )
    expect(items).toEqual([
      {
        fuente: 'gbooks',
        id: 'Rise of the King',
        titulo: 'Rise of the King: Dungeons & Dragons (Random House Worlds)',
        url: 'https://books.google.com/books?id=Rise of the King',
        fecha: '2027-06-08',
        codigos: ['9798217481569'],
      },
    ])
  })

  it('se salta sin clave', async () => {
    expect(await loadGbooks({ apiKey: undefined })).toEqual({
      skipped: 'falta GOOGLE_BOOKS_API_KEY',
    })
  })

  it('no deja la clave en el mensaje de error', async () => {
    const fetchImpl = async () => response('', 403)
    await expect(loadGbooks({ apiKey: 'SECRETO', fetchImpl })).rejects.toThrow(
      /^www\.googleapis\.com respondió 403$/
    )
  })
})
