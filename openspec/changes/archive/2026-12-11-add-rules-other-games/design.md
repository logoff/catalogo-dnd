# Design

## Context

- La fase 1 (`add-rules-section`, archivada) dejó el modelo completo: temas,
  ejes, conceptos con términos por sistema, respuestas con `same_as` y
  `variants`, herencia por `derived_from` solo con `revision` y `compatible`
  (`src/utils/rules.ts`), referencias a libros del catálogo con impresión y
  página, citas literales solo de documentos con licencia abierta y avisos
  generados (`src/utils/rulesLicenses.ts`).
- `RULES_DND_EDITIONS` fija los sistemas con cobertura obligatoria; el
  índice ordena los sistemas por fecha y las páginas los muestran en una
  sola lista.
- `systemsInSpanish` (`src/utils/rulesValidation.ts`) considera publicado en
  castellano un sistema con cualquier edición en castellano de un libro
  básico, aunque esté anunciada para el futuro (Daggerheart, Devir, 2027).
- `RpgSystemPage` ya enlaza a la hoja de reglas cuando existe, con un texto
  pensado para ediciones de D&D («comparadas con otras ediciones»).
- Derivaciones de los sistemas de la fase (de `data/rol/systems/`):
  Pathfinder 1E es `compatible` con D&D 3.5; Starfinder 1E, `compatible` con
  Pathfinder 1E; Starfinder 2E, `compatible` con Pathfinder 2E; 13th Age 2E,
  `revision` de 13th Age; Tales of the Valiant y Level Up, `compatible` con
  D&D 5E (2014). Pathfinder 2E, Dungeon Crawl Classics y Shadowdark son
  `major_rewrite`; 13th Age, `inspiration`; Daggerheart no deriva de nada.
- Fuentes en la biblioteca: libros básicos de todos, en inglés y, cuando
  existe, en castellano (Devir para Pathfinder y Starfinder 1E, Holocubierta
  para 13th Age, Nosolorol para Tales of the Valiant, Other Selves para DCC).
  Daggerheart solo en inglés. Starfinder 2E, en descarga.

## Goals / Non-Goals

**Goals:**

- Los once sistemas de la fase responden a los 22 temas con el mismo rigor
  que las ediciones de D&D.
- Que la herencia ahorre trabajo sin ocultar diferencias.
- Que nadie confunda un juego de otra editorial con D&D oficial.

**Non-Goals:**

- Juegos OSR y NSR (fase 3) y enlaces inversos desde las fichas de libros
  (fase 4).
- Temas nuevos o cambios en los ejes de estilo.
- Citas literales de libros sin documento de referencia abierto registrado
  en `data/rol/licenses/` (los libros de Paizo, 13th Age, DCC, Shadowdark o el
  SRD de Daggerheart, cuya licencia comunitaria no es abierta).

## Decisions

### 1. Lista de sistemas con cobertura: D&D y otros juegos

`src/utils/rules.ts` gana `RULES_OTHER_GAMES` con los once sistemas, y
`RULES_SYSTEMS` reúne las dos listas. El test de cobertura recorre
`RULES_SYSTEMS`. Mientras se cargan los lotes, como en la fase 1, solo exige
los sistemas de la fase 2 que ya tienen alguna respuesta; una tarea final lo
vuelve estricto. Se descarta deducir la lista de los ficheros de
`data/reglas/sistemas/`, porque entonces olvidar un fichero no fallaría.

### 2. Comprobación de cada tema en los sistemas que heredan

Para los seis sistemas que heredan (Pathfinder 1E, Starfinder 1E y 2E,
13th Age 2E, Tales of the Valiant y Level Up), cada tema se comprueba en su
libro. Si la regla es igual, la respuesta propia lleva `same_as` con el
sistema del que hereda y las referencias a su propio libro, para que el
lector tenga la página de su edición; si difiere, lleva respuesta propia que
empieza por lo que cambia. La herencia sin respuesta propia queda solo como
red de seguridad en los datos, no como forma de cargar un tema. Se prefiere
`same_as` con referencias propias a heredar en silencio porque deja
constancia de que el tema se comprobó.

### 3. Pathfinder 2E: Remaster de referencia y original como variante

Las respuestas citan el Player Core (Remaster, 2023) en inglés y su edición
de Devir, el Manual de juego, que conserva la paginación; las del director de
juego citan el Manual de dirección de Devir (GM Core). Cuando la edición
original de 2019 difiere, una variante «Edición original (2019)» cita el Core
Rulebook en inglés y las Reglas Básicas de Devir. Los términos en castellano
salen del Manual de juego; si cambian respecto a la edición original, `note`
lo explica. Son libros distintos del catálogo, así que no hace falta
`impresiones.json`.

### 4. Castellano publicado según la fecha

`systemsInSpanish` solo cuenta las ediciones en castellano de libros básicos
sin fecha o con fecha igual o anterior a la del build (`virtual:build-date`
en la web y la fecha de hoy en los tests). Daggerheart queda en inglés hasta
2027 y pasará a exigir su forma en castellano sin tocar código.

### 5. D&D y otros juegos separados en las páginas

El índice marca cada sistema como edición de D&D o no (`isDndEdition`). La
portada, las páginas de tema, el comparador y las hojas muestran primero las
ediciones de D&D por fecha y después los otros juegos por fecha, con un
encabezado propio y la misma marca de «no es D&D oficial» que usa
`/rol`. El enlace de `RpgSystemPage` cambia su texto para los otros juegos
(«comparadas con D&D y otros juegos»).

### 6. Glosario y vocabulario

Los términos de los nuevos sistemas se añaden a los conceptos existentes. Los
conceptos nuevos se crean solo cuando un tema lo necesita (acciones de
Pathfinder 2E, Esperanza y Miedo de Daggerheart, dado de acción de DCC…), con
su nombre en castellano del SRD 5.2.1 si existe o, si no, el término oficial
en castellano más reciente que lo publicó, con su página; sin publicación en
castellano, el término en inglés. Cada lote se presenta al usuario con sus
dudas de traducción antes de cerrarlo.

### 7. Citas y avisos

Las definiciones pueden citar el Black Flag Reference Document y el A5E SRD,
publicados con licencias abiertas (ORC y CC-BY; CC-BY, OGL y ORC). Sus fichas
de `data/rol/licenses/` ganan los avisos (`notices`) con la atribución que
exige cada documento, copiada del propio documento.

## Risks / Trade-offs

- [Volumen: 11 sistemas × 22 temas, unas 240 respuestas] → Lotes por familia
  y tres PR (Paizo; 13th Age y derivados de 5E; Daggerheart, DCC y
  Shadowdark con perfiles e introducciones), cada uno revisado por el
  usuario.
- [Starfinder 2E aún sin PDF] → Su lote va el último dentro del de Paizo; si
  no está, se pospone sin bloquear el resto.
- [Traducciones de editoriales distintas para el mismo concepto] → Se
  recogen tal como se imprimieron, con `note` cuando confunden conceptos o son
  incoherentes, como en la fase 1.
- [Páginas de la biblioteca que no siguen la paginación impresa] → Se
  comprueba el número impreso renderizando la página cuando el texto no lo
  da, como en la fase 1.

## Migration Plan

Sin migración de datos: los ficheros nuevos se añaden y la cobertura se
endurece al final. Si un lote se retrasa, la sección sigue publicando los
sistemas completos y oculta los que no tienen respuestas.
