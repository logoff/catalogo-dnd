import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline'
import type { Store } from '@/types'
import { STORES, getPurchaseUrl } from '@/utils/stores'
import { buttonClass } from '@/components/ui/styles'
import { eventAttributes, type TrackingSection } from '@/utils/analytics'

interface PurchaseButtonProps {
  store: Store
  // URL limpia de la tienda; el afiliado se añade aquí
  url: string
  // Sección del sitio, común a todas las fichas, para desglosar los clics en Umami
  section: TrackingSection
  // Ficha (el mismo valor que su dato en `tracking`): con la sección forma el identificador de
  // clic `<seccion>:<ficha>` de las redes que lo admiten, para saber qué ficha genera cada venta
  item: string
  // Datos extra del evento de Umami (data-umami-event-<clave>)
  tracking: Record<string, string | undefined>
  // Variante de la tienda que se añade al nombre, como «Kindle» en los ebooks de Amazon
  variant?: string
  // El primer enlace de cada lista es la acción principal (rojo); el resto, secundarios
  primary?: boolean
}

// Botón de compra compartido por libros, videojuegos, merchandising y novelas
export default function PurchaseButton({
  store,
  url,
  section,
  item,
  tracking,
  variant,
  primary = false,
}: PurchaseButtonProps) {
  const { label, unaffiliated } = STORES[store]

  return (
    <a
      href={getPurchaseUrl(store, url, `${section}:${item}`)}
      target="_blank"
      rel={unaffiliated ? 'noopener noreferrer' : 'sponsored noopener noreferrer'}
      className={buttonClass(primary ? 'primary' : 'secondary')}
      // Evento de Umami: clic en un enlace de compra, con la URL sin parámetros de afiliado
      {...eventAttributes('comprar', {
        tienda: store,
        seccion: section,
        ...tracking,
        url,
      })}
    >
      <span>
        Comprar en {label}
        {variant && ` ${variant}`}
      </span>
      <ArrowTopRightOnSquareIcon className="size-3.5 opacity-70" aria-hidden="true" />
    </a>
  )
}
