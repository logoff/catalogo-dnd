# Tasks

## 1. Datos y validación

- [x] 1.1 Añadir `comparison` (`dnd`, `other`, `osr_nsr`, cada uno con `text` y `references`) y `note_references` en los términos a `rules-concept.jsonschema` y a `src/types/rules.ts`. Comprobación: los 31 conceptos actuales siguen validando.
- [x] 1.2 Validar las referencias de `comparison` y de `note_references` como las demás y pasar su texto por el vocabulario vigilado; exigir el párrafo de cada bloque con términos, salvo en los conceptos de una lista de pendientes que se vacía en cada PR. Comprobación: tests con un concepto de prueba sin bloque, con referencia inexistente y con vocabulario vigilado.
- [x] 1.3 Ampliar `just rules-coverage` con los bloques sin párrafo y los términos sin nota de cada concepto. Comprobación: la salida lista los 31 conceptos pendientes.

## 2. Página

- [x] 2.1 Sección «Cómo funciona en cada juego» en `RulesConceptPage`, después de «Definición», con un subtítulo por bloque en el orden de la sección, sus referencias y el aviso de juegos no oficiales; las `note_references` en la columna «Dónde» de la tabla. Comprobación: tests de la página con un concepto de tres bloques y otro de uno, y revisión en `just dev` en tema claro y oscuro.

## 3. Contenido

- [x] 3.1 Pruebas y tiradas (prueba de característica, tirada de salvación, ventaja, percepción pasiva, grado de éxito, suerte, cadena de dados y _duality dice_): párrafos por bloque y notas, desde las respuestas de los sistemas y, si falta, leyendo los libros. Comprobación: `just check` y revisión del usuario de ventaja y prueba de característica antes de seguir.
- [ ] 3.2 Combate (iniciativa, tirada de ataque, clase de armadura, GACO, ataque de oportunidad, acción adicional, dado de incremento, tirada de salvación contra muerte, descanso largo y valor de desafío). Comprobación: `just check`.
- [ ] 3.3 Personaje (puntuación de característica, clase, especie, trasfondo, habilidad, dote, multiclase, puntos de experiencia y don épico). Comprobación: `just check`.
- [ ] 3.4 Magia (espacio de conjuro, truco, escuela mágica y sintonización); vaciar la lista de pendientes. Comprobación: `just check` y `just rules-coverage` sin bloques sin párrafo.

## 4. Cierre

- [ ] 4.1 Actualizar la skill `add-rules` y CLAUDE.md con la comparación por bloques y las notas. Comprobación: `just check` y `just build` sin errores de hidratación.

## Workflow follow-up

- Una PR para la propuesta, otra para el código (grupos 1 y 2) y una por cada grupo de contenido, apiladas con `gh stack`; «Refs #219» o la incidencia que se abra para esto.
- Tras publicar, retomar la campaña de difusión de `/reglas` (enlaces `utm_campaign=reglas` ya preparados) y archivar el cambio con `/opsx:archive`.
