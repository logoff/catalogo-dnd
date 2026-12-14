# Proposal

## Why

Las 31 páginas del glosario de `/reglas` explican bien el concepto con el SRD
5.2.1 como referencia, pero de los demás juegos apenas dan el término: casi
ningún sistema lleva nota y varias páginas (tirada de ataque, espacio de
conjuro, acción adicional) no tienen ninguna. Quien llega desde Pathfinder,
Shadowdark o un retroclón no ve cómo funciona la regla en su juego. Antes de
difundir la sección conviene que el glosario cuente esa comparación.

## What Changes

- Cada concepto lleva una sección nueva «Cómo funciona en cada juego» con un
  párrafo comparativo por bloque de la sección (ediciones de D&D, otros
  juegos, OSR y NSR), escrito en prosa propia y con la página de cada regla.
  El párrafo cuenta también cómo resuelven lo mismo los juegos del bloque que
  no tienen el término.
- Los términos de la tabla «En cada sistema» llevan una nota de una o dos
  frases donde la regla cambia respecto a la referencia, con sus propias
  referencias si la página no es la del término.
- 5E y el SRD 5.2.1 siguen como referencia: la definición no cambia.
- `just rules-coverage` lista los bloques sin párrafo y los términos sin nota
  para revisarlos.
- Contenido de los 31 conceptos, en varias PR apiladas por grupos de temas.
- La campaña de difusión de `/reglas` espera a que esto se publique.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `rules-records`: los conceptos guardan la comparación por bloques y las
  notas de los términos pueden llevar referencias propias.
- `rules-pages`: la página de concepto muestra la comparación por bloques y las
  notas.

## Impact

- `data/schemas/rules-concept.jsonschema` y los 31 archivos de
  `data/reglas/conceptos/`.
- `src/types/rules.ts`, `src/pages/rules/RulesConceptPage.tsx`, validación de
  referencias de `src/services/rulesData.test.ts` y
  `scripts/rules-coverage.mjs`.
- Skill `add-rules` y CLAUDE.md.
- Lectura de los libros de la biblioteca para cada afirmación nueva; las
  respuestas ya escritas de `data/reglas/sistemas/` sirven de punto de partida,
  con sus páginas.
