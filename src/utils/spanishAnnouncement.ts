import type { Product } from '@/types'

// Fuentes oficiales que valen para anunciar una edición en castellano sin título
const OFFICIAL_HOSTS = ['wizards.com', 'dndbeyond.com']

const isOfficial = (url: string): boolean => {
  try {
    const host = new URL(url).hostname
    return OFFICIAL_HOSTS.some((domain) => host === domain || host.endsWith(`.${domain}`))
  } catch {
    return false
  }
}

// Problemas del anuncio de la edición en castellano: no puede convivir con la publicación en
// castellano (al llegar el título, el anuncio se quita) y su fuente tiene que ser oficial
export function spanishAnnouncementProblems(product: Product): string[] {
  const announcement = product.spanish_announcement
  if (!announcement) return []
  const problems: string[] = []
  if (product.publications.some((pub) => pub.language === 'castellano')) {
    problems.push(`${product.code}: ya tiene publicación en castellano; quita spanish_announcement`)
  }
  if (!isOfficial(announcement.source)) {
    problems.push(
      `${product.code}: la fuente del anuncio no es oficial (wizards.com o dndbeyond.com)`
    )
  }
  return problems
}

// «Edición en castellano anunciada para 2027», con la fecha ya formateada
export const announcementText = (formattedDate: string): string =>
  `Edición en castellano anunciada para ${formattedDate}`
