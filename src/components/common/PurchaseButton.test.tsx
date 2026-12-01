import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import PurchaseButton from './PurchaseButton'

describe('botón de compra', () => {
  it('marca como patrocinado el enlace de una tienda con afiliado', () => {
    render(
      <PurchaseButton
        store="nosolorol"
        url="https://www.nosolorol.com/x"
        section="rol"
        item="x"
        tracking={{}}
      />
    )
    expect(screen.getByRole('link', { name: /Comprar en NoSoloRol/ })).toHaveAttribute(
      'rel',
      'sponsored noopener noreferrer'
    )
  })

  it('no marca como patrocinado el enlace de una tienda sin afiliado', () => {
    render(
      <PurchaseButton
        store="tesoros_de_la_marca"
        url="https://tesorosdelamarca.com/producto/x/"
        section="rol"
        item="x"
        tracking={{}}
      />
    )
    const link = screen.getByRole('link', { name: /Comprar en Tesoros de la Marca/ })
    expect(link).toHaveAttribute('href', 'https://tesorosdelamarca.com/producto/x/')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  describe('identificador de clic', () => {
    afterEach(() => {
      vi.unstubAllEnvs()
      vi.resetModules()
    })

    async function withAffiliates() {
      vi.stubEnv('VITE_AFFILIATE_ADTRACTION_CHANNEL', '456')
      vi.stubEnv('VITE_AFFILIATE_JUEGOS_MESA_REDONDA_PROGRAM', '123')
      vi.stubEnv('VITE_AFFILIATE_AWIN_PUBLISHER', '2')
      vi.stubEnv('VITE_AFFILIATE_CASA_DEL_LIBRO_PROGRAM', '1')
      vi.stubEnv('VITE_AFFILIATE_AMAZON_TAG', 'prueba-21')
      vi.resetModules()
      return (await import('./PurchaseButton')).default
    }

    it('lleva sección y ficha en epi (Adtraction) y clickref2 (Awin), pero no en Amazon', async () => {
      const Button = await withAffiliates()
      render(
        <>
          <Button
            store="juegos_mesa_redonda"
            url="https://juegosdelamesaredonda.com/phb"
            section="libros"
            item="2024/PHB"
            tracking={{ producto: '2024/PHB' }}
          />
          <Button
            store="casa_del_libro"
            url="https://www.casadellibro.com/libro-x/1/2"
            section="novelas"
            item="el-retorno"
            tracking={{ novela: 'el-retorno' }}
          />
          <Button
            store="amazon"
            url="https://www.amazon.es/dp/0786965606"
            section="libros"
            item="2024/PHB"
            tracking={{ producto: '2024/PHB' }}
          />
        </>
      )
      const href = (name: RegExp) =>
        new URL(screen.getByRole('link', { name }).getAttribute('href')!).searchParams
      expect(href(/Juegos de la Mesa Redonda/).get('epi')).toBe('libros:2024/PHB')
      expect(href(/Casa del Libro/).get('clickref2')).toBe('novelas:el-retorno')
      expect([...href(/Amazon/).keys()]).toEqual(['tag'])
    })
  })
})
