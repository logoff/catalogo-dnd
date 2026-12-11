import { Link } from 'react-router-dom'
import MetaTags from '@/components/seo/MetaTags'
import { DetailSection } from '@/components/ui/DetailSection'
import { RulesLoading, RulesPage } from '@/components/rules/RulesSection'
import { useRulesIndex } from '@/hooks/useRulesData'

// Avisos que exigen las licencias de los documentos citados literalmente en la sección. Se
// generan a partir de las citas (licenseNotices en src/utils/rulesLicenses.ts)
export default function RulesNoticesPage() {
  const index = useRulesIndex()
  if (!index) return <RulesLoading what="los avisos" />
  const { notices } = index
  const empty = notices.documents.length === 0

  return (
    <>
      <MetaTags
        title="Avisos de licencia de las reglas comparadas"
        description="Atribuciones y licencias de los documentos de reglas abiertos citados literalmente en la sección de reglas comparadas."
      />
      <RulesPage crumbs={[{ label: 'Avisos de licencia' }]}>
        <div className="mb-8 flex max-w-3xl flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Avisos de licencia</h1>
          <p className="leading-relaxed text-fg">
            La sección de reglas cita literalmente algunos documentos de reglas publicados con
            licencias abiertas, siempre entre comillas y con su fuente. Aquí están los avisos que
            exigen esas licencias. El resto de los textos de la sección son propios y no se publican
            con ninguna licencia abierta.
          </p>
        </div>

        <div className="space-y-10">
          {empty && (
            <p className="text-muted">Ahora mismo la sección no cita ningún documento abierto.</p>
          )}

          {notices.documents.length > 0 && (
            <DetailSection title="Documentos citados">
              <ul className="space-y-1">
                {notices.documents.map((d) => (
                  <li key={d.slug}>
                    <Link
                      to={`/licencia/${d.slug}`}
                      className="text-fg underline underline-offset-2 hover:text-accent"
                    >
                      {d.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </DetailSection>
          )}

          {notices.attributions.length > 0 && (
            <DetailSection title="Atribución (Creative Commons)">
              <div className="max-w-3xl space-y-3">
                {notices.attributions.map((n) => (
                  <p key={n.text} className="leading-relaxed text-fg">
                    {n.text}
                  </p>
                ))}
              </div>
            </DetailSection>
          )}

          {notices.ogl && (
            <DetailSection title="Open Game License 1.0a">
              <div className="max-w-3xl space-y-3">
                <p className="leading-relaxed text-fg">
                  Solo son Open Game Content las citas literales de documentos publicados con la
                  Open Game License que aparecen en esta sección, marcadas como tales junto a su
                  fuente. El resto de los textos, los nombres y el diseño del sitio no son Open Game
                  Content.
                </p>
                <div
                  lang="en"
                  className="space-y-3 rounded-lg border border-line bg-well p-4 text-sm"
                >
                  {notices.ogl.fullText.split('\n\n').map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {notices.ogl.section15.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                  <p>END OF LICENSE</p>
                </div>
              </div>
            </DetailSection>
          )}

          {notices.orc.length > 0 && (
            <DetailSection title="ORC License">
              <div className="max-w-3xl space-y-3">
                {notices.orc.map((n) => (
                  <p key={n.text} className="leading-relaxed text-fg">
                    {n.text}
                  </p>
                ))}
              </div>
            </DetailSection>
          )}
        </div>
      </RulesPage>
    </>
  )
}
