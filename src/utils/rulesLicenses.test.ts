import { describe, it, expect } from 'vitest'
import type { License } from '@/types/rpg'
import type { RulesReference } from '@/types/rules'
import { licenseNotices, quoteProblems, type LocatedQuote } from './rulesLicenses'

const license = (slug: string, extra: Partial<License> = {}): License => ({
  slug,
  name: slug,
  kind: 'license',
  holder: 'Wizards of the Coast',
  date: '2000',
  description: '',
  links: [],
  ...extra,
})

const licenses = new Map(
  [
    license('ogl-1-0a', {
      full_text: 'OPEN GAME LICENSE Version 1.0a…',
      copyright_notice: 'Open Game License v 1.0a Copyright 2000, Wizards of the Coast, Inc.',
    }),
    license('cc-by-4-0'),
    license('srd-5-2', {
      kind: 'reference_document',
      published_under: [{ license: 'cc-by-4-0' }],
      notices: [
        {
          license: 'cc-by-4-0',
          version: '5.2.1',
          language: 'castellano',
          text: 'Esta obra incluye material del SRD 5.2.1…',
        },
      ],
    }),
    license('srd-3-5', {
      kind: 'reference_document',
      published_under: [{ license: 'ogl-1-0a' }],
      notices: [
        {
          license: 'ogl-1-0a',
          language: 'english',
          text: 'System Reference Document Copyright 2000-2003…',
        },
      ],
    }),
    license('srd-3-0', { kind: 'reference_document', published_under: [{ license: 'ogl-1-0a' }] }),
  ].map((l) => [l.slug, l])
)

const quote = (reference: Omit<RulesReference, 'quote'>): LocatedQuote => ({
  where: 'concepto prueba',
  reference: { ...reference, quote: 'Texto literal' },
})

const srd52 = quote({ document: 'srd-5-2', version: '5.2.1', language: 'castellano', pages: '194' })
const srd35 = quote({ document: 'srd-3-5', version: '3.5', language: 'english', section: 'Combat' })

describe('Citas literales y avisos de licencia', () => {
  it('acepta citas de documentos abiertos con su aviso', () => {
    expect(quoteProblems([srd52, srd35], licenses)).toEqual([])
  })

  it('rechaza una cita de un documento sin licencia abierta', () => {
    expect(
      quoteProblems(
        [quote({ document: 'ogl-1-0a', version: '1.0a', language: 'english', section: '1' })],
        licenses
      )
    ).toEqual(['concepto prueba: la cita no procede de un documento con licencia abierta'])
  })

  it('rechaza una cita cuyo documento no tiene el aviso que la cubre', () => {
    expect(
      quoteProblems(
        [quote({ document: 'srd-3-0', version: '3.0', language: 'english', section: 'Combat' })],
        licenses
      )
    ).toEqual(['concepto prueba: falta el aviso de srd-3-0 3.0 en english'])
    // El aviso del SRD 5.2.1 es del documento en castellano, no cubre una cita del inglés
    expect(
      quoteProblems(
        [quote({ document: 'srd-5-2', version: '5.2.1', language: 'english', pages: '1' })],
        licenses
      )
    ).toHaveLength(1)
  })

  it('genera los avisos solo de los documentos citados, con la Section 15 de la OGL', () => {
    expect(licenseNotices([], licenses)).toEqual({
      attributions: [],
      ogl: undefined,
      orc: [],
      documents: [],
    })
    const notices = licenseNotices([srd52, srd35, srd35], licenses)
    expect(notices.attributions.map((n) => n.text)).toEqual([
      'Esta obra incluye material del SRD 5.2.1…',
    ])
    expect(notices.ogl?.section15).toEqual([
      'Open Game License v 1.0a Copyright 2000, Wizards of the Coast, Inc.',
      'System Reference Document Copyright 2000-2003…',
    ])
    expect(notices.documents.map((d) => d.slug)).toEqual(['srd-5-2', 'srd-3-5'])
  })

  it('un documento citado por primera vez entra en la Section 15 sin tocar nada más', () => {
    const extra = new Map(licenses)
    extra.set('srd-3-0', {
      ...licenses.get('srd-3-0')!,
      notices: [
        {
          license: 'ogl-1-0a',
          language: 'english',
          text: 'System Reference Document Copyright 2000…',
        },
      ],
    })
    const srd30 = quote({
      document: 'srd-3-0',
      version: '3.0',
      language: 'english',
      section: 'Combat',
    })
    expect(licenseNotices([srd35, srd30], extra).ogl?.section15).toContain(
      'System Reference Document Copyright 2000…'
    )
  })
})
