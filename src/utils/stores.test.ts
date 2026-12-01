import { describe, it, expect, vi } from 'vitest'
import {
  adtractionAffiliate,
  amazonAffiliate,
  awinAffiliate,
  driveThruAffiliate,
  getPurchaseUrl,
  instantGamingAffiliate,
  withParam,
} from './stores'

const url = 'https://www.amazon.es/dp/0786965606'

describe('stores', () => {
  it('sin IDs de afiliado devuelve la URL sin cambios', () => {
    expect(getPurchaseUrl('amazon', url)).toBe(url)
    expect(getPurchaseUrl('generacion_x', 'https://www.generacionx.es/phb')).toBe(
      'https://www.generacionx.es/phb'
    )
  })

  it('Amazon añade el tag de afiliado', () => {
    expect(amazonAffiliate()).toBeUndefined()
    expect(amazonAffiliate('prueba-21')!(url)).toBe(`${url}?tag=prueba-21`)
  })

  it('Adtraction necesita programa y canal, y codifica la URL de destino', () => {
    expect(adtractionAffiliate('123')).toBeUndefined()
    expect(adtractionAffiliate(undefined, '456')).toBeUndefined()
    expect(adtractionAffiliate('123', '456')!('https://www.generacionx.es/phb?x=1')).toBe(
      'https://track.adtraction.com/t/t?a=123&as=456&t=2&tk=1&url=https%3A%2F%2Fwww.generacionx.es%2Fphb%3Fx%3D1'
    )
  })

  it('GOG sin IDs de afiliado devuelve la URL sin cambios', () => {
    const gog = 'https://www.gog.com/en/game/baldurs_gate_iii'
    expect(getPurchaseUrl('gog', gog)).toBe(gog)
  })

  it('Steam nunca lleva afiliado', async () => {
    vi.stubEnv('VITE_AFFILIATE_ADTRACTION_CHANNEL', '456')
    vi.resetModules()
    const { getPurchaseUrl: purchaseUrl } = await import('./stores')
    const steam = 'https://store.steampowered.com/app/1086940/'
    expect(purchaseUrl('steam', steam)).toBe(steam)
    vi.unstubAllEnvs()
  })

  it('GOG con programa y canal usa el enlace de Adtraction', async () => {
    vi.stubEnv('VITE_AFFILIATE_GOG_PROGRAM', '123')
    vi.stubEnv('VITE_AFFILIATE_ADTRACTION_CHANNEL', '456')
    vi.resetModules()
    const { getPurchaseUrl: purchaseUrl } = await import('./stores')
    expect(purchaseUrl('gog', 'https://www.gog.com/en/game/baldurs_gate_iii')).toBe(
      'https://track.adtraction.com/t/t?a=123&as=456&t=2&tk=1&url=https%3A%2F%2Fwww.gog.com%2Fen%2Fgame%2Fbaldurs_gate_iii'
    )
    vi.unstubAllEnvs()
  })

  it('Instant Gaming añade el código de referido', () => {
    const url = 'https://www.instant-gaming.com/es/12345-comprar-baldurs-gate-3-pc-steam/'
    expect(instantGamingAffiliate()).toBeUndefined()
    expect(getPurchaseUrl('instant_gaming', url)).toBe(url)
    expect(instantGamingAffiliate('gamer-prueba')!(url)).toBe(`${url}?igr=gamer-prueba`)
  })

  it('Pathfinder Infinite usa el ID de afiliado de DriveThru y sin él enlaza tal cual', async () => {
    const pfi =
      'https://www.pathfinderinfinite.com/en/product/438188/pathfinder-roleplaying-game-advanced-players-guide-1e-ogl'
    const withId = async (id: string) => {
      vi.stubEnv('VITE_AFFILIATE_DRIVETHRU_ID', id)
      vi.resetModules()
      return (await import('./stores')).getPurchaseUrl('pathfinder_infinite', pfi)
    }
    expect(await withId('')).toBe(pfi)
    expect(await withId('123')).toBe(`${pfi}?affiliate_id=123`)
    vi.unstubAllEnvs()
  })

  it('DMsGuild y DriveThruRPG añaden el mismo ID de afiliado', () => {
    const dmsguild = 'https://www.dmsguild.com/en/product/17171/d-d-rules-cyclopedia-basic'
    expect(driveThruAffiliate()).toBeUndefined()
    expect(driveThruAffiliate('123')!(dmsguild)).toBe(`${dmsguild}?affiliate_id=123`)
    expect(driveThruAffiliate('123')!('https://www.drivethrurpg.com/en/product/1/x?cPath=9')).toBe(
      'https://www.drivethrurpg.com/en/product/1/x?cPath=9&affiliate_id=123'
    )
  })

  it('Awin necesita anunciante y publisher, y codifica la URL de destino', () => {
    const fanatical = 'https://www.fanatical.com/es/game/baldurs-gate-3'
    expect(awinAffiliate('118821')).toBeUndefined()
    expect(getPurchaseUrl('fanatical', fanatical)).toBe(fanatical)
    expect(awinAffiliate('118821', '3153372')!(fanatical)).toBe(
      `https://www.awin1.com/cread.php?awinmid=118821&awinaffid=3153372&ued=${encodeURIComponent(fanatical)}`
    )
  })

  it('Casa del Libro va por Awin y sin IDs se enlaza tal cual', () => {
    const url =
      'https://www.casadellibro.com/libro-el-retorno-de-los-dragones/9788445011041/13093434'
    expect(getPurchaseUrl('casa_del_libro', url)).toBe(url)
  })

  it('Nextory va por Adtraction y sin IDs se enlaza tal cual', () => {
    const url = 'https://nextory.com/es/book/baldurs-gate-3-astarion-6718296'
    expect(getPurchaseUrl('nextory', url)).toBe(url)
  })

  it('NoSoloRol va por Adtraction y sin IDs se enlaza tal cual', () => {
    const url = 'https://www.nosolorol.com/es/srd-5-edicion/1185/tomo-de-las-bestias'
    expect(getPurchaseUrl('nosolorol', url)).toBe(url)
    expect(adtractionAffiliate('1234', '5678')!(url)).toBe(
      `https://track.adtraction.com/t/t?a=1234&as=5678&t=2&tk=1&url=${encodeURIComponent(url)}`
    )
  })

  describe('identificador de clic', () => {
    const jmr = 'https://juegosdelamesaredonda.com/phb'
    const cdl = 'https://www.casadellibro.com/libro-x/9788445011041/1'

    it('Adtraction lo lleva en epi, antes de la URL de destino', () => {
      expect(adtractionAffiliate('123', '456')!(jmr, 'libros:2024/PHB')).toBe(
        `https://track.adtraction.com/t/t?a=123&as=456&t=2&tk=1&epi=libros%3A2024%2FPHB&url=${encodeURIComponent(jmr)}`
      )
    })

    it('Awin lo lleva en clickref2, nunca en clickref', () => {
      const link = new URL(awinAffiliate('1', '2')!(cdl, 'novelas:el-retorno'))
      expect(link.searchParams.get('clickref2')).toBe('novelas:el-retorno')
      expect(link.searchParams.has('clickref')).toBe(false)
      expect(link.searchParams.get('ued')).toBe(cdl)
    })

    it('se recorta a 50 caracteres', () => {
      const link = new URL(adtractionAffiliate('1', '2')!(jmr, `rol:${'x'.repeat(80)}`))
      expect(link.searchParams.get('epi')).toHaveLength(50)
    })

    it('sin identificador el enlace no cambia', () => {
      expect(adtractionAffiliate('1', '2')!(jmr, undefined)).toBe(
        adtractionAffiliate('1', '2')!(jmr)
      )
    })

    it('Amazon y las demás tiendas lo ignoran', () => {
      expect(amazonAffiliate('prueba-21')!(url, 'libros:2024/PHB')).toBe(`${url}?tag=prueba-21`)
      expect(driveThruAffiliate('9')!('https://www.dmsguild.com/x', 'ediciones:x')).toBe(
        'https://www.dmsguild.com/x?affiliate_id=9'
      )
    })

    it('sin variables de afiliado se publica la URL limpia', () => {
      expect(getPurchaseUrl('juegos_mesa_redonda', jmr, 'libros:2024/PHB')).toBe(jmr)
      expect(getPurchaseUrl('casa_del_libro', cdl, 'novelas:x')).toBe(cdl)
    })
  })

  it('withParam respeta los parámetros existentes', () => {
    expect(withParam(`${url}?ref=x`, 'tag', 'a')).toBe(`${url}?ref=x&tag=a`)
  })
})
