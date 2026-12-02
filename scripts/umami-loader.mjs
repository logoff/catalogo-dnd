// Cargador de Umami que se inyecta en el <head> (plugin `umami` de vite.config.ts). No carga el
// script en navegadores automatizados (`navigator.webdriver`: Puppeteer, Playwright, Selenium…),
// que inflaban los visitantes con sesiones de una página. Umami ya descarta en el servidor los
// bots que se anuncian en el user-agent; estos se hacen pasar por un Chrome normal.
export function umamiLoader(url, websiteId) {
  const attributes = {
    src: `${url.replace(/\/$/, '')}/script.js`,
    'data-website-id': websiteId,
    'data-domains': 'catalogodnd.es',
  }
  const sets = Object.entries(attributes)
    .map(([name, value]) => `s.setAttribute(${JSON.stringify(name)},${JSON.stringify(value)})`)
    .join(';')
  return `;(function(){if(navigator.webdriver)return;var s=document.createElement('script');s.defer=true;${sets};document.head.appendChild(s)})()`
}
