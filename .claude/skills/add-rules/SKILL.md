---
name: add-rules
description: Añadir temas, conceptos, respuestas de un sistema o perfiles de estilo a la sección «Reglas comparadas» (/reglas), con el vocabulario oficial de cada edición y la página del libro donde está cada regla. Usa esta skill cuando el usuario quiera dar de alta o completar reglas de una edición de D&D o de otro juego de la familia, añadir un concepto al glosario o cargar un lote de temas.
argument-hint: "[tema, concepto, sistema o lote]"
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, WebFetch, WebSearch
---

# Añadir a «Reglas comparadas»

La sección compara cómo resuelve cada sistema las mismas preguntas. Los datos
están en `data/reglas/` y sus esquemas en `data/schemas/rules-*.jsonschema`.
Las reglas de comportamiento están en las specs `rules-records`,
`rules-open-content` y `rules-pages`, en `openspec/specs/`.

## Argumentos

`$ARGUMENTS`

## Principio: nada sin comprobar

Cada dato (término, nombre en castellano, respuesta, variante) se comprueba en
el libro oficial antes de escribirlo y lleva su referencia: libro, idioma,
impresión si hay varias y página. Lo que no se pueda comprobar no se publica.
**Ante cualquier duda de traducción, de regla o de qué impresión usar, se
pregunta al usuario. Nunca se supone.**

## Vocabulario

