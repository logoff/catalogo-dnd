import { describe, it, expect } from 'vitest'
import { umamiLoader } from './umami-loader.mjs'

// Ejecuta el cargador con un `navigator` y un `document` de mentira
function run(webdriver, url = 'https://stats.example/') {
  const appended = []
  const element = {
    attributes: {},
    setAttribute(name, value) {
      this.attributes[name] = value
    },
  }
  const document = {
    createElement: () => element,
    head: { appendChild: (el) => appended.push(el) },
  }
  new Function('navigator', 'document', umamiLoader(url, 'web-1'))({ webdriver }, document)
  return appended
}

describe('cargador de Umami', () => {
  it('carga el script con su web y su dominio', () => {
    const [script] = run(false)
    expect(script.defer).toBe(true)
    expect(script.attributes).toEqual({
      src: 'https://stats.example/script.js',
      'data-website-id': 'web-1',
      'data-domains': 'catalogodnd.es',
    })
  })

  it('no deja cerrar la etiqueta <script> con los valores', () => {
    const url = 'https://x/</script><script>alert(1)</script>'
    expect(umamiLoader(url, 'web-1')).not.toMatch(/[<>]/)
    expect(run(false, url)[0].attributes.src).toBe(`${url.replace(/\/$/, '')}/script.js`)
  })

  it('no lo carga en navegadores automatizados', () => {
    expect(run(true)).toEqual([])
  })
})
