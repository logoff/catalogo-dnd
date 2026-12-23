# Design

## Context

`data/rol/` ya modela todo lo necesario para un juego de otra familia: un sistema por edición agrupado en
`family`, derivaciones tipadas, licencias opcionales y libros con ediciones en inglés y en castellano,
formato y `free_download`. Lo que hoy ata la sección a la familia de D&D está en pocos sitios:

- **Especificación y tests de alcance.** `rpg-systems` excluye los juegos de otras familias, y el test «un
  libro solo en inglés es principal o de una editorial destacada» (`src/services/rpgLoader.test.ts`)
  rechazaría el catálogo completo en inglés.
- **El árbol.** `RpgTreePage` pasa a `buildRpgTree` todos los sistemas del índice; solo filtra los
  movimientos con el control «Sin OSR ni NSR».
- **`/rol`.** `RpgSectionPage` agrupa por familia los sistemas sin `movement` y, aparte, los que lo tienen.
- **Textos.** La descripción de `/rol`, la portada (`HomePage`, «sistemas de la familia de D&D») y
  `LegalPage` dicen que todo es de la familia de D&D. El aviso `UnofficialNotice` («Otros juegos de rol: no
  es un producto oficial de Dungeons & Dragons…») ya sirve para el bloque nuevo.
- **`line_publishers`.** Ya existe: son las editoriales de la línea propia de un OSR o NSR. Hoy
  `movementProblem` lo prohíbe en un sistema sin `movement`.

`/reglas` no se ve afectado: sus sistemas son listas cerradas (`RULES_DND_EDITIONS`, `RULES_OTHER_GAMES`,
`RULES_OSR_NSR` en `src/utils/rules.ts`) y las fichas solo enlazan a una hoja de reglas si el sistema tiene
respuestas.

## Goals / Non-Goals

**Goals:**

- Una marca de bloque en el esquema, comprobada por tests, que separe los dos bloques sin tocar los 58
  sistemas que ya existen.
- Que la regla de alcance del bloque nuevo («todo, de editoriales con licencia») se pueda comprobar con un
  test, como ya pasa con OSR y NSR.
- El árbol, `/rol` y los textos ajustados, y Aquelarre completo como prueba real del bloque.

**Non-Goals:**

- La Tierra Media, La Llamada, Traveller y Vampiro: cada uno va en su oleada.
- Una vista por mundo o franquicia que junte sistemas de los dos bloques.
- Rediseñar `/rol` para cientos de libros más (paginación, portada del bloque…): se decidirá con los datos
  de La Llamada o Vampiro delante.
- Programas comunitarios, revistas y novelas de estos juegos.
- Meter los juegos nuevos en `/reglas` o en el árbol.

## Decisions

### Marca de bloque: `dnd_family: false` en el sistema

Es un campo opcional del esquema `rpg-system` cuyo único valor posible es `false`. Si falta, el sistema es
de la familia de D&D. Con una función `isOtherGame(system)` en `src/utils/rpg.ts` lo leen la página, el
árbol y los tests.

- _Alternativa:_ un enum obligatorio `block` en todos los sistemas. Es más explícito, pero obliga a tocar
  58 fichas para decir lo obvio, y la skill tendría que recordarlo en cada alta de la familia.
- _Alternativa:_ deducirlo de las derivaciones (lo que no llega a D&D es de otra familia). Falla con
  Daggerheart, que es de la familia sin derivar de D&D, y la exploración descartó deducirlo.
- Un test impide que un sistema con `dnd_family: false` lleve `movement`, `official` u `official_catalog`.

### Editoriales con licencia: se reutiliza `line_publishers`

En el bloque nuevo, `line_publishers` lista las editoriales con licencia del juego en cualquier idioma: la
titular y las licenciatarias, con las editoriales españolas incluidas. Sin el campo, vale `[publisher]`,
como ya hace `linePublishers`. `movementProblem` deja de quejarse de `line_publishers` cuando el sistema es
de otros juegos, y una función nueva, `otherGameBookProblem(book, system)`, exige que **toda** edición sea
de una de esas editoriales.

- Así la frontera «núcleo + licenciatarios, sin comunitario» deja de ser una costumbre y se convierte en una
  comprobación: un libro de Miskatonic Repository tendría como editorial a su autor, que no está en la
  lista.
- _Alternativa:_ un campo nuevo, `licensed_publishers`. Significaría casi lo mismo que `line_publishers`, y
  tener dos nombres para «las editoriales de la línea de este juego» confundiría. Se descarta.
- La descripción del campo en el esquema se amplía a los dos usos.

