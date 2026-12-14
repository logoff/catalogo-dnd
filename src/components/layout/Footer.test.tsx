import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Footer from './Footer'

describe('Footer', () => {
  it('enlaza al feed de novedades', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    )
    expect(screen.getByRole('link', { name: /Novedades \(RSS\)/ })).toHaveAttribute(
      'href',
      '/feed.xml'
    )
  })

  it('enlaza a las reglas', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    )
    expect(screen.getByRole('link', { name: 'Reglas' })).toHaveAttribute('href', '/reglas')
  })

  it('enlaza al canal de Telegram y al perfil de Bluesky', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    )
    expect(screen.getByRole('link', { name: 'Canal de Telegram' })).toHaveAttribute(
      'href',
      'https://t.me/catalogodnd'
    )
    const bluesky = screen.getByRole('link', { name: 'Bluesky' })
    expect(bluesky).toHaveAttribute('href', 'https://bsky.app/profile/catalogodnd.es')
    expect(bluesky).toHaveAttribute('rel', expect.stringContaining('me'))
  })
})
