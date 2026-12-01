import { afterEach, describe, expect, it, vi } from 'vitest'
import { eventAttributes, trackEvent } from './analytics'

afterEach(() => {
  delete window.umami
})

describe('eventos de Umami', () => {
  it('convierte los datos en atributos data-umami-event y omite los vacíos', () => {
    expect(eventAttributes('enlace', { tipo: 'imdb', seccion: undefined })).toEqual({
      'data-umami-event': 'enlace',
      'data-umami-event-tipo': 'imdb',
    })
  })

  it('envía el evento si el script de Umami está cargado', () => {
    const track = vi.fn()
    window.umami = { track }
    trackEvent('video', { youtube: 'abc', canal: undefined })
    expect(track).toHaveBeenCalledWith('video', { youtube: 'abc' })
  })

  it('no falla sin el script ni si el script lanza un error', () => {
    expect(() => trackEvent('video')).not.toThrow()
    window.umami = {
      track: () => {
        throw new Error('bloqueado')
      },
    }
    expect(() => trackEvent('video')).not.toThrow()
  })
})
