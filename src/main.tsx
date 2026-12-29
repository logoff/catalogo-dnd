import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { preloadComicRoute } from './services/comicLoader'
import { preloadNovelRoute } from './services/novelLoader'
import { preloadRpgRoute } from './services/rpgLoader'
import { preloadRulesRoute } from './services/rulesLoader'
import { preloadSpanishGuidesRoute } from './services/spanishGuidesLoader'
import './styles/globals.css'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Quita las etiquetas del <head> que trae el HTML: a partir de aquí las gestiona cada página
const removeStaticMeta = () =>
  document.querySelectorAll('[data-static-meta]').forEach((el) => el.remove())

// En producción el HTML viene prerenderizado; en desarrollo el contenedor llega vacío. Las
// páginas de novelas, cómics y otros juegos de rol necesitan sus datos antes del primer render para
// coincidir con ese HTML. Si no llegan (un trozo de un despliegue anterior que ya no existe, como le
// pasa a Google al renderizar días después de rastrear), hidratar pintaría «Cargando…» sobre la
// página y le quitaría el título y la canónica: se deja el HTML prerenderizado tal cual.
Promise.allSettled([
  preloadNovelRoute(window.location.pathname),
  preloadComicRoute(window.location.pathname),
  preloadRpgRoute(window.location.pathname),
  preloadRulesRoute(window.location.pathname),
  preloadSpanishGuidesRoute(window.location.pathname),
]).then((results) => {
  if (container.hasChildNodes()) {
    if (results.some((result) => result.status === 'rejected')) return
    removeStaticMeta()
    hydrateRoot(container, app)
  } else {
    removeStaticMeta()
    createRoot(container).render(app)
  }
})
