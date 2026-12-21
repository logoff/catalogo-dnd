import { Link } from 'react-router-dom'
import { getProductsByEdition } from '@/services/dataLoader'
import { SITE_URL } from '@/utils/constants'
import { compareDates, formatPartialDate } from '@/utils/partialDates'
import { announcementText } from '@/utils/spanishAnnouncement'
import { firstPublication, translationDelay } from '@/utils/releases'
import type { ProductWithMeta } from '@/types'
import GuideLayout from './GuideLayout'

const months = (n: number) => `${n} ${n === 1 ? 'mes' : 'meses'}`

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b)
  const middle = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[middle] : Math.round((sorted[middle - 1] + sorted[middle]) / 2)
}

// Novedades primero; las anunciadas sin fecha, arriba del todo
function byEnglishDateDesc(a: ProductWithMeta, b: ProductWithMeta): number {
  return compareDates(firstPublication(b, 'english')?.date, firstPublication(a, 'english')?.date)
}

export default function SpanishReleases() {
  const products2024 = getProductsByEdition('2024')
  const mainProducts = products2024
    .filter((p) => p.primaryType !== 'accessory')
    .sort(byEnglishDateDesc)
  const accessories = products2024.filter((p) => p.primaryType === 'accessory')
  const translatedAccessories = accessories.filter((p) => p.languages.includes('castellano'))

  const delays = mainProducts
    .map((p) => ({ product: p, delay: translationDelay(p) }))
    .filter((d): d is { product: ProductWithMeta; delay: number } => d.delay !== undefined)
  const fastest = delays.reduce((best, d) => (d.delay < best.delay ? d : best), delays[0])
  const values = delays.map((d) => d.delay)

  return (
    <GuideLayout
      title="¿Cuándo sale en castellano?"
      description="Fechas de salida de las novedades de D&D 2024 en inglés y en castellano, y cuánto suele tardar Wizards of the Coast en traducirlas."
      image={`${SITE_URL}/images/og-cuando-sale.png`}
    >
      <p>
        Desde la revisión de 2024, <strong>Wizards of the Coast</strong> publica directamente en
        castellano los libros y cajas principales, unos meses después que en inglés. De los{' '}
        {delays.length} que ya tienen edición en castellano, la traducción ha tardado entre{' '}
        {Math.min(...values)} y {months(Math.max(...values))}, con una mediana de{' '}
        <strong>{months(median(values))}</strong>. La más rápida ha sido{' '}
        <Link to={`/producto/2024/${fastest.product.code.toLowerCase()}`}>
          {fastest.product.primaryTitle}
        </Link>
        , con {months(fastest.delay)}.
      </p>
      <p>
        La tabla recoge todos los libros y cajas de la línea 2024, de los más recientes a los más
        antiguos. Las fechas futuras son las que ha anunciado la editorial y pueden cambiar.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line text-xs text-muted">
            <tr>
              <th className="py-2 pr-4 font-medium">Producto</th>
              <th className="py-2 pr-4 font-medium">En inglés</th>
              <th className="py-2 font-medium">En castellano</th>
            </tr>
          </thead>
          <tbody>
            {mainProducts.map((product) => {
              const english = firstPublication(product, 'english')
              const spanish = firstPublication(product, 'castellano')
              return (
                <tr key={product.code} className="border-b border-line align-top">
                  <td className="py-2 pr-4">
                    <Link to={`/producto/2024/${product.code.toLowerCase()}`}>
                      {product.primaryTitle}
                    </Link>
                  </td>
                  <td className="py-2 pr-4 whitespace-nowrap">
                    {english?.date ? formatPartialDate(english.date) : 'Anunciado, sin fecha'}
                  </td>
                  <td className="py-2">
                    {spanish ? (
                      <>
                        {spanish.date ? formatPartialDate(spanish.date) : 'Anunciado, sin fecha'}
                        <span className="block text-muted">{spanish.title}</span>
                      </>
                    ) : product.spanish_announcement ? (
                      <>
                        {announcementText(formatPartialDate(product.spanish_announcement.date))}
                        <a
                          href={product.spanish_announcement.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-muted"
                        >
                          Fuente oficial
                        </a>
                      </>
                    ) : (
                      <span className="text-muted">Sin anunciar</span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <h2>Accesorios</h2>
      <p>
        {translatedAccessories.length === 0
          ? `Ninguno de los ${accessories.length} accesorios de 2024 (pantallas del DM, packs de mapas, barajas y cartas de referencia) tiene por ahora edición en castellano.`
          : `De los ${accessories.length} accesorios de 2024 (pantallas del DM, packs de mapas, barajas y cartas de referencia), ${translatedAccessories.length} tienen edición en castellano.`}{' '}
        Puedes verlos todos en el <Link to="/2024">catálogo de 2024</Link>.
      </p>

      <h2>¿Y los libros de 2014?</h2>
      <p>
        De la quinta edición original se tradujeron los libros básicos y parte de las aventuras,
        primero con Edge Entertainment y después con la propia Wizards. Muchos suplementos y
        ambientaciones nunca llegaron al castellano: lo tienes todo en la{' '}
        <Link to="/guias/cronologia-castellano">cronología en castellano</Link>.
      </p>
    </GuideLayout>
  )
}
