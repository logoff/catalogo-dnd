// Cargador de Umami que se inyecta en el <head> (plugin `umami` de vite.config.ts). No carga el
// script en navegadores automatizados (`navigator.webdriver`: Puppeteer, Playwright, Selenium…),
// que inflaban los visitantes con sesiones de una página. Umami ya descarta en el servidor los
// bots que se anuncian en el user-agent; estos se hacen pasar por un Chrome normal.

// Literal de JavaScript seguro dentro de un <script> en línea: sin `<`, `>` ni `/` (que podrían
// cerrar la etiqueta) ni los separadores de línea U+2028 y U+2029
const CHARS_TO_ESCAPE = /[<>/\u2028\u2029]/g
function scriptLiteral(value) {
  return JSON.stringify(String(value)).replace(
    CHARS_TO_ESCAPE,
    (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, '0')}`
  )
}

export function umamiLoader(url, websiteId) {
  const attributes = {
    src: `${url.replace(/\/$/, '')}/script.js`,
    'data-website-id': websiteId,
    'data-domains': 'catalogodnd.es',
  }
  const sets = Object.entries(attributes)
    .map(([name, value]) => `s.setAttribute(${scriptLiteral(name)},${scriptLiteral(value)})`)
    .join(';')
  return `;(function(){if(navigator.webdriver)return;var s=document.createElement('script');s.defer=true;${sets};document.head.appendChild(s)})()`
}
