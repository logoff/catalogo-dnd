// Publicadores de novedades: uno por red, con la misma forma { name, configured(env), publish() },
// para que añadir otra (Mastodon) sea escribir un objeto más y sumarlo a PUBLISHERS. Solo usan
// fetch; reciben las publicaciones ya formadas por release-channels.mjs.
//
// Los mensajes de error solo llevan la red, el método y el código, nunca la respuesta ni las
// credenciales: los registros de Actions son públicos.

const TIMEOUT = 30_000

class PublishError extends Error {}

async function call(fetchImpl, network, method, url, options) {
  const response = await fetchImpl(url, { ...options, signal: AbortSignal.timeout(TIMEOUT) })
  if (!response.ok) {
    response.body?.cancel?.()
    throw new PublishError(`${network} respondió ${response.status} en ${method}`)
  }
  return response.json()
}

const escapeHtml = (text) =>
  String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

// Canal de Telegram con un bot propio del catálogo como administrador (no el del informe de Umami).
// La vista previa del enlace la genera Telegram con el og:image de la ficha
export const telegram = {
  name: 'telegram',
  configured: (env) => Boolean(env.TELEGRAM_CHANNEL_BOT_TOKEN && env.TELEGRAM_CHANNEL_ID),
  async publish(post, { env, fetch: fetchImpl = fetch }) {
    // El título enlaza a la ficha; la vista previa del enlace la pone Telegram
    const [title, ...rest] = post.lines
    const text = [
      `<b><a href="${escapeHtml(post.link.url)}">${escapeHtml(title)}</a></b>`,
      ...rest.map(escapeHtml),
    ].join('\n')
    await call(
      fetchImpl,
      'Telegram',
      'sendMessage',
      `https://api.telegram.org/bot${env.TELEGRAM_CHANNEL_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: env.TELEGRAM_CHANNEL_ID,
          text,
          parse_mode: 'HTML',
          link_preview_options: { url: post.link.url, prefer_large_media: true },
        }),
      }
    )
  },
}

const BLUESKY_SERVICE = 'https://bsky.social/xrpc'
const utf8 = (text) => new TextEncoder().encode(text).length

// Bluesky con contraseña de aplicación. El enlace se marca con un facet (en el texto se ve sin
// UTM) y lleva tarjeta con la vista previa de la ficha si la hay
export const bluesky = {
  name: 'bluesky',
  configured: (env) => Boolean(env.BLUESKY_HANDLE && env.BLUESKY_APP_PASSWORD),
  // La sesión se abre una vez por despliegue y se reutiliza en cada publicación
  async session({ env, fetch: fetchImpl = fetch }) {
    return call(
      fetchImpl,
      'Bluesky',
      'createSession',
      `${BLUESKY_SERVICE}/com.atproto.server.createSession`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: env.BLUESKY_HANDLE,
          password: env.BLUESKY_APP_PASSWORD,
        }),
      }
    )
  },
  async publish(post, { env, fetch: fetchImpl = fetch, session, now = new Date() }) {
    const { accessJwt, did } = session ?? (await this.session({ env, fetch: fetchImpl }))
    const auth = { Authorization: `Bearer ${accessJwt}` }

    let thumb
    if (post.card?.image) {
      const { blob } = await call(
        fetchImpl,
        'Bluesky',
        'uploadBlob',
        `${BLUESKY_SERVICE}/com.atproto.repo.uploadBlob`,
        {
          method: 'POST',
          headers: { ...auth, 'Content-Type': post.card.image.type },
          body: post.card.image.data,
        }
      )
      thumb = blob
    }

    const linkStart = utf8(post.text) - utf8(post.link.display)
    const record = {
      $type: 'app.bsky.feed.post',
      text: post.text,
      createdAt: now.toISOString(),
      langs: ['es'],
      facets: [
        {
          index: { byteStart: linkStart, byteEnd: utf8(post.text) },
          features: [{ $type: 'app.bsky.richtext.facet#link', uri: post.link.url }],
        },
      ],
      embed: {
        $type: 'app.bsky.embed.external',
        external: {
          uri: post.link.url,
          title: post.card?.title ?? post.title,
          description: post.card?.description ?? post.summary ?? '',
          ...(thumb ? { thumb } : {}),
        },
      },
    }
    await call(
      fetchImpl,
      'Bluesky',
      'createRecord',
      `${BLUESKY_SERVICE}/com.atproto.repo.createRecord`,
      {
        method: 'POST',
        headers: { ...auth, 'Content-Type': 'application/json' },
        body: JSON.stringify({ repo: did, collection: 'app.bsky.feed.post', record }),
      }
    )
  },
}

export const PUBLISHERS = [telegram, bluesky]
