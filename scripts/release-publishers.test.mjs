import { describe, it, expect } from 'vitest'
import { formatPost } from './release-channels.mjs'
import { bluesky, telegram } from './release-publishers.mjs'

const item = {
  id: '/novela/astarion#castellano-1',
  url: 'https://catalogodnd.es/novela/astarion',
  title: 'Astarion <sale> en castellano',
  content_text: 'Novela de D&D (Minotauro).',
}

// fetch simulado: guarda las llamadas y responde con lo que toque según la URL
function fakeFetch(responses = {}) {
  const calls = []
  const impl = async (url, options) => {
    calls.push({ url, options })
    const method = url.split('/').pop()
    const { status = 200, body = {} } = responses[method] ?? {}
    return { ok: status < 400, status, json: async () => body, body: { cancel() {} } }
  }
  return { impl, calls }
}

describe('Telegram', () => {
  const env = { TELEGRAM_CHANNEL_BOT_TOKEN: 'token', TELEGRAM_CHANNEL_ID: '@canal' }

  it('se omite sin canal o sin token', () => {
    expect(telegram.configured(env)).toBe(true)
    expect(telegram.configured({ TELEGRAM_CHANNEL_BOT_TOKEN: 'token' })).toBe(false)
    expect(telegram.configured({ TELEGRAM_CHANNEL_ID: '@canal' })).toBe(false)
  })

  it('envía al canal el producto enlazado a su ficha con UTM, escapando el HTML', async () => {
    const { impl, calls } = fakeFetch()
    await telegram.publish(formatPost(item, 'telegram', 'novedades-2026-11-30'), {
      env,
      fetch: impl,
    })
    expect(calls[0].url).toBe('https://api.telegram.org/bottoken/sendMessage')
    const body = JSON.parse(calls[0].options.body)
    expect(body.chat_id).toBe('@canal')
    expect(body.parse_mode).toBe('HTML')
    expect(body.text).toBe(
      '<b><a href="https://catalogodnd.es/novela/astarion?utm_source=telegram&amp;utm_medium=canal&amp;utm_campaign=novedades-2026-11-30&amp;utm_content=catalogodnd">Astarion &lt;sale&gt; en castellano</a></b>\nNovela de D&amp;D (Minotauro).'
    )
  })

  it('un error no deja ver la respuesta ni el token', async () => {
    const { impl } = fakeFetch({ sendMessage: { status: 403 } })
    await expect(
      telegram.publish(formatPost(item, 'telegram', 'novedades-2026-11-30'), { env, fetch: impl })
    ).rejects.toThrow('Telegram respondió 403 en sendMessage')
  })
})

describe('Bluesky', () => {
  const env = { BLUESKY_HANDLE: 'catalogodnd.es', BLUESKY_APP_PASSWORD: 'secreto' }
  const responses = {
    'com.atproto.server.createSession': { body: { accessJwt: 'jwt', did: 'did:plc:abc' } },
    'com.atproto.repo.uploadBlob': { body: { blob: { $type: 'blob', ref: 'x' } } },
  }

  it('se omite sin nombre o sin contraseña de aplicación', () => {
    expect(bluesky.configured(env)).toBe(true)
    expect(bluesky.configured({ BLUESKY_HANDLE: 'catalogodnd.es' })).toBe(false)
  })

  it('publica con el enlace marcado sobre el texto visible y la tarjeta con la vista previa', async () => {
    const { impl, calls } = fakeFetch(responses)
    const post = {
      ...formatPost(item, 'bluesky', 'novedades-2026-11-30'),
      card: {
        title: 'Astarion',
        description: 'Ficha',
        image: { type: 'image/jpeg', data: new Uint8Array([1]) },
      },
    }
    await bluesky.publish(post, { env, fetch: impl, now: new Date('2026-11-27T05:00:00Z') })
    expect(calls.map((c) => c.url.split('/').pop())).toEqual([
      'com.atproto.server.createSession',
      'com.atproto.repo.uploadBlob',
      'com.atproto.repo.createRecord',
    ])
    const { repo, record } = JSON.parse(calls[2].options.body)
    expect(repo).toBe('did:plc:abc')
    expect(calls[2].options.headers.Authorization).toBe('Bearer jwt')
    const { byteStart, byteEnd } = record.facets[0].index
    expect(
      new TextDecoder().decode(new TextEncoder().encode(record.text).slice(byteStart, byteEnd))
    ).toBe('catalogodnd.es/novela/astarion')
    expect(record.facets[0].features[0].uri).toContain(
      'utm_source=bluesky&utm_medium=canal&utm_campaign=novedades-2026-11-30&utm_content=catalogodnd'
    )
    expect(record.embed.external).toMatchObject({
      title: 'Astarion',
      description: 'Ficha',
      thumb: { $type: 'blob', ref: 'x' },
    })
    expect(record.createdAt).toBe('2026-11-27T05:00:00.000Z')
  })

  it('sin vista previa publica la tarjeta sin imagen', async () => {
    const { impl, calls } = fakeFetch(responses)
    await bluesky.publish(formatPost(item, 'bluesky', 'novedades-2026-11-30'), { env, fetch: impl })
    expect(calls.map((c) => c.url.split('/').pop())).not.toContain('com.atproto.repo.uploadBlob')
    const { record } = JSON.parse(calls.at(-1).options.body)
    expect(record.embed.external.thumb).toBeUndefined()
    expect(record.embed.external.title).toBe(item.title)
  })
})