### Alcance de los libros en los tests

El test «un libro solo en inglés es principal o de una editorial destacada» exime también a los sistemas
del bloque nuevo, como ya exime a las ediciones de D&D y a los movimientos. Un test nuevo aplica
`otherGameBookProblem` a los libros del bloque. Otro exige que las derivaciones de un sistema del bloque
nuevo apunten a sistemas del mismo bloque, para que el bloque no se mezcle con la genealogía de D&D.

Que no entren novelas, revistas ni juegos de mesa no se puede comprobar con un test: lo recogen la skill y
el inventario. El esquema ya limita `format` a libro, caja, pantalla, accesorio y PDF.

### Árbol: se filtra en la página, `buildRpgTree` no cambia

`RpgTreePage` quita los sistemas de `isOtherGame` antes de aplicar el control «Sin OSR ni NSR».
`buildRpgTree` ya ignora las derivaciones hacia sistemas que no recibe (`mainParent` y `edges` filtran por
`slugs`), así que sigue siendo puro y sus tests no cambian. Se añade un test de página: un sistema marcado
no sale en el árbol.

### `/rol`: dos bloques, un solo listado

En `RpgSectionPage`, la sección «Sistemas» se divide en dos subsecciones, cada una con su título con
`headingClass('title')`: «Familia de D&D» (las familias sin `movement` y, debajo, el grupo de OSR y NSR con
su nota, como ahora) y «Otras familias» (los otros juegos de rol por familia; «Otros juegos de rol» repetiría
el título de la página). La nota de OSR y NSR baja a `h4` dentro del primer bloque. El listado de libros, sus filtros y la
búsqueda siguen siendo uno: el filtro por sistema ya lista todos. No se añade un filtro por bloque, porque
con un solo juego no aporta nada; se reconsiderará con la Tierra Media.

### Textos

- La descripción de `/rol` y su meta pasan a describir juegos de rol que no son de Wizards, de la familia
  de D&D y de otras familias, con Aquelarre como ejemplo.
- La portada cambia el texto de su tarjeta de otros juegos para no decir «sistemas de la familia de D&D».
- `LegalPage` se ajusta igual.
- Los avisos de las fichas no cambian.

### Aquelarre

- Familia `aquelarre`, un sistema por edición con reglas distintas, cada uno con `dnd_family: false`,
  `licenses: []` salvo que alguna edición use una licencia abierta, y derivaciones `revision`, `compatible`
  o `major` entre sus ediciones.
- Libros en `data/rol/books/<sistema>/`, con las ediciones en castellano de todas sus editoriales y la
  edición en inglés si existe. Las fuentes son la web de la editorial, el listado de Archiroleros, la
  Biblioteca Nacional o el ISBN, y las tiendas. Cada edición en castellano se da de alta solo con una
  fuente que la confirme.
- Portadas en `public/images/rol/` convertidas con `just product-images`. Los enlaces de compra van solo a
  tiendas aceptadas para la sección: NoSoloRol, Amazon, Casa del Libro, JMR y DriveThruRPG para los PDF.
- Las fichas sin portada disponible van con su motivo en `data/cover-exceptions.json`.

## Risks / Trade-offs

- **`/rol` crece mucho en oleadas posteriores.** Vampiro y Traveller pueden doblar el listado. → Este
  cambio no lo resuelve a propósito. El listado ya filtra por sistema y búsqueda, y la paginación o una
  portada por bloque se decidirán cuando haya datos.
- **La marca por omisión.** Si alguien da de alta un juego de otra familia y olvida `dnd_family: false`,
  entra en el árbol como si fuera de la familia. → La skill lo pide en el alta, y un test exige que todo
  sistema de la familia sin `movement` ni `official` tenga derivaciones o esté en una lista corta de
  excepciones (hoy solo Daggerheart). Así un juego de otra familia sin marca y sin derivaciones falla.
- **Editoriales con varios nombres.** La Caja de Pandora, Nosolorol y Joc aparecen con grafías distintas en
  las fuentes. → Se fija una grafía en `line_publishers` y en las ediciones, y el test hace la comparación
  exacta.
- **Datos de Aquelarre incompletos.** Hay suplementos antiguos difíciles de fechar o sin ISBN. → Se aplican
  las fechas parciales que ya admite el esquema (año o mes) y el inventario marca lo dudoso, como en
  `/ediciones`.
- **SEO.** Más fichas sin autoridad pueden repartir el rastreo. → Aquelarre son decenas de fichas, no
  cientos, y es justo el contenido en castellano que no cubre nadie más. Se medirá antes de las oleadas
  grandes.