1. **Referencia:** el SRD 5.2.1 en castellano
   (<https://media.dndbeyond.com/compendium-images/srd/5.2/SP_SRD_CC_v5.2.1.pdf>).
   El nombre en castellano de un concepto que está en el SRD es el del SRD,
   letra por letra y con sus mismas mayúsculas (en el texto corrido escribe
   «clase de armadura», en minúscula). `name_references` cita su página.
2. **Si el concepto no está en el SRD:** el término oficial en castellano más
   reciente que exista, con su libro y su página.
3. **Término de cada sistema** (`terms`): el de su edición en castellano si la
   tuvo (`es`), y siempre el original en inglés (`en`), cada uno con su
   referencia. Un test exige `es` en los sistemas con un libro básico ya
   publicado en castellano (sin fecha o con fecha pasada; los anunciados, como
   Daggerheart de Devir, aún no cuentan) y lo prohíbe en los que no.
4. **Sistemas que no salieron en castellano:** el término va en inglés y el
   nombre en castellano del concepto se toma de la traducción oficial de otra
   edición, citada. Nunca se inventa una traducción: los términos propios de un
   juego sin edición en castellano (Skull, expertise die, Area Fire…) se dejan
   en inglés también en el texto de las respuestas, explicados en castellano.
   Si un concepto solo existe en un juego sin castellano, su nombre es el
   inglés.
5. **Las traducciones antiguas pueden tener errores.** El término oficial se
   recoge tal como lo imprimió la edición, porque es lo que el lector encontrará
   en su libro, pero si es una errata, una incoherencia (el mismo libro lo
   traduce de dos formas) o confunde dos conceptos, se explica en `note`. Antes
   de dar un término por bueno, se cuenta cuántas veces aparece en todo el libro
   y se descarta una forma suelta. La definición y el nombre de referencia
   salen siempre del SRD 5.2.1, nunca de una traducción antigua.
6. Las formas incorrectas que aparezcan van a `vocabulario-vigilado.json`
   con la correcta y su página del SRD: un test las busca en todos los
   textos propios.

## Citas literales

Solo de documentos con licencia abierta, y cumpliendo lo que exige cada una
(`src/utils/rulesLicenses.ts`):

- **CC-BY-4.0** (SRD 5.1 y SRD 5.2.1): la frase de atribución del documento,
  en su idioma (`notices` en su ficha de `data/rol/licenses/`).
- **OGL 1.0a** (SRD 3.0, SRD 3.5 y obras que declaran Open Game Content): la
  línea de su Section 15 copiada de la propia obra, en `notices`. La página
  `/reglas/avisos` publica el texto de la licencia y la Section 15.
- **ORC:** el aviso que exige la obra, en `notices`.

Una cita es una referencia con `document`, `version`, `language`, `pages` o
`section` y `quote`, con el texto exacto. Si el documento no tiene el aviso
de ese idioma y versión, el test falla: hay que añadirlo antes. De los libros
sin licencia abierta (AD&D, 4E, D&D original…) solo texto propio y página.

## Temas, respuestas y herencia

- Los temas (`temas.json`) son un catálogo cerrado y se plantean como
  preguntas, para que encajen en cualquier sistema. Si un sistema no tiene
  esa mecánica, su respuesta explica cómo lo resuelve en su lugar.
- Cada sistema tiene `data/reglas/sistemas/<slug>.json` con sus respuestas
  (`summary` corto para la matriz, `text` propio y `references`).
- **Herencia:** lo que un sistema no responde lo hereda de su primera
  derivación de `data/rol/systems/`, y así hacia atrás, solo si es de tipo
  `revision` o `compatible`. Tras una reescritura (`major_rewrite`) o una
  inspiración no hereda: responde por sí mismo. Si la regla es igual que la
  de otro sistema, se escribe igualmente con su referencia y `same_as`.
  La herencia es solo una red de seguridad: todo sistema responde a los 22
  temas, y cuando cambia algo respecto a su edición de origen, aunque sea
  cercana, la respuesta empieza por lo que cambia («Cambia respecto a…»).
- **Otros juegos:** `RULES_OTHER_GAMES` (`src/utils/rules.ts`) lista los
  sistemas que no son D&D con cobertura obligatoria; las páginas los muestran
  aparte, con el aviso de que no son productos de Wizards of the Coast.
- **Juegos OSR y NSR:** solo entran en `RULES_OSR_NSR` cuando su libro
  básico está en la biblioteca y coincide con la edición de su ficha del
  catálogo; si es otra impresión, se anota en `impresiones.json`, y si es otra
  edición, hay que darla de alta antes. Los juegos escritos en castellano no
  llevan términos en el glosario mientras el esquema exija el término original
  en inglés.
- **Paginación de las traducciones:** se comprueba siempre. Muchas conservan
  la del original (Devir en Starfinder 1E y en el Remaster de Pathfinder 2E,
  Nosolorol, Other Selves), pero pueden desfasarse en capítulos concretos,
  sobre todo en las clases, que algunas ordenan alfabéticamente.
- **Variantes:** las diferencias dentro de un mismo sistema (Holmes, BECMI o
  Rules Cyclopedia en el básico; la revisión de 1995 en AD&D 2.ª; la edición
  original de 2019 en Pathfinder 2E) van en `variants`, cada una con sus
  referencias.
- **Impresiones:** si un libro tiene varias impresiones con distinta
  paginación, se anota en `impresiones.json` y sus referencias llevan
  `printing`.

## Conceptos: comparación por bloques y notas

Cada concepto lleva en `comparison` un párrafo por bloque de la sección
(`dnd`, `other`, `osr_nsr`) que explique cómo funciona en esos juegos, en qué
se diferencian entre sí y de 5E, y cómo lo resuelven los que no tienen el
término. Es obligatorio en cada bloque donde algún sistema tiene término; en
los demás, opcional. Se escribe desde las respuestas ya referenciadas de
`data/reglas/sistemas/` (citando sus mismas páginas) y, si falta algo, leyendo
el libro. Nada de generalizar («todos los OSR…»): cada juego nombrado lleva su
referencia. Los términos en inglés de juegos sin castellano no se traducen.

Para que se pueda leer de un vistazo, cada párrafo destaca con `**así**` lo
que cambia en cada edición o juego («**no hay espacios**», «**la da la
vuelta**», «**rebaja el daño**»), no los nombres de los juegos, que salen en
todas las frases: como mucho tres destacados por párrafo, bien cerrados y sin
espacios en los bordes (`emphasisMarkupProblems` lo exige). La marca solo vale
en `comparison`; en definiciones, notas y respuestas no se pinta y el test la
rechaza. Los párrafos largos se parten con `\n\n` por época (antiguo, 3.ª y
4.ª, 5E) o por grupo de juegos (retroclones, NSR), sin pasar de unos 600
caracteres. Nada de otros colores para destacar: el texto va en `prose` y la
negrita en `fg`.

La nota de un término (una o dos frases) dice lo que cambia en ese sistema
respecto a la referencia; sin nota significa «igual que 5E». Si se apoya en
otra página que la del término, va en `note_references`. `just rules-coverage`
lista los bloques sin párrafo y los términos sin nota.

## Perfil de estilo

Texto propio presentado como valoración («favorece…», nunca «es mejor»), con
un nivel de cada eje de `ejes.json`, y cada nivel justificado con los temas
que lo explican. Se escriben todos los perfiles de un lote a la vez.

Los perfiles deciden las recomendaciones «Si te gusta…, prueba…» de la hoja de
reglas y de la ficha (`src/utils/rulesRecommendations.ts`), así que un nivel
cambiado cambia lo que se recomienda: tras tocar perfiles, revisa con el usuario
las recomendaciones de los sistemas afectados. Nunca se ajusta un nivel para
forzar una recomendación.

## Pasos

1. Leer el tema, el concepto o el sistema en el inventario
   (`data/reglas/inventory.md`) y en los datos existentes.
2. Comprobar cada dato en los libros oficiales y en el SRD 5.2.1 en
   castellano. Anotar libro, idioma, impresión y página.
3. Escribir el JSON. Los libros citados tienen que tener ficha en el catálogo
   (`data/{2014,2024}/products/` o `data/rol/books/`); si no la tienen, darla
   de alta antes con su skill.
4. Añadir al inventario los temas y conceptos nuevos.
5. Presentar al usuario el lote con las dudas encontradas antes de cerrarlo.
6. Verificar con `just check` y `just rules-coverage`, y revisar las páginas
   en `just dev` (`/reglas`, el tema, el concepto y la hoja del sistema).
