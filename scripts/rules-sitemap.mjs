// URLs de la sección de reglas comparadas que entran en el sitemap: la portada, los avisos de
// licencia, cada tema, cada concepto y la hoja de cada sistema con respuestas. El comparador no
// entra: sus parejas serían cientos de páginas flojas (lleva noindex). Sin temas, la sección está
// vacía y no se anuncia
export function rulesSitemapPaths({ topics, concepts, systemsWithRules }) {
  if (topics.length === 0) return []
  return [
    '/reglas',
    '/reglas/avisos',
    ...topics.map((id) => `/reglas/temas/${id}`),
    ...concepts.map((id) => `/reglas/${id}`),
    ...systemsWithRules.map((slug) => `/reglas/sistemas/${slug}`),
  ]
}
