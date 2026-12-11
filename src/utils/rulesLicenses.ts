import type { License, LicenseNotice } from '@/types/rpg'
import type { RulesReference } from '@/types/rules'

// Citas literales de documentos abiertos y los avisos de licencia que exigen. La página de avisos
// se genera con licenseNotices a partir de las citas publicadas, y los tests exigen que
// quoteProblems no encuentre nada

// Licencias que permiten copiar literalmente, con lo que exige cada una
export const OPEN_LICENSES = ['cc-by-4-0', 'ogl-1-0a', 'orc'] as const
export type OpenLicense = (typeof OPEN_LICENSES)[number]

export interface LocatedQuote {
  where: string
  reference: RulesReference
}

export interface QuoteSource {
  document: License
  notice: LicenseNotice
}

// El aviso de su documento que cubre una cita: el de su idioma y, si el aviso es de una versión
// concreta, de esa versión, con una licencia abierta bajo la que se publica el documento
export function quoteSource(
  reference: RulesReference,
  licenses: Map<string, License>
): QuoteSource | undefined {
  const document = reference.document ? licenses.get(reference.document) : undefined
  if (!document) return undefined
  const published = new Set(document.published_under?.map((p) => p.license))
  const notice = document.notices?.find(
    (n) =>
      n.language === reference.language &&
      (!n.version || n.version === reference.version) &&
      published.has(n.license) &&
      (OPEN_LICENSES as readonly string[]).includes(n.license)
  )
  return notice ? { document, notice } : undefined
}

// Problemas de las citas: de un documento sin licencia abierta, o sin el aviso que la cubre
export function quoteProblems(quotes: LocatedQuote[], licenses: Map<string, License>): string[] {
  const problems: string[] = []
  for (const { where, reference } of quotes) {
    const document = reference.document ? licenses.get(reference.document) : undefined
    const open = document?.published_under?.some((p) =>
      (OPEN_LICENSES as readonly string[]).includes(p.license)
    )
    if (!document || document.kind !== 'reference_document' || !open) {
      problems.push(`${where}: la cita no procede de un documento con licencia abierta`)
      continue
    }
    const source = quoteSource(reference, licenses)
    if (!source) {
      const version = reference.version ? ` ${reference.version}` : ''
      problems.push(
        `${where}: falta el aviso de ${document.slug}${version} en ${reference.language}`
      )
    } else if (source.notice.license === 'ogl-1-0a' && !licenses.get('ogl-1-0a')?.full_text) {
      problems.push(`${where}: falta el texto de la OGL 1.0a para la página de avisos`)
    }
  }
  return problems
}

// Aviso con el documento al que pertenece
export type DocumentNotice = LicenseNotice & { document: string }

export interface LicenseNotices {
  // Frases de atribución de los documentos CC-BY citados
  attributions: DocumentNotice[]
  // Texto de la OGL 1.0a con su Section 15, si se cita algún documento con OGL
  ogl?: { fullText: string; section15: string[] }
  // Avisos de las obras con licencia ORC citadas
  orc: DocumentNotice[]
  // Documentos citados, para enlazar a su ficha
  documents: License[]
}

// Avisos de la página /reglas/avisos, con solo los documentos realmente citados
export function licenseNotices(
  quotes: LocatedQuote[],
  licenses: Map<string, License>
): LicenseNotices {
  const notices = new Map<string, DocumentNotice>()
  const documents = new Map<string, License>()
  for (const { reference } of quotes) {
    const source = quoteSource(reference, licenses)
    if (!source) continue
    notices.set(`${source.notice.license}|${source.notice.text}`, {
      ...source.notice,
      document: source.document.slug,
    })
    documents.set(source.document.slug, source.document)
  }
  const of = (license: OpenLicense) => [...notices.values()].filter((n) => n.license === license)
  const ogl = licenses.get('ogl-1-0a')
  const oglNotices = of('ogl-1-0a')
  return {
    attributions: of('cc-by-4-0'),
    ogl:
      oglNotices.length > 0 && ogl?.full_text
        ? {
            fullText: ogl.full_text,
            section15: [ogl.copyright_notice ?? '', ...oglNotices.map((n) => n.text)].filter(
              Boolean
            ),
          }
        : undefined,
    orc: of('orc'),
    documents: [...documents.values()],
  }
}
