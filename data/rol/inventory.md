# Inventario de otros juegos de rol

Lista maestra de las licencias abiertas, los sistemas y los libros que
tendrán ficha en la sección «Otros juegos de rol». Una entrada con
«pendiente» en la columna Ficha aún no tiene su JSON en `data/rol/`.

Actualizado: 2026-12-23. Revisado con el usuario el 2026-11-19 (también las ediciones anteriores de D&D). Catálogos de Devir
consultados el 2026-11-19.

## Alcance

Sistemas de la familia de D&D: los que derivan de D&D o se publican bajo sus
licencias abiertas (OGL, SRD, ORC), y los grandes juegos de fantasía
comparables, como Daggerheart. De ellos entran los grandes y cualquiera con un
libro en castellano.

Otras familias (sistemas con `dnd_family: false`): juegos sin relación
genealógica con D&D que se cubren por oleadas (Aquelarre, la Tierra Media, La
Llamada de Cthulhu, Traveller, Vampiro/Mundo de Tinieblas). De cada uno entra
todo su catálogo de rol en inglés y en castellano (libros, cajas y accesorios
de juego, impresos o en PDF de la editorial), siempre de la editorial titular o
de las que tienen licencia (`line_publishers`). Fuera los programas
comunitarios, las novelas, los juegos de mesa y de cartas y las revistas. No
entran en el árbol genealógico ni en las reglas comparadas.

Juegos OSR y NSR (sistemas con `movement`): el OSR deriva de una edición de
D&D y sigue siendo compatible, directamente o a través de otro OSR; el NSR
solo se inspira en ellas. La frontera es difusa y la etiqueta es una
orientación del catálogo. De ellos entra todo lo publicado en castellano y la
línea impresa propia de cada juego en inglés (la de su editorial o las de
`line_publishers`), con su formato y al menos una edición impresa; fuera el
material de terceros solo en inglés y lo que solo existe en PDF. Cuando la
editorial libera un libro gratis en Codex de la Marca, la edición lo enlaza
con `free_download`, aparte de las tiendas.

La Marca del Este: de los juegos del grupo (Aventuras en la Marca del Este,
Leyendas y Crónicas de la Marca del Este y La Marca Estelar) entra todo lo
oficial, también los accesorios (formato `accessory`), las novelas y los PDF
que han liberado en Codex de la Marca; fuera el material no oficial de la
comunidad. Solo sus libros enlazan a Tesoros de la Marca, la tienda del grupo,
que no tiene afiliado.

Libros: todo lo publicado o anunciado en castellano de esos sistemas, y de lo
que solo está en inglés, los principales (básicos y caja de inicio) de los
sistemas grandes. Sin packs de tienda, suscripciones ni contenido solo
digital de plataformas comunitarias.

## Leyenda

- **Fuente:** página oficial del titular o la editorial; solo si no existe,
  una tienda.
- **Nota:** «por confirmar» marca datos que hay que verificar al hacer la
  ficha.

## Licencias

| #   | Nombre                                       | Tipo                    | Titular                                     | Año  | Relación                                    | Fuente                                                                                                                    | Ficha                                     | Nota                                                                    |
| --- | -------------------------------------------- | ----------------------- | ------------------------------------------- | ---- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | ----------------------------------------------------------------------- |
| 1   | Open Game License 1.0a                       | licencia                | Wizards of the Coast                        | 2000 | —                                           | [SRD 5.1 (PDF con la OGL)](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf)                                 | ogl-1-0a                                  | Crisis de la OGL 1.1 en enero de 2023; Wizards dio marcha atrás.        |
| 2   | Creative Commons Attribution 4.0 (CC BY 4.0) | licencia                | Creative Commons                            | 2013 | —                                           | [Creative Commons](https://creativecommons.org/licenses/by/4.0/)                                                          | cc-by-4-0                                 | Bajo ella se publican el SRD 5.1 (desde 2023) y el SRD 5.2.             |
| 3   | ORC License                                  | licencia                | Paizo (Azora Law)                           | 2023 | —                                           | [Paizo](https://paizo.com/orclicense)                                                                                     | orc                                       | Fecha exacta y depositario por confirmar.                               |
| 4   | System Reference Document 3.5                | documento de referencia | Wizards of the Coast                        | 2003 | bajo OGL 1.0a                               | [copia del original de Wizards](https://archive.org/details/dnd35srd)                                                     | srd-3-5                                   | Necesaria como origen de Pathfinder 1E.                                 |
| 5   | System Reference Document 5.1                | documento de referencia | Wizards of the Coast                        | 2016 | bajo OGL 1.0a y, desde 2023, bajo CC BY 4.0 | [D&D Beyond](https://www.dndbeyond.com/srd)                                                                               | srd-5-1                                   |                                                                         |
| 6   | System Reference Document 5.2                | documento de referencia | Wizards of the Coast                        | 2025 | bajo CC BY 4.0                              | [D&D Beyond](https://www.dndbeyond.com/srd)                                                                               | srd-5-2                                   | Reglas de 2024.                                                         |
| 7   | Black Flag Reference Document                | documento de referencia | Kobold Press                                | 2023 | bajo ORC y, más tarde, también CC BY 4.0    | [Kobold Press](https://koboldpress.com/kpstore/product/black-flag-reference-document-pdf/)                                | black-flag-reference-document             | Base de Tales of the Valiant. Fecha del paso a CC BY por confirmar.     |
| 8   | Darrington Press Community Gaming License    | licencia comunitaria    | Darrington Press                            | 2024 | —                                           | [Darrington Press](https://darringtonpress.com/license)                                                                   | darrington-press-community-gaming-license | Versión 2.0 con Hope & Fear (agosto de 2026); revocable por el titular. |
| 9   | Daggerheart System Reference Document        | documento de referencia | Darrington Press                            | 2025 | bajo DPCGL                                  | [Daggerheart](https://www.daggerheart.com/srd)                                                                            | daggerheart-srd                           | SRD 1.0 (2025) y 2.0 (2026).                                            |
| 10  | Level Up A5E SRD                             | documento de referencia | EN Publishing                               | 2023 | bajo CC BY 4.0                              | [A5ESRD](https://a5esrd.com/)                                                                                             | a5e-srd                                   | Sustituye al SRD de Level Up bajo OGL 1.0a (2022).                      |
| 11  | System Reference Document 3.0                | documento de referencia | Wizards of the Coast                        | 2000 | bajo OGL 1.0 y enseguida 1.0a               | [wizards.com (copia de 2001)](https://web.archive.org/web/20010429025529/http://www.wizards.com:80/D20/article.asp?x=srd) | srd-3-0                                   | Base de D&D 3.ª edición.                                                |
| 12  | CC BY-SA 4.0                                 | licencia                | Creative Commons                            | 2013 | —                                           | [Creative Commons](https://creativecommons.org/licenses/by-sa/4.0/)                                                       | cc-by-sa-4-0                              | La usa Cairn.                                                           |
| 13  | Old-School Essentials Third Party License    | licencia comunitaria    | Necrotic Gnome                              | 2020 | —                                           | [Necrotic Gnome](https://necroticgnome.com/products/old-school-essentials-third-party-license)                            | ose-third-party-license                   | Fecha de la guía para publicar (marzo de 2020).                         |
| 14  | Shadowdark RPG Third-Party License           | licencia comunitaria    | The Arcane Library                          | 2023 | —                                           | [preguntas frecuentes](https://thearcanelibrary.com/blogs/shadowdark-blog/faq-on-the-shadowdark-rpg-third-party-license)  | shadowdark-third-party-license            | Versión 1.1.                                                            |
| 15  | MÖRK BORG Third Party License                | licencia comunitaria    | Ockult Örtmästare Games y Stockholm Kartell | 2020 | —                                           | [Mörk Borg](https://morkborg.com/license/)                                                                                | mork-borg-third-party-license             | Primera copia en archive.org de septiembre de 2020.                     |
| 16  | CY_BORG Third Party License                  | licencia comunitaria    | Stockholm Kartell                           | 2022 | —                                           | [Mörk Borg](https://morkborg.com/cb-license/)                                                                             | cy-borg-third-party-license               | Primera copia en archive.org de abril de 2022.                          |

## Sistemas

| #   | Sistema                            | Familia                            | Editorial                          | Año  | Licencias                                                | Deriva de                                                   | Castellano                       | Fuente                                                                                           | Ficha                              | Nota                                                                                     |
| --- | ---------------------------------- | ---------------------------------- | ---------------------------------- | ---- | -------------------------------------------------------- | ----------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------- | ---------------------------------------------------------------------------------------- |
| 2   | D&D 5E (2014)                      | Dungeons & Dragons                 | Wizards of the Coast               | 2014 | SRD 5.1 (OGL 1.0a; CC BY 4.0 desde 2023)                 | —                                                           | catálogo oficial                 | [catálogo oficial](https://catalogodnd.es/2014)                                                  | dnd-5e-2014                        | Enlaza a `/2014`.                                                                        |
| 3   | D&D 5E (2024)                      | Dungeons & Dragons                 | Wizards of the Coast               | 2024 | SRD 5.2 (CC BY 4.0)                                      | D&D 5E (2014): revisión compatible                          | catálogo oficial                 | [catálogo oficial](https://catalogodnd.es/2024)                                                  | dnd-5e-2024                        | Enlaza a `/2024`.                                                                        |
| 4   | Pathfinder 1E                      | Pathfinder                         | Paizo                              | 2009 | OGL 1.0a                                                 | D&D 3.5 (OGL): reescrito pero compatible                    | sí (Devir)                       | [Paizo](https://paizo.com/pathfinder)                                                            | pathfinder-1e                      |                                                                                          |
| 5   | Pathfinder 2E                      | Pathfinder                         | Paizo                              | 2019 | OGL 1.0a; ORC desde el Remaster (2023)                   | Pathfinder 1E: cambio mayor de reglas                       | sí (Devir)                       | [Paizo](https://paizo.com/pathfinder)                                                            | pathfinder-2e                      | Fecha del cambio a ORC por confirmar.                                                    |
| 6   | Starfinder 1E                      | Starfinder                         | Paizo                              | 2017 | OGL 1.0a                                                 | Pathfinder 1E: reescrito pero compatible                    | sí (Devir)                       | [Paizo](https://paizo.com/starfinder)                                                            | starfinder-1e                      |                                                                                          |
| 7   | Starfinder 2E                      | Starfinder                         | Paizo                              | 2025 | ORC                                                      | Pathfinder 2E: reescrito pero compatible                    | no consta                        | [Paizo](https://paizo.com/starfinder)                                                            | starfinder-2e                      |                                                                                          |
| 8   | Tales of the Valiant               | Tales of the Valiant               | Kobold Press                       | 2024 | Black Flag Reference Document (ORC; también CC BY 4.0)   | D&D 5E (2014) (SRD 5.1): reescrito pero compatible          | sí (Nosolorol, 2026)             | [Nosolorol](https://www.nosolorol.com/talesofthevaliant)                                         | tales-of-the-valiant               |                                                                                          |
| 9   | Daggerheart                        | Daggerheart                        | Darrington Press                   | 2025 | Daggerheart SRD (DPCGL)                                  | — (sin derivación directa)                                  | anunciado (Devir, 2027)          | [Daggerheart](https://www.daggerheart.com/)                                                      | daggerheart                        | Fecha en castellano sin confirmar por Devir.                                             |
| 10  | Level Up: Advanced 5th Edition     | Level Up                           | EN Publishing                      | 2022 | OGL 1.0a (2022); Level Up A5E SRD (CC BY 4.0) desde 2023 | D&D 5E (2014): reescrito pero compatible                    | no consta                        | [A5ESRD](https://a5esrd.com/)                                                                    | level-up-a5e                       | Sistema grande (decidido el 2026-11-19).                                                 |
| 11  | 13th Age                           | 13th Age                           | Pelgrane Press                     | 2013 | OGL 1.0a (por confirmar)                                 | D&D 3.5 / 4E: inspiración (por confirmar)                   | sí (Holocubierta)                | [Pelgrane Press](https://pelgranepress.com/13th-age/)                                            | 13th-age                           | 1.ª edición en castellano. La 2.ª edición (2025) tiene ficha propia.                     |
| 12  | El Resurgir del Dragón             | El Resurgir del Dragón             | Nosolorol                          | 2018 | SRD 5.1                                                  | D&D 5E (2014) (SRD 5.1): reescrito pero compatible          | sí (Nosolorol)                   | [Nosolorol](https://www.nosolorol.com/es/127-el-resurgir-del-dragon)                             | el-resurgir-del-dragon             | Juego propio de Nosolorol basado en el SRD 5.1; añadido al cargar su lote.               |
| 13  | 13th Age 2E                        | 13th Age                           | Pelgrane Press                     | 2025 | OGL 1.0a (SRD de 1.ª edición)                            | 13th Age: revisión                                          | no consta                        | [Pelgrane Press](https://pelgranepress.com/13th-age-second-edition/)                             | 13th-age-2e                        | Libro básico en dos tomos. No está en las tiendas de afiliados (revisado el 2026-11-20). |
| 14  | Old-School Essentials              | Old-School Essentials              | Necrotic Gnome                     | 2019 | ogl-1-0a, ose-third-party-license                        | D&D básico: reescrito pero compatible                       | no consta                        | [Necrotic Gnome](https://necroticgnome.com/pages/about-old-school-essentials)                    | old-school-essentials              | OSR                                                                                      |
| 15  | Dolmenwood                         | Dolmenwood                         | Necrotic Gnome                     | 2024 | —                                                        | Old-School Essentials: reescrito pero compatible            | no consta                        | [Necrotic Gnome](https://necroticgnome.com/)                                                     | dolmenwood                         | OSR                                                                                      |
| 16  | Labyrinth Lord                     | Labyrinth Lord                     | Goblinoid Games                    | 2007 | ogl-1-0a                                                 | D&D básico: reescrito pero compatible                       | no consta                        | [Goblinoid Games](https://www.goblinoidgames.com/)                                               | labyrinth-lord                     | OSR                                                                                      |
| 17  | Basic Fantasy Role-Playing Game    | Basic Fantasy Role-Playing Game    | Basic Fantasy Project              | 2006 | ogl-1-0a                                                 | D&D básico: reescrito pero compatible                       | no consta                        | [Basic Fantasy Project](https://www.basicfantasy.org/)                                           | basic-fantasy                      | OSR                                                                                      |
| 18  | Swords & Wizardry                  | Swords & Wizardry                  | Mythmere Games                     | 2008 | ogl-1-0a                                                 | D&D original: reescrito pero compatible                     | no consta                        | [Frog God Games](https://www.froggodgames.com/)                                                  | swords-and-wizardry                | OSR                                                                                      |
| 19  | OSRIC                              | OSRIC                              | Mythmere Games                     | 2006 | ogl-1-0a                                                 | AD&D 1.ª edición: reescrito pero compatible                 | no consta                        | [Black Blade Publishing](https://www.black-blade-publishing.com/)                                | osric                              | OSR                                                                                      |
| 20  | Castles & Crusades                 | Castles & Crusades                 | Troll Lord Games                   | 2004 | ogl-1-0a                                                 | D&D 3.ª edición: cambio mayor de reglas                     | no consta                        | [Troll Lord Games](https://www.trolllord.com/)                                                   | castles-and-crusades               | OSR                                                                                      |
| 21  | Dungeon Crawl Classics             | Dungeon Crawl Classics             | Goodman Games                      | 2012 | ogl-1-0a                                                 | D&D 3.ª edición: cambio mayor de reglas                     | sí (Other Selves)                | [Goodman Games](https://goodman-games.com/)                                                      | dungeon-crawl-classics             | OSR                                                                                      |
| 22  | Shadowdark                         | Shadowdark                         | The Arcane Library                 | 2023 | shadowdark-third-party-license                           | D&D 5E (2014): cambio mayor de reglas                       | no consta                        | [The Arcane Library](https://www.thearcanelibrary.com/pages/shadowdark)                          | shadowdark                         | OSR                                                                                      |
| 23  | Lamentations of the Flame Princess | Lamentations of the Flame Princess | Lamentations of the Flame Princess | 2010 | ogl-1-0a                                                 | D&D básico: reescrito pero compatible                       | no consta                        | [Lamentations of the Flame Princess](https://www.lotfp.com/)                                     | lamentations-of-the-flame-princess | OSR                                                                                      |
| 24  | Hyperborea                         | Hyperborea                         | North Wind Adventures              | 2012 | ogl-1-0a                                                 | AD&D 1.ª edición: reescrito pero compatible                 | no consta                        | [North Wind Adventures](https://www.hyperborea.tv/)                                              | hyperborea                         | OSR                                                                                      |
| 25  | Worlds Without Number              | Worlds Without Number              | Sine Nomine Publishing             | 2020 | —                                                        | D&D básico: cambio mayor de reglas                          | no consta                        | [Sine Nomine Publishing](https://www.drivethrurpg.com/en/publisher/2779/sine-nomine-publishing)  | worlds-without-number              | OSR                                                                                      |
| 26  | Knave                              | Knave                              | Questing Beast                     | 2018 | —                                                        | D&D básico: cambio mayor de reglas                          | no consta                        | [Questing Beast](https://questingbeast.substack.com/)                                            | knave                              | OSR                                                                                      |
| 27  | Aventuras en la Marca del Este     | Aventuras en la Marca del Este     | Holocubierta Ediciones             | 2010 | ogl-1-0a                                                 | Labyrinth Lord: reescrito pero compatible                   | sí                               | [La Marca del Este](https://lamarcadeleste.com/)                                                 | aventuras-en-la-marca-del-este     | OSR                                                                                      |
| 28  | Into the Odd                       | Into the Odd                       | Free League                        | 2014 | —                                                        | D&D básico: inspiración                                     | no consta                        | [Free League](https://freeleaguepublishing.com/games/into-the-odd/)                              | into-the-odd                       | NSR                                                                                      |
| 29  | Electric Bastionland               | Electric Bastionland               | Bastionland Press                  | 2020 | —                                                        | Into the Odd: reescrito pero compatible                     | sí (Cursed Ink)                  | [Bastionland Press](https://www.bastionland.com/)                                                | electric-bastionland               | NSR                                                                                      |
| 30  | Cairn                              | Cairn                              | Yochai Gal                         | 2020 | cc-by-sa-4-0                                             | Into the Odd: reescrito pero compatible; Knave: inspiración | no consta                        | [Cairn](https://cairnrpg.com/)                                                                   | cairn                              | NSR                                                                                      |
| 31  | Mausritter                         | Mausritter                         | Losing Games                       | 2020 | —                                                        | Into the Odd: reescrito pero compatible                     | sí (El Refugio de Ryhope)        | [Mausritter](https://mausritter.com/)                                                            | mausritter                         | NSR                                                                                      |
| 32  | Mörk Borg                          | Mörk Borg                          | Free League                        | 2020 | mork-borg-third-party-license                            | D&D básico: inspiración                                     | anunciado (El Refugio de Ryhope) | [Mörk Borg](https://morkborg.com/)                                                               | mork-borg                          | NSR                                                                                      |
| 33  | Cy_Borg                            | Cy_Borg                            | Free League                        | 2022 | cy-borg-third-party-license                              | Mörk Borg: reescrito pero compatible                        | no consta                        | [Mörk Borg](https://morkborg.com/)                                                               | cy-borg                            | NSR                                                                                      |
| 34  | Mythic Bastionland                 | Mythic Bastionland                 | Bastionland Press                  | 2025 | —                                                        | Electric Bastionland: reescrito pero compatible             | no consta                        | [Bastionland Press](https://www.bastionland.com/)                                                | mythic-bastionland                 | NSR                                                                                      |
| 35  | Cairn 2E                           | cairn                              | Cairn Press                        | 2024 | cc-by-sa-4-0                                             | Cairn: revisión                                             | no consta                        | [Cairn](https://cairnrpg.com/)                                                                   | cairn-2e                           | NSR                                                                                      |
| 36  | Knave 2E                           | Knave                              | Questing Beast Games               | 2024 | —                                                        | Knave: revisión                                             | no consta                        | [DriveThruRPG](https://www.drivethrurpg.com/en/product/484910/knave-second-edition-2e)           | knave-2e                           | OSR                                                                                      |
| 37  | The Black Hack                     | The Black Hack                     | Gold Piece Publications            | 2016 | ogl-1-0a                                                 | D&D original: cambio mayor de reglas                        | no consta                        | [DriveThruRPG](https://www.drivethrurpg.com/en/product/255088/the-black-hack-second-edition)     | the-black-hack                     | OSR                                                                                      |
| 38  | Leyendas de la Marca del Este      | Crónicas de la Marca del Este      | Holocubierta Ediciones             | 2017 | ogl-1-0a                                                 | Castles & Crusades: reescrito pero compatible               | sí                               | [La Marca del Este](https://lamarcadeleste.com/2017/12/leyendas-de-la-marca.html)                | leyendas-de-la-marca-del-este      | OSR                                                                                      |
| 39  | Crónicas de la Marca del Este      | Crónicas de la Marca del Este      | La Marca del Este                  | 2022 | ogl-1-0a                                                 | Leyendas de la Marca del Este: revisión                     | sí                               | [Codex de la Marca](https://codexdelamarca.com/posts/cronicas-marca/)                            | cronicas-de-la-marca-del-este      | OSR                                                                                      |
| 40  | La Marca Estelar                   | La Marca Estelar                   | Holocubierta Ediciones             | 2016 | —                                                        | Aventuras en la Marca del Este: cambio mayor de reglas      | sí                               | [La Marca del Este](https://lamarcadeleste.com/2016/06/la-marca-estelar-este-viernes-ya-la.html) | la-marca-estelar                   | OSR                                                                                      |
| 41  | Axis Mundi                         | Axis Mundi                         | 77 Mundos                          | 2022 | ogl-1-0a                                                 | D&D básico: reescrito pero compatible (OGL)                 | sí                               | [77 Mundos](https://77mundos.es/categoria-producto/axis-mundi/)                                  | axis-mundi                         | Retroclón español (issue #160).                                                          |
| 42  | Vieja Escuela                      | Vieja Escuela                      | Grapas y Mapas                     | 2026 | ogl-1-0a; cc-by-sa-4-0                                   | D&D original: reescrito pero compatible (OGL)               | sí                               | [Vieja Escuela](https://viejaescuela.nogarung.com/)                                              | vieja-escuela                      | Retroclón minimalista español; fecha de la edición revisada.                             |
| 43  | Kaylos OSR                         | Kaylos OSR                         | El Artesano del Rey                | 2024 | —                                                        | Cairn: inspiración                                          | sí                               | [Verkami](https://www.verkami.com/projects/39488-kaylos-osr)                                     | kaylos-osr                         | Sistema propio de d6 (NSR), financiado en Verkami.                                       |
| 44  | Helvéczia                          | Helvéczia                          | Outremer Ediciones                 | 2022 | —                                                        | D&D 3.ª edición: cambio mayor de reglas                     | sí                               | [Outremer](https://outremer.es/producto/helveczia-el-juego-de-rol-de-fantasia-picaresca/)        | helveczia                          | Original húngaro (2013); edición española financiada en Verkami.                         |
| 45  | Eirendor                           | Eirendor                           | Yipikayei                          | 2016 | srd-5-1                                                  | D&D 5E (2014): reescrito pero compatible (SRD 5.1)          | sí                               | [Verkami](https://www.verkami.com/projects/15028-eirendor-el-albor-de-la-quinta-edad)            | eirendor                           | Basado en la 5E; financiado en Verkami.                                                  |
| 46  | Trasgos y Mazmorras                | Trasgos y Mazmorras                | Trasgotauro                        | 2016 | —                                                        | AD&D 2.ª edición: reescrito pero compatible                 | sí                               | [Trasgotauro](https://trasgotauro.com/rollplay/)                                                 | trasgos-y-mazmorras                | Retroclón español de AD&D; versión 1.0 de 2016.                                          |
| 47  | Black Sword Hack                   | Black Sword Hack                   | The Merry Mushmen                  | 2020 | —                                                        | The Black Hack: reescrito pero compatible                   | sí (The Hills Press)             | [DriveThruRPG](https://www.drivethrurpg.com/en/product/331118/black-sword-hack)                  | black-sword-hack                   | OSR; entra por su edición en castellano.                                                 |
| 48  | For Coin & Blood                   | For Coin & Blood                   | Gallant Knight Games               | 2018 | —                                                        | Swords & Wizardry: reescrito pero compatible                | sí (The Hills Press)             | [Gallant Knight Games](https://gallantknightgames.com/products/for-coin-blood-second-edition)    | for-coin-and-blood                 | OSR; entra por su edición en castellano.                                                 |
| 49  | Runecairn                          | Runecairn                          | Colin Le Sueur                     | 2021 | —                                                        | Cairn: reescrito pero compatible                            | sí (Outremer)                    | [DriveThruRPG](https://www.drivethrurpg.com/en/product/385682/runecairn-wardensaga)              | runecairn                          | NSR; entra por su edición en castellano.                                                 |
| 50  | The Electrum Archive               | The Electrum Archive               | Cult of the Lizard King            | 2022 | —                                                        | Cairn: reescrito pero compatible                            | sí (Outremer)                    | [Outremer](https://outremer.es/producto/el-archivo-de-electro/)                                  | the-electrum-archive               | NSR; zine; entra por su edición en castellano.                                           |
| 51  | Dungeon Hack                       | Dungeon Hack                       | Yipikayei                          | 2018 | —                                                        | Estrellas Errantes: cambio mayor de reglas                  | sí                               | [Verkami](https://www.verkami.com/projects/21054)                                                | dungeon-hack                       | OSR español; vía Estrellas Errantes.                                                     |
| 52  | Estrellas Errantes                 | Estrellas Errantes                 | Yipikayei                          | 2017 | —                                                        | The Black Hack: cambio mayor de reglas                      | sí                               | [Sinergia de Rol](http://www.sinergiaderol.com/juegosgratuitos/j-estrellaserrantes.html)         | estrellas-errantes                 | OSR español de ciencia ficción; base de Dungeon Hack.                                    |

## Libros principales solo en inglés (lote 1)

Los principales con edición en castellano están en el lote 2: una sola ficha
por libro, con todas sus ediciones.

| #   | Título              | Sistema              | Tipo           | Editorial      | Año  | Castellano    | Fuente                                                               | Ficha                         | Nota                                                            |
| --- | ------------------- | -------------------- | -------------- | -------------- | ---- | ------------- | -------------------------------------------------------------------- | ----------------------------- | --------------------------------------------------------------- |
| 1   | Beginner Box        | Pathfinder 2E        | caja de inicio | Paizo          | 2020 | por confirmar | [Paizo](https://paizo.com/pathfinder)                                | beginner-box-2e               | Devir solo tiene la caja del Remaster; ver si es la misma obra. |
| 2   | Player Core         | Starfinder 2E        | básico         | Paizo          | 2025 | no consta     | [Paizo](https://paizo.com/starfinder)                                | starfinder-player-core        |                                                                 |
| 3   | GM Core             | Starfinder 2E        | básico         | Paizo          | 2025 | no consta     | [Paizo](https://paizo.com/starfinder)                                | starfinder-gm-core            | Fecha por confirmar.                                            |
| 4   | Alien Core          | Starfinder 2E        | básico         | Paizo          | 2025 | no consta     | [Paizo](https://paizo.com/starfinder)                                | alien-core                    | Título y fecha por confirmar.                                   |
| 5   | Game Master's Guide | Tales of the Valiant | básico         | Kobold Press   | 2025 | no consta     | [Kobold Press](https://koboldpress.com/)                             | tov-gm-guide                  | Fecha por confirmar.                                            |
| 6   | Adventurer's Guide  | Level Up             | básico         | EN Publishing  | 2022 | no consta     | [EN Publishing](https://www.levelup5e.com/)                          | a5e-adventurers-guide         |                                                                 |
| 7   | Trials & Treasures  | Level Up             | básico         | EN Publishing  | 2022 | no consta     | [EN Publishing](https://www.levelup5e.com/)                          | a5e-trials-and-treasures      |                                                                 |
| 8   | Monstrous Menagerie | Level Up             | básico         | EN Publishing  | 2022 | no consta     | [EN Publishing](https://www.levelup5e.com/)                          | a5e-monstrous-menagerie       |                                                                 |
| 9   | 13th Age Bestiary   | 13th Age             | básico         | Pelgrane Press | 2014 | no consta     | [Pelgrane Press](https://pelgranepress.com/13th-age/)                | 13th-age-bestiary             |                                                                 |
| 10  | Heroes' Handbook    | 13th Age 2E          | básico         | Pelgrane Press | 2025 | no consta     | [Pelgrane Press](https://pelgranepress.com/13th-age-second-edition/) | 13th-age-2e-heroes-handbook   |                                                                 |
| 11  | Gamemaster's Guide  | 13th Age 2E          | básico         | Pelgrane Press | 2025 | no consta     | [Pelgrane Press](https://pelgranepress.com/13th-age-second-edition/) | 13th-age-2e-gamemasters-guide |                                                                 |

## Kobold Press solo en inglés (lote 1b)

Editorial de 5E destacada: entra su catálogo impreso principal aunque solo
esté en inglés. Escribió para Wizards _Hoard of the Dragon Queen_ y _The Rise
of Tiamat_ (2014), que ya están en el catálogo oficial. Sus libros traducidos
por Nosolorol están en el lote 2. Fuente común: [Kobold Press](https://koboldpress.com/kpstore/product-category/dungeons-dragons/5th-edition/)
y la [lista de Wikipedia](https://en.wikipedia.org/wiki/Kobold_Press).

| #   | Título                         | Sistema       | Tipo         | Año  | Ficha                            | Nota                                         |
| --- | ------------------------------ | ------------- | ------------ | ---- | -------------------------------- | -------------------------------------------- |
| 1   | Tome of Beasts 2               | D&D 5E (2014) | suplemento   | 2020 | tome-of-beasts-2                 |                                              |
| 2   | Tome of Beasts 3               | D&D 5E (2014) | suplemento   | 2022 | tome-of-beasts-3                 |                                              |
| 3   | Creature Codex                 | D&D 5E (2014) | suplemento   | 2018 | creature-codex                   |                                              |
| 4   | Tome of Heroes                 | D&D 5E (2014) | suplemento   | 2022 | tome-of-heroes                   |                                              |
| 5   | Vault of Magic                 | D&D 5E (2014) | suplemento   | 2021 | vault-of-magic                   | Año por confirmar.                           |
| 6   | Warlock Grimoire               | D&D 5E (2014) | suplemento   | 2019 | warlock-grimoire                 | Por confirmar si es libro impreso principal. |
| 7   | Midgard Worldbook              | D&D 5E (2014) | ambientación | 2018 | midgard-worldbook                |                                              |
| 8   | Midgard Heroes Handbook        | D&D 5E (2014) | suplemento   | 2018 | midgard-heroes-handbook          |                                              |
| 9   | Southlands Worldbook           | D&D 5E (2014) | ambientación | 2023 | southlands-worldbook             | Año por confirmar.                           |
| 10  | Book of Ebon Tides             | D&D 5E (2014) | ambientación | 2022 | book-of-ebon-tides               |                                              |
| 11  | Courts of the Shadow Fey       | D&D 5E (2014) | aventura     | 2019 | courts-of-the-shadow-fey         |                                              |
| 12  | Midgard Sagas                  | D&D 5E (2014) | aventura     | 2018 | midgard-sagas                    |                                              |
| 13  | Demon Cults & Secret Societies | D&D 5E (2014) | suplemento   | 2017 | demon-cults-and-secret-societies |                                              |
| 14  | Streets of Zobeck              | D&D 5E (2014) | aventura     | 2017 | streets-of-zobeck                |                                              |
| 15  | 12 Peculiar Towers             | D&D 5E (2014) | aventura     | 2018 | 12-peculiar-towers               |                                              |
| 16  | Prepared 2                     | D&D 5E (2014) | aventura     | 2017 | prepared-2                       |                                              |

## Libros en castellano (lote 2)

Todo lo publicado o anunciado en castellano de los sistemas del inventario.
Una ficha por libro (los tomos de una senda de aventuras tienen ficha propia).
Fecha, ISBN y obra original se completan al hacer cada ficha.

### Pathfinder 2E (Devir)

Fuente: [catálogo de Pathfinder 2.ª edición de Devir](https://devir.es/pathfinder-2-ed)
y su buscador (consultados el 2026-11-19); originales en la [tienda de Paizo](https://store.paizo.com/)
y la [wiki de Pathfinder](https://pathfinderwiki.com/). Completo.

| #   | Título en castellano                                      | Tipo           | Original                                  | Ficha                      |
| --- | --------------------------------------------------------- | -------------- | ----------------------------------------- | -------------------------- |
| 1   | Bestiario                                                 | básico         | Bestiary                                  | bestiary-2e                |
| 2   | La Era de las Cenizas 1: La colina del Caballero Infernal | aventura       | Age of Ashes 1: Hellknight Hill           | hellknight-hill            |
| 3   | La caída de Piedraplaga                                   | aventura       | The Fall of Plaguestone                   | fall-of-plaguestone        |
| 4   | Reglas básicas                                            | básico         | Core Rulebook                             | core-rulebook-2e           |
| 5   | Guía del mundo de Presagios Perdidos                      | ambientación   | Lost Omens World Guide                    | lost-omens-world-guide     |
| 6   | La Era de las Cenizas 2: La secta de las cenizas          | aventura       | Age of Ashes 2: Cult of Cinders           | cult-of-cinders            |
| 7   | La Era de las Cenizas 3: El mañana debe arder             | aventura       | Age of Ashes 3: Tomorrow Must Burn        | tomorrow-must-burn         |
| 8   | Guía de personajes de Presagios Perdidos                  | ambientación   | Lost Omens Character Guide                | lost-omens-character-guide |
| 9   | La Era de las Cenizas 4: Fuegos de la ciudad embrujada    | aventura       | Age of Ashes 4: Fires of the Haunted City | fires-of-the-haunted-city  |
| 10  | La Era de las Cenizas 5: Contra la Tríada Escarlata       | aventura       | Age of Ashes 5: Against the Scarlet Triad | against-the-scarlet-triad  |
| 11  | La Era de las Cenizas 6: Promesas incumplidas             | aventura       | Age of Ashes 6: Broken Promises           | broken-promises            |
| 12  | Presagios perdidos: Dioses y magia                        | ambientación   | Lost Omens Gods & Magic                   | lost-omens-gods-and-magic  |
| 13  | Guía de dirección del juego                               | básico         | Gamemastery Guide                         | gamemastery-guide          |
| 14  | Bestiario 2                                               | suplemento     | Bestiary 2                                | bestiary-2                 |
| 15  | Guía del jugador avanzada                                 | suplemento     | Advanced Player's Guide                   | advanced-players-guide     |
| 16  | Lo que se arrastra                                        | aventura       | The Slithering                            | the-slithering             |
| 17  | Problemas en Otari                                        | aventura       | Troubles in Otari                         | troubles-in-otari          |
| 18  | La Extensión de Mwangi                                    | ambientación   | Lost Omens The Mwangi Expanse             | mwangi-expanse             |
| 19  | Malevolencia                                              | aventura       | Malevolence                               | malevolence                |
| 20  | Secretos de la magia                                      | suplemento     | Secrets of Magic                          | secrets-of-magic           |
| 21  | Armas y mecanismos                                        | suplemento     | Guns & Gears                              | guns-and-gears             |
| 22  | El libro de los muertos                                   | suplemento     | Book of the Dead                          | book-of-the-dead           |
| 23  | Las bóvedas de la Abominación                             | aventura       | Abomination Vaults                        | abomination-vaults         |
| 24  | Archivo oscuro                                            | suplemento     | Dark Archive                              | dark-archive               |
| 25  | La corona del rey kóbold                                  | aventura       | Crown of the Kobold King                  | crown-of-the-kobold-king   |
| 26  | El gran bazar                                             | suplemento     | Treasure Vault                            | treasure-vault             |
| 27  | Manual de dirección (Remaster)                            | básico         | GM Core                                   | gm-core                    |
| 28  | Manual de juego (Remaster)                                | básico         | Player Core                               | player-core                |
| 29  | Guía del mundo de Tian Xia                                | ambientación   | Lost Omens Tian Xia World Guide           | tian-xia-world-guide       |
| 30  | Manual de juego 2 (Remaster)                              | básico         | Player Core 2                             | player-core-2              |
| 31  | Manual de monstruos (Remaster)                            | básico         | Monster Core                              | monster-core               |
| 32  | Caja de iniciación (Remaster)                             | caja de inicio | —                                         | pf2-beginner-box-remaster  |
| 33  | Forjador de reyes, tomo 1                                 | aventura       | —                                         | kingmaker-tomo-1           |
| 34  | Forjador de reyes, tomo 2                                 | aventura       | —                                         | kingmaker-tomo-2           |
| 35  | Pantalla                                                  | otro           | —                                         | pf2-gm-screen              |

### Pathfinder 1E (Devir)

Fuente: buscador de [Devir](https://devir.es/catalogsearch/result/?q=pathfinder)
(consultado el 2026-11-19); hoy casi todo se vende solo en PDF. Originales según la
[wiki de Pathfinder](https://pathfinderwiki.com/). Completo.

| #   | Título en castellano                                                           | Tipo           | Original                                                | Ficha                       |
| --- | ------------------------------------------------------------------------------ | -------------- | ------------------------------------------------------- | --------------------------- |
| 1   | Bestiario                                                                      | básico         | Bestiary                                                | bestiary-1e                 |
| 2   | Bestiario 2                                                                    | suplemento     | Bestiary 2                                              | bestiary-2-1e               |
| 3   | Caja de iniciación                                                             | caja de inicio | Beginner Box                                            | beginner-box-1e             |
| 4   | Calaveras y grilletes 1: El motín del Amargura                                 | aventura       | Skull & Shackles 1: The Wormwood Mutiny                 | skull-and-shackles-1        |
| 5   | Calaveras y grilletes 2: Saqueadores del mar Febril                            | aventura       | Skull & Shackles 2: Raiders of the Fever Sea            | skull-and-shackles-2        |
| 6   | Calaveras y grilletes 3: Se desata la tempestad                                | aventura       | Skull & Shackles 3: Tempest Rising                      | skull-and-shackles-3        |
| 7   | Calaveras y grilletes 4: La isla de los Ojos Vacíos                            | aventura       | Skull & Shackles 4: Island of Empty Eyes                | skull-and-shackles-4        |
| 8   | Calaveras y grilletes 5: El precio de la infamia                               | aventura       | Skull & Shackles 5: The Price of Infamy                 | skull-and-shackles-5        |
| 9   | Calaveras y grilletes 6: Del corazón del Infierno                              | aventura       | Skull & Shackles 6: From Hell's Heart                   | skull-and-shackles-6        |
| 10  | Combate definitivo                                                             | suplemento     | Ultimate Combat                                         | ultimate-combat             |
| 11  | El Retorno de los Señores de las Runas 5                                       | aventura       | Return of the Runelords 5: The City Outside of Time     | return-of-the-runelords-5   |
| 12  | El Retorno de los Señores de las Runas 6                                       | aventura       | Return of the Runelords 6: Rise of New Thassilon        | return-of-the-runelords-6   |
| 13  | El auge de los Señores de las Runas (edición aniversario)                      | aventura       | Rise of the Runelords Anniversary Edition               | rise-of-the-runelords       |
| 14  | El concejo de ladrones 1: Los bastardos del Érebo                              | aventura       | Council of Thieves 1: The Bastards of Erebus            | council-of-thieves-1        |
| 15  | El concejo de ladrones 2: El juicio de las seis pruebas                        | aventura       | Council of Thieves 2: The Sixfold Trial                 | council-of-thieves-2        |
| 16  | El concejo de ladrones 3: Lo que yace en el polvo                              | aventura       | Council of Thieves 3: What Lies in Dust                 | council-of-thieves-3        |
| 17  | El concejo de ladrones 4: El síndrome infernal                                 | aventura       | Council of Thieves 4: The Infernal Syndrome             | council-of-thieves-4        |
| 18  | El concejo de ladrones 5: La madre de las moscas                               | aventura       | Council of Thieves 5: Mother of Flies                   | council-of-thieves-5        |
| 19  | El concejo de ladrones 6: El príncipe doblemente condenado                     | aventura       | Council of Thieves 6: The Twice-Damned Prince           | council-of-thieves-6        |
| 20  | El regente de jade 1: El legado de Muro de Salmuera                            | aventura       | Jade Regent 1: The Brinewall Legacy                     | jade-regent-1               |
| 21  | El regente de jade 2: La noche de las Sombras Heladas                          | aventura       | Jade Regent 2: Night of Frozen Shadows                  | jade-regent-2               |
| 22  | El regente de jade 3: La tormenta voraz                                        | aventura       | Jade Regent 3: The Hungry Storm                         | jade-regent-3               |
| 23  | El regente de jade 4: El bosque de los espíritus                               | aventura       | Jade Regent 4: Forest of Spirits                        | jade-regent-4               |
| 24  | El regente de jade 5: Marea de honor                                           | aventura       | Jade Regent 5: Tide of Honor                            | jade-regent-5               |
| 25  | El regente de jade 6: El trono vacío                                           | aventura       | Jade Regent 6: The Empty Throne                         | jade-regent-6               |
| 26  | El retorno de los Señores de las Runas 1: Secretos de Cala de Roderic          | aventura       | Return of the Runelords 1: Secrets of Roderic's Cove    | return-of-the-runelords-1   |
| 27  | El retorno de los Señores de las Runas 2: Lo que salió de Montaña Hueca        | aventura       | Return of the Runelords 2: It Came from Hollow Mountain | return-of-the-runelords-2   |
| 28  | El retorno de los Señores de las Runas 3: Plaga rúnica                         | aventura       | Return of the Runelords 3: Runeplague                   | return-of-the-runelords-3   |
| 29  | El retorno de los Señores de las Runas 4: El templo del Espíritu del Pavo Real | aventura       | Return of the Runelords 4: Temple of the Peacock Spirit | return-of-the-runelords-4   |
| 30  | Forjador de reyes 1: Tierra robada                                             | aventura       | Kingmaker 1: Stolen Land                                | kingmaker-1e-1              |
| 31  | Forjador de reyes 2: Los ríos se tiñen de rojo                                 | aventura       | Kingmaker 2: Rivers Run Red                             | kingmaker-1e-2              |
| 32  | Forjador de reyes 3: La desaparición de Fuerte de Varn                         | aventura       | Kingmaker 3: The Varnhold Vanishing                     | kingmaker-1e-3              |
| 33  | Forjador de reyes 4: Sangre por sangre                                         | aventura       | Kingmaker 4: Blood for Blood                            | kingmaker-1e-4              |
| 34  | Forjador de reyes 5: La guerra de los Reyes Fluviales                          | aventura       | Kingmaker 5: War of the River Kings                     | kingmaker-1e-5              |
| 35  | Forjador de reyes 6: El sonido de un millar de gritos                          | aventura       | Kingmaker 6: Sound of a Thousand Screams                | kingmaker-1e-6              |
| 36  | Guía del jugador avanzada                                                      | suplemento     | Advanced Player's Guide                                 | advanced-players-guide-1e   |
| 37  | Guía del mar interior                                                          | ambientación   | The Inner Sea World Guide                               | inner-sea-world-guide       |
| 38  | La calavera de la serpiente 1: Almas para Picho Contrabandista                 | aventura       | Serpent's Skull 1: Souls for Smuggler's Shiv            | serpents-skull-1            |
| 39  | La calavera de la serpiente 2: Carrera hacia el desastre                       | aventura       | Serpent's Skull 2: Racing to Ruin                       | serpents-skull-2            |
| 40  | La calavera de la serpiente 3: La ciudad de las siete lanzas                   | aventura       | Serpent's Skull 3: City of Seven Spears                 | serpents-skull-3            |
| 41  | La calavera de la serpiente 4: Las bóvedas de la locura                        | aventura       | Serpent's Skull 4: Vaults of Madness                    | serpents-skull-4            |
| 42  | La calavera de la serpiente 5: Los mil colmillos por abajo                     | aventura       | Serpent's Skull 5: The Thousand Fangs Below             | serpents-skull-5            |
| 43  | La calavera de la serpiente 6: El santuario del Dios Serpiente                 | aventura       | Serpent's Skull 6: Sanctum of the Serpent God           | serpents-skull-6            |
| 44  | La corona de carroña 1: Las apariciones de Piedra Atormentada                  | aventura       | Carrion Crown 1: The Haunting of Harrowstone            | carrion-crown-1             |
| 45  | La corona de carroña 2: El juicio de la Bestia                                 | aventura       | Carrion Crown 2: Trial of the Beast                     | carrion-crown-2             |
| 46  | La corona de carroña 3: Luna rota                                              | aventura       | Carrion Crown 3: Broken Moon                            | carrion-crown-3             |
| 47  | La corona de carroña 4: La estela del vigilante                                | aventura       | Carrion Crown 4: Wake of the Watcher                    | carrion-crown-4             |
| 48  | La corona de carroña 5: Cenizas al amanecer                                    | aventura       | Carrion Crown 5: Ashes at Dawn                          | carrion-crown-5             |
| 49  | La corona de carroña 6: Sombras de la Espira del Patíbulo                      | aventura       | Carrion Crown 6: Shadows of Gallowspire                 | carrion-crown-6             |
| 50  | La estrella fragmentada 1: Fragmentos de pecado                                | aventura       | Shattered Star 1: Shards of Sin                         | shattered-star-1            |
| 51  | La estrella fragmentada 2: La maldición de la Luz de la Dama                   | aventura       | Shattered Star 2: Curse of the Lady's Light             | shattered-star-2            |
| 52  | La estrella fragmentada 3: La piedra del manicomio                             | aventura       | Shattered Star 3: The Asylum Stone                      | shattered-star-3            |
| 53  | La estrella fragmentada 4: Más allá de la Puerta del Día del Juicio            | aventura       | Shattered Star 4: Beyond the Doomsday Door              | shattered-star-4            |
| 54  | La estrella fragmentada 5: La grieta de las pesadillas                         | aventura       | Shattered Star 5: Into the Nightmare Rift               | shattered-star-5            |
| 55  | La estrella fragmentada 6: El corazón muerto de Xin                            | aventura       | Shattered Star 6: The Dead Heart of Xin                 | shattered-star-6            |
| 56  | La maldición del Trono Carmesí                                                 | aventura       | Curse of the Crimson Throne                             | curse-of-the-crimson-throne |
| 57  | Magia definitiva                                                               | suplemento     | Ultimate Magic                                          | ultimate-magic              |
| 58  | Pantalla                                                                       | otro           | GM Screen                                               | pf1-gm-screen               |
| 59  | Reglamento básico                                                              | básico         | Core Rulebook                                           | core-rulebook-1e            |

### Starfinder 1E (Devir)

Fuente: buscador de [Devir](https://devir.es/catalogsearch/result/?q=starfinder)
(consultado el 2026-11-19); originales según la [wiki de Starfinder](https://starfinderwiki.com/). Completo.

| #   | Título en castellano                                        | Tipo           | Original                                               | Ficha                     |
| --- | ----------------------------------------------------------- | -------------- | ------------------------------------------------------ | ------------------------- |
| 1   | Archivo de alienígenas                                      | básico         | Alien Archive                                          | alien-archive             |
| 2   | Caja de iniciación                                          | caja de inicio | Beginner Box                                           | starfinder-beginner-box   |
| 3   | Contra el trono de los eones 1: El alcance del imperio      | aventura       | Against the Aeon Throne 1: The Reach of Empire         | against-the-aeon-throne-1 |
| 4   | Contra el trono de los eones 2: Huida de la luna prisión    | aventura       | Against the Aeon Throne 2: Escape from the Prison Moon | against-the-aeon-throne-2 |
| 5   | Contra el trono de los eones 3: La táctica del motor rúnico | aventura       | Against the Aeon Throne 3: The Rune Drive Gambit       | against-the-aeon-throne-3 |
| 6   | El deleite de los chatarreros                               | aventura       | Junker's Delight                                       | junkers-delight           |
| 7   | La armería                                                  | suplemento     | Armory                                                 | starfinder-armory         |
| 8   | La liberación de Locus-1                                    | aventura       | The Liberation of Locus-1                              | liberation-of-locus-1     |
| 9   | Los mundos del Pacto                                        | ambientación   | Pact Worlds                                            | pact-worlds               |
| 10  | Pantalla                                                    | otro           | GM Screen                                              | sf1-gm-screen             |
| 11  | Reglas básicas                                              | básico         | Core Rulebook                                          | starfinder-core-rulebook  |
| 12  | Soles muertos 1: Incidente en la Estación Absalom           | aventura       | Dead Suns 1: Incident at Absalom Station               | dead-suns-1               |
| 13  | Soles muertos 2: El templo de los Doce                      | aventura       | Dead Suns 2: Temple of the Twelve                      | dead-suns-2               |
| 14  | Soles muertos 3: Mundos fragmentados                        | aventura       | Dead Suns 3: Splintered Worlds                         | dead-suns-3               |
| 15  | Soles muertos 4: Las nubes en ruinas                        | aventura       | Dead Suns 4: The Ruined Clouds                         | dead-suns-4               |
| 16  | Soles muertos 5: El decimotercer portal                     | aventura       | Dead Suns 5: The Thirteenth Gate                       | dead-suns-5               |
| 17  | Soles muertos 6: El imperio de los huesos                   | aventura       | Dead Suns 6: Empire of Bones                           | dead-suns-6               |

### 13th Age (Holocubierta)

Fuentes: [Holocubierta](https://www.holocubierta.com/market/marketview/rpggames/13thage)
y [SD Distribuciones](https://www.sddistribuciones.com/13TH-AGE-LIBRO-BASICO-Isbn-978-84-939561-0-3-Codigo-HOR,HOL13A01).

| #   | Título en castellano   | Tipo       | Ficha              | Nota                             |
| --- | ---------------------- | ---------- | ------------------ | -------------------------------- |
| 1   | 13th Age: libro básico | básico     | 13th-age-core-book | ISBN 978-84-939561-0-3, 2014-12. |
| 2   | 13 caminos verdaderos  | suplemento | 13-true-ways       | _13 True Ways_, 2017.            |
| 3   | Sombras de Éldolan     | aventura   | shadows-of-eldolan | Por confirmar obra original.     |
| 4   | Pantalla y guía del DJ | otro       | 13th-age-gm-screen |                                  |

### Tales of the Valiant (Nosolorol)

Fuente: [Nosolorol](https://www.nosolorol.com/talesofthevaliant). Los
estuches son packs y no tienen ficha.

| #   | Título en castellano                  | Tipo     | Ficha                                 | Nota                                               |
| --- | ------------------------------------- | -------- | ------------------------------------- | -------------------------------------------------- |
| 1   | Guía del Jugador                      | básico   | tov-players-guide                     | _Player's Guide_; 2026-03-23 según todostuslibros. |
| 2   | Cubil de Monstruos                    | básico   | tov-monster-vault                     | _Monster Vault_.                                   |
| 3   | Pantalla del DJ                       | otro     | tov-pantalla                          |                                                    |
| 4   | Las Cavernas del Señor de las Esporas | aventura | tov-cavernas-del-senor-de-las-esporas | PDF; aventura de Kobold Press.                     |
| 5   | Problemas en el Molino de Barbamusgo  | aventura | tov-molino-de-barbamusgo              | PDF; aventura de Kobold Press.                     |
| 6   | Mar de Huesos                         | aventura | tov-mar-de-huesos                     | PDF; aventura de Kobold Press.                     |
| 7   | La Fortaleza Estruendosa              | aventura | tov-fortaleza-estruendosa             | PDF; aventura de Kobold Press.                     |
| 8   | La Tumba Perdida de Nargoth           | aventura | tov-tumba-perdida-de-nargoth          | PDF; aventura de Kobold Press.                     |

### Daggerheart (Devir)

| #   | Título en castellano | Tipo           | Ficha                | Nota                                                      |
| --- | -------------------- | -------------- | -------------------- | --------------------------------------------------------- |
| 1   | Caja básica          | caja de inicio | daggerheart-core-set | Anunciada; 2027 según prensa, sin fecha oficial de Devir. |

### D&D 5E de terceros

Libros para D&D 5E de editoriales distintas de Wizards, publicados en
castellano. Obra original y editorial en inglés por confirmar en cada ficha.

**Nosolorol** ([catálogo SRD 5](https://www.nosolorol.com/srd-5-edicion), revisado el 2026-11-19: solo libros, sin packs ni suscripciones). Fechas de [todostuslibros](https://www.todostuslibros.com/).

| #   | Título en castellano                      | Sistema                | Tipo         | Editorial original | Ficha                        | Nota |
| --- | ----------------------------------------- | ---------------------- | ------------ | ------------------ | ---------------------------- | ---- |
| 1   | Cuentos del Viejo Margreve                | D&D 5E (2014)          | aventura     | Kobold Press       | tales-from-the-old-margreve  |      |
| 2   | El Gato y el Ratón                        | D&D 5E (2014)          | aventura     | Kobold Press       | cat-and-mouse                |      |
| 3   | Enclaves Espectaculares                   | D&D 5E (2014)          | suplemento   | —                  | enclaves-espectaculares      |      |
| 4   | Iron Kingdoms: Monstruonomicón            | D&D 5E (2014)          | suplemento   | Privateer Press    | iron-kingdoms-monsternomicon |      |
| 5   | Iron Kingdoms: Pantalla del DJ            | D&D 5E (2014)          | otro         | —                  | iron-kingdoms-pantalla       |      |
| 6   | Iron Kingdoms: Réquiem                    | D&D 5E (2014)          | ambientación | Privateer Press    | iron-kingdoms-requiem        |      |
| 7   | La Tumba de Tiberesh                      | D&D 5E (2014)          | aventura     | Kobold Press       | tomb-of-tiberesh             |      |
| 8   | Libro de las Guaridas                     | D&D 5E (2014)          | aventura     | Kobold Press       | book-of-lairs                |      |
| 9   | Magia Insondable                          | D&D 5E (2014)          | suplemento   | Kobold Press       | deep-magic                   |      |
| 10  | Malkingrís                                | D&D 5E (2014)          | aventura     | —                  | malkingris                   |      |
| 11  | Margreve: Guía del Jugador                | D&D 5E (2014)          | suplemento   | Kobold Press       | old-margreve-players-guide   |      |
| 12  | Neverland                                 | D&D 5E (2014)          | ambientación | Andrew Kolb        | neverland                    |      |
| 13  | Siete Pecados                             | D&D 5E (2014)          | suplemento   | —                  | siete-pecados                |      |
| 14  | Tomo de las Bestias                       | D&D 5E (2014)          | suplemento   | Kobold Press       | tome-of-beasts               |      |
| 15  | Trampas Traicioneras                      | D&D 5E (2014)          | suplemento   | —                  | trampas-traicioneras         |      |
| 16  | Vademécum de Zobeck                       | D&D 5E (2014)          | ambientación | Kobold Press       | zobeck-gazetteer             |      |
| 17  | ¡Preparadas!                              | D&D 5E (2014)          | aventura     | Kobold Press       | prepared                     |      |
| 18  | Ecos de Tiranía                           | El Resurgir del Dragón | aventura     | —                  | ecos-de-tirania              |      |
| 19  | El Misterio de la Torre Negra de Sragonaz | El Resurgir del Dragón | aventura     | —                  | torre-negra-de-sragonaz      |      |
| 20  | El Orbe de la Abundancia                  | El Resurgir del Dragón | aventura     | —                  | orbe-de-la-abundancia        |      |
| 21  | El Renacer bajo las Aguas                 | El Resurgir del Dragón | aventura     | —                  | renacer-bajo-las-aguas       |      |
| 22  | El Resurgir del Dragón                    | El Resurgir del Dragón | básico       | —                  | el-resurgir-del-dragon       |      |
| 23  | Locura en las Profundidades               | El Resurgir del Dragón | aventura     | —                  | locura-en-las-profundidades  |      |
| 24  | Los Gigantes de Xarkaz                    | El Resurgir del Dragón | aventura     | —                  | gigantes-de-xarkaz           |      |
| 25  | Reliquias Xiónicas                        | El Resurgir del Dragón | aventura     | —                  | reliquias-xionicas           |      |
| 26  | Sangre de Dragones                        | El Resurgir del Dragón | aventura     | —                  | sangre-de-dragones           |      |

**Dragon Lighthouse** (Dragonlight, ambientación para D&D 2024 con
adaptaciones a 5E y Black Flag):

| #   | Título en castellano                                     | Tipo         | Ficha                     | Nota                                                                                                                                                                                                                                                    |
| --- | -------------------------------------------------------- | ------------ | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Dragonlight                                              | ambientación | dragonlight               | Sistema D&D 5E (2024); 2025-10-10, ISBN 979-13-990937-0-4 ([Juegos de la Mesa Redonda](https://juegosdelamesaredonda.com/18254-dragonlight-9791399093704.html)). Hay PDF del mecenazgo ([Verkami](https://www.verkami.com/projects/39874-dragonlight)). |
| 2   | Los seis demonios de la ira 1: Rabia al amanecer         | aventura     | rabia-al-amanecer         | 2026-05 ([Rol de los 90](https://roldelos90.blogspot.com/2026/07/mas-de-40-novedades-en-tres-meses.html)).                                                                                                                                              |
| 3   | Los seis demonios de la ira 2: Culto de la Primera Llama | aventura     | culto-de-la-primera-llama | Por confirmar fecha ([Dracotienda](https://dracotienda.com/juegos-de-rol/40407-dragonlight-5e.html)).                                                                                                                                                   |

**Shadowlands Ediciones** ([línea 5e Adventures](https://shadowlands.es/5eadventures/)):

| #   | Título en castellano                                             | Tipo         | Ficha                                         | Nota                                                 |
| --- | ---------------------------------------------------------------- | ------------ | --------------------------------------------- | ---------------------------------------------------- |
| 1   | Descenso a las entrañas de la Bestia 1: Tormenta de fuego        | aventura     | tormenta-de-fuego                             | Campaña en tres capítulos.                           |
| 2   | Descenso a las entrañas de la Bestia 2: El Valle de los Huesos   | aventura     | el-valle-de-los-huesos                        |                                                      |
| 3   | Descenso a las entrañas de la Bestia 3: El Trono de la Divinidad | aventura     | el-trono-de-la-divinidad                      |                                                      |
| 4   | Lágrimas de los dioses                                           | aventura     | pendiente                                     | En desarrollo según su web; entra cuando se anuncie. |
| 5   | Kingsmouth                                                       | ambientación | kingsmouth                                    | Tapa dura, 2022.                                     |
| 6   | Bridgewater: Muerto por dentro                                   | aventura     | bridgewater-muerto-por-dentro                 | 2021.                                                |
| 7   | Pantalla de Bridgewater                                          | pantalla     | bridgewater-pantalla                          |                                                      |
| 8   | Aventuras en Veddara                                             | aventura     | aventuras-en-veddara                          | Tres aventuras para el mundo de Descenso.            |
| 9   | Suplemento para Tormenta de fuego                                | suplemento   | suplemento-tormenta-de-fuego                  |                                                      |
| 10  | Suplemento de localizaciones para El Valle de los Huesos         | suplemento   | suplemento-el-valle-de-los-huesos             |                                                      |
| 11  | Los pecados de la casa de Rama                                   | aventura     | los-pecados-de-la-casa-de-rama                | Solo en PDF.                                         |
| 12  | Cazadores de Sombras y Un paseo por las nubes                    | aventura     | cazadores-de-sombras-y-un-paseo-por-las-nubes | PDF gratuito (2026).                                 |
| 13  | La melodía de Kaeru                                              | ambientación | la-melodia-de-kaeru                           | 2026; compatible con 2014 y 2024.                    |

Revisada la tienda de Shadowlands (categoría 5e Adventures) el 2026-12-28: fuera los packs, la baraja y las monedas de Kingsmouth y las versiones en PDF de lo impreso. Urbs Aeterna y Eterno Azul no están en esa categoría.

**Holocubierta** (línea _Imperios Perdidos_, compatible con 5E desde 2018):

| #   | Título en castellano                        | Tipo     | Ficha                    | Nota                                                                                                     |
| --- | ------------------------------------------- | -------- | ------------------------ | -------------------------------------------------------------------------------------------------------- |
| 1   | Imperios Perdidos: El novio impuntual       | aventura | el-novio-impuntual       | Primera aventura de la línea; resto por enumerar en [Holocubierta](https://www.holocubierta.com/market). |
| 2   | Imperios Perdidos: La corona del Rey Goblin | aventura | la-corona-del-rey-goblin | Continúa El novio impuntual.                                                                             |

**Other Selves** (aventuras de Goodman Games para 5E, 2018):

| #   | Título en castellano                | Tipo     | Ficha                  | Nota                                      |
| --- | ----------------------------------- | -------- | ---------------------- | ----------------------------------------- |
| 1   | Fulgor fatídico                     | aventura | glitterdoom            | _Glitterdoom_ (Goodman Games).            |
| 2   | El destino de las hermanas feéricas | aventura | the-fey-sisters-fate   | _The Fey Sisters' Fate_ (Goodman Games).  |
| 3   | Los pilares de Pelagia              | aventura | the-pillars-of-pelagia | _The Pillars of Pelagia_ (Goodman Games). |

**Forja de Escribas:**

| #   | Título en castellano            | Tipo       | Ficha     | Nota                                                                                 |
| --- | ------------------------------- | ---------- | --------- | ------------------------------------------------------------------------------------ |
| 1   | Compendio de retales y semillas | suplemento | pendiente | Compatible con 5E y Eirendor; sin ficha: no se ha encontrado fuente que lo confirme. |

Otras editoriales españolas con 5E se añaden al encontrarlas, con su fuente.

## OSR y NSR

Libros de los sistemas con etiqueta de movimiento: todo lo publicado en castellano y la línea impresa propia de cada juego en inglés. Sin zines solo en PDF ni material de terceros solo en inglés.

### Old-School Essentials

| #   | Título                                                     | Tipo       | Ficha                                  | Nota   |
| --- | ---------------------------------------------------------- | ---------- | -------------------------------------- | ------ |
| 1   | Old-School Essentials Classic Fantasy: Rules Tome          | básico     | ose-classic-fantasy-rules-tome         | inglés |
| 2   | Old-School Essentials Classic Game Set                     | básico     | ose-classic-game-set                   | inglés |
| 3   | Old-School Essentials Classic Fantasy: Player's Rules Tome | básico     | ose-classic-fantasy-players-rules-tome | inglés |
| 4   | Old-School Essentials Advanced Fantasy: Player's Tome      | básico     | ose-advanced-fantasy-players-tome      | inglés |
| 5   | Old-School Essentials Advanced Fantasy: Referee's Tome     | básico     | ose-advanced-fantasy-referees-tome     | inglés |
| 6   | Old-School Essentials Advanced Expansion Set               | suplemento | ose-advanced-expansion-set             | inglés |
| 7   | Old-School Essentials Advanced Fantasy: Genre Rules        | suplemento | ose-advanced-fantasy-genre-rules       | inglés |
| 8   | Old-School Essentials Reference Booklet                    | otro       | ose-reference-booklet                  | inglés |
| 9   | Old-School Essentials Deluxe Referee's Screen              | otro       | ose-referees-screen                    | inglés |
| 10  | The Hole in the Oak                                        | aventura   | the-hole-in-the-oak                    | inglés |
| 11  | Winter's Daughter                                          | aventura   | winters-daughter                       | inglés |
| 12  | The Incandescent Grottoes                                  | aventura   | the-incandescent-grottoes              | inglés |
| 13  | Halls of the Blood King                                    | aventura   | halls-of-the-blood-king                | inglés |
| 14  | The Isle of the Plangent Mage                              | aventura   | the-isle-of-the-plangent-mage          | inglés |
| 15  | Holy Mountain Shaker                                       | aventura   | holy-mountain-shaker                   | inglés |
| 16  | Old-School Essentials Adventure Anthology 1                | aventura   | ose-adventure-anthology-1              | inglés |
| 17  | Old-School Essentials Adventure Anthology 2                | aventura   | ose-adventure-anthology-2              | inglés |
| 18  | Quick Delve #1: Milk                                       | aventura   | quick-delve-1-milk                     | inglés |
| 19  | Quick Delve #2: The Grotesques' Grotto                     | aventura   | quick-delve-2-the-grotesques-grotto    | inglés |
| 20  | Quick Delve #3: Against the Horselord                      | aventura   | quick-delve-3-against-the-horselord    | inglés |

### Dolmenwood

| #   | Título                              | Tipo     | Ficha                               | Nota               |
| --- | ----------------------------------- | -------- | ----------------------------------- | ------------------ |
| 1   | Dolmenwood Player's Book            | básico   | dolmenwood-players-book             | castellano, inglés |
| 2   | Dolmenwood Campaign Book            | básico   | dolmenwood-campaign-book            | castellano, inglés |
| 3   | Dolmenwood Monster Book             | básico   | dolmenwood-monster-book             | castellano, inglés |
| 4   | Dolmenwood Maps Book                | otro     | dolmenwood-maps-book                | inglés             |
| 5   | Dolmenwood Referee's Screen         | otro     | dolmenwood-referees-screen          | castellano, inglés |
| 6   | The Fungus That Came to Blackeswell | aventura | the-fungus-that-came-to-blackeswell | castellano, inglés |
| 7   | The Ruined Abbey of St Clewyd       | aventura | the-ruined-abbey-of-st-clewyd       | castellano, inglés |
| 8   | Emelda's Song                       | aventura | emeldas-song                        | castellano, inglés |
| 9   | Winter's Daughter (Dolmenwood)      | aventura | winters-daughter-dolmenwood         | castellano, inglés |

### Shadowdark

| #   | Título                                   | Tipo           | Ficha                             | Nota   |
| --- | ---------------------------------------- | -------------- | --------------------------------- | ------ |
| 1   | Shadowdark RPG                           | básico         | shadowdark-rpg                    | inglés |
| 2   | Shadowdark RPG Quickstart Set            | caja de inicio | shadowdark-rpg-quickstart-set     | inglés |
| 3   | Shadowdark RPG Player Quickstart Zine    | otro           | shadowdark-player-quickstart-zine | inglés |
| 4   | SoloDark: Solo Rules for Shadowdark RPG  | suplemento     | solodark                          | inglés |
| 5   | Cursed Scroll Zine, Vol. 1: Diablerie!   | ambientación   | cursed-scroll-1-diablerie         | inglés |
| 6   | Cursed Scroll Zine, Vol. 2: Red Sands    | ambientación   | cursed-scroll-2-red-sands         | inglés |
| 7   | Cursed Scroll Zine, Vol. 3: Midnight Sun | ambientación   | cursed-scroll-3-midnight-sun      | inglés |
| 8   | Shadowdome Thunderdark Zine              | aventura       | shadowdome-thunderdark-zine       | inglés |

### Mörk Borg

| #   | Título                   | Tipo       | Ficha                   | Nota   |
| --- | ------------------------ | ---------- | ----------------------- | ------ |
| 1   | Mörk Borg                | básico     | mork-borg               | inglés |
| 2   | MÖRK BORG CULT: FERETORY | suplemento | mork-borg-cult-feretory | inglés |
| 3   | MÖRK BORG CULT: HERETIC  | suplemento | mork-borg-cult-heretic  | inglés |
| 4   | MÖRK BORG: IKHON         | suplemento | mork-borg-ikhon         | inglés |
| 5   | MÖRK BORG GM Screen      | otro       | mork-borg-gm-screen     | inglés |

### Cy_Borg

| #   | Título  | Tipo   | Ficha   | Nota   |
| --- | ------- | ------ | ------- | ------ |
| 1   | CY_BORG | básico | cy-borg | inglés |

### Into the Odd

| #   | Título                    | Tipo   | Ficha                   | Nota   |
| --- | ------------------------- | ------ | ----------------------- | ------ |
| 1   | Into the Odd – Remastered | básico | into-the-odd-remastered | inglés |

### Cairn

| #   | Título | Tipo   | Ficha    | Nota   |
| --- | ------ | ------ | -------- | ------ |
| 1   | Cairn  | básico | cairn-1e | inglés |

### Cairn 2E

| #   | Título                             | Tipo     | Ficha                               | Nota   |
| --- | ---------------------------------- | -------- | ----------------------------------- | ------ |
| 1   | Cairn 2e Boxed Set                 | básico   | cairn-2e-boxed-set                  | inglés |
| 2   | Cairn Warden's Guide (2nd Edition) | básico   | cairn-2e-wardens-guide              | inglés |
| 3   | Cairn: Barebones Edition           | básico   | cairn-barebones                     | inglés |
| 4   | CAS-1: Trouble in Twin Lakes       | aventura | cairn-cas-1-trouble-in-twin-lakes   | inglés |
| 5   | CAS-3: The Feast of Tegny Wood     | aventura | cairn-cas-3-the-feast-of-tegny-wood | inglés |

### Electric Bastionland

| #   | Título               | Tipo   | Ficha                | Nota               |
| --- | -------------------- | ------ | -------------------- | ------------------ |
| 1   | Electric Bastionland | básico | electric-bastionland | castellano, inglés |

### Mythic Bastionland

| #   | Título             | Tipo   | Ficha              | Nota   |
| --- | ------------------ | ------ | ------------------ | ------ |
| 1   | Mythic Bastionland | básico | mythic-bastionland | inglés |

### Knave

| #   | Título                      | Tipo     | Ficha                       | Nota   |
| --- | --------------------------- | -------- | --------------------------- | ------ |
| 1   | The Waking of Willowby Hall | aventura | the-waking-of-willowby-hall | inglés |

### Mausritter

| #   | Título                                      | Tipo     | Ficha                           | Nota       |
| --- | ------------------------------------------- | -------- | ------------------------------- | ---------- |
| 1   | Mausritter: Boxed Set                       | básico   | mausritter-boxed-set            | inglés     |
| 2   | Mausritter: The Estate Adventure Collection | aventura | mausritter-the-estate           | inglés     |
| 3   | Mausritter                                  | básico   | mausritter                      | castellano |
| 4   | Honey in the Rafters (_Miel en las vigas_)  | aventura | mausritter-honey-in-the-rafters | castellano |
| 5   | Veneno en la ciénaga                        | aventura | mausritter-veneno-en-la-cienaga | castellano |

### Aventuras en la Marca del Este

| #   | Título                                                          | Tipo         | Ficha                                                | Nota                                          |
| --- | --------------------------------------------------------------- | ------------ | ---------------------------------------------------- | --------------------------------------------- |
| 1   | Aventuras en la Marca del Este                                  | básico       | aventuras-en-la-marca-del-este                       | castellano, inglés                            |
| 2   | Caja Azul: Escenario de Campaña                                 | ambientación | marca-caja-azul                                      | castellano                                    |
| 3   | Grimorio de Conjuros                                            | suplemento   | marca-grimorio-de-conjuros                           | castellano                                    |
| 4   | Caja Verde: Manual Avanzado                                     | básico       | marca-caja-verde                                     | castellano                                    |
| 5   | Caja Negra: La Llamada de los Dioses                            | aventura     | marca-caja-negra                                     | castellano                                    |
| 6   | El Enclave                                                      | aventura     | marca-el-enclave                                     | castellano                                    |
| 7   | Planes Oscuros                                                  | aventura     | marca-planes-oscuros                                 | castellano                                    |
| 8   | Redención                                                       | aventura     | marca-redencion                                      | castellano                                    |
| 9   | Lo que el ojo no ve                                             | aventura     | marca-lo-que-el-ojo-no-ve                            | castellano                                    |
| 10  | La cripta nefanda de Uztum el Maldito                           | aventura     | marca-la-cripta-nefanda-de-uztum-el-maldito          | castellano, inglés                            |
| 11  | La isla misteriosa                                              | aventura     | marca-la-isla-misteriosa                             | castellano, inglés                            |
| 12  | El orbe de Amonhotep                                            | aventura     | marca-el-orbe-de-amonhotep                           | castellano                                    |
| 13  | Los salones anegados de Leviatán                                | aventura     | marca-los-salones-anegados-de-leviatan               | castellano                                    |
| 14  | En busca de la ciudad perdida de Garan                          | aventura     | marca-en-busca-de-la-ciudad-perdida-de-garan         | castellano                                    |
| 15  | El castillo prohibido de la Reina de Sangre                     | aventura     | marca-el-castillo-prohibido-de-la-reina-de-sangre    | castellano                                    |
| 16  | Jernhest: Escenario de Campaña                                  | ambientación | marca-jernhest                                       | castellano                                    |
| 17  | Gazetteer de la Marca del Este                                  | ambientación | marca-gazetteer-de-la-marca-del-este                 | castellano                                    |
| 18  | El Arca de los Mil Inviernos                                    | aventura     | marca-el-arca-de-los-mil-inviernos                   | castellano                                    |
| 19  | Incursión a la tierra del Dios Azul                             | aventura     | marca-incursion-a-la-tierra-del-dios-azul            | castellano                                    |
| 20  | La catacumba de los espantos de Kavadůz                         | aventura     | marca-la-catacumba-de-los-espantos-de-kavaduz        | castellano                                    |
| 21  | Muerte en la mansión del mago Malifax                           | aventura     | marca-muerte-en-la-mansion-del-mago-malifax          | castellano                                    |
| 22  | El legado perdido                                               | aventura     | marca-el-legado-perdido                              | castellano                                    |
| 23  | Tiempo fuera del tiempo                                         | aventura     | marca-tiempo-fuera-del-tiempo                        | castellano                                    |
| 24  | Un paseo por el campo                                           | aventura     | marca-un-paseo-por-el-campo                          | castellano                                    |
| 25  | Presentes sangrientos                                           | aventura     | marca-presentes-sangrientos                          | castellano                                    |
| 26  | La tumba de hielo                                               | aventura     | marca-la-tumba-de-hielo                              | castellano                                    |
| 27  | La última frontera                                              | aventura     | marca-la-ultima-frontera                             | castellano                                    |
| 28  | El jardín negro                                                 | aventura     | marca-el-jardin-negro                                | castellano                                    |
| 29  | Alameda                                                         | ambientación | marca-alameda                                        | castellano                                    |
| 30  | Tomo de magia                                                   | suplemento   | marca-tomo-de-magia                                  | castellano                                    |
| 31  | Pacto de cenizas                                                | aventura     | marca-pacto-de-cenizas                               | castellano                                    |
| 32  | El feudo en llamas                                              | aventura     | marca-el-feudo-en-llamas                             | castellano                                    |
| 33  | El corazón de la oscuridad                                      | aventura     | marca-el-corazon-de-la-oscuridad                     | castellano                                    |
| 34  | Bestiario de criaturas extraordinarias                          | suplemento   | marca-bestiario-de-criaturas-extraordinarias         | castellano                                    |
| 35  | Marjalnegro                                                     | ambientación | marca-marjalnegro                                    | castellano                                    |
| 36  | La furia de Rastilon                                            | aventura     | marca-la-furia-de-rastilon                           | castellano                                    |
| 37  | Las frondas de los medianos                                     | aventura     | marca-las-frondas-de-los-medianos                    | castellano                                    |
| 38  | La lágrima de Zurâh                                             | aventura     | marca-la-lagrima-de-zurah                            | castellano                                    |
| 39  | El túmulo perdido de Azgoz el testarudo                         | aventura     | marca-el-tumulo-perdido-de-azgoz-el-testarudo        | castellano                                    |
| 40  | Las cuevas del clan Atronador                                   | aventura     | marca-las-cuevas-del-clan-atronador                  | castellano                                    |
| 41  | No profanarás el sueño de los muertos                           | aventura     | marca-no-profanaras-el-sueno-de-los-muertos          | castellano                                    |
| 42  | Manual de psiónica                                              | suplemento   | marca-manual-de-psionica                             | castellano                                    |
| 43  | En compañía de cuervos                                          | suplemento   | marca-en-compania-de-cuervos                         | castellano                                    |
| 44  | El monasterio del dragón dormido                                | aventura     | marca-el-monasterio-del-dragon-dormido               | castellano                                    |
| 45  | La cúpula de huesos de Ixambel                                  | aventura     | marca-la-cupula-de-huesos-de-ixambel                 | castellano                                    |
| 46  | Las esporas del hongo atribulado                                | aventura     | marca-las-esporas-del-hongo-atribulado               | castellano                                    |
| 47  | Vileza en el bastión de los bandidos                            | aventura     | marca-vileza-en-el-bastion-de-los-bandidos           | castellano                                    |
| 48  | Sangre en la nieve                                              | aventura     | marca-sangre-en-la-nieve                             | castellano                                    |
| 49  | La taiga maldita                                                | aventura     | marca-la-taiga-maldita                               | castellano                                    |
| 1   | Más allá de las Tierras de la Marca nº 1                        | suplemento   | marca-mas-alla-de-las-tierras-de-la-marca-1          | castellano                                    |
| 2   | Más allá de las Tierras de la Marca nº 2                        | suplemento   | marca-mas-alla-de-las-tierras-de-la-marca-2          | castellano                                    |
| 3   | La gesta del enano                                              | aventura     | marca-la-gesta-del-enano                             | castellano                                    |
| 4   | La balada del efímero paladín                                   | aventura     | marca-la-balada-del-efimero-paladin                  | castellano                                    |
| 5   | El búcaro de alabastro                                          | aventura     | marca-el-bucaro-de-alabastro                         | castellano                                    |
| 6   | La pirámide del faraón negro                                    | aventura     | marca-la-piramide-del-faraon-negro                   | castellano                                    |
| 7   | Las minas del elefante                                          | aventura     | marca-las-minas-del-elefante                         | castellano                                    |
| 8   | La perla de Ayakashi                                            | aventura     | marca-la-perla-de-ayakashi                           | castellano                                    |
| 9   | Castillo Xyntillan                                              | aventura     | marca-castillo-xyntillan                             | castellano                                    |
| 10  | Agitando Pozasdemugre                                           | aventura     | marca-agitando-pozasdemugre                          | castellano                                    |
| 11  | El ojo de Sa'Nna                                                | aventura     | marca-el-ojo-de-sanna                                | castellano                                    |
| 12  | La prueba de Lenzen                                             | aventura     | marca-la-prueba-de-lenzen                            | castellano                                    |
| 13  | La ciudad de Xorandor                                           | ambientación | marca-la-ciudad-de-xorandor                          | castellano                                    |
| 14  | Corona de Sal                                                   | aventura     | marca-corona-de-sal                                  | castellano                                    |
| 15  | The Pit of Blasphemy                                            | aventura     | marca-el-foso-de-la-blasfemia                        | castellano                                    |
| 16  | Maestros saqueadores del gremio de aventureros                  | suplemento   | marca-maestros-saqueadores-del-gremio-de-aventureros | castellano                                    |
| 17  | El destino del rey mono                                         | aventura     | marca-el-destino-del-rey-mono                        | castellano                                    |
| 18  | La luz de Valion                                                | aventura     | marca-la-luz-de-valion                               | castellano                                    |
| 19  | El dios del río                                                 | aventura     | marca-el-dios-del-rio                                | castellano                                    |
| 20  | La corona del nigromante                                        | aventura     | marca-la-corona-del-nigromante                       | castellano                                    |
| 21  | Tiempos oscuros en Dormunder                                    | aventura     | marca-tiempos-oscuros-en-dormunder                   | castellano                                    |
| 22  | Marjalnegro: Hasta que la muerte os separe + Guía introductoria | ambientación | marca-marjalnegro-hasta-que-la-muerte-os-separe      | castellano                                    |
| 23  | La niebla                                                       | aventura     | marca-la-niebla                                      | castellano                                    |
| 24  | El altar impío                                                  | aventura     | marca-el-altar-impio                                 | castellano                                    |
| 25  | La isla de los dioses olvidados                                 | aventura     | marca-la-isla-de-los-dioses-olvidados                | castellano                                    |
| 26  | La sierpe negra de Brandonsford                                 | aventura     | marca-la-sierpe-negra-de-brandonsford                | castellano                                    |
| 27  | La arboleda de la bruja muerta                                  | aventura     | marca-la-arboleda-de-la-bruja-muerta                 | castellano                                    |
| 28  | Xorandor: Las casas                                             | ambientación | marca-xorandor-las-casas                             | castellano                                    |
| 29  | El refugio desmoronado                                          | aventura     | marca-el-refugio-desmoronado                         | castellano                                    |
| 30  | El callejón inconstante                                         | aventura     | marca-el-callejon-inconstante                        | castellano                                    |
| 31  | Los hijos del viento                                            | aventura     | marca-los-hijos-del-viento                           | castellano                                    |
| 32  | Visirtán, tierra de magia y arena                               | ambientación | marca-visirtan                                       | castellano                                    |
| 33  | Dioses y clérigos                                               | suplemento   | marca-dioses-y-clerigos                              | castellano                                    |
| 34  | El sello del profeta                                            | aventura     | marca-el-sello-del-profeta                           | castellano                                    |
| 35  | El país de los elfos de la bruma                                | aventura     | marca-el-pais-de-los-elfos-de-la-bruma               | castellano                                    |
| 36  | La balconada de Idhola                                          | aventura     | marca-la-balconada-de-idhola                         | castellano                                    |
| 37  | La ciudad olvidada                                              | aventura     | marca-la-ciudad-olvidada                             | castellano                                    |
| 38  | Luz moribunda                                                   | aventura     | marca-luz-moribunda                                  | castellano                                    |
| 39  | La fortaleza maldita                                            | aventura     | marca-la-fortaleza-maldita                           | castellano                                    |
| 40  | La ruina de Cauceseco                                           | aventura     | marca-la-ruina-de-cauceseco                          | castellano                                    |
| 41  | El lazareto de Robleda                                          | aventura     | marca-el-lazareto-de-robleda                         | castellano                                    |
| 42  | El secuestro de Sintia                                          | aventura     | marca-el-secuestro-de-sintia                         | castellano                                    |
| 43  | Aventuras orientales en Endo                                    | ambientación | marca-aventuras-orientales-en-endo                   | castellano                                    |
| 44  | Un apacible descanso en el Paso del Vigilante                   | aventura     | marca-un-apacible-descanso-en-el-paso-del-vigilante  | castellano                                    |
| 45  | La mazmorra de Cimarruina                                       | aventura     | marca-la-mazmorra-de-cimarruina                      | castellano                                    |
| 46  | El tesoro del capitán Flint                                     | aventura     | marca-el-tesoro-del-capitan-flint                    | castellano                                    |
| 47  | Rituales oscuros                                                | aventura     | marca-rituales-oscuros                               | castellano                                    |
| 48  | El dédalo de la casa Syldi                                      | aventura     | marca-el-dedalo-de-la-casa-syldi                     | castellano                                    |
| 49  | Una extraña enfermedad                                          | aventura     | marca-una-extrana-enfermedad                         | castellano                                    |
| 50  | El monstruo de Torremuro                                        | aventura     | marca-el-monstruo-de-torremuro                       | castellano                                    |
| 51  | Regreso al templo de los antiguos                               | aventura     | marca-regreso-al-templo-de-los-antiguos              | castellano                                    |
| 52  | El hospicio sangriento                                          | aventura     | marca-el-hospicio-sangriento                         | castellano                                    |
| 53  | Un alto en el camino                                            | aventura     | marca-un-alto-en-el-camino                           | castellano                                    |
| 54  | El yelmo astado y otras leyendas del Gran Reino                 | aventura     | marca-el-yelmo-astado                                | castellano                                    |
| 55  | Xorandor: La Suboscuridad                                       | ambientación | marca-xorandor-la-suboscuridad                       | castellano                                    |
| 56  | Travesías y tropiezos de Aldoquino Portomorto (vol. 1)          | otro         | marca-travesias-y-tropiezos-de-aldoquino-portomorto  | castellano                                    |
| 57  | El laberinto de las mil puertas                                 | suplemento   | marca-el-laberinto-de-las-mil-puertas                | castellano                                    |
| 58  | Asalto a la Ruina de Ritli                                      | aventura     | marca-asalto-a-la-ruina-de-ritli                     | castellano                                    |
| 59  | El Páramo                                                       | aventura     | marca-el-paramo                                      | castellano; PDF gratuito en Codex de la Marca |
| 60  | Miedo a la oscuridad                                            | aventura     | marca-miedo-a-la-oscuridad                           | castellano; PDF gratuito en Codex de la Marca |
| 61  | Justicia                                                        | aventura     | marca-justicia                                       | castellano; PDF gratuito en Codex de la Marca |
| 62  | Vermigor                                                        | ambientación | marca-vermigor                                       | castellano                                    |
| 63  | Vestir el Dungeon                                               | suplemento   | marca-vestir-el-dungeon                              | castellano; PDF gratuito en Codex de la Marca |
| 64  | Cuaderno de campaña                                             | otro         | marca-cuaderno-de-campana                            | castellano; accesorio                         |
| 65  | Plano de castillo                                               | otro         | marca-plano-de-castillo                              | castellano; accesorio                         |
| 66  | Mapamundi de Valion                                             | otro         | marca-mapamundi-de-valion                            | castellano; accesorio                         |
| 67  | Calendario 2027                                                 | otro         | marca-calendario-2027                                | castellano; accesorio                         |
| 68  | Set de dados de Aventuras en la Marca del Este                  | otro         | marca-set-de-dados                                   | castellano; accesorio                         |
| 69  | El relicario ebúrneo del fin de los días                        | aventura     | marca-el-relicario-eburneo-del-fin-de-los-dias       | castellano; anunciado                         |
| 70  | La sombra del Kurofune                                          | aventura     | marca-la-sombra-del-kurofune                         | castellano; anunciado                         |
| 71  | Los hijos de la ceniza                                          | aventura     | marca-los-hijos-de-la-ceniza                         | castellano; anunciado                         |
| 72  | Nirmala, eje de mundos                                          | ambientación | marca-nirmala-eje-de-mundos                          | castellano; anunciado                         |
| 73  | Crónicas de la Marca del Este                                   | otro         | marca-cronicas-de-la-marca-del-este-i                | castellano; relatos                           |
| 74  | Crónicas de la Marca del Este II                                | otro         | marca-cronicas-de-la-marca-del-este-ii               | castellano; relatos                           |
| 75  | Legados                                                         | otro         | marca-legados                                        | castellano; novela                            |

### Dungeon Crawl Classics

| #   | Título                                                                                             | Tipo         | Ficha                                                   | Nota               |
| --- | -------------------------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------- | ------------------ |
| 1   | Dungeon Crawl Classics RPG                                                                         | básico       | dcc-rpg                                                 | castellano, inglés |
| 2   | Dungeon Crawl Classics Judge's Screen                                                              | otro         | dcc-judges-screen                                       | castellano, inglés |
| 3   | DCC RPG Reference Booklet                                                                          | otro         | dcc-reference-booklet                                   | inglés             |
| 4   | DCC RPG Quick Start Rules                                                                          | otro         | dcc-quick-start-rules                                   | inglés             |
| 5   | DCC RPG Annual                                                                                     | suplemento   | dcc-rpg-annual                                          | inglés             |
| 6   | DCC RPG Dungeon Denizens                                                                           | suplemento   | dcc-dungeon-denizens                                    | inglés             |
| 7   | DCC RPG Dungeon Denizens 2                                                                         | suplemento   | dcc-dungeon-denizens-2                                  | inglés             |
| 8   | DCC Book of Fallen Gods                                                                            | suplemento   | dcc-book-of-fallen-gods                                 | inglés             |
| 9   | DCC RPG: Grimtooth's Old-School Traps                                                              | suplemento   | dcc-grimtooths-old-school-traps                         | inglés             |
| 10  | Grimtooth's Trapsylvania                                                                           | suplemento   | dcc-grimtooths-trapsylvania                             | inglés             |
| 11  | Monsters & Magic of Dark Tower                                                                     | suplemento   | dcc-monsters-and-magic-of-dark-tower                    | inglés             |
| 12  | Dungeon Crawl Classics Dying Earth                                                                 | ambientación | dcc-dying-earth                                         | inglés             |
| 13  | Dungeon Crawl Classics: Empire of the East                                                         | ambientación | dcc-empire-of-the-east                                  | inglés             |
| 14  | Dungeon Crawl Classics: Dark Tower                                                                 | aventura     | dcc-dark-tower                                          | inglés             |
| 15  | DCC RPG: The Caverns of Thracia                                                                    | aventura     | dcc-caverns-of-thracia                                  | inglés             |
| 16  | DCC RPG: Hellpits of Nightfang                                                                     | aventura     | dcc-hellpits-of-nightfang                               | inglés             |
| 17  | Crypt of the Devil Lich (DCC)                                                                      | aventura     | dcc-crypt-of-the-devil-lich                             | inglés             |
| 18  | DCC RPG: Against the Thieves Guild                                                                 | aventura     | dcc-against-the-thieves-guild                           | inglés             |
| 19  | Grimtooth's Tomb of the Warhammer                                                                  | aventura     | dcc-grimtooths-tomb-of-the-warhammer                    | inglés             |
| 20  | Dungeon Crawl Classics Tome of Adventure Vol. 1                                                    | aventura     | dcc-tome-of-adventure-1                                 | inglés             |
| 21  | Dungeon Crawl Classics Tome of Adventure Vol. 2                                                    | aventura     | dcc-tome-of-adventure-2                                 | inglés             |
| 22  | Dungeon Crawl Classics Tome of Adventure Vol. 4: Purple Planet                                     | aventura     | dcc-tome-of-adventure-4-purple-planet                   | inglés             |
| 23  | Dungeon Crawl Classics Tome of Adventure Vol. 5: DCC Horror                                        | aventura     | dcc-tome-of-adventure-5-horror                          | inglés             |
| 24  | Dungeon Crawl Classics Tome of Adventure Vol. 6: Holiday Adventures                                | aventura     | dcc-tome-of-adventure-6-holiday                         | inglés             |
| 25  | Dungeon Crawl Classics Tome of Adventure Vol. 7: Magic, Gods, and Demons                           | aventura     | dcc-tome-of-adventure-7                                 | inglés             |
| 26  | Dungeon Crawl Classics Tome of Adventure Vol. 8: Dying Earth                                       | aventura     | dcc-tome-of-adventure-8-dying-earth                     | inglés             |
| 27  | Dungeon Crawl Classics #66.5: Doom of the Savage Kings                                             | aventura     | dcc-66-5-doom-of-the-savage-kings                       | castellano, inglés |
| 28  | Dungeon Crawl Classics #67: Sailors on the Starless Sea                                            | aventura     | dcc-67-sailors-on-the-starless-sea                      | castellano, inglés |
| 29  | Dungeon Crawl Classics #68: People of the Pit                                                      | aventura     | dcc-68-people-of-the-pit                                | castellano, inglés |
| 30  | Dungeon Crawl Classics #69: The Emerald Enchanter                                                  | aventura     | dcc-69-the-emerald-enchanter                            | inglés             |
| 31  | Dungeon Crawl Classics #70: Jewels of the Carnifex                                                 | aventura     | dcc-70-jewels-of-the-carnifex                           | castellano, inglés |
| 32  | Dungeon Crawl Classics #71: The 13th Skull                                                         | aventura     | dcc-71-the-13th-skull                                   | inglés             |
| 33  | Dungeon Crawl Classics #72: Beyond the Black Gate                                                  | aventura     | dcc-72-beyond-the-black-gate                            | inglés             |
| 34  | Dungeon Crawl Classics #73: Emirikol Was Framed!                                                   | aventura     | dcc-73-emirikol-was-framed                              | inglés             |
| 35  | Dungeon Crawl Classics #74: Blades Against Death                                                   | aventura     | dcc-74-blades-against-death                             | castellano, inglés |
| 36  | Dungeon Crawl Classics #75: The Sea Queen Escapes                                                  | aventura     | dcc-75-the-sea-queen-escapes                            | inglés             |
| 37  | Dungeon Crawl Classics #76: Colossus, Arise!                                                       | aventura     | dcc-76-colossus-arise                                   | inglés             |
| 38  | Dungeon Crawl Classics #76.5: Well of the Worm                                                     | aventura     | dcc-76-5-well-of-the-worm                               | inglés             |
| 39  | Dungeon Crawl Classics #77: The Croaking Fane                                                      | aventura     | dcc-77-the-croaking-fane                                | inglés             |
| 40  | Dungeon Crawl Classics #77.5: The Tower Out of Time                                                | aventura     | dcc-77-5-the-tower-out-of-time                          | inglés             |
| 41  | Dungeon Crawl Classics #78: Fate's Fell Hand                                                       | aventura     | dcc-78-fates-fell-hand                                  | castellano, inglés |
| 42  | Dungeon Crawl Classics #79: Frozen in Time                                                         | aventura     | dcc-79-frozen-in-time                                   | castellano, inglés |
| 43  | Dungeon Crawl Classics #79.5: Tower of the Black Pearl                                             | aventura     | dcc-79-5-tower-of-the-black-pearl                       | castellano, inglés |
| 44  | Dungeon Crawl Classics #80: Intrigue at the Court of Chaos                                         | aventura     | dcc-80-intrigue-at-the-court-of-chaos                   | castellano, inglés |
| 45  | Dungeon Crawl Classics #80.5: Glipkerio's Gambit                                                   | aventura     | dcc-80-5-glipkerios-gambit                              | inglés             |
| 46  | Dungeon Crawl Classics #81: The One Who Watches From Below                                         | aventura     | dcc-81-the-one-who-watches-from-below                   | castellano, inglés |
| 47  | Dungeon Crawl Classics #82: Bride of the Black Manse                                               | aventura     | dcc-82-bride-of-the-black-manse                         | castellano, inglés |
| 48  | Dungeon Crawl Classics #82.5: Dragora's Dungeon                                                    | aventura     | dcc-82-5-dragoras-dungeon                               | inglés             |
| 49  | Dungeon Crawl Classics #83: The Chained Coffin                                                     | aventura     | dcc-83-the-chained-coffin                               | inglés             |
| 50  | Dungeon Crawl Classics #83.1: Tales of the Shudder Mountains                                       | aventura     | dcc-83-1-tales-of-the-shudder-mountains                 | inglés             |
| 51  | Dungeon Crawl Classics #83.2: Death Among the Pines                                                | aventura     | dcc-83-2-death-among-the-pines                          | inglés             |
| 52  | Dungeon Crawl Classics #84: Peril on the Purple Planet                                             | ambientación | dcc-84-peril-on-the-purple-planet                       | castellano, inglés |
| 53  | Dungeon Crawl Classics #84.1: The Rock Awakens                                                     | aventura     | dcc-84-1-the-rock-awakens                               | inglés             |
| 54  | Dungeon Crawl Classics #84.2: Synthetic Swordsmen of the Purple Planet                             | aventura     | dcc-84-2-synthetic-swordsmen                            | inglés             |
| 55  | Dungeon Crawl Classics #84.3: Sky Masters of the Purple Planet                                     | aventura     | dcc-84-3-sky-masters                                    | inglés             |
| 56  | Dungeon Crawl Classics #85: The Making of the Ghost Ring                                           | aventura     | dcc-85-the-making-of-the-ghost-ring                     | inglés             |
| 57  | Dungeon Crawl Classics #86: The Hole In The Sky                                                    | aventura     | dcc-86-the-hole-in-the-sky                              | inglés             |
| 58  | Dungeon Crawl Classics #87: Against the Atomic Overlord                                            | aventura     | dcc-87-against-the-atomic-overlord                      | inglés             |
| 59  | Dungeon Crawl Classics #87.5: Grimtooth's Museum of Death                                          | aventura     | dcc-87-5-grimtooths-museum-of-death                     | inglés             |
| 60  | Dungeon Crawl Classics #88: The 998th Conclave of Wizards                                          | aventura     | dcc-88-the-998th-conclave-of-wizards                    | inglés             |
| 61  | Dungeon Crawl Classics #88.5: Curse of the Kingspire                                               | aventura     | dcc-88-5-curse-of-the-kingspire                         | inglés             |
| 62  | Dungeon Crawl Classics #89: Chaos Rising                                                           | aventura     | dcc-89-chaos-rising                                     | inglés             |
| 63  | Dungeon Crawl Classics #90: Dread God Al-Khazadar                                                  | aventura     | dcc-90-dread-god-al-khazadar                            | inglés             |
| 64  | Dungeon Crawl Classics #91: Journey to the Center of Aereth                                        | aventura     | dcc-91-journey-to-the-center-of-aereth                  | inglés             |
| 65  | Dungeon Crawl Classics #91.1: The Lost City of Barako                                              | aventura     | dcc-91-1-the-lost-city-of-barako                        | inglés             |
| 66  | Dungeon Crawl Classics #91.2: Lairs of Lost Agharta                                                | aventura     | dcc-91-2-lairs-of-lost-agharta                          | inglés             |
| 67  | Dungeon Crawl Classics #92: Through the Dragonwall                                                 | aventura     | dcc-92-through-the-dragonwall                           | inglés             |
| 68  | Dungeon Crawl Classics #92.5: Dread on Demon Crown Hill                                            | aventura     | dcc-92-5-dread-on-demon-crown-hill                      | inglés             |
| 69  | Dungeon Crawl Classics #93: Moon-Slaves of the Cannibal Kingdom                                    | aventura     | dcc-93-moon-slaves-of-the-cannibal-kingdom              | inglés             |
| 70  | Dungeon Crawl Classics #94: Neon Knights                                                           | aventura     | dcc-94-neon-knights                                     | inglés             |
| 71  | Dungeon Crawl Classics #95: Enter the Dagon                                                        | aventura     | dcc-95-enter-the-dagon                                  | castellano, inglés |
| 72  | Dungeon Crawl Classics #96: The Tower of Faces                                                     | aventura     | dcc-96-the-tower-of-faces                               | inglés             |
| 73  | Dungeon Crawl Classics #97: The Queen of Elfland's Son                                             | aventura     | dcc-97-the-queen-of-elflands-son                        | inglés             |
| 74  | Dungeon Crawl Classics #98: Imprisoned in the God-Skull                                            | aventura     | dcc-98-imprisoned-in-the-god-skull                      | inglés             |
| 75  | Dungeon Crawl Classics #99: The Star Wound of Abaddon                                              | aventura     | dcc-99-the-star-wound-of-abaddon                        | inglés             |
| 76  | Dungeon Crawl Classics #100: The Music of the Spheres is Chaos                                     | aventura     | dcc-100-the-music-of-the-spheres-is-chaos               | inglés             |
| 77  | Dungeon Crawl Classics #101: The Veiled Vaults of the Onyx Queen                                   | aventura     | dcc-101-the-veiled-vaults-of-the-onyx-queen             | inglés             |
| 78  | Dungeon Crawl Classics #102: Dweller Between the Worlds                                            | aventura     | dcc-102-dweller-between-the-worlds                      | inglés             |
| 79  | Dungeon Crawl Classics #103: Bloom on the Blood Garden                                             | aventura     | dcc-103-bloom-on-the-blood-garden                       | inglés             |
| 80  | Dungeon Crawl Classics #104: Return to the Starless Sea                                            | aventura     | dcc-104-return-to-the-starless-sea                      | inglés             |
| 81  | Dungeon Crawl Classics #105: By Mitra's Bones, Meet Thy Doom!                                      | aventura     | dcc-105-by-mitras-bones                                 | inglés             |
| 82  | DCC #106: Trials of the Trapmaster's Tomb                                                          | aventura     | dcc-106-trials-of-the-trapmasters-tomb                  | inglés             |
| 83  | Dungeon Crawl Classics #107: Forgotten Dangers                                                     | aventura     | dcc-107-forgotten-dangers                               | inglés             |
| 84  | Dungeon Crawl Classics #108: The Seventh Thrall of Sezrekan                                        | aventura     | dcc-108-the-seventh-thrall-of-sezrekan                  | inglés             |
| 85  | Dungeon Crawl Classics #109: Beneath the Isle of Serpents                                          | aventura     | dcc-109-beneath-the-isle-of-serpents                    | inglés             |
| 86  | Dungeon Crawl Classics #110: The Sacrificial Pyre of Thracia                                       | aventura     | dcc-110-the-sacrificial-pyre-of-thracia                 | inglés             |
| 87  | Dungeon Crawl Classics #111: Grave Robbers of Thracia                                              | aventura     | dcc-111-grave-robbers-of-thracia                        | inglés             |
| 88  | Dungeon Crawl Classics #112: Mother of Monsters                                                    | aventura     | dcc-112-mother-of-monsters                              | inglés             |
| 89  | Dungeon Crawl Classics 2013 Holiday Module: The Old God's Return                                   | aventura     | dcc-holiday-2013-the-old-gods-return                    | inglés             |
| 90  | Dungeon Crawl Classics 2014 Holiday Module: Trials of the Toy Makers                               | aventura     | dcc-holiday-2014-trials-of-the-toy-makers               | inglés             |
| 91  | Dungeon Crawl Classics 2015 Holiday Module: Advent of the Avalanche Lord                           | aventura     | dcc-holiday-2015-advent-of-the-avalanche-lord           | inglés             |
| 92  | Dungeon Crawl Classics 2016 Holiday Module: Twilight of the Solstice                               | aventura     | dcc-holiday-2016-twilight-of-the-solstice               | inglés             |
| 93  | Dungeon Crawl Classics 2018 Holiday Module: Home For The Holideath                                 | aventura     | dcc-holiday-2018-home-for-the-holideath                 | inglés             |
| 94  | Dungeon Crawl Classics 2020 Holiday Module: The Doom that Came to Christmastown                    | aventura     | dcc-holiday-2020-the-doom-that-came-to-christmastown    | inglés             |
| 95  | Dungeon Crawl Classics 2021 Holiday Module: Feast of the Gobbler Witch                             | aventura     | dcc-holiday-2021-feast-of-the-gobbler-witch             | inglés             |
| 96  | DCC Holiday #11: Came The Monsters of Midwinter                                                    | aventura     | dcc-holiday-11-came-the-monsters-of-midwinter           | inglés             |
| 97  | Dungeon Crawl Classics Valentines Module #1                                                        | aventura     | dcc-valentines-1-love-in-the-age-of-gongfarmers         | inglés             |
| 98  | Dungeon Crawl Classics 2017 Halloween Module: Shadow Under Devil's Reef                            | aventura     | dcc-halloween-2017-shadow-under-devils-reef             | inglés             |
| 99  | Dungeon Crawl Classics Horror #1: They Served Brandolyn Red                                        | aventura     | dcc-horror-1-they-served-brandolyn-red                  | inglés             |
| 100 | Dungeon Crawl Classics Horror #2: The Sinister Sutures of the Sempstress                           | aventura     | dcc-horror-2-the-sinister-sutures                       | inglés             |
| 101 | Dungeon Crawl Classics Horror: The Corpse That Love Built                                          | aventura     | dcc-horror-the-corpse-that-love-built                   | inglés             |
| 102 | Dungeon Crawl Classics Horror #5: Creep, Skrag, Creep!                                             | aventura     | dcc-horror-5-creep-skrag-creep                          | inglés             |
| 103 | Dungeon Crawl Classics Horror #6: The Web of All-Torment                                           | aventura     | dcc-horror-6-the-web-of-all-torment                     | inglés             |
| 104 | Dungeon Crawl Classics Horror #7: It Consumes!                                                     | aventura     | dcc-horror-7-it-consumes                                | inglés             |
| 105 | Dungeon Crawl Classics Horror #8: Night of the Bog Beast                                           | aventura     | dcc-horror-8-night-of-the-bog-beast                     | inglés             |
| 106 | Dungeon Crawl Classics 2017 Convention Module: Blood for the Serpent King                          | aventura     | dcc-convention-2017-blood-for-the-serpent-king          | inglés             |
| 107 | Dungeon Crawl Classics 2019 Convention Module: The Inn at Five Points                              | aventura     | dcc-convention-2019-the-inn-at-five-points              | inglés             |
| 108 | Dungeon Crawl Classics 2020 Convention Module: The Accursed Heart of the Mountain                  | aventura     | dcc-convention-2020-the-accursed-heart                  | inglés             |
| 109 | DCC Day #1: Shadow of the Beakman                                                                  | aventura     | dcc-day-1-shadow-of-the-beakman                         | inglés             |
| 110 | DCC Day #2: Beneath the Well of Brass                                                              | aventura     | dcc-day-2-beneath-the-well-of-brass                     | inglés             |
| 111 | DCC Day #3: Chanters in the Dark                                                                   | aventura     | dcc-day-3-chanters-in-the-dark                          | inglés             |
| 112 | DCC Day #5: Gods of the Earth                                                                      | aventura     | dcc-day-5-gods-of-the-earth                             | inglés             |
| 113 | DCC Day #6: The Key to Castle Whiterock                                                            | aventura     | dcc-day-6-the-key-to-castle-whiterock                   | inglés             |
| 114 | DCC RPG Free RPG Day 2016                                                                          | aventura     | dcc-free-rpg-day-2016                                   | inglés             |
| 115 | Free RPG Day: DCC Tomb of the Savage Kings                                                         | aventura     | dcc-free-rpg-day-tomb-of-the-savage-kings               | inglés             |
| 116 | Free RPG Day 2022: DCC Danger in the Air                                                           | aventura     | dcc-free-rpg-day-2022-danger-in-the-air                 | inglés             |
| 117 | Free RPG Day 2023: DCC Piercing the Demon's Eye                                                    | aventura     | dcc-free-rpg-day-2023-piercing-the-demons-eye           | inglés             |
| 118 | Dungeon Crawl Classics Empire of the East #1: Hunt for the Howling God                             | aventura     | dcc-empire-of-the-east-1-hunt-for-the-howling-god       | inglés             |
| 119 | Dungeon Crawl Classics Dying Earth #0: Pilgrims of the Black Obelisk                               | aventura     | dcc-dying-earth-0-pilgrims-of-the-black-obelisk         | inglés             |
| 120 | Dungeon Crawl Classics Dying Earth #1: The Laughing Idol of Lar-Shann                              | aventura     | dcc-dying-earth-1-the-laughing-idol-of-lar-shann        | inglés             |
| 121 | Dungeon Crawl Classics Dying Earth #2: The Sorcerer's Tower of Sanguine Slant                      | aventura     | dcc-dying-earth-2-the-sorcerers-tower-of-sanguine-slant | inglés             |
| 122 | Dungeon Crawl Classics Dying Earth #3: Magnificent Machinations at the Great Exposition of Marvels | aventura     | dcc-dying-earth-3-magnificent-machinations              | inglés             |
| 123 | Dungeon Crawl Classics Dying Earth #4: Mind-Weft of the Moonstone Palace                           | aventura     | dcc-dying-earth-4-mind-weft-of-the-moonstone-palace     | inglés             |
| 124 | Dungeon Crawl Classics Dying Earth #5: Penumbra of the Polar Ape                                   | aventura     | dcc-dying-earth-5-penumbra-of-the-polar-ape             | inglés             |
| 125 | Dungeon Crawl Classics Dying Earth #6: The Great Visp Hunt                                         | aventura     | dcc-dying-earth-6-the-great-visp-hunt                   | inglés             |
| 126 | Dungeon Crawl Classics Dying Earth #7: Phantoms of the Ectoplasmic Cotillion                       | aventura     | dcc-dying-earth-7-phantoms-of-the-ectoplasmic-cotillion | inglés             |
| 127 | Dungeon Crawl Classics Dying Earth #8: The House On The Island                                     | aventura     | dcc-dying-earth-8-the-house-on-the-island               | inglés             |
| 128 | Dungeon Crawl Classics Dying Earth #9: Time Tempests at the Nameless Rose                          | aventura     | dcc-dying-earth-9-time-tempests-at-the-nameless-rose    | inglés             |
| 129 | Dungeon Crawl Classics Dying Earth #10: Passage to the Manse of Erudite Wonderment                 | aventura     | dcc-dying-earth-10-passage-to-the-manse                 | inglés             |
| 130 | The Phlogiston Books Vol. I                                                                        | suplemento   | the-phlogiston-books-vol-1                              | castellano         |
| 131 | The Phlogiston Books Vol. II: El heredero de piedra                                                | aventura     | the-phlogiston-books-vol-2                              | castellano         |
| 132 | The Phlogiston Books Vol. III: El carnaval de las delicias terrenales                              | aventura     | the-phlogiston-books-vol-3                              | castellano         |
| 133 | The Phlogiston Books Vol. IV: Clásicos de Ishtar                                                   | ambientación | the-phlogiston-books-vol-4                              | castellano         |
| 134 | Los salones verticales                                                                             | aventura     | los-salones-verticales                                  | castellano         |

### Lamentations of the Flame Princess

| #   | Título                                                 | Tipo         | Ficha                                                 | Nota   |
| --- | ------------------------------------------------------ | ------------ | ----------------------------------------------------- | ------ |
| 1   | LotFP Weird Fantasy Role-Playing: Rules & Magic        | básico       | lotfp-rules-and-magic                                 | inglés |
| 2   | Death Frost Doom                                       | aventura     | death-frost-doom                                      | inglés |
| 3   | Carcosa                                                | ambientación | carcosa                                               | inglés |
| 4   | Qelong                                                 | aventura     | qelong                                                | inglés |
| 5   | Forgive Us                                             | aventura     | forgive-us                                            | inglés |
| 6   | No Salvation for Witches                               | aventura     | no-salvation-for-witches                              | inglés |
| 7   | A Red & Pleasant Land                                  | ambientación | a-red-and-pleasant-land                               | inglés |
| 8   | The Idea from Space                                    | aventura     | the-idea-from-space                                   | inglés |
| 9   | World of the Lost                                      | aventura     | world-of-the-lost                                     | inglés |
| 10  | Broodmother SkyFortress                                | aventura     | broodmother-skyfortress                               | inglés |
| 11  | Random Esoteric Creature Generator                     | suplemento   | random-esoteric-creature-generator                    | inglés |
| 12  | The Punchline                                          | aventura     | the-punchline                                         | inglés |
| 13  | No Rest for the Wicked                                 | aventura     | no-rest-for-the-wicked                                | inglés |
| 14  | Deck of Weird Things                                   | suplemento   | deck-of-weird-things                                  | inglés |
| 15  | Big Puppet                                             | aventura     | big-puppet                                            | inglés |
| 16  | Fermentvm Nigrvm Dei Sepvlti                           | aventura     | fermentvm-nigrvm-dei-sepvlti                          | inglés |
| 17  | Adventure Anthology: Blood                             | aventura     | adventure-anthology-blood                             | inglés |
| 18  | Green Messiah                                          | aventura     | green-messiah                                         | inglés |
| 19  | In a Deadly Fashion                                    | aventura     | in-a-deadly-fashion                                   | inglés |
| 20  | Staffortonshire Trading Company Works of John Williams | suplemento   | staffortonshire-trading-company                       | inglés |
| 21  | Terror in the Streets                                  | aventura     | terror-in-the-streets                                 | inglés |
| 22  | Earth Incubation Crisis                                | aventura     | earth-incubation-crisis                               | inglés |
| 23  | Strict Time Records Must Be Kept                       | aventura     | strict-time-records-must-be-kept                      | inglés |
| 24  | Just a Stupid Dungeon                                  | aventura     | just-a-stupid-dungeon                                 | inglés |
| 25  | Curse of the Daughterbrides                            | aventura     | curse-of-the-daughterbrides                           | inglés |
| 26  | The Curious Conundrum of the Conflagrated Condottiero  | aventura     | the-curious-conundrum-of-the-conflagrated-condottiero | inglés |
| 27  | The Obsidian Anti-Pharos                               | aventura     | the-obsidian-anti-pharos                              | inglés |
| 28  | Bee-Ware!                                              | aventura     | bee-ware                                              | inglés |
| 29  | Magic Eater                                            | aventura     | magic-eater                                           | inglés |
| 30  | The Jovian Visitor                                     | aventura     | the-jovian-visitor                                    | inglés |
| 31  | A Gift for All of Norway                               | aventura     | a-gift-for-all-of-norway                              | inglés |
| 32  | Black Chamber                                          | aventura     | black-chamber                                         | inglés |
| 33  | Do Not Accept This Quest                               | aventura     | do-not-accept-this-quest                              | inglés |
| 34  | Faecal Lands                                           | ambientación | faecal-lands                                          | inglés |
| 35  | Galileo 2: Judgment Day                                | aventura     | galileo-2-judgment-day                                | inglés |
| 36  | Meanderings of the Mine Mind                           | aventura     | meanderings-of-the-mine-mind                          | inglés |
| 37  | Temple of the Wurm                                     | aventura     | temple-of-the-wurm                                    | inglés |
| 38  | Winnie-the-Shit                                        | aventura     | winnie-the-shit                                       | inglés |
| 39  | The Yellow Book of Brechewold                          | ambientación | the-yellow-book-of-brechewold                         | inglés |
| 40  | A True Relation of the Great Virginia Disastrum, 1633  | ambientación | a-true-relation-of-the-great-virginia-disastrum       | inglés |
| 41  | Heart of the Saint                                     | aventura     | heart-of-the-saint                                    | inglés |
| 42  | Lair of the Brain Eaters                               | aventura     | lair-of-the-brain-eaters                              | inglés |

### Labyrinth Lord

| #   | Título                             | Tipo       | Ficha                                     | Nota   |
| --- | ---------------------------------- | ---------- | ----------------------------------------- | ------ |
| 1   | Labyrinth Lord: Revised & Expanded | básico     | labyrinth-lord-revised-and-expanded       | inglés |
| 2   | Advanced Labyrinth Lord            | básico     | advanced-labyrinth-lord                   | inglés |
| 3   | Advanced Edition Companion         | suplemento | labyrinth-lord-advanced-edition-companion | inglés |
| 4   | Realms of Crawling Chaos           | suplemento | realms-of-crawling-chaos                  | inglés |
| 5   | Idol of the Orcs                   | aventura   | idol-of-the-orcs                          | inglés |

### Swords & Wizardry

| #   | Título                                        | Tipo       | Ficha                                   | Nota   |
| --- | --------------------------------------------- | ---------- | --------------------------------------- | ------ |
| 1   | Swords & Wizardry Complete Rulebook (Revised) | básico     | swords-and-wizardry-complete-revised    | inglés |
| 2   | Swords & Wizardry Book of Options             | suplemento | swords-and-wizardry-book-of-options     | inglés |
| 3   | Swords & Wizardry Fiends & Foes               | suplemento | swords-and-wizardry-fiends-and-foes     | inglés |
| 4   | City Encounters for Swords & Wizardry         | suplemento | city-encounters-for-swords-and-wizardry | inglés |

### OSRIC

| #   | Título                     | Tipo   | Ficha                    | Nota   |
| --- | -------------------------- | ------ | ------------------------ | ------ |
| 1   | OSRIC 3.0 Complete         | básico | osric-3-complete         | inglés |
| 2   | OSRIC 3.0 Player Guide     | básico | osric-3-player-guide     | inglés |
| 3   | OSRIC 3.0 Gamemaster Guide | básico | osric-3-gamemaster-guide | inglés |

### Basic Fantasy Role-Playing Game

| #   | Título                                               | Tipo       | Ficha                               | Nota   |
| --- | ---------------------------------------------------- | ---------- | ----------------------------------- | ------ |
| 1   | Basic Fantasy RPG Core Rules (4th Edition)           | básico     | basic-fantasy-core-rules-4e         | inglés |
| 2   | Basic Fantasy Field Guide, Volume 1                  | suplemento | basic-fantasy-field-guide-1         | inglés |
| 3   | Basic Fantasy Field Guide, Volume 2                  | suplemento | basic-fantasy-field-guide-2         | inglés |
| 4   | The Role-Playing Game Primer and Old School Playbook | otro       | the-role-playing-game-primer        | inglés |
| 5   | The Basic Fantasy Equipment Emporium                 | suplemento | basic-fantasy-equipment-emporium    | inglés |
| 6   | Morgansfort: The Western Lands Campaign              | aventura   | morgansfort                         | inglés |
| 7   | The Chaotic Caves                                    | aventura   | the-chaotic-caves                   | inglés |
| 8   | Tales from The Laughing Dragon                       | aventura   | tales-from-the-laughing-dragon      | inglés |
| 9   | The Blackapple Brugh                                 | aventura   | the-blackapple-brugh                | inglés |
| 10  | Adventure Anthology 1                                | aventura   | basic-fantasy-adventure-anthology-1 | inglés |
| 11  | Adventure Anthology 2                                | aventura   | basic-fantasy-adventure-anthology-2 | inglés |
| 12  | Adventure Anthology 3                                | aventura   | basic-fantasy-adventure-anthology-3 | inglés |
| 13  | Fortress, Tomb, and Tower: The Glain Campaign        | aventura   | fortress-tomb-and-tower             | inglés |
| 14  | Strongholds of Sorcery: The Glain Campaign           | aventura   | strongholds-of-sorcery              | inglés |
| 15  | Raiders of Enterone: The Glain Campaign              | aventura   | raiders-of-enterone                 | inglés |
| 16  | Monkey Isle                                          | aventura   | monkey-isle                         | inglés |
| 17  | Endless Tunnels of Enlandin                          | aventura   | endless-tunnels-of-enlandin         | inglés |
| 18  | Peril at the Rock                                    | aventura   | peril-at-the-rock                   | inglés |
| 19  | Beneath the Silver Spire                             | aventura   | beneath-the-silver-spire            | inglés |
| 20  | Saga of the Giants                                   | aventura   | saga-of-the-giants                  | inglés |
| 21  | Estates of the Eliari                                | aventura   | estates-of-the-eliari               | inglés |
| 22  | Barks and Blades                                     | aventura   | barks-and-blades                    | inglés |
| 23  | Terror in Tosasth                                    | aventura   | terror-in-tosasth                   | inglés |

### Hyperborea

| #   | Título                                 | Tipo         | Ficha                                  | Nota   |
| --- | -------------------------------------- | ------------ | -------------------------------------- | ------ |
| 1   | HYPERBOREA 3E Player's Manual          | básico       | hyperborea-3e-players-manual           | inglés |
| 2   | HYPERBOREA 3E Referee's Manual         | básico       | hyperborea-3e-referees-manual          | inglés |
| 3   | Atlas of Hyperborea                    | ambientación | atlas-of-hyperborea                    | inglés |
| 4   | Ghost Ship of the Desert Dunes         | aventura     | ghost-ship-of-the-desert-dunes         | inglés |
| 5   | Forgotten Fane of the Coiled Goddess   | aventura     | forgotten-fane-of-the-coiled-goddess   | inglés |
| 6   | Beneath the Comet                      | aventura     | beneath-the-comet                      | inglés |
| 7   | The Mystery at Port Greely             | aventura     | the-mystery-at-port-greely             | inglés |
| 8   | The Beasts of Kraggoth Manor           | aventura     | the-beasts-of-kraggoth-manor           | inglés |
| 9   | The Anthropophagi of Xambaala          | aventura     | the-anthropophagi-of-xambaala          | inglés |
| 10  | Rats in the Walls and Other Perils     | aventura     | rats-in-the-walls-and-other-perils     | inglés |
| 11  | The Lost Treasure of Atlantis          | aventura     | the-lost-treasure-of-atlantis          | inglés |
| 12  | The Sea-Wolf's Daughter                | aventura     | the-sea-wolfs-daughter                 | inglés |
| 13  | The Late Trapper's Lament              | aventura     | the-late-trappers-lament               | inglés |
| 14  | The Oblation Slab of the Hepatomancer  | aventura     | the-oblation-slab-of-the-hepatomancer  | inglés |
| 15  | The Vanishing Isles of the Summer King | aventura     | the-vanishing-isles-of-the-summer-king | inglés |
| 16  | The Thousand Eyes of Thaumagorga       | aventura     | the-thousand-eyes-of-thaumagorga       | inglés |

### Worlds Without Number

| #   | Título                        | Tipo         | Ficha                         | Nota   |
| --- | ----------------------------- | ------------ | ----------------------------- | ------ |
| 1   | Worlds Without Number         | básico       | worlds-without-number-core    | inglés |
| 2   | The Atlas of the Latter Earth | ambientación | the-atlas-of-the-latter-earth | inglés |
| 3   | The Diocesi of Montfroid      | ambientación | the-diocesi-of-montfroid      | inglés |

### Castles & Crusades

| #   | Título                                             | Tipo         | Ficha                              | Nota   |
| --- | -------------------------------------------------- | ------------ | ---------------------------------- | ------ |
| 1   | Castles & Crusades Players Handbook                | básico       | cc-players-handbook                | inglés |
| 2   | Castles & Crusades Monsters & Treasure             | básico       | cc-monsters-and-treasure           | inglés |
| 3   | Castles & Crusades Castle Keepers Guide            | básico       | cc-castle-keepers-guide            | inglés |
| 4   | The Codex of Aihrde                                | ambientación | the-codex-of-aihrde                | inglés |
| 5   | Castles & Crusades Adventurers Backpack            | suplemento   | cc-adventurers-backpack            | inglés |
| 6   | Castles & Crusades Adventurers Armory              | suplemento   | cc-adventurers-armory              | inglés |
| 7   | Castles & Crusades Monstrous Armory                | suplemento   | cc-monstrous-armory                | inglés |
| 8   | Castles & Crusades War Mounts                      | suplemento   | cc-war-mounts                      | inglés |
| 9   | Castles & Crusades Engineering Villages            | suplemento   | cc-engineering-villages            | inglés |
| 10  | Engineering Castles                                | suplemento   | cc-engineering-castles             | inglés |
| 11  | Castles & Crusades Classic Monsters & Treasure     | suplemento   | cc-classic-monsters-and-treasure   | inglés |
| 12  | Castles & Crusades Mystical Companions             | suplemento   | cc-mystical-companions             | inglés |
| 13  | Castles & Crusades Codex Celtarum                  | suplemento   | cc-codex-celtarum                  | inglés |
| 14  | Castles & Crusades Codex Exaltum                   | suplemento   | cc-codex-exaltum                   | inglés |
| 15  | Castles & Crusades Codex Infernum                  | suplemento   | cc-codex-infernum                  | inglés |
| 16  | Castle Zagyg: Yggsburgh (Classic Reprint)          | ambientación | castle-zagyg-yggsburgh             | inglés |
| 17  | Castles & Crusades The Undying War                 | aventura     | cc-the-undying-war                 | inglés |
| 18  | Castles & Crusades Lost City of Gaxmoor            | aventura     | cc-lost-city-of-gaxmoor            | inglés |
| 19  | Castles & Crusades C1 Mortality of Green           | aventura     | cc-c1-mortality-of-green           | inglés |
| 20  | Castles & Crusades C2 Shades of Mist               | aventura     | cc-c2-shades-of-mist               | inglés |
| 21  | Castles & Crusades C3 Upon the Powder River        | aventura     | cc-c3-upon-the-powder-river        | inglés |
| 22  | Castles & Crusades U3 Fingers of the Forsaken Hand | aventura     | cc-u3-fingers-of-the-forsaken-hand | inglés |
| 23  | Castles & Crusades Towers of Adventure             | aventura     | cc-towers-of-adventure             | inglés |
| 24  | Castles & Crusades A0 The Rising Knight            | aventura     | cc-a0-the-rising-knight            | inglés |
| 25  | Castles & Crusades A6 Banishment & Blight          | aventura     | cc-a6-banishment-and-blight        | inglés |
| 26  | Castles & Crusades A8 Forsaken Mountain            | aventura     | cc-a8-forsaken-mountain            | inglés |
| 27  | Castles & Crusades A9 The Helm of Night            | aventura     | cc-a9-the-helm-of-night            | inglés |
| 28  | Castles & Crusades S3 The Malady of Kings          | aventura     | cc-s3-the-malady-of-kings          | inglés |
| 29  | Castles & Crusades S4 Dwarven Glory                | aventura     | cc-s4-dwarven-glory                | inglés |
| 30  | Castles & Crusades S6 Giant's Rapture              | aventura     | cc-s6-giants-rapture               | inglés |
| 31  | Castles & Crusades Curse of the Khan               | aventura     | cc-curse-of-the-khan               | inglés |
| 32  | Castles & Crusades The Goblins of Mount Shadow     | aventura     | cc-the-goblins-of-mount-shadow     | inglés |
| 33  | Castles & Crusades To Kill a King                  | aventura     | cc-to-kill-a-king                  | inglés |
| 34  | Castles & Crusades Beneath the Dome                | aventura     | cc-beneath-the-dome                | inglés |
| 35  | Under the Blood Red Moon                           | aventura     | cc-under-the-blood-red-moon        | inglés |
| 36  | Castles & Crusades The Hallowed Oracle             | aventura     | cc-the-hallowed-oracle             | inglés |
| 37  | Castles & Crusades I3 Beneath The Black Moon       | aventura     | cc-i3-beneath-the-black-moon       | inglés |
| 38  | Castles & Crusades I5 Den of Iniquity              | aventura     | cc-i5-den-of-iniquity              | inglés |
| 39  | Castles & Crusades M1 A Stranger Among Us          | aventura     | cc-m1-a-stranger-among-us          | inglés |
| 40  | Castles & Crusades M3 A Gathering Storm            | aventura     | cc-m3-a-gathering-storm            | inglés |

### Knave 2E

| #   | Título                | Tipo   | Ficha    | Nota   |
| --- | --------------------- | ------ | -------- | ------ |
| 1   | Knave: Second Edition | básico | knave-2e | inglés |

### The Black Hack

| #   | Título                                  | Tipo           | Ficha                           | Nota   |
| --- | --------------------------------------- | -------------- | ------------------------------- | ------ |
| 1   | The Black Hack Second Edition           | básico         | the-black-hack-second-edition   | inglés |
| 2   | The Black Hack: Classic Monsters        | suplemento     | the-black-hack-classic-monsters | inglés |
| 3   | The Black Hack Black Box                | caja de inicio | the-black-hack-black-box        | inglés |
| 4   | The Black Hack 2nd Edition Rule Booklet | suplemento     | the-black-hack-rule-booklet     | inglés |

### Leyendas de la Marca del Este

| #   | Título                        | Tipo   | Ficha                         | Nota       |
| --- | ----------------------------- | ------ | ----------------------------- | ---------- |
| 1   | Leyendas de la Marca del Este | básico | leyendas-de-la-marca-del-este | castellano |

### Crónicas de la Marca del Este

| #   | Título                        | Tipo   | Ficha                         | Nota                                               |
| --- | ----------------------------- | ------ | ----------------------------- | -------------------------------------------------- |
| 1   | Crónicas de la Marca del Este | básico | cronicas-de-la-marca-del-este | castellano; descarga gratuita en Codex de la Marca |

### La Marca Estelar

| #   | Título                      | Tipo     | Ficha                                        | Nota                                               |
| --- | --------------------------- | -------- | -------------------------------------------- | -------------------------------------------------- |
| 1   | La Marca Estelar            | básico   | la-marca-estelar                             | castellano                                         |
| 2   | Los clonadores de Tavuun-17 | aventura | la-marca-estelar-los-clonadores-de-tavuun-17 | castellano; descarga gratuita en Codex de la Marca |

## Rol español de la familia de D&D (issue #160)

Juegos y libros españoles derivados de D&D o muy próximos, muchos financiados en micromecenazgo (la edición enlaza la campaña). Revisado el 2026-11-25.

| #   | Título                                                    | Sistema             | Tipo         | Ficha                                  | Nota                                                    |
| --- | --------------------------------------------------------- | ------------------- | ------------ | -------------------------------------- | ------------------------------------------------------- |
| 1   | Axis Mundi                                                | axis-mundi          | básico       | axis-mundi                             | 77 Mundos, enero de 2022.                               |
| 2   | Estación Norte                                            | axis-mundi          | aventura     | axis-mundi-estacion-norte              | 77 Mundos.                                              |
| 3   | Vieja Escuela: el juego de rol (edición revisada)         | vieja-escuela       | básico       | vieja-escuela-edicion-revisada         | Lulu, octubre de 2026.                                  |
| 4   | Kaylos OSR                                                | kaylos-osr          | básico       | kaylos-osr                             | Verkami (2024).                                         |
| 5   | Kaylos OSR 2.1                                            | kaylos-osr          | básico       | kaylos-osr-2-1                         | Verkami (2026), pendiente de entrega.                   |
| 6   | Helvéczia (caja)                                          | helveczia           | básico       | helveczia-caja                         | Verkami (2022).                                         |
| 7   | El Mazmorrón                                              | dnd-5e-2014         | aventura     | el-mazmorron                           | Para D&D o cualquier juego de fantasía; Verkami (2024). |
| 8   | Mazmorrón: El Azulón                                      | dnd-5e-2014         | aventura     | mazmorron-el-azulon                    | En campaña en Verkami hasta el 2026-12-27.              |
| 9   | Magia & Acero White Box                                   | swords-and-wizardry | básico       | magia-y-acero-white-box                | Adaptación de White Box FMAG; Lulu.                     |
| 10  | Más allá de Corny Groń                                    | knave               | ambientación | mas-alla-de-corny-gron                 | Outremer; Verkami (2026).                               |
| 11  | El castillo de la Reina Velada                            | knave               | aventura     | castillo-de-la-reina-velada            | Módulo de Corny Groń.                                   |
| 12  | Eirendor: El albor de la Quinta Edad                      | eirendor            | básico       | eirendor-el-albor-de-la-quinta-edad    | Yipikayei; Verkami (2016).                              |
| 13  | Eirendor: La tumba de los perdidos                        | eirendor            | aventura     | eirendor-la-tumba-de-los-perdidos      | Meta de la campaña de Verkami.                          |
| 14  | Eirendor: Deseos oscuros                                  | eirendor            | aventura     | eirendor-deseos-oscuros                | Yipikayei.                                              |
| 15  | Eirendor: La bruja de El Cuello y su retorcida repostería | eirendor            | aventura     | eirendor-la-bruja-de-el-cuello         | Yipikayei.                                              |
| 16  | Manual del Jugador de Trasgos y Mazmorras                 | trasgos-y-mazmorras | básico       | trasgos-y-mazmorras-manual-del-jugador | Trasgotauro; PDF gratuito y Lulu.                       |

### Traducciones al castellano que faltaban (issue #160, parte 2)

Revisado en Juegos de la Mesa Redonda, Nosolorol, Outremer, The Hills Press y Verkami el 2026-11-25. Dolmenwood en castellano son ediciones de sus fichas (Nosolorol, mecenazgo de 2025).

| #   | Título                                                  | Sistema               | Tipo         | Ficha                                             | Nota                               |
| --- | ------------------------------------------------------- | --------------------- | ------------ | ------------------------------------------------- | ---------------------------------- |
| 1   | Labyrinth Lord (caja)                                   | labyrinth-lord        | básico       | labyrinth-lord-caja                               | Nosolorol.                         |
| 2   | Labyrinth Lord Aventuras Vol. 1                         | labyrinth-lord        | aventura     | labyrinth-lord-aventuras-vol-1                    | Nosolorol.                         |
| 3   | A Rasp of Sand + Knave                                  | knave                 | suplemento   | a-rasp-of-sand                                    | Outremer.                          |
| 4   | Black Sword Hack                                        | black-sword-hack      | básico       | black-sword-hack                                  | The Hills Press.                   |
| 5   | For Coin & Blood                                        | for-coin-and-blood    | básico       | for-coin-and-blood                                | The Hills Press.                   |
| 6   | For Coin & Blood: La Corona de Sangre                   | for-coin-and-blood    | ambientación | for-coin-and-blood-la-corona-de-sangre            | The Hills Press.                   |
| 7   | Runecairn: Wardensaga                                   | runecairn             | básico       | runecairn-wardensaga                              | Outremer.                          |
| 8   | Runecairn: Bestiario                                    | runecairn             | suplemento   | runecairn-bestiario                               | Outremer.                          |
| 9   | Old-School Essentials (Fantasía clásica)                | old-school-essentials | básico       | ose-classic-game-set                              | The Hills Press, 2021.             |
| 10  | El agujero en el roble                                  | old-school-essentials | aventura     | the-hole-in-the-oak                               | The Hills Press, 2022.             |
| 11  | Fantasía avanzada: Reglas de género                     | old-school-essentials | suplemento   | ose-advanced-fantasy-genre-rules                  | The Hills Press, 2022.             |
| 12  | Fantasía avanzada: Hechizos para druidas e ilusionistas | old-school-essentials | suplemento   | ose-advanced-fantasy-druid-and-illusionist-spells | The Hills Press, 2022.             |
| 13  | Tornwood y la Tumba Desconocida                         | old-school-essentials | aventura     | tornwood-y-la-tumba-desconocida                   | The Hills Press, 2022.             |
| 14  | Gusano carroñero #1                                     | old-school-essentials | otro         | gusano-carronero-1                                | Revista; The Hills Press, 2022.    |
| 15  | Los salones del Rey de Sangre                           | old-school-essentials | aventura     | halls-of-the-blood-king                           | The Hills Press, 2022.             |
| 16  | Temblores bajo la montaña sagrada                       | old-school-essentials | aventura     | holy-mountain-shaker                              | The Hills Press, 2024.             |
| 17  | Fantasía avanzada: Bestiario                            | old-school-essentials | suplemento   | ose-advanced-fantasy-monsters                     | The Hills Press, 2024.             |
| 18  | Fantasía avanzada: Tesoros                              | old-school-essentials | suplemento   | ose-advanced-fantasy-treasures                    | The Hills Press, 2024.             |
| 19  | El Archivo de Electro #1                                | the-electrum-archive  | básico       | el-archivo-de-electro-1                           | Zine; Outremer.                    |
| 20  | Cursed!                                                 | knave                 | suplemento   | cursed                                            | Zine; Outremer.                    |
| 21  | Eirendor: Tesoros & Monstruos                           | eirendor              | suplemento   | eirendor-tesoros-y-monstruos                      | Yipikayei; Verkami (2017).         |
| 22  | Eirendor: El Palacio de los Sueños                      | eirendor              | aventura     | eirendor-el-palacio-de-los-suenos                 | Telar de Leyendas; Verkami (2017). |

Entra todo lo publicado en castellano aunque esté agotado, también los zines impresos. Las fechas salen de la campaña de mecenazgo o de la preventa y, si no, del alta del producto en la tienda de la editorial. Fuera: Mörk Borg no tiene todavía edición en castellano; Siete Pecados (Nosolorol) es un suplemento para SRD 5 y OSR sin sistema propio; Knave en castellano solo está en PDF de «paga lo que quieras».

### Campañas de Verkami (2026-11-25)

Lo de la familia de D&D en la lista de proyectos financiados de Verkami que faltaba. Clásicos del Mazmorreo 1.ª y 2.ª edición y la primera pantalla son ediciones de sus fichas; Dragonlight ya estaba y gana su campaña.

| #   | Título                                                           | Sistema                | Tipo         | Ficha                                                             | Nota                                       |
| --- | ---------------------------------------------------------------- | ---------------------- | ------------ | ----------------------------------------------------------------- | ------------------------------------------ |
| 1   | Dungeons & Cthulhu: El templo perdido de Hastur el Innombrable   | dungeon-crawl-classics | aventura     | dungeons-and-cthulhu-el-templo-perdido-de-hastur                  | Ediciones T&T; Verkami (2017).             |
| 2   | Dungeons & Cthulhu: La siniestra fortaleza de Bahía Espinosa     | dungeon-crawl-classics | aventura     | dungeons-and-cthulhu-la-siniestra-fortaleza-de-bahia-espinosa     | Ediciones T&T; Verkami (2019).             |
| 3   | Dungeons & Cthulhu: La sombra funesta de las ruinas de Rocavieja | dungeon-crawl-classics | aventura     | dungeons-and-cthulhu-la-sombra-funesta-de-las-ruinas-de-rocavieja | Ediciones T&T; Verkami (2021).             |
| 4   | Dungeon Hack: Aventureros Errantes                               | dungeon-hack           | básico       | dungeon-hack-aventureros-errantes                                 | Yipikayei; Verkami (2018).                 |
| 5   | Crónicas de Aarth                                                | dnd-5e-2014            | aventura     | cronicas-de-aarth                                                 | Sugaar Editorial; Verkami (2019).          |
| 6   | La Isla de Vyrr                                                  | dnd-5e-2014            | aventura     | la-isla-de-vyrr                                                   | Rolecat; Verkami (2019).                   |
| 7   | Brancalonia                                                      | dnd-5e-2014            | ambientación | brancalonia                                                       | Cursed Ink; Verkami (2025).                |
| 8   | Tanares RPG 5E                                                   | dnd-5e-2014            | ambientación | tanares                                                           | Akuma Studio; Verkami (2025).              |
| 9   | Cómo seducir a un dragón                                         | dnd-5e-2014            | suplemento   | como-seducir-a-un-dragon                                          | Verkami (2023).                            |
| 10  | Entrando en la mazmorra                                          | dnd-5e-2014            | otro         | entrando-en-la-mazmorra                                           | Verkami (2020).                            |
| 11  | Compendio de objetos mágicos: ¿Y esto qué hace?                  | dnd-5e-2014            | suplemento   | compendio-de-objetos-magicos-y-esto-que-hace                      | La Mazmorra del Roleo; Verkami (2025).     |
| 12  | El último banquete                                               | dnd-5e-2014            | aventura     | el-ultimo-banquete                                                | La Mazmorra del Roleo; Verkami (2026).     |
| 13  | La caverna misteriosa                                            | dnd-5e-2014            | aventura     | la-caverna-misteriosa                                             | La Mazmorra del Roleo; Verkami (2026).     |
| 14  | El Grimorio del Herbalista                                       | dnd-5e-2014            | suplemento   | el-grimorio-del-herbalista                                        | En campaña en Verkami hasta el 2026-12-01. |
| 15  | SRD 5.2 + Dragonlight                                            | dnd-5e-2024            | básico       | srd-5-2-dragonlight                                               | Dragon Lighthouse; Verkami (2025).         |

Fuera, por no derivar de D&D: Walpurgis (sistema propio de terror), Fallen Justice (suplemento de Tiny Supers), Kobold: aventuras en Tzarkuhdea (d100 de BRP), Buscadores de mazmorras (sistema indie propio) y Tierras Quebradas (sistema propio). Save Private Tom (La Mazmorra del Roleo) está en inglés y Abrerinto (Crónicas de Aarth) es un librojuego.

### Yipikayei (2026-11-26)

Lo que faltaba de la editorial tras el aviso de un lector. Revisado en Juegos de la Mesa Redonda, Tesoros de la Marca, Verkami, Sinergia de Rol y el catálogo de la editorial en todostuslibros; la web de Yipikayei ya no existe. Fuera, por no ser de la familia de D&D: Frágil y Frágil: Pozoamargo, y The Sprawl (Powered by the Apocalypse). Luna Roja se anunció para 2018 sin que conste que saliera. La Edición Básica de Dungeon Hack (2019) es una edición de su ficha. Sin datos: YKY Especial 1.

| #   | Título                                                         | Sistema            | Tipo         | Ficha                                        | Nota                                       |
| --- | -------------------------------------------------------------- | ------------------ | ------------ | -------------------------------------------- | ------------------------------------------ |
| 1   | Leyendas de Arkham                                             | eirendor           | ambientación | eirendor-leyendas-de-arkham                  | Yipikayei; Verkami (2018).                 |
| 2   | Aventura!                                                      | eirendor           | suplemento   | eirendor-aventura                            | Meta de Tesoros & Monstruos; PDF gratuito. |
| 3   | Estrellas Errantes                                             | estrellas-errantes | básico       | estrellas-errantes                           | Yipikayei, 2017.                           |
| 4   | Estrellas Errantes: Malas compañías I, una historia de piratas | estrellas-errantes | aventura     | estrellas-errantes-malas-companias-i         | Códice Grupo Creativo y Yipikayei, 2018.   |
| 5   | Eirendor: Descenso al Pozo del Demonio Blanco                  | eirendor           | aventura     | eirendor-descenso-al-pozo-del-demonio-blanco | Yipikayei, diciembre de 2017.              |

## Libros de los creadores de los mundos (issue #189)

Material para 5E y 5.5E que los creadores originales de un mundo de D&D publican
por su cuenta, fuera de Wizards, en DMs Guild: Keith Baker (Eberron) y Ed
Greenwood (Reinos Olvidados). Entra si el creador firma primero o es uno de tres
autores como máximo, aunque solo esté en inglés o en PDF. Fuera: lo de Wizards,
las versiones para Roll20 y Fantasy Grounds, los lotes, las traducciones a otros
idiomas, las antologías con más autores (_Elminster's Candlekeep Companion_,
_Darkhold_, _Rashemen_, _Amarune's Almanac_) y _Curtain Call_, que ya solo se
vende como módulo para mesa virtual. Revisado el 2026-11-30 con la búsqueda por
autor de DMs Guild.

| #   | Título                                                                                                                                                                       | Sistema         | Tipo         | Creador      | Año  | Ficha                                      |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ------------ | ------------ | ---- | ------------------------------------------ |
| 1   | [Exploring Eberron](https://www.dmsguild.com/en/product/315887/exploring-eberron)                                                                                            | D&D 5E (2014)   | ambientación | Keith Baker  | 2020 | exploring-eberron                          |
| 2   | [Exploring Eberron (5.5e)](https://www.dmsguild.com/en/product/564218/exploring-eberron-5-5e)                                                                                | D&D 5.5E (2024) | ambientación | Keith Baker  | 2026 | exploring-eberron-5-5e                     |
| 3   | [Chronicles of Eberron](https://www.dmsguild.com/en/product/415474/chronicles-of-eberron)                                                                                    | D&D 5E (2014)   | ambientación | Keith Baker  | 2022 | chronicles-of-eberron                      |
| 4   | [Frontiers of Eberron: Quickstone](https://www.dmsguild.com/en/product/493112/frontiers-of-eberron-quickstone)                                                               | D&D 5E (2014)   | ambientación | Keith Baker  | 2024 | frontiers-of-eberron-quickstone            |
| 5   | [Morgrave Miscellany](https://www.dmsguild.com/en/product/270012/morgrave-miscellany)                                                                                        | D&D 5E (2014)   | suplemento   | Keith Baker  | 2019 | morgrave-miscellany                        |
| 6   | [Dread Metrol: Into the Mists](https://www.dmsguild.com/en/product/364000/dread-metrol-into-the-mists)                                                                       | D&D 5E (2014)   | ambientación | Keith Baker  | 2021 | dread-metrol-into-the-mists                |
| 7   | [Eberron Confidential](https://www.dmsguild.com/en/product/335554/eberron-confidential)                                                                                      | D&D 5E (2014)   | suplemento   | Keith Baker  | 2020 | eberron-confidential                       |
| 8   | [Magic Sword: An Eberron Story Seed](https://www.dmsguild.com/en/product/326741/magic-sword-an-eberron-story-seed)                                                           | D&D 5E (2014)   | aventura     | Keith Baker  | 2020 | magic-sword-an-eberron-story-seed          |
| 9   | [Trust No One](https://www.dmsguild.com/en/product/254452/trust-no-one)                                                                                                      | D&D 5E (2014)   | aventura     | Keith Baker  | 2018 | trust-no-one                               |
| 10  | [The Border Kingdoms](https://www.dmsguild.com/en/product/244431/the-border-kingdoms)                                                                                        | D&D 5E (2014)   | ambientación | Ed Greenwood | 2018 | the-border-kingdoms                        |
| 11  | [Thay: Land of the Red Wizards](https://www.dmsguild.com/en/product/386190/thay-land-of-the-red-wizards)                                                                     | D&D 5E (2014)   | ambientación | Ed Greenwood | 2022 | thay-land-of-the-red-wizards               |
| 12  | [Souls for the Taking: The Return of Larloch Book 1](https://www.dmsguild.com/en/product/549436/souls-for-the-taking-the-return-of-larloch-book-1)                           | D&D 5.5E (2024) | aventura     | Ed Greenwood | 2026 | souls-for-the-taking                       |
| 13  | [Forgotten Realms: Monsters of Faerûn](https://www.dmsguild.com/en/product/569781/forgotten-realms-monsters-of-faerun)                                                       | D&D 5.5E (2024) | suplemento   | Ed Greenwood | 2026 | forgotten-realms-monsters-of-faerun        |
| 14  | [Forgotten Realms: Mulhorand Campaign Guide](https://www.dmsguild.com/en/product/458929/forgotten-realms-mulhorand-campaign-guide)                                           | D&D 5E (2014)   | ambientación | Ed Greenwood | 2023 | mulhorand-campaign-guide                   |
| 15  | [Halflings & Hops: Gazetteer of Luiren](https://www.dmsguild.com/en/product/423655/halflings-hops-gazetteer-of-luiren)                                                       | D&D 5E (2014)   | ambientación | Ed Greenwood | 2023 | halflings-and-hops                         |
| 16  | [The Adventurer's Cocktail Guide](https://www.dmsguild.com/en/product/484840/the-adventurer-s-cocktail-guide)                                                                | D&D 5E (2014)   | otro         | Ed Greenwood | 2024 | the-adventurers-cocktail-guide             |
| 17  | [Adventurer's Guide to Food of the Forgotten Realms](https://www.dmsguild.com/en/product/497318/adventurer-s-guide-to-food-of-the-forgotten-realms)                          | D&D 5E (2014)   | otro         | Ed Greenwood | 2024 | food-of-the-forgotten-realms               |
| 18  | [The Adventurer's Guide to Cheese of the Underdark](https://www.dmsguild.com/en/product/513186/the-adventurer-s-guide-to-cheese-of-the-underdark)                            | D&D 5E (2014)   | otro         | Ed Greenwood | 2025 | cheese-of-the-underdark                    |
| 19  | [The Adventurer's Guide to Cocktails of the Underdark](https://www.dmsguild.com/en/product/498467/the-adventurer-s-guide-to-cocktails-of-the-underdark)                      | D&D 5E (2014)   | otro         | Ed Greenwood | 2024 | cocktails-of-the-underdark                 |
| 20  | [The Adventurer's Guide to Cocktails from the Dark Side](https://www.dmsguild.com/en/product/499832/the-adventurer-s-guide-to-cocktails-from-the-dark-side)                  | D&D 5E (2014)   | otro         | Ed Greenwood | 2024 | cocktails-from-the-dark-side               |
| 21  | [CCC-GHC-02 Skulljaw Hill](https://www.dmsguild.com/en/product/200738/ccc-ghc-02-skulljaw-hill)                                                                              | D&D 5E (2014)   | aventura     | Ed Greenwood | 2016 | ccc-ghc-02-skulljaw-hill                   |
| 22  | [CCC-GHC-03 Facing the Dark](https://www.dmsguild.com/en/product/200739/ccc-ghc-03-facing-the-dark)                                                                          | D&D 5E (2014)   | aventura     | Ed Greenwood | 2016 | ccc-ghc-03-facing-the-dark                 |
| 23  | [CCC-GHC-07 The River Runs Red](https://www.dmsguild.com/en/product/228106/ccc-ghc-07-the-river-runs-red)                                                                    | D&D 5E (2014)   | aventura     | Ed Greenwood | 2017 | ccc-ghc-07-the-river-runs-red              |
| 24  | [CCC-GHC-08 Death in the Ruins](https://www.dmsguild.com/en/product/228107/ccc-ghc-08-death-in-the-ruins)                                                                    | D&D 5E (2014)   | aventura     | Ed Greenwood | 2017 | ccc-ghc-08-death-in-the-ruins              |
| 25  | [CCC-GHC-09 Swamp of Death](https://www.dmsguild.com/en/product/228108/ccc-ghc-09-swamp-of-death)                                                                            | D&D 5E (2014)   | aventura     | Ed Greenwood | 2017 | ccc-ghc-09-swamp-of-death                  |
| 26  | [Umbrous Unpleasantness at Undreth's Unicorn](https://www.dmsguild.com/en/product/241616/umbrous-unpleasantness-at-undreth-s-unicorn)                                        | D&D 5E (2014)   | otro         | Ed Greenwood | 2018 | umbrous-unpleasantness-at-undreths-unicorn |
| 27  | [Tyrants in Scarlet: The Founding History of the Zulkirs of Thay](https://www.dmsguild.com/en/product/253571/tyrants-in-scarlet-the-founding-history-of-the-zulkirs-of-thay) | D&D 5E (2014)   | ambientación | Ed Greenwood | 2018 | tyrants-in-scarlet                         |

## Otras familias

Juegos sin relación genealógica con D&D, con `dnd_family: false`. De cada uno
entra todo su catálogo de rol en inglés y en castellano, de la editorial titular
o de las que tienen licencia. Revisado con el usuario antes de crear las fichas.

### Aquelarre

Lista cruzada de la Wikipedia en castellano y en inglés, el índice de RPGGeek,
la tienda de Nosolorol, la campaña de Malefica Trinitas y DriveThruRPG
(2026-12-22). Fuera: Nahui Ollin (otro juego del mismo autor), los Rolatos de
Crom (relatos), la edición francesa de Crom, la baraja Deck100 de Nocturnal
Media, el material de otras editoriales en DriveThruRPG (Ablaneda, El Ojo
Oscuro, Misterios ocultos, la revista Medieval, Merlyn's Scroll) y el
merchandising.

#### Sistemas de Aquelarre

| #   | Sistema                      | Editoriales                                    | Año  | Deriva de                     | Fuente                                                                | Ficha                       | Nota                                                                                    |
| --- | ---------------------------- | ---------------------------------------------- | ---- | ----------------------------- | --------------------------------------------------------------------- | --------------------------- | --------------------------------------------------------------------------------------- |
| 1   | Aquelarre 1.ª edición        | Joc Internacional                              | 1990 | —                             | [Wikipedia](<https://es.wikipedia.org/wiki/Aquelarre_(juego_de_rol)>) | aquelarre-1e                | 13 de noviembre de 1990.                                                                |
| 2   | Aquelarre 2.ª edición        | La Caja de Pandora, Proyectos Editoriales Crom | 1999 | 1.ª: revisión                 | [Wikipedia](<https://es.wikipedia.org/wiki/Aquelarre_(juego_de_rol)>) | aquelarre-2e                | Revisada a color en 2001 («La tentación»); Crom la continúa de 2002 a 2004.             |
| 3   | Aquelarre 3.ª edición        | Nosolorol, Nocturnal Media                     | 2011 | 2.ª: revisión (por confirmar) | [Nosolorol](https://www.nosolorol.com/aquelarre)                      | aquelarre-3e                | Edición inglesa de Nocturnal Media (Kickstarter de 2015, libro en 2018-2020).           |
| 4   | Aquelarre: Malefica Trinitas | Nosolorol                                      | 2023 | 3.ª: revisión                 | [campaña de Nosolorol](https://www.nosolorol.com/campana/aquelarre)   | aquelarre-malefica-trinitas | Reglas revisadas, tres volúmenes; año de la guía de inicio, los volúmenes por publicar. |

#### Libros de Aquelarre

| #   | Título                                             | Sistema | Tipo           | Año       | Ediciones                                         | Ficha                               | Nota                                                              |
| --- | -------------------------------------------------- | ------- | -------------- | --------- | ------------------------------------------------- | ----------------------------------- | ----------------------------------------------------------------- |
| 1   | Aquelarre                                          | 1.ª     | básico         | 1990      | Joc Internacional                                 | aquelarre-1e-basico                 |                                                                   |
| 2   | Lilith                                             | 1.ª     | suplemento     | 1991      | Joc Internacional                                 | aquelarre-lilith                    | Tipo por confirmar.                                               |
| 3   | Rerum Demoni                                       | 1.ª     | suplemento     | 1992      | Joc Internacional                                 | aquelarre-rerum-demoni              | Bestiario demoníaco.                                              |
| 4   | Danza Macabra                                      | 1.ª     | aventura       | 1992      | Joc Internacional; Crom (2002, con pantallas)     | aquelarre-danza-macabra             | La reedición de Crom de 2002 lleva pantallas.                     |
| 5   | Rinascita                                          | 1.ª     | ambientación   | 1993      | Joc Internacional                                 | aquelarre-rinascita                 |                                                                   |
| 6   | Dracs                                              | 1.ª     | ambientación   | 1994      | Joc Internacional                                 | aquelarre-dracs-1e                  | RPGGeek dice 1993; Nosolorol y la Wikipedia, 1994.                |
| 7   | Rincón                                             | 1.ª     | aventura       | 1995      | Joc Internacional                                 | aquelarre-rincon                    | Campaña.                                                          |
| 8   | Villa y Corte                                      | 1.ª     | ambientación   | 1996      | Joc Internacional                                 | aquelarre-villa-y-corte             |                                                                   |
| 9   | Aquelarre (2.ª edición)                            | 2.ª     | básico         | 1999      | La Caja de Pandora (1999 y 2001, revisada)        | aquelarre-2e-basico                 | «Aquelarre, la tentación» (2001) como edición revisada del mismo. |
| 10  | Mitos y Leyendas vol. 0 + Pantallas                | 2.ª     | otro           | 2000      | La Caja de Pandora                                | aquelarre-mitos-y-leyendas          | Pantalla con libreto.                                             |
| 11  | Ad Intra Mare I                                    | 2.ª     | aventura       | 2000      | La Caja de Pandora                                | aquelarre-ad-intra-mare-1           | Mitos y Leyendas vol. I.                                          |
| 12  | Ad Intra Mare II                                   | 2.ª     | aventura       | 2000      | La Caja de Pandora                                | aquelarre-ad-intra-mare-2           | Mitos y Leyendas vol. II.                                         |
| 13  | Ultreya                                            | 2.ª     | aventura       | 2000      | La Caja de Pandora                                | aquelarre-ultreya                   | Mitos y Leyendas vol. III.                                        |
| 14  | Akercodex: Jentilen Lurra                          | 2.ª     | ambientación   | 2000      | La Caja de Pandora; Crom (2002, El brumoso norte) | aquelarre-jentilen-lurra            |                                                                   |
| 15  | Akercodex: Fogar de Breogán                        | 2.ª     | ambientación   | 2000      | La Caja de Pandora; Crom (2002, El brumoso norte) | aquelarre-fogar-de-breogan          |                                                                   |
| 16  | Akercodex: Las leyendas del macho cabrío           | 2.ª     | suplemento     | 2000      | La Caja de Pandora                                | aquelarre-leyendas-del-macho-cabrio | Tipo por confirmar.                                               |
| 17  | Codex Inquisitorius                                | 2.ª     | suplemento     | 2001      | La Caja de Pandora; Crom (2002)                   | aquelarre-codex-inquisitorius       | El Tribunal de la Santa Inquisición.                              |
| 18  | La Fraternitas de la Vera Lucis                    | 2.ª     | suplemento     | 2002      | Proyectos Editoriales Crom                        | aquelarre-fraternitas-vera-lucis    |                                                                   |
| 19  | Al-Andalus                                         | 2.ª     | ambientación   | 2002      | Proyectos Editoriales Crom                        | aquelarre-al-andalus                |                                                                   |
| 20  | Medina Gharnata                                    | 2.ª     | ambientación   | 2002      | Proyectos Editoriales Crom                        | aquelarre-medina-gharnata           |                                                                   |
| 21  | Ars Medica                                         | 2.ª     | suplemento     | 2002      | Proyectos Editoriales Crom                        | aquelarre-ars-medica                |                                                                   |
| 22  | Grimorio                                           | 2.ª     | suplemento     | 2002      | Proyectos Editoriales Crom                        | aquelarre-grimorio                  |                                                                   |
| 23  | Sefarad                                            | 2.ª     | ambientación   | 2003      | Proyectos Editoriales Crom                        | aquelarre-sefarad                   | La Wikipedia da 2003 y su referencia, febrero de 2002.            |
| 24  | Aquelarre Apócrifo                                 | 2.ª     | suplemento     | 2003      | Proyectos Editoriales Crom                        | aquelarre-apocrifo                  |                                                                   |
| 25  | Ars Carmina                                        | 2.ª     | suplemento     | 2003      | Proyectos Editoriales Crom                        | aquelarre-ars-carmina               | El libro secreto de los juglares.                                 |
| 26  | Ars Magna                                          | 2.ª     | suplemento     | 2003      | Proyectos Editoriales Crom                        | aquelarre-ars-magna                 | El libro secreto de los alquimistas.                              |
| 27  | Descriptio Cordubae                                | 2.ª     | ambientación   | 2003      | Proyectos Editoriales Crom                        | aquelarre-descriptio-cordubae       |                                                                   |
| 28  | Aquelarre: Juego de rol demoníaco medieval         | 3.ª     | básico         | 2011      | Nosolorol; Nocturnal Media (inglés, 2018)         | aquelarre-3e-basico                 | Reimpresión corregida a la venta.                                 |
| 29  | Asturies Medievalia                                | 3.ª     | ambientación   | 2012      | Nosolorol; Nocturnal Media (inglés)               | aquelarre-asturies-medievalia       |                                                                   |
| 30  | Saeptum Arbitri                                    | 3.ª     | otro           | 2012      | Nosolorol                                         | aquelarre-saeptum-arbitri           | Pantalla con libreto de 48 páginas.                               |
| 31  | Aquelarre: Breviarium                              | 3.ª     | básico         | 2013      | Nosolorol; Nocturnal Media (inglés, Brevarium)    | aquelarre-breviarium                | Versión resumida del básico.                                      |
| 32  | Ars Malefica                                       | 3.ª     | suplemento     | 2013      | Nosolorol                                         | aquelarre-ars-malefica              |                                                                   |
| 33  | Pecata Iuvenalia                                   | 3.ª     | aventura       | 2014      | Nosolorol (PDF)                                   | aquelarre-pecata-iuvenalia          | Gratis en DriveThruRPG: posible `free_download`.                  |
| 34  | Legendarium Inferni                                | 3.ª     | aventura       | 2014      | Nosolorol                                         | aquelarre-legendarium-inferni       | Tres módulos.                                                     |
| 35  | Daemonolatreia                                     | 3.ª     | suplemento     | 2015      | Nosolorol                                         | aquelarre-daemonolatreia            |                                                                   |
| 36  | Bestiarium Hispaniae                               | 3.ª     | suplemento     | 2015      | Nosolorol                                         | aquelarre-bestiarium-hispaniae      |                                                                   |
| 37  | Decameron                                          | 3.ª     | aventura       | 2016      | Nosolorol (y Deluxe)                              | aquelarre-decameron                 |                                                                   |
| 38  | Retorno a Rincón                                   | 3.ª     | aventura       | 2017      | Nosolorol (y Deluxe)                              | aquelarre-retorno-a-rincon          | Campaña.                                                          |
| 39  | Aquelarre: Pantalla del DJ                         | 3.ª     | otro           | 2017      | Nosolorol                                         | aquelarre-pantalla-del-dj           |                                                                   |
| 40  | Dracs (3.ª edición)                                | 3.ª     | ambientación   | 2018      | Nosolorol                                         | aquelarre-dracs-3e                  | Reescrito y ampliado, con campaña nueva: ficha aparte.            |
| 41  | Ex Mundo Tenebrarum                                | 3.ª     | aventura       | 2018      | Nosolorol                                         | aquelarre-ex-mundo-tenebrarum       | Campaña de nueve fazañas.                                         |
| 42  | Liber Nobilium                                     | 3.ª     | suplemento     | 2019      | Nosolorol                                         | aquelarre-liber-nobilium            |                                                                   |
| 43  | Fatum Sperantia                                    | 3.ª     | aventura       | 2019      | Nocturnal Media (inglés)                          | aquelarre-fatum-sperantia           | Por confirmar si existe en castellano.                            |
| 44  | Cofradía Anatema I: Los infortunios del Deslechado | 3.ª     | aventura       | 2020      | Nosolorol (PDF)                                   | aquelarre-cofradia-anatema-1        |                                                                   |
| 45  | Cofradía Anatema II: Por el país de Oc             | 3.ª     | aventura       | 2021      | Nosolorol (PDF)                                   | aquelarre-cofradia-anatema-2        |                                                                   |
| 46  | Cofradía Anatema III: El reino del cuarto jinete   | 3.ª     | aventura       | 2021      | Nosolorol (PDF)                                   | aquelarre-cofradia-anatema-3        |                                                                   |
| 47  | Terra Nullius                                      | 3.ª     | ambientación   | 2021      | Nosolorol                                         | aquelarre-terra-nullius             |                                                                   |
| 48  | Imago Europe vol. 1                                | 3.ª     | ambientación   | 2021      | Nosolorol                                         | aquelarre-imago-europe-1            |                                                                   |
| 49  | Imago Europe vol. 2                                | 3.ª     | ambientación   | 2022      | Nosolorol                                         | aquelarre-imago-europe-2            |                                                                   |
| 50  | Damnant Foraminis                                  | 3.ª     | aventura       | por fijar | Nosolorol (PDF)                                   | aquelarre-damnant-foraminis         | Gratis para suscriptores.                                         |
| 51  | Negationis Pretium                                 | 3.ª     | aventura       | por fijar | Nosolorol (PDF)                                   | aquelarre-negationis-pretium        | Gratis para suscriptores.                                         |
| 52  | Aquelarre 999                                      | 3.ª     | ambientación   | 2024      | Nosolorol                                         | aquelarre-999                       | Compatible con la 3.ª y con Malefica Trinitas.                    |
| 53  | Satus Dux: Guía de inicio                          | MT      | caja de inicio | 2023-06   | Nosolorol (PDF)                                   | aquelarre-satus-dux                 | Gratis para suscriptores.                                         |
| 54  | Liber I: Mechanica                                 | MT      | básico         | anunciado | Nosolorol                                         | aquelarre-mechanica                 | Mecenazgo cerrado (121.310 €); salida por confirmar.              |
| 55  | Liber II: Cosmographia                             | MT      | suplemento     | anunciado | Nosolorol                                         | aquelarre-cosmographia              | Bestiario.                                                        |
| 56  | Liber III: Medievalia                              | MT      | suplemento     | anunciado | Nosolorol                                         | aquelarre-medievalia                | Ambientación y reglas avanzadas.                                  |
| 57  | Antipara del Director de Juego                     | MT      | otro           | anunciado | Nosolorol                                         | aquelarre-antipara                  | Pantalla.                                                         |

Dudosos, fuera mientras no se confirmen (decidido con el usuario): De buena
cosecha (2014, recopilatorio de Nosolorol con módulos de Aquelarre y de otros
juegos), Treinta años de Aquelarre (2021), En tierra de elfos (2021, solo en RPGGeek), Una noche en la
abadía (2017, PDF gratis de otra editorial en DriveThruRPG) y una pantalla en
inglés de Nocturnal Media que mencionan las noticias de 2020.

### Tierra Media

Lista cruzada de la Wikipedia en inglés (MERP, Decipher, El Anillo Único,
Adventures in Middle-earth), el catálogo de Free League y de Devir en
DriveThruRPG, Juegos de la Mesa Redonda, Mathom, las fichas de La Compañía y los créditos de los libros de la biblioteca del
usuario (2026-12-23). Revisada con el usuario el 2026-12-23: dos sistemas de MERP;
Adventures in Middle-earth y The Lord of the Rings Roleplaying en la familia de
D&D, pero con todo su catálogo en inglés y en castellano. Fuera: hojas de
personaje, fe de erratas, pregenerados y fichas gratuitas, dados, el juego de
cartas Hobbit Tales from the Green Dragon Inn, el kit gratuito de iniciación de
Decipher y, de momento, las ediciones en catalán de Joc y de Devir.

#### Sistemas de la Tierra Media

| #   | Sistema                                                            | Editoriales                                               | Año  | Deriva de          | Ficha                      | Nota                                                           |
| --- | ------------------------------------------------------------------ | --------------------------------------------------------- | ---- | ------------------ | -------------------------- | -------------------------------------------------------------- |
| 1   | MERP (El Señor de los Anillos, el juego de rol de la Tierra Media) | Iron Crown Enterprises, Games Workshop, Joc Internacional | 1984 | —                  | merp-1e                    | Con las guías de ICE de 1982-83.                               |
| 2   | MERP 2.ª edición                                                   | Iron Crown Enterprises, La Factoría de Ideas              | 1993 | MERP: revisión     | merp-2e                    | Edición de coleccionista de 1993; la derivación, con la 1.ª.   |
| 3   | Lord of the Rings Adventure Game                                   | Iron Crown Enterprises, Joc Internacional                 | 1991 | —                  | lotr-adventure-game        | Juego de aventuras básico de Joc (1992).                       |
| 4   | The Lord of the Rings Roleplaying Game (CODA)                      | Decipher, La Factoría de Ideas                            | 2002 | —                  | lotr-decipher              | Fuera el diario del héroe y los PDF solo digitales.            |
| 5   | El Anillo Único 1.ª edición                                        | Cubicle 7, Devir                                          | 2011 | —                  | the-one-ring-1e            |                                                                |
| 6   | El Anillo Único 2.ª edición                                        | Free League, Devir                                        | 2022 | 1.ª: revisión      | the-one-ring-2e            |                                                                |
| 7   | Adventures in Middle-earth                                         | Cubicle 7, Devir                                          | 2016 | D&D 5E: compatible | adventures-in-middle-earth | Familia de D&D, con todo su catálogo (`FULL_CATALOG_SYSTEMS`). |
| 8   | The Lord of the Rings Roleplaying                                  | Free League, Devir                                        | 2023 | D&D 5E: compatible | lotr-roleplaying-5e        | Familia de D&D, con todo su catálogo (`FULL_CATALOG_SYSTEMS`). |

#### Libros de El Anillo Único y de sus versiones para 5E

| #   | Título                                                                         | Sistema | Tipo           | Año  | Ediciones                                                                                                                                             | Ficha                                     | Nota |
| --- | ------------------------------------------------------------------------------ | ------- | -------------- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | ---- |
| 1   | Loremaster's Screen and Lake-town Sourcebook                                   | AU1     | otro           | 2012 | Cubicle 7; Devir (Pantalla del Maestro del Saber y libro de consulta de la Ciudad del Lago)                                                           | the-one-ring-1e-pantalla                  |      |
| 2   | Tales from Wilderland                                                          | AU1     | aventura       | 2012 | Cubicle 7; Devir (Relatos de las Tierras Ásperas)                                                                                                     | the-one-ring-1e-tales-from-wilderland     |      |
| 3   | The Heart of the Wild                                                          | AU1     | ambientación   | 2012 | Cubicle 7; Devir (El corazón del Yermo)                                                                                                               | the-one-ring-1e-heart-of-the-wild         |      |
| 4   | Rivendell                                                                      | AU1     | ambientación   | 2014 | Cubicle 7; Devir (Rivendel)                                                                                                                           | the-one-ring-1e-rivendell                 |      |
| 5   | Ruins of the North                                                             | AU1     | aventura       | 2014 | Cubicle 7; Devir (Ruinas del Norte)                                                                                                                   | the-one-ring-1e-ruins-of-the-north        |      |
| 6   | The Darkening of Mirkwood                                                      | AU1     | aventura       | 2014 | Cubicle 7; Devir (Tinieblas sobre el Bosque Negro)                                                                                                    | the-one-ring-1e-darkening-of-mirkwood     |      |
| 7   | The One Ring Roleplaying Game                                                  | AU1     | básico         | 2014 | Cubicle 7; Devir (El Anillo Único: Juego de rol)                                                                                                      | the-one-ring-1e-basico                    |      |
| 8   | Adventurer's Companion                                                         | AU1     | suplemento     | 2016 | Cubicle 7; Devir (Compendio del aventurero)                                                                                                           | the-one-ring-1e-adventurers-companion     |      |
| 9   | Horse-lords of Rohan                                                           | AU1     | ambientación   | 2016 | Cubicle 7; Devir (Jinetes de Rohan)                                                                                                                   | the-one-ring-1e-horse-lords-of-rohan      |      |
| 10  | Bree                                                                           | AU1     | ambientación   | 2017 | Cubicle 7; Devir                                                                                                                                      | the-one-ring-1e-bree                      |      |
| 11  | Erebor: The Lonely Mountain                                                    | AU1     | ambientación   | 2017 | Cubicle 7; Devir (Erebor, la Montaña Solitaria)                                                                                                       | the-one-ring-1e-erebor                    |      |
| 12  | Oaths of the Riddermark                                                        | AU1     | aventura       | 2017 | Cubicle 7; Devir (Juramentos de la Marca de los Jinetes)                                                                                              | the-one-ring-1e-oaths-of-the-riddermark   |      |
| 13  | Journeys and Maps                                                              | AU1     | otro           | 2018 | Cubicle 7; Devir (Viajes y mapas)                                                                                                                     | the-one-ring-1e-journeys-and-maps         |      |
| 14  | The Laughter of Dragons                                                        | AU1     | aventura       | 2018 | Cubicle 7; Devir (La risa de los dragones)                                                                                                            | the-one-ring-1e-laughter-of-dragons       |      |
| 15  | Loremaster's Screen & Rivendell Compendium                                     | AU2     | otro           | 2022 | Free League; Devir (Pantalla del Maestro del Saber y compendio de Rivendel); Devir en catalán (Pantalla del Mestre del Saber i Compendi de Rivendell) | the-one-ring-2e-loremasters-screen        |      |
| 16  | Ruins of the Lost Realm                                                        | AU2     | ambientación   | 2022 | Free League; Devir (Ruinas del Reino Perdido); Devir en catalán (Ruïnes del Reialme Perdut)                                                           | the-one-ring-2e-ruins-of-the-lost-realm   |      |
| 17  | The One Ring Core Rules                                                        | AU2     | básico         | 2022 | Free League; Devir (El Anillo Único: Libro básico); Devir en catalán (L'Anell Únic: Llibre bàsic)                                                     | the-one-ring-2e-core-rules                |      |
| 18  | The One Ring Starter Set                                                       | AU2     | caja de inicio | 2022 | Free League; Devir (El Anillo Único: Caja de iniciación); Devir en catalán (L'Anell Únic: Caixa d'iniciació)                                          | the-one-ring-2e-starter-set               |      |
| 19  | The One Ring Strider Mode                                                      | AU2     | suplemento     | 2022 | Free League; Devir (Modo Trancos); Devir en catalán (Mode Gambús)                                                                                     | the-one-ring-2e-strider-mode              |      |
| 20  | Tales from the Lone-lands                                                      | AU2     | aventura       | 2023 | Free League; Devir (Relatos de las Tierras Solitarias); Devir en catalán (Relats de les Terres Solitàries)                                            | the-one-ring-2e-tales-from-the-lone-lands |      |
| 21  | Moria: Through the Doors of Durin                                              | AU2     | ambientación   | 2024 | Free League; Devir (Moria: A través de las puertas de Durin); Devir en catalán (Mòria: A través de les portes de Durin)                               | the-one-ring-2e-moria                     |      |
| 22  | Realms of the Three Rings                                                      | AU2     | ambientación   | 2024 | Free League; Devir (Reinos de los Tres Anillos); Devir en catalán (Reialmes dels Tres Anells)                                                         | the-one-ring-2e-realms-of-the-three-rings |      |
| 23  | Hands of the White Wizard                                                      | AU2     | aventura       | 2025 | Free League; Devir (Manos del mago blanco); Devir en catalán (Mans del Mag Blanc)                                                                     | the-one-ring-2e-hands-of-the-white-wizard |      |
| 24  | The One Ring Starter Set – Over Hill and Under Hill                            | AU2     | caja de inicio | 2025 | Free League; Devir (Caja de inicio: Sobre la colina y bajo la colina)                                                                                 | the-one-ring-2e-over-hill-and-under-hill  |      |
| 25  | Hobbit Tales                                                                   | AU2     | aventura       | 2026 | Free League                                                                                                                                           | the-one-ring-2e-hobbit-tales              |      |
| 26  | Loremaster's Screen and Peoples of Wilderland & Character Lifepaths Compendium | AU2     | otro           | 2026 | Free League                                                                                                                                           | the-one-ring-2e-screen-wilderland         |      |
| 27  | Player's Guide                                                                 | AiME    | básico         | 2016 | Cubicle 7; Devir (Guía del jugador)                                                                                                                   | aime-players-guide                        |      |
| 28  | Loremaster's Guide                                                             | AiME    | básico         | 2017 | Cubicle 7; Devir (Guía del Maestro del Saber)                                                                                                         | aime-loremasters-guide                    |      |
| 29  | Rhovanion Region Guide                                                         | AiME    | ambientación   | 2017 | Cubicle 7; Devir (Guía regional de Rhovanion)                                                                                                         | aime-rhovanion-region-guide               |      |
| 30  | The Eaves of Mirkwood & Loremaster's Screen                                    | AiME    | otro           | 2017 | Cubicle 7; Devir (El Dosel del Bosque Negro y Pantalla del Maestro del Saber)                                                                         | aime-eaves-of-mirkwood                    |      |
| 31  | The Mirkwood Campaign                                                          | AiME    | aventura       | 2017 | Cubicle 7; Devir (La campaña del Bosque Negro)                                                                                                        | aime-mirkwood-campaign                    |      |
| 32  | The Road Goes Ever On                                                          | AiME    | otro           | 2017 | Cubicle 7; Devir (El camino sigue y sigue)                                                                                                            | aime-the-road-goes-ever-on                |      |
| 33  | Wilderland Adventures                                                          | AiME    | aventura       | 2017 | Cubicle 7; Devir (Aventuras en las Tierras Ásperas)                                                                                                   | aime-wilderland-adventures                |      |
| 34  | Eriador Adventures                                                             | AiME    | aventura       | 2018 | Cubicle 7; Devir (Aventuras en Eriador)                                                                                                               | aime-eriador-adventures                   |      |
| 35  | Rivendell Region Guide                                                         | AiME    | ambientación   | 2018 | Cubicle 7; Devir (Guía regional de Rivendel)                                                                                                          | aime-rivendell-region-guide               |      |
| 36  | Bree-land Region Guide                                                         | AiME    | ambientación   | 2019 | Cubicle 7; Devir (Guía regional de las Tierras de Bree)                                                                                               | aime-bree-land-region-guide               |      |
| 37  | Erebor Adventures                                                              | AiME    | aventura       | 2019 | Cubicle 7; Devir (Aventuras en Erebor)                                                                                                                | aime-erebor-adventures                    |      |
| 38  | Lonely Mountain Region Guide                                                   | AiME    | ambientación   | 2019 | Cubicle 7; Devir (Guía regional de la Montaña Solitaria)                                                                                              | aime-lonely-mountain-region-guide         |      |
| 39  | Rohan Region Guide                                                             | AiME    | ambientación   | 2019 | Cubicle 7                                                                                                                                             | aime-rohan-region-guide                   |      |
| 40  | Loremaster's Screen & Rivendell Compendium                                     | 5E      | otro           | 2023 | Free League; Devir (Pantalla y compendio de Rivendel)                                                                                                 | lotr-5e-loremasters-screen                |      |
| 41  | Ruins of Eriador                                                               | 5E      | ambientación   | 2023 | Free League; Devir (Ruinas de Eriador)                                                                                                                | lotr-5e-ruins-of-eriador                  |      |
| 42  | Shire Adventures                                                               | 5E      | aventura       | 2023 | Free League; Devir (Aventuras en la Comarca)                                                                                                          | lotr-5e-shire-adventures                  |      |
| 43  | Tales from Eriador                                                             | 5E      | aventura       | 2023 | Free League; Devir (Relatos de Eriador)                                                                                                               | lotr-5e-tales-from-eriador                |      |
| 44  | The Lord of the Rings Roleplaying                                              | 5E      | básico         | 2023 | Free League; Devir (El Señor de los Anillos: El juego de rol)                                                                                         | lotr-5e-core                              |      |
| 45  | Keepers of the Elven-rings                                                     | 5E      | ambientación   | 2024 | Free League; Devir (Guardianes de los Anillos de los elfos)                                                                                           | lotr-5e-keepers-of-the-elven-rings        |      |
| 46  | Moria: Shadow of Khazad-dûm                                                    | 5E      | ambientación   | 2024 | Free League; Devir (Moria: La sombra de Khazad-dûm)                                                                                                   | lotr-5e-moria                             |      |
| 47  | The Lord of the Rings Roleplaying 5E Starter Set                               | 5E      | caja de inicio | 2025 | Free League                                                                                                                                           | lotr-5e-starter-set                       |      |
| 48  | Loremaster's Screen & Wilderland Compendium                                    | 5E      | otro           | 2026 | Free League                                                                                                                                           | lotr-5e-screen-wilderland                 |      |
| 49  | Trials of Saruman                                                              | 5E      | aventura       | 2026 | Free League                                                                                                                                           | lotr-5e-trials-of-saruman                 |      |

#### Libros del Adventure Game y de Decipher

| #   | Título                                           | Sistema | Tipo         | Año  | Ediciones                                                                                      | Ficha                                             | Nota |
| --- | ------------------------------------------------ | ------- | ------------ | ---- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------- | ---- |
| 1   | Darker than the Darkness                         | AG      | aventura     | 1991 | Iron Crown Enterprises; Joc Internacional (Más negro que las tinieblas)                        | lotr-adventure-game-darker-than-the-darkness      |      |
| 2   | Lord of the Rings Adventure Game                 | AG      | básico       | 1991 | Iron Crown Enterprises; Joc Internacional (El Señor de los Anillos: Juego de aventuras básico) | lotr-adventure-game-box                           |      |
| 3   | Over the Misty Mountains Cold                    | AG      | aventura     | 1993 | Iron Crown Enterprises; Joc Internacional (Más allá de las frías y brumosas montañas)          | lotr-adventure-game-over-the-misty-mountains-cold |      |
| 4   | Maps of Middle-earth                             | CODA    | otro         | 2002 | Decipher                                                                                       | lotr-decipher-maps                                |      |
| 5   | The Lord of the Rings Roleplaying Game Core Book | CODA    | básico       | 2002 | Decipher; La Factoría de Ideas (El Señor de los Anillos: Libro básico)                         | lotr-decipher-core                                |      |
| 6   | Fell Beasts and Wondrous Magic                   | CODA    | suplemento   | 2003 | Decipher; La Factoría de Ideas (Bestias malignas y magia maravillosa)                          | lotr-decipher-fell-beasts                         |      |
| 7   | Moria                                            | CODA    | ambientación | 2003 | Decipher; La Factoría de Ideas (Moria)                                                         | lotr-decipher-moria                               |      |
| 8   | Narrator's Screen                                | CODA    | otro         | 2003 | Decipher; La Factoría de Ideas (Pantalla del Narrador)                                         | lotr-decipher-narrators-screen                    |      |
| 9   | The Fellowship of the Ring Sourcebook            | CODA    | suplemento   | 2003 | Decipher; La Factoría de Ideas (La Comunidad del Anillo)                                       | lotr-decipher-fellowship                          |      |
| 10  | The Two Towers Sourcebook                        | CODA    | suplemento   | 2003 | Decipher; La Factoría de Ideas (Las Dos Torres)                                                | lotr-decipher-two-towers                          |      |
| 11  | Helm's Deep                                      | CODA    | ambientación | 2005 | Decipher; La Factoría de Ideas (El Abismo de Helm)                                             | lotr-decipher-helms-deep                          |      |

#### Libros de MERP 2.ª edición

| #   | Título                                                     | Tipo         | Año  | Ediciones                                                                                                  | Ficha                              | Nota         |
| --- | ---------------------------------------------------------- | ------------ | ---- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------- | ------------ |
| 1   | Northwestern Middle-earth Gazetteer                        | ambientación | 1992 | Iron Crown Enterprises                                                                                     | merp-2e-northwestern-gazetteer     |              |
| 2   | Middle-earth Campaign Guide                                | suplemento   | 1993 | Iron Crown Enterprises                                                                                     | merp-2e-campaign-guide             |              |
| 3   | Middle-earth Role Playing Combat Screen & Reference Sheets | otro         | 1993 | Iron Crown Enterprises; La Factoría de Ideas (Pantalla)                                                    | merp-2e-combat-screen              |              |
| 4   | Middle-earth Role Playing Second Edition                   | básico       | 1993 | Iron Crown Enterprises; La Factoría de Ideas (El Señor de los Anillos: El juego de rol de la Tierra Media) | merp-2e-collectors-edition         |              |
| 5   | Valar and Maiar                                            | suplemento   | 1993 | Iron Crown Enterprises; La Factoría de Ideas (Valar y Maiar)                                               | merp-2e-valar-and-maiar            |              |
| 6   | Arnor: The Realm                                           | ambientación | 1994 | Iron Crown Enterprises                                                                                     | merp-2e-arnor-the-realm            |              |
| 7   | Creatures of Middle-earth                                  | suplemento   | 1994 | Iron Crown Enterprises; La Factoría de Ideas (Criaturas de la Tierra Media)                                | merp-2e-creatures-of-middle-earth  |              |
| 8   | Elves                                                      | suplemento   | 1994 | Iron Crown Enterprises; La Factoría de Ideas (Elfos)                                                       | merp-2e-elves                      |              |
| 9   | Middle-earth Role Playing Accessory Pack                   | aventura     | 1994 | Iron Crown Enterprises; La Factoría de Ideas (Los pájaros del Páramo Largo)                                | merp-2e-accessory-pack             |              |
| 10  | Minas Tirith                                               | ambientación | 1994 | Iron Crown Enterprises; La Factoría de Ideas (Minas Tirith)                                                | merp-2e-minas-tirith               |              |
| 11  | Moria                                                      | ambientación | 1994 | Iron Crown Enterprises                                                                                     | merp-2e-moria                      |              |
| 12  | Northwestern Middle-earth Map Set                          | otro         | 1994 | Iron Crown Enterprises                                                                                     | merp-2e-northwestern-map-set       |              |
| 13  | Palantír Quest                                             | aventura     | 1994 | Iron Crown Enterprises; Joc Internacional (La búsqueda de la Palantir)                                     | merp-2e-palantir-quest             |              |
| 14  | Treasures of Middle-earth                                  | suplemento   | 1994 | Iron Crown Enterprises; La Factoría de Ideas (Tesoros de la Tierra Media)                                  | merp-2e-treasures-of-middle-earth  |              |
| 15  | Angmar                                                     | ambientación | 1995 | Iron Crown Enterprises; La Factoría de Ideas (Angmar)                                                      | merp-2e-angmar                     |              |
| 16  | Dol Guldur                                                 | ambientación | 1995 | Iron Crown Enterprises; La Factoría de Ideas (Dol Guldur)                                                  | merp-2e-dol-guldur                 |              |
| 17  | Lake-town                                                  | ambientación | 1995 | Iron Crown Enterprises; La Factoría de Ideas (Ciudad del Lago)                                             | merp-2e-lake-town                  |              |
| 18  | Mirkwood                                                   | ambientación | 1995 | Iron Crown Enterprises                                                                                     | merp-2e-mirkwood                   |              |
| 19  | The Kin-strife                                             | ambientación | 1995 | Iron Crown Enterprises; Joc Internacional (La lucha entre parientes)                                       | merp-2e-the-kin-strife             |              |
| 20  | The Shire                                                  | ambientación | 1995 | Iron Crown Enterprises; Joc Internacional (La Comarca)                                                     | merp-2e-the-shire                  |              |
| 21  | Arnor: The People                                          | ambientación | 1996 | Iron Crown Enterprises; La Factoría de Ideas (Las gentes de Arnor)                                         | merp-2e-arnor-the-people           |              |
| 22  | Southern Gondor: The Land                                  | ambientación | 1996 | Iron Crown Enterprises; La Factoría de Ideas (Tierra de Gondor Meridional)                                 | merp-2e-southern-gondor-the-land   |              |
| 23  | Southern Gondor: The People                                | ambientación | 1996 | Iron Crown Enterprises; La Factoría de Ideas (Las gentes de Gondor)                                        | merp-2e-southern-gondor-the-people |              |
| 24  | Arnor: The Land                                            | ambientación | 1997 | Iron Crown Enterprises; La Factoría de Ideas (La tierra de Arnor)                                          | merp-2e-arnor-the-land             |              |
| 25  | Hands of the Healer                                        | suplemento   | 1997 | Iron Crown Enterprises; La Factoría de Ideas (Las manos del sanador)                                       | merp-2e-hands-of-the-healer        |              |
| 26  | The Northern Waste                                         | ambientación | 1997 | Iron Crown Enterprises; La Factoría de Ideas (El Yermo del Norte)                                          | merp-2e-the-northern-waste         |              |
| 27  | Middle-earth Role Playing Poster Maps                      | otro         | 1994 | Iron Crown Enterprises                                                                                     | merp-2e-poster-maps                | Sin portada. |

Dudosos, sin ficha hasta confirmar a qué libro de ICE corresponden: la Pantalla del Director de Juego
(Joc, 1995) y el Atlas del Noroeste de la Tierra Media (Joc, 1994). Mirkwood y La Comarca de La Factoría
de Ideas (2002) se anunciaron y no llegaron a salir.

#### Libros de MERP 1.ª edición

| #   | Título                                              | Tipo           | Año  | Ediciones                                                                                                                                                                         | Ficha                                    | Nota |
| --- | --------------------------------------------------- | -------------- | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ---- |
| 1   | A Campaign and Adventure Guidebook for Middle-earth | suplemento     | 1982 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-campaign-and-adventure-guidebook |      |
| 2   | Angmar: Land of the Witch King                      | ambientación   | 1982 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-angmar                           |      |
| 3   | The Court of Ardor in Southern Middle Earth         | ambientación   | 1982 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-court-of-ardor                   |      |
| 4   | Umbar: Haven of the Corsairs                        | ambientación   | 1982 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-umbar                            |      |
| 5   | Isengard and Northern Gondor                        | ambientación   | 1983 | Iron Crown Enterprises; Joc Internacional (Isengard y las Montañas Blancas)                                                                                                       | merp-1e-isengard                         |      |
| 6   | Northern Mirkwood: The Wood-Elves Realm             | ambientación   | 1983 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-northern-mirkwood                |      |
| 7   | Southern Mirkwood: Haunt of the Necromancer         | ambientación   | 1983 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-southern-mirkwood                |      |
| 8   | Bree and the Barrow-Downs                           | aventura       | 1984 | Iron Crown Enterprises; Joc Internacional (Bree y las Quebradas de los Túmulos)                                                                                                   | merp-1e-bree                             |      |
| 9   | Dagorlad and the Dead Marshes                       | aventura       | 1984 | Iron Crown Enterprises; Joc Internacional (Dagorlad y las ciénagas de los muertos)                                                                                                | merp-1e-dagorlad                         |      |
| 10  | Hillmen of the Trollshaws                           | aventura       | 1984 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-hillmen-of-the-trollshaws        |      |
| 11  | Middle-earth Role Playing                           | básico         | 1984 | Iron Crown Enterprises; Games Workshop (Middle-earth: The Role-playing Game set in J.R.R. Tolkien's World)                                                                        | merp-1e-core-1984                        |      |
| 12  | Moria: The Dwarven City                             | ambientación   | 1984 | Iron Crown Enterprises; Joc Internacional (Moria)                                                                                                                                 | merp-1e-moria                            |      |
| 13  | Rangers of the North: The Kingdom of Arthedain      | ambientación   | 1984 | Iron Crown Enterprises; Joc Internacional (El reino de Arthedain)                                                                                                                 | merp-1e-rangers-of-the-north             |      |
| 14  | The Tower of Cirith Ungol and Shelob's Lair         | aventura       | 1984 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-cirith-ungol                     |      |
| 15  | Erech and the Paths of the Dead                     | aventura       | 1985 | Iron Crown Enterprises; Joc Internacional (Erech y los senderos de los muertos)                                                                                                   | merp-1e-erech                            |      |
| 16  | Goblin-gate and Eagle's Eyrie                       | aventura       | 1985 | Iron Crown Enterprises; Joc Internacional (La puerta de los trasgos)                                                                                                              | merp-1e-goblin-gate                      |      |
| 17  | Haunted Ruins of the Dunlendings                    | aventura       | 1985 | Iron Crown Enterprises; Joc Internacional (Las ruinas malditas de los dunlendinos)                                                                                                | merp-1e-haunted-ruins                    |      |
| 18  | Riders of Rohan                                     | ambientación   | 1985 | Iron Crown Enterprises; Joc Internacional (Los jinetes de Rohan)                                                                                                                  | merp-1e-riders-of-rohan                  |      |
| 19  | Thieves of Tharbad                                  | aventura       | 1985 | Iron Crown Enterprises; Joc Internacional (Los ladrones de Tharbad)                                                                                                               | merp-1e-thieves-of-tharbad               |      |
| 20  | Lords of Middle-earth: Volume I                     | suplemento     | 1986 | Iron Crown Enterprises; Joc Internacional (Señores de la Tierra Media, vol. I)                                                                                                    | merp-1e-lords-of-middle-earth-i          |      |
| 21  | Lórien & The Halls of the Elven Smiths              | ambientación   | 1986 | Iron Crown Enterprises; Joc Internacional (Lórien y las estancias de los herreros elfos)                                                                                          | merp-1e-lorien                           |      |
| 22  | Middle-earth Role Playing (1986)                    | básico         | 1986 | Iron Crown Enterprises (Middle-earth Role Playing: The Role Playing Game of J.R.R. Tolkien's World); Joc Internacional (El Señor de los Anillos: juego de rol de la Tierra Media) | merp-1e-core-1986                        |      |
| 23  | Middle-earth Role Playing Boxed Set                 | caja de inicio | 1986 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-boxed-set                        |      |
| 24  | Phantom of the Northern Marches                     | aventura       | 1986 | Iron Crown Enterprises; Joc Internacional (El fantasma de la Marca del Norte)                                                                                                     | merp-1e-phantom-of-the-northern-marches  |      |
| 25  | Trolls of the Misty Mountains                       | aventura       | 1986 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-trolls-of-the-misty-mountains    |      |
| 26  | Assassins of Dol Amroth                             | aventura       | 1987 | Iron Crown Enterprises; Joc Internacional (Los asesinos de Dol Amroth)                                                                                                            | merp-1e-assassins-of-dol-amroth          |      |
| 27  | Brigands of Mirkwood                                | aventura       | 1987 | Iron Crown Enterprises; Joc Internacional (Forajidos del Bosque Negro)                                                                                                            | merp-1e-brigands-of-mirkwood             |      |
| 28  | Dunland and the Southern Misty Mountains            | ambientación   | 1987 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-dunland                          |      |
| 29  | Ents of Fangorn                                     | ambientación   | 1987 | Iron Crown Enterprises; Joc Internacional (Ents de Fangorn)                                                                                                                       | merp-1e-ents-of-fangorn                  |      |
| 30  | Gates of Mordor                                     | aventura       | 1987 | Iron Crown Enterprises; Joc Internacional (Las puertas de Mordor)                                                                                                                 | merp-1e-gates-of-mordor                  |      |
| 31  | Havens of Gondor: Land of Belfalas                  | ambientación   | 1987 | Iron Crown Enterprises; Joc Internacional (Los puertos de Gondor)                                                                                                                 | merp-1e-havens-of-gondor                 |      |
| 32  | Lords of Middle-earth: Volume II                    | suplemento     | 1987 | Iron Crown Enterprises; Joc Internacional (Señores de la Tierra Media, vol. II)                                                                                                   | merp-1e-lords-of-middle-earth-ii         |      |
| 33  | Lost Realm of Cardolan                              | ambientación   | 1987 | Iron Crown Enterprises; Joc Internacional (El reino perdido de Cardolan)                                                                                                          | merp-1e-lost-realm-of-cardolan           |      |
| 34  | Pirates of Pelargir                                 | aventura       | 1987 | Iron Crown Enterprises; Joc Internacional (Los piratas de Pelargir)                                                                                                               | merp-1e-pirates-of-pelargir              |      |
| 35  | Rivendell: The House of Elrond                      | aventura       | 1987 | Iron Crown Enterprises; Joc Internacional (Rivendel: la casa de Elrond)                                                                                                           | merp-1e-rivendell                        |      |
| 36  | Sea-Lords of Gondor: Pelargir and Lebennin          | ambientación   | 1987 | Iron Crown Enterprises; Joc Internacional (Los señores del mar de Gondor)                                                                                                         | merp-1e-sea-lords-of-gondor              |      |
| 37  | Weathertop: Tower of the Wind                       | ambientación   | 1987 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-weathertop                       |      |
| 38  | Woses of the Black Wood                             | aventura       | 1987 | Iron Crown Enterprises; Joc Internacional (Los woses del Bosque Oscuro)                                                                                                           | merp-1e-woses-of-the-black-wood          |      |
| 39  | Creatures of Middle-earth                           | suplemento     | 1988 | Iron Crown Enterprises; Joc Internacional (Criaturas de la Tierra Media)                                                                                                          | merp-1e-creatures-of-middle-earth        |      |
| 40  | Far Harad: The Scorched Land                        | ambientación   | 1988 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-far-harad                        |      |
| 41  | Halls of the Elven-king                             | ambientación   | 1988 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-halls-of-the-elven-king          |      |
| 42  | Minas Tirith                                        | ambientación   | 1988 | Iron Crown Enterprises; Joc Internacional (Minas Tirith)                                                                                                                          | merp-1e-minas-tirith                     |      |
| 43  | Mirkwood: The Wilds of Rhovanion                    | ambientación   | 1988 | Iron Crown Enterprises; Joc Internacional (El Bosque Negro)                                                                                                                       | merp-1e-mirkwood-wilds-of-rhovanion      |      |
| 44  | Mouths of the Entwash                               | aventura       | 1988 | Iron Crown Enterprises; Joc Internacional (Las bocas del Entaguas)                                                                                                                | merp-1e-mouths-of-the-entwash            |      |
| 45  | Raiders of Cardolan                                 | aventura       | 1988 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-raiders-of-cardolan              |      |
| 46  | Shadow in the South                                 | ambientación   | 1988 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-shadow-in-the-south              |      |
| 47  | Teeth of Mordor                                     | ambientación   | 1988 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-teeth-of-mordor                  |      |
| 48  | Dark Mage of Rhudaur                                | aventura       | 1989 | Iron Crown Enterprises; Joc Internacional (El mago oscuro de Rhudaur)                                                                                                             | merp-1e-dark-mage-of-rhudaur             |      |
| 49  | Denizens of the Dark Wood                           | aventura       | 1989 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-denizens-of-the-dark-wood        |      |
| 50  | Empire of the Witch-king                            | ambientación   | 1989 | Iron Crown Enterprises; Joc Internacional (El imperio del Rey Brujo)                                                                                                              | merp-1e-empire-of-the-witch-king         |      |
| 51  | Forest of Tears                                     | aventura       | 1989 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-forest-of-tears                  |      |
| 52  | Ghosts of the Southern Anduin                       | aventura       | 1989 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-ghosts-of-the-southern-anduin    |      |
| 53  | Lords of Middle-earth: Volume III                   | suplemento     | 1989 | Iron Crown Enterprises; Joc Internacional (Señores de la Tierra Media, vol. III)                                                                                                  | merp-1e-lords-of-middle-earth-iii        |      |
| 54  | Middle-earth Adventure Guidebook II                 | suplemento     | 1989 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-adventure-guidebook-ii           |      |
| 55  | Mount Gundabad                                      | ambientación   | 1989 | Iron Crown Enterprises; Joc Internacional (El monte Gundabad)                                                                                                                     | merp-1e-mount-gundabad                   |      |
| 56  | Perils on the Sea of Rhûn                           | aventura       | 1989 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-perils-on-the-sea-of-rhun        |      |
| 57  | Treasures of Middle-earth                           | suplemento     | 1989 | Iron Crown Enterprises; Joc Internacional (Tesoros de la Tierra Media)                                                                                                            | merp-1e-treasures-of-middle-earth        |      |
| 58  | Warlords of the Desert                              | aventura       | 1989 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-warlords-of-the-desert           |      |
| 59  | Angus McBride's Characters of Middle-earth          | suplemento     | 1990 | Iron Crown Enterprises; Joc Internacional (Personajes de la Tierra Media)                                                                                                         | merp-1e-characters-of-middle-earth       |      |
| 60  | Calenhad: A Beacon of Gondor                        | ambientación   | 1990 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-calenhad                         |      |
| 61  | Ghost Warriors                                      | aventura       | 1990 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-ghost-warriors                   |      |
| 62  | Gorgoroth                                           | ambientación   | 1990 | Iron Crown Enterprises; Joc Internacional (Gorgoroth)                                                                                                                             | merp-1e-gorgoroth                        |      |
| 63  | Greater Harad                                       | ambientación   | 1990 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-greater-harad                    |      |
| 64  | Hazards of the Harad Wood                           | aventura       | 1990 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-hazards-of-the-harad-wood        |      |
| 65  | Rogues of the Borderlands                           | aventura       | 1990 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-rogues-of-the-borderlands        |      |
| 66  | The Necromancer's Lieutenant                        | aventura       | 1990 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-necromancers-lieutenant          |      |
| 67  | Minas Ithil                                         | ambientación   | 1991 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-minas-ithil                      |      |
| 68  | Nazgûl's Citadel                                    | ambientación   | 1991 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-nazguls-citadel                  |      |
| 69  | River Running                                       | aventura       | 1992 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-river-running                    |      |
| 70  | The Grey Mountains                                  | ambientación   | 1992 | Iron Crown Enterprises                                                                                                                                                            | merp-1e-grey-mountains                   |      |

Dudosos, sin ficha hasta confirmar a qué libro de ICE corresponden: Guía de la Tierra Media (Joc, 1989),
Suplemento de reglas (Joc, 1994), y La tierra de Harad (2002) y Aventuras en Harad (2003) de La Factoría
de Ideas. La pantalla de combate de 1984 no tiene ficha propia en Tolkien Gateway.

### La Llamada de Cthulhu

Lista cruzada de leyenda.net (biblioteca de rol de los Mitos, con las ediciones enlazadas entre idiomas), el catálogo de Chaosium y de Edge en DriveThruRPG, la tienda de Shadowlands y Juegos de la Mesa Redonda (2026-12-23). Revisada con el usuario el 2026-12-23: un sistema por edición de Chaosium; licenciatarios ingleses históricos y actuales; Cthulhu d20 en la familia de D&D; El Rastro de Cthulhu, sistema aparte; Delta Green solo mientras fue suplemento (hasta 2016). Fuera: el Miskatonic Repository (programa comunitario), CthulhuTech, Cultos Innombrables, Fate of Cthulhu, Savage Worlds Cthulhu, Cthulhu Hack y Los Mitos de Cthulhu de Sandy Petersen (5E, de Petersen Games).

#### Sistemas de La Llamada de Cthulhu

| #   | Sistema                              | Editoriales                                                                                                                                                 | Año  | Deriva de                   | Ficha               | Nota                                                                             |
| --- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | --------------------------- | ------------------- | -------------------------------------------------------------------------------- |
| 1   | La llamada de Cthulhu 7.ª edición    | Chaosium, Stygian Fox, Cubicle 7, Golden Goblin Press, Edge Entertainment, Edge Studio, Shadowlands, The Hills Press                                        | 2014 | 6.ª: revisión               | coc-7e              | Edge en castellano desde 2019; línea española de Shadowlands.                    |
| 2   | La llamada de Cthulhu 6.ª edición    | Chaosium, Modiphius, Cubicle 7, Golden Goblin Press, Three Fourteen Games, Edge Entertainment, La Factoría de Ideas, Pagan Publishing, Arc Dream Publishing | 2004 | 5.ª: revisión               | coc-6e              | Edición Primigenia de Edge (2011); incluye Achtung! Cthulhu.                     |
| 3   | La llamada de Cthulhu 5.ª edición    | Chaosium, La Factoría de Ideas, Edge Entertainment, Pagan Publishing, HT Editores, Three Fourteen Games, Triad Entertainments                               | 1992 | 4.ª: revisión               | coc-5e              | 5.5 de La Factoría (1998); Edge tradujo la guía del investigador en 2013.        |
| 4   | La llamada de Cthulhu 4.ª edición    | Chaosium, Joc Internacional, La Factoría de Ideas, Triad Entertainments                                                                                     | 1989 | 3.ª: revisión               | coc-4e              | Horror on the Orient Express.                                                    |
| 5   | La llamada de Cthulhu 3.ª edición    | Chaosium, Games Workshop, Joc Internacional, Proyectos Editoriales Crom                                                                                     | 1986 | 2.ª: revisión               | coc-3e              | Joc en castellano desde 1988.                                                    |
| 6   | La llamada de Cthulhu 2.ª edición    | Chaosium, Games Workshop, Joc Internacional, Theatre of the Mind Enterprises, Grenadier Models                                                              | 1983 | 1.ª: revisión               | coc-2e              | Caja; edición británica de Games Workshop.                                       |
| 7   | La llamada de Cthulhu 1.ª edición    | Chaosium, Joc Internacional                                                                                                                                 | 1981 | —                           | coc-1e              | Caja de Sandy Petersen.                                                          |
| 8   | La llamada de Cthulhu d20            | Wizards of the Coast, La Factoría de Ideas                                                                                                                  | 2002 | D&D 3.ª: compatible         | cthulhu-d20         | Familia de D&D; con licencia de Chaosium.                                        |
| 9   | El rastro de Cthulhu                 | Pelgrane Press, Edge Entertainment, Shadowlands                                                                                                             | 2008 | La llamada 6.ª: inspiración | trail-of-cthulhu    | GUMSHOE, con licencia de Chaosium.                                               |
| 10  | Cthulhu d100                         | Three Fourteen Games, Shadowlands                                                                                                                           | 2011 | La llamada 6.ª: inspiración | cthulhu-d100        | Reglamento español sobre GORE (OGL), sin licencia de Chaosium; línea Providence. |
| 11  | El rastro de Cthulhu segunda edición | Pelgrane Press, Shadowlands                                                                                                                                 | 2024 | El rastro: revisión         | trail-of-cthulhu-2e | BackerKit (2024) y preventa de Shadowlands; sin salir aún.                       |

#### Libros de La Llamada de Cthulhu 7.ª edición en castellano

| #   | Título                                          | Tipo         | Año  | Ediciones                                                                                                                                                                                                                              | Ficha                                          | Nota |
| --- | ----------------------------------------------- | ------------ | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ---- |
| 1   | Call of Cthulhu Keeper Rulebook                 | básico       | 2014 | Chaosium; Edge Entertainment (La llamada de Cthulhu: Manual del Guardián)                                                                                                                                                              | coc-7e-keeper-rulebook                         |      |
| 2   | Call of Cthulhu Keeper Screen Pack              | otro         | 2014 | Chaosium; Edge Entertainment (La llamada de Cthulhu: Pantalla del Guardián)                                                                                                                                                            | coc-7e-keeper-screen-pack                      |      |
| 3   | Cthulhu Through the Ages                        | suplemento   | 2014 | Chaosium; Edge Entertainment (Cthulhu a través de las épocas)                                                                                                                                                                          | coc-7e-cthulhu-through-the-ages                |      |
| 4   | Missed Dues & Blackwater Creek                  | aventura     | 2014 | Chaosium; Edge Entertainment (Blackwater Creek y Deudas pendientes)                                                                                                                                                                    | coc-7e-missed-dues-blackwater-creek            |      |
| 5   | Call of Cthulhu Investigator Handbook           | básico       | 2016 | Chaosium; Edge Entertainment (La llamada de Cthulhu: Guía del investigador)                                                                                                                                                            | coc-7e-investigator-handbook                   |      |
| 6   | Call of Cthulhu Quick-Start Rules               | inicio       | 2016 | Chaosium; Edge Entertainment (La llamada de Cthulhu: Reglas de inicio rápido)                                                                                                                                                          | coc-7e-quick-start-rules                       |      |
| 7   | Doors to Darkness                               | aventura     | 2016 | Chaosium; Edge Entertainment (Umbrales a las tinieblas)                                                                                                                                                                                | coc-7e-doors-to-darkness                       |      |
| 8   | Pulp Cthulhu                                    | suplemento   | 2016 | Chaosium; Edge Entertainment (Pulp Cthulhu)                                                                                                                                                                                            | coc-7e-pulp-cthulhu                            |      |
| 9   | The Things We Leave Behind                      | aventura     | 2016 | Stygian Fox; The Hills Press (Las cosas que dejamos atrás)                                                                                                                                                                             | coc-7e-the-things-we-leave-behind              |      |
| 10  | Petersen's Abominations                         | aventura     | 2017 | Chaosium; Edge Studio (Las abominaciones de Petersen)                                                                                                                                                                                  | coc-7e-petersens-abominations                  |      |
| 11  | Reign of Terror                                 | ambientación | 2017 | Chaosium; Edge Entertainment (El Reinado del Terror)                                                                                                                                                                                   | coc-7e-reign-of-terror                         |      |
| 12  | The Grand Grimoire of Cthulhu Mythos Magic      | suplemento   | 2017 | Chaosium; Edge Entertainment (El gran grimorio de los Mitos de Cthulhu)                                                                                                                                                                | coc-7e-the-grand-grimoire                      |      |
| 13  | The Two-Headed Serpent                          | aventura     | 2017 | Chaosium; Edge Entertainment (La serpiente de dos cabezas)                                                                                                                                                                             | coc-7e-the-two-headed-serpent                  |      |
| 14  | Call of Cthulhu Starter Set                     | inicio       | 2018 | Chaosium; Edge Entertainment (Caja de inicio: La llamada de Cthulhu); Edge Entertainment (Caja de inicio: La llamada de Cthulhu. Edición revisada)                                                                                     | coc-7e-starter-set                             |      |
| 15  | Masks of Nyarlathotep                           | aventura     | 2018 | Chaosium; Edge Studio (Las máscaras de Nyarlathotep)                                                                                                                                                                                   | coc-7e-masks-of-nyarlathotep                   |      |
| 16  | Terror Australis                                | ambientación | 2018 | Chaosium; Edge Studio (Terror Austral)                                                                                                                                                                                                 | coc-7e-terror-australis                        |      |
| 17  | A Cold Fire Within                              | aventura     | 2019 | Chaosium; Edge Entertainment (Un fuego frío en el abismo)                                                                                                                                                                              | coc-7e-a-cold-fire-within                      |      |
| 18  | Berlin: The Wicked City                         | ambientación | 2019 | Chaosium; Edge Entertainment (Berlín: La ciudad depravada)                                                                                                                                                                             | coc-7e-berlin-the-wicked-city                  |      |
| 19  | Gateways to Terror                              | aventura     | 2019 | Chaosium; Edge Studio (Portales al terror)                                                                                                                                                                                             | coc-7e-gateways-to-terror                      |      |
| 20  | The Lightless Beacon                            | aventura     | 2019 | Chaosium; Edge Entertainment (El faro sin luz)                                                                                                                                                                                         | coc-7e-the-lightless-beacon                    |      |
| 21  | Cthulhu Dark Ages                               | ambientación | 2020 | Chaosium; Edge Studio (Cthulhu Edad Oscura)                                                                                                                                                                                            | coc-7e-cthulhu-dark-ages                       |      |
| 22  | Malleus Monstrorum                              | suplemento   | 2020 | Chaosium; Edge Studio (Malleus Monstrorum: Monstruos de los mitos); Edge Studio (Malleus Monstrorum: Deidades de los mitos)                                                                                                            | coc-7e-malleus-monstrorum                      |      |
| 23  | The Children of Fear                            | aventura     | 2020 | Chaosium; Edge Studio (Los Hijos del Miedo)                                                                                                                                                                                            | coc-7e-the-children-of-fear                    |      |
| 24  | 246 Corbitt Street                              | aventura     | 2021 | Shadowlands                                                                                                                                                                                                                            | coc-7e-246-corbitt-street                      |      |
| 25  | A Time to Harvest                               | aventura     | 2021 | Chaosium; Edge Studio (Tiempo de cosecha)                                                                                                                                                                                              | coc-7e-a-time-to-harvest                       |      |
| 26  | Cults of Cthulhu                                | suplemento   | 2021 | Chaosium; Edge Studio (Sectas de Cthulhu)                                                                                                                                                                                              | coc-7e-cults-of-cthulhu                        |      |
| 27  | El siniestro pueblo de Karpino                  | aventura     | 2021 | Shadowlands                                                                                                                                                                                                                            | coc-7e-el-siniestro-pueblo-de-karpino          |      |
| 28  | Horror on the Orient Express                    | aventura     | 2021 | Chaosium; Edge Studio (Horror en el Orient Express. Volumen I: De Londres a los Alpes); Edge Studio (Horror en el Orient Express. Volumen II: De Italia a Constantinopla); Edge Studio (Horror en el Orient Express: Guía del viajero) | coc-7e-horror-on-the-orient-express            |      |
| 29  | La bestia no debe nacer                         | aventura     | 2021 | Shadowlands                                                                                                                                                                                                                            | coc-7e-la-bestia-no-debe-nacer                 |      |
| 30  | La broma macabra                                | aventura     | 2021 | Edge Entertainment                                                                                                                                                                                                                     | coc-7e-la-broma-macabra                        |      |
| 31  | La reputación del señor Castiñeira              | aventura     | 2021 | Shadowlands                                                                                                                                                                                                                            | coc-7e-la-reputacion-del-senor-castineira      |      |
| 32  | Un llanto desesperado                           | aventura     | 2021 | Shadowlands                                                                                                                                                                                                                            | coc-7e-un-llanto-desesperado                   |      |
| 33  | A un segundo de la medianoche y otras historias | aventura     | 2022 | Shadowlands                                                                                                                                                                                                                            | coc-7e-a-un-segundo-de-la-medianoche           |      |
| 34  | El cantante de Dhol                             | aventura     | 2022 | Shadowlands                                                                                                                                                                                                                            | coc-7e-el-cantante-de-dhol                     |      |
| 35  | Hidden Corp Volumen I                           | aventura     | 2022 | Shadowlands                                                                                                                                                                                                                            | coc-7e-hidden-corp-1                           |      |
| 36  | Hidden Corp Volumen II                          | aventura     | 2022 | Shadowlands                                                                                                                                                                                                                            | coc-7e-hidden-corp-2                           |      |
| 37  | Historias de terror                             | aventura     | 2022 | Shadowlands                                                                                                                                                                                                                            | coc-7e-historias-de-terror                     |      |
| 38  | La bailarina rota                               | aventura     | 2022 | Shadowlands                                                                                                                                                                                                                            | coc-7e-la-bailarina-rota                       |      |
| 39  | La piel de toro 1920                            | ambientación | 2022 | Shadowlands                                                                                                                                                                                                                            | coc-7e-la-piel-de-toro-1920                    |      |
| 40  | Lo desconocido                                  | aventura     | 2022 | Shadowlands                                                                                                                                                                                                                            | coc-7e-lo-desconocido                          |      |
| 41  | Los cinco escalones                             | aventura     | 2022 | Shadowlands                                                                                                                                                                                                                            | coc-7e-los-cinco-escalones                     |      |
| 42  | Call of Cthulhu Keeper Tips                     | suplemento   | 2023 | Chaosium; Edge Studio (Consejos para el Guardián)                                                                                                                                                                                      | coc-7e-keeper-tips                             |      |
| 43  | El matadero                                     | aventura     | 2023 | Shadowlands                                                                                                                                                                                                                            | coc-7e-el-matadero                             |      |
| 44  | El receptáculo del terror                       | aventura     | 2023 | Shadowlands                                                                                                                                                                                                                            | coc-7e-el-receptaculo-del-terror               |      |
| 45  | En las noticias 1920                            | aventura     | 2023 | Shadowlands                                                                                                                                                                                                                            | coc-7e-en-las-noticias-1920                    |      |
| 46  | En las noticias 1936                            | aventura     | 2023 | Shadowlands                                                                                                                                                                                                                            | coc-7e-en-las-noticias-1936                    |      |
| 47  | En las noticias 1978                            | aventura     | 2023 | Shadowlands                                                                                                                                                                                                                            | coc-7e-en-las-noticias-1978                    |      |
| 48  | La mirada hueca                                 | aventura     | 2023 | Shadowlands                                                                                                                                                                                                                            | coc-7e-la-mirada-hueca                         |      |
| 49  | La piel de toro 1936. Guerra Civil Española     | ambientación | 2023 | Shadowlands                                                                                                                                                                                                                            | coc-7e-la-piel-de-toro-1936                    |      |
| 50  | Nameless Horrors                                | aventura     | 2023 | Chaosium; Edge Studio (Horrores Innominados)                                                                                                                                                                                           | coc-7e-nameless-horrors                        |      |
| 51  | Arkham                                          | ambientación | 2024 | Chaosium; Edge Studio (Arkham)                                                                                                                                                                                                         | coc-7e-arkham                                  |      |
| 52  | Cthulhu by Gaslight: Investigators' Guide       | ambientación | 2024 | Chaosium; Edge Studio (Cthulhu Luz de gas: Guía del investigador)                                                                                                                                                                      | coc-7e-cthulhu-by-gaslight-investigators-guide |      |
| 53  | El aullido de las quimeras                      | aventura     | 2024 | Shadowlands                                                                                                                                                                                                                            | coc-7e-el-aullido-de-las-quimeras              |      |
| 54  | La piel de toro 1978. La Transición             | ambientación | 2024 | Shadowlands                                                                                                                                                                                                                            | coc-7e-la-piel-de-toro-1978                    |      |
| 55  | 207 Emerald Court                               | aventura     | 2025 | Shadowlands                                                                                                                                                                                                                            | coc-7e-207-emerald-court                       |      |
| 56  | Asesinato en el Imperial Fox                    | aventura     | 2025 | Shadowlands                                                                                                                                                                                                                            | coc-7e-asesinato-en-el-imperial-fox            |      |
| 57  | Calles Primigenias                              | suplemento   | 2025 | Shadowlands                                                                                                                                                                                                                            | coc-7e-calles-primigenias                      |      |
| 58  | Blitz                                           | aventura     | 2026 | Shadowlands                                                                                                                                                                                                                            | coc-7e-blitz                                   |      |
| 59  | El secreto de los olvidados                     | aventura     | 2026 | Shadowlands                                                                                                                                                                                                                            | coc-7e-el-secreto-de-los-olvidados             |      |
| 60  | Guerra perpetua                                 | aventura     | 2026 | Shadowlands                                                                                                                                                                                                                            | coc-7e-guerra-perpetua                         |      |
| 61  | Susurros desde la oscuridad                     | aventura     | 2026 | Shadowlands                                                                                                                                                                                                                            | coc-7e-susurros-desde-la-oscuridad             |      |

Fuera por ahora, sin ficha hasta confirmar que son libros: los shadowshots sueltos de Shadowlands (Coreografía para grupo infantil y solista astral, La enfermedad, Perlas ensangrentadas, Tanbou Djab y Lo que los niños temen). Achtung! Cthulhu y Los Harapos del Rey de Edge (2017-2018) son de la 6.ª edición y van con ella.

#### Libros de La Llamada de Cthulhu 7.ª edición solo en inglés

| #   | Título                                               | Tipo         | Año  | Ediciones                                                                                 | Ficha                                             | Nota |
| --- | ---------------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------------------- | ------------------------------------------------- | ---- |
| 1   | Alone Against the Flames                             | inicio       | 2014 | Chaosium                                                                                  | coc-7e-alone-against-the-flames                   |      |
| 2   | Cold Harvest                                         | aventura     | 2014 | Chaosium                                                                                  | coc-7e-cold-harvest                               |      |
| 3   | Horror on the Orient Express Keeper Screen           | otro         | 2014 | Chaosium                                                                                  | coc-7e-horror-on-the-orient-express-keeper-screen |      |
| 4   | Ripples from Carcosa                                 | aventura     | 2014 | Chaosium                                                                                  | coc-7e-ripples-from-carcosa                       |      |
| 5   | Sandy Petersen's Field Guide to Lovecraftian Horrors | suplemento   | 2015 | Chaosium; Edge Entertainment (Guía de campo de horrores lovecraftianos de Sandy Petersen) | coc-7e-field-guide-to-lovecraftian-horrors        |      |
| 6   | The Derelict                                         | aventura     | 2016 | Chaosium                                                                                  | coc-7e-the-derelict                               |      |
| 7   | Alone Against the Dark                               | aventura     | 2017 | Chaosium                                                                                  | coc-7e-alone-against-the-dark                     |      |
| 8   | Down Darker Trails                                   | ambientación | 2017 | Chaosium                                                                                  | coc-7e-down-darker-trails                         |      |
| 9   | Scritch Scratch                                      | aventura     | 2018 | Chaosium                                                                                  | coc-7e-scritch-scratch                            |      |
| 10  | Alone Against the Frost                              | aventura     | 2019 | Chaosium                                                                                  | coc-7e-alone-against-the-frost                    |      |
| 11  | Dead Light and Other Dark Turns                      | aventura     | 2019 | Chaosium                                                                                  | coc-7e-dead-light-and-other-dark-turns            |      |
| 12  | Shadows over Stillwater                              | aventura     | 2019 | Chaosium                                                                                  | coc-7e-shadows-over-stillwater                    |      |
| 13  | The Shadow Over Providence                           | aventura     | 2019 | Chaosium                                                                                  | coc-7e-the-shadow-over-providence                 |      |
| 14  | Alone Against the Tide                               | aventura     | 2020 | Chaosium                                                                                  | coc-7e-alone-against-the-tide                     |      |
| 15  | Harlem Unbound                                       | ambientación | 2020 | Chaosium                                                                                  | coc-7e-harlem-unbound                             |      |
| 16  | Mansions of Madness Vol. 1: Behind Closed Doors      | aventura     | 2020 | Chaosium                                                                                  | coc-7e-mansions-of-madness-1                      |      |
| 17  | Does Love Forgive?                                   | aventura     | 2021 | Chaosium                                                                                  | coc-7e-does-love-forgive                          |      |
| 18  | Regency Cthulhu                                      | ambientación | 2022 | Chaosium                                                                                  | coc-7e-regency-cthulhu                            |      |
| 19  | Alone Against the Static                             | aventura     | 2023 | Chaosium                                                                                  | coc-7e-alone-against-the-static                   |      |
| 20  | No Time to Scream                                    | aventura     | 2024 | Chaosium                                                                                  | coc-7e-no-time-to-scream                          |      |
| 21  | The Order of the Stone                               | aventura     | 2024 | Chaosium                                                                                  | coc-7e-the-order-of-the-stone                     |      |
| 22  | Cthulhu by Gaslight: Keepers' Guide                  | ambientación | 2025 | Chaosium                                                                                  | coc-7e-cthulhu-by-gaslight-keepers-guide          |      |
| 23  | Madness at Geneva Lake                               | aventura     | 2025 | Chaosium                                                                                  | coc-7e-madness-at-geneva-lake                     |      |
| 24  | The Sutra of Pale Leaves 2: Carcosa Manifest         | aventura     | 2025 | Chaosium                                                                                  | coc-7e-sutra-of-pale-leaves-2                     |      |
| 25  | The Sutra of Pale Leaves: Twin Suns Rising           | aventura     | 2025 | Chaosium                                                                                  | coc-7e-sutra-of-pale-leaves-1                     |      |
| 26  | Call of Cthulhu Keeper Companion                     | suplemento   | 2026 | Chaosium                                                                                  | coc-7e-keeper-companion                           |      |
| 27  | Campfire Tales: Scouts Against Cthulhu               | ambientación | 2026 | Chaosium                                                                                  | coc-7e-campfire-tales                             |      |
| 28  | Cthulhu by Gaslight: Dust and Blood                  | aventura     | 2026 | Chaosium                                                                                  | coc-7e-dust-and-blood                             |      |
| 29  | Cthulhu by Gaslight: Keeper Screen Pack              | otro         | 2026 | Chaosium                                                                                  | coc-7e-cthulhu-by-gaslight-keeper-screen          |      |
| 30  | Encyclopedia Cthulhiana                              | suplemento   | 2026 | Chaosium                                                                                  | coc-7e-encyclopedia-cthulhiana                    |      |
| 31  | Innsmouth                                            | ambientación | 2026 | Chaosium                                                                                  | coc-7e-innsmouth                                  |      |
| 32  | Pulp Cthulhu: Clockwork & Claws                      | aventura     | 2026 | Chaosium                                                                                  | coc-7e-clockwork-and-claws                        |      |

Fuera: la ficción de Chaosium (antologías de relatos y ciclos de los Mitos), las barajas, los mapas y las hojas de personaje, y los productos solo para mesas virtuales.

#### Libros de La Llamada de Cthulhu 6.ª edición

| #   | Título                                                   | Tipo         | Año  | Ediciones                                                                                                | Ficha                               | Nota |
| --- | -------------------------------------------------------- | ------------ | ---- | -------------------------------------------------------------------------------------------------------- | ----------------------------------- | ---- |
| 1   | Call of Cthulhu                                          | básico       | 2004 | Chaosium; Edge Entertainment (La llamada de Cthulhu. Edición Primigenia)                                 | coc-6e-call-of-cthulhu              |      |
| 2   | Cthulhu Dark Ages                                        | ambientación | 2004 | Chaosium; La Factoría de Ideas (Cthulhu Edad Oscura)                                                     | coc-6e-cthulhu-dark-ages            |      |
| 3   | H.P. Lovecraft's Dreamlands                              | ambientación | 2004 | Chaosium                                                                                                 | coc-6e-dreamlands                   |      |
| 4   | Shadows of Yog-Sothoth                                   | aventura     | 2004 | Chaosium; La Factoría de Ideas (Las sombras de Yog-Sothoth)                                              | coc-6e-shadows-of-yog-sothoth       |      |
| 5   | The Stars Are Right!                                     | aventura     | 2004 | Chaosium                                                                                                 | coc-6e-the-stars-are-right          |      |
| 6   | Miskatonic University                                    | ambientación | 2005 | Chaosium                                                                                                 | coc-6e-miskatonic-university        |      |
| 7   | Secrets of Japan                                         | ambientación | 2005 | Chaosium                                                                                                 | coc-6e-secrets-of-japan             |      |
| 8   | Secrets of New York                                      | ambientación | 2005 | Chaosium; La Factoría de Ideas (Secretos de Nueva York)                                                  | coc-6e-secrets-of-new-york          |      |
| 9   | Spawn of Azathoth                                        | aventura     | 2005 | Chaosium                                                                                                 | coc-6e-spawn-of-azathoth            |      |
| 10  | Malleus Monstrorum                                       | suplemento   | 2006 | Chaosium                                                                                                 | coc-6e-malleus-monstrorum           |      |
| 11  | Secrets of San Francisco                                 | ambientación | 2006 | Chaosium                                                                                                 | coc-6e-secrets-of-san-francisco     |      |
| 12  | Tatters of the King                                      | aventura     | 2006 | Chaosium; Edge Entertainment (Los Harapos del Rey)                                                       | coc-6e-tatters-of-the-king          |      |
| 13  | Mansions of Madness                                      | aventura     | 2007 | Chaosium; Edge Entertainment (Las Mansiones de la Locura)                                                | coc-6e-mansions-of-madness          |      |
| 14  | Secrets of Kenya                                         | ambientación | 2007 | Chaosium                                                                                                 | coc-6e-secrets-of-kenya             |      |
| 15  | Secrets of Los Angeles                                   | ambientación | 2007 | Chaosium                                                                                                 | coc-6e-secrets-of-los-angeles       |      |
| 16  | Secrets of Morocco                                       | ambientación | 2008 | Chaosium                                                                                                 | coc-6e-secrets-of-morocco           |      |
| 17  | Arkham Now                                               | ambientación | 2009 | Chaosium                                                                                                 | coc-6e-arkham-now                   |      |
| 18  | Cthulhu Invictus                                         | ambientación | 2009 | Chaosium                                                                                                 | coc-6e-cthulhu-invictus             |      |
| 19  | Secrets of New Orleans                                   | ambientación | 2009 | Chaosium                                                                                                 | coc-6e-secrets-of-new-orleans       |      |
| 20  | Terrors from Beyond                                      | aventura     | 2009 | Chaosium                                                                                                 | coc-6e-terrors-from-beyond          |      |
| 21  | Call of Cthulhu Keeper's Screen                          | otro         | 2010 | Chaosium; Edge Entertainment (Pantalla del Guardián)                                                     | coc-6e-keepers-screen               |      |
| 22  | Masks of Nyarlathotep                                    | aventura     | 2010 | Chaosium; Edge Entertainment (Las máscaras de Nyarlathotep)                                              | coc-6e-masks-of-nyarlathotep        |      |
| 23  | Strange Aeons II                                         | aventura     | 2010 | Chaosium                                                                                                 | coc-6e-strange-aeons-2              |      |
| 24  | Curse of the Chthonians                                  | aventura     | 2011 | Chaosium                                                                                                 | coc-6e-curse-of-the-chthonians      |      |
| 25  | The Cthulhu Invictus Companion                           | suplemento   | 2011 | Chaosium                                                                                                 | coc-6e-cthulhu-invictus-companion   |      |
| 26  | Cthulhu by Gaslight                                      | ambientación | 2012 | Chaosium                                                                                                 | coc-6e-cthulhu-by-gaslight          |      |
| 27  | Terror from the Skies                                    | aventura     | 2012 | Chaosium                                                                                                 | coc-6e-terror-from-the-skies        |      |
| 28  | Achtung! Cthulhu: Investigator's Guide to the Secret War | ambientación | 2013 | Modiphius; Edge Entertainment (Achtung! Cthulhu: Guía del Investigador para la Guerra Secreta)           | coc-6e-achtung-investigators-guide  |      |
| 29  | Achtung! Cthulhu: Keeper's Guide to the Secret War       | ambientación | 2013 | Modiphius; Edge Entertainment (Achtung! Cthulhu: Guía del Guardián para la Guerra Secreta)               | coc-6e-achtung-keepers-guide        |      |
| 30  | Atomic-Age Cthulhu                                       | ambientación | 2013 | Chaosium                                                                                                 | coc-6e-atomic-age-cthulhu           |      |
| 31  | Canis Mysterium                                          | aventura     | 2013 | Chaosium                                                                                                 | coc-6e-canis-mysterium              |      |
| 32  | Dead Light                                               | aventura     | 2013 | Chaosium                                                                                                 | coc-6e-dead-light                   |      |
| 33  | Secrets of Tibet                                         | ambientación | 2013 | Chaosium                                                                                                 | coc-6e-secrets-of-tibet             |      |
| 34  | The House of R'lyeh                                      | aventura     | 2013 | Chaosium                                                                                                 | coc-6e-the-house-of-rlyeh           |      |
| 35  | Achtung! Cthulhu: Secret War Documents                   | otro         | 2014 | Modiphius; Edge Entertainment (Achtung! Cthulhu: Documentos de la Guerra Secreta. Pantalla del Guardián) | coc-6e-achtung-secret-war-documents |      |

Las monografías de Chaosium de esta época, de autores de la comunidad publicadas por Chaosium en tirada corta, van en su propia tabla. La Guía del investigador de los años 20 de Edge (2013) traduce un libro de 2003 y va con la 5.ª edición.

#### Libros de La Llamada de Cthulhu 5.ª edición

| #   | Título                                               | Tipo         | Año  | Ediciones                                                                                                                                 | Ficha                                  | Nota |
| --- | ---------------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ---- |
| 1   | Blood Brothers 2                                     | aventura     | 1992 | Chaosium                                                                                                                                  | coc-5e-blood-brothers-2                |      |
| 2   | Call of Cthulhu                                      | básico       | 1992 | Chaosium; La Factoría de Ideas (La llamada de Cthulhu)                                                                                    | coc-5e-call-of-cthulhu                 |      |
| 3   | Cthulhu Now                                          | suplemento   | 1992 | Chaosium; La Factoría de Ideas (Cthulhu actual)                                                                                           | coc-5e-cthulhu-now                     |      |
| 4   | Escape from Innsmouth                                | ambientación | 1992 | Chaosium; La Factoría de Ideas (Huida de Innsmouth)                                                                                       | coc-5e-escape-from-innsmouth           |      |
| 5   | Fearful Passages                                     | aventura     | 1992 | Chaosium                                                                                                                                  | coc-5e-fearful-passages                |      |
| 6   | Fifth Edition Keeper's Kit                           | otro         | 1992 | Chaosium; La Factoría de Ideas (Pantalla del Director de Juego)                                                                           | coc-5e-keepers-kit                     |      |
| 7   | H.P. Lovecraft's Dreamlands                          | ambientación | 1992 | Chaosium                                                                                                                                  | coc-5e-dreamlands                      |      |
| 8   | The Stars Are Right!                                 | aventura     | 1992 | Chaosium                                                                                                                                  | coc-5e-the-stars-are-right             |      |
| 9   | The Thing at the Threshold                           | aventura     | 1992 | Chaosium; La Factoría de Ideas (La cosa en el umbral)                                                                                     | coc-5e-the-thing-at-the-threshold      |      |
| 10  | 1920s Investigators' Companion Volume 1              | ambientación | 1993 | Chaosium                                                                                                                                  | coc-5e-1920s-investigators-companion-1 |      |
| 11  | Adventures in Arkham Country                         | aventura     | 1993 | Chaosium                                                                                                                                  | coc-5e-adventures-in-arkham-country    |      |
| 12  | Sacraments of Evil                                   | aventura     | 1993 | Chaosium                                                                                                                                  | coc-5e-sacraments-of-evil              |      |
| 13  | The Keeper's Compendium                              | suplemento   | 1993 | Chaosium                                                                                                                                  | coc-5e-the-keepers-compendium          |      |
| 14  | 1920s Investigators' Companion Volume 2              | ambientación | 1994 | Chaosium                                                                                                                                  | coc-5e-1920s-investigators-companion-2 |      |
| 15  | King of Chicago and The Secret of Marseilles         | aventura     | 1994 | Chaosium; La Factoría de Ideas (El rey de Chicago)                                                                                        | coc-5e-king-of-chicago                 |      |
| 16  | Ye Booke of Monstres                                 | suplemento   | 1994 | Chaosium                                                                                                                                  | coc-5e-ye-booke-of-monstres            |      |
| 17  | H.P. Lovecraft's Arkham                              | ambientación | 1995 | Chaosium                                                                                                                                  | coc-5e-arkham                          |      |
| 18  | In the Shadows                                       | aventura     | 1995 | Chaosium; La Factoría de Ideas (En las sombras)                                                                                           | coc-5e-in-the-shadows                  |      |
| 19  | Miskatonic University                                | ambientación | 1995 | Chaosium; La Factoría de Ideas (Guía de la Universidad Miskatonic)                                                                        | coc-5e-miskatonic-university           |      |
| 20  | Strange Aeons                                        | aventura     | 1995 | Chaosium; La Factoría de Ideas (Extraños evos)                                                                                            | coc-5e-strange-aeons                   |      |
| 21  | Taint of Madness                                     | ambientación | 1995 | Chaosium; La Factoría de Ideas (Estigma de locura)                                                                                        | coc-5e-taint-of-madness                |      |
| 22  | The 1990's Handbook                                  | suplemento   | 1995 | Chaosium                                                                                                                                  | coc-5e-the-1990s-handbook              |      |
| 23  | The Cairo Guidebook                                  | ambientación | 1995 | Chaosium; La Factoría de Ideas (Guía de El Cairo)                                                                                         | coc-5e-the-cairo-guidebook             |      |
| 24  | Ye Booke of Monstres II                              | suplemento   | 1995 | Chaosium                                                                                                                                  | coc-5e-ye-booke-of-monstres-2          |      |
| 25  | Horror's Heart                                       | aventura     | 1996 | Chaosium; La Factoría de Ideas (El corazón del horror)                                                                                    | coc-5e-horrors-heart                   |      |
| 26  | Masks of Nyarlathotep (3rd Edition)                  | aventura     | 1996 | Chaosium                                                                                                                                  | coc-5e-masks-of-nyarlathotep           |      |
| 27  | The London Guidebook                                 | ambientación | 1996 | Chaosium; La Factoría de Ideas (Guía de Londres)                                                                                          | coc-5e-the-london-guidebook            |      |
| 28  | Utatti Asfet                                         | aventura     | 1996 | Chaosium                                                                                                                                  | coc-5e-utatti-asfet                    |      |
| 29  | 1920s Investigator's Companion                       | ambientación | 1997 | Chaosium; La Factoría de Ideas (Guía del investigador de los años 20); Edge Entertainment (Guía del investigador de los años 20)          | coc-5e-1920s-investigators-companion   |      |
| 30  | A Resection of Time                                  | aventura     | 1997 | Chaosium; La Factoría de Ideas (Una resección en el tiempo)                                                                               | coc-5e-a-resection-of-time             |      |
| 31  | Minions                                              | aventura     | 1997 | Chaosium; La Factoría de Ideas (Acólitos)                                                                                                 | coc-5e-minions                         |      |
| 32  | Secrets                                              | aventura     | 1997 | Chaosium; La Factoría de Ideas (Secretos)                                                                                                 | coc-5e-secrets                         |      |
| 33  | The Compact Trail of Tsathoggua                      | aventura     | 1997 | Chaosium                                                                                                                                  | coc-5e-the-compact-trail-of-tsathoggua |      |
| 34  | The Dreaming Stone                                   | aventura     | 1997 | Chaosium                                                                                                                                  | coc-5e-the-dreaming-stone              |      |
| 35  | The New Orleans Guidebook                            | ambientación | 1997 | Chaosium; La Factoría de Ideas (Guía de Nueva Orleans)                                                                                    | coc-5e-the-new-orleans-guidebook       |      |
| 36  | Before the Fall                                      | aventura     | 1998 | Chaosium; La Factoría de Ideas (Antes de la caída)                                                                                        | coc-5e-before-the-fall                 |      |
| 37  | Day of the Beast                                     | aventura     | 1998 | Chaosium                                                                                                                                  | coc-5e-day-of-the-beast                |      |
| 38  | Dead Reckonings                                      | aventura     | 1998 | Chaosium; La Factoría de Ideas (Cálculos mortales)                                                                                        | coc-5e-dead-reckonings                 |      |
| 39  | No Man's Land                                        | aventura     | 1998 | Chaosium; La Factoría de Ideas (Tierra de nadie)                                                                                          | coc-5e-no-mans-land                    |      |
| 40  | The Bermuda Triangle                                 | ambientación | 1998 | Chaosium; La Factoría de Ideas (El Triángulo de las Bermudas)                                                                             | coc-5e-the-bermuda-triangle            |      |
| 41  | The Creature Companion                               | suplemento   | 1998 | Chaosium; La Factoría de Ideas (Compendio de monstruos)                                                                                   | coc-5e-the-creature-companion          |      |
| 42  | Beyond the Mountains of Madness                      | aventura     | 1999 | Chaosium; La Factoría de Ideas (Más allá de las Montañas de la Locura I); La Factoría de Ideas (Más allá de las Montañas de la Locura II) | coc-5e-beyond-the-mountains-of-madness |      |
| 43  | Last Rites                                           | aventura     | 1999 | Chaosium                                                                                                                                  | coc-5e-last-rites                      |      |
| 44  | Call of Cthulhu Keeper's Screen (5.6 Edition)        | otro         | 2000 | Chaosium                                                                                                                                  | coc-5e-keepers-screen                  |      |
| 45  | The Keeper's Companion, Vol. 1                       | suplemento   | 2000 | Chaosium; La Factoría de Ideas (El manual del guardián, vol. I)                                                                           | coc-5e-the-keepers-companion-1         |      |
| 46  | Ramsey Campbell's Goatswood and Less Pleasant Places | aventura     | 2001 | Chaosium; La Factoría de Ideas (El bosque de los mil retoños, vol. 1); La Factoría de Ideas (El bosque de los mil retoños, vol. 2)        | coc-5e-goatswood                       |      |
| 47  | Unseen Masters                                       | aventura     | 2001 | Chaosium; La Factoría de Ideas (Amos ocultos)                                                                                             | coc-5e-unseen-masters                  |      |
| 48  | H.P. Lovecraft's Dunwich                             | ambientación | 2002 | Chaosium                                                                                                                                  | coc-5e-dunwich                         |      |
| 49  | The Keeper's Companion, Vol. 2                       | suplemento   | 2002 | Chaosium; La Factoría de Ideas (El manual del guardián, vol. II)                                                                          | coc-5e-the-keepers-companion-2         |      |
| 50  | H.P. Lovecraft's Kingsport                           | ambientación | 2003 | Chaosium; La Factoría de Ideas (Kingsport de H.P. Lovecraft)                                                                              | coc-5e-kingsport                       |      |

Fuera, como en el resto: hojas de personaje, kits de campaña electoral (Cthulhu for President), carpetas de ayudas (Dire Documents, Arkham Sanitarium, Antarctic Expedition Pack) y La crida de Cthulhu, en catalán. El Gamemaster's Pack de Cthulhu d20 va con Cthulhu d20.

#### Libros de La Llamada de Cthulhu 1.ª a 4.ª edición

| #   | Título                                                   | Tipo         | Año  | Ediciones                                                                                             | Ficha                                             | Nota |
| --- | -------------------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------- | ---- |
| 1   | Call of Cthulhu                                          | básico       | 1981 | Chaosium                                                                                              | coc-1e-call-of-cthulhu                            |      |
| 2   | Shadows of Yog-Sothoth                                   | aventura     | 1982 | Chaosium; Joc Internacional (Las sombras de Yog-Sothoth. Una campaña global para salvar la humanidad) | coc-1e-shadows-of-yog-sothoth                     |      |
| 3   | Call of Cthulhu                                          | básico       | 1983 | Chaosium; Games Workshop                                                                              | coc-2e-call-of-cthulhu                            |      |
| 4   | Cthulhu Companion                                        | suplemento   | 1983 | Chaosium                                                                                              | coc-2e-cthulhu-companion                          |      |
| 5   | The Asylum & Other Tales                                 | aventura     | 1983 | Chaosium; Joc Internacional (El manicomio y otros relatos)                                            | coc-2e-the-asylum-and-other-tales                 |      |
| 6   | Curse of the Chthonians                                  | aventura     | 1984 | Chaosium; Joc Internacional (La maldición de los chthonians)                                          | coc-2e-curse-of-the-chthonians                    |      |
| 7   | Masks of Nyarlathotep (1st Edition)                      | aventura     | 1984 | Chaosium                                                                                              | coc-2e-masks-of-nyarlathotep                      |      |
| 8   | The Fungi from Yuggoth                                   | aventura     | 1984 | Chaosium; Joc Internacional (Los hongos de Yuggoth)                                                   | coc-2e-the-fungi-from-yuggoth                     |      |
| 9   | The Trail of Tsathogghua                                 | aventura     | 1984 | Chaosium; Joc Internacional (El rastro de Tsathogghua)                                                | coc-2e-the-trail-of-tsathogghua                   |      |
| 10  | Alone Against the Dark                                   | aventura     | 1985 | Chaosium; Joc Internacional (Solo contra la oscuridad)                                                | coc-2e-alone-against-the-dark                     |      |
| 11  | Alone Against the Wendigo                                | aventura     | 1985 | Chaosium; Joc Internacional (Solo contra el Wendigo)                                                  | coc-2e-alone-against-the-wendigo                  |      |
| 12  | Call of Cthulhu Keeper's Screen (2nd Edition)            | otro         | 1985 | Chaosium                                                                                              | coc-2e-keepers-screen                             |      |
| 13  | Fragments of Fear                                        | suplemento   | 1985 | Chaosium; Joc Internacional (Fragmentos de terror)                                                    | coc-2e-fragments-of-fear                          |      |
| 14  | Nightmare in Norway                                      | aventura     | 1985 | Games Workshop                                                                                        | coc-2e-nightmare-in-norway                        |      |
| 15  | Trail of the Loathsome Slime                             | aventura     | 1985 | Games Workshop                                                                                        | coc-2e-trail-of-the-loathsome-slime               |      |
| 16  | Call of Cthulhu                                          | básico       | 1986 | Chaosium; Games Workshop; Joc Internacional (La llamada de Cthulhu)                                   | coc-3e-call-of-cthulhu                            |      |
| 17  | Cthulhu by Gaslight                                      | ambientación | 1986 | Chaosium                                                                                              | coc-3e-cthulhu-by-gaslight                        |      |
| 18  | H.P. Lovecraft's Dreamlands                              | ambientación | 1986 | Chaosium; Joc Internacional (Las Tierras del Sueño)                                                   | coc-3e-dreamlands                                 |      |
| 19  | Spawn of Azathoth                                        | aventura     | 1986 | Chaosium; Joc Internacional (La semilla de Azathoth)                                                  | coc-3e-spawn-of-azathoth                          |      |
| 20  | Terror from the Stars                                    | aventura     | 1986 | Chaosium; Joc Internacional (El terror que vino de las estrellas)                                     | coc-3e-terror-from-the-stars                      |      |
| 21  | The Statue of the Sorcerer & The Vanishing Conjurer      | aventura     | 1986 | Games Workshop                                                                                        | coc-3e-the-statue-of-the-sorcerer                 |      |
| 22  | Cthulhu Now                                              | suplemento   | 1987 | Chaosium                                                                                              | coc-3e-cthulhu-now                                |      |
| 23  | Green and Pleasant Land                                  | ambientación | 1987 | Games Workshop                                                                                        | coc-3e-green-and-pleasant-land                    |      |
| 24  | Terror Australis                                         | ambientación | 1987 | Chaosium; Joc Internacional (Terror austral)                                                          | coc-3e-terror-australis                           |      |
| 25  | Call of Cthulhu Keeper's Screen (3rd Edition)            | otro         | 1988 | Chaosium                                                                                              | coc-3e-keepers-screen                             |      |
| 26  | S. Petersen's Field Guide to Cthulhu Monsters            | suplemento   | 1988 | Chaosium                                                                                              | coc-3e-field-guide-to-cthulhu-monsters            |      |
| 27  | 1920s Keeper's Kit                                       | otro         | 1989 | Chaosium                                                                                              | coc-4e-1920s-keepers-kit                          |      |
| 28  | Call of Cthulhu                                          | básico       | 1989 | Chaosium                                                                                              | coc-4e-call-of-cthulhu                            |      |
| 29  | Cthulhu Classics                                         | aventura     | 1989 | Chaosium                                                                                              | coc-4e-cthulhu-classics                           |      |
| 30  | El Guardián de los Arcanos                               | otro         | 1989 | Joc Internacional (El Guardián de los Arcanos)                                                        | coc-3e-el-guardian-de-los-arcanos                 |      |
| 31  | Masks of Nyarlathotep (2nd Edition)                      | aventura     | 1989 | Chaosium; Joc Internacional (Las máscaras de Nyarlathotep)                                            | coc-4e-masks-of-nyarlathotep                      |      |
| 32  | S. Petersen's Field Guide to Creatures of the Dreamlands | suplemento   | 1989 | Chaosium                                                                                              | coc-4e-field-guide-to-creatures-of-the-dreamlands |      |
| 33  | The Great Old Ones                                       | aventura     | 1989 | Chaosium; Joc Internacional (Los primigenios)                                                         | coc-4e-the-great-old-ones                         |      |
| 34  | Arkham Unveiled                                          | ambientación | 1990 | Chaosium; Joc Internacional (Secretos de Arkham)                                                      | coc-4e-arkham-unveiled                            |      |
| 35  | At Your Door                                             | aventura     | 1990 | Chaosium                                                                                              | coc-4e-at-your-door                               |      |
| 36  | Blood Brothers                                           | aventura     | 1990 | Chaosium                                                                                              | coc-4e-blood-brothers                             |      |
| 37  | Curse of Cthulhu                                         | aventura     | 1990 | Chaosium                                                                                              | coc-4e-curse-of-cthulhu                           |      |
| 38  | Fatal Experiments                                        | aventura     | 1990 | Chaosium                                                                                              | coc-4e-fatal-experiments                          |      |
| 39  | Mansions of Madness                                      | aventura     | 1990 | Chaosium                                                                                              | coc-4e-mansions-of-madness                        |      |
| 40  | The Cthulhu Casebook                                     | aventura     | 1990 | Chaosium                                                                                              | coc-4e-the-cthulhu-casebook                       |      |
| 41  | Cristal de Bohemia                                       | aventura     | 1991 | Joc Internacional (Cristal de Bohemia)                                                                | coc-3e-cristal-de-bohemia                         |      |
| 42  | Dark Designs                                             | aventura     | 1991 | Chaosium; La Factoría de Ideas (Oscuros designios)                                                    | coc-4e-dark-designs                               |      |
| 43  | Horror on the Orient Express                             | aventura     | 1991 | Chaosium; La Factoría de Ideas (Horror en el Orient Express)                                          | coc-4e-horror-on-the-orient-express               |      |
| 44  | Kingsport: The City in the Mists                         | ambientación | 1991 | Chaosium                                                                                              | coc-4e-kingsport                                  |      |
| 45  | Return to Dunwich                                        | ambientación | 1991 | Chaosium                                                                                              | coc-4e-return-to-dunwich                          |      |
| 46  | Tales of the Miskatonic Valley                           | aventura     | 1991 | Chaosium                                                                                              | coc-4e-tales-of-the-miskatonic-valley             |      |
| 47  | La piel de toro                                          | ambientación | 1997 | Joc Internacional (La piel de toro); Proyectos Editoriales Crom (La piel de toro)                     | coc-3e-la-piel-de-toro                            |      |

Fuera: el Miskatonic University Graduate Kit (accesorios de atrezo) y los números de White Dwarf con aventuras. La piel de toro, de Joc (1997) y Crom (2004), va con la 3.ª, la edición de Joc.

#### Libros de Pagan Publishing y Cthulhu d20

| #   | Título                               | Tipo         | Año  | Ediciones                                                                                           | Ficha                                       | Nota |
| --- | ------------------------------------ | ------------ | ---- | --------------------------------------------------------------------------------------------------- | ------------------------------------------- | ---- |
| 1   | Alone on Halloween                   | aventura     | 1992 | Pagan Publishing                                                                                    | coc-5e-alone-on-halloween                   |      |
| 2   | Devil's Children                     | aventura     | 1993 | Pagan Publishing                                                                                    | coc-5e-devils-children                      |      |
| 3   | Grace Under Pressure                 | aventura     | 1993 | Pagan Publishing; Three Fourteen Games (Eficiencia bajo presión)                                    | coc-5e-grace-under-pressure                 |      |
| 4   | Walker in the Wastes                 | aventura     | 1994 | Pagan Publishing                                                                                    | coc-5e-walker-in-the-wastes                 |      |
| 5   | Coming Full Circle                   | aventura     | 1995 | Pagan Publishing                                                                                    | coc-5e-coming-full-circle                   |      |
| 6   | Delta Green                          | ambientación | 1996 | Pagan Publishing; La Factoría de Ideas (Delta Green); La Factoría de Ideas (Delta Green: Aventuras) | coc-5e-delta-green                          |      |
| 7   | The Golden Dawn                      | ambientación | 1996 | Pagan Publishing                                                                                    | coc-5e-the-golden-dawn                      |      |
| 8   | The Realm of Shadows                 | aventura     | 1997 | Pagan Publishing                                                                                    | coc-5e-the-realm-of-shadows                 |      |
| 9   | Mortal Coils                         | aventura     | 1998 | Pagan Publishing; HT Editores (Mortal Coils: Espiral mortal)                                        | coc-5e-mortal-coils                         |      |
| 10  | Delta Green: Countdown               | ambientación | 1999 | Pagan Publishing                                                                                    | coc-5e-delta-green-countdown                |      |
| 11  | Call of Cthulhu d20                  | básico       | 2002 | Wizards of the Coast; La Factoría de Ideas (La llamada de Cthulhu D20)                              | cthulhu-d20-call-of-cthulhu                 |      |
| 12  | Delta Green: PX Poker Night          | aventura     | 2002 | Pagan Publishing                                                                                    | coc-5e-px-poker-night                       |      |
| 13  | Delta Green: Eyes Only               | ambientación | 2007 | Pagan Publishing                                                                                    | coc-6e-delta-green-eyes-only                |      |
| 14  | Final Flight                         | aventura     | 2008 | Pagan Publishing                                                                                    | coc-6e-final-flight                         |      |
| 15  | Mysteries of Mesoamerica             | aventura     | 2009 | Pagan Publishing                                                                                    | coc-6e-mysteries-of-mesoamerica             |      |
| 16  | Delta Green: Targets of Opportunity  | ambientación | 2010 | Pagan Publishing                                                                                    | coc-6e-delta-green-targets-of-opportunity   |      |
| 17  | Delta Green: The Last Equation       | aventura     | 2011 | Pagan Publishing                                                                                    | coc-6e-the-last-equation                    |      |
| 18  | Bumps in the Night                   | aventura     | 2012 | Pagan Publishing                                                                                    | coc-6e-bumps-in-the-night                   |      |
| 19  | The Sense of the Sleight-of-Hand Man | aventura     | 2013 | Arc Dream Publishing                                                                                | coc-6e-the-sense-of-the-sleight-of-hand-man |      |

Delta Green entra mientras fue suplemento de La Llamada de Cthulhu (Pagan Publishing hasta 2013); el juego propio de Arc Dream (2016) queda fuera. Fuera también las antologías de relatos de Pagan (Alien Intelligence, Dark Theatres) y The Unspeakable Oath, que es una revista.

#### Libros de Cubicle 7 y Modiphius

Licenciatarios ingleses (2026-12-24): Cthulhu Britannica y World War Cthulhu de Cubicle 7 y Achtung! Cthulhu de Modiphius, de leyenda.net. Lo anterior a 2016 va en la sexta edición (World War Cthulhu: The Darkest Hour lo dice; la caja de Londres y su campaña, por fecha) y Cold War, en la séptima. Fuera: The Ballad of Bass Rock (PDF suelto), las versiones de Achtung! para Savage Worlds, Fate, PDQ, Trail of Cthulhu y 2d20, la ficción y lo de escaramuzas.

| #   | Título                                                                 | Tipo         | Año  | Ediciones | Ficha                                                          | Nota |
| --- | ---------------------------------------------------------------------- | ------------ | ---- | --------- | -------------------------------------------------------------- | ---- |
| 1   | Cthulhu Britannica                                                     | aventura     | 2009 | Cubicle 7 | coc-6e-cthulhu-britannica                                      |      |
| 2   | Cthulhu Britannica: Avalon, The County of Somerset                     | ambientación | 2010 | Cubicle 7 | coc-6e-avalon-the-county-of-somerset                           |      |
| 3   | Cthulhu Britannica: Shadows over Scotland                              | ambientación | 2011 | Cubicle 7 | coc-6e-shadows-over-scotland                                   |      |
| 4   | Cthulhu Britannica: Folklore                                           | suplemento   | 2012 | Cubicle 7 | coc-6e-folklore                                                |      |
| 5   | World War Cthulhu: The Darkest Hour                                    | ambientación | 2013 | Cubicle 7 | coc-6e-world-war-cthulhu-the-darkest-hour                      |      |
| 6   | Achtung! Cthulhu: Guide to North Africa                                | ambientación | 2014 | Modiphius | coc-6e-achtung-cthulhu-guide-to-north-africa                   |      |
| 7   | Achtung! Cthulhu: Guide to the Eastern Front                           | ambientación | 2014 | Modiphius | coc-6e-achtung-cthulhu-guide-to-the-eastern-front              |      |
| 8   | Achtung! Cthulhu: Guide to the Pacific Front                           | ambientación | 2014 | Modiphius | coc-6e-achtung-cthulhu-guide-to-the-pacific-front              |      |
| 9   | Achtung! Cthulhu: Kontamination                                        | aventura     | 2014 | Modiphius | coc-6e-achtung-cthulhu-kontamination                           |      |
| 10  | Achtung! Cthulhu: Terrors of the Secret War                            | suplemento   | 2014 | Modiphius | coc-6e-achtung-cthulhu-terrors-of-the-secret-war               |      |
| 11  | Achtung! Cthulhu: Zero Point – July 1939: Three Kings                  | aventura     | 2014 | Modiphius | coc-6e-achtung-cthulhu-zero-point-three-kings                  |      |
| 12  | Cthulhu Britannica: London                                             | ambientación | 2014 | Cubicle 7 | coc-6e-london                                                  |      |
| 13  | World War Cthulhu: Europe Ablaze                                       | aventura     | 2014 | Cubicle 7 | coc-6e-world-war-cthulhu-europe-ablaze                         |      |
| 14  | Achtung! Cthulhu: Shadows of Atlantis                                  | aventura     | 2015 | Modiphius | coc-6e-achtung-cthulhu-shadows-of-atlantis                     |      |
| 15  | Achtung! Cthulhu: Zero Point – May 1940: Heroes of the Sea             | aventura     | 2015 | Modiphius | coc-6e-achtung-cthulhu-zero-point-heroes-of-the-sea            |      |
| 16  | Cthulhu Britannica: London – The Curse of Nineveh                      | aventura     | 2015 | Cubicle 7 | coc-6e-london-the-curse-of-nineveh                             |      |
| 17  | Cthulhu Britannica: London – The Journal of Neve Selcibuc              | otro         | 2015 | Cubicle 7 | coc-6e-london-the-journal-of-neve-selcibuc                     |      |
| 18  | Cthulhu Britannica: London – The Journal of Reginald Campbell Thompson | otro         | 2015 | Cubicle 7 | coc-6e-london-the-journal-of-reginald-campbell-thompson        |      |
| 19  | World War Cthulhu: The SOE Handbook                                    | suplemento   | 2015 | Cubicle 7 | coc-6e-world-war-cthulhu-the-soe-handbook                      |      |
| 20  | Achtung! Cthulhu: Assault of the Mountains of Madness                  | aventura     | 2016 | Modiphius | coc-6e-achtung-cthulhu-assault-of-the-mountains-of-madness     |      |
| 21  | World War Cthulhu: Cold War                                            | ambientación | 2016 | Cubicle 7 | coc-7e-world-war-cthulhu-cold-war                              |      |
| 22  | World War Cthulhu: Cold War – Section 46 Operations Manual             | suplemento   | 2016 | Cubicle 7 | coc-7e-world-war-cthulhu-cold-war-section-46-operations-manual |      |
| 23  | Achtung! Cthulhu: Zero Point – 1942: Code of Honour                    | aventura     | 2017 | Modiphius | coc-6e-achtung-cthulhu-zero-point-code-of-honour               |      |
| 24  | World War Cthulhu: Cold War – Covert Actions                           | aventura     | 2017 | Cubicle 7 | coc-7e-world-war-cthulhu-cold-war-covert-actions               |      |
| 25  | World War Cthulhu: Cold War – Our American Cousins                     | suplemento   | 2017 | Cubicle 7 | coc-7e-world-war-cthulhu-cold-war-our-american-cousins         |      |

#### Libros de Golden Goblin Press y Stygian Fox

Licenciatarios ingleses (2026-12-24), de leyenda.net y del catálogo de cada editorial en DriveThruRPG. Lo de Golden Goblin anterior a 2016 es de la sexta edición (Tales of the Crescent City lo dice) y lo demás, de la séptima. Fuera: Tails of Valor y Tails of Terror (Cathulhu y relatos), los mapas Cartomancy, las revistas, las cartas y figuras, los PDF de ayudas para otros libros (The Mark of Evil, A Lens of Darkness, Counterfeit Identities), los libros sin sistema (The Book of Contemporary Magical Things y Places, The Anomaly Index), la ficción (Puncture Wounds) y los que no dicen para qué juego son (A Life Worth Living, Whatever Happened to Alicia Thorne?, The Unbearable Likeness).

| #   | Título                                           | Tipo         | Año  | Ediciones           | Ficha                                                  | Nota |
| --- | ------------------------------------------------ | ------------ | ---- | ------------------- | ------------------------------------------------------ | ---- |
| 1   | Island of Ignorance: The Third Cthulhu Companion | suplemento   | 2013 | Golden Goblin Press | coc-6e-island-of-ignorance-the-third-cthulhu-companion |      |
| 2   | Tales of the Crescent City                       | aventura     | 2014 | Golden Goblin Press | coc-6e-tales-of-the-crescent-city                      |      |
| 3   | De Horrore Cosmico                               | aventura     | 2015 | Golden Goblin Press | coc-6e-de-horrore-cosmico                              |      |
| 4   | Tales of the Caribbean                           | aventura     | 2016 | Golden Goblin Press | coc-7e-tales-of-the-caribbean                          |      |
| 5   | Cold Warning                                     | aventura     | 2017 | Golden Goblin Press | coc-7e-cold-warning                                    |      |
| 6   | Hudson & Brand, Inquiry Agents of the Obscure    | ambientación | 2017 | Stygian Fox         | coc-7e-hudson-brand-inquiry-agents-of-the-obscure      |      |
| 7   | The Spirits of London                            | suplemento   | 2017 | Stygian Fox         | coc-7e-the-spirits-of-london                           |      |
| 8   | The Thirteen                                     | suplemento   | 2017 | Stygian Fox         | coc-7e-the-thirteen                                    |      |
| 9   | Fear's Sharp Little Needles                      | aventura     | 2018 | Stygian Fox         | coc-7e-fears-sharp-little-needles                      |      |
| 10  | Riot at Red Plank                                | aventura     | 2018 | Golden Goblin Press | coc-7e-riot-at-red-plank                               |      |
| 11  | The 7th Edition Guide to Cthulhu Invictus        | ambientación | 2018 | Golden Goblin Press | coc-7e-the-7th-edition-guide-to-cthulhu-invictus       |      |
| 12  | We Have Been, We Are, We Will Be                 | suplemento   | 2018 | Stygian Fox         | coc-7e-we-have-been-we-are-we-will-be                  |      |
| 13  | Aspirations                                      | aventura     | 2019 | Stygian Fox         | coc-7e-aspirations                                     |      |
| 14  | Autophagia                                       | aventura     | 2019 | Stygian Fox         | coc-7e-autophagia                                      |      |
| 15  | Fronti Nulla Fides                               | aventura     | 2019 | Golden Goblin Press | coc-7e-fronti-nulla-fides                              |      |
| 16  | Golden Goblin Press' Guide to the Caribbean      | ambientación | 2019 | Golden Goblin Press | coc-7e-guide-to-the-caribbean                          |      |
| 17  | I Want To Play                                   | aventura     | 2019 | Stygian Fox         | coc-7e-i-want-to-play                                  |      |
| 18  | Nakuko                                           | aventura     | 2019 | Stygian Fox         | coc-7e-nakuko                                          |      |
| 19  | Nightmare on the Necropolis Express              | aventura     | 2019 | Stygian Fox         | coc-7e-nightmare-on-the-necropolis-express             |      |
| 20  | Riding the Northbound                            | aventura     | 2019 | Golden Goblin Press | coc-7e-riding-the-northbound                           |      |
| 21  | The Dark Forest                                  | aventura     | 2019 | Stygian Fox         | coc-7e-the-dark-forest                                 |      |
| 22  | Thorston, the Shunned Town on the Dee            | ambientación | 2019 | Stygian Fox         | coc-7e-thorston-the-shunned-town-on-the-dee            |      |
| 23  | An Inner Darkness                                | aventura     | 2020 | Golden Goblin Press | coc-7e-an-inner-darkness                               |      |
| 24  | Eyes Like Red Balls of Flame                     | aventura     | 2020 | Stygian Fox         | coc-7e-eyes-like-red-balls-of-flame                    |      |
| 25  | New Tales of the Miskatonic Valley               | aventura     | 2020 | Stygian Fox         | coc-7e-new-tales-of-the-miskatonic-valley              |      |
| 26  | Salo's Glory                                     | aventura     | 2020 | Stygian Fox         | coc-7e-salos-glory                                     |      |
| 27  | The Case of the Shadow Traveller                 | aventura     | 2020 | Stygian Fox         | coc-7e-the-case-of-the-shadow-traveller                |      |
| 28  | The Darkness Over Eaglescar                      | aventura     | 2020 | Stygian Fox         | coc-7e-the-darkness-over-eaglescar                     |      |
| 29  | The Foulness Island Vanishings                   | aventura     | 2020 | Stygian Fox         | coc-7e-the-foulness-island-vanishings                  |      |
| 30  | Under a Winter's Snow                            | aventura     | 2020 | Stygian Fox         | coc-7e-under-a-winters-snow                            |      |
| 31  | Darkness in the Void                             | aventura     | 2021 | Stygian Fox         | coc-7e-darkness-in-the-void                            |      |
| 32  | Never Meet Again                                 | aventura     | 2021 | Stygian Fox         | coc-7e-never-meet-again                                |      |
| 33  | Occam's Razor                                    | aventura     | 2021 | Stygian Fox         | coc-7e-occams-razor                                    |      |
| 34  | Station S                                        | aventura     | 2021 | Stygian Fox         | coc-7e-station-s                                       |      |
| 35  | Zennor & The Sins of St Senara                   | ambientación | 2021 | Stygian Fox         | coc-7e-zennor-the-sins-of-st-senara                    |      |
| 36  | The Book of Nonterraqueous                       | aventura     | 2022 | Stygian Fox         | coc-7e-the-book-of-nonterraqueous                      |      |
| 37  | The Night Mother's Moon                          | aventura     | 2022 | Stygian Fox         | coc-7e-the-night-mothers-moon                          |      |
| 38  | The Wild Hunt                                    | aventura     | 2022 | Stygian Fox         | coc-7e-the-wild-hunt                                   |      |
| 39  | Britannia and Beyond                             | ambientación | 2023 | Golden Goblin Press | coc-7e-britannia-and-beyond                            |      |
| 40  | The Taos Hum                                     | aventura     | 2023 | Stygian Fox         | coc-7e-the-taos-hum                                    |      |
| 41  | Caveat Emptor                                    | aventura     | 2025 | Golden Goblin Press | coc-7e-caveat-emptor                                   |      |
| 42  | Landscapes of the Lost Soul                      | aventura     | 2025 | Stygian Fox         | coc-7e-landscapes-of-the-lost-soul                     |      |
| 43  | Seasons Change                                   | aventura     | 2025 | Golden Goblin Press | coc-7e-seasons-change                                  |      |

#### Libros de Theatre of the Mind, Grenadier y Triad

Licenciatarios ingleses de los años ochenta y noventa (2026-12-24), de leyenda.net: Theatre of the Mind Enterprises y Grenadier (1983-1984) en la segunda edición; Triad Entertainments en la cuarta (Lurking Fears, 1990) y la quinta (1992-1996), por fecha.

| #   | Título                                  | Tipo     | Año  | Ediciones                       | Ficha                                          | Nota |
| --- | --------------------------------------- | -------- | ---- | ------------------------------- | ---------------------------------------------- | ---- |
| 1   | Death in Dunwich                        | aventura | 1983 | Theatre of the Mind Enterprises | coc-2e-death-in-dunwich                        |      |
| 2   | Pursuit to Kadath                       | aventura | 1983 | Theatre of the Mind Enterprises | coc-2e-pursuit-to-kadath                       |      |
| 3   | The Arkham Evil                         | aventura | 1983 | Theatre of the Mind Enterprises | coc-2e-the-arkham-evil                         |      |
| 4   | Glozel est Authentique!                 | aventura | 1984 | Theatre of the Mind Enterprises | coc-2e-glozel-est-authentique                  |      |
| 5   | The Horrible Secret of Monhegan Island  | aventura | 1984 | Grenadier Models                | coc-2e-the-horrible-secret-of-monhegan-island  |      |
| 6   | Whispers from the Abyss and Other Tales | aventura | 1984 | Theatre of the Mind Enterprises | coc-2e-whispers-from-the-abyss-and-other-tales |      |
| 7   | Lurking Fears                           | aventura | 1990 | Triad Entertainments            | coc-4e-lurking-fears                           |      |
| 8   | Grimrock Isle                           | aventura | 1992 | Triad Entertainments            | coc-5e-grimrock-isle                           |      |
| 9   | Whispers in the Dark                    | aventura | 1993 | Triad Entertainments            | coc-5e-whispers-in-the-dark                    |      |
| 10  | End of the World                        | aventura | 1994 | Triad Entertainments            | coc-5e-end-of-the-world                        |      |
| 11  | Dwellers in Shadow                      | aventura | 1996 | Triad Entertainments            | coc-5e-dwellers-in-shadow                      |      |

#### Monografías de Chaosium (2003-2006)

Las monografías de Chaosium, libros de aficionados publicados por Chaosium en tirada corta y con la serie CHA#03xx-04xx (2026-12-24), de leyenda.net: título, fecha, páginas e ISBN. Las dos de 2003 van en la quinta edición y el resto en la sexta. Casi ninguna sigue en DriveThruRPG; las portadas salen de Amazon y Open Library por ISBN y, si no hay, van con su excepción.

| #   | Título                               | Tipo         | Año  | Ediciones                                                        | Ficha                                      | Nota |
| --- | ------------------------------------ | ------------ | ---- | ---------------------------------------------------------------- | ------------------------------------------ | ---- |
| 1   | End Time                             | ambientación | 2003 | Chaosium                                                         | coc-5e-end-time                            |      |
| 2   | The Parapsychologist's Handbook      | suplemento   | 2003 | Chaosium                                                         | coc-5e-the-parapsychologists-handbook      |      |
| 3   | Caligo Accedendum Tournament         | aventura     | 2004 | Chaosium                                                         | coc-6e-caligo-accedendum-tournament        |      |
| 4   | First Book of Things                 | suplemento   | 2004 | Chaosium                                                         | coc-6e-first-book-of-things                |      |
| 5   | Machine Tractor Station Kharkov-37   | aventura     | 2004 | Chaosium; Three Fourteen Games (Central de Maquinaria Járkov 37) | coc-6e-machine-tractor-station-kharkov-37  |      |
| 6   | Mysteries of Morocco                 | ambientación | 2004 | Chaosium                                                         | coc-6e-mysteries-of-morocco                |      |
| 7   | Raising Up                           | aventura     | 2004 | Chaosium                                                         | coc-6e-raising-up                          |      |
| 8   | The Abbey                            | suplemento   | 2004 | Chaosium                                                         | coc-6e-the-abbey                           |      |
| 9   | Cthulhu Masters                      | aventura     | 2005 | Chaosium                                                         | coc-6e-cthulhu-masters                     |      |
| 10  | Gatsby and the Great Race            | aventura     | 2005 | Chaosium                                                         | coc-6e-gatsby-and-the-great-race           |      |
| 11  | Halloween Horror                     | aventura     | 2005 | Chaosium                                                         | coc-6e-halloween-horror                    |      |
| 12  | Legacies of the Renaissance          | aventura     | 2005 | Chaosium                                                         | coc-6e-legacies-of-the-renaissance         |      |
| 13  | Ramblings Of A Twisted Muse          | aventura     | 2005 | Chaosium                                                         | coc-6e-ramblings-of-a-twisted-muse         |      |
| 14  | Ripples from Carcosa                 | aventura     | 2005 | Chaosium                                                         | coc-6e-ripples-from-carcosa                |      |
| 15  | Strange Songs                        | aventura     | 2005 | Chaosium                                                         | coc-6e-strange-songs                       |      |
| 16  | Tales of Death & Darkness            | aventura     | 2005 | Chaosium                                                         | coc-6e-tales-of-death-darkness             |      |
| 17  | Terror                               | aventura     | 2005 | Chaosium                                                         | coc-6e-terror                              |      |
| 18  | The Big Book of Cults                | suplemento   | 2005 | Chaosium                                                         | coc-6e-the-big-book-of-cults               |      |
| 19  | The Gaslight Equipment Catalogue     | suplemento   | 2005 | Chaosium                                                         | coc-6e-the-gaslight-equipment-catalogue    |      |
| 20  | The Last Trial                       | aventura     | 2005 | Chaosium                                                         | coc-6e-the-last-trial                      |      |
| 21  | The Pastores                         | suplemento   | 2005 | Chaosium                                                         | coc-6e-the-pastores                        |      |
| 22  | Toying With Humans                   | aventura     | 2005 | Chaosium                                                         | coc-6e-toying-with-humans                  |      |
| 23  | Twilight Memoirs                     | otro         | 2005 | Chaosium                                                         | coc-6e-twilight-memoirs                    |      |
| 24  | Christmas in Kingsport               | aventura     | 2006 | Chaosium                                                         | coc-6e-christmas-in-kingsport              |      |
| 25  | Halloween Horror 2                   | aventura     | 2006 | Chaosium                                                         | coc-6e-halloween-horror-2                  |      |
| 26  | Strange Tales of Dread and Wonder #1 | aventura     | 2006 | Chaosium                                                         | coc-6e-strange-tales-of-dread-and-wonder-1 |      |
| 27  | Strange Tales of Dread and Wonder #2 | aventura     | 2006 | Chaosium                                                         | coc-6e-strange-tales-of-dread-and-wonder-2 |      |
| 28  | The Fellowship of the Witching Hour  | aventura     | 2006 | Chaosium                                                         | coc-6e-the-fellowship-of-the-witching-hour |      |

#### Monografías de Chaosium (2007-2013)

Las monografías de Chaosium, libros de aficionados publicados por Chaosium en tirada corta y con la serie CHA#03xx-04xx (2026-12-24), de leyenda.net: título, fecha, páginas e ISBN. Las dos de 2003 van en la quinta edición y el resto en la sexta. Casi ninguna sigue en DriveThruRPG; las portadas salen de Amazon y Open Library por ISBN y, si no hay, van con su excepción.

| #   | Título                                          | Tipo         | Año  | Ediciones | Ficha                                                  | Nota |
| --- | ----------------------------------------------- | ------------ | ---- | --------- | ------------------------------------------------------ | ---- |
| 1   | A Cthulhian Miscellany                          | suplemento   | 2007 | Chaosium  | coc-6e-a-cthulhian-miscellany                          |      |
| 2   | Dark Mirror                                     | suplemento   | 2007 | Chaosium  | coc-6e-dark-mirror                                     |      |
| 3   | Farewell, My Sanity                             | aventura     | 2007 | Chaosium  | coc-6e-farewell-my-sanity                              |      |
| 4   | Halloween Horror Returns                        | aventura     | 2007 | Chaosium  | coc-6e-halloween-horror-returns                        |      |
| 5   | Menace from the Moon                            | aventura     | 2007 | Chaosium  | coc-6e-menace-from-the-moon                            |      |
| 6   | Mysteries of Hungary                            | ambientación | 2007 | Chaosium  | coc-6e-mysteries-of-hungary                            |      |
| 7   | Mythos Magic                                    | suplemento   | 2007 | Chaosium  | coc-6e-mythos-magic                                    |      |
| 8   | Night of the Kachina                            | aventura     | 2007 | Chaosium  | coc-6e-night-of-the-kachina                            |      |
| 9   | Return of the Ripper                            | aventura     | 2007 | Chaosium  | coc-6e-return-of-the-ripper                            |      |
| 10  | The Casting Call of Cthulhu                     | suplemento   | 2007 | Chaosium  | coc-6e-the-casting-call-of-cthulhu                     |      |
| 11  | The Primal State                                | aventura     | 2007 | Chaosium  | coc-6e-the-primal-state                                |      |
| 12  | Undying Leaders                                 | suplemento   | 2007 | Chaosium  | coc-6e-undying-leaders                                 |      |
| 13  | Cthulhu Rising                                  | ambientación | 2008 | Chaosium  | coc-6e-cthulhu-rising                                  |      |
| 14  | Extrico Tabula                                  | aventura     | 2008 | Chaosium  | coc-6e-extrico-tabula                                  |      |
| 15  | Kingdom of the Blind                            | ambientación | 2008 | Chaosium  | coc-6e-kingdom-of-the-blind                            |      |
| 16  | Malum Umbra                                     | aventura     | 2008 | Chaosium  | coc-6e-malum-umbra                                     |      |
| 17  | Mysteries of Sudan                              | ambientación | 2008 | Chaosium  | coc-6e-mysteries-of-sudan                              |      |
| 18  | Mysteries of Tibet                              | ambientación | 2008 | Chaosium  | coc-6e-mysteries-of-tibet                              |      |
| 19  | Mystic Alliances                                | suplemento   | 2008 | Chaosium  | coc-6e-mystic-alliances                                |      |
| 20  | Once Men                                        | aventura     | 2008 | Chaosium  | coc-6e-once-men                                        |      |
| 21  | Ravenstone Sanitarium                           | aventura     | 2008 | Chaosium  | coc-6e-ravenstone-sanitarium                           |      |
| 22  | Rise of the Dead: Part 1                        | aventura     | 2008 | Chaosium  | coc-6e-rise-of-the-dead-part-1                         |      |
| 23  | Shadows of War                                  | aventura     | 2008 | Chaosium  | coc-6e-shadows-of-war                                  |      |
| 24  | The Bride of Halloween Horror                   | aventura     | 2008 | Chaosium  | coc-6e-the-bride-of-halloween-horror                   |      |
| 25  | The Ravenar Sagas                               | aventura     | 2008 | Chaosium  | coc-6e-the-ravenar-sagas                               |      |
| 26  | The Vault                                       | aventura     | 2008 | Chaosium  | coc-6e-the-vault                                       |      |
| 27  | This Old Haunted House                          | suplemento   | 2008 | Chaosium  | coc-6e-this-old-haunted-house                          |      |
| 28  | Five Go Mad in Egypt                            | aventura     | 2009 | Chaosium  | coc-6e-five-go-mad-in-egypt                            |      |
| 29  | Jovian Nightmares                               | ambientación | 2009 | Chaosium  | coc-6e-jovian-nightmares                               |      |
| 30  | Secrets of the Congo                            | aventura     | 2009 | Chaosium  | coc-6e-secrets-of-the-congo                            |      |
| 31  | This Old Haunted House, too                     | suplemento   | 2009 | Chaosium  | coc-6e-this-old-haunted-house-too                      |      |
| 32  | Children of the Storm                           | aventura     | 2010 | Chaosium  | coc-6e-children-of-the-storm                           |      |
| 33  | Mysteries of the Raj                            | ambientación | 2010 | Chaosium  | coc-6e-mysteries-of-the-raj                            |      |
| 34  | Rise of the Dead: Part 2                        | aventura     | 2010 | Chaosium  | coc-6e-rise-of-the-dead-part-2                         |      |
| 35  | Spirits and Dreams of the Viking Age            | ambientación | 2010 | Chaosium  | coc-6e-spirits-and-dreams-of-the-viking-age            |      |
| 36  | The Cruel Empire of Tsan Chan                   | ambientación | 2010 | Chaosium  | coc-6e-the-cruel-empire-of-tsan-chan                   |      |
| 37  | The Ghosts in the House                         | aventura     | 2010 | Chaosium  | coc-6e-the-ghosts-in-the-house                         |      |
| 38  | The House that Stands Alone                     | aventura     | 2010 | Chaosium  | coc-6e-the-house-that-stands-alone                     |      |
| 39  | Colonial Terrors                                | aventura     | 2011 | Chaosium  | coc-6e-colonial-terrors                                |      |
| 40  | Dead Leaves Fall and Other Halloween Adventures | aventura     | 2011 | Chaosium  | coc-6e-dead-leaves-fall-and-other-halloween-adventures |      |
| 41  | The Dreaming Prince                             | aventura     | 2011 | Chaosium  | coc-6e-the-dreaming-prince                             |      |
| 42  | The Gods Hate Me                                | aventura     | 2011 | Chaosium  | coc-6e-the-gods-hate-me                                |      |
| 43  | The Sevenfold Path                              | aventura     | 2011 | Chaosium  | coc-6e-the-sevenfold-path                              |      |
| 44  | Mysteries of Ireland                            | ambientación | 2012 | Chaosium  | coc-6e-mysteries-of-ireland                            |      |
| 45  | The Phantom of Wilson Creek                     | aventura     | 2012 | Chaosium  | coc-6e-the-phantom-of-wilson-creek                     |      |
| 46  | Horror Stories from the Red Room                | aventura     | 2013 | Chaosium  | coc-6e-horror-stories-from-the-red-room                |      |

#### Libros de El rastro de Cthulhu

| #   | Título                                           | Tipo         | Año  | Ediciones                                                                                                                         | Ficha                                                       | Nota |
| --- | ------------------------------------------------ | ------------ | ---- | --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ---- |
| 1   | Stunning Eldritch Tales                          | aventura     | 2008 | Pelgrane Press; Edge Entertainment (Asombrosos relatos arcanos)                                                                   | trail-of-cthulhu-stunning-eldritch-tales                    |      |
| 2   | The Murderer of Thomas Fell                      | aventura     | 2008 | Pelgrane Press; Edge Entertainment (El asesino de Thomas Fell); Shadowlands (El asesino de Thomas Fell)                           | trail-of-cthulhu-the-murderer-of-thomas-fell                |      |
| 3   | Trail of Cthulhu                                 | básico       | 2008 | Pelgrane Press; Edge Entertainment (El rastro de Cthulhu); Shadowlands (El rastro de Cthulhu)                                     | trail-of-cthulhu-trail-of-cthulhu                           |      |
| 4   | Trail of Cthulhu Keeper's Screen & Resource Book | otro         | 2008 | Pelgrane Press; Edge Entertainment (Pantalla y Libro de Apoyo del Guardián); Shadowlands (Pantalla y Libro de apoyo del Guardián) | trail-of-cthulhu-keepers-screen                             |      |
| 5   | Arkham Detective Tales                           | aventura     | 2009 | Pelgrane Press; Edge Entertainment (Asombrosos relatos detectivescos)                                                             | trail-of-cthulhu-arkham-detective-tales                     |      |
| 6   | Rough Magicks                                    | suplemento   | 2009 | Pelgrane Press; Edge Entertainment (Magia en bruto); Shadowlands (Magia en bruto)                                                 | trail-of-cthulhu-rough-magicks                              |      |
| 7   | Shadows Over Filmland                            | aventura     | 2009 | Pelgrane Press; Edge Entertainment (Sombras sobre Filmland)                                                                       | trail-of-cthulhu-shadows-over-filmland                      |      |
| 8   | The Armitage Files                               | aventura     | 2010 | Pelgrane Press; Shadowlands (Los archivos Armitage)                                                                               | trail-of-cthulhu-the-armitage-files                         |      |
| 9   | Bookhounds of London                             | ambientación | 2011 | Pelgrane Press; Edge Entertainment (Cazadores de libros de Londres); Shadowlands (Cazadores de libros de Londres)                 | trail-of-cthulhu-bookhounds-of-london                       |      |
| 10  | Out of Time                                      | aventura     | 2012 | Pelgrane Press; Edge Entertainment (Más allá del tiempo); Shadowlands (Más allá del tiempo)                                       | trail-of-cthulhu-out-of-time                                |      |
| 11  | Eternal Lies                                     | aventura     | 2013 | Pelgrane Press; Edge Entertainment (Mentiras eternas); Shadowlands (Mentiras eternas)                                             | trail-of-cthulhu-eternal-lies                               |      |
| 12  | Out of Space                                     | aventura     | 2013 | Pelgrane Press                                                                                                                    | trail-of-cthulhu-out-of-space                               |      |
| 13  | Dulce et Decorum Est                             | aventura     | 2014 | Pelgrane Press                                                                                                                    | trail-of-cthulhu-dulce-et-decorum-est                       |      |
| 14  | Mythos Expeditions                               | aventura     | 2014 | Pelgrane Press                                                                                                                    | trail-of-cthulhu-mythos-expeditions                         |      |
| 15  | The Book of Ants                                 | otro         | 2014 | Pelgrane Press                                                                                                                    | trail-of-cthulhu-the-book-of-ants                           |      |
| 16  | The Final Revelation                             | aventura     | 2014 | Pelgrane Press; Edge Entertainment (La Revelación Final); Shadowlands (La Revelación Final)                                       | trail-of-cthulhu-the-final-revelation                       |      |
| 17  | Cthulhu Apocalypse                               | ambientación | 2015 | Pelgrane Press; Edge Entertainment (Cthulhu Apocalipsis)                                                                          | trail-of-cthulhu-cthulhu-apocalypse                         |      |
| 18  | Dreamhounds of Paris                             | ambientación | 2015 | Pelgrane Press; Shadowlands (Cazadores de sueños de París)                                                                        | trail-of-cthulhu-dreamhounds-of-paris                       |      |
| 19  | Cthulhu City                                     | ambientación | 2017 | Pelgrane Press; Shadowlands (Cthulhu City)                                                                                        | trail-of-cthulhu-cthulhu-city                               |      |
| 20  | Out of the Woods                                 | aventura     | 2017 | Pelgrane Press                                                                                                                    | trail-of-cthulhu-out-of-the-woods                           |      |
| 21  | Hideous Creatures                                | suplemento   | 2018 | Pelgrane Press; Shadowlands (Horribles criaturas)                                                                                 | trail-of-cthulhu-hideous-creatures                          |      |
| 22  | Asombrosos relatos detectivescos y arcanos       | aventura     | 2019 | Edge Entertainment (Asombrosos relatos detectivescos y arcanos); Shadowlands (Asombrosos relatos detectivescos y arcanos)         | trail-of-cthulhu-asombrosos-relatos-detectivescos-y-arcanos |      |
| 23  | Fearful Symmetries                               | aventura     | 2021 | Pelgrane Press                                                                                                                    | trail-of-cthulhu-fearful-symmetries                         |      |
| 24  | The Book of the New Jerusalem                    | otro         | 2021 | Pelgrane Press                                                                                                                    | trail-of-cthulhu-the-book-of-the-new-jerusalem              |      |
| 25  | Carnada                                          | aventura     | 2023 | Shadowlands (Carnada)                                                                                                             | trail-of-cthulhu-carnada                                    |      |
| 26  | Placeres tenebrosos                              | aventura     | 2023 | Shadowlands (Placeres tenebrosos)                                                                                                 | trail-of-cthulhu-placeres-tenebrosos                        |      |
| 27  | Una corona de flores                             | aventura     | 2024 | Shadowlands (Una corona de flores)                                                                                                | trail-of-cthulhu-una-corona-de-flores                       |      |

#### Libros de El rastro de Cthulhu segunda edición

BackerKit de Pelgrane (cerrado el 2024-11-15) y preventa de Shadowlands en su tienda (del 2024-10-25 al 2024-11-22, entrega anunciada para el segundo semestre de 2026). De momento solo el básico: la pantalla y El horror de Kingsbury solo van en los packs de la preventa, y los dados no son libros.

| #   | Título                          | Tipo   | Año | Ediciones                                                      | Ficha                                | Nota           |
| --- | ------------------------------- | ------ | --- | -------------------------------------------------------------- | ------------------------------------ | -------------- |
| 1   | Trail of Cthulhu Second Edition | básico | —   | Pelgrane Press; Shadowlands (El rastro de Cthulhu 2.ª edición) | trail-of-cthulhu-2e-trail-of-cthulhu | Sin salir aún. |

#### Libros de Cthulhu d100

Entra a petición del usuario (2026-12-23): el reglamento de Three Fourteen Games y la línea impresa Providence de Shadowlands. Fuera los shadowshots, aventuras cortas solo en PDF, y la 2.ª edición de Three Fourteen (2026), pendiente de datos.

| #   | Título                              | Tipo     | Año  | Ediciones                                                                                                               | Ficha                                       | Nota |
| --- | ----------------------------------- | -------- | ---- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ---- |
| 1   | Cthulhu d100                        | básico   | 2011 | Three Fourteen Games; Shadowlands (Cthulhu d100 (edición Providence)); Shadowlands en catalán (Cthulhu d100 Providence) | cthulhu-d100-basico                         |      |
| 2   | El siniestro pueblo de Karpino      | aventura | 2020 | Shadowlands                                                                                                             | cthulhu-d100-el-siniestro-pueblo-de-karpino |      |
| 3   | La bestia no debe nacer             | aventura | 2020 | Shadowlands (La bestia no debe nacer (Cthulhu d100))                                                                    | cthulhu-d100-la-bestia-no-debe-nacer        |      |
| 4   | Nazarene's Lot                      | aventura | 2020 | Shadowlands                                                                                                             | cthulhu-d100-nazarenes-lot                  |      |
| 5   | Pantalla Cthulhu d100               | pantalla | 2020 | Shadowlands                                                                                                             | cthulhu-d100-pantalla                       |      |
| 6   | Vástagos de Shub-Niggurath Tomo I   | aventura | 2020 | Shadowlands (Vástagos de Shub-Niggurath Tomo I: Oscura canción de cuna + Metatheria)                                    | cthulhu-d100-vastagos-de-shub-niggurath-1   |      |
| 7   | Vástagos de Shub-Niggurath Tomo II  | aventura | 2020 | Shadowlands (Vástagos de Shub-Niggurath Tomo II: El vuelo del cuco + Frashokereti)                                      | cthulhu-d100-vastagos-de-shub-niggurath-2   |      |
| 8   | Wamatse                             | aventura | 2020 | Shadowlands                                                                                                             | cthulhu-d100-wamatse                        |      |
| 9   | Historias de terror                 | aventura | 2021 | Shadowlands                                                                                                             | cthulhu-d100-historias-de-terror            |      |
| 10  | Vástagos de Shub-Niggurath Tomo III | aventura | 2021 | Shadowlands (Vástagos de Shub-Niggurath Tomo III: Trending Topic + Principio)                                           | cthulhu-d100-vastagos-de-shub-niggurath-3   |      |

Fuera: las aventuras y entregas solo en PDF de Pelgrane (Hideous Creatures sueltos, Unspeakable Cults, Bast, Tomb-Hounds of Egypt, The Black Drop, Castle Bravo y demás), varias recogidas después en Out of Space, Cthulhu Apocalypse, Out of the Woods y Hideous Creatures. Fuera también Cthulhu Confidential y The Fall of Delta Green, que son otros juegos GUMSHOE, y la 2.ª edición, que va aparte. Dudosos: las Reglas abreviadas de Edge y el Libro de pistas de Shadowlands.

### Traveller

Oleada 3 (2026-12-23). Primera parte: la 2.ª edición de Mongoose con todo lo que Sugaar Editorial ha publicado en castellano. Fuentes: la tienda de Sugaar (`/wp-json/wc/store/v1/products?category=121848`), el catálogo de Mongoose en DriveThruRPG y Juegos de la Mesa Redonda. Fuera los mapas sueltos, los dados, la novela El rey ha muerto, las fichas y Soul (PDF solo para mecenas). Segunda parte: lo impreso de Mongoose solo en inglés (reglas, ambientaciones y suplementos) según su tienda, con las actualizaciones como ediciones. Tercera parte: las aventuras y campañas impresas solo en inglés. Cuarta parte: Classic Traveller de GDW (lista de Wikipedia, PDF de Far Future Enterprises en DriveThruRPG) con lo que tradujo Diseños Orbitales y los libros nuevos de Mongoose en formato clásico; fuera los juegos de tablero (Imperium, Azhanti High Lightning…), el Suplemento 5 (solo en Azhanti), el Libro 0 y la Aventura 0 (solo en Deluxe Traveller), los suplementos especiales (artículos del JTAS), los recopilatorios de Far Future y el material con licencia de otras editoriales (FASA, Gamelords, Judges Guild). Quinta parte: MegaTraveller de GDW y los libros de Digest Group Publications (sin el MegaTraveller Journal, que es revista, ni los planos de cubiertas de SGS). Sexta parte: The New Era de GDW, sin Battle Rider (juego de tablero), Striker II (reglas de miniaturas), las novelas ni las aventuras que Far Future solo ha sacado en PDF. Séptima parte: T4 de Imperium Games, sin Gateway to the Stars (sin fuente ni portada), Memory Alpha (va dentro de la pantalla), el JTAS ni los libros de BITS. Octava parte: GURPS Traveller de Steve Jackson Games (ISBN y portadas de su web), sin los planos de cubiertas, las monedas droyne, el estuche del 25.º aniversario ni lo que solo salió en PDF (Flare Star, Psionics Institutes, Best of JTAS). Novena parte: Traveller20 de QuikLink Interactive en la familia de D&D, como Cthulhu d20, así que de lo solo en inglés entra solo el libro básico. Décima parte: Traveller Hero de ComStar Games (los dos libros), sin los Golden Age Starships, que solo salieron en PDF. Undécima parte: Traveller5 de Far Future (el básico y el atlas impreso bajo demanda), sin los planos y geomorfos de naves, los Imperiallines (revista) ni lo que solo salió en PDF; y la reedición facsímil de Classic Traveller (2021) como edición de la caja. Duodécima parte: la 1.ª edición de Mongoose (lista de Wikipedia y catálogo de Mongoose en DriveThruRPG), con 2300AD y el básico en castellano en PDF; fuera la revista Signs & Portents, los mapas, los Compendium, los librillos LBB de 2010 (reediciones), los PDF sueltos (SITREP, Referee's Aids, Borderland, aventuras cortas), las ambientaciones de otras licencias (Judge Dredd, Hammer's Slammers, Reign of Discordia…) y lo que no he encontrado (pantalla, Supplement 12: Dynasty, Alien Module 6: Droyne). Fuera, de momento, el material con licencia de otras editoriales (FASA, Gamelords, Judges Guild, Paranoia Press, BITS).

#### Sistemas de Traveller

| #   | Sistema                           | Editoriales                                                                                                                                                                                                                                            | Año  | Deriva de                       | Ficha                 | Nota                                                                                                                                     |
| --- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---- | ------------------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Traveller (Mongoose, 2.ª edición) | Mongoose Publishing, Sugaar Editorial                                                                                                                                                                                                                  | 2016 | Mongoose 1.ª (revisión)         | mongoose-traveller-2e | Sugaar en castellano desde 2020; actualización del básico en 2022 (2026 en castellano).                                                  |
| 2   | Classic Traveller                 | Game Designers' Workshop, Far Future Enterprises, Diseños Orbitales, Mongoose Publishing, Judges Guild, FASA, Gamelords, Paranoia Press, Group One, Marischal Adventures, Seeker Gaming Systems, Grenadier Models, Games Workshop, Avenger Enterprises | 1977 | —                               | classic-traveller     | Diseños Orbitales en castellano (1989); Mongoose saca libros nuevos en formato clásico desde 2025; licenciatarios de GDW de 1979 a 1987. |
| 3   | MegaTraveller                     | Game Designers' Workshop, Digest Group Publications, Seeker Gaming Systems                                                                                                                                                                             | 1987 | Classic Traveller (revisión)    | megatraveller         | Solo en inglés.                                                                                                                          |
| 4   | Traveller: The New Era            | Game Designers' Workshop, Avenger Enterprises, ComStar Games                                                                                                                                                                                           | 1993 | MegaTraveller (reescritura)     | traveller-the-new-era | Solo en inglés; New Era 1248 de Avenger y ComStar (2004-2008).                                                                           |
| 5   | Marc Miller's Traveller (T4)      | Imperium Games, BITS                                                                                                                                                                                                                                   | 1996 | Classic Traveller (reescritura) | traveller-t4          | Solo en inglés.                                                                                                                          |
| 6   | GURPS Traveller                   | Steve Jackson Games, BITS                                                                                                                                                                                                                              | 1998 | MegaTraveller (inspiración)     | gurps-traveller       | Solo en inglés; necesita GURPS.                                                                                                          |
| 7   | Traveller20 (T20)                 | QuikLink Interactive                                                                                                                                                                                                                                   | 2002 | D&D 3.ª: compatible             | traveller-t20         | Familia de D&D (d20 y OGL): solo el libro básico, como Cthulhu d20.                                                                      |
| 8   | Traveller Hero                    | ComStar Games                                                                                                                                                                                                                                          | 2007 | Classic Traveller (inspiración) | traveller-hero        | Solo en inglés; necesita el HERO System.                                                                                                 |
| 9   | Traveller5                        | Far Future Enterprises                                                                                                                                                                                                                                 | 2013 | Classic Traveller (reescritura) | traveller5            | Solo en inglés.                                                                                                                          |
| 10  | Traveller (Mongoose, 1.ª edición) | Mongoose Publishing, Avenger Enterprises, ComStar Games, BITS                                                                                                                                                                                          | 2008 | Classic Traveller (revisión)    | mongoose-traveller-1e | Básico en castellano solo en PDF (2014).                                                                                                 |

#### Libros de Traveller 2.ª edición de Mongoose

| #   | Título                                               | Tipo         | Año  | Ediciones                                                                                                                         | Ficha                                                    | Nota |
| --- | ---------------------------------------------------- | ------------ | ---- | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ---- |
| 1   | Central Supply Catalogue                             | suplemento   | 2016 | Mongoose Publishing; Sugaar Editorial (Catálogo Central de Suministros)                                                           | mgt2-central-supply-catalogue                            |      |
| 2   | High Guard                                           | suplemento   | 2016 | Mongoose Publishing; Sugaar Editorial (Manual naval)                                                                              | mgt2-high-guard                                          |      |
| 3   | Marches Adventure 1: High and Dry                    | aventura     | 2016 | Mongoose Publishing; Sugaar Editorial (Aventuras en la Marca 1: En la estacada)                                                   | mgt2-high-and-dry                                        |      |
| 4   | Reach Adventure 1: Marooned on Marduk                | aventura     | 2016 | Mongoose Publishing                                                                                                               | mgt2-reach-adventure-1-marooned-on-marduk                |      |
| 5   | Reach Adventure 2: Theories of Everything            | aventura     | 2016 | Mongoose Publishing                                                                                                               | mgt2-reach-adventure-2-theories-of-everything            |      |
| 6   | Reach Adventure 3: The Calixcuel Incident            | aventura     | 2016 | Mongoose Publishing                                                                                                               | mgt2-reach-adventure-3-the-calixcuel-incident            |      |
| 7   | Traveller Core Rulebook                              | básico       | 2016 | Mongoose Publishing; Sugaar Editorial (Traveller: Manual básico); Sugaar Editorial (Traveller: Manual básico. Actualización 2026) | mgt2-core-rulebook                                       |      |
| 8   | Traveller Referee's Screen                           | pantalla     | 2016 | Mongoose Publishing; Sugaar Editorial (Traveller: Pantalla del árbitro)                                                           | mgt2-referees-screen                                     |      |
| 9   | Reach Adventure 4: Last Flight of the Amuar          | aventura     | 2017 | Mongoose Publishing                                                                                                               | mgt2-reach-adventure-4-last-flight-of-the-amuar          |      |
| 10  | The Great Rift                                       | ambientación | 2017 | Mongoose Publishing; Sugaar Editorial (El Gran Abismo)                                                                            | mgt2-the-great-rift                                      |      |
| 11  | The Pirates of Drinax                                | aventura     | 2017 | Mongoose Publishing; Sugaar Editorial (Piratas de Drinax)                                                                         | mgt2-pirates-of-drinax                                   |      |
| 12  | Traveller Starter Set                                | inicio       | 2017 | Mongoose Publishing                                                                                                               | mgt2-traveller-starter-set                               |      |
| 13  | Vehicle Handbook                                     | suplemento   | 2017 | Mongoose Publishing; Sugaar Editorial (Manual terrestre)                                                                          | mgt2-vehicle-handbook                                    |      |
| 14  | Element Class Cruisers: Shipbuilder's Blueprints     | suplemento   | 2018 | Mongoose Publishing                                                                                                               | mgt2-element-class-cruisers-shipbuilder-s-blueprints     |      |
| 15  | Great Rift Adventure 1: Islands in the Rift          | aventura     | 2018 | Mongoose Publishing                                                                                                               | mgt2-great-rift-adventure-1-islands-in-the-rift          |      |
| 16  | Great Rift Adventure 2: Deepnight Endeavour          | aventura     | 2018 | Mongoose Publishing                                                                                                               | mgt2-great-rift-adventure-2-deepnight-endeavour          |      |
| 17  | Great Rift Adventure 3: Flatlined                    | aventura     | 2018 | Mongoose Publishing                                                                                                               | mgt2-great-rift-adventure-3-flatlined                    |      |
| 18  | Marches Adventure 2: Mission to Mithril              | aventura     | 2018 | Mongoose Publishing; Sugaar Editorial (Aventuras en la Marca 2: Misión a Mithril)                                                 | mgt2-mission-to-mithril                                  |      |
| 19  | Naval Adventure 1: Shakedown Cruise                  | aventura     | 2018 | Mongoose Publishing                                                                                                               | mgt2-naval-adventure-1-shakedown-cruise                  |      |
| 20  | Reach Adventure 5: The Borderland Run                | aventura     | 2018 | Mongoose Publishing                                                                                                               | mgt2-reach-adventure-5-the-borderland-run                |      |
| 21  | Traveller Companion                                  | suplemento   | 2018 | Mongoose Publishing; Sugaar Editorial (Compendio del Viajero)                                                                     | mgt2-traveller-companion                                 |      |
| 22  | Behind the Claw                                      | ambientación | 2019 | Mongoose Publishing; Sugaar Editorial (Tras la Garra)                                                                             | mgt2-behind-the-claw                                     |      |
| 23  | Naval Adventure 2: Showing the Sunburst              | aventura     | 2019 | Mongoose Publishing                                                                                                               | mgt2-naval-adventure-2-showing-the-sunburst              |      |
| 24  | Reach Adventure 6: Exodus                            | aventura     | 2019 | Mongoose Publishing                                                                                                               | mgt2-reach-adventure-6-exodus                            |      |
| 25  | Aliens of Charted Space Vol. 1                       | suplemento   | 2020 | Mongoose Publishing                                                                                                               | mgt2-aliens-of-charted-space-vol-1                       |      |
| 26  | Aliens of Charted Space Vol. 2                       | suplemento   | 2020 | Mongoose Publishing                                                                                                               | mgt2-aliens-of-charted-space-vol-2                       |      |
| 27  | Aventuras en el Brazo: Tomo I                        | aventura     | 2020 | Sugaar Editorial (Aventuras en el Brazo: Tomo I)                                                                                  | mgt2-aventuras-en-el-brazo-1                             |      |
| 28  | Drinaxian Companion                                  | suplemento   | 2020 | Mongoose Publishing; Sugaar Editorial (Compendio drinaxiano)                                                                      | mgt2-drinaxian-companion                                 |      |
| 29  | Naval Adventure 3: Fire on the Sindalian Main        | aventura     | 2020 | Mongoose Publishing                                                                                                               | mgt2-naval-adventure-3-fire-on-the-sindalian-main        |      |
| 30  | Reach Adventure 7: The Last Train Out of Rakken-Goll | aventura     | 2020 | Mongoose Publishing                                                                                                               | mgt2-reach-adventure-7-the-last-train-out-of-rakken-goll |      |
| 31  | Shadows of Sindal                                    | aventura     | 2020 | Mongoose Publishing; Sugaar Editorial (Sombras de Sindal)                                                                         | mgt2-shadows-of-sindal                                   |      |
| 32  | Skandersvik                                          | aventura     | 2020 | Mongoose Publishing                                                                                                               | mgt2-skandersvik                                         |      |
| 33  | Sword Worlds                                         | ambientación | 2020 | Mongoose Publishing                                                                                                               | mgt2-sword-worlds                                        |      |
| 34  | 2300AD                                               | ambientación | 2021 | Mongoose Publishing; Sugaar Editorial (2300 d. C.)                                                                                | mgt2-2300ad                                              |      |
| 35  | Aerospace Engineers' Handbook                        | suplemento   | 2021 | Mongoose Publishing                                                                                                               | mgt2-aerospace-engineers-handbook                        |      |
| 36  | Core Adventure 1: Invasive Species                   | aventura     | 2021 | Mongoose Publishing                                                                                                               | mgt2-core-adventure-1-invasive-species                   |      |
| 37  | Core Adventure 2: Last Call at Eneri's Cantina       | aventura     | 2021 | Mongoose Publishing                                                                                                               | mgt2-core-adventure-2-last-call-at-eneri-s-cantina       |      |
| 38  | Core Adventure 3: Errant Lightning                   | aventura     | 2021 | Mongoose Publishing                                                                                                               | mgt2-core-adventure-3-errant-lightning                   |      |
| 39  | Deepnight Revelation 1: Riftsedge Transit            | aventura     | 2021 | Mongoose Publishing                                                                                                               | mgt2-deepnight-revelation-1-riftsedge-transit            |      |
| 40  | Deepnight Revelation 2: The Near Side of Yonder      | aventura     | 2021 | Mongoose Publishing                                                                                                               | mgt2-deepnight-revelation-2-the-near-side-of-yonder      |      |
| 41  | Deepnight Revelation 3: The Crossing                 | aventura     | 2021 | Mongoose Publishing                                                                                                               | mgt2-deepnight-revelation-3-the-crossing                 |      |
| 42  | Deepnight Revelation 4: The Far Side of Nowhere      | aventura     | 2021 | Mongoose Publishing                                                                                                               | mgt2-deepnight-revelation-4-the-far-side-of-nowhere      |      |
| 43  | Deepnight Revelation 5: Voidshore                    | aventura     | 2021 | Mongoose Publishing                                                                                                               | mgt2-deepnight-revelation-5-voidshore                    |      |
| 44  | Deepnight Revelation 6: Expeditions                  | aventura     | 2021 | Mongoose Publishing                                                                                                               | mgt2-deepnight-revelation-6-expeditions                  |      |
| 45  | Deepnight Revelation Core Set                        | aventura     | 2021 | Mongoose Publishing                                                                                                               | mgt2-deepnight-revelation-core-set                       |      |
| 46  | Deneb Adventure 1: The Lost Duke                     | aventura     | 2021 | Mongoose Publishing                                                                                                               | mgt2-deneb-adventure-1-the-lost-duke                     |      |
| 47  | Informes para el árbitro                             | suplemento   | 2021 | Sugaar Editorial (Informes para el árbitro)                                                                                       | mgt2-informes-para-el-arbitro                            |      |
| 48  | Naval Adventure 4: Enemy of My Enemy                 | aventura     | 2021 | Mongoose Publishing                                                                                                               | mgt2-naval-adventure-4-enemy-of-my-enemy                 |      |
| 49  | Secrets of the Ancients                              | aventura     | 2021 | Mongoose Publishing                                                                                                               | mgt2-secrets-of-the-ancients                             |      |
| 50  | Solomani Adventure 1: Mysteries on Arcturus Station  | aventura     | 2021 | Mongoose Publishing                                                                                                               | mgt2-solomani-adventure-1-mysteries-on-arcturus-station  |      |
| 51  | Solomani Adventure 2: The Bell of Rocamadour         | aventura     | 2021 | Mongoose Publishing                                                                                                               | mgt2-solomani-adventure-2-the-bell-of-rocamadour         |      |
| 52  | Solomani Front                                       | ambientación | 2021 | Mongoose Publishing                                                                                                               | mgt2-solomani-front                                      |      |
| 53  | The Glorious Empire                                  | ambientación | 2021 | Mongoose Publishing                                                                                                               | mgt2-the-glorious-empire                                 |      |
| 54  | The Third Imperium                                   | ambientación | 2021 | Mongoose Publishing                                                                                                               | mgt2-the-third-imperium                                  |      |
| 55  | 2300AD Referee's Screen                              | pantalla     | 2022 | Mongoose Publishing                                                                                                               | mgt2-2300ad-referee-s-screen                             |      |
| 56  | Aliens of Charted Space Vol. 3                       | suplemento   | 2022 | Mongoose Publishing                                                                                                               | mgt2-aliens-of-charted-space-vol-3                       |      |
| 57  | Aventuras en el Brazo: Tomo II                       | aventura     | 2022 | Sugaar Editorial (Aventuras en el Brazo: Tomo II)                                                                                 | mgt2-aventuras-en-el-brazo-2                             |      |
| 58  | Field Catalogue                                      | suplemento   | 2022 | Mongoose Publishing                                                                                                               | mgt2-field-catalogue                                     |      |
| 59  | Mercenaries of Charted Space                         | suplemento   | 2022 | Mongoose Publishing                                                                                                               | mgt2-mercenaries-of-charted-space                        |      |
| 60  | Mercenary Adventure 1: Verloren Hoop                 | aventura     | 2022 | Mongoose Publishing                                                                                                               | mgt2-mercenary-adventure-1-verloren-hoop                 |      |
| 61  | Mercenary Adventure 2: Bug Hunt                      | aventura     | 2022 | Mongoose Publishing                                                                                                               | mgt2-mercenary-adventure-2-bug-hunt                      |      |
| 62  | Mercenary Adventure 3: Must Travel, Need Guns        | aventura     | 2022 | Mongoose Publishing                                                                                                               | mgt2-mercenary-adventure-3-must-travel-need-guns         |      |
| 63  | Mercenary Box Set                                    | suplemento   | 2022 | Mongoose Publishing                                                                                                               | mgt2-mercenary-box-set                                   |      |
| 64  | Project Bayern                                       | ambientación | 2022 | Mongoose Publishing                                                                                                               | mgt2-project-bayern                                      |      |
| 65  | Robot Handbook                                       | suplemento   | 2022 | Mongoose Publishing                                                                                                               | mgt2-robot-handbook                                      |      |
| 66  | Sector Construction Guide Box Set                    | suplemento   | 2022 | Mongoose Publishing                                                                                                               | mgt2-sector-construction-guide-box-set                   |      |
| 67  | Ships of the Frontier                                | suplemento   | 2022 | Mongoose Publishing                                                                                                               | mgt2-ships-of-the-frontier                               |      |
| 68  | Specialist Forces                                    | suplemento   | 2022 | Mongoose Publishing                                                                                                               | mgt2-specialist-forces                                   |      |
| 69  | The Spinward Extents                                 | ambientación | 2022 | Mongoose Publishing                                                                                                               | mgt2-the-spinward-extents                                |      |
| 70  | Tools for Frontier Living                            | suplemento   | 2022 | Mongoose Publishing                                                                                                               | mgt2-tools-for-frontier-living                           |      |
| 71  | Adventure Class Ships                                | suplemento   | 2023 | Mongoose Publishing                                                                                                               | mgt2-adventure-class-ships                               |      |
| 72  | Aliens of Charted Space Vol. 4                       | suplemento   | 2023 | Mongoose Publishing                                                                                                               | mgt2-aliens-of-charted-space-vol-4                       |      |
| 73  | Mysteries of the Ancients                            | aventura     | 2023 | Mongoose Publishing                                                                                                               | mgt2-mysteries-of-the-ancients                           |      |
| 74  | Reach Adventure 8: Makergod                          | aventura     | 2023 | Mongoose Publishing                                                                                                               | mgt2-reach-adventure-8-makergod                          |      |
| 75  | Rim Expeditions                                      | ambientación | 2023 | Mongoose Publishing                                                                                                               | mgt2-rim-expeditions                                     |      |
| 76  | Small Craft Catalogue                                | suplemento   | 2023 | Mongoose Publishing                                                                                                               | mgt2-small-craft-catalogue                               |      |
| 77  | The Deep and the Dark                                | ambientación | 2023 | Mongoose Publishing                                                                                                               | mgt2-the-deep-and-the-dark                               |      |
| 78  | The Imperial Navy                                    | ambientación | 2023 | Mongoose Publishing                                                                                                               | mgt2-the-imperial-navy                                   |      |
| 79  | The Marches Adventures 1-5                           | aventura     | 2023 | Mongoose Publishing                                                                                                               | mgt2-the-marches-adventures-1-5                          |      |
| 80  | The Order of Prometheus                              | aventura     | 2023 | Mongoose Publishing                                                                                                               | mgt2-the-order-of-prometheus                             |      |
| 81  | The Trailing Frontier                                | ambientación | 2023 | Mongoose Publishing                                                                                                               | mgt2-the-trailing-frontier                               |      |
| 82  | Vehicles of the Frontier                             | suplemento   | 2023 | Mongoose Publishing                                                                                                               | mgt2-vehicles-of-the-frontier                            |      |
| 83  | Whispers on the Abyss                                | aventura     | 2023 | Mongoose Publishing                                                                                                               | mgt2-whispers-on-the-abyss                               |      |
| 84  | World Builder's Handbook                             | suplemento   | 2023 | Mongoose Publishing                                                                                                               | mgt2-world-builder-s-handbook                            |      |
| 85  | Wrath of the Ancients                                | aventura     | 2023 | Mongoose Publishing                                                                                                               | mgt2-wrath-of-the-ancients                               |      |
| 86  | Bounty Hunter                                        | suplemento   | 2024 | Mongoose Publishing                                                                                                               | mgt2-bounty-hunter                                       |      |
| 87  | Clans of the Aslan                                   | suplemento   | 2024 | Mongoose Publishing                                                                                                               | mgt2-clans-of-the-aslan                                  |      |
| 88  | Flashpoints                                          | aventura     | 2024 | Mongoose Publishing                                                                                                               | mgt2-flashpoints                                         |      |
| 89  | Opening Moves                                        | aventura     | 2024 | Mongoose Publishing                                                                                                               | mgt2-opening-moves                                       |      |
| 90  | Starship Operator's Manual                           | suplemento   | 2024 | Mongoose Publishing                                                                                                               | mgt2-starship-operator-s-manual                          |      |
| 91  | The Fifth Frontier War                               | ambientación | 2024 | Mongoose Publishing                                                                                                               | mgt2-the-fifth-frontier-war                              |      |
| 92  | This is Free Trader Beowulf                          | suplemento   | 2024 | Mongoose Publishing                                                                                                               | mgt2-this-is-free-trader-beowulf                         |      |
| 93  | Traders and Gunboats                                 | suplemento   | 2024 | Mongoose Publishing                                                                                                               | mgt2-traders-and-gunboats                                |      |
| 94  | War Fleets of the Fifth Frontier War                 | suplemento   | 2024 | Mongoose Publishing                                                                                                               | mgt2-war-fleets-of-the-fifth-frontier-war                |      |
| 95  | Aprende a jugar a rol                                | inicio       | 2025 | Sugaar Editorial (Aprende a jugar a rol con Traveller)                                                                            | mgt2-aprende-a-jugar-a-rol                               |      |
| 96  | Armies of the Fifth Frontier War                     | suplemento   | 2025 | Mongoose Publishing                                                                                                               | mgt2-armies-of-the-fifth-frontier-war                    |      |
| 97  | Cluster Truck                                        | aventura     | 2025 | Mongoose Publishing                                                                                                               | mgt2-cluster-truck                                       |      |
| 98  | Great Rift Adventures 1-5                            | aventura     | 2025 | Mongoose Publishing                                                                                                               | mgt2-great-rift-adventures-1-5                           |      |
| 99  | Invasion Part II - Campaign                          | aventura     | 2025 | Mongoose Publishing                                                                                                               | mgt2-invasion-part-ii-campaign                           |      |
| 100 | Reach Adventure 9: The Hellworld Heists              | aventura     | 2025 | Mongoose Publishing                                                                                                               | mgt2-reach-adventure-9-the-hellworld-heists              |      |
| 101 | The Borderland                                       | ambientación | 2025 | Mongoose Publishing                                                                                                               | mgt2-the-borderland                                      |      |
| 102 | The Riverland                                        | aventura     | 2025 | Mongoose Publishing                                                                                                               | mgt2-the-riverland                                       |      |
| 103 | Alien Compendium (A-N)                               | suplemento   | 2026 | Mongoose Publishing                                                                                                               | mgt2-alien-compendium-a-n                                |      |
| 104 | Brushfires                                           | aventura     | 2026 | Mongoose Publishing                                                                                                               | mgt2-brushfires                                          |      |
| 105 | Consular Envoy                                       | aventura     | 2026 | Mongoose Publishing                                                                                                               | mgt2-consular-envoy                                      |      |
| 106 | Fleets of the Minor Powers                           | suplemento   | 2026 | Mongoose Publishing                                                                                                               | mgt2-fleets-of-the-minor-powers                          |      |
| 107 | Singularity                                          | aventura     | 2026 | Mongoose Publishing                                                                                                               | mgt2-singularity                                         |      |
| 108 | Singularity Companion                                | suplemento   | 2026 | Mongoose Publishing                                                                                                               | mgt2-singularity-companion                               |      |
| 109 | The Aslan Hierate                                    | ambientación | 2026 | Mongoose Publishing                                                                                                               | mgt2-the-aslan-hierate                                   |      |
| 110 | The Core Expeditions                                 | ambientación | 2026 | Mongoose Publishing                                                                                                               | mgt2-the-core-expeditions                                |      |
| 111 | The Fall of Lanth                                    | aventura     | 2026 | Mongoose Publishing                                                                                                               | mgt2-the-fall-of-lanth                                   |      |
| 112 | The Infinity Suite                                   | aventura     | 2026 | Mongoose Publishing                                                                                                               | mgt2-the-infinity-suite                                  |      |
| 113 | Vehicle Catalogue                                    | suplemento   | 2026 | Mongoose Publishing                                                                                                               | mgt2-vehicle-catalogue                                   |      |

#### Libros de Classic Traveller

Licenciatarios de GDW (2026-12-28), del wiki de Traveller (fichas con año, páginas y portada) y de la lista de terceros de Wikipedia; enlaces a los PDF que vende Far Future Enterprises en DriveThruRPG: Judges Guild, FASA, Gamelords, Paranoia Press, Group One, Marischal Adventures, Seeker Gaming Systems, Grenadier Models y Games Workshop. Fuera: las revistas (High Passage, Far Traveller, Jumpspace, Third Imperium, Traveller Chronicle), el software, las hojas y blocs de formularios (Personal Data Sheet y demás de Paranoia Press, Starship Lay-Out Sheets) y los títulos sin datos fiables (The Astrogators Chartbook, Evening Star de R. Warfield, Five Small Craft of the Imperium).

Avenger Enterprises, con licencia de Far Future Enterprises (2026-12-28): sus libros de los años dos mil con reglas de Classic Traveller (y de T20).

| #   | Título                                                          | Tipo         | Año  | Ediciones                                                                                                   | Ficha                                                           | Nota |
| --- | --------------------------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ---- |
| 1   | Traveller                                                       | básico       | 1977 | Game Designers' Workshop                                                                                    | ct-traveller                                                    |      |
| 2   | Book 4: Mercenary                                               | suplemento   | 1978 | Game Designers' Workshop; Diseños Orbitales (Libro 4: Mercenario)                                           | ct-book-4-mercenary                                             |      |
| 3   | Supplement 1: 1001 Characters                                   | suplemento   | 1978 | Game Designers' Workshop; Diseños Orbitales (Suplemento 1: 1001 personajes)                                 | ct-supplement-1-1001-characters                                 |      |
| 4   | Adventure 1: The Kinunir                                        | aventura     | 1979 | Game Designers' Workshop; Diseños Orbitales (Aventura 1: Kinunir)                                           | ct-adventure-1-the-kinunir                                      |      |
| 5   | Book 5: High Guard                                              | suplemento   | 1979 | Game Designers' Workshop                                                                                    | ct-book-5-high-guard                                            |      |
| 6   | Dra'k'ne Station                                                | aventura     | 1979 | Judges Guild                                                                                                | ct-jg-drakne-station                                            |      |
| 7   | Referee Screen                                                  | pantalla     | 1979 | Judges Guild                                                                                                | ct-jg-referee-screen                                            |      |
| 8   | Starships and Spacecraft                                        | suplemento   | 1979 | Judges Guild                                                                                                | ct-jg-starships-and-spacecraft                                  |      |
| 9   | Supplement 2: Animal Encounters                                 | suplemento   | 1979 | Game Designers' Workshop                                                                                    | ct-supplement-2-animal-encounters                               |      |
| 10  | Supplement 3: The Spinward Marches                              | ambientación | 1979 | Game Designers' Workshop                                                                                    | ct-supplement-3-the-spinward-marches                            |      |
| 11  | Supplement 4: Citizens of the Imperium                          | suplemento   | 1979 | Game Designers' Workshop                                                                                    | ct-supplement-4-citizens-of-the-imperium                        |      |
| 12  | The Traveller Logbook                                           | suplemento   | 1979 | Judges Guild                                                                                                | ct-jg-the-traveller-logbook                                     |      |
| 13  | Adventure 2: Research Station Gamma                             | aventura     | 1980 | Game Designers' Workshop                                                                                    | ct-adventure-2-research-station-gamma                           |      |
| 14  | Adventure 3: Twilight's Peak                                    | aventura     | 1980 | Game Designers' Workshop                                                                                    | ct-adventure-3-twilights-peak                                   |      |
| 15  | Adventure 4: Leviathan                                          | aventura     | 1980 | Game Designers' Workshop                                                                                    | ct-adventure-4-leviathan                                        |      |
| 16  | Darthanon Queen                                                 | aventura     | 1980 | Judges Guild                                                                                                | ct-jg-darthanon-queen                                           |      |
| 17  | Double Adventure 1: Shadows / Annic Nova                        | aventura     | 1980 | Game Designers' Workshop                                                                                    | ct-double-adventure-1-shadows-annic-nova                        |      |
| 18  | Double Adventure 2: Mission on Mithril / Across the Bright Face | aventura     | 1980 | Game Designers' Workshop                                                                                    | ct-double-adventure-2-mission-on-mithril-across-the-bright-face |      |
| 19  | Encounters in the Corelian Quadrant                             | suplemento   | 1980 | Group One                                                                                                   | ct-group-one-encounters-in-the-corelian-quadrant                |      |
| 20  | Encounters in the Phoenix Quadrant                              | suplemento   | 1980 | Group One                                                                                                   | ct-group-one-encounters-in-the-phoenix-quadrant                 |      |
| 21  | Encounters in the Ventura Quadrant                              | suplemento   | 1980 | Group One                                                                                                   | ct-group-one-encounters-in-the-ventura-quadrant                 |      |
| 22  | Geptorem                                                        | ambientación | 1980 | Group One                                                                                                   | ct-group-one-geptorem                                           |      |
| 23  | I.S.P.M.V Tethys                                                | suplemento   | 1980 | FASA                                                                                                        | ct-fasa-ispmv-tethys                                            |      |
| 24  | Ley Sector                                                      | ambientación | 1980 | Judges Guild                                                                                                | ct-jg-ley-sector                                                |      |
| 25  | Mission to Zephor                                               | aventura     | 1980 | Group One                                                                                                   | ct-group-one-mission-to-zephor                                  |      |
| 26  | Pen-Latol's World                                               | ambientación | 1980 | Group One                                                                                                   | ct-group-one-pen-latols-world                                   |      |
| 27  | Port Xanatath                                                   | ambientación | 1980 | Group One                                                                                                   | ct-group-one-port-xanatath                                      |      |
| 28  | Supplement 6: 76 Patrons                                        | aventura     | 1980 | Game Designers' Workshop                                                                                    | ct-supplement-6-76-patrons                                      |      |
| 29  | Supplement 7: Traders and Gunboats                              | suplemento   | 1980 | Game Designers' Workshop                                                                                    | ct-supplement-7-traders-and-gunboats                            |      |
| 30  | Tancred                                                         | ambientación | 1980 | Judges Guild                                                                                                | ct-jg-tancred                                                   |      |
| 31  | Action Aboard/Adventures on the King Richard                    | aventura     | 1981 | FASA                                                                                                        | ct-fasa-action-aboard                                           |      |
| 32  | Adventure 5: Trillion Credit Squadron                           | suplemento   | 1981 | Game Designers' Workshop                                                                                    | ct-adventure-5-trillion-credit-squadron                         |      |
| 33  | Adventure 6: Expedition to Zhodane                              | aventura     | 1981 | Game Designers' Workshop                                                                                    | ct-adventure-6-expedition-to-zhodane                            |      |
| 34  | Adventure Class Ships Volume 3                                  | suplemento   | 1981 | FASA                                                                                                        | ct-fasa-adventure-class-ships-3                                 |      |
| 35  | Amycus Probe                                                    | aventura     | 1981 | Judges Guild                                                                                                | ct-jg-amycus-probe                                              |      |
| 36  | Beyond                                                          | ambientación | 1981 | Paranoia Press                                                                                              | ct-paranoia-press-beyond                                        |      |
| 37  | Crucis Margin                                                   | ambientación | 1981 | Judges Guild                                                                                                | ct-jg-crucis-margin                                             |      |
| 38  | Deluxe Traveller                                                | básico       | 1981 | Game Designers' Workshop; Diseños Orbitales (Traveller: aventuras de ciencia ficción en un futuro distante) | ct-deluxe-traveller                                             |      |
| 39  | Doom of the Singing Star                                        | aventura     | 1981 | Judges Guild                                                                                                | ct-jg-doom-of-the-singing-star                                  |      |
| 40  | Double Adventure 3: Death Station / The Argon Gambit            | aventura     | 1981 | Game Designers' Workshop                                                                                    | ct-double-adventure-3-death-station-the-argon-gambit            |      |
| 41  | Double Adventure 4: Marooned / Marooned Alone                   | aventura     | 1981 | Game Designers' Workshop                                                                                    | ct-double-adventure-4-marooned-marooned-alone                   |      |
| 42  | Double Adventure 5: The Chamax Plague / Horde                   | aventura     | 1981 | Game Designers' Workshop                                                                                    | ct-double-adventure-5-the-chamax-plague-horde                   |      |
| 43  | FCI Consumer Guide                                              | suplemento   | 1981 | FASA                                                                                                        | ct-fasa-fci-consumer-guide                                      |      |
| 44  | Fifty Starbases                                                 | suplemento   | 1981 | Judges Guild                                                                                                | ct-jg-fifty-starbases                                           |      |
| 45  | Flare Star                                                      | aventura     | 1981 | Marischal Adventures                                                                                        | ct-marischal-flare-star                                         |      |
| 46  | Fleetwatch                                                      | aventura     | 1981 | Marischal Adventures                                                                                        | ct-marischal-fleetwatch                                         |      |
| 47  | Flight of the Stag                                              | aventura     | 1981 | Marischal Adventures                                                                                        | ct-marischal-flight-of-the-stag                                 |      |
| 48  | Glimmerdrift Reaches                                            | ambientación | 1981 | Judges Guild                                                                                                | ct-jg-glimmerdrift-reaches                                      |      |
| 49  | Hydronaut                                                       | aventura     | 1981 | Group One                                                                                                   | ct-group-one-hydronaut                                          |      |
| 50  | I.S.C.V. Leander                                                | suplemento   | 1981 | FASA                                                                                                        | ct-fasa-iscv-leander                                            |      |
| 51  | I.S.C.V.: King Richard                                          | suplemento   | 1981 | FASA                                                                                                        | ct-fasa-iscv-king-richard                                       |      |
| 52  | I.S.P.M.V.: Fenris / S.F.V. Valkyrie                            | suplemento   | 1981 | FASA                                                                                                        | ct-fasa-ispmv-fenris                                            |      |
| 53  | IISS Ship Files                                                 | suplemento   | 1981 | Games Workshop                                                                                              | ct-gw-iiss-ship-files                                           |      |
| 54  | Lomodo IVA                                                      | ambientación | 1981 | Group One                                                                                                   | ct-group-one-lomodo-iva                                         |      |
| 55  | Maranantha-Alkahest Sector                                      | ambientación | 1981 | Judges Guild                                                                                                | ct-jg-maranantha-alkahest-sector                                |      |
| 56  | Marinagua                                                       | ambientación | 1981 | Group One                                                                                                   | ct-group-one-marinagua                                          |      |
| 57  | Marooned on Ghostring                                           | aventura     | 1981 | Judges Guild                                                                                                | ct-jg-marooned-on-ghostring                                     |      |
| 58  | Merchants & Merchandise                                         | suplemento   | 1981 | Paranoia Press                                                                                              | ct-paranoia-press-merchants-and-merchandise                     |      |
| 59  | Navigator's Starcharts                                          | suplemento   | 1981 | Judges Guild                                                                                                | ct-jg-navigators-starcharts                                     |      |
| 60  | Nithus                                                          | ambientación | 1981 | Group One                                                                                                   | ct-group-one-nithus                                             |      |
| 61  | Nystalux                                                        | ambientación | 1981 | Group One                                                                                                   | ct-group-one-nystalux                                           |      |
| 62  | Ordeal by Eshaar                                                | aventura     | 1981 | FASA                                                                                                        | ct-fasa-ordeal-by-eshaar                                        |      |
| 63  | Periastron                                                      | aventura     | 1981 | Marischal Adventures                                                                                        | ct-marischal-periastron                                         |      |
| 64  | Rogue Moon of Spinstorme                                        | aventura     | 1981 | Judges Guild                                                                                                | ct-jg-rogue-moon-of-spinstorme                                  |      |
| 65  | Salvage Mission                                                 | aventura     | 1981 | Marischal Adventures                                                                                        | ct-marischal-salvage-mission                                    |      |
| 66  | Sapies                                                          | ambientación | 1981 | Group One                                                                                                   | ct-group-one-sapies                                             |      |
| 67  | Scouts & Assassins                                              | suplemento   | 1981 | Paranoia Press                                                                                              | ct-paranoia-press-scouts-and-assassins                          |      |
| 68  | Simba Safari                                                    | aventura     | 1981 | Judges Guild                                                                                                | ct-jg-simba-safari                                              |      |
| 69  | SORAG                                                           | suplemento   | 1981 | Paranoia Press                                                                                              | ct-paranoia-press-sorag                                         |      |
| 70  | Starport Module One: Hotel Complex                              | suplemento   | 1981 | FASA                                                                                                        | ct-fasa-starport-module-1-hotel-complex                         |      |
| 71  | Storm                                                           | aventura     | 1981 | Marischal Adventures                                                                                        | ct-marischal-storm                                              |      |
| 72  | Supplement 8: Library Data (A-M)                                | ambientación | 1981 | Game Designers' Workshop                                                                                    | ct-supplement-8-library-data-a-m                                |      |
| 73  | Supplement 9: Fighting Ships                                    | suplemento   | 1981 | Game Designers' Workshop                                                                                    | ct-supplement-9-fighting-ships                                  |      |
| 74  | The Legend of the Sky Raiders                                   | aventura     | 1981 | FASA                                                                                                        | ct-fasa-the-legend-of-the-sky-raiders                           |      |
| 75  | The Newcomers                                                   | aventura     | 1981 | Marischal Adventures                                                                                        | ct-marischal-the-newcomers                                      |      |
| 76  | Theta Borealis Sector                                           | ambientación | 1981 | Group One                                                                                                   | ct-group-one-theta-borealis-sector                              |      |
| 77  | Uragyad'n of the Seven Pillars                                  | aventura     | 1981 | FASA                                                                                                        | ct-fasa-uragyadn-of-the-seven-pillars                           |      |
| 78  | Vanguard Reaches                                                | ambientación | 1981 | Paranoia Press                                                                                              | ct-paranoia-press-vanguard-reaches                              |      |
| 79  | Wabor-Parn                                                      | ambientación | 1981 | Group One                                                                                                   | ct-group-one-wabor-parn                                         |      |
| 80  | Waspwinter                                                      | aventura     | 1981 | Judges Guild                                                                                                | ct-jg-waspwinter                                                |      |
| 81  | Z.I.S.M.V. Vlezhdatl                                            | suplemento   | 1981 | FASA                                                                                                        | ct-fasa-zismv-vlezhdatl                                         |      |
| 82  | Adventure 7: Broadsword                                         | aventura     | 1982 | Game Designers' Workshop                                                                                    | ct-adventure-7-broadsword                                       |      |
| 83  | Adventure 8: Prison Planet                                      | aventura     | 1982 | Game Designers' Workshop                                                                                    | ct-adventure-8-prison-planet                                    |      |
| 84  | Adventure Class Ships Volume 1                                  | suplemento   | 1982 | FASA                                                                                                        | ct-fasa-adventure-class-ships-1                                 |      |
| 85  | Adventure Class Ships Volume 2                                  | suplemento   | 1982 | FASA                                                                                                        | ct-fasa-adventure-class-ships-2                                 |      |
| 86  | Adventure Class Ships Volume 4                                  | suplemento   | 1982 | FASA                                                                                                        | ct-fasa-adventure-class-ships-4                                 |      |
| 87  | Corsairs of the Turku Waste                                     | aventura     | 1982 | Judges Guild                                                                                                | ct-jg-corsairs-of-the-turku-waste                               |      |
| 88  | Darkling Ship                                                   | aventura     | 1982 | Judges Guild                                                                                                | ct-jg-darkling-ship                                             |      |
| 89  | Double Adventure 6: Divine Intervention / Night of Conquest     | aventura     | 1982 | Game Designers' Workshop                                                                                    | ct-double-adventure-6-divine-intervention-night-of-conquest     |      |
| 90  | Fate of the Sky Raiders                                         | aventura     | 1982 | FASA                                                                                                        | ct-fasa-fate-of-the-sky-raiders                                 |      |
| 91  | Lee's Guide to Interstellar Adventure                           | suplemento   | 1982 | Gamelords                                                                                                   | ct-gamelords-lees-guide-to-interstellar-adventure               |      |
| 92  | Rescue On Galatea                                               | aventura     | 1982 | FASA                                                                                                        | ct-fasa-rescue-on-galatea                                       |      |
| 93  | Supplement 10: The Solomani Rim                                 | ambientación | 1982 | Game Designers' Workshop                                                                                    | ct-supplement-10-the-solomani-rim                               |      |
| 94  | Supplement 11: Library Data (N-Z)                               | ambientación | 1982 | Game Designers' Workshop                                                                                    | ct-supplement-11-library-data-n-z                               |      |
| 95  | The Trail of the Sky Raiders                                    | aventura     | 1982 | FASA                                                                                                        | ct-fasa-the-trail-of-the-sky-raiders                            |      |
| 96  | The Traveller Book                                              | básico       | 1982 | Game Designers' Workshop                                                                                    | ct-the-traveller-book                                           |      |
| 97  | Trading Team                                                    | aventura     | 1982 | Marischal Adventures                                                                                        | ct-marischal-trading-team                                       |      |
| 98  | Adventure 11: Murder on Arcturus Station                        | aventura     | 1983 | Game Designers' Workshop                                                                                    | ct-adventure-11-murder-on-arcturus-station                      |      |
| 99  | Adventure 9: Nomads of the World-Ocean                          | aventura     | 1983 | Game Designers' Workshop                                                                                    | ct-adventure-9-nomads-of-the-world-ocean                        |      |
| 100 | Book 6: Scouts                                                  | suplemento   | 1983 | Game Designers' Workshop                                                                                    | ct-book-6-scouts                                                |      |
| 101 | Module 1: Tarsus: World Beyond the Frontier                     | aventura     | 1983 | Game Designers' Workshop                                                                                    | ct-tarsus-world-beyond-the-frontier                             |      |
| 102 | Starter Traveller                                               | inicio       | 1983 | Game Designers' Workshop                                                                                    | ct-starter-traveller                                            |      |
| 103 | Stazhlekh Report/The Harrensa Project                           | aventura     | 1983 | FASA                                                                                                        | ct-fasa-stazhlekh-report-harrensa-project                       |      |
| 104 | Supplement 12: Forms and Charts                                 | otro         | 1983 | Game Designers' Workshop                                                                                    | ct-supplement-12-forms-and-charts                               |      |
| 105 | Supplement 13: Veterans                                         | suplemento   | 1983 | Game Designers' Workshop                                                                                    | ct-supplement-13-veterans                                       |      |
| 106 | The Drenslaar Quest                                             | aventura     | 1983 | Gamelords                                                                                                   | ct-gamelords-the-drenslaar-quest                                |      |
| 107 | The Mountain Environment                                        | suplemento   | 1983 | Gamelords                                                                                                   | ct-gamelords-the-mountain-environment                           |      |
| 108 | The Traveller Adventure                                         | aventura     | 1983 | Game Designers' Workshop                                                                                    | ct-the-traveller-adventure                                      |      |
| 109 | The Undersea Environment                                        | suplemento   | 1983 | Gamelords                                                                                                   | ct-gamelords-the-undersea-environment                           |      |
| 110 | A Pilot's Guide to the Drexilthar Subsector                     | ambientación | 1984 | Gamelords                                                                                                   | ct-gamelords-a-pilots-guide-to-the-drexilthar-subsector         |      |
| 111 | Adventure 10: Safari Ship                                       | aventura     | 1984 | Game Designers' Workshop                                                                                    | ct-adventure-10-safari-ship                                     |      |
| 112 | Adventure 12: Secret of the Ancients                            | aventura     | 1984 | Game Designers' Workshop                                                                                    | ct-adventure-12-secret-of-the-ancients                          |      |
| 113 | Alien Module 1: Aslan                                           | suplemento   | 1984 | Game Designers' Workshop                                                                                    | ct-alien-module-1-aslan                                         |      |
| 114 | Alien Module 2: K'kree                                          | suplemento   | 1984 | Game Designers' Workshop                                                                                    | ct-alien-module-2-kkree                                         |      |
| 115 | Alien Module 3: Vargr                                           | suplemento   | 1984 | Game Designers' Workshop                                                                                    | ct-alien-module-3-vargr                                         |      |
| 116 | Ascent to Anekthor                                              | aventura     | 1984 | Gamelords                                                                                                   | ct-gamelords-ascent-to-anekthor                                 |      |
| 117 | Disappearance on Aramat                                         | aventura     | 1984 | Grenadier Models                                                                                            | ct-grenadier-disappearance-on-aramat                            |      |
| 118 | Duneraiders                                                     | aventura     | 1984 | Gamelords                                                                                                   | ct-gamelords-duneraiders                                        |      |
| 119 | Module 2: Beltstrike                                            | aventura     | 1984 | Game Designers' Workshop                                                                                    | ct-beltstrike                                                   |      |
| 120 | Module 4: Atlas of the Imperium                                 | ambientación | 1984 | Game Designers' Workshop                                                                                    | ct-atlas-of-the-imperium                                        |      |
| 121 | Startown Liberty                                                | suplemento   | 1984 | Gamelords                                                                                                   | ct-gamelords-startown-liberty                                   |      |
| 122 | The Desert Environment                                          | suplemento   | 1984 | Gamelords                                                                                                   | ct-gamelords-the-desert-environment                             |      |
| 123 | Wanted: Adventurers                                             | aventura     | 1984 | Gamelords                                                                                                   | ct-gamelords-wanted-adventurers                                 |      |
| 124 | Adventure 13: Signal GK                                         | aventura     | 1985 | Game Designers' Workshop                                                                                    | ct-adventure-13-signal-gk                                       |      |
| 125 | Alien Module 4: Zhodani                                         | suplemento   | 1985 | Game Designers' Workshop                                                                                    | ct-alien-module-4-zhodani                                       |      |
| 126 | Alien Module 5: Droyne                                          | suplemento   | 1985 | Game Designers' Workshop                                                                                    | ct-alien-module-5-droyne                                        |      |
| 127 | Book 7: Merchant Prince                                         | suplemento   | 1985 | Game Designers' Workshop                                                                                    | ct-book-7-merchant-prince                                       |      |
| 128 | Module 3: The Spinward Marches Campaign                         | aventura     | 1985 | Game Designers' Workshop                                                                                    | ct-the-spinward-marches-campaign                                |      |
| 129 | SGS: Research Facility                                          | suplemento   | 1985 | Seeker Gaming Systems                                                                                       | ct-sgs-research-facility                                        |      |
| 130 | Alien Module 6: Solomani                                        | suplemento   | 1986 | Game Designers' Workshop                                                                                    | ct-alien-module-6-solomani                                      |      |
| 131 | Alien Module 7: Hivers                                          | suplemento   | 1986 | Game Designers' Workshop                                                                                    | ct-alien-module-7-hivers                                        |      |
| 132 | Book 8: Robots                                                  | suplemento   | 1986 | Game Designers' Workshop                                                                                    | ct-book-8-robots                                                |      |
| 133 | Module 5: Alien Realms                                          | aventura     | 1986 | Game Designers' Workshop                                                                                    | ct-alien-realms                                                 |      |
| 134 | Alien Module 8: Darrians                                        | suplemento   | 1987 | Game Designers' Workshop                                                                                    | ct-alien-module-8-darrians                                      |      |
| 135 | Escape                                                          | aventura     | 1987 | Seeker Gaming Systems                                                                                       | ct-sgs-escape                                                   |      |
| 136 | Grand Fleet                                                     | suplemento   | 2005 | Avenger Enterprises                                                                                         | ct-avenger-grand-fleet                                          |      |
| 137 | Adventure 1: Call of the Wild                                   | aventura     | 2006 | Avenger Enterprises                                                                                         | ct-avenger-adventure-1-call-of-the-wild                         |      |
| 138 | Cluster Book 1: Bowman Arm                                      | ambientación | 2006 | Avenger Enterprises                                                                                         | ct-avenger-cluster-book-1-bowman-arm                            |      |
| 139 | Gateway Domain Cluster Book 2: Starfall                         | ambientación | 2006 | Avenger Enterprises                                                                                         | ct-avenger-gateway-domain-cluster-book-2-starfall               |      |
| 140 | Golden Age Starships 4: Boats and Pinnaces                      | suplemento   | 2006 | Avenger Enterprises                                                                                         | ct-avenger-golden-age-starships-4-boats-and-pinnaces            |      |
| 141 | Special Supplement 3: Patron Encounters                         | aventura     | 2006 | Avenger Enterprises                                                                                         | ct-avenger-special-supplement-3-patron-encounters               |      |
| 142 | Special Supplement 4: One Crowded Hour                          | aventura     | 2006 | Avenger Enterprises                                                                                         | ct-avenger-special-supplement-4-one-crowded-hour                |      |
| 143 | Gateway Domain Campaign Adventure 1: Homecoming                 | aventura     | 2007 | Avenger Enterprises                                                                                         | ct-avenger-gateway-domain-campaign-adventure-1-homecoming       |      |
| 144 | Special Supplement 5: Short Adventures                          | aventura     | 2007 | Avenger Enterprises                                                                                         | ct-avenger-special-supplement-5-short-adventures                |      |
| 145 | Book 9: Pirates                                                 | suplemento   | 2025 | Mongoose Publishing                                                                                         | ct-book-9-pirates                                               |      |
| 146 | Adventure 14: Travel Hazards                                    | aventura     | 2026 | Mongoose Publishing                                                                                         | ct-adventure-14-travel-hazards                                  |      |

#### Libros de MegaTraveller

Seeker Gaming Systems (2026-12-28): sus planos de cubierta de 1990 a 1992, del wiki de Traveller.

| #   | Título                                          | Tipo         | Año  | Ediciones                 | Ficha                                       | Nota |
| --- | ----------------------------------------------- | ------------ | ---- | ------------------------- | ------------------------------------------- | ---- |
| 1   | 101 Robots                                      | suplemento   | 1987 | Digest Group Publications | mt-101-robots                               |      |
| 2   | Grand Census                                    | suplemento   | 1987 | Digest Group Publications | mt-grand-census                             |      |
| 3   | Grand Survey                                    | suplemento   | 1987 | Digest Group Publications | mt-grand-survey                             |      |
| 4   | MegaTraveller                                   | básico       | 1987 | Game Designers' Workshop  | mt-megatraveller                            |      |
| 5   | Referee's Companion                             | suplemento   | 1987 | Game Designers' Workshop  | mt-referees-companion                       |      |
| 6   | 101 Vehicles                                    | suplemento   | 1988 | Digest Group Publications | mt-101-vehicles                             |      |
| 7   | Rebellion Sourcebook                            | ambientación | 1988 | Game Designers' Workshop  | mt-rebellion-sourcebook                     |      |
| 8   | Starship Operator's Manual                      | suplemento   | 1988 | Digest Group Publications | mt-starship-operators-manual                |      |
| 9   | The Early Adventures                            | aventura     | 1988 | Digest Group Publications | mt-the-early-adventures                     |      |
| 10  | COACC: Close Orbit and Airspace Control Command | suplemento   | 1989 | Game Designers' Workshop  | mt-coacc                                    |      |
| 11  | Referee's Gaming Kit                            | otro         | 1989 | Digest Group Publications | mt-referees-gaming-kit                      |      |
| 12  | World Builders' Handbook                        | suplemento   | 1989 | Digest Group Publications | mt-world-builders-handbook                  |      |
| 13  | Alien Volume 1: Vilani & Vargr                  | ambientación | 1990 | Digest Group Publications | mt-alien-volume-1-vilani-vargr              |      |
| 14  | Fighting Ships of the Shattered Imperium        | suplemento   | 1990 | Game Designers' Workshop  | mt-fighting-ships-of-the-shattered-imperium |      |
| 15  | Knightfall                                      | aventura     | 1990 | Game Designers' Workshop  | mt-knightfall                               |      |
| 16  | SGS: Empress Marava                             | suplemento   | 1990 | Seeker Gaming Systems     | mt-sgs-empress-marava                       |      |
| 17  | SGS: SDB and Jump Shuttle                       | suplemento   | 1990 | Seeker Gaming Systems     | mt-sgs-sdb-and-jump-shuttle                 |      |
| 18  | SGS: Subsidized Merchant                        | suplemento   | 1990 | Seeker Gaming Systems     | mt-sgs-subsidized-merchant                  |      |
| 19  | The Flaming Eye                                 | aventura     | 1990 | Digest Group Publications | mt-the-flaming-eye                          |      |
| 20  | Alien Volume 2: Solomani & Aslan                | ambientación | 1991 | Digest Group Publications | mt-alien-volume-2-solomani-aslan            |      |
| 21  | Hard Times                                      | ambientación | 1991 | Game Designers' Workshop  | mt-hard-times                               |      |
| 22  | SGS: Gazelle Class Close Escort                 | suplemento   | 1991 | Seeker Gaming Systems     | mt-sgs-gazelle-class-close-escort           |      |
| 23  | SGS: Lab Ship                                   | suplemento   | 1991 | Seeker Gaming Systems     | mt-sgs-lab-ship                             |      |
| 24  | Arrival Vengeance                               | aventura     | 1992 | Game Designers' Workshop  | mt-arrival-vengeance                        |      |
| 25  | Assignment Vigilante                            | aventura     | 1992 | Game Designers' Workshop  | mt-assignment-vigilante                     |      |
| 26  | Astrogators' Guide to the Diaspora Sector       | ambientación | 1992 | Game Designers' Workshop  | mt-astrogators-guide-to-the-diaspora-sector |      |
| 27  | SGS: Imperial Small Craft                       | suplemento   | 1992 | Seeker Gaming Systems     | mt-sgs-imperial-small-craft                 |      |
| 28  | SGS: Imperial Small Craft Vol. 2                | suplemento   | 1992 | Seeker Gaming Systems     | mt-sgs-imperial-small-craft-2               |      |

#### Libros de Traveller: The New Era

Licenciatarios de Far Future Enterprises (2026-12-28), del wiki de Traveller y de DriveThruRPG: Avenger Enterprises y ComStar Games, con su ambientación New Era 1248. Fuera: lo que solo es para T20 (familia de D&D) y las aventuras de QuikLink, que son para T20.

| #   | Título                                                               | Tipo         | Año  | Ediciones                | Ficha                                                      | Nota |
| --- | -------------------------------------------------------------------- | ------------ | ---- | ------------------------ | ---------------------------------------------------------- | ---- |
| 1   | Brilliant Lances                                                     | suplemento   | 1993 | Game Designers' Workshop | tne-brilliant-lances                                       |      |
| 2   | Fire, Fusion & Steel                                                 | suplemento   | 1993 | Game Designers' Workshop | tne-fire-fusion-and-steel                                  |      |
| 3   | Survival Margin: Gateway to the New Era                              | ambientación | 1993 | Game Designers' Workshop | tne-survival-margin                                        |      |
| 4   | Traveller: The New Era                                               | básico       | 1993 | Game Designers' Workshop | tne-traveller-the-new-era                                  |      |
| 5   | Traveller: The New Era Deluxe                                        | básico       | 1993 | Game Designers' Workshop | tne-deluxe                                                 |      |
| 6   | Path of Tears                                                        | aventura     | 1994 | Game Designers' Workshop | tne-path-of-tears                                          |      |
| 7   | Reformation Coalition Equipment Guide                                | suplemento   | 1994 | Game Designers' Workshop | tne-reformation-coalition-equipment-guide                  |      |
| 8   | Smash & Grab                                                         | aventura     | 1994 | Game Designers' Workshop | tne-smash-and-grab                                         |      |
| 9   | Star Vikings                                                         | ambientación | 1994 | Game Designers' Workshop | tne-star-vikings                                           |      |
| 10  | Traveller Players' Forms                                             | otro         | 1994 | Game Designers' Workshop | tne-players-forms                                          |      |
| 11  | Traveller Referee's Screen                                           | otro         | 1994 | Game Designers' Workshop | tne-referees-screen                                        |      |
| 12  | World Tamer's Handbook                                               | suplemento   | 1994 | Game Designers' Workshop | tne-world-tamers-handbook                                  |      |
| 13  | Aliens of the Rim: Hivers and Ithklur                                | ambientación | 1995 | Game Designers' Workshop | tne-aliens-of-the-rim-hivers-and-ithklur                   |      |
| 14  | Regency Combat Vehicle Guide                                         | suplemento   | 1995 | Game Designers' Workshop | tne-regency-combat-vehicle-guide                           |      |
| 15  | Regency Sourcebook: Keepers of the Flame                             | ambientación | 1995 | Game Designers' Workshop | tne-regency-sourcebook-keepers-of-the-flame                |      |
| 16  | The Guilded Lilly                                                    | aventura     | 1995 | Game Designers' Workshop | tne-the-guilded-lilly                                      |      |
| 17  | Vampire Fleets                                                       | ambientación | 1995 | Game Designers' Workshop | tne-vampire-fleets                                         |      |
| 18  | Early Fallen                                                         | aventura     | 2006 | Avenger Enterprises      | tne-avenger-early-fallen                                   |      |
| 19  | New Era 1248 Ships 1: Small Merchants                                | suplemento   | 2006 | Avenger Enterprises      | tne-avenger-new-era-1248-ships-1-small-merchants           |      |
| 20  | New Era 1248 Sourcebook 1: Out Of The Darkness                       | ambientación | 2006 | Avenger Enterprises      | tne-avenger-new-era-1248-sourcebook-1-out-of-the-darkness  |      |
| 21  | New Era 1248 Sourcebook 2: Bearers of the Flame                      | ambientación | 2006 | Avenger Enterprises      | tne-avenger-new-era-1248-sourcebook-2-bearers-of-the-flame |      |
| 22  | The New Era Adventure Operation Dominoes 1: Moonshadow               | aventura     | 2006 | Avenger Enterprises      | tne-avenger-operation-dominoes-1-moonshadow                |      |
| 23  | Guilded Lilly 2: Belly of the Beast                                  | aventura     | 2007 | Avenger Enterprises      | tne-avenger-guilded-lilly-2-belly-of-the-beast             |      |
| 24  | New Era 1248 Ships 2: Scout Ships                                    | suplemento   | 2007 | Avenger Enterprises      | tne-avenger-new-era-1248-ships-2-scout-ships               |      |
| 25  | The New Era Adventure Operation Dominoes 2: Minds of Isdur           | aventura     | 2007 | Avenger Enterprises      | tne-avenger-operation-dominoes-2-minds-of-isdur            |      |
| 26  | The New Era Adventure Operation Dominoes 3: The Isdur Gambit         | aventura     | 2007 | Avenger Enterprises      | tne-avenger-operation-dominoes-3-the-isdur-gambit          |      |
| 27  | Guilded Lilly 3: Into the Darkness                                   | aventura     | 2008 | Avenger Enterprises      | tne-avenger-guilded-lilly-3-into-the-darkness              |      |
| 28  | New Era 1248 Sourcebook 3: Spinward States                           | ambientación | 2008 | Avenger Enterprises      | tne-avenger-new-era-1248-sourcebook-3-spinward-states      |      |
| 29  | New Era 1248 Sourcebook 4: Freedom Leagues                           | ambientación | 2008 | Avenger Enterprises      | tne-avenger-new-era-1248-sourcebook-4-freedom-leagues      |      |
| 30  | The New Era Adventure Operation Dominoes 4: The Iskyar Metamorphosis | aventura     | 2008 | ComStar Games            | tne-comstar-operation-dominoes-4-the-iskyar-metamorphosis  |      |

#### Libros de Marc Miller's Traveller (T4)

BITS (British Isles Traveller Support), con licencia de Far Future Enterprises (2026-12-28), del wiki de Traveller: la serie 101 y sus aventuras, escritas para T4 aunque sirven con cualquier edición. Fuera: The Traveller Bibliography (obra de consulta) y Power Projection (reglas de batalla de flotas sin datos fiables).

| #   | Título                     | Tipo         | Año  | Ediciones      | Ficha                         | Nota |
| --- | -------------------------- | ------------ | ---- | -------------- | ----------------------------- | ---- |
| 1   | 101 Cargos                 | suplemento   | 1996 | BITS           | t4-bits-101-cargos            |      |
| 2   | 101 Plots                  | suplemento   | 1996 | BITS           | t4-bits-101-plots             |      |
| 3   | Aliens Archive             | ambientación | 1996 | Imperium Games | t4-aliens-archive             |      |
| 4   | Central Supply Catalog     | suplemento   | 1996 | Imperium Games | t4-central-supply-catalog     |      |
| 5   | Fire, Fusion & Steel       | suplemento   | 1996 | Imperium Games | t4-fire-fusion-and-steel      |      |
| 6   | Marc Miller's Traveller    | básico       | 1996 | Imperium Games | t4-marc-millers-traveller     |      |
| 7   | Milieu 0                   | ambientación | 1996 | Imperium Games | t4-milieu-0                   |      |
| 8   | Starships                  | suplemento   | 1996 | Imperium Games | t4-starships                  |      |
| 9   | The Long Way Home          | aventura     | 1996 | BITS           | t4-bits-the-long-way-home     |      |
| 10  | Traveller Game Screen      | otro         | 1996 | Imperium Games | t4-game-screen                |      |
| 11  | 101 Lifeforms              | suplemento   | 1997 | BITS           | t4-bits-101-lifeforms         |      |
| 12  | 101 Rendezvous             | suplemento   | 1997 | BITS           | t4-bits-101-rendezvous        |      |
| 13  | 101 Travellers             | suplemento   | 1997 | BITS           | t4-bits-101-travellers        |      |
| 14  | Adventure 1: Long Way Home | aventura     | 1997 | Imperium Games | t4-adventure-1-long-way-home  |      |
| 15  | Adventure 2: Gateway!      | aventura     | 1997 | Imperium Games | t4-adventure-2-gateway        |      |
| 16  | Adventure 3: Annililik Run | aventura     | 1997 | Imperium Games | t4-adventure-3-annililik-run  |      |
| 17  | Anomalies                  | aventura     | 1997 | Imperium Games | t4-anomalies                  |      |
| 18  | Emperor's Arsenal          | suplemento   | 1997 | Imperium Games | t4-emperors-arsenal           |      |
| 19  | Emperor's Vehicles         | suplemento   | 1997 | Imperium Games | t4-emperors-vehicles          |      |
| 20  | First Survey               | ambientación | 1997 | Imperium Games | t4-first-survey               |      |
| 21  | Imperial Squadrons         | suplemento   | 1997 | Imperium Games | t4-imperial-squadrons         |      |
| 22  | Naval Architect's Manual   | suplemento   | 1997 | Imperium Games | t4-naval-architects-manual    |      |
| 23  | Pocket Empires             | suplemento   | 1997 | Imperium Games | t4-pocket-empires             |      |
| 24  | Psionic Institutes         | suplemento   | 1997 | Imperium Games | t4-psionic-institutes         |      |
| 25  | 101 Governments            | suplemento   | 1998 | BITS           | t4-bits-101-governments       |      |
| 26  | 101 Religions              | suplemento   | 1998 | BITS           | t4-bits-101-religions         |      |
| 27  | 102 Vehicles               | suplemento   | 1998 | BITS           | t4-bits-102-vehicles          |      |
| 28  | Missions of State          | aventura     | 1998 | Imperium Games | t4-missions-of-state          |      |
| 29  | SpaceDogs                  | aventura     | 1999 | BITS           | t4-bits-spacedogs             |      |
| 30  | The Khiidkar Incident      | aventura     | 1999 | BITS           | t4-bits-the-khiidkar-incident |      |
| 31  | 101 Patrons                | suplemento   | 2000 | BITS           | t4-bits-101-patrons           |      |
| 32  | 101 Corporations           | suplemento   | 2001 | BITS           | t4-bits-101-corporations      |      |
| 33  | Delta 3 is Down            | aventura     | 2001 | BITS           | t4-bits-delta-3-is-down       |      |
| 34  | 101 Starcrews              | suplemento   | 2005 | BITS           | t4-bits-101-starcrews         |      |

#### Libros de GURPS Traveller

BITS (2026-12-28): 101 Starships, en PDF.

| #   | Título                       | Tipo         | Año  | Ediciones           | Ficha                          | Nota |
| --- | ---------------------------- | ------------ | ---- | ------------------- | ------------------------------ | ---- |
| 1   | Alien Races 1                | ambientación | 1998 | Steve Jackson Games | gt-alien-races-1               |      |
| 2   | Behind the Claw              | ambientación | 1998 | Steve Jackson Games | gt-behind-the-claw             |      |
| 3   | GURPS Traveller              | básico       | 1998 | Steve Jackson Games | gt-gurps-traveller             |      |
| 4   | Alien Races 2                | ambientación | 1999 | Steve Jackson Games | gt-alien-races-2               |      |
| 5   | Far Trader                   | suplemento   | 1999 | Steve Jackson Games | gt-far-trader                  |      |
| 6   | First In                     | suplemento   | 1999 | Steve Jackson Games | gt-first-in                    |      |
| 7   | Star Mercs                   | suplemento   | 1999 | Steve Jackson Games | gt-star-mercs                  |      |
| 8   | Starports                    | suplemento   | 1999 | Steve Jackson Games | gt-starports                   |      |
| 9   | Alien Races 3                | ambientación | 2000 | Steve Jackson Games | gt-alien-races-3               |      |
| 10  | Ground Forces                | suplemento   | 2000 | Steve Jackson Games | gt-ground-forces               |      |
| 11  | Planetary Survey 1: Kamsii   | ambientación | 2000 | Steve Jackson Games | gt-planetary-survey-1-kamsii   |      |
| 12  | Rim of Fire                  | ambientación | 2000 | Steve Jackson Games | gt-rim-of-fire                 |      |
| 13  | Alien Races 4                | ambientación | 2001 | Steve Jackson Games | gt-alien-races-4               |      |
| 14  | Planetary Survey 2: Denuli   | ambientación | 2001 | Steve Jackson Games | gt-planetary-survey-2-denuli   |      |
| 15  | 101 Starships                | suplemento   | 2002 | BITS                | gt-bits-101-starships          |      |
| 16  | GM's Screen                  | otro         | 2002 | Steve Jackson Games | gt-gms-screen                  |      |
| 17  | Heroes 1: Bounty Hunters     | suplemento   | 2002 | Steve Jackson Games | gt-heroes-1-bounty-hunters     |      |
| 18  | Planetary Survey 3: Granicus | ambientación | 2002 | Steve Jackson Games | gt-planetary-survey-3-granicus |      |
| 19  | Planetary Survey 4: Glisten  | ambientación | 2002 | Steve Jackson Games | gt-planetary-survey-4-glisten  |      |
| 20  | Planetary Survey 5: Tobibak  | ambientación | 2002 | Steve Jackson Games | gt-planetary-survey-5-tobibak  |      |
| 21  | Planetary Survey 6: Darkmoon | ambientación | 2002 | Steve Jackson Games | gt-planetary-survey-6-darkmoon |      |
| 22  | Humaniti                     | ambientación | 2003 | Steve Jackson Games | gt-humaniti                    |      |
| 23  | Starships                    | suplemento   | 2003 | Steve Jackson Games | gt-starships                   |      |
| 24  | Modular Cutter               | suplemento   | 2004 | Steve Jackson Games | gt-modular-cutter              |      |
| 25  | Nobles                       | suplemento   | 2004 | Steve Jackson Games | gt-nobles                      |      |
| 26  | Sword Worlds                 | ambientación | 2004 | Steve Jackson Games | gt-sword-worlds                |      |
| 27  | Interstellar Wars            | ambientación | 2006 | Steve Jackson Games | gt-interstellar-wars           |      |

#### Libros de Traveller20 (T20)

| #   | Título                   | Tipo   | Año  | Ediciones            | Ficha                   | Nota |
| --- | ------------------------ | ------ | ---- | -------------------- | ----------------------- | ---- |
| 1   | The Traveller's Handbook | básico | 2002 | QuikLink Interactive | t20-travellers-handbook |      |

#### Libros de Traveller Hero

Golden Age Starships de ComStar Games (2026-12-28), del wiki de Traveller.

| #   | Título                                      | Tipo       | Año  | Ediciones     | Ficha                                                         | Nota |
| --- | ------------------------------------------- | ---------- | ---- | ------------- | ------------------------------------------------------------- | ---- |
| 1   | Book 1: Adventurers in Charted Space        | básico     | 2007 | ComStar Games | th-book-1-adventurers-in-charted-space                        |      |
| 2   | Book 2: Adventure in Charted Space          | básico     | 2007 | ComStar Games | th-book-2-adventure-in-charted-space                          |      |
| 3   | Golden Age Starships 1: Fast Courier        | suplemento | 2007 | ComStar Games | th-comstar-golden-age-starships-1-fast-courier                |      |
| 4   | Golden Age Starships 2: SW Patrol cruiser   | suplemento | 2007 | ComStar Games | th-comstar-golden-age-starships-2-sword-worlds-patrol-cruiser |      |
| 5   | Golden Age Starships 3 Archaic Small Craft  | suplemento | 2008 | ComStar Games | th-comstar-golden-age-starships-3-archaic-small-craft         |      |
| 6   | Golden Age Starships 4 Boats and Pinnaces   | suplemento | 2008 | ComStar Games | th-comstar-golden-age-starships-4-boats-and-pinnaces          |      |
| 7   | Golden Age Starships 5 Cutters and Shuttles | suplemento | 2008 | ComStar Games | th-comstar-golden-age-starships-5-cutters-and-shuttles        |      |
| 8   | Golden Age Starships 6 Corsair              | suplemento | 2008 | ComStar Games | th-comstar-golden-age-starships-6-corsair                     |      |
| 9   | Golden Age Starships 7 Modular Starship     | suplemento | 2008 | ComStar Games | th-comstar-golden-age-starships-7-modular-starship            |      |
| 10  | Golden Age Starships 8 Armed Free Trader    | suplemento | 2008 | ComStar Games | th-comstar-golden-age-starships-8-armed-free-trader           |      |

#### Libros de Traveller5

| #   | Título                        | Tipo         | Año  | Ediciones              | Ficha                    | Nota |
| --- | ----------------------------- | ------------ | ---- | ---------------------- | ------------------------ | ---- |
| 1   | Traveller5 Core Rules         | básico       | 2013 | Far Future Enterprises | t5-traveller5-core-rules |      |
| 2   | T5-M04: Atlas of the Imperium | ambientación | 2020 | Far Future Enterprises | t5-atlas-of-the-imperium |      |

#### Libros de Traveller 1.ª edición de Mongoose

Licenciatarios de Mongoose (2026-12-28), del wiki de Traveller y de DriveThruRPG: Avenger Enterprises, ComStar Games y BITS. Fuera: lo publicado con la Traveller Logo Licence, que funciona como programa comunitario.

| #   | Título                                                         | Tipo         | Año  | Ediciones           | Ficha                                                    | Nota |
| --- | -------------------------------------------------------------- | ------------ | ---- | ------------------- | -------------------------------------------------------- | ---- |
| 1   | Cold Dark Grave                                                | aventura     | 2007 | BITS                | mgt1-bits-cold-dark-grave                                |      |
| 2   | Special Supplement 6: Guns, Gadgets and Gear                   | suplemento   | 2007 | Avenger Enterprises | mgt1-avenger-special-supplement-6-guns-gadgets-and-gear  |      |
| 3   | Book 0: An Introduction to Traveller                           | suplemento   | 2008 | Mongoose Publishing | mgt1-book-0-introduction-to-traveller                    |      |
| 4   | Book 1: Mercenary                                              | suplemento   | 2008 | Mongoose Publishing | mgt1-book-1-mercenary                                    |      |
| 5   | Book 2: High Guard                                             | suplemento   | 2008 | Mongoose Publishing | mgt1-book-2-high-guard                                   |      |
| 6   | Golden Age Starships 2: Corsair                                | suplemento   | 2008 | Avenger Enterprises | mgt1-avenger-golden-age-starships-2-corsair              |      |
| 7   | Supplement 1: 760 Patrons                                      | aventura     | 2008 | Mongoose Publishing | mgt1-supplement-1-760-patrons                            |      |
| 8   | Supplement 2: Traders and Gunboats                             | suplemento   | 2008 | Mongoose Publishing | mgt1-supplement-2-traders-and-gunboats                   |      |
| 9   | The Spinward Marches                                           | ambientación | 2008 | Mongoose Publishing | mgt1-spinward-marches                                    |      |
| 10  | Traveller Main Rulebook                                        | básico       | 2008 | Mongoose Publishing | mgt1-traveller-main-rulebook                             |      |
| 11  | Type S                                                         | aventura     | 2008 | ComStar Games       | mgt1-comstar-type-s                                      |      |
| 12  | Adventure 1: Beltstrike                                        | aventura     | 2009 | Mongoose Publishing | mgt1-adventure-1-beltstrike                              |      |
| 13  | Adventure 2: Prison Planet                                     | aventura     | 2009 | Mongoose Publishing | mgt1-adventure-2-prison-planet                           |      |
| 14  | Alien Module 1: Aslan                                          | ambientación | 2009 | Mongoose Publishing | mgt1-alien-module-1-aslan                                |      |
| 15  | Book 3: Scout                                                  | suplemento   | 2009 | Mongoose Publishing | mgt1-book-3-scout                                        |      |
| 16  | Book 4: Psion                                                  | suplemento   | 2009 | Mongoose Publishing | mgt1-book-4-psion                                        |      |
| 17  | Book 5: Agent                                                  | suplemento   | 2009 | Mongoose Publishing | mgt1-book-5-agent                                        |      |
| 18  | Book 6: Scoundrel                                              | suplemento   | 2009 | Mongoose Publishing | mgt1-book-6-scoundrel                                    |      |
| 19  | Fiddler's Green                                                | ambientación | 2009 | Avenger Enterprises | mgt1-avenger-fiddlers-green                              |      |
| 20  | Golden Age Starships 3: LSP Modular Starship                   | suplemento   | 2009 | Avenger Enterprises | mgt1-avenger-golden-age-starships-3-lsp-modular-starship |      |
| 21  | Golden Age Starships 5: Archaic Small Craft and Space Stations | suplemento   | 2009 | Avenger Enterprises | mgt1-avenger-golden-age-starships-5-archaic-small-craft  |      |
| 22  | Golden Age Starships Compilation                               | suplemento   | 2009 | Avenger Enterprises | mgt1-avenger-golden-age-starships-compilation            |      |
| 23  | Patron Encounters                                              | aventura     | 2009 | Avenger Enterprises | mgt1-avenger-patron-encounters                           |      |
| 24  | Project Steel                                                  | aventura     | 2009 | ComStar Games       | mgt1-comstar-project-steel                               |      |
| 25  | Sitrep-1: Callia                                               | ambientación | 2009 | Avenger Enterprises | mgt1-avenger-sitrep-1-callia                             |      |
| 26  | Sitrep-2: Aster                                                | ambientación | 2009 | Avenger Enterprises | mgt1-avenger-sitrep-2-aster                              |      |
| 27  | Spinward Salvage LIC                                           | ambientación | 2009 | Avenger Enterprises | mgt1-avenger-spinward-salvage-lic                        |      |
| 28  | Supplement 3: Fighting Ships                                   | suplemento   | 2009 | Mongoose Publishing | mgt1-supplement-3-fighting-ships                         |      |
| 29  | Supplement 4: Central Supply Catalogue                         | suplemento   | 2009 | Mongoose Publishing | mgt1-supplement-4-central-supply-catalogue               |      |
| 30  | Supplement 5: Civilian Vehicles                                | suplemento   | 2009 | Mongoose Publishing | mgt1-supplement-5-civilian-vehicles                      |      |
| 31  | Supplement 6: Military Vehicles                                | suplemento   | 2009 | Mongoose Publishing | mgt1-supplement-6-military-vehicles                      |      |
| 32  | The Windermann Incident                                        | aventura     | 2009 | Avenger Enterprises | mgt1-avenger-the-windermann-incident                     |      |
| 33  | Tripwire                                                       | aventura     | 2009 | Mongoose Publishing | mgt1-tripwire                                            |      |
| 34  | Alien Module 2: Vargr                                          | ambientación | 2010 | Mongoose Publishing | mgt1-alien-module-2-vargr                                |      |
| 35  | Alien Module 3: Darrians                                       | ambientación | 2010 | Mongoose Publishing | mgt1-alien-module-3-darrians                             |      |
| 36  | Book 7: Merchant Prince                                        | suplemento   | 2010 | Mongoose Publishing | mgt1-book-7-merchant-prince                              |      |
| 37  | Book 8: Dilettante                                             | suplemento   | 2010 | Mongoose Publishing | mgt1-book-8-dilettante                                   |      |
| 38  | Crowded Hours                                                  | aventura     | 2010 | Mongoose Publishing | mgt1-crowded-hours                                       |      |
| 39  | Reft Sector                                                    | ambientación | 2010 | Mongoose Publishing | mgt1-reft-sector                                         |      |
| 40  | Sector Fleet                                                   | suplemento   | 2010 | Mongoose Publishing | mgt1-sector-fleet                                        |      |
| 41  | Supplement 7: 1,001 Characters                                 | suplemento   | 2010 | Mongoose Publishing | mgt1-supplement-7-1001-characters                        |      |
| 42  | Alien Module 4: Zhodani                                        | ambientación | 2011 | Mongoose Publishing | mgt1-alien-module-4-zhodani                              |      |
| 43  | Book 9: Robot                                                  | suplemento   | 2011 | Mongoose Publishing | mgt1-book-9-robot                                        |      |
| 44  | Campaign 1: Secrets of the Ancients                            | aventura     | 2011 | Mongoose Publishing | mgt1-secrets-of-the-ancients                             |      |
| 45  | LBB 9: Library Data                                            | ambientación | 2011 | Mongoose Publishing | mgt1-lbb-9-library-data                                  |      |
| 46  | Spinward Encounters                                            | aventura     | 2011 | Mongoose Publishing | mgt1-spinward-encounters                                 |      |
| 47  | Starports                                                      | suplemento   | 2011 | Mongoose Publishing | mgt1-starports                                           |      |
| 48  | Supplement 10: Merchants and Cruisers                          | suplemento   | 2011 | Mongoose Publishing | mgt1-supplement-10-merchants-and-cruisers                |      |
| 49  | Supplement 11: Animal Encounters                               | suplemento   | 2011 | Mongoose Publishing | mgt1-supplement-11-animal-encounters                     |      |
| 50  | Supplement 8: Cybernetics                                      | suplemento   | 2011 | Mongoose Publishing | mgt1-supplement-8-cybernetics                            |      |
| 51  | Sword Worlds                                                   | ambientación | 2011 | Mongoose Publishing | mgt1-sword-worlds                                        |      |
| 52  | 2300AD                                                         | básico       | 2012 | Mongoose Publishing | mgt1-2300ad                                              |      |
| 53  | 2300AD: French Arm Adventures                                  | aventura     | 2012 | Mongoose Publishing | mgt1-2300ad-french-arm-adventures                        |      |
| 54  | 2300AD: Tools for Frontier Living                              | suplemento   | 2012 | Mongoose Publishing | mgt1-2300ad-tools-for-frontier-living                    |      |
| 55  | Alien Module 5: Solomani                                       | ambientación | 2012 | Mongoose Publishing | mgt1-alien-module-5-solomani                             |      |
| 56  | Alpha Crucis Sector                                            | ambientación | 2012 | Mongoose Publishing | mgt1-alpha-crucis-sector                                 |      |
| 57  | Aramis: The Traveller Adventure                                | aventura     | 2012 | Mongoose Publishing | mgt1-aramis-the-traveller-adventure                      |      |
| 58  | Deneb Sector                                                   | ambientación | 2012 | Mongoose Publishing | mgt1-deneb-sector                                        |      |
| 59  | Gvurrdon Sector                                                | ambientación | 2012 | Mongoose Publishing | mgt1-gvurrdon-sector                                     |      |
| 60  | Minor Alien Module 1: Luriani                                  | ambientación | 2012 | Mongoose Publishing | mgt1-minor-alien-module-1-luriani                        |      |
| 61  | Solomani Rim                                                   | ambientación | 2012 | Mongoose Publishing | mgt1-solomani-rim                                        |      |
| 62  | Supplement 5-6: The Vehicle Handbook                           | suplemento   | 2012 | Mongoose Publishing | mgt1-supplement-5-6-vehicle-handbook                     |      |
| 63  | Supplement 9: Campaign Guide                                   | suplemento   | 2012 | Mongoose Publishing | mgt1-supplement-9-campaign-guide                         |      |
| 64  | The Trojan Reach                                               | ambientación | 2012 | Mongoose Publishing | mgt1-the-trojan-reach                                    |      |
| 65  | Ziafrplians Sector                                             | ambientación | 2012 | Mongoose Publishing | mgt1-ziafrplians-sector                                  |      |
| 66  | Adventure 3: Trillion Credit Squadron                          | suplemento   | 2013 | Mongoose Publishing | mgt1-adventure-3-trillion-credit-squadron                |      |
| 67  | Supplement 13: Starport Encounters                             | aventura     | 2013 | Mongoose Publishing | mgt1-supplement-13-starport-encounters                   |      |
| 68  | 2300AD: Ships of the French Arm                                | suplemento   | 2014 | Mongoose Publishing | mgt1-2300ad-ships-of-the-french-arm                      |      |
| 69  | Adventure 4: Into the Unknown                                  | aventura     | 2014 | Mongoose Publishing | mgt1-adventure-4-into-the-unknown                        |      |
| 70  | Book 10: Cosmopolite                                           | suplemento   | 2014 | Mongoose Publishing | mgt1-book-10-cosmopolite                                 |      |
| 71  | Supplement 14: Space Stations                                  | suplemento   | 2014 | Mongoose Publishing | mgt1-supplement-14-space-stations                        |      |
| 72  | Supplement 15: Powers and Principalities                       | suplemento   | 2014 | Mongoose Publishing | mgt1-supplement-15-powers-and-principalities             |      |
| 73  | Supplement 16: Adventure Seeds                                 | aventura     | 2014 | Mongoose Publishing | mgt1-supplement-16-adventure-seeds                       |      |
| 74  | 2300AD: Atlas of the French Arm                                | ambientación | 2015 | Mongoose Publishing | mgt1-2300ad-atlas-of-the-french-arm                      |      |

### Vampiro: La Mascarada

Oleada 4 (2026-12-23). Vampiro y, después, el resto del Mundo de Tinieblas. Primera parte: la 5.ª edición (lista del wiki de White Wolf y de Wikipedia, catálogo de Renegade y Onyx Path en DriveThruRPG, tienda de Nosolorol y fichas de Biblioteca Oscura). Fuera los recursos para mesas virtuales, los fondos de pantalla, los cómics, las novelas, los videojuegos, los dados, las cartas, los packs (Relatos Tenebrosos) y las historias de Nochevieja que solo se regalaron en PDF en inglés (Reins of Power, Auld Sanguine, Three Knives at Midnight); Boston by Night, que salió con un videojuego, y The Book of Nod Deluxe Artifact Edition, sin datos fiables. Beso de Medianoche y Por la Vieja Sangre entran solo en castellano porque no sé de qué historia en inglés son. Segunda parte: V20 (catálogo de Onyx Path en DriveThruRPG, wiki de White Wolf y fichas de Biblioteca Oscura). Fuera la pantalla de Lore of the Clans (solo PDF), la de Beckett's Jyhad Diary (sin fuente ni portada), las antologías de relatos, los libros de arte, los fondos de pantalla y los packs; Vampire: The Dark Ages 20th Anniversary irá con Edad Oscura. Tercera parte: Edad Oscura 20.º aniversario (Onyx Path en DriveThruRPG y fichas de Biblioteca Oscura). Fuera las antologías de relatos (The Cainite Conspiracies, Las Conspiraciones Cainitas) y lo que solo salió en PDF. Cuarta parte: la edición revisada (lista del wiki de White Wolf, con ISBN, y PDF de DriveThruRPG). Fuera los libros de Mind's Eye Theatre (Laws of the Night, Laws of Elysium, Laws of Judgment, Vampire by Gaslight), los de otras líneas (The Nocturnal; World of Darkness: Tokyo está con los libros generales), las reediciones (Outcasts, Book of Nod), las ediciones limitadas como libro aparte, The Art of Vampire y la guía de traducción en PDF. De La Factoría de Ideas, primero solo el básico y La magia de la sangre; el resto llegó después con las fichas de Casa del Libro (ver abajo). Quinta parte: la primera y la segunda edición (wiki de White Wolf y DriveThruRPG), con los básicos de Diseños Orbitales (1993) y La Factoría de Ideas (1994). Fuera los libros de Mind's Eye Theatre, GURPS Vampire, los cruces que son sobre todo de otra línea (Necropolis: Atlanta, Outcasts, World of Darkness: Hong Kong), Book of the Kindred (de la serie de televisión), Le Monde des Ténèbres: France, Antagonists (de Mind's Eye Theatre) y Blood Nativity, sin datos. Sexta parte: Vampire: The Dark Ages, la línea de 1996 a 2002 (wiki de White Wolf, con ISBN, y DriveThruRPG), con las ediciones de La Factoría de Ideas (fichas de Casa del Libro, con ISBN y año de edición, y Wikipedia en castellano para el básico e Iberia nocturna). Fuera la camiseta, los dados, las chapas, las novelas, The Long Night y los Mind's Eye Theatre Journal (de Mind's Eye Theatre), Werewolf: The Dark Ages (está con Hombre Lobo), World of Darkness: Blood & Silk (de otra línea), Reichsgold: Aachen bei Nacht (solo en alemán) y la reedición de 2001 de Transylvania by Night (es el mismo libro). Libellus Sanguinis de La Factoría de 1999 (84-95024-51-9) no entra: Casa del Libro no dice qué tomo es; parece el II, Keepers of the Word, que queda solo en inglés. Constantinople by Night, Transylvania by Night, Wind from the East, Ashen Knight, Ashen Thief y Ashen Cults quedan solo en inglés: no he encontrado edición en castellano. Las Crónicas de Transilvania III y IV, de la Edad Oscura a las Noches Finales, siguen en la edición revisada, ahora con su edición de La Factoría de Ideas. Séptima parte: Dark Ages: Vampire (2002-2004; wiki de White Wolf y DriveThruRPG) con las ediciones de La Factoría de Ideas (fichas de Casa del Libro). Fuera las camisetas, los dados, el póster, las novelas de clan (Edad Oscura: Nosferatu, Assamita, Capadocio…, que La Factoría también publicó), los básicos y suplementos de las otras líneas Dark Ages (Mage, Inquisitor, Werewolf y Fae, que van con su juego; Devil's Due, que sirve para todas, está aquí), la edición limitada del básico, Knights of the Black Cross (aventura de introducción gratuita, sin ISBN) y Darkening Sky (solo PDF, de 2014). La fecha de la primera edición castellana del básico sale de la Wikipedia en castellano; Casa del Libro le pone el año 2000, imposible. Sin edición castellana encontrada: Players Guide to the High Clans, Dark Ages: British Isles y Road of Humanity. Octava parte: Victorian Age: Vampire (wiki de White Wolf y DriveThruRPG), con La Factoría de Ideas (fichas de Casa del Libro). Fuera la trilogía de novelas, Vampire by Gaslight (de Mind's Eye Theatre) y Sunset Empires, que es sobre todo de Kindred of the East e irá con ese juego. Novena parte: el castellano de La Factoría de Ideas de la primera, la segunda y la edición revisada, de las fichas de Casa del Libro (ISBN, año de edición y autores, cruzados con el wiki de White Wolf): 44 ediciones. Proscritos (Outcasts), Combate y Cazador de demonios (Demon Hunter X) están con los libros generales del Mundo de Tinieblas. Fuera Estirpe de Oriente (Kindred of the East, irá con su juego), la Guía de la Camarilla de El Teatro de la Mente (Mind's Eye Theatre), y «La Mascarada» de 1999 (84-88966-31-8), que no sé a qué libro inglés corresponde. Sin portadas: las fotos de Casa del Libro llevan la marca de agua de otra tienda. Décima parte: Kindred of the East (1998-2002), los vampiros de Asia, con sus quince libros (wiki de White Wolf y DriveThruRPG), Blood & Silk y Sunset Empires incluidos, y cuatro de La Factoría de Ideas en castellano (Casa del Libro, sin foto). Fuera Laws of the East (El Teatro de la Mente) y World of Darkness: Time of Judgment, Hong Kong y Tokyo, que son de todo el Mundo de Tinieblas y están en la edición revisada de Vampiro. Los libros generales del Mundo de Tinieblas clásico (2026-12-24, del wiki de White Wolf) van en la edición de su época: Mummy (1992) en la primera; Gypsies, Outcasts, Midnight Circus, Combat y Mummy Second Edition en la segunda; Hong Kong, Demon Hunter X, Tokyo, Mafia y Time of Judgment en la revisada. Los de una línea concreta, con ella: Sorcerer en Mago segunda edición, Blood-Dimmed Tides en Hombre Lobo revisada y Ghost Hunters (Onyx Path, 2021-2022) en Wraith 20.º aniversario.

#### Sistemas de Vampiro

| #   | Sistema                                       | Editoriales                                                                                                                 | Año  | Deriva de                      | Ficha                          | Nota                                                                                                     |
| --- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ---- | ------------------------------ | ------------------------------ | -------------------------------------------------------------------------------------------------------- |
| 1   | Vampiro: La Mascarada 5.ª edición             | White Wolf Publishing, Modiphius Entertainment, Onyx Path Publishing, Renegade Game Studios, Paradox Interactive, Nosolorol | 2018 | V20 (reescritura)              | vampire-the-masquerade-5e      | Nosolorol (Biblioteca Oscura) en castellano desde 2018.                                                  |
| 2   | Vampiro: La Mascarada 20.º aniversario (V20)  | White Wolf Publishing, Onyx Path Publishing, Nosolorol                                                                      | 2011 | Revisada (revisión)            | vampire-the-masquerade-v20     | Nosolorol (Biblioteca Oscura) en castellano desde 2014.                                                  |
| 3   | Vampiro: Edad Oscura 20.º aniversario (VEO20) | Onyx Path Publishing, Nosolorol                                                                                             | 2015 | V20 (revisión)                 | vampire-the-dark-ages-v20      | Nosolorol (Biblioteca Oscura) en castellano desde 2016.                                                  |
| 4   | Vampiro: La Mascarada edición revisada        | White Wolf Publishing, La Factoría de Ideas                                                                                 | 1998 | 2.ª (revisión)                 | vampire-the-masquerade-revised | La Factoría de Ideas en castellano (1999); solo el básico y La magia de la sangre con fuente fiable.     |
| 5   | Vampiro: La Mascarada segunda edición         | White Wolf Publishing, La Factoría de Ideas                                                                                 | 1992 | 1.ª (revisión)                 | vampire-the-masquerade-2e      | La Factoría de Ideas en castellano (1994); solo el básico con fuente fiable.                             |
| 6   | Vampiro: La Mascarada primera edición         | White Wolf Publishing, Diseños Orbitales                                                                                    | 1991 | —                              | vampire-the-masquerade-1e      | Diseños Orbitales en castellano (1993); solo el básico.                                                  |
| 7   | Vampiro: Edad Oscura                          | White Wolf Publishing, La Factoría de Ideas                                                                                 | 1996 | 2.ª (revisión)                 | vampire-the-dark-ages          | La Factoría de Ideas en castellano (1996-2003); casi todos los suplementos, con ficha en Casa del Libro. |
| 8   | Edad Oscura: Vampiro                          | White Wolf Publishing, La Factoría de Ideas                                                                                 | 2002 | Edad Oscura de 1996 (revisión) | dark-ages-vampire              | La Factoría de Ideas en castellano (2003-2005).                                                          |
| 9   | Edad Victoriana: Vampiro                      | White Wolf Publishing, La Factoría de Ideas                                                                                 | 2002 | Revisada (revisión)            | victorian-age-vampire          | La Factoría de Ideas en castellano (2003-2005), los tres libros.                                         |
| 10  | Estirpe de Oriente                            | White Wolf Publishing, La Factoría de Ideas                                                                                 | 1998 | vampire-the-masquerade-revised | kindred-of-the-east            | Kindred of the East; La Factoría de Ideas en castellano (1999-2003).                                     |

#### Libros de Vampiro: La Mascarada 5.ª edición

| #   | Título                                                           | Tipo         | Año  | Ediciones                                                                                                                                 | Ficha                             | Nota |
| --- | ---------------------------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ---- |
| 1   | Anarch                                                           | ambientación | 2018 | White Wolf Publishing; Nosolorol (Anarquistas)                                                                                            | v5-anarch                         |      |
| 2   | Camarilla                                                        | ambientación | 2018 | White Wolf Publishing; Nosolorol (Camarilla)                                                                                              | v5-camarilla                      |      |
| 3   | The Monster(s): A Vampire: The Masquerade 5th Edition Quickstart | inicio       | 2018 | Modiphius Entertainment; Nosolorol (Monstruo(s))                                                                                          | v5-the-monsters                   |      |
| 4   | Vampire: The Masquerade 5th Edition                              | básico       | 2018 | White Wolf Publishing; Nosolorol (Vampiro: La Mascarada 5.ª edición); Nosolorol (Vampiro: La Mascarada 5.ª edición (edición de bolsillo)) | v5-vampire-the-masquerade         |      |
| 5   | Chicago by Night                                                 | ambientación | 2020 | Onyx Path Publishing; Nosolorol (Chicago Nocturno)                                                                                        | v5-chicago-by-night               |      |
| 6   | Fall of London                                                   | aventura     | 2020 | Modiphius Entertainment; Nosolorol (La Caída de Londres)                                                                                  | v5-fall-of-london                 |      |
| 7   | Let the Streets Run Red                                          | aventura     | 2020 | Onyx Path Publishing                                                                                                                      | v5-let-the-streets-run-red        |      |
| 8   | The Chicago Folios                                               | suplemento   | 2020 | Onyx Path Publishing                                                                                                                      | v5-the-chicago-folios             |      |
| 9   | Vampire: The Masquerade Companion                                | suplemento   | 2020 | Paradox Interactive; Nosolorol (Vampiro: La Mascarada 5.ª edición Companion)                                                              | v5-companion                      |      |
| 10  | Vampire: The Masquerade – New Blood Starter Pack                 | inicio       | 2020 | Modiphius Entertainment; Nosolorol (Sangre Nueva)                                                                                         | v5-new-blood                      |      |
| 11  | Children of the Blood                                            | suplemento   | 2021 | Onyx Path Publishing                                                                                                                      | v5-children-of-the-blood          |      |
| 12  | Cults of the Blood Gods                                          | suplemento   | 2021 | Onyx Path Publishing; Nosolorol (Cultos de los Dioses de la Sangre)                                                                       | v5-cults-of-the-blood-gods        |      |
| 13  | Sabbat: The Black Hand                                           | ambientación | 2021 | Renegade Game Studios; Nosolorol (Sabbat: La Mano Negra)                                                                                  | v5-sabbat-the-black-hand          |      |
| 14  | Trails of Ash and Bone                                           | aventura     | 2021 | Onyx Path Publishing                                                                                                                      | v5-trails-of-ash-and-bone         |      |
| 15  | Forbidden Religions                                              | suplemento   | 2022 | Onyx Path Publishing                                                                                                                      | v5-forbidden-religions            |      |
| 16  | Por la Vieja Sangre                                              | aventura     | 2022 | Nosolorol (Por la Vieja Sangre)                                                                                                           | v5-por-la-vieja-sangre            |      |
| 17  | Second Inquisition                                               | suplemento   | 2022 | Renegade Game Studios; Nosolorol (Segunda Inquisición)                                                                                    | v5-second-inquisition             |      |
| 18  | Storyteller Toolkit                                              | suplemento   | 2022 | Renegade Game Studios; Nosolorol (Pantalla del Narrador y Kit de Herramientas del Narrador)                                               | v5-storyteller-toolkit            |      |
| 19  | A Taste of the Moon                                              | aventura     | 2023 | Renegade Game Studios; Nosolorol (Catar la Luna)                                                                                          | v5-a-taste-of-the-moon            |      |
| 20  | Beso de Medianoche                                               | aventura     | 2023 | Nosolorol (Beso de Medianoche)                                                                                                            | v5-beso-de-medianoche             |      |
| 21  | Blood Sigils                                                     | suplemento   | 2023 | Renegade Game Studios; Nosolorol (Sellos de Sangre)                                                                                       | v5-blood-sigils                   |      |
| 22  | El Libro de Nod                                                  | otro         | 2023 | Nosolorol (El Libro de Nod)                                                                                                               | v5-el-libro-de-nod                |      |
| 23  | Last Dance at Renauld's                                          | aventura     | 2023 | Renegade Game Studios                                                                                                                     | v5-last-dance-at-renaulds         |      |
| 24  | Love Bites: A Vampire: The Masquerade New Year's Eve Story       | aventura     | 2023 | Renegade Game Studios; Nosolorol (Dentelladas de Amor)                                                                                    | v5-love-bites                     |      |
| 25  | The Book of Nod Apocrypha                                        | suplemento   | 2023 | Renegade Game Studios                                                                                                                     | v5-the-book-of-nod-apocrypha      |      |
| 26  | The Primogen's Gambit                                            | aventura     | 2023 | Renegade Game Studios                                                                                                                     | v5-the-primogens-gambit           |      |
| 27  | Vampire: The Masquerade Player's Guide                           | suplemento   | 2023 | Renegade Game Studios; Nosolorol (Guía de Juego)                                                                                          | v5-players-guide                  |      |
| 28  | Blood-Stained Love                                               | suplemento   | 2024 | Renegade Game Studios; Nosolorol (Amor Sanguinolento)                                                                                     | v5-blood-stained-love             |      |
| 29  | Gehenna War                                                      | suplemento   | 2024 | Renegade Game Studios; Nosolorol (Guerra de la Gehenna)                                                                                   | v5-gehenna-war                    |      |
| 30  | Revelations of the Dark Mother                                   | otro         | 2024 | Renegade Game Studios                                                                                                                     | v5-revelations-of-the-dark-mother |      |
| 31  | The Crimson Gutter                                               | aventura     | 2024 | Renegade Game Studios; Nosolorol (La Cloaca Carmesí)                                                                                      | v5-the-crimson-gutter             |      |
| 32  | Under the Skin                                                   | aventura     | 2024 | Renegade Game Studios                                                                                                                     | v5-under-the-skin                 |      |
| 33  | Wine-Dark Waters                                                 | aventura     | 2024 | Renegade Game Studios                                                                                                                     | v5-wine-dark-waters               |      |
| 34  | In Memoriam                                                      | suplemento   | 2025 | Renegade Game Studios                                                                                                                     | v5-in-memoriam                    |      |
| 35  | Tattered Façade                                                  | suplemento   | 2025 | Renegade Game Studios                                                                                                                     | v5-tattered-facade                |      |
| 36  | The Book of Nod                                                  | otro         | 2025 | Renegade Game Studios                                                                                                                     | v5-the-book-of-nod                |      |
| 37  | Live from the Succubus Club                                      | ambientación | 2026 | Renegade Game Studios                                                                                                                     | v5-live-from-the-succubus-club    |      |

#### Libros de Vampiro: La Mascarada 20.º aniversario

| #   | Título                                                                | Tipo         | Año  | Ediciones                                                                                                                                           | Ficha                          | Nota |
| --- | --------------------------------------------------------------------- | ------------ | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ---- |
| 1   | Dust to Dust                                                          | aventura     | 2011 | White Wolf Publishing; Nosolorol (Polvo al Polvo)                                                                                                   | v20-dust-to-dust               |      |
| 2   | Vampire: The Masquerade 20th Anniversary Edition                      | básico       | 2011 | White Wolf Publishing; Nosolorol (Vampiro: La Mascarada 20.º aniversario); Nosolorol (Vampiro: La Mascarada 20.º aniversario (edición de bolsillo)) | v20-vampire-the-masquerade     |      |
| 3   | Children of the Revolution                                            | suplemento   | 2012 | Onyx Path Publishing                                                                                                                                | v20-children-of-the-revolution |      |
| 4   | V20 Companion                                                         | suplemento   | 2012 | Onyx Path Publishing; Nosolorol (V20 Companion)                                                                                                     | v20-companion                  |      |
| 5   | The Hunters Hunted II                                                 | suplemento   | 2013 | Onyx Path Publishing; Nosolorol (Cazadores Cazados II)                                                                                              | v20-the-hunters-hunted-ii      |      |
| 6   | Anarchs Unbound                                                       | ambientación | 2014 | Onyx Path Publishing; Nosolorol (Anarquistas Liberados)                                                                                             | v20-anarchs-unbound            |      |
| 7   | Rites of the Blood                                                    | suplemento   | 2014 | Onyx Path Publishing; Nosolorol (Ritos de la Sangre)                                                                                                | v20-rites-of-the-blood         |      |
| 8   | Vampire: The Masquerade 20th Anniversary Edition Storyteller's Screen | suplemento   | 2014 | Onyx Path Publishing; Nosolorol (Pantalla del Narrador)                                                                                             | v20-storytellers-screen        |      |
| 9   | Dread Names, Red List                                                 | suplemento   | 2015 | Onyx Path Publishing; Nosolorol (Nombres Temibles, Lista Roja)                                                                                      | v20-dread-names-red-list       |      |
| 10  | Lore of the Clans                                                     | suplemento   | 2015 | Onyx Path Publishing; Nosolorol (Saber de los Clanes)                                                                                               | v20-lore-of-the-clans          |      |
| 11  | Ghouls & Revenants                                                    | suplemento   | 2016 | Onyx Path Publishing; Nosolorol (Ghouls y Aparecidos)                                                                                               | v20-ghouls-and-revenants       |      |
| 12  | The Black Hand: A Guide to the Tal'Mahe'Ra                            | ambientación | 2016 | Onyx Path Publishing                                                                                                                                | v20-the-black-hand             |      |
| 13  | V20 Ready Made Characters                                             | suplemento   | 2016 | Onyx Path Publishing                                                                                                                                | v20-ready-made-characters      |      |
| 14  | Lore of the Bloodlines                                                | suplemento   | 2017 | Onyx Path Publishing; Nosolorol (Saber de las Líneas de Sangre)                                                                                     | v20-lore-of-the-bloodlines     |      |
| 15  | Beckett's Jyhad Diary                                                 | ambientación | 2018 | Onyx Path Publishing; Nosolorol (Diario de la Jyhad de Beckett)                                                                                     | v20-becketts-jyhad-diary       |      |

#### Libros de Vampiro: Edad Oscura 20.º aniversario

| #   | Título                                                             | Tipo         | Año  | Ediciones                                                                                                                                                                                                                                                                                               | Ficha                       | Nota |
| --- | ------------------------------------------------------------------ | ------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | ---- |
| 1   | Vampire 20th Anniversary Edition: The Dark Ages                    | básico       | 2015 | Onyx Path Publishing; Nosolorol (Vampiro: Edad Oscura 20.º aniversario (edición Retoño)); Nosolorol (Vampiro: Edad Oscura 20.º aniversario (edición Neonato)); Nosolorol (Vampiro: Edad Oscura 20.º aniversario (edición de bolsillo)); Nosolorol (Vampiro: Edad Oscura 20.º aniversario (reimpresión)) | veo20-vampire-the-dark-ages |      |
| 2   | V20 Dark Ages Tome of Secrets                                      | suplemento   | 2016 | Onyx Path Publishing; Nosolorol (Tomo de los Secretos)                                                                                                                                                                                                                                                  | veo20-tome-of-secrets       |      |
| 3   | Vampire 20th Anniversary Edition: The Dark Ages Storyteller Screen | suplemento   | 2016 | Onyx Path Publishing; Nosolorol (Pantalla del Narrador)                                                                                                                                                                                                                                                 | veo20-storyteller-screen    |      |
| 4   | Legacy of Lies: A V20 Dark Ages Jumpstart                          | inicio       | 2017 | Onyx Path Publishing                                                                                                                                                                                                                                                                                    | veo20-legacy-of-lies        |      |
| 5   | V20 Dark Ages Companion                                            | ambientación | 2017 | Onyx Path Publishing; Nosolorol (VEO20 Companion)                                                                                                                                                                                                                                                       | veo20-companion             |      |

#### Libros de Vampiro: La Mascarada edición revisada

| #   | Título                                           | Tipo         | Año  | Ediciones                                                                                           | Ficha                                   | Nota |
| --- | ------------------------------------------------ | ------------ | ---- | --------------------------------------------------------------------------------------------------- | --------------------------------------- | ---- |
| 1   | Revelations of the Dark Mother                   | otro         | 1998 | White Wolf Publishing; La Factoría de Ideas (Revelaciones de la Madre Oscura)                       | vtmr-revelations-of-the-dark-mother     |      |
| 2   | Vampire Storytellers Companion                   | suplemento   | 1998 | White Wolf Publishing; La Factoría de Ideas (Pantalla del Narrador)                                 | vtmr-vampire-storytellers-companion     |      |
| 3   | Vampire: The Masquerade Revised Edition          | básico       | 1998 | White Wolf Publishing; La Factoría de Ideas (Vampiro: La Mascarada (edición revisada))              | vtmr-vampire-the-masquerade             |      |
| 4   | Children of the Night                            | suplemento   | 1999 | White Wolf Publishing; La Factoría de Ideas (Hijos de la noche)                                     | vtmr-children-of-the-night              |      |
| 5   | Giovanni Chronicles IV: Nuova Malattia           | aventura     | 1999 | White Wolf Publishing                                                                               | vtmr-giovanni-chronicles-iv             |      |
| 6   | Guide to the Camarilla                           | ambientación | 1999 | White Wolf Publishing; La Factoría de Ideas (Guía de la Camarilla)                                  | vtmr-guide-to-the-camarilla             |      |
| 7   | Guide to the Sabbat                              | ambientación | 1999 | White Wolf Publishing; La Factoría de Ideas (La guía del Sabbat)                                    | vtmr-guide-to-the-sabbat                |      |
| 8   | Time of Thin Blood                               | suplemento   | 1999 | White Wolf Publishing; La Factoría de Ideas (El tiempo de la sangre débil)                          | vtmr-time-of-thin-blood                 |      |
| 9   | Transylvania Chronicles III: Ill Omens           | aventura     | 1999 | White Wolf Publishing; La Factoría de Ideas (Crónicas de Transilvania III)                          | vtmr-transylvania-chronicles-iii        |      |
| 10  | Blood Magic: Secrets of Thaumaturgy              | suplemento   | 2000 | White Wolf Publishing; La Factoría de Ideas (La magia de la sangre: los secretos de la Taumaturgia) | vtmr-blood-magic-secrets-of-thaumaturgy |      |
| 11  | Blood Treachery                                  | aventura     | 2000 | White Wolf Publishing; La Factoría de Ideas (La traición de la sangre)                              | vtmr-blood-treachery                    |      |
| 12  | Clanbook: Assamite                               | suplemento   | 2000 | White Wolf Publishing; La Factoría de Ideas (Assamita: El libro del clan)                           | vtmr-clanbook-assamite                  |      |
| 13  | Clanbook: Brujah                                 | suplemento   | 2000 | White Wolf Publishing; La Factoría de Ideas (El libro del clan Brujah)                              | vtmr-clanbook-brujah                    |      |
| 14  | Clanbook: Gangrel                                | suplemento   | 2000 | White Wolf Publishing; La Factoría de Ideas (El libro del clan Gangrel)                             | vtmr-clanbook-gangrel                   |      |
| 15  | Clanbook: Malkavian                              | suplemento   | 2000 | White Wolf Publishing; La Factoría de Ideas (El libro del clan Malkavian)                           | vtmr-clanbook-malkavian                 |      |
| 16  | Clanbook: Nosferatu                              | suplemento   | 2000 | White Wolf Publishing                                                                               | vtmr-clanbook-nosferatu                 |      |
| 17  | Clanbook: Toreador                               | suplemento   | 2000 | White Wolf Publishing                                                                               | vtmr-clanbook-toreador                  |      |
| 18  | Clanbook: Tremere                                | suplemento   | 2000 | White Wolf Publishing; La Factoría de Ideas (El libro del clan Tremere)                             | vtmr-clanbook-tremere                   |      |
| 19  | Clanbook: Ventrue                                | suplemento   | 2000 | White Wolf Publishing                                                                               | vtmr-clanbook-ventrue                   |      |
| 20  | Nights of Prophecy                               | suplemento   | 2000 | White Wolf Publishing; La Factoría de Ideas (Noches de profecías)                                   | vtmr-nights-of-prophecy                 |      |
| 21  | Transylvania Chronicles IV: The Dragon Ascendant | aventura     | 2000 | White Wolf Publishing; La Factoría de Ideas (Crónicas de Transilvania IV: El ascenso del dragón)    | vtmr-transylvania-chronicles-iv         |      |
| 22  | Vampire Storytellers Handbook                    | suplemento   | 2000 | White Wolf Publishing; La Factoría de Ideas (Guía del Narrador)                                     | vtmr-vampire-storytellers-handbook      |      |
| 23  | Clanbook: Followers of Set                       | suplemento   | 2001 | White Wolf Publishing                                                                               | vtmr-clanbook-followers-of-set          |      |
| 24  | Clanbook: Giovanni                               | suplemento   | 2001 | White Wolf Publishing                                                                               | vtmr-clanbook-giovanni                  |      |
| 25  | Clanbook: Lasombra                               | suplemento   | 2001 | White Wolf Publishing                                                                               | vtmr-clanbook-lasombra                  |      |
| 26  | Clanbook: Ravnos                                 | suplemento   | 2001 | White Wolf Publishing                                                                               | vtmr-clanbook-ravnos                    |      |
| 27  | Clanbook: Tzimisce                               | suplemento   | 2001 | White Wolf Publishing                                                                               | vtmr-clanbook-tzimisce                  |      |
| 28  | Gilded Cage                                      | suplemento   | 2001 | White Wolf Publishing; La Factoría de Ideas (La jaula dorada)                                       | vtmr-gilded-cage                        |      |
| 29  | Midnight Siege                                   | suplemento   | 2001 | White Wolf Publishing                                                                               | vtmr-midnight-siege                     |      |
| 30  | New York by Night                                | ambientación | 2001 | White Wolf Publishing; La Factoría de Ideas (Nueva York nocturno)                                   | vtmr-new-york-by-night                  |      |
| 31  | Sins of the Blood                                | suplemento   | 2001 | White Wolf Publishing; La Factoría de Ideas (Pecados de sangre)                                     | vtmr-sins-of-the-blood                  |      |
| 32  | Archons and Templars                             | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Arcontes y templarios)                                 | vtmr-archons-and-templars               |      |
| 33  | Blood Sacrifice: The Thaumaturgy Companion       | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Sacrificio de sangre: Guía de la Taumaturgia)          | vtmr-blood-sacrifice                    |      |
| 34  | Cairo by Night                                   | ambientación | 2002 | White Wolf Publishing; La Factoría de Ideas (El Cairo nocturno)                                     | vtmr-cairo-by-night                     |      |
| 35  | Encyclopaedia Vampirica                          | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Enciclopedia vampírica)                                | vtmr-encyclopaedia-vampirica            |      |
| 36  | Guide to the Anarchs                             | ambientación | 2002 | White Wolf Publishing; La Factoría de Ideas (Guía de los anarquistas: Un mandato de revolución)     | vtmr-guide-to-the-anarchs               |      |
| 37  | Havens of the Damned                             | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Refugios de los condenados)                            | vtmr-havens-of-the-damned               |      |
| 38  | Mexico City by Night                             | ambientación | 2002 | White Wolf Publishing; La Factoría de Ideas (México nocturno)                                       | vtmr-mexico-city-by-night               |      |
| 39  | State of Grace                                   | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Estado de gracia)                                      | vtmr-state-of-grace                     |      |
| 40  | Caine's Chosen: The Black Hand                   | ambientación | 2003 | White Wolf Publishing; La Factoría de Ideas (Elegidos de Caín: La Mano Negra)                       | vtmr-caines-chosen-the-black-hand       |      |
| 41  | Chaining the Beast                               | suplemento   | 2003 | White Wolf Publishing                                                                               | vtmr-chaining-the-beast                 |      |
| 42  | Counsel of Primogen                              | suplemento   | 2003 | White Wolf Publishing; La Factoría de Ideas (Consejo de la Primogenitura)                           | vtmr-counsel-of-primogen                |      |
| 43  | Kindred of the Ebony Kingdom                     | ambientación | 2003 | White Wolf Publishing                                                                               | vtmr-kindred-of-the-ebony-kingdom       |      |
| 44  | Lair of the Hidden                               | aventura     | 2003 | White Wolf Publishing                                                                               | vtmr-lair-of-the-hidden                 |      |
| 45  | Succubus Club: Dead Man's Party                  | suplemento   | 2003 | White Wolf Publishing                                                                               | vtmr-succubus-club-dead-mans-party      |      |
| 46  | The Red Sign                                     | aventura     | 2003 | White Wolf Publishing; La Factoría de Ideas (La señal roja: La hora del juicio)                     | vtmr-the-red-sign                       |      |
| 47  | The Ventrue Chronicle                            | aventura     | 2003 | White Wolf Publishing                                                                               | vtmr-the-ventrue-chronicle              |      |
| 48  | Vampire Players Guide                            | suplemento   | 2003 | White Wolf Publishing                                                                               | vtmr-players-guide                      |      |
| 49  | Gehenna                                          | aventura     | 2004 | White Wolf Publishing; La Factoría de Ideas (Gehena: La hora del juicio)                            | vtmr-gehenna                            |      |
| 50  | World of Darkness: Demon Hunter X                | suplemento   | 1998 | White Wolf Publishing; La Factoría de Ideas (Cazador de demonios)                                   | vtmr-demon-hunter-x                     |      |
| 51  | World of Darkness: Hong Kong                     | ambientación | 1998 | White Wolf Publishing                                                                               | vtmr-hong-kong                          |      |
| 52  | World of Darkness: Tokyo                         | ambientación | 1998 | White Wolf Publishing                                                                               | vtmr-tokyo                              |      |
| 53  | World of Darkness: Mafia                         | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Mafia: una guía sobre el crimen organizado)            | vtmr-mafia                              |      |
| 54  | World of Darkness: Time of Judgment              | suplemento   | 2004 | White Wolf Publishing; La Factoría de Ideas (Mundo de Tinieblas: La hora del juicio)                | vtmr-time-of-judgment                   |      |

#### Libros de Vampiro: La Mascarada segunda edición

| #   | Título                                                | Tipo         | Año  | Ediciones                                                                                     | Ficha                                    | Nota |
| --- | ----------------------------------------------------- | ------------ | ---- | --------------------------------------------------------------------------------------------- | ---------------------------------------- | ---- |
| 1   | Clanbook: Brujah                                      | suplemento   | 1992 | White Wolf Publishing                                                                         | vtm2-clanbook-brujah                     |      |
| 2   | The Players Guide to the Sabbat                       | ambientación | 1992 | White Wolf Publishing                                                                         | vtm2-players-guide-to-the-sabbat         |      |
| 3   | Vampire Storytellers Screen Second Edition            | suplemento   | 1992 | White Wolf Publishing                                                                         | vtm2-storytellers-screen                 |      |
| 4   | Vampire: The Masquerade Second Edition                | básico       | 1992 | White Wolf Publishing; La Factoría de Ideas (Vampiro: La Mascarada (segunda edición))         | vtm2-vampire-the-masquerade              |      |
| 5   | Who's Who Among Vampires: Children of the Inquisition | suplemento   | 1992 | White Wolf Publishing                                                                         | vtm2-children-of-the-inquisition         |      |
| 6   | Berlin by Night                                       | ambientación | 1993 | White Wolf Publishing                                                                         | vtm2-berlin-by-night                     |      |
| 7   | Bloody Hearts: Diablerie Britain                      | aventura     | 1993 | White Wolf Publishing                                                                         | vtm2-bloody-hearts-diablerie-britain     |      |
| 8   | Chicago by Night Second Edition                       | ambientación | 1993 | White Wolf Publishing; La Factoría de Ideas (Chicago nocturno)                                | vtm2-chicago-by-night                    |      |
| 9   | Clanbook: Gangrel                                     | suplemento   | 1993 | White Wolf Publishing                                                                         | vtm2-clanbook-gangrel                    |      |
| 10  | Clanbook: Malkavian                                   | suplemento   | 1993 | White Wolf Publishing                                                                         | vtm2-clanbook-malkavian                  |      |
| 11  | Clanbook: Nosferatu                                   | suplemento   | 1993 | White Wolf Publishing; La Factoría de Ideas (El libro del clan Nosferatu)                     | vtm2-clanbook-nosferatu                  |      |
| 12  | Dark Colony                                           | ambientación | 1993 | White Wolf Publishing                                                                         | vtm2-dark-colony                         |      |
| 13  | Storytellers Handbook to the Sabbat                   | ambientación | 1993 | White Wolf Publishing; La Factoría de Ideas (El Sabbat: Manual del Narrador)                  | vtm2-storytellers-handbook-to-the-sabbat |      |
| 14  | The Anarch Cookbook                                   | suplemento   | 1993 | White Wolf Publishing; La Factoría de Ideas (Recetario anarquista)                            | vtm2-anarch-cookbook                     |      |
| 15  | The Players Guide Second Edition                      | suplemento   | 1993 | White Wolf Publishing                                                                         | vtm2-players-guide                       |      |
| 16  | Clanbook: Toreador                                    | suplemento   | 1994 | White Wolf Publishing; La Factoría de Ideas (El libro del clan Toreador)                      | vtm2-clanbook-toreador                   |      |
| 17  | Clanbook: Tremere                                     | suplemento   | 1994 | White Wolf Publishing                                                                         | vtm2-clanbook-tremere                    |      |
| 18  | Clanbook: Ventrue                                     | suplemento   | 1994 | White Wolf Publishing                                                                         | vtm2-clanbook-ventrue                    |      |
| 19  | Dirty Secrets of the Black Hand                       | ambientación | 1994 | White Wolf Publishing                                                                         | vtm2-dirty-secrets-of-the-black-hand     |      |
| 20  | Elysium                                               | suplemento   | 1994 | White Wolf Publishing                                                                         | vtm2-elysium                             |      |
| 21  | Los Angeles by Night                                  | ambientación | 1994 | White Wolf Publishing; La Factoría de Ideas (Los Ángeles nocturno)                            | vtm2-los-angeles-by-night                |      |
| 22  | New Orleans by Night                                  | ambientación | 1994 | White Wolf Publishing; La Factoría de Ideas (Nueva Orleans nocturno: Al filo de la eternidad) | vtm2-new-orleans-by-night                |      |
| 23  | The Book of Props                                     | otro         | 1994 | White Wolf Publishing                                                                         | vtm2-book-of-props                       |      |
| 24  | The Chaos Factor                                      | aventura     | 1994 | White Wolf Publishing                                                                         | vtm2-chaos-factor                        |      |
| 25  | The Kindred Most Wanted                               | suplemento   | 1994 | White Wolf Publishing                                                                         | vtm2-kindred-most-wanted                 |      |
| 26  | The Masquerade Players Kit                            | otro         | 1994 | White Wolf Publishing                                                                         | vtm2-players-kit                         |      |
| 27  | Clanbook: Assamite                                    | suplemento   | 1995 | White Wolf Publishing; La Factoría de Ideas (El libro del clan Assamita: Hambre de venganza)  | vtm2-clanbook-assamite                   |      |
| 28  | Clanbook: Setites                                     | suplemento   | 1995 | White Wolf Publishing                                                                         | vtm2-clanbook-setites                    |      |
| 29  | Clanbook: Tzimisce                                    | suplemento   | 1995 | White Wolf Publishing                                                                         | vtm2-clanbook-tzimisce                   |      |
| 30  | D.C. by Night                                         | ambientación | 1995 | White Wolf Publishing; La Factoría de Ideas (Washington nocturno)                             | vtm2-dc-by-night                         |      |
| 31  | Giovanni Chronicles I: The Last Supper                | aventura     | 1995 | White Wolf Publishing                                                                         | vtm2-giovanni-chronicles-i               |      |
| 32  | The Inquisition                                       | suplemento   | 1995 | White Wolf Publishing                                                                         | vtm2-the-inquisition                     |      |
| 33  | A World of Darkness 2nd Edition                       | ambientación | 1996 | White Wolf Publishing; La Factoría de Ideas (Mundo de Tinieblas)                              | vtm2-a-world-of-darkness                 |      |
| 34  | Clanbook: Lasombra                                    | suplemento   | 1996 | White Wolf Publishing; La Factoría de Ideas (El libro del clan La Sombra)                     | vtm2-clanbook-lasombra                   |      |
| 35  | Giovanni Chronicles II: Blood & Fire                  | aventura     | 1996 | White Wolf Publishing                                                                         | vtm2-giovanni-chronicles-ii              |      |
| 36  | Clanbook: Giovanni                                    | suplemento   | 1997 | White Wolf Publishing; La Factoría de Ideas (El libro del clan Giovanni)                      | vtm2-clanbook-giovanni                   |      |
| 37  | Clanbook: Ravnos                                      | suplemento   | 1997 | White Wolf Publishing; La Factoría de Ideas (El libro del clan Ravnos)                        | vtm2-clanbook-ravnos                     |      |
| 38  | Ghouls: Fatal Addiction                               | suplemento   | 1997 | White Wolf Publishing; La Factoría de Ideas (Ghouls: Adicción fatal)                          | vtm2-ghouls-fatal-addiction              |      |
| 39  | Montreal by Night                                     | ambientación | 1997 | White Wolf Publishing; La Factoría de Ideas (Montreal nocturno: Letanía de sangre)            | vtm2-montreal-by-night                   |      |
| 40  | Giovanni Chronicles III: The Sun Has Set              | aventura     | 1998 | White Wolf Publishing                                                                         | vtm2-giovanni-chronicles-iii             |      |
| 41  | World of Darkness: Gypsies                            | suplemento   | 1994 | White Wolf Publishing                                                                         | vtm2-gypsies                             |      |
| 42  | Outcasts                                              | suplemento   | 1995 | White Wolf Publishing; La Factoría de Ideas (Vampiro: Proscritos)                             | vtm2-outcasts                            |      |
| 43  | World of Darkness: Combat                             | suplemento   | 1996 | White Wolf Publishing; La Factoría de Ideas (Vampiro: Combate)                                | vtm2-combat                              |      |
| 44  | World of Darkness: Midnight Circus                    | aventura     | 1996 | White Wolf Publishing                                                                         | vtm2-midnight-circus                     |      |
| 45  | World of Darkness: Mummy Second Edition               | suplemento   | 1997 | White Wolf Publishing                                                                         | vtm2-mummy-second-edition                |      |

#### Libros de Vampiro: La Mascarada primera edición

| #   | Título                           | Tipo         | Año  | Ediciones                                                                       | Ficha                           | Nota |
| --- | -------------------------------- | ------------ | ---- | ------------------------------------------------------------------------------- | ------------------------------- | ---- |
| 1   | Alien Hunger                     | aventura     | 1991 | White Wolf Publishing                                                           | vtm1-alien-hunger               |      |
| 2   | Ashes to Ashes                   | aventura     | 1991 | White Wolf Publishing                                                           | vtm1-ashes-to-ashes             |      |
| 3   | Blood Bond                       | aventura     | 1991 | White Wolf Publishing                                                           | vtm1-blood-bond                 |      |
| 4   | Chicago by Night                 | ambientación | 1991 | White Wolf Publishing                                                           | vtm1-chicago-by-night           |      |
| 5   | The Players Guide                | suplemento   | 1991 | White Wolf Publishing                                                           | vtm1-players-guide              |      |
| 6   | The Succubus Club                | aventura     | 1991 | White Wolf Publishing                                                           | vtm1-succubus-club              |      |
| 7   | Vampire Storytellers Screen      | suplemento   | 1991 | White Wolf Publishing                                                           | vtm1-storytellers-screen        |      |
| 8   | Vampire: The Masquerade Rulebook | básico       | 1991 | White Wolf Publishing; Diseños Orbitales (Vampiro: La Mascarada)                | vtm1-vampire-the-masquerade     |      |
| 9   | A World of Darkness              | ambientación | 1992 | White Wolf Publishing                                                           | vtm1-a-world-of-darkness        |      |
| 10  | Awakening: Diablerie Mexico      | aventura     | 1992 | White Wolf Publishing; La Factoría de Ideas (El despertar: Diablerie en Méjico) | vtm1-awakening-diablerie-mexico |      |
| 11  | Milwaukee by Night               | ambientación | 1992 | White Wolf Publishing; La Factoría de Ideas (Milwaukee nocturno)                | vtm1-milwaukee-by-night         |      |
| 12  | Storytellers Handbook            | suplemento   | 1992 | White Wolf Publishing                                                           | vtm1-storytellers-handbook      |      |
| 13  | The Hunters Hunted               | suplemento   | 1992 | White Wolf Publishing                                                           | vtm1-hunters-hunted             |      |
| 14  | Mummy                            | suplemento   | 1992 | White Wolf Publishing                                                           | vtm1-mummy                      |      |

#### Libros de Vampiro: Edad Oscura

| #   | Título                                        | Tipo         | Año  | Ediciones                                                                                     | Ficha                            | Nota |
| --- | --------------------------------------------- | ------------ | ---- | --------------------------------------------------------------------------------------------- | -------------------------------- | ---- |
| 1   | Book of Storyteller Secrets                   | suplemento   | 1996 | White Wolf Publishing; La Factoría de Ideas (Libro de los secretos del narrador)              | vtda-book-of-storyteller-secrets |      |
| 2   | Constantinople by Night                       | ambientación | 1996 | White Wolf Publishing                                                                         | vtda-constantinople-by-night     |      |
| 3   | Vampire: The Dark Ages                        | básico       | 1996 | White Wolf Publishing; La Factoría de Ideas (Vampiro: Edad Oscura)                            | vtda-vampire-the-dark-ages       |      |
| 4   | Vampire: The Dark Ages Storyteller Screen     | suplemento   | 1996 | White Wolf Publishing                                                                         | vtda-storyteller-screen          |      |
| 5   | Clanbook: Cappadocian                         | suplemento   | 1997 | White Wolf Publishing; La Factoría de Ideas (El libro del clan Capadocio)                     | vtda-clanbook-cappadocian        |      |
| 6   | Clash of Wills                                | aventura     | 1997 | White Wolf Publishing; La Factoría de Ideas (Choque de voluntades)                            | vtda-clash-of-wills              |      |
| 7   | Libellus Sanguinis I: Masters of the State    | suplemento   | 1997 | White Wolf Publishing; La Factoría de Ideas (Libellus Sanguinis I: Señores del lugar)         | vtda-libellus-sanguinis-1        |      |
| 8   | Liege, Lord and Lackey                        | suplemento   | 1997 | White Wolf Publishing; La Factoría de Ideas (Señor y vasallo)                                 | vtda-liege-lord-and-lackey       |      |
| 9   | Three Pillars                                 | suplemento   | 1997 | White Wolf Publishing; La Factoría de Ideas (Tres pilares)                                    | vtda-three-pillars               |      |
| 10  | Transylvania by Night                         | ambientación | 1997 | White Wolf Publishing                                                                         | vtda-transylvania-by-night       |      |
| 11  | Vampire: The Dark Ages Companion              | suplemento   | 1997 | White Wolf Publishing; La Factoría de Ideas (Vampiro: Edad Oscura Companion)                  | vtda-dark-ages-companion         |      |
| 12  | Clanbook: Baali                               | suplemento   | 1998 | White Wolf Publishing; La Factoría de Ideas (Libro del clan Baali)                            | vtda-clanbook-baali              |      |
| 13  | Libellus Sanguinis II: Keepers of the Word    | suplemento   | 1998 | White Wolf Publishing                                                                         | vtda-libellus-sanguinis-2        |      |
| 14  | Transylvania Chronicles I: Dark Tides Rising  | aventura     | 1998 | White Wolf Publishing; La Factoría de Ideas (Crónicas de Transilvania I: Mareas oscuras)      | vtda-transylvania-chronicles-1   |      |
| 15  | Transylvania Chronicles II: Son of the Dragon | aventura     | 1998 | White Wolf Publishing; La Factoría de Ideas (Crónicas de Transilvania II: El hijo del dragón) | vtda-transylvania-chronicles-2   |      |
| 16  | Cainite Heresy                                | suplemento   | 1999 | White Wolf Publishing; La Factoría de Ideas (La herejía cainita)                              | vtda-cainite-heresy              |      |
| 17  | Clanbook: Salubri                             | suplemento   | 1999 | White Wolf Publishing; La Factoría de Ideas (El libro del clan Salubri)                       | vtda-clanbook-salubri            |      |
| 18  | Fountains of Bright Crimson                   | aventura     | 1999 | White Wolf Publishing; La Factoría de Ideas (Fuentes de brillante carmesí)                    | vtda-fountains-of-bright-crimson |      |
| 19  | Jerusalem by Night                            | ambientación | 1999 | White Wolf Publishing; La Factoría de Ideas (Jerusalén nocturno)                              | vtda-jerusalem-by-night          |      |
| 20  | The Erciyes Fragments                         | suplemento   | 1999 | White Wolf Publishing; La Factoría de Ideas (Los fragmentos de Erciyes)                       | vtda-erciyes-fragments           |      |
| 21  | Wolves of the Sea                             | ambientación | 1999 | White Wolf Publishing; La Factoría de Ideas (Lobos marinos)                                   | vtda-wolves-of-the-sea           |      |
| 22  | House of Tremere                              | ambientación | 2000 | White Wolf Publishing; La Factoría de Ideas (La casa de Tremere)                              | vtda-house-of-tremere            |      |
| 23  | Libellus Sanguinis III: Wolves at the Door    | suplemento   | 2000 | White Wolf Publishing; La Factoría de Ideas (Libellus Sanguinis III: Los lobos de la puerta)  | vtda-libellus-sanguinis-3        |      |
| 24  | The Ashen Knight                              | suplemento   | 2000 | White Wolf Publishing                                                                         | vtda-ashen-knight                |      |
| 25  | The Ashen Thief                               | suplemento   | 2000 | White Wolf Publishing                                                                         | vtda-ashen-thief                 |      |
| 26  | Wind from the East                            | ambientación | 2000 | White Wolf Publishing                                                                         | vtda-wind-from-the-east          |      |
| 27  | Bitter Crusade                                | aventura     | 2001 | White Wolf Publishing; La Factoría de Ideas (La amarga cruzada)                               | vtda-bitter-crusade              |      |
| 28  | Iberia by Night                               | ambientación | 2001 | White Wolf Publishing; La Factoría de Ideas (Iberia nocturna)                                 | vtda-iberia-by-night             |      |
| 29  | Libellus Sanguinis IV: Thieves in the Night   | suplemento   | 2001 | White Wolf Publishing; La Factoría de Ideas (Libellus Sanguinis: Ladrones de la noche)        | vtda-libellus-sanguinis-4        |      |
| 30  | Veil of Night                                 | ambientación | 2001 | White Wolf Publishing; La Factoría de Ideas (El velo de la noche)                             | vtda-veil-of-night               |      |
| 31  | Ashen Cults                                   | suplemento   | 2002 | White Wolf Publishing                                                                         | vtda-ashen-cults                 |      |
| 32  | Under the Black Cross                         | aventura     | 2002 | White Wolf Publishing; La Factoría de Ideas (Bajo la negra cruz)                              | vtda-under-the-black-cross       |      |

#### Libros de Edad Oscura: Vampiro

| #   | Título                                     | Tipo         | Año  | Ediciones                                                                                                                                                                            | Ficha                               | Nota |
| --- | ------------------------------------------ | ------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- | ---- |
| 1   | Dark Ages: Europe                          | ambientación | 2002 | White Wolf Publishing; La Factoría de Ideas (Europa)                                                                                                                                 | dav-dark-ages-europe                |      |
| 2   | Dark Ages: Vampire                         | básico       | 2002 | White Wolf Publishing; La Factoría de Ideas (Edad Oscura: Vampiro); La Factoría de Ideas (Edad Oscura: Vampiro (reimpresión)); La Factoría de Ideas (Edad Oscura: Vampiro (rústica)) | dav-dark-ages-vampire               |      |
| 3   | Dark Ages: Vampire Storytellers Companion  | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Edad Oscura: Libro del Narrador)                                                                                                        | dav-storytellers-companion          |      |
| 4   | Road of Kings                              | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (El camino de los reyes)                                                                                                                 | dav-road-of-kings                   |      |
| 5   | Road of the Beast                          | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (El camino de la bestia)                                                                                                                 | dav-road-of-the-beast               |      |
| 6   | Dark Ages: British Isles                   | ambientación | 2003 | White Wolf Publishing                                                                                                                                                                | dav-british-isles                   |      |
| 7   | Dark Ages: Players Guide to the High Clans | suplemento   | 2003 | White Wolf Publishing                                                                                                                                                                | dav-players-guide-to-the-high-clans |      |
| 8   | Dark Ages: Players Guide to the Low Clans  | suplemento   | 2003 | White Wolf Publishing; La Factoría de Ideas (Guía del jugador de los Bajos Clanes)                                                                                                   | dav-players-guide-to-the-low-clans  |      |
| 9   | Dark Ages: Right of Princes                | suplemento   | 2003 | White Wolf Publishing; La Factoría de Ideas (Derecho de los príncipes)                                                                                                               | dav-right-of-princes                |      |
| 10  | Dark Ages: Spoils of War                   | suplemento   | 2003 | White Wolf Publishing; La Factoría de Ideas (Despojos de guerra)                                                                                                                     | dav-spoils-of-war                   |      |
| 11  | Road of Heaven                             | suplemento   | 2003 | White Wolf Publishing; La Factoría de Ideas (El camino del cielo)                                                                                                                    | dav-road-of-heaven                  |      |
| 12  | Road of Sin                                | suplemento   | 2003 | White Wolf Publishing; La Factoría de Ideas (El camino del pecado)                                                                                                                   | dav-road-of-sin                     |      |
| 13  | Road of Humanity                           | suplemento   | 2004 | White Wolf Publishing                                                                                                                                                                | dav-road-of-humanity                |      |
| 14  | Dark Ages: Devil's Due                     | suplemento   | 2004 | White Wolf Publishing; La Factoría de Ideas (La deuda del diablo)                                                                                                                    | dav-devils-due                      |      |

#### Libros de Edad Victoriana: Vampiro

| #   | Título                                   | Tipo         | Año  | Ediciones                                                                        | Ficha                     | Nota |
| --- | ---------------------------------------- | ------------ | ---- | -------------------------------------------------------------------------------- | ------------------------- | ---- |
| 1   | Victorian Age: Vampire                   | básico       | 2002 | White Wolf Publishing; La Factoría de Ideas (Edad Victoriana: Vampiro)           | vav-victorian-age-vampire |      |
| 2   | Victorian Age: Vampire – London by Night | ambientación | 2002 | White Wolf Publishing; La Factoría de Ideas (Londres nocturno)                   | vav-london-by-night       |      |
| 3   | Victorian Age: Vampire Companion         | suplemento   | 2003 | White Wolf Publishing; La Factoría de Ideas (Edad Victoriana: Vampiro Companion) | vav-companion             |      |

#### Libros de Estirpe de Oriente

| #   | Título                          | Tipo         | Año  | Ediciones                                                                  | Ficha                              | Nota |
| --- | ------------------------------- | ------------ | ---- | -------------------------------------------------------------------------- | ---------------------------------- | ---- |
| 1   | Kindred of the East             | básico       | 1998 | White Wolf Publishing; La Factoría de Ideas (Estirpe de Oriente)           | koe-kindred-of-the-east            |      |
| 2   | Dharma Book: Devil-Tigers       | suplemento   | 1999 | White Wolf Publishing                                                      | koe-dharma-book-devil-tigers       |      |
| 3   | Kindred of the East Companion   | suplemento   | 1999 | White Wolf Publishing; La Factoría de Ideas (Estirpe de Oriente Companion) | koe-companion                      |      |
| 4   | Shadow War                      | suplemento   | 1999 | White Wolf Publishing                                                      | koe-shadow-war                     |      |
| 5   | The 1000 Hells                  | suplemento   | 1999 | White Wolf Publishing                                                      | koe-the-1000-hells                 |      |
| 6   | Dharma Book: Bone Flowers       | suplemento   | 2000 | White Wolf Publishing                                                      | koe-dharma-book-bone-flowers       |      |
| 7   | Half-Damned: Dhampyr            | suplemento   | 2000 | White Wolf Publishing                                                      | koe-half-damned-dhampyr            |      |
| 8   | World of Darkness: Blood & Silk | ambientación | 2000 | White Wolf Publishing; La Factoría de Ideas (Sangre y seda)                | koe-blood-and-silk                 |      |
| 9   | Dharma Book: Thousand Whispers  | suplemento   | 2001 | White Wolf Publishing                                                      | koe-dharma-book-thousand-whispers  |      |
| 10  | Dharma Book: Thrashing Dragons  | suplemento   | 2001 | White Wolf Publishing                                                      | koe-dharma-book-thrashing-dragons  |      |
| 11  | Killing Streets                 | suplemento   | 2001 | White Wolf Publishing                                                      | koe-killing-streets                |      |
| 12  | Dharma Book: Resplendent Cranes | suplemento   | 2002 | White Wolf Publishing                                                      | koe-dharma-book-resplendent-cranes |      |
| 13  | Heresies of the Way             | suplemento   | 2002 | White Wolf Publishing                                                      | koe-heresies-of-the-way            |      |
| 14  | San Francisco by Night          | ambientación | 2002 | White Wolf Publishing; La Factoría de Ideas (San Francisco nocturno)       | koe-san-francisco-by-night         |      |
| 15  | Sunset Empires                  | ambientación | 2002 | White Wolf Publishing                                                      | koe-sunset-empires                 |      |

### Mundo de Tinieblas

Oleada 4 (2026-12-24). El nuevo Mundo de Tinieblas de 2004, base de Vampiro: El Réquiem y de los demás juegos de esa línea. De momento solo el libro de reglas (wiki de White Wolf y DriveThruRPG), con la edición de La Factoría de Ideas (ficha de Casa del Libro, que le pone el año 2000, imposible: va sin fecha). Sus suplementos genéricos están más abajo, con Chronicles of Darkness. Segunda parte: Vampiro: El Réquiem (2004-2012), en familia propia, con 47 libros de la línea (wiki de White Wolf y DriveThruRPG) y seis de La Factoría de Ideas en castellano (Casa del Libro; el básico, de la Wikipedia en español). Fuera: Prince of the City y Dark Influences (juegos de tablero), lo de El Teatro de la Mente (Mind's Eye Theatre y City in the Sand), lotes, PDF sueltos de la línea y las novelas, también las de La Factoría (Vicio y virtud, Líneas de sangre de 2010). «Mundo de Tinieblas (suplemento para Vampiro)», de 2007, queda pendiente: no sé qué libro es. Tercera parte: la segunda edición de El Réquiem (Onyx Path, 2013-2020), sin castellano, con ocho libros (wiki de White Wolf y DriveThruRPG). Fuera: Dark Eras y Dark Eras Companion (están en Chronicles of Darkness), sus capítulos sueltos en PDF, las cartas de condiciones, el póster y la ficción. Chronicles of Darkness (2015-2024), la revisión del Mundo de Tinieblas de 2004 de Onyx Path, sin edición en castellano: el básico, Dark Eras, Hurt Locker y la Contagion Chronicle. Los libros generales de la línea de 2004 (2004-2013) se añaden a su sistema, con Antagonistas e Historias de fantasmas de La Factoría; Historias de fantasmas va con Ghost Stories por el título, aunque el wiki la enlaza con Mysterious Places. Fuera: Mind's Eye Theatre, Monte Cook's World of Darkness (otro juego), ficción, cartas, fondos, hojas, lotes, los PDF de inicio gratuitos (A Night With Jack, el kit de SAS) y los de broma del 1 de abril. Hombre Lobo: Los Desposeídos, en familia propia: la primera edición (2005-2011), 20 libros con cuatro de La Factoría de Ideas, que lo tituló Hombre Lobo: El Exilio (lista de ediciones internacionales del wiki de White Wolf y Casa del Libro), y la segunda (Onyx Path, 2015-2019), sin castellano. Los libros compartidos con otras líneas (Chicago, Shadows of the UK, Skinchangers, Book of Spirits, Changing Breeds…) están en los libros generales del Mundo de Tinieblas, y Spirit Slayers, compartido con Hunter: The Vigil, aquí. Fuera: chapas, camisetas, pósteres, cartas, capítulos sueltos de Dark Eras y del Chronicler's Guide, lotes, la guía de traducción y la ficción. Mago: El Despertar, en familia propia: la primera edición (2005-2012), 30 libros con el básico de La Factoría de Ideas (Casa del Libro), y la segunda (Onyx Path, 2016-2023), sin castellano. Witch Finders va con Hunter: The Vigil. Fuera: Gloria Mundi (introducción gratuita), la guía de traducción, cartas, capítulos sueltos de Dark Eras y del Chronicler's Guide, lotes y la ficción. Promethean: The Created, en familia propia: la primera edición (2006-2008), siete libros, y la segunda (Onyx Path, 2016-2018), dos, sin castellano. Fuera: Virtue and Power (introducción gratuita), cartas, capítulos sueltos, lotes y ficción. Changeling: The Lost, en familia propia: la primera edición (2007-2012), 14 libros, y la segunda (Onyx Path, 2019-2024), seis, sin castellano. Fuera: el Quickstart gratuito, cartas, capítulos sueltos, lotes y ficción. Hunter: The Vigil, en familia propia: la primera edición (2008-2017), 14 libros (Mortal Remains y Tooth and Nail ya de Onyx Path), con Witch Finders, compartido con Mage: The Awakening; Spirit Slayers está en Werewolf: The Forsaken. La segunda edición (Onyx Path, 2022-2023), cuatro. Sin castellano. Fuera: los Quickstart gratuitos, pósteres, capítulos sueltos, lotes y ficción. Geist: The Sin-Eaters, en familia propia: la primera edición (2009), el básico y tres aventuras SAS, y la segunda (Onyx Path, 2020-2021), cuatro libros. Sin castellano. Fuera: el Quickstart gratuito, capítulos sueltos, lotes y ficción. Mummy: The Curse, en familia propia: la primera edición (Onyx Path, 2013-2017), 11 libros, y la segunda (2021), el básico y la pantalla. Sin castellano. Fuera: Lore of the Deceived (gratis), los PDF que parten el básico en dos, la caja virtual, la recopilación de la Avarice Chronicle, lotes y ficción. Demon: The Descent, Beast: The Primordial y Deviant: The Renegades, los juegos de Onyx Path para las Crónicas de Tinieblas, cada uno en familia propia y sin castellano: Demon (2014-2018), ocho libros; Beast (2016-2018), seis; Deviant (2021-2024), cuatro. Fuera: el Quickstart gratuito de Demon, The Demon Seed Collection (recopilación), los tokens de Deviant, capítulos sueltos, lotes y ficción.

#### Sistemas del Mundo de Tinieblas

| #   | Sistema                                 | Editoriales                                                       | Año  | Deriva de                 | Ficha                     | Nota                                                            |
| --- | --------------------------------------- | ----------------------------------------------------------------- | ---- | ------------------------- | ------------------------- | --------------------------------------------------------------- |
| 1   | Mundo de Tinieblas (2004)               | White Wolf Publishing, La Factoría de Ideas, Onyx Path Publishing | 2004 | —                         | world-of-darkness-2004    | La Factoría de Ideas en castellano.                             |
| 2   | Vampiro: El Réquiem                     | White Wolf Publishing, La Factoría de Ideas                       | 2004 | world-of-darkness-2004    | vampire-the-requiem-1e    | Familia propia; La Factoría de Ideas en castellano (2004-2006). |
| 3   | Vampiro: El Réquiem segunda edición     | Onyx Path Publishing                                              | 2013 | vampire-the-requiem-1e    | vampire-the-requiem-2e    | Sin edición en castellano.                                      |
| 4   | Chronicles of Darkness                  | Onyx Path Publishing                                              | 2015 | world-of-darkness-2004    | chronicles-of-darkness    | Sin edición en castellano.                                      |
| 5   | Hombre Lobo: El Exilio                  | White Wolf Publishing, La Factoría de Ideas                       | 2005 | world-of-darkness-2004    | werewolf-the-forsaken-1e  | La Factoría de Ideas en castellano (Hombre Lobo: El Exilio).    |
| 6   | Werewolf: The Forsaken segunda edición  | Onyx Path Publishing                                              | 2015 | werewolf-the-forsaken-1e  | werewolf-the-forsaken-2e  | Sin edición en castellano.                                      |
| 7   | Mago: El Despertar                      | White Wolf Publishing, La Factoría de Ideas                       | 2005 | world-of-darkness-2004    | mage-the-awakening-1e     | La Factoría de Ideas en castellano (solo el básico).            |
| 8   | Mage: The Awakening segunda edición     | Onyx Path Publishing                                              | 2016 | mage-the-awakening-1e     | mage-the-awakening-2e     | Sin edición en castellano.                                      |
| 9   | Promethean: The Created                 | White Wolf Publishing                                             | 2006 | world-of-darkness-2004    | promethean-the-created-1e | Sin edición en castellano.                                      |
| 10  | Promethean: The Created segunda edición | Onyx Path Publishing                                              | 2016 | promethean-the-created-1e | promethean-the-created-2e | Sin edición en castellano.                                      |
| 11  | Changeling: The Lost                    | White Wolf Publishing                                             | 2007 | world-of-darkness-2004    | changeling-the-lost-1e    | Sin edición en castellano.                                      |
| 12  | Changeling: The Lost segunda edición    | Onyx Path Publishing                                              | 2019 | changeling-the-lost-1e    | changeling-the-lost-2e    | Sin edición en castellano.                                      |
| 13  | Hunter: The Vigil                       | White Wolf Publishing, Onyx Path Publishing                       | 2008 | world-of-darkness-2004    | hunter-the-vigil-1e       | Sin edición en castellano.                                      |
| 14  | Hunter: The Vigil segunda edición       | Onyx Path Publishing                                              | 2022 | hunter-the-vigil-1e       | hunter-the-vigil-2e       | Sin edición en castellano.                                      |
| 15  | Geist: The Sin-Eaters                   | White Wolf Publishing                                             | 2009 | world-of-darkness-2004    | geist-the-sin-eaters-1e   | Sin edición en castellano.                                      |
| 16  | Geist: The Sin-Eaters segunda edición   | Onyx Path Publishing                                              | 2020 | geist-the-sin-eaters-1e   | geist-the-sin-eaters-2e   | Sin edición en castellano.                                      |
| 17  | Mummy: The Curse                        | Onyx Path Publishing                                              | 2013 | world-of-darkness-2004    | mummy-the-curse-1e        | Sin edición en castellano.                                      |
| 18  | Mummy: The Curse segunda edición        | Onyx Path Publishing                                              | 2021 | mummy-the-curse-1e        | mummy-the-curse-2e        | Sin edición en castellano.                                      |
| 19  | Demon: The Descent                      | Onyx Path Publishing                                              | 2014 | chronicles-of-darkness    | demon-the-descent         | Sin edición en castellano.                                      |
| 20  | Beast: The Primordial                   | Onyx Path Publishing                                              | 2016 | chronicles-of-darkness    | beast-the-primordial      | Sin edición en castellano.                                      |
| 21  | Deviant: The Renegades                  | Onyx Path Publishing                                              | 2021 | chronicles-of-darkness    | deviant-the-renegades     | Sin edición en castellano.                                      |

#### Libros del Mundo de Tinieblas (2004)

| #   | Título                               | Tipo       | Año  | Ediciones                                                                                               | Ficha                            | Nota |
| --- | ------------------------------------ | ---------- | ---- | ------------------------------------------------------------------------------------------------------- | -------------------------------- | ---- |
| 1   | The World of Darkness                | básico     | 2004 | White Wolf Publishing; La Factoría de Ideas (Mundo de Tinieblas: Libro de reglas del sistema narrativo) | wod-world-of-darkness-rulebook   |      |
| 2   | World of Darkness: Antagonists       | suplemento | 2004 | White Wolf Publishing; La Factoría de Ideas (Antagonistas)                                              | wod-antagonists                  |      |
| 3   | World of Darkness: Ghost Stories     | suplemento | 2004 | White Wolf Publishing; La Factoría de Ideas (Historias de fantasmas)                                    | wod-ghost-stories                |      |
| 4   | World of Darkness: Chicago           | suplemento | 2005 | White Wolf Publishing                                                                                   | wod-chicago                      |      |
| 5   | World of Darkness: Mysterious Places | suplemento | 2005 | White Wolf Publishing                                                                                   | wod-mysterious-places            |      |
| 6   | Shadows of Mexico                    | suplemento | 2006 | White Wolf Publishing                                                                                   | wod-shadows-of-mexico            |      |
| 7   | Shadows of the UK                    | suplemento | 2006 | White Wolf Publishing                                                                                   | wod-shadows-of-the-uk            |      |
| 8   | Skinchangers                         | suplemento | 2006 | White Wolf Publishing                                                                                   | wod-skinchangers                 |      |
| 9   | Tales from the 13th Precinct         | suplemento | 2006 | White Wolf Publishing                                                                                   | wod-tales-from-the-13th-precinct |      |
| 10  | World of Darkness Storyteller Screen | suplemento | 2006 | White Wolf Publishing                                                                                   | wod-storyteller-screen           |      |
| 11  | World of Darkness: Armory            | suplemento | 2006 | White Wolf Publishing                                                                                   | wod-armory                       |      |
| 12  | World of Darkness: Second Sight      | suplemento | 2006 | White Wolf Publishing                                                                                   | wod-second-sight                 |      |
| 13  | Chicago Workings                     | aventura   | 2007 | White Wolf Publishing                                                                                   | wod-chicago-workings             |      |
| 14  | World of Darkness: Asylum            | suplemento | 2007 | White Wolf Publishing                                                                                   | wod-asylum                       |      |
| 15  | World of Darkness: Book of Spirits   | suplemento | 2007 | White Wolf Publishing                                                                                   | wod-book-of-spirits              |      |
| 16  | World of Darkness: Changing Breeds   | suplemento | 2007 | White Wolf Publishing                                                                                   | wod-changing-breeds              |      |
| 17  | World of Darkness: Reliquary         | suplemento | 2007 | White Wolf Publishing                                                                                   | wod-reliquary                    |      |
| 18  | World of Darkness: Urban Legends     | suplemento | 2007 | White Wolf Publishing                                                                                   | wod-urban-legends                |      |
| 19  | Ruins of Ur                          | aventura   | 2008 | White Wolf Publishing                                                                                   | wod-ruins-of-ur                  |      |
| 20  | The Harvesters                       | aventura   | 2008 | White Wolf Publishing                                                                                   | wod-the-harvesters               |      |
| 21  | The New Kid                          | aventura   | 2008 | White Wolf Publishing                                                                                   | wod-the-new-kid                  |      |
| 22  | World of Darkness: Dogs of War       | suplemento | 2008 | White Wolf Publishing                                                                                   | wod-dogs-of-war                  |      |
| 23  | World of Darkness: Innocents         | suplemento | 2008 | White Wolf Publishing                                                                                   | wod-innocents                    |      |
| 24  | World of Darkness: Midnight Roads    | suplemento | 2008 | White Wolf Publishing                                                                                   | wod-midnight-roads               |      |
| 25  | World of Darkness: Armory Reloaded   | suplemento | 2009 | White Wolf Publishing                                                                                   | wod-armory-reloaded              |      |
| 26  | World of Darkness: Book of the Dead  | suplemento | 2009 | White Wolf Publishing                                                                                   | wod-book-of-the-dead             |      |
| 27  | World of Darkness: Immortals         | suplemento | 2009 | White Wolf Publishing                                                                                   | wod-immortals                    |      |
| 28  | World of Darkness: Inferno           | suplemento | 2009 | White Wolf Publishing                                                                                   | wod-inferno                      |      |
| 29  | World of Darkness: Slasher           | suplemento | 2009 | White Wolf Publishing                                                                                   | wod-slasher                      |      |
| 30  | Fallen is Babylon                    | aventura   | 2010 | White Wolf Publishing                                                                                   | wod-fallen-is-babylon            |      |
| 31  | World of Darkness: Mirrors           | suplemento | 2010 | White Wolf Publishing                                                                                   | wod-mirrors                      |      |
| 32  | Glimpses of the Unknown              | suplemento | 2011 | White Wolf Publishing                                                                                   | wod-glimpses-of-the-unknown      |      |
| 33  | Mirrors: Bleeding Edge               | suplemento | 2011 | White Wolf Publishing                                                                                   | wod-mirrors-bleeding-edge        |      |
| 34  | Mirrors: The Infinite Macabre        | suplemento | 2011 | White Wolf Publishing                                                                                   | wod-mirrors-the-infinite-macabre |      |
| 35  | Nightmare on Hill Manor              | inicio     | 2011 | White Wolf Publishing                                                                                   | wod-nightmare-on-hill-manor      |      |
| 36  | Falling Scales: Chapter One          | aventura   | 2012 | White Wolf Publishing                                                                                   | wod-falling-scales-1             |      |
| 37  | Falling Scales: Chapter Two          | aventura   | 2012 | White Wolf Publishing                                                                                   | wod-falling-scales-2             |      |
| 38  | The God-Machine Chronicle            | suplemento | 2013 | Onyx Path Publishing                                                                                    | wod-the-god-machine-chronicle    |      |

#### Libros de Vampiro: El Réquiem

| #   | Título                                             | Tipo         | Año  | Ediciones                                                                                 | Ficha                              | Nota |
| --- | -------------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------------------- | ---------------------------------- | ---- |
| 1   | Coteries                                           | suplemento   | 2004 | White Wolf Publishing; La Factoría de Ideas (Vástagos)                                    | vtr-coteries                       |      |
| 2   | Danse de la Mort                                   | inicio       | 2004 | White Wolf Publishing                                                                     | vtr-danse-de-la-mort               |      |
| 3   | Nomads                                             | suplemento   | 2004 | White Wolf Publishing; La Factoría de Ideas (Nómadas)                                     | vtr-nomads                         |      |
| 4   | Rites of the Dragon                                | suplemento   | 2004 | White Wolf Publishing                                                                     | vtr-rites-of-the-dragon            |      |
| 5   | Vampire: The Requiem                               | básico       | 2004 | White Wolf Publishing; La Factoría de Ideas (Vampiro: El Réquiem)                         | vtr-vampire-the-requiem            |      |
| 6   | Vampire: The Requiem Storytellers Screen           | suplemento   | 2004 | White Wolf Publishing; La Factoría de Ideas (Vampiro: El Réquiem – Pantalla del Narrador) | vtr-storytellers-screen            |      |
| 7   | Bloodlines: The Hidden                             | suplemento   | 2005 | White Wolf Publishing; La Factoría de Ideas (Líneas de sangre: Los Ocultos)               | vtr-bloodlines-the-hidden          |      |
| 8   | City of the Damned: New Orleans                    | ambientación | 2005 | White Wolf Publishing                                                                     | vtr-city-of-the-damned-new-orleans |      |
| 9   | Ghouls                                             | suplemento   | 2005 | White Wolf Publishing; La Factoría de Ideas (Ghouls)                                      | vtr-ghouls                         |      |
| 10  | Invictus                                           | suplemento   | 2005 | White Wolf Publishing                                                                     | vtr-invictus                       |      |
| 11  | Lancea Sanctum                                     | suplemento   | 2005 | White Wolf Publishing                                                                     | vtr-lancea-sanctum                 |      |
| 12  | Ordo Dracul                                        | suplemento   | 2005 | White Wolf Publishing                                                                     | vtr-ordo-dracul                    |      |
| 13  | VII                                                | suplemento   | 2005 | White Wolf Publishing                                                                     | vtr-vii                            |      |
| 14  | Bloodlines: The Legendary                          | suplemento   | 2006 | White Wolf Publishing                                                                     | vtr-bloodlines-the-legendary       |      |
| 15  | Carthians                                          | suplemento   | 2006 | White Wolf Publishing                                                                     | vtr-carthians                      |      |
| 16  | Circle of the Crone                                | suplemento   | 2006 | White Wolf Publishing                                                                     | vtr-circle-of-the-crone            |      |
| 17  | Mythologies                                        | suplemento   | 2006 | White Wolf Publishing                                                                     | vtr-mythologies                    |      |
| 18  | Requiem Chronicler's Guide                         | suplemento   | 2006 | White Wolf Publishing                                                                     | vtr-requiem-chroniclers-guide      |      |
| 19  | Belial's Brood                                     | suplemento   | 2007 | White Wolf Publishing                                                                     | vtr-belials-brood                  |      |
| 20  | Blood Red + Ash Gray                               | aventura     | 2007 | White Wolf Publishing                                                                     | vtr-blood-red-ash-gray             |      |
| 21  | Bloodlines: The Chosen                             | suplemento   | 2007 | White Wolf Publishing                                                                     | vtr-bloodlines-the-chosen          |      |
| 22  | Damnation City                                     | suplemento   | 2007 | White Wolf Publishing                                                                     | vtr-damnation-city                 |      |
| 23  | Requiem for Rome                                   | ambientación | 2007 | White Wolf Publishing                                                                     | vtr-requiem-for-rome               |      |
| 24  | Scenes of Frenzy                                   | aventura     | 2007 | White Wolf Publishing                                                                     | vtr-scenes-of-frenzy               |      |
| 25  | The Blood: The Player's Guide to the Requiem       | suplemento   | 2007 | White Wolf Publishing                                                                     | vtr-the-blood                      |      |
| 26  | The Resurrectionists                               | aventura     | 2007 | White Wolf Publishing                                                                     | vtr-the-resurrectionists           |      |
| 27  | Criminal Intent                                    | aventura     | 2008 | White Wolf Publishing                                                                     | vtr-criminal-intent                |      |
| 28  | Fall of the Camarilla                              | aventura     | 2008 | White Wolf Publishing                                                                     | vtr-fall-of-the-camarilla          |      |
| 29  | Kiss of the Succubus: Daeva                        | suplemento   | 2008 | White Wolf Publishing                                                                     | vtr-daeva                          |      |
| 30  | Lords Over the Damned: Ventrue                     | suplemento   | 2008 | White Wolf Publishing                                                                     | vtr-ventrue                        |      |
| 31  | Savage and Macabre: Gangrel                        | suplemento   | 2008 | White Wolf Publishing                                                                     | vtr-gangrel                        |      |
| 32  | Ancient Bloodlines                                 | suplemento   | 2009 | White Wolf Publishing                                                                     | vtr-ancient-bloodlines             |      |
| 33  | Ancient Mysteries                                  | suplemento   | 2009 | White Wolf Publishing                                                                     | vtr-ancient-mysteries              |      |
| 34  | New Wave Requiem                                   | ambientación | 2009 | White Wolf Publishing                                                                     | vtr-new-wave-requiem               |      |
| 35  | Night Horrors: Immortal Sinners                    | suplemento   | 2009 | White Wolf Publishing                                                                     | vtr-night-horrors-immortal-sinners |      |
| 36  | Night Horrors: Wicked Dead                         | suplemento   | 2009 | White Wolf Publishing                                                                     | vtr-night-horrors-wicked-dead      |      |
| 37  | Ready-Made Player Characters: The Slaughterhouse V | otro         | 2009 | White Wolf Publishing                                                                     | vtr-the-slaughterhouse-v           |      |
| 38  | Shadows in the Dark: Mekhet                        | suplemento   | 2009 | White Wolf Publishing                                                                     | vtr-mekhet                         |      |
| 39  | The Beast That Haunts the Blood: Nosferatu         | suplemento   | 2009 | White Wolf Publishing                                                                     | vtr-nosferatu                      |      |
| 40  | The Testament of Longinus                          | suplemento   | 2009 | White Wolf Publishing                                                                     | vtr-the-testament-of-longinus      |      |
| 41  | Invite Only                                        | suplemento   | 2010 | White Wolf Publishing                                                                     | vtr-invite-only                    |      |
| 42  | The Hungry Streets                                 | aventura     | 2010 | White Wolf Publishing                                                                     | vtr-the-hungry-streets             |      |
| 43  | Into the Void                                      | aventura     | 2011 | White Wolf Publishing                                                                     | vtr-into-the-void                  |      |
| 44  | Scenes of the Embrace                              | aventura     | 2011 | White Wolf Publishing                                                                     | vtr-scenes-of-the-embrace          |      |
| 45  | Strange, Dead Love                                 | suplemento   | 2011 | White Wolf Publishing                                                                     | vtr-strange-dead-love              |      |
| 46  | The Danse Macabre                                  | suplemento   | 2011 | White Wolf Publishing                                                                     | vtr-the-danse-macabre              |      |
| 47  | Blood Sorcery: Sacraments & Blasphemies            | suplemento   | 2012 | White Wolf Publishing                                                                     | vtr-blood-sorcery                  |      |

#### Libros de Vampiro: El Réquiem segunda edición

| #   | Título                                                | Tipo       | Año  | Ediciones            | Ficha                            | Nota |
| --- | ----------------------------------------------------- | ---------- | ---- | -------------------- | -------------------------------- | ---- |
| 1   | Vampire: The Requiem 2nd Edition                      | básico     | 2013 | Onyx Path Publishing | vtr2-vampire-the-requiem         |      |
| 2   | Vampire: The Requiem 2nd Edition Storyteller's Screen | suplemento | 2014 | Onyx Path Publishing | vtr2-storytellers-screen         |      |
| 3   | Reap the Whirlwind Revised                            | inicio     | 2016 | Onyx Path Publishing | vtr2-reap-the-whirlwind          |      |
| 4   | Secrets of the Covenants                              | suplemento | 2016 | Onyx Path Publishing | vtr2-secrets-of-the-covenants    |      |
| 5   | Half Damned                                           | suplemento | 2017 | Onyx Path Publishing | vtr2-half-damned                 |      |
| 6   | Thousand Years of Night                               | suplemento | 2017 | Onyx Path Publishing | vtr2-thousand-years-of-night     |      |
| 7   | Guide to the Night                                    | suplemento | 2018 | Onyx Path Publishing | vtr2-guide-to-the-night          |      |
| 8   | Night Horrors: Spilled Blood                          | suplemento | 2020 | Onyx Path Publishing | vtr2-night-horrors-spilled-blood |      |

#### Libros de Chronicles of Darkness

| #   | Título                                                 | Tipo       | Año  | Ediciones            | Ficha                                        | Nota |
| --- | ------------------------------------------------------ | ---------- | ---- | -------------------- | -------------------------------------------- | ---- |
| 1   | Chronicles of Darkness                                 | básico     | 2015 | Onyx Path Publishing | cod-chronicles-of-darkness                   |      |
| 2   | Chronicles of Darkness: Dark Eras                      | suplemento | 2016 | Onyx Path Publishing | cod-dark-eras                                |      |
| 3   | Chronicles of Darkness: Dark Eras Storyteller's Screen | suplemento | 2016 | Onyx Path Publishing | cod-dark-eras-screen                         |      |
| 4   | Chronicles of Darkness: Hurt Locker                    | suplemento | 2016 | Onyx Path Publishing | cod-hurt-locker                              |      |
| 5   | Dark Eras Companion                                    | suplemento | 2017 | Onyx Path Publishing | cod-dark-eras-companion                      |      |
| 6   | Chronicles of Darkness: Dark Eras 2                    | suplemento | 2020 | Onyx Path Publishing | cod-dark-eras-2                              |      |
| 7   | Chronicles of Darkness: The Contagion Chronicle        | suplemento | 2020 | Onyx Path Publishing | cod-the-contagion-chronicle                  |      |
| 8   | Player's Guide to the Contagion Chronicle              | suplemento | 2021 | Onyx Path Publishing | cod-players-guide-to-the-contagion-chronicle |      |
| 9   | The Contagion Chronicle Storyteller Screen             | suplemento | 2021 | Onyx Path Publishing | cod-contagion-chronicle-screen               |      |
| 10  | Time is Come Round: The Contagion Chronicle Jumpstart  | inicio     | 2021 | Onyx Path Publishing | cod-time-is-come-round                       |      |
| 11  | The Contagion Chronicle: Global Outbreaks              | suplemento | 2023 | Onyx Path Publishing | cod-contagion-global-outbreaks               |      |
| 12  | The Contagion Chronicle: Ready-Made Characters         | suplemento | 2024 | Onyx Path Publishing | cod-contagion-ready-made-characters          |      |

#### Libros de Hombre Lobo: El Exilio

| #   | Título                                    | Tipo         | Año  | Ediciones                                                                                   | Ficha                          | Nota |
| --- | ----------------------------------------- | ------------ | ---- | ------------------------------------------------------------------------------------------- | ------------------------------ | ---- |
| 1   | Blood of the Wolf                         | suplemento   | 2005 | White Wolf Publishing; La Factoría de Ideas (Sangre del lobo)                               | wtf-blood-of-the-wolf          |      |
| 2   | Hunting Ground: The Rockies               | ambientación | 2005 | White Wolf Publishing; La Factoría de Ideas (Territorio de caza: Las Rocosas)               | wtf-hunting-ground-the-rockies |      |
| 3   | Lodges: The Faithful                      | suplemento   | 2005 | White Wolf Publishing                                                                       | wtf-lodges-the-faithful        |      |
| 4   | Lore of the Forsaken                      | suplemento   | 2005 | White Wolf Publishing                                                                       | wtf-lore-of-the-forsaken       |      |
| 5   | Predators                                 | suplemento   | 2005 | White Wolf Publishing                                                                       | wtf-predators                  |      |
| 6   | Werewolf: The Forsaken                    | básico       | 2005 | White Wolf Publishing; La Factoría de Ideas (Hombre Lobo: El Exilio)                        | wtf-werewolf-the-forsaken      |      |
| 7   | Werewolf: The Forsaken Storyteller Screen | suplemento   | 2005 | White Wolf Publishing; La Factoría de Ideas (Hombre Lobo: El Exilio: pantalla del Narrador) | wtf-storyteller-screen         |      |
| 8   | Blasphemies                               | suplemento   | 2006 | White Wolf Publishing                                                                       | wtf-blasphemies                |      |
| 9   | Lodges: The Splintered                    | suplemento   | 2006 | White Wolf Publishing                                                                       | wtf-lodges-the-splintered      |      |
| 10  | Territories                               | suplemento   | 2006 | White Wolf Publishing                                                                       | wtf-territories                |      |
| 11  | The Pure                                  | suplemento   | 2006 | White Wolf Publishing                                                                       | wtf-the-pure                   |      |
| 12  | Parlor Games                              | aventura     | 2007 | White Wolf Publishing                                                                       | wtf-parlor-games               |      |
| 13  | The Rage: Forsaken Player's Guide         | suplemento   | 2007 | White Wolf Publishing                                                                       | wtf-the-rage                   |      |
| 14  | The War Against the Pure                  | suplemento   | 2007 | White Wolf Publishing                                                                       | wtf-the-war-against-the-pure   |      |
| 15  | Tribes of the Moon                        | suplemento   | 2008 | White Wolf Publishing                                                                       | wtf-tribes-of-the-moon         |      |
| 16  | Night Horrors: Wolfsbane                  | suplemento   | 2009 | White Wolf Publishing                                                                       | wtf-night-horrors-wolfsbane    |      |
| 17  | Spirit Slayers                            | suplemento   | 2009 | White Wolf Publishing                                                                       | wtf-spirit-slayers             |      |
| 18  | Coyote Falls                              | aventura     | 2010 | White Wolf Publishing                                                                       | wtf-coyote-falls               |      |
| 19  | Signs of the Moon                         | suplemento   | 2010 | White Wolf Publishing                                                                       | wtf-signs-of-the-moon          |      |
| 20  | Forsaken Chronicler's Guide               | suplemento   | 2011 | White Wolf Publishing                                                                       | wtf-forsaken-chroniclers-guide |      |

#### Libros de Werewolf: The Forsaken segunda edición

| #   | Título                             | Tipo       | Año  | Ediciones            | Ficha                                  | Nota |
| --- | ---------------------------------- | ---------- | ---- | -------------------- | -------------------------------------- | ---- |
| 1   | Werewolf: The Forsaken 2nd Edition | básico     | 2015 | Onyx Path Publishing | wtf2-werewolf-the-forsaken             |      |
| 2   | The Pack                           | suplemento | 2016 | Onyx Path Publishing | wtf2-the-pack                          |      |
| 3   | Night Horrors: Shunned by the Moon | suplemento | 2019 | Onyx Path Publishing | wtf2-night-horrors-shunned-by-the-moon |      |

#### Libros de Mago: El Despertar

| #   | Título                                 | Tipo         | Año  | Ediciones                                                        | Ficha                            | Nota |
| --- | -------------------------------------- | ------------ | ---- | ---------------------------------------------------------------- | -------------------------------- | ---- |
| 1   | Boston Unveiled                        | ambientación | 2005 | White Wolf Publishing                                            | maw-boston-unveiled              |      |
| 2   | Mage: The Awakening                    | básico       | 2005 | White Wolf Publishing; La Factoría de Ideas (Mago: El Despertar) | maw-mage-the-awakening           |      |
| 3   | Mage: The Awakening Storyteller Screen | suplemento   | 2005 | White Wolf Publishing                                            | maw-storytellers-screen          |      |
| 4   | Sanctum and Sigil                      | suplemento   | 2005 | White Wolf Publishing                                            | maw-sanctum-and-sigil            |      |
| 5   | Guardians of the Veil                  | suplemento   | 2006 | White Wolf Publishing                                            | maw-guardians-of-the-veil        |      |
| 6   | Legacies: The Sublime                  | suplemento   | 2006 | White Wolf Publishing                                            | maw-legacies-the-sublime         |      |
| 7   | Reign of the Exarchs                   | suplemento   | 2006 | White Wolf Publishing                                            | maw-reign-of-the-exarchs         |      |
| 8   | Secrets of the Ruined Temple           | suplemento   | 2006 | White Wolf Publishing                                            | maw-secrets-of-the-ruined-temple |      |
| 9   | Tome of the Mysteries                  | suplemento   | 2006 | White Wolf Publishing                                            | maw-tome-of-the-mysteries        |      |
| 10  | Tome of the Watchtowers                | suplemento   | 2006 | White Wolf Publishing                                            | maw-tome-of-the-watchtowers      |      |
| 11  | Astral Realms                          | suplemento   | 2007 | White Wolf Publishing                                            | maw-astral-realms                |      |
| 12  | Intruders: Encounters With the Abyss   | suplemento   | 2007 | White Wolf Publishing                                            | maw-intruders                    |      |
| 13  | Legacies: The Ancient                  | suplemento   | 2007 | White Wolf Publishing                                            | maw-legacies-the-ancient         |      |
| 14  | Magical Traditions                     | suplemento   | 2007 | White Wolf Publishing                                            | maw-magical-traditions           |      |
| 15  | The Adamantine Arrow                   | suplemento   | 2007 | White Wolf Publishing                                            | maw-the-adamantine-arrow         |      |
| 16  | The Free Council                       | suplemento   | 2007 | White Wolf Publishing                                            | maw-the-free-council             |      |
| 17  | The Mysterium                          | suplemento   | 2007 | White Wolf Publishing                                            | maw-the-mysterium                |      |
| 18  | Banishers                              | suplemento   | 2008 | White Wolf Publishing                                            | maw-banishers                    |      |
| 19  | Grimoire of Grimoires                  | suplemento   | 2008 | White Wolf Publishing                                            | maw-grimoire-of-grimoires        |      |
| 20  | Keys to the Supernal Tarot             | suplemento   | 2008 | White Wolf Publishing                                            | maw-keys-to-the-supernal-tarot   |      |
| 21  | Lines of Power                         | aventura     | 2008 | White Wolf Publishing                                            | maw-lines-of-power               |      |
| 22  | The Silver Ladder                      | suplemento   | 2008 | White Wolf Publishing                                            | maw-the-silver-ladder            |      |
| 23  | Seers of the Throne                    | suplemento   | 2009 | White Wolf Publishing                                            | maw-seers-of-the-throne          |      |
| 24  | Summoners                              | suplemento   | 2009 | White Wolf Publishing                                            | maw-summoners                    |      |
| 25  | The Abedju Cipher                      | aventura     | 2009 | White Wolf Publishing                                            | maw-the-abedju-cipher            |      |
| 26  | Mage Chronicler's Guide                | suplemento   | 2010 | White Wolf Publishing                                            | maw-mage-chroniclers-guide       |      |
| 27  | Night Horrors: The Unbidden            | suplemento   | 2010 | White Wolf Publishing                                            | maw-night-horrors-the-unbidden   |      |
| 28  | Mage Noir                              | suplemento   | 2011 | White Wolf Publishing                                            | maw-mage-noir                    |      |
| 29  | Imperial Mysteries                     | suplemento   | 2012 | White Wolf Publishing                                            | maw-imperial-mysteries           |      |
| 30  | Left-Hand Path                         | suplemento   | 2012 | White Wolf Publishing                                            | maw-left-hand-path               |      |

#### Libros de Mage: The Awakening segunda edición

| #   | Título                               | Tipo       | Año  | Ediciones            | Ficha                                    | Nota |
| --- | ------------------------------------ | ---------- | ---- | -------------------- | ---------------------------------------- | ---- |
| 1   | Mage: The Awakening 2nd Edition      | básico     | 2016 | Onyx Path Publishing | maw2-mage-the-awakening                  |      |
| 2   | Signs of Sorcery                     | suplemento | 2019 | Onyx Path Publishing | maw2-signs-of-sorcery                    |      |
| 3   | Night Horrors: Nameless and Accursed | suplemento | 2020 | Onyx Path Publishing | maw2-night-horrors-nameless-and-accursed |      |
| 4   | Tome of the Pentacle                 | suplemento | 2023 | Onyx Path Publishing | maw2-tome-of-the-pentacle                |      |

#### Libros de Promethean: The Created

| #   | Título                                     | Tipo       | Año  | Ediciones             | Ficha                      | Nota |
| --- | ------------------------------------------ | ---------- | ---- | --------------------- | -------------------------- | ---- |
| 1   | Pandora's Book                             | suplemento | 2006 | White Wolf Publishing | ptc-pandoras-book          |      |
| 2   | Promethean: The Created                    | básico     | 2006 | White Wolf Publishing | ptc-promethean-the-created |      |
| 3   | Promethean: The Created Storyteller Screen | suplemento | 2006 | White Wolf Publishing | ptc-storyteller-screen     |      |
| 4   | Strange Alchemies                          | suplemento | 2006 | White Wolf Publishing | ptc-strange-alchemies      |      |
| 5   | Magnum Opus                                | suplemento | 2007 | White Wolf Publishing | ptc-magnum-opus            |      |
| 6   | Saturnine Night                            | suplemento | 2007 | White Wolf Publishing | ptc-saturnine-night        |      |
| 7   | To the Flame                               | aventura   | 2008 | White Wolf Publishing | ptc-to-the-flame           |      |

#### Libros de Promethean: The Created segunda edición

| #   | Título                              | Tipo       | Año  | Ediciones            | Ficha                            | Nota |
| --- | ----------------------------------- | ---------- | ---- | -------------------- | -------------------------------- | ---- |
| 1   | Promethean: The Created 2nd Edition | básico     | 2016 | Onyx Path Publishing | ptc2-promethean-the-created      |      |
| 2   | Night Horrors: The Tormented        | suplemento | 2018 | Onyx Path Publishing | ptc2-night-horrors-the-tormented |      |

#### Libros de Changeling: The Lost

| #   | Título                                  | Tipo         | Año  | Ediciones             | Ficha                        | Nota |
| --- | --------------------------------------- | ------------ | ---- | --------------------- | ---------------------------- | ---- |
| 1   | Autumn Nightmares                       | suplemento   | 2007 | White Wolf Publishing | ctl-autumn-nightmares        |      |
| 2   | Changeling: The Lost                    | básico       | 2007 | White Wolf Publishing | ctl-changeling-the-lost      |      |
| 3   | Changeling: The Lost Storyteller Screen | suplemento   | 2007 | White Wolf Publishing | ctl-storytellers-screen      |      |
| 4   | The Fear-Maker's Promise                | aventura     | 2007 | White Wolf Publishing | ctl-the-fear-makers-promise  |      |
| 5   | Winter Masques                          | suplemento   | 2007 | White Wolf Publishing | ctl-winter-masques           |      |
| 6   | Equinox Road                            | suplemento   | 2008 | White Wolf Publishing | ctl-equinox-road             |      |
| 7   | Lords of Summer                         | suplemento   | 2008 | White Wolf Publishing | ctl-lords-of-summer          |      |
| 8   | Night Horrors: Grim Fears               | suplemento   | 2008 | White Wolf Publishing | ctl-night-horrors-grim-fears |      |
| 9   | Rites of Spring                         | suplemento   | 2008 | White Wolf Publishing | ctl-rites-of-spring          |      |
| 10  | The Rose-Bride's Plight                 | aventura     | 2008 | White Wolf Publishing | ctl-the-rose-brides-plight   |      |
| 11  | Dancers in the Dusk                     | suplemento   | 2009 | White Wolf Publishing | ctl-dancers-in-the-dusk      |      |
| 12  | Goblin Markets                          | suplemento   | 2009 | White Wolf Publishing | ctl-goblin-markets           |      |
| 13  | Swords at Dawn                          | suplemento   | 2009 | White Wolf Publishing | ctl-swords-at-dawn           |      |
| 14  | Victorian Lost                          | ambientación | 2012 | White Wolf Publishing | ctl-victorian-lost           |      |

#### Libros de Changeling: The Lost segunda edición

| #   | Título                                                          | Tipo       | Año  | Ediciones            | Ficha                    | Nota |
| --- | --------------------------------------------------------------- | ---------- | ---- | -------------------- | ------------------------ | ---- |
| 1   | Changeling: The Lost 2nd Edition                                | básico     | 2019 | Onyx Path Publishing | ctl2-changeling-the-lost |      |
| 2   | Changeling: The Lost 2nd Edition Storyteller Screen & Companion | suplemento | 2019 | Onyx Path Publishing | ctl2-storytellers-screen |      |
| 3   | Hearts on Trial                                                 | inicio     | 2019 | Onyx Path Publishing | ctl2-hearts-on-trial     |      |
| 4   | Oak, Ash, and Thorn                                             | suplemento | 2020 | Onyx Path Publishing | ctl2-oak-ash-and-thorn   |      |
| 5   | Kith and Kin                                                    | suplemento | 2022 | Onyx Path Publishing | ctl2-kith-and-kin        |      |
| 6   | The Hedge                                                       | suplemento | 2024 | Onyx Path Publishing | ctl2-the-hedge           |      |

#### Libros de Hunter: The Vigil

| #   | Título                               | Tipo         | Año  | Ediciones             | Ficha                           | Nota |
| --- | ------------------------------------ | ------------ | ---- | --------------------- | ------------------------------- | ---- |
| 1   | Bad Night at Blackmoon Farm          | aventura     | 2008 | White Wolf Publishing | htv-bad-night-at-blackmoon-farm |      |
| 2   | Block by Bloody Block                | ambientación | 2008 | White Wolf Publishing | htv-block-by-bloody-block       |      |
| 3   | Hunter: The Vigil                    | básico       | 2008 | White Wolf Publishing | htv-hunter-the-vigil            |      |
| 4   | Hunter: The Vigil Storyteller Screen | suplemento   | 2008 | White Wolf Publishing | htv-storytellers-screen         |      |
| 5   | Witch Finders                        | suplemento   | 2008 | White Wolf Publishing | htv-witch-finders               |      |
| 6   | Blood Drive                          | aventura     | 2009 | White Wolf Publishing | htv-blood-drive                 |      |
| 7   | Horror Recognition Guide             | suplemento   | 2009 | White Wolf Publishing | htv-horror-recognition-guide    |      |
| 8   | Murder Will Out                      | aventura     | 2009 | White Wolf Publishing | htv-murder-will-out             |      |
| 9   | Night Stalkers                       | suplemento   | 2009 | White Wolf Publishing | htv-night-stalkers              |      |
| 10  | Spearfinger                          | aventura     | 2009 | White Wolf Publishing | htv-spearfinger                 |      |
| 11  | Under the Skin                       | aventura     | 2009 | White Wolf Publishing | htv-under-the-skin              |      |
| 12  | Compacts & Conspiracies              | suplemento   | 2010 | White Wolf Publishing | htv-compacts-and-conspiracies   |      |
| 13  | Mortal Remains                       | suplemento   | 2014 | Onyx Path Publishing  | htv-mortal-remains              |      |
| 14  | Tooth and Nail                       | suplemento   | 2017 | Onyx Path Publishing  | htv-tooth-and-nail              |      |

#### Libros de Hunter: The Vigil segunda edición

| #   | Título                                           | Tipo       | Año  | Ediciones            | Ficha                   | Nota |
| --- | ------------------------------------------------ | ---------- | ---- | -------------------- | ----------------------- | ---- |
| 1   | Hunter: The Vigil 2nd Edition                    | básico     | 2022 | Onyx Path Publishing | htv2-hunter-the-vigil   |      |
| 2   | Hunter: The Vigil 2nd Edition Storyteller Screen | suplemento | 2022 | Onyx Path Publishing | htv2-storyteller-screen |      |
| 3   | Killing Time                                     | inicio     | 2023 | Onyx Path Publishing | htv2-killing-time       |      |
| 4   | Tending the Flame                                | suplemento | 2023 | Onyx Path Publishing | htv2-tending-the-flame  |      |

#### Libros de Geist: The Sin-Eaters

| #   | Título                | Tipo     | Año  | Ediciones             | Ficha                     | Nota |
| --- | --------------------- | -------- | ---- | --------------------- | ------------------------- | ---- |
| 1   | Dem Bones             | aventura | 2009 | White Wolf Publishing | gst-dem-bones             |      |
| 2   | Geist: The Sin-Eaters | básico   | 2009 | White Wolf Publishing | gst-geist-the-sin-eaters  |      |
| 3   | The House Always Wins | aventura | 2009 | White Wolf Publishing | gst-the-house-always-wins |      |
| 4   | Through the Ebon Gate | aventura | 2009 | White Wolf Publishing | gst-through-the-ebon-gate |      |

#### Libros de Geist: The Sin-Eaters segunda edición

| #   | Título                                               | Tipo       | Año  | Ediciones            | Ficha                      | Nota |
| --- | ---------------------------------------------------- | ---------- | ---- | -------------------- | -------------------------- | ---- |
| 1   | Geist 2nd Edition Storyteller's Screen and Reference | suplemento | 2020 | Onyx Path Publishing | gst2-storyteller-screen    |      |
| 2   | Geist: The Sin-Eaters 2nd Edition                    | básico     | 2020 | Onyx Path Publishing | gst2-geist-the-sin-eaters  |      |
| 3   | Memento Mori                                         | suplemento | 2020 | Onyx Path Publishing | gst2-memento-mori          |      |
| 4   | One Foot in the Grave                                | inicio     | 2021 | Onyx Path Publishing | gst2-one-foot-in-the-grave |      |

#### Libros de Mummy: The Curse

| #   | Título                                | Tipo         | Año  | Ediciones            | Ficha                           | Nota |
| --- | ------------------------------------- | ------------ | ---- | -------------------- | ------------------------------- | ---- |
| 1   | Eve of Judgment                       | aventura     | 2013 | Onyx Path Publishing | mtc-eve-of-judgment             |      |
| 2   | Guildhalls of the Deathless           | suplemento   | 2013 | Onyx Path Publishing | mtc-guildhalls-of-the-deathless |      |
| 3   | Mummy: The Curse                      | básico       | 2013 | Onyx Path Publishing | mtc-mummy-the-curse             |      |
| 4   | Book of the Deceived                  | suplemento   | 2014 | Onyx Path Publishing | mtc-book-of-the-deceived        |      |
| 5   | Cursed Necropolis: D.C.               | ambientación | 2014 | Onyx Path Publishing | mtc-cursed-necropolis-dc        |      |
| 6   | Mummy: The Curse Storyteller's Screen | suplemento   | 2014 | Onyx Path Publishing | mtc-storytellers-screen         |      |
| 7   | Ready-Made Characters: Club Taboo     | suplemento   | 2014 | Onyx Path Publishing | mtc-ready-made-characters       |      |
| 8   | Sothis Ascends                        | suplemento   | 2015 | Onyx Path Publishing | mtc-sothis-ascends              |      |
| 9   | Dreams of Avarice                     | suplemento   | 2016 | Onyx Path Publishing | mtc-dreams-of-avarice           |      |
| 10  | Cursed Necropolis: Rio                | ambientación | 2017 | Onyx Path Publishing | mtc-cursed-necropolis-rio       |      |
| 11  | The Book of Lasting Death             | suplemento   | 2022 | Onyx Path Publishing | mtc-the-book-of-lasting-death   |      |

#### Libros de Mummy: The Curse segunda edición

| #   | Título                                          | Tipo       | Año  | Ediciones            | Ficha                   | Nota |
| --- | ----------------------------------------------- | ---------- | ---- | -------------------- | ----------------------- | ---- |
| 1   | Mummy: The Curse 2nd Edition                    | básico     | 2021 | Onyx Path Publishing | mtc2-mummy-the-curse    |      |
| 2   | Mummy: The Curse 2nd Edition Storyteller Screen | suplemento | 2021 | Onyx Path Publishing | mtc2-storyteller-screen |      |

#### Libros de Demon: The Descent

| #   | Título                                   | Tipo         | Año  | Ediciones            | Ficha                          | Nota |
| --- | ---------------------------------------- | ------------ | ---- | -------------------- | ------------------------------ | ---- |
| 1   | Demon: The Descent                       | básico       | 2014 | Onyx Path Publishing | dtd-demon-the-descent          |      |
| 2   | Flowers of Hell: The Demon Players Guide | suplemento   | 2014 | Onyx Path Publishing | dtd-flowers-of-hell            |      |
| 3   | Heirs to Hell                            | suplemento   | 2014 | Onyx Path Publishing | dtd-heirs-to-hell              |      |
| 4   | Ready-Made Characters: The Keystone      | suplemento   | 2014 | Onyx Path Publishing | dtd-ready-made-characters      |      |
| 5   | Splintered City: Seattle                 | ambientación | 2014 | Onyx Path Publishing | dtd-splintered-city-seattle    |      |
| 6   | Demon: The Descent Storyteller Screen    | suplemento   | 2015 | Onyx Path Publishing | dtd-storyteller-screen         |      |
| 7   | Demon Storyteller's Guide                | suplemento   | 2016 | Onyx Path Publishing | dtd-storytellers-guide         |      |
| 8   | Night Horrors: Enemy Action              | suplemento   | 2018 | Onyx Path Publishing | dtd-night-horrors-enemy-action |      |

#### Libros de Beast: The Primordial

| #   | Título                                        | Tipo       | Año  | Ediciones            | Ficha                               | Nota |
| --- | --------------------------------------------- | ---------- | ---- | -------------------- | ----------------------------------- | ---- |
| 1   | Beast: The Primordial                         | básico     | 2016 | Onyx Path Publishing | btp-beast-the-primordial            |      |
| 2   | Beast: The Primordial Storyteller's Screen    | suplemento | 2016 | Onyx Path Publishing | btp-storytellers-screen             |      |
| 3   | Ready-Made Characters: The Bloodstained Brood | suplemento | 2016 | Onyx Path Publishing | btp-ready-made-characters           |      |
| 4   | Building a Legend                             | suplemento | 2017 | Onyx Path Publishing | btp-building-a-legend               |      |
| 5   | Night Horrors: Conquering Heroes              | suplemento | 2017 | Onyx Path Publishing | btp-night-horrors-conquering-heroes |      |
| 6   | Beast Player's Guide                          | suplemento | 2018 | Onyx Path Publishing | btp-beast-players-guide             |      |

#### Libros de Deviant: The Renegades

| #   | Título                                    | Tipo       | Año  | Ediciones            | Ficha                     | Nota |
| --- | ----------------------------------------- | ---------- | ---- | -------------------- | ------------------------- | ---- |
| 1   | Deviant: The Renegades                    | básico     | 2021 | Onyx Path Publishing | dvr-deviant-the-renegades |      |
| 2   | Deviant: The Renegades Storyteller Screen | suplemento | 2021 | Onyx Path Publishing | dvr-storyteller-screen    |      |
| 3   | The Devoted Companion                     | suplemento | 2023 | Onyx Path Publishing | dvr-the-devoted-companion |      |
| 4   | The Clades Companion                      | suplemento | 2024 | Onyx Path Publishing | dvr-the-clades-companion  |      |

### Hombre Lobo: El Apocalipsis

Oleada 4 (2026-12-24). El resto del Mundo de Tinieblas empieza por Hombre Lobo: El Apocalipsis, edición por edición, con los mismos criterios que Vampiro (wiki de White Wolf y DriveThruRPG; castellano de Nosolorol en Juegos de la Mesa Redonda y Casa del Libro, y de La Factoría de Ideas en Casa del Libro). Primera parte: la edición del 20.º aniversario (Onyx Path, 2013-2024), 17 libros y Kenosha Fracturada, la aventura gratuita de Nosolorol, con ocho de Nosolorol en castellano. Fuera: ficción, fondos de pantalla, pósteres, cartas, lotes, libros de arte, recursos de mesa virtual y videojuegos. El ISBN del básico de 2025 en Juegos de la Mesa Redonda (…594696) está mal: el bueno, el de Casa del Libro, es 9788419594969. Segunda parte: la quinta edición (Renegade, 2023-2025), 13 libros, cinco con edición de Nosolorol. Fuera: dados, cartas, diarios, el folleto de presentación (Primer), los packs de mecenas de Nosolorol, Under a Changing Moon (cruce con Vampiro) y el videojuego. Tercera parte: la edición revisada (2000-2004), 29 libros, nueve con edición de La Factoría de Ideas (Casa del Libro, cruzada por autor con el wiki). Fuera: la edición limitada del básico, el Quickstart promocional, el Translation Guide (cruce con Forsaken) y Mind's Eye Theatre. «Hombre lobo: manual del narrador» (2003) no entra: no sé si es el de la segunda o el de la revisada. Cuarta parte: la primera edición (1992-1994), 14 libros, y la segunda (1994-2000), 40 libros, con lo de La Factoría de Ideas (Casa del Libro, cruzado por autor con el wiki; el básico de la segunda, de la Wikipedia en español). Los libros de tribu que salieron antes de la segunda edición van con la primera. Fuera los recopilatorios (Rage Across the World, Werewolf Chronicles, Litany of the Tribes), los cruces con otras líneas, la ficción y Mind's Eye Theatre. «La tumba de los supervisores» (La Factoría, 2001) no entra: no sé qué libro es. Quinta parte: las dos Edades Oscuras de Hombre Lobo, Werewolf: The Dark Ages (1999, para Vampire: The Dark Ages) y Dark Ages: Werewolf (2003, para Dark Ages: Vampire), esta con la edición de La Factoría de Ideas. Sexta parte: Werewolf: The Wild West (1997-1999), el juego histórico de Hombre Lobo en el Oeste, con tres libros y sin castellano (Ghost Towns, compartido con Wraith, está en su segunda edición), y el Wyld West Expansion Pack de la 20.º aniversario (Onyx Path, 2014). Los libros anunciados sin fecha (Iron Rider Tribebook, Lawmen y Tales from the Trails: Canada) no llegaron a salir.

#### Sistemas de Hombre Lobo: El Apocalipsis

| #   | Sistema                                      | Editoriales                                 | Año  | Deriva de                       | Ficha                           | Nota                                                                                 |
| --- | -------------------------------------------- | ------------------------------------------- | ---- | ------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------ |
| 1   | Hombre Lobo: El Apocalipsis 20.º aniversario | Onyx Path Publishing, Nosolorol             | 2013 | werewolf-the-apocalypse-revised | werewolf-the-apocalypse-w20     | Nosolorol en castellano (2016-2025).                                                 |
| 2   | Hombre Lobo: El Apocalipsis quinta edición   | Renegade Game Studios, Nosolorol            | 2023 | werewolf-the-apocalypse-w20     | werewolf-the-apocalypse-5e      | Nosolorol en castellano (2024-2026).                                                 |
| 3   | Hombre Lobo: El Apocalipsis edición revisada | White Wolf Publishing, La Factoría de Ideas | 2000 | werewolf-the-apocalypse-2e      | werewolf-the-apocalypse-revised | La Factoría de Ideas en castellano (2002-2005).                                      |
| 4   | Hombre Lobo: El Apocalipsis primera edición  | White Wolf Publishing, La Factoría de Ideas | 1992 | vampire-the-masquerade-1e       | werewolf-the-apocalypse-1e      | La Factoría de Ideas en castellano, solo Túmulos, El libro del Wyrm y Furias Negras. |
| 5   | Hombre Lobo: El Apocalipsis segunda edición  | White Wolf Publishing, La Factoría de Ideas | 1994 | werewolf-the-apocalypse-1e      | werewolf-the-apocalypse-2e      | La Factoría de Ideas en castellano (1995-2004).                                      |
| 6   | Edad Oscura: Hombre Lobo                     | White Wolf Publishing, La Factoría de Ideas | 2003 | dark-ages-vampire               | dark-ages-werewolf              | La Factoría de Ideas en castellano.                                                  |
| 7   | Hombre Lobo: La Edad Oscura                  | White Wolf Publishing                       | 1999 | vampire-the-dark-ages           | werewolf-the-dark-ages          | Sin edición en castellano.                                                           |
| 8   | Werewolf: The Wild West                      | White Wolf Publishing                       | 1997 | werewolf-the-apocalypse-2e      | werewolf-the-wild-west          | Sin edición en castellano.                                                           |

#### Libros de Hombre Lobo: El Apocalipsis 20.º aniversario

| #   | Título                                                               | Tipo         | Año  | Ediciones                                                                                                                                                                                                                              | Ficha                                         | Nota |
| --- | -------------------------------------------------------------------- | ------------ | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ---- |
| 1   | Changing Breeds                                                      | suplemento   | 2013 | Onyx Path Publishing; Nosolorol (Razas cambiantes)                                                                                                                                                                                     | w20-changing-breeds                           |      |
| 2   | Rage Across the World                                                | ambientación | 2013 | Onyx Path Publishing; Nosolorol (Rabia por el mundo)                                                                                                                                                                                   | w20-rage-across-the-world                     |      |
| 3   | Skinner                                                              | aventura     | 2013 | Onyx Path Publishing; Nosolorol (El Desollador)                                                                                                                                                                                        | w20-skinner                                   |      |
| 4   | Werewolf: The Apocalypse 20th Anniversary Edition                    | básico       | 2013 | Onyx Path Publishing; Nosolorol (Hombre Lobo: El Apocalipsis 20.º aniversario); Nosolorol (Hombre Lobo: El Apocalipsis 20.º aniversario (edición de bolsillo)); Nosolorol (Hombre Lobo: El Apocalipsis 20.º aniversario (reimpresión)) | w20-werewolf-the-apocalypse                   |      |
| 5   | Book of the Wyrm                                                     | suplemento   | 2014 | Onyx Path Publishing; Nosolorol (El libro del Wyrm)                                                                                                                                                                                    | w20-book-of-the-wyrm                          |      |
| 6   | Umbra: The Velvet Shadow                                             | suplemento   | 2014 | Onyx Path Publishing; Nosolorol (Umbra: La sombra de terciopelo)                                                                                                                                                                       | w20-umbra-the-velvet-shadow                   |      |
| 7   | W20 Cookbook                                                         | suplemento   | 2014 | Onyx Path Publishing                                                                                                                                                                                                                   | w20-cookbook                                  |      |
| 8   | White Howlers Tribebook                                              | suplemento   | 2014 | Onyx Path Publishing                                                                                                                                                                                                                   | w20-white-howlers-tribebook                   |      |
| 9   | Kinfolk: A Breed Apart                                               | suplemento   | 2016 | Onyx Path Publishing                                                                                                                                                                                                                   | w20-kinfolk-a-breed-apart                     |      |
| 10  | Shattered Dreams                                                     | suplemento   | 2016 | Onyx Path Publishing                                                                                                                                                                                                                   | w20-shattered-dreams                          |      |
| 11  | Werewolf: The Apocalypse 20th Anniversary Edition Storyteller Screen | suplemento   | 2016 | Onyx Path Publishing; Nosolorol (Pantalla del Narrador)                                                                                                                                                                                | w20-storyteller-screen                        |      |
| 12  | Changing Ways                                                        | suplemento   | 2017 | Onyx Path Publishing                                                                                                                                                                                                                   | w20-changing-ways                             |      |
| 13  | Pentex Employee Indoctrination Manual                                | suplemento   | 2018 | Onyx Path Publishing                                                                                                                                                                                                                   | w20-pentex-employee-indoctrination-manual     |      |
| 14  | Howls of Apocalypse                                                  | aventura     | 2023 | Onyx Path Publishing                                                                                                                                                                                                                   | w20-howls-of-apocalypse                       |      |
| 15  | The Apocalyptic Record                                               | suplemento   | 2023 | Onyx Path Publishing                                                                                                                                                                                                                   | w20-the-apocalyptic-record                    |      |
| 16  | The Apocalyptic Record Storyteller Screen                            | suplemento   | 2023 | Onyx Path Publishing                                                                                                                                                                                                                   | w20-the-apocalyptic-record-storyteller-screen |      |
| 17  | Icons of Rage                                                        | suplemento   | 2024 | Onyx Path Publishing                                                                                                                                                                                                                   | w20-icons-of-rage                             |      |
| 18  | Kenosha Fracturada                                                   | aventura     | —    | Nosolorol (Kenosha Fracturada)                                                                                                                                                                                                         | w20-kenosha-fracturada                        |      |
| 19  | W20 Wyld West Expansion Pack                                         | suplemento   | 2014 | Onyx Path Publishing                                                                                                                                                                                                                   | w20-wyld-west-expansion-pack                  |      |

#### Libros de Hombre Lobo: El Apocalipsis quinta edición

| #   | Título                                                              | Tipo         | Año  | Ediciones                                                                      | Ficha                          | Nota |
| --- | ------------------------------------------------------------------- | ------------ | ---- | ------------------------------------------------------------------------------ | ------------------------------ | ---- |
| 1   | Reclamation                                                         | aventura     | 2023 | Renegade Game Studios; Nosolorol (Recuperación)                                | w5-reclamation                 |      |
| 2   | The Deepest of Wounds                                               | aventura     | 2023 | Renegade Game Studios; Nosolorol (La más profunda herida)                      | w5-the-deepest-of-wounds       |      |
| 3   | Werewolf: The Apocalypse 5th Edition                                | básico       | 2023 | Renegade Game Studios; Nosolorol (Hombre Lobo: El Apocalipsis quinta edición)  | w5-werewolf-the-apocalypse     |      |
| 4   | Crude Earth                                                         | aventura     | 2024 | Renegade Game Studios                                                          | w5-crude-earth                 |      |
| 5   | Rotten Home                                                         | aventura     | 2024 | Renegade Game Studios                                                          | w5-rotten-home                 |      |
| 6   | Scent of Decay                                                      | aventura     | 2024 | Renegade Game Studios; Nosolorol (Aroma a podredumbre)                         | w5-scent-of-decay              |      |
| 7   | Shattered Nation                                                    | ambientación | 2024 | Renegade Game Studios                                                          | w5-shattered-nation            |      |
| 8   | The Isle of Splintered Dreams                                       | aventura     | 2024 | Renegade Game Studios                                                          | w5-isle-of-splintered-dreams   |      |
| 9   | Werewolf: The Apocalypse 5th Edition Storyteller's Screen & Toolkit | suplemento   | 2024 | Renegade Game Studios; Nosolorol (Pantalla y kit de herramientas del Narrador) | w5-storytellers-screen-toolkit |      |
| 10  | Lost in the Fire                                                    | aventura     | 2025 | Renegade Game Studios                                                          | w5-lost-in-the-fire            |      |
| 11  | Red Tundra                                                          | aventura     | 2025 | Renegade Game Studios                                                          | w5-red-tundra                  |      |
| 12  | The Moonlit Path                                                    | suplemento   | 2025 | Renegade Game Studios                                                          | w5-the-moonlit-path            |      |
| 13  | Wyrmtide                                                            | suplemento   | 2025 | Renegade Game Studios                                                          | w5-wyrmtide                    |      |

#### Libros de Hombre Lobo: El Apocalipsis edición revisada

| #   | Título                                   | Tipo         | Año  | Ediciones                                                                                    | Ficha                                   | Nota |
| --- | ---------------------------------------- | ------------ | ---- | -------------------------------------------------------------------------------------------- | --------------------------------------- | ---- |
| 1   | Werewolf: The Apocalypse Revised Edition | básico       | 2000 | White Wolf Publishing; La Factoría de Ideas (Hombre Lobo: El Apocalipsis (edición revisada)) | wr-werewolf-the-apocalypse              |      |
| 2   | Book of the Wyld                         | suplemento   | 2001 | White Wolf Publishing; La Factoría de Ideas (El libro del Kaos)                              | wr-book-of-the-wyld                     |      |
| 3   | Nagah                                    | suplemento   | 2001 | White Wolf Publishing                                                                        | wr-nagah                                |      |
| 4   | Rage Across Egypt                        | ambientación | 2001 | White Wolf Publishing; La Factoría de Ideas (Rabia en Egipto)                                | wr-rage-across-egypt                    |      |
| 5   | Rokea                                    | suplemento   | 2001 | White Wolf Publishing                                                                        | wr-rokea                                |      |
| 6   | Tribebook: Black Furies                  | suplemento   | 2001 | White Wolf Publishing                                                                        | wr-tribebook-black-furies               |      |
| 7   | Tribebook: Bone Gnawers                  | suplemento   | 2001 | White Wolf Publishing; La Factoría de Ideas (Libro de tribu: Roehuesos)                      | wr-tribebook-bone-gnawers               |      |
| 8   | Umbra: The Velvet Shadow (Revised)       | suplemento   | 2001 | White Wolf Publishing                                                                        | wr-umbra                                |      |
| 9   | Werewolf Storytellers Companion          | suplemento   | 2001 | White Wolf Publishing                                                                        | wr-storytellers-companion               |      |
| 10  | Book of the City                         | suplemento   | 2002 | White Wolf Publishing                                                                        | wr-book-of-the-city                     |      |
| 11  | Possessed                                | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Poseídos)                                       | wr-possessed                            |      |
| 12  | Tribebook: Children of Gaia              | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Libro de tribu: Hijos de Gaia)                  | wr-tribebook-children-of-gaia           |      |
| 13  | Tribebook: Fianna                        | suplemento   | 2002 | White Wolf Publishing                                                                        | wr-tribebook-fianna                     |      |
| 14  | Tribebook: Get of Fenris                 | suplemento   | 2002 | White Wolf Publishing                                                                        | wr-tribebook-get-of-fenris              |      |
| 15  | Tribebook: Glass Walkers                 | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Libro de tribu: Moradores del Cristal)          | wr-tribebook-glass-walkers              |      |
| 16  | Tribebook: Red Talons                    | suplemento   | 2002 | White Wolf Publishing                                                                        | wr-tribebook-red-talons                 |      |
| 17  | Tribebook: Shadow Lords                  | suplemento   | 2002 | White Wolf Publishing                                                                        | wr-tribebook-shadow-lords               |      |
| 18  | Werewolf Storytellers Handbook (Revised) | suplemento   | 2002 | White Wolf Publishing                                                                        | wr-storytellers-handbook                |      |
| 19  | Book of Auspices                         | suplemento   | 2003 | White Wolf Publishing; La Factoría de Ideas (El libro de los augurios)                       | wr-book-of-auspices                     |      |
| 20  | Hammer & Klaive                          | suplemento   | 2003 | White Wolf Publishing                                                                        | wr-hammer-and-klaive                    |      |
| 21  | Past Lives                               | suplemento   | 2003 | White Wolf Publishing                                                                        | wr-past-lives                           |      |
| 22  | Players Guide to Garou                   | suplemento   | 2003 | White Wolf Publishing                                                                        | wr-players-guide-to-garou               |      |
| 23  | Players Guide to the Changing Breeds     | suplemento   | 2003 | White Wolf Publishing                                                                        | wr-players-guide-to-the-changing-breeds |      |
| 24  | Tribebook: Silent Striders               | suplemento   | 2003 | White Wolf Publishing                                                                        | wr-tribebook-silent-striders            |      |
| 25  | Tribebook: Silver Fangs                  | suplemento   | 2003 | White Wolf Publishing                                                                        | wr-tribebook-silver-fangs               |      |
| 26  | Tribebook: Stargazers                    | suplemento   | 2003 | White Wolf Publishing                                                                        | wr-tribebook-stargazers                 |      |
| 27  | Tribebook: Uktena                        | suplemento   | 2003 | White Wolf Publishing                                                                        | wr-tribebook-uktena                     |      |
| 28  | Tribebook: Wendigo                       | suplemento   | 2003 | White Wolf Publishing                                                                        | wr-tribebook-wendigo                    |      |
| 29  | Apocalypse                               | suplemento   | 2004 | White Wolf Publishing; La Factoría de Ideas (Apocalipsis: La hora del juicio)                | wr-apocalypse                           |      |
| 30  | World of Darkness: Blood-Dimmed Tides    | suplemento   | 1999 | White Wolf Publishing                                                                        | wr-blood-dimmed-tides                   |      |

#### Libros de Hombre Lobo: El Apocalipsis primera edición

| #   | Título                        | Tipo         | Año  | Ediciones                                                                   | Ficha                      | Nota |
| --- | ----------------------------- | ------------ | ---- | --------------------------------------------------------------------------- | -------------------------- | ---- |
| 1   | Rage Across New York          | ambientación | 1992 | White Wolf Publishing                                                       | w1-rage-across-new-york    |      |
| 2   | Rite of Passage               | aventura     | 1992 | White Wolf Publishing                                                       | w1-rite-of-passage         |      |
| 3   | Werewolf Storyteller's Screen | suplemento   | 1992 | White Wolf Publishing                                                       | w1-storytellers-screen     |      |
| 4   | Werewolf: The Apocalypse      | básico       | 1992 | White Wolf Publishing                                                       | w1-werewolf-the-apocalypse |      |
| 5   | Book of the Wyrm              | suplemento   | 1993 | White Wolf Publishing; La Factoría de Ideas (El libro del Wyrm)             | w1-book-of-the-wyrm        |      |
| 6   | Caerns: Places of Power       | ambientación | 1993 | White Wolf Publishing; La Factoría de Ideas (Túmulos, lugares de poder)     | w1-caerns-places-of-power  |      |
| 7   | Rage Across Russia            | ambientación | 1993 | White Wolf Publishing                                                       | w1-rage-across-russia      |      |
| 8   | Rage Across the Amazon        | ambientación | 1993 | White Wolf Publishing                                                       | w1-rage-across-the-amazon  |      |
| 9   | Umbra: The Velvet Shadow      | suplemento   | 1993 | White Wolf Publishing                                                       | w1-umbra-the-velvet-shadow |      |
| 10  | Valkenburg Foundation         | aventura     | 1993 | White Wolf Publishing                                                       | w1-valkenburg-foundation   |      |
| 11  | Ways of the Wolf              | suplemento   | 1993 | White Wolf Publishing                                                       | w1-ways-of-the-wolf        |      |
| 12  | Werewolf Players Guide        | suplemento   | 1993 | White Wolf Publishing                                                       | w1-werewolf-players-guide  |      |
| 13  | Black Furies Tribebook        | suplemento   | 1994 | White Wolf Publishing; La Factoría de Ideas (Furias Negras: libro de tribu) | w1-black-furies-tribebook  |      |
| 14  | Bone Gnawers Tribebook        | suplemento   | 1994 | White Wolf Publishing                                                       | w1-bone-gnawers-tribebook  |      |

#### Libros de Hombre Lobo: El Apocalipsis segunda edición

| #   | Título                                      | Tipo         | Año  | Ediciones                                                                             | Ficha                                     | Nota |
| --- | ------------------------------------------- | ------------ | ---- | ------------------------------------------------------------------------------------- | ----------------------------------------- | ---- |
| 1   | Children of Gaia Tribebook                  | suplemento   | 1994 | White Wolf Publishing                                                                 | w2-children-of-gaia-tribebook             |      |
| 2   | Monkeywrench! Pentex                        | aventura     | 1994 | White Wolf Publishing                                                                 | w2-monkeywrench-pentex                    |      |
| 3   | Rage Across Australia                       | ambientación | 1994 | White Wolf Publishing                                                                 | w2-rage-across-australia                  |      |
| 4   | Werewolf Storytellers Handbook              | suplemento   | 1994 | White Wolf Publishing                                                                 | w2-storytellers-handbook                  |      |
| 5   | Werewolf Storytellers Screen Second Edition | suplemento   | 1994 | White Wolf Publishing                                                                 | w2-storytellers-screen                    |      |
| 6   | Werewolf: The Apocalypse Second Edition     | básico       | 1994 | White Wolf Publishing; La Factoría de Ideas (Hombre Lobo: El Apocalipsis)             | w2-werewolf-the-apocalypse                |      |
| 7   | Who's Who Among Werewolves: Garou Saga      | suplemento   | 1994 | White Wolf Publishing                                                                 | w2-whos-who-among-werewolves-garou-saga   |      |
| 8   | Fianna Tribebook                            | suplemento   | 1995 | White Wolf Publishing; La Factoría de Ideas (Fianna: libro de tribu)                  | w2-fianna-tribebook                       |      |
| 9   | Freak Legion: A Players Guide to Fomori     | suplemento   | 1995 | White Wolf Publishing                                                                 | w2-freak-legion-a-players-guide-to-fomori |      |
| 10  | Get of Fenris Tribebook                     | suplemento   | 1995 | White Wolf Publishing; La Factoría de Ideas (Camada de Fenris: libro de tribu)        | w2-get-of-fenris-tribebook                |      |
| 11  | Glass Walkers Tribebook                     | suplemento   | 1995 | White Wolf Publishing                                                                 | w2-glass-walkers-tribebook                |      |
| 12  | Project Twilight                            | suplemento   | 1995 | White Wolf Publishing                                                                 | w2-project-twilight                       |      |
| 13  | Rage Across Appalachia                      | ambientación | 1995 | White Wolf Publishing                                                                 | w2-rage-across-appalachia                 |      |
| 14  | Red Talons Tribebook                        | suplemento   | 1995 | White Wolf Publishing; La Factoría de Ideas (Garras Rojas: libro de tribu)            | w2-red-talons-tribebook                   |      |
| 15  | Axis Mundi: The Book of Spirits             | suplemento   | 1996 | White Wolf Publishing                                                                 | w2-axis-mundi-the-book-of-spirits         |      |
| 16  | Chronicle of the Black Labyrinth            | suplemento   | 1996 | White Wolf Publishing                                                                 | w2-chronicle-of-the-black-labyrinth       |      |
| 17  | Shadow Lords Tribebook                      | suplemento   | 1996 | White Wolf Publishing                                                                 | w2-shadow-lords-tribebook                 |      |
| 18  | Silent Striders Tribebook                   | suplemento   | 1996 | White Wolf Publishing                                                                 | w2-silent-striders-tribebook              |      |
| 19  | Bastet                                      | suplemento   | 1997 | White Wolf Publishing; La Factoría de Ideas (Bastet: las nueve tribus del crepúsculo) | w2-bastet                                 |      |
| 20  | Kinfolk: Unsung Heroes                      | suplemento   | 1997 | White Wolf Publishing                                                                 | w2-kinfolk-unsung-heroes                  |      |
| 21  | Nuwisha                                     | suplemento   | 1997 | White Wolf Publishing                                                                 | w2-nuwisha                                |      |
| 22  | Silver Fangs Tribebook                      | suplemento   | 1997 | White Wolf Publishing                                                                 | w2-silver-fangs-tribebook                 |      |
| 23  | Stargazers Tribebook                        | suplemento   | 1997 | White Wolf Publishing                                                                 | w2-stargazers-tribebook                   |      |
| 24  | Book of the Wyrm Second Edition             | suplemento   | 1998 | White Wolf Publishing; La Factoría de Ideas (El libro del Wyrm (2.ª edición))         | w2-book-of-the-wyrm                       |      |
| 25  | Corax                                       | suplemento   | 1998 | White Wolf Publishing                                                                 | w2-corax                                  |      |
| 26  | Gurahl                                      | suplemento   | 1998 | White Wolf Publishing                                                                 | w2-gurahl                                 |      |
| 27  | Hengeyokai: Shapeshifters of the East       | suplemento   | 1998 | White Wolf Publishing                                                                 | w2-hengeyokai-shapeshifters-of-the-east   |      |
| 28  | Uktena Tribebook                            | suplemento   | 1998 | White Wolf Publishing                                                                 | w2-uktena-tribebook                       |      |
| 29  | Wendigo Tribebook                           | suplemento   | 1998 | White Wolf Publishing                                                                 | w2-wendigo-tribebook                      |      |
| 30  | Werewolf Players Guide Second Edition       | suplemento   | 1998 | White Wolf Publishing                                                                 | w2-werewolf-players-guide                 |      |
| 31  | Book of the Weaver                          | suplemento   | 1999 | White Wolf Publishing                                                                 | w2-book-of-the-weaver                     |      |
| 32  | Mokolé                                      | suplemento   | 1999 | White Wolf Publishing                                                                 | w2-mokole                                 |      |
| 33  | Rage Across the Heavens                     | suplemento   | 1999 | White Wolf Publishing; La Factoría de Ideas (Rabia en los cielos)                     | w2-rage-across-the-heavens                |      |
| 34  | Ratkin                                      | suplemento   | 1999 | White Wolf Publishing                                                                 | w2-ratkin                                 |      |
| 35  | The Silver Record                           | suplemento   | 1999 | White Wolf Publishing                                                                 | w2-the-silver-record                      |      |
| 36  | A World of Rage                             | ambientación | 2000 | White Wolf Publishing; La Factoría de Ideas (Un mundo de rabia)                       | w2-a-world-of-rage                        |      |
| 37  | Ananasi                                     | suplemento   | 2000 | White Wolf Publishing                                                                 | w2-ananasi                                |      |
| 38  | Croatan Song                                | suplemento   | 2000 | White Wolf Publishing                                                                 | w2-croatan-song                           |      |
| 39  | Guardians of the Caerns                     | suplemento   | 2000 | White Wolf Publishing; La Factoría de Ideas (Guardianes de los túmulos)               | w2-guardians-of-the-caerns                |      |
| 40  | Subsidiaries: A Guide to Pentex             | suplemento   | 2000 | White Wolf Publishing                                                                 | w2-subsidiaries-a-guide-to-pentex         |      |

#### Libros de Edad Oscura: Hombre Lobo

| #   | Título              | Tipo   | Año  | Ediciones                                                              | Ficha                  | Nota |
| --- | ------------------- | ------ | ---- | ---------------------------------------------------------------------- | ---------------------- | ---- |
| 1   | Dark Ages: Werewolf | básico | 2003 | White Wolf Publishing; La Factoría de Ideas (Edad Oscura: Hombre Lobo) | daw-dark-ages-werewolf |      |

#### Libros de Hombre Lobo: La Edad Oscura

| #   | Título                  | Tipo   | Año  | Ediciones             | Ficha                      | Nota |
| --- | ----------------------- | ------ | ---- | --------------------- | -------------------------- | ---- |
| 1   | Werewolf: The Dark Ages | básico | 1999 | White Wolf Publishing | wda-werewolf-the-dark-ages |      |

#### Libros de Werewolf: The Wild West

| #   | Título                        | Tipo         | Año  | Ediciones             | Ficha                             | Nota |
| --- | ----------------------------- | ------------ | ---- | --------------------- | --------------------------------- | ---- |
| 1   | Werewolf: The Wild West       | básico       | 1997 | White Wolf Publishing | wtww-werewolf-the-wild-west       |      |
| 2   | The Wild West Companion       | suplemento   | 1998 | White Wolf Publishing | wtww-the-wild-west-companion      |      |
| 3   | Tales from the Trails: Mexico | ambientación | 1999 | White Wolf Publishing | wtww-tales-from-the-trails-mexico |      |

### Mago: La Ascensión

Oleada 4 (2026-12-24), tras Hombre Lobo y con los mismos criterios (wiki de White Wolf y DriveThruRPG; castellano de Nosolorol en su tienda y en Casa del Libro, y de La Factoría de Ideas en Casa del Libro). Primera parte: la edición del 20.º aniversario (Onyx Path, 2015-2025), 17 libros, con La otra cara de la moneda, la aventura en PDF de Nosolorol, y cinco ediciones de Nosolorol en castellano. Fuera: el Quickstart, fondos de pantalla, pósteres, tatuajes, el tarot de Nosolorol, ficción y lotes. La primera edición en castellano del básico (anterior a la de 2025) no tiene ISBN en ninguna fuente: solo están la de bolsillo (2024) y la de 2025. Segunda parte: la primera edición (1993-1995), 14 libros; la segunda (1995-1999), 23, y la revisada (2000-2004), 31, con los cuatro libros de Convención que Onyx Path sacó en 2012 y 2013 para cerrarla. Catorce ediciones de La Factoría de Ideas en castellano, cruzadas por autor con el wiki (los básicos, de la Wikipedia en español): la primera edición no se tradujo, pero sí tres de sus suplementos. Los cruces con Vampiro (The Chaos Factor, Blood Treachery y The Red Sign) están en Vampiro. Fuera: Mage: The Sorcerers Crusade (Mago: La Cruzada) y Dark Ages: Mage, que son otros juegos; Laws of Ascension y su Companion (Mind's Eye Theatre); GURPS Mage; recopilatorios; ficción, con El guerrero de la Ascensión y El día del juicio, las novelas que La Factoría publicó. Tercera parte: Mago: La Cruzada (1998-2001), 9 libros, todos con edición de La Factoría de Ideas según la lista de ediciones internacionales del wiki; cuatro no salen en ninguna tienda y van sin ISBN, con el wiki como fuente. Witches and Pagans no llegó a publicarse. Cuarta parte: Dark Ages: Mage (2002-2003), el básico y el grimorio, con el básico de La Factoría de Ideas.

#### Sistemas de Mago: La Ascensión

| #   | Sistema                             | Editoriales                                                       | Año  | Deriva de                  | Ficha                      | Nota                                                             |
| --- | ----------------------------------- | ----------------------------------------------------------------- | ---- | -------------------------- | -------------------------- | ---------------------------------------------------------------- |
| 1   | Mago: La Ascensión 20.º aniversario | Onyx Path Publishing, Nosolorol                                   | 2015 | mage-the-ascension-revised | mage-the-ascension-m20     | Nosolorol en castellano (2019-2025).                             |
| 2   | Mago: La Ascensión primera edición  | White Wolf Publishing, La Factoría de Ideas                       | 1993 | vampire-the-masquerade-2e  | mage-the-ascension-1e      | Sin traducir; La Factoría de Ideas sacó tres de sus suplementos. |
| 3   | Mago: La Ascensión segunda edición  | White Wolf Publishing, La Factoría de Ideas                       | 1995 | mage-the-ascension-1e      | mage-the-ascension-2e      | La Factoría de Ideas en castellano (1996-2003).                  |
| 4   | Mago: La Ascensión edición revisada | White Wolf Publishing, Onyx Path Publishing, La Factoría de Ideas | 2000 | mage-the-ascension-2e      | mage-the-ascension-revised | La Factoría de Ideas en castellano (2000-2005).                  |
| 5   | Mago: La Cruzada                    | White Wolf Publishing, La Factoría de Ideas                       | 1998 | mage-the-ascension-2e      | mage-the-sorcerers-crusade | La Factoría de Ideas en castellano (1999-2002).                  |
| 6   | Edad Oscura: Mago                   | White Wolf Publishing, La Factoría de Ideas                       | 2002 | dark-ages-vampire          | dark-ages-mage             | La Factoría de Ideas en castellano (2003).                       |

#### Libros de Mago: La Ascensión 20.º aniversario

| #   | Título                                                          | Tipo       | Año  | Ediciones                                                                                                                                    | Ficha                                      | Nota |
| --- | --------------------------------------------------------------- | ---------- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ---- |
| 1   | How Do You DO That?                                             | suplemento | 2015 | Onyx Path Publishing; Nosolorol (¿Cómo haces eso?)                                                                                           | m20-how-do-you-do-that                     |      |
| 2   | Mage: The Ascension 20th Anniversary Edition                    | básico     | 2015 | Onyx Path Publishing; Nosolorol (Mago: La Ascensión 20.º aniversario); Nosolorol (Mago: La Ascensión 20.º aniversario (edición de bolsillo)) | m20-mage-the-ascension                     |      |
| 3   | The Book of Secrets                                             | suplemento | 2017 | Onyx Path Publishing; Nosolorol (El libro de los secretos)                                                                                   | m20-the-book-of-secrets                    |      |
| 4   | Mage: The Ascension 20th Anniversary Edition Storyteller Screen | suplemento | 2018 | Onyx Path Publishing; Nosolorol (Mago: La Ascensión 20.º aniversario: pantalla del Narrador)                                                 | m20-storyteller-screen                     |      |
| 5   | Gods & Monsters                                                 | suplemento | 2019 | Onyx Path Publishing                                                                                                                         | m20-gods-and-monsters                      |      |
| 6   | Book of the Fallen                                              | suplemento | 2020 | Onyx Path Publishing                                                                                                                         | m20-book-of-the-fallen                     |      |
| 7   | Technocracy Reloaded                                            | suplemento | 2021 | Onyx Path Publishing                                                                                                                         | m20-technocracy-reloaded                   |      |
| 8   | Technocracy Reloaded Screen                                     | suplemento | 2021 | Onyx Path Publishing                                                                                                                         | m20-technocracy-reloaded-screen            |      |
| 9   | The Rich Bastard's Guide to Magick                              | suplemento | 2021 | Onyx Path Publishing                                                                                                                         | m20-the-rich-bastards-guide-to-magick      |      |
| 10  | Sorcerer                                                        | suplemento | 2022 | Onyx Path Publishing                                                                                                                         | m20-sorcerer                               |      |
| 11  | The Operative's Dossier                                         | suplemento | 2022 | Onyx Path Publishing                                                                                                                         | m20-the-operatives-dossier                 |      |
| 12  | Lore of the Traditions                                          | suplemento | 2023 | Onyx Path Publishing                                                                                                                         | m20-lore-of-the-traditions                 |      |
| 13  | Victorian Age Mage                                              | suplemento | 2023 | Onyx Path Publishing                                                                                                                         | m20-victorian-age-mage                     |      |
| 14  | Bizarre Tales and Unusual Characters                            | suplemento | 2024 | Onyx Path Publishing                                                                                                                         | m20-bizarre-tales-and-unusual-characters   |      |
| 15  | Weird Wonders and Revolutionary Magick                          | suplemento | 2024 | Onyx Path Publishing                                                                                                                         | m20-weird-wonders-and-revolutionary-magick |      |
| 16  | Faces of Magick                                                 | suplemento | 2025 | Onyx Path Publishing                                                                                                                         | m20-faces-of-magick                        |      |
| 17  | Forgotten and Forbidden Orders                                  | suplemento | 2025 | Onyx Path Publishing                                                                                                                         | m20-forgotten-and-forbidden-orders         |      |
| 18  | La otra cara de la moneda                                       | aventura   | —    | Nosolorol (La otra cara de la moneda)                                                                                                        | m20-la-otra-cara-de-la-moneda              |      |

#### Libros de Mago: La Ascensión primera edición

| #   | Título                                      | Tipo       | Año  | Ediciones                                                                     | Ficha                                 | Nota |
| --- | ------------------------------------------- | ---------- | ---- | ----------------------------------------------------------------------------- | ------------------------------------- | ---- |
| 1   | Digital Web                                 | suplemento | 1993 | White Wolf Publishing                                                         | m1-digital-web                        |      |
| 2   | Loom of Fate                                | aventura   | 1993 | White Wolf Publishing                                                         | m1-loom-of-fate                       |      |
| 3   | Mage: The Ascension                         | básico     | 1993 | White Wolf Publishing                                                         | m1-mage-the-ascension                 |      |
| 4   | Technocracy: Progenitors                    | suplemento | 1993 | White Wolf Publishing; La Factoría de Ideas (Progenitores: Tecnocracia)       | m1-technocracy-progenitors            |      |
| 5   | The Book of Chantries                       | suplemento | 1993 | White Wolf Publishing                                                         | m1-the-book-of-chantries              |      |
| 6   | Akashic Brotherhood Tradition Book          | suplemento | 1994 | White Wolf Publishing                                                         | m1-akashic-brotherhood-tradition-book |      |
| 7   | Sons of Ether Tradition Book                | suplemento | 1994 | White Wolf Publishing                                                         | m1-sons-of-ether-tradition-book       |      |
| 8   | Technocracy: Iteration X                    | suplemento | 1994 | White Wolf Publishing                                                         | m1-technocracy-iteration-x            |      |
| 9   | The Book of Madness                         | suplemento | 1994 | White Wolf Publishing                                                         | m1-book-of-madness                    |      |
| 10  | The Book of Shadows: The Mage Players Guide | suplemento | 1994 | White Wolf Publishing; La Factoría de Ideas (Mago: El libro de las sombras)   | m1-book-of-shadows                    |      |
| 11  | Verbena Tradition Book                      | suplemento | 1994 | White Wolf Publishing                                                         | m1-verbena-tradition-book             |      |
| 12  | Virtual Adepts Tradition Book               | suplemento | 1994 | White Wolf Publishing                                                         | m1-virtual-adepts-tradition-book      |      |
| 13  | Ascension's Right Hand                      | suplemento | 1995 | White Wolf Publishing; La Factoría de Ideas (La mano derecha de la Ascensión) | m1-ascensions-right-hand              |      |
| 14  | Halls of the Arcanum                        | suplemento | 1995 | White Wolf Publishing                                                         | m1-halls-of-the-arcanum               |      |

#### Libros de Mago: La Ascensión segunda edición

| #   | Título                                           | Tipo         | Año  | Ediciones                                                                   | Ficha                                     | Nota |
| --- | ------------------------------------------------ | ------------ | ---- | --------------------------------------------------------------------------- | ----------------------------------------- | ---- |
| 1   | Destiny's Price                                  | aventura     | 1995 | White Wolf Publishing                                                       | m2-destinys-price                         |      |
| 2   | Mage: The Ascension Second Edition               | básico       | 1995 | White Wolf Publishing; La Factoría de Ideas (Mago: La Ascensión)            | m2-mage-the-ascension                     |      |
| 3   | Technocracy: N.W.O.                              | suplemento   | 1995 | White Wolf Publishing                                                       | m2-technocracy-n-w-o                      |      |
| 4   | Beyond the Barriers: The Book of Worlds          | suplemento   | 1996 | White Wolf Publishing                                                       | m2-beyond-the-barriers-the-book-of-worlds |      |
| 5   | Book of Crafts                                   | suplemento   | 1996 | White Wolf Publishing; La Factoría de Ideas (El libro de las artes)         | m2-book-of-crafts                         |      |
| 6   | Celestial Chorus Tradition Book                  | suplemento   | 1996 | White Wolf Publishing                                                       | m2-celestial-chorus-tradition-book        |      |
| 7   | Cult of Ecstasy Tradition Book                   | suplemento   | 1996 | White Wolf Publishing                                                       | m2-cult-of-ecstasy-tradition-book         |      |
| 8   | Hidden Lore                                      | suplemento   | 1996 | White Wolf Publishing                                                       | m2-hidden-lore                            |      |
| 9   | Horizon: The Stronghold of Hope                  | ambientación | 1996 | White Wolf Publishing                                                       | m2-horizon-the-stronghold-of-hope         |      |
| 10  | Technocracy: Void Engineers                      | suplemento   | 1996 | White Wolf Publishing                                                       | m2-technocracy-void-engineers             |      |
| 11  | Dreamspeakers Tradition Book                     | suplemento   | 1997 | White Wolf Publishing                                                       | m2-dreamspeakers-tradition-book           |      |
| 12  | Euthanatos Tradition Book                        | suplemento   | 1997 | White Wolf Publishing; La Factoría de Ideas (Eutanatos: libro de Tradición) | m2-euthanatos-tradition-book              |      |
| 13  | Order of Hermes Tradition Book                   | suplemento   | 1997 | White Wolf Publishing                                                       | m2-order-of-hermes-tradition-book         |      |
| 14  | Technocracy: Syndicate                           | suplemento   | 1997 | White Wolf Publishing                                                       | m2-technocracy-syndicate                  |      |
| 15  | The Book of Mirrors: The Mage Storytellers Guide | suplemento   | 1997 | White Wolf Publishing                                                       | m2-book-of-mirrors                        |      |
| 16  | Digital Web 2.0                                  | suplemento   | 1998 | White Wolf Publishing                                                       | m2-digital-web-2-0                        |      |
| 17  | Technomancer's Toybox                            | suplemento   | 1998 | White Wolf Publishing                                                       | m2-technomancers-toybox                   |      |
| 18  | The Orphans Survival Guide                       | suplemento   | 1998 | White Wolf Publishing                                                       | m2-the-orphans-survival-guide             |      |
| 19  | Guide to the Technocracy                         | suplemento   | 1999 | White Wolf Publishing; La Factoría de Ideas (Guía de la Tecnocracia)        | m2-guide-to-the-technocracy               |      |
| 20  | Initiates of the Art                             | suplemento   | 1999 | White Wolf Publishing; La Factoría de Ideas (Iniciados en el arte)          | m2-initiates-of-the-art                   |      |
| 21  | Masters of the Art                               | suplemento   | 1999 | White Wolf Publishing                                                       | m2-masters-of-the-art                     |      |
| 22  | Tales of Magick: Dark Adventure                  | aventura     | 1999 | White Wolf Publishing                                                       | m2-tales-of-magick-dark-adventure         |      |
| 23  | The Spirit Ways                                  | suplemento   | 1999 | White Wolf Publishing                                                       | m2-the-spirit-ways                        |      |
| 24  | World of Darkness: Sorcerer                      | suplemento   | 1997 | White Wolf Publishing                                                       | m2-sorcerer                               |      |

#### Libros de Mago: La Ascensión edición revisada

| #   | Título                                          | Tipo         | Año  | Ediciones                                                                           | Ficha                                             | Nota |
| --- | ----------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------------- | ------------------------------------------------- | ---- |
| 1   | Dead Magic                                      | suplemento   | 2000 | White Wolf Publishing                                                               | mr-dead-magic                                     |      |
| 2   | Dragons of the East                             | suplemento   | 2000 | White Wolf Publishing                                                               | mr-dragons-of-the-east                            |      |
| 3   | Mage Storytellers Companion                     | suplemento   | 2000 | White Wolf Publishing; La Factoría de Ideas (Pantalla de Mago (edición revisada))   | mr-storytellers-companion                         |      |
| 4   | Mage: The Ascension Revised Edition             | básico       | 2000 | White Wolf Publishing; La Factoría de Ideas (Mago: La Ascensión (edición revisada)) | mr-mage-the-ascension                             |      |
| 5   | Sorcerer Revised                                | suplemento   | 2000 | White Wolf Publishing                                                               | mr-sorcerer-revised                               |      |
| 6   | The Bitter Road                                 | aventura     | 2000 | White Wolf Publishing                                                               | mr-the-bitter-road                                |      |
| 7   | Guide to the Traditions                         | suplemento   | 2001 | White Wolf Publishing                                                               | mr-guide-to-the-traditions                        |      |
| 8   | Lost Paths: Ahl-i-Batin & Taftâni               | suplemento   | 2001 | White Wolf Publishing                                                               | mr-lost-paths-ahl-i-batin-and-taftani             |      |
| 9   | The Book of Madness Revised                     | suplemento   | 2001 | White Wolf Publishing                                                               | mr-book-of-madness                                |      |
| 10  | Tradition Book: Akashic Brotherhood             | suplemento   | 2001 | White Wolf Publishing                                                               | mr-tradition-book-akashic-brotherhood             |      |
| 11  | Tradition Book: Celestial Chorus                | suplemento   | 2001 | White Wolf Publishing                                                               | mr-tradition-book-celestial-chorus                |      |
| 12  | Tradition Book: Cult of Ecstasy                 | suplemento   | 2001 | White Wolf Publishing; La Factoría de Ideas (Libro de Tradición: Culto del Éxtasis) | mr-tradition-book-cult-of-ecstasy                 |      |
| 13  | Convention Book: Iteration X                    | suplemento   | 2002 | White Wolf Publishing                                                               | mr-convention-book-iteration-x                    |      |
| 14  | Mage Storytellers Handbook                      | suplemento   | 2002 | White Wolf Publishing                                                               | mr-storytellers-handbook                          |      |
| 15  | Manifesto: Transmissions from the Rogue Council | suplemento   | 2002 | White Wolf Publishing                                                               | mr-manifesto-transmissions-from-the-rogue-council |      |
| 16  | Tradition Book: Dreamspeakers                   | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Cuentasueños: libro de Tradición)      | mr-tradition-book-dreamspeakers                   |      |
| 17  | Tradition Book: Euthanatos                      | suplemento   | 2002 | White Wolf Publishing                                                               | mr-tradition-book-euthanatos                      |      |
| 18  | Tradition Book: Hollow Ones                     | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Libro de Tradición: Huecos)            | mr-tradition-book-hollow-ones                     |      |
| 19  | Dead Magic II: Secrets and Survivors            | suplemento   | 2003 | White Wolf Publishing                                                               | mr-dead-magic-ii-secrets-and-survivors            |      |
| 20  | Forged by Dragon's Fire                         | suplemento   | 2003 | White Wolf Publishing                                                               | mr-forged-by-dragons-fire                         |      |
| 21  | The Fallen Tower: Las Vegas                     | ambientación | 2003 | White Wolf Publishing                                                               | mr-the-fallen-tower-las-vegas                     |      |
| 22  | The Infinite Tapestry                           | suplemento   | 2003 | White Wolf Publishing                                                               | mr-the-infinite-tapestry                          |      |
| 23  | Tradition Book: Order of Hermes                 | suplemento   | 2003 | White Wolf Publishing                                                               | mr-tradition-book-order-of-hermes                 |      |
| 24  | Tradition Book: Sons of Ether                   | suplemento   | 2003 | White Wolf Publishing                                                               | mr-tradition-book-sons-of-ether                   |      |
| 25  | Tradition Book: Verbena                         | suplemento   | 2003 | White Wolf Publishing                                                               | mr-tradition-book-verbena                         |      |
| 26  | Tradition Book: Virtual Adepts                  | suplemento   | 2003 | White Wolf Publishing                                                               | mr-tradition-book-virtual-adepts                  |      |
| 27  | Ascension                                       | suplemento   | 2004 | White Wolf Publishing; La Factoría de Ideas (Ascensión: La hora del juicio)         | mr-ascension                                      |      |
| 28  | Convention Book: N.W.O.                         | suplemento   | 2012 | Onyx Path Publishing                                                                | mr-convention-book-n-w-o                          |      |
| 29  | Convention Book: Progenitors                    | suplemento   | 2013 | Onyx Path Publishing                                                                | mr-convention-book-progenitors                    |      |
| 30  | Convention Book: Syndicate                      | suplemento   | 2013 | Onyx Path Publishing                                                                | mr-convention-book-syndicate                      |      |
| 31  | Convention Book: Void Engineers                 | suplemento   | 2013 | Onyx Path Publishing                                                                | mr-convention-book-void-engineers                 |      |

#### Libros de Mago: La Cruzada

| #   | Título                           | Tipo       | Año  | Ediciones                                                                          | Ficha                               | Nota |
| --- | -------------------------------- | ---------- | ---- | ---------------------------------------------------------------------------------- | ----------------------------------- | ---- |
| 1   | Castles and Covenants            | suplemento | 1998 | White Wolf Publishing; La Factoría de Ideas (Castillos y alianzas)                 | msc-castles-and-covenants           |      |
| 2   | Crusade Lore                     | suplemento | 1998 | White Wolf Publishing; La Factoría de Ideas (Mago: Historias de la Cruzada)        | msc-crusade-lore                    |      |
| 3   | Infernalism: The Path of Screams | suplemento | 1998 | White Wolf Publishing; La Factoría de Ideas (Infernalismo: la senda de los gritos) | msc-infernalism-the-path-of-screams |      |
| 4   | Mage: The Sorcerers Crusade      | básico     | 1998 | White Wolf Publishing; La Factoría de Ideas (Mago: La Cruzada)                     | msc-mage-the-sorcerers-crusade      |      |
| 5   | The Bygone Bestiary              | suplemento | 1998 | White Wolf Publishing; La Factoría de Ideas (Bestiario de antaño)                  | msc-the-bygone-bestiary             |      |
| 6   | The Artisans Handbook            | suplemento | 1999 | White Wolf Publishing; La Factoría de Ideas (El manual de los artesanos)           | msc-the-artisans-handbook           |      |
| 7   | The Sorcerers Crusade Companion  | suplemento | 1999 | White Wolf Publishing; La Factoría de Ideas (La Cruzada Companion)                 | msc-the-sorcerers-crusade-companion |      |
| 8   | The Swashbuckler's Handbook      | suplemento | 2000 | White Wolf Publishing; La Factoría de Ideas (Manual de capa y espada)              | msc-the-swashbucklers-handbook      |      |
| 9   | The Order of Reason              | suplemento | 2001 | White Wolf Publishing; La Factoría de Ideas (La Orden de la Razón)                 | msc-the-order-of-reason             |      |

#### Libros de Edad Oscura: Mago

| #   | Título                   | Tipo       | Año  | Ediciones                                                       | Ficha                       | Nota |
| --- | ------------------------ | ---------- | ---- | --------------------------------------------------------------- | --------------------------- | ---- |
| 1   | Dark Ages: Mage          | básico     | 2002 | White Wolf Publishing; La Factoría de Ideas (Edad Oscura: Mago) | dam-dark-ages-mage          |      |
| 2   | Dark Ages: Mage Grimoire | suplemento | 2003 | White Wolf Publishing                                           | dam-dark-ages-mage-grimoire |      |

### Wraith: El Olvido

Oleada 4 (2026-12-24), tras Mago y con los mismos criterios (wiki de White Wolf y DriveThruRPG; castellano de La Factoría de Ideas en Casa del Libro, cruzado por autor con el wiki, y la Wikipedia en español para el básico). La primera edición (1994-1996), 17 libros; la segunda (1996-1999), 13, y la del 20.º aniversario (Onyx Path, 2018-2020), 4. Siete ediciones de La Factoría: la primera edición no se tradujo, pero sí cinco de sus suplementos. «Wraith: guía del jugador» (1998) va con el Wraith Players Guide por el título; hay otra guía del mismo autor, la Shadow Players Guide. Las fechas de Casa del Libro del 6 de octubre de 1999 son de su alta en el catálogo y no se usan. Fuera: Wraith: The Great War y Orpheus, que son otros juegos (con ficha propia); Oblivion (Mind's Eye Theatre); World of Darkness: Tokyo (con los libros generales, en la edición revisada de Vampiro); ficción, pósteres y lotes. Cuarta parte: Wraith: The Great War (1999), el juego histórico de la línea, sin edición en castellano.

#### Sistemas de Wraith: El Olvido

| #   | Sistema                            | Editoriales                                 | Año  | Deriva de                 | Ficha                    | Nota                                                              |
| --- | ---------------------------------- | ------------------------------------------- | ---- | ------------------------- | ------------------------ | ----------------------------------------------------------------- |
| 1   | Wraith: El Olvido primera edición  | White Wolf Publishing, La Factoría de Ideas | 1994 | vampire-the-masquerade-2e | wraith-the-oblivion-1e   | Sin traducir; La Factoría de Ideas sacó cinco de sus suplementos. |
| 2   | Wraith: El Olvido segunda edición  | White Wolf Publishing, La Factoría de Ideas | 1996 | wraith-the-oblivion-1e    | wraith-the-oblivion-2e   | La Factoría de Ideas en castellano (1997).                        |
| 3   | Wraith: El Olvido 20.º aniversario | Onyx Path Publishing                        | 2018 | wraith-the-oblivion-2e    | wraith-the-oblivion-20th | Sin edición en castellano.                                        |
| 4   | Wraith: The Great War              | White Wolf Publishing                       | 1999 | wraith-the-oblivion-2e    | wraith-the-great-war     | Sin edición en castellano.                                        |

#### Libros de Wraith: El Olvido primera edición

| #   | Título                          | Tipo         | Año  | Ediciones                                                                        | Ficha                               | Nota |
| --- | ------------------------------- | ------------ | ---- | -------------------------------------------------------------------------------- | ----------------------------------- | ---- |
| 1   | Haunts                          | suplemento   | 1994 | White Wolf Publishing                                                            | wo1-haunts                          |      |
| 2   | Love Beyond Death               | suplemento   | 1994 | White Wolf Publishing                                                            | wo1-love-beyond-death               |      |
| 3   | Midnight Express                | aventura     | 1994 | White Wolf Publishing; La Factoría de Ideas (Wraith: Expreso de medianoche)      | wo1-midnight-express                |      |
| 4   | Necropolis: Atlanta             | ambientación | 1994 | White Wolf Publishing                                                            | wo1-necropolis-atlanta              |      |
| 5   | Wraith Storytellers Kit         | suplemento   | 1994 | White Wolf Publishing                                                            | wo1-storytellers-kit                |      |
| 6   | Wraith: The Oblivion            | básico       | 1994 | White Wolf Publishing                                                            | wo1-wraith-the-oblivion             |      |
| 7   | Dark Kingdom of Jade            | ambientación | 1995 | White Wolf Publishing; La Factoría de Ideas (El oscuro reino de Jade)            | wo1-dark-kingdom-of-jade            |      |
| 8   | Dark Reflections: Spectres      | suplemento   | 1995 | White Wolf Publishing; La Factoría de Ideas (Wraith: Espectros)                  | wo1-dark-reflections-spectres       |      |
| 9   | Guildbook: Artificers           | suplemento   | 1995 | White Wolf Publishing; La Factoría de Ideas (Wraith: libro de Gremio, Artesanos) | wo1-guildbook-artificers            |      |
| 10  | Guildbook: Masquers             | suplemento   | 1995 | White Wolf Publishing                                                            | wo1-guildbook-masquers              |      |
| 11  | The Hierarchy                   | suplemento   | 1995 | White Wolf Publishing                                                            | wo1-the-hierarchy                   |      |
| 12  | The Quick & the Dead            | suplemento   | 1995 | White Wolf Publishing                                                            | wo1-the-quick-and-the-dead          |      |
| 13  | The Sea of Shadows              | ambientación | 1995 | White Wolf Publishing                                                            | wo1-the-sea-of-shadows              |      |
| 14  | Wraith Players Guide            | suplemento   | 1995 | White Wolf Publishing; La Factoría de Ideas (Wraith: guía del jugador)           | wo1-wraith-players-guide            |      |
| 15  | Dark Kingdom of Jade Adventures | aventura     | 1996 | White Wolf Publishing                                                            | wo1-dark-kingdom-of-jade-adventures |      |
| 16  | Guildbook: Sandmen              | suplemento   | 1996 | White Wolf Publishing                                                            | wo1-guildbook-sandmen               |      |
| 17  | The Risen                       | suplemento   | 1996 | White Wolf Publishing                                                            | wo1-the-risen                       |      |

#### Libros de Wraith: El Olvido segunda edición

| #   | Título                              | Tipo         | Año  | Ediciones                                                                 | Ficha                                  | Nota |
| --- | ----------------------------------- | ------------ | ---- | ------------------------------------------------------------------------- | -------------------------------------- | ---- |
| 1   | Buried Secrets                      | suplemento   | 1996 | White Wolf Publishing; La Factoría de Ideas (Wraith: Secretos enterrados) | wo2-buried-secrets                     |      |
| 2   | Wraith: The Oblivion Second Edition | básico       | 1996 | White Wolf Publishing; La Factoría de Ideas (Wraith: El Olvido)           | wo2-wraith-the-oblivion                |      |
| 3   | Charnel Houses of Europe: The Shoah | ambientación | 1997 | White Wolf Publishing                                                     | wo2-charnel-houses-of-europe-the-shoah |      |
| 4   | Guildbook: Haunters                 | suplemento   | 1997 | White Wolf Publishing                                                     | wo2-guildbook-haunters                 |      |
| 5   | Guildbook: Pardoners and Puppeteers | suplemento   | 1997 | White Wolf Publishing                                                     | wo2-guildbook-pardoners-and-puppeteers |      |
| 6   | Mediums: Speakers with the Dead     | suplemento   | 1997 | White Wolf Publishing                                                     | wo2-mediums-speakers-with-the-dead     |      |
| 7   | Shadow Players Guide                | suplemento   | 1997 | White Wolf Publishing                                                     | wo2-shadow-players-guide               |      |
| 8   | Doomslayers: Into the Labyrinth     | suplemento   | 1998 | White Wolf Publishing                                                     | wo2-doomslayers-into-the-labyrinth     |      |
| 9   | Ghost Towns                         | ambientación | 1998 | White Wolf Publishing                                                     | wo2-ghost-towns                        |      |
| 10  | Guildbook: Spooks and Oracles       | suplemento   | 1998 | White Wolf Publishing                                                     | wo2-guildbook-spooks-and-oracles       |      |
| 11  | Renegades                           | suplemento   | 1998 | White Wolf Publishing                                                     | wo2-renegades                          |      |
| 12  | The Book of Legions                 | suplemento   | 1998 | White Wolf Publishing                                                     | wo2-the-book-of-legions                |      |
| 13  | Ends of Empire                      | suplemento   | 1999 | White Wolf Publishing                                                     | wo2-ends-of-empire                     |      |

#### Libros de Wraith: El Olvido 20.º aniversario

| #   | Título                                                           | Tipo       | Año  | Ediciones            | Ficha                                   | Nota |
| --- | ---------------------------------------------------------------- | ---------- | ---- | -------------------- | --------------------------------------- | ---- |
| 1   | Handbook for the Recently Deceased                               | suplemento | 2018 | Onyx Path Publishing | wo20-handbook-for-the-recently-deceased |      |
| 2   | Wraith: The Oblivion 20th Anniversary Edition                    | básico     | 2018 | Onyx Path Publishing | wo20-wraith-the-oblivion                |      |
| 3   | The Book of Oblivion                                             | suplemento | 2019 | Onyx Path Publishing | wo20-the-book-of-oblivion               |      |
| 4   | Wraith: The Oblivion 20th Anniversary Edition Storyteller Screen | suplemento | 2020 | Onyx Path Publishing | wo20-storyteller-screen                 |      |
| 5   | World of Darkness: Ghost Hunters                                 | básico     | 2021 | Onyx Path Publishing | wo20-ghost-hunters                      |      |
| 6   | World of Darkness: Ghost Hunters Storyteller Screen              | suplemento | 2021 | Onyx Path Publishing | wo20-ghost-hunters-screen               |      |
| 7   | The Longest Night: A Ghost Hunters Jumpstart                     | inicio     | 2022 | Onyx Path Publishing | wo20-the-longest-night                  |      |
| 8   | World of Darkness: Paranormal Investigator's Handbook            | suplemento | 2022 | Onyx Path Publishing | wo20-paranormal-investigators-handbook  |      |

#### Libros de Wraith: The Great War

| #   | Título                | Tipo   | Año  | Ediciones             | Ficha                    | Nota |
| --- | --------------------- | ------ | ---- | --------------------- | ------------------------ | ---- |
| 1   | Wraith: The Great War | básico | 1999 | White Wolf Publishing | wgw-wraith-the-great-war |      |

### Changeling: El Ensueño

Oleada 4 (2026-12-24), tras Wraith y con los mismos criterios. El castellano sale de la lista de ediciones internacionales del wiki de White Wolf, que da el libro inglés de cada traducción de La Factoría de Ideas, y los ISBN de Casa del Libro; cuatro no aparecen en ninguna tienda y van sin ISBN, con el wiki como fuente. La primera edición (1995-1997), 14 libros; la segunda (1997-2001), 18, y la del 20.º aniversario (Onyx Path, 2017-2020), 5. Veinte ediciones de La Factoría, de la primera y de la segunda. Fuera: The Shining Host y su guía (Mind's Eye Theatre), ficción, pósteres y lotes. Las fechas de Casa del Libro de octubre de 1999 y enero de 2000 son de su alta en el catálogo y no se usan. Dark Ages: Fae (2004), con la edición de La Factoría de Ideas.

#### Sistemas de Changeling: El Ensueño

| #   | Sistema                                 | Editoriales                                 | Año  | Deriva de                  | Ficha                        | Nota                                                              |
| --- | --------------------------------------- | ------------------------------------------- | ---- | -------------------------- | ---------------------------- | ----------------------------------------------------------------- |
| 1   | Changeling: El Ensueño primera edición  | White Wolf Publishing, La Factoría de Ideas | 1995 | vampire-the-masquerade-2e  | changeling-the-dreaming-1e   | Sin traducir; La Factoría de Ideas sacó nueve de sus suplementos. |
| 2   | Changeling: El Ensueño segunda edición  | White Wolf Publishing, La Factoría de Ideas | 1997 | changeling-the-dreaming-1e | changeling-the-dreaming-2e   | La Factoría de Ideas en castellano (1998-2004).                   |
| 3   | Changeling: El Ensueño 20.º aniversario | Onyx Path Publishing                        | 2017 | changeling-the-dreaming-2e | changeling-the-dreaming-20th | Sin edición en castellano.                                        |
| 4   | Edad Oscura: Hadas                      | White Wolf Publishing, La Factoría de Ideas | 2004 | dark-ages-vampire          | dark-ages-fae                | La Factoría de Ideas en castellano.                               |

#### Libros de Changeling: El Ensueño primera edición

| #   | Título                             | Tipo         | Año  | Ediciones                                                                          | Ficha                                 | Nota |
| --- | ---------------------------------- | ------------ | ---- | ---------------------------------------------------------------------------------- | ------------------------------------- | ---- |
| 1   | Book of Storyteller Secrets        | suplemento   | 1995 | White Wolf Publishing; La Factoría de Ideas (El síndrome Quijote)                  | ct1-book-of-storyteller-secrets       |      |
| 2   | Changeling: The Dreaming           | básico       | 1995 | White Wolf Publishing                                                              | ct1-changeling-the-dreaming           |      |
| 3   | Freeholds & Hidden Glens           | suplemento   | 1995 | White Wolf Publishing                                                              | ct1-freeholds-and-hidden-glens        |      |
| 4   | Immortal Eyes: The Toybox          | ambientación | 1995 | White Wolf Publishing; La Factoría de Ideas (Ojos inmortales: la caja de juguetes) | ct1-immortal-eyes-the-toybox          |      |
| 5   | Nobles: The Shining Host           | suplemento   | 1995 | White Wolf Publishing; La Factoría de Ideas (Nobles: la hueste resplandeciente)    | ct1-nobles-the-shining-host           |      |
| 6   | The Autumn People                  | suplemento   | 1995 | White Wolf Publishing; La Factoría de Ideas (La gente de otoño)                    | ct1-the-autumn-people                 |      |
| 7   | Changeling Players Guide           | suplemento   | 1996 | White Wolf Publishing; La Factoría de Ideas (Changeling: guía del jugador)         | ct1-changeling-players-guide          |      |
| 8   | Immortal Eyes: Court of All Kings  | ambientación | 1996 | White Wolf Publishing                                                              | ct1-immortal-eyes-court-of-all-kings  |      |
| 9   | Immortal Eyes: Shadows on the Hill | ambientación | 1996 | White Wolf Publishing                                                              | ct1-immortal-eyes-shadows-on-the-hill |      |
| 10  | Kithbook: Trolls                   | suplemento   | 1996 | White Wolf Publishing; La Factoría de Ideas (Trolls: libro de linaje)              | ct1-kithbook-trolls                   |      |
| 11  | Isle of the Mighty                 | ambientación | 1997 | White Wolf Publishing; La Factoría de Ideas (La isla de los poderosos)             | ct1-isle-of-the-mighty                |      |
| 12  | Kithbook: Sluagh                   | suplemento   | 1997 | White Wolf Publishing                                                              | ct1-kithbook-sluagh                   |      |
| 13  | The Enchanted                      | suplemento   | 1997 | White Wolf Publishing; La Factoría de Ideas (Los encantados)                       | ct1-the-enchanted                     |      |
| 14  | The Shadow Court                   | suplemento   | 1997 | White Wolf Publishing; La Factoría de Ideas (La corte sombría)                     | ct1-the-shadow-court                  |      |

#### Libros de Changeling: El Ensueño segunda edición

| #   | Título                                        | Tipo         | Año  | Ediciones                                                                               | Ficha                                           | Nota |
| --- | --------------------------------------------- | ------------ | ---- | --------------------------------------------------------------------------------------- | ----------------------------------------------- | ---- |
| 1   | Book of Lost Dreams                           | suplemento   | 1997 | White Wolf Publishing; La Factoría de Ideas (Libro de los sueños perdidos)              | ct2-book-of-lost-dreams                         |      |
| 2   | Changeling: The Dreaming Second Edition       | básico       | 1997 | White Wolf Publishing; La Factoría de Ideas (Changeling: El Ensueño)                    | ct2-changeling-the-dreaming                     |      |
| 3   | Dreams and Nightmares                         | suplemento   | 1997 | White Wolf Publishing; La Factoría de Ideas (Sueños y pesadillas)                       | ct2-dreams-and-nightmares                       |      |
| 4   | Kithbook: Nockers                             | suplemento   | 1997 | White Wolf Publishing                                                                   | ct2-kithbook-nockers                            |      |
| 5   | Changeling Storytellers Guide                 | suplemento   | 1998 | White Wolf Publishing; La Factoría de Ideas (Guía del Narrador)                         | ct2-changeling-storytellers-guide               |      |
| 6   | Inanimae: The Secret Way                      | suplemento   | 1998 | White Wolf Publishing; La Factoría de Ideas (Inanimae: la senda secreta)                | ct2-inanimae-the-secret-way                     |      |
| 7   | Kingdom of Willows                            | ambientación | 1998 | White Wolf Publishing                                                                   | ct2-kingdom-of-willows                          |      |
| 8   | Kithbook: Satyrs                              | suplemento   | 1998 | White Wolf Publishing                                                                   | ct2-kithbook-satyrs                             |      |
| 9   | Land of Eight Million Dreams                  | ambientación | 1998 | White Wolf Publishing; La Factoría de Ideas (La tierra de los ocho millones de sueños)  | ct2-land-of-eight-million-dreams                |      |
| 10  | Noblesse Oblige: The Book of Houses           | suplemento   | 1998 | White Wolf Publishing; La Factoría de Ideas (Nobleza obliga: el libro de las casas)     | ct2-noblesse-oblige-the-book-of-houses          |      |
| 11  | Book of Lost Houses: The Second Coming        | suplemento   | 1999 | White Wolf Publishing                                                                   | ct2-book-of-lost-houses-the-second-coming       |      |
| 12  | Kithbook: Pooka                               | suplemento   | 1999 | White Wolf Publishing                                                                   | ct2-kithbook-pooka                              |      |
| 13  | Pour L'Amour et Liberte: The Book of Houses 2 | suplemento   | 1999 | White Wolf Publishing                                                                   | ct2-pour-lamour-et-liberte-the-book-of-houses-2 |      |
| 14  | The Fool's Luck: The Way of the Commoner      | suplemento   | 1999 | White Wolf Publishing; La Factoría de Ideas (La suerte del bufón: la senda del plebeyo) | ct2-the-fools-luck-the-way-of-the-commoner      |      |
| 15  | Denizens of the Dreaming                      | suplemento   | 2000 | White Wolf Publishing; La Factoría de Ideas (Moradores del Ensueño)                     | ct2-denizens-of-the-dreaming                    |      |
| 16  | Kithbook: Redcaps                             | suplemento   | 2000 | White Wolf Publishing; La Factoría de Ideas (Redcaps: libro de linaje)                  | ct2-kithbook-redcaps                            |      |
| 17  | Kithbook: Eshu                                | suplemento   | 2001 | White Wolf Publishing; La Factoría de Ideas (Eshu: libro de linaje)                     | ct2-kithbook-eshu                               |      |
| 18  | War in Concordia: The Shattered Dream         | suplemento   | 2001 | White Wolf Publishing                                                                   | ct2-war-in-concordia-the-shattered-dream        |      |

#### Libros de Changeling: El Ensueño 20.º aniversario

| #   | Título                                                                 | Tipo       | Año  | Ediciones            | Ficha                        | Nota |
| --- | ---------------------------------------------------------------------- | ---------- | ---- | -------------------- | ---------------------------- | ---- |
| 1   | Changeling: The Dreaming 20th Anniversary Edition                      | básico     | 2017 | Onyx Path Publishing | ct20-changeling-the-dreaming |      |
| 2   | Book of Freeholds                                                      | suplemento | 2018 | Onyx Path Publishing | ct20-book-of-freeholds       |      |
| 3   | Kithbook: Boggans                                                      | suplemento | 2018 | Onyx Path Publishing | ct20-kithbook-boggans        |      |
| 4   | Changeling: The Dreaming 20th Anniversary Edition Player's Guide       | suplemento | 2019 | Onyx Path Publishing | ct20-players-guide           |      |
| 5   | Changeling: The Dreaming 20th Anniversary Edition Storyteller's Screen | suplemento | 2020 | Onyx Path Publishing | ct20-storytellers-screen     |      |

#### Libros de Edad Oscura: Hadas

| #   | Título         | Tipo   | Año  | Ediciones                                                        | Ficha             | Nota |
| --- | -------------- | ------ | ---- | ---------------------------------------------------------------- | ----------------- | ---- |
| 1   | Dark Ages: Fae | básico | 2004 | White Wolf Publishing; La Factoría de Ideas (Edad Oscura: Hadas) | daf-dark-ages-fae |      |

### Cazador: La Venganza

Oleada 4 (2026-12-24), tras Changeling y con los mismos criterios (wiki de White Wolf y DriveThruRPG; castellano de La Factoría de Ideas en Casa del Libro, cruzado por autor con el wiki, y de Nosolorol en su tienda y en Casa del Libro). La edición de 1999 (1999-2003), 23 libros, ocho con edición de La Factoría; la quinta edición (Renegade, 2022-2025), 10 libros, siete con edición de Nosolorol. Fuera: Laws of the Reckoning (Mind's Eye Theatre), el material gratuito de la quinta edición, el juego de dados de Nosolorol, ficción, videojuegos y lotes. Cazadores cazados (La Factoría, 2000) es de Vampiro. La fecha de Casa del Libro del básico de La Factoría (10 de enero de 2000) es de su alta en el catálogo. Dark Ages: Inquisitor (2002-2004), el básico y su Companion, los dos con edición de La Factoría de Ideas.

#### Sistemas de Cazador: La Venganza

| #   | Sistema                             | Editoriales                                 | Año  | Deriva de                      | Ficha                   | Nota                                            |
| --- | ----------------------------------- | ------------------------------------------- | ---- | ------------------------------ | ----------------------- | ----------------------------------------------- |
| 1   | Cazador: La Venganza                | White Wolf Publishing, La Factoría de Ideas | 1999 | vampire-the-masquerade-revised | hunter-the-reckoning    | La Factoría de Ideas en castellano (2000-2003). |
| 2   | Cazador: La Venganza quinta edición | Renegade Game Studios, Nosolorol            | 2022 | hunter-the-reckoning           | hunter-the-reckoning-5e | Nosolorol en castellano (2024-2026).            |
| 3   | Edad Oscura: Inquisidor             | White Wolf Publishing, La Factoría de Ideas | 2002 | dark-ages-vampire              | dark-ages-inquisitor    | La Factoría de Ideas en castellano (2004-2007). |

#### Libros de Cazador: La Venganza

| #   | Título                              | Tipo         | Año  | Ediciones                                                                              | Ficha                      | Nota |
| --- | ----------------------------------- | ------------ | ---- | -------------------------------------------------------------------------------------- | -------------------------- | ---- |
| 1   | Hunter Storytellers Companion       | suplemento   | 1999 | White Wolf Publishing; La Factoría de Ideas (Cazador: La Venganza: libro del Narrador) | htr-storytellers-companion |      |
| 2   | Hunter Survival Guide               | suplemento   | 1999 | White Wolf Publishing                                                                  | htr-hunter-survival-guide  |      |
| 3   | Hunter: The Reckoning               | básico       | 1999 | White Wolf Publishing; La Factoría de Ideas (Cazador: La Venganza)                     | htr-hunter-the-reckoning   |      |
| 4   | Hunter Book: Avenger                | suplemento   | 2000 | White Wolf Publishing                                                                  | htr-hunter-book-avenger    |      |
| 5   | Hunter Book: Defender               | suplemento   | 2000 | White Wolf Publishing                                                                  | htr-hunter-book-defender   |      |
| 6   | Hunter Book: Innocent               | suplemento   | 2000 | White Wolf Publishing                                                                  | htr-hunter-book-innocent   |      |
| 7   | Hunter Book: Judge                  | suplemento   | 2000 | White Wolf Publishing                                                                  | htr-hunter-book-judge      |      |
| 8   | Hunter Book: Martyr                 | suplemento   | 2000 | White Wolf Publishing                                                                  | htr-hunter-book-martyr     |      |
| 9   | The Walking Dead                    | suplemento   | 2000 | White Wolf Publishing; La Factoría de Ideas (Muertos vivientes)                        | htr-the-walking-dead       |      |
| 10  | Hunter Book: Hermit                 | suplemento   | 2001 | White Wolf Publishing                                                                  | htr-hunter-book-hermit     |      |
| 11  | Hunter Book: Visionary              | suplemento   | 2001 | White Wolf Publishing                                                                  | htr-hunter-book-visionary  |      |
| 12  | Hunter Storytellers Handbook        | suplemento   | 2001 | White Wolf Publishing                                                                  | htr-storytellers-handbook  |      |
| 13  | Hunter: Holy War                    | ambientación | 2001 | White Wolf Publishing; La Factoría de Ideas (Cazador: Guerra santa)                    | htr-hunter-holy-war        |      |
| 14  | Hunter: The Reckoning Players Guide | suplemento   | 2001 | White Wolf Publishing; La Factoría de Ideas (Cazador: La Venganza: guía del jugador)   | htr-players-guide          |      |
| 15  | Fall From Grace                     | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Caída del paraíso)                        | htr-fall-from-grace        |      |
| 16  | First Contact                       | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Cazador: La Venganza: primer contacto)    | htr-first-contact          |      |
| 17  | Hunter Book: Wayward                | suplemento   | 2002 | White Wolf Publishing                                                                  | htr-hunter-book-wayward    |      |
| 18  | Hunter: Utopia                      | suplemento   | 2002 | White Wolf Publishing                                                                  | htr-hunter-utopia          |      |
| 19  | The Moonstruck                      | suplemento   | 2002 | White Wolf Publishing                                                                  | htr-the-moonstruck         |      |
| 20  | The Nocturnal                       | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Los nocturnos)                            | htr-the-nocturnal          |      |
| 21  | The Infernal                        | suplemento   | 2003 | White Wolf Publishing                                                                  | htr-the-infernal           |      |
| 22  | The Spellbound                      | suplemento   | 2003 | White Wolf Publishing                                                                  | htr-the-spellbound         |      |
| 23  | Urban Legends                       | suplemento   | 2003 | White Wolf Publishing                                                                  | htr-urban-legends          |      |

#### Libros de Cazador: La Venganza quinta edición

| #   | Título                            | Tipo         | Año  | Ediciones                                                                                                       | Ficha                     | Nota |
| --- | --------------------------------- | ------------ | ---- | --------------------------------------------------------------------------------------------------------------- | ------------------------- | ---- |
| 1   | Hunter: The Reckoning 5th Edition | básico       | 2022 | Renegade Game Studios; Nosolorol (Cazador: La Venganza); Nosolorol (Cazador: La Venganza (edición de bolsillo)) | h5-hunter-the-reckoning   |      |
| 2   | Cold Case                         | aventura     | 2023 | Renegade Game Studios; Nosolorol (Caso sin resolver)                                                            | h5-cold-case              |      |
| 3   | His Last Trick                    | aventura     | 2023 | Renegade Game Studios; Nosolorol (Su último truco)                                                              | h5-his-last-trick         |      |
| 4   | Lines Drawn in Blood              | aventura     | 2023 | Renegade Game Studios; Nosolorol (Líneas trazadas en sangre)                                                    | h5-lines-drawn-in-blood   |      |
| 5   | Storyteller Screen Kit            | suplemento   | 2023 | Renegade Game Studios; Nosolorol (Cazador: pantalla del Narrador y kit de herramientas)                         | h5-storyteller-screen-kit |      |
| 6   | Alma Maters                       | ambientación | 2024 | Renegade Game Studios; Nosolorol (Alma Mater)                                                                   | h5-alma-maters            |      |
| 7   | Life Imitates Art                 | aventura     | 2024 | Renegade Game Studios                                                                                           | h5-life-imitates-art      |      |
| 8   | Monster Hunting 101               | aventura     | 2024 | Renegade Game Studios                                                                                           | h5-monster-hunting-101    |      |
| 9   | Apostates                         | suplemento   | 2025 | Renegade Game Studios                                                                                           | h5-apostates              |      |
| 10  | Incognito Report                  | suplemento   | 2025 | Renegade Game Studios                                                                                           | h5-incognito-report       |      |

#### Libros de Edad Oscura: Inquisidor

| #   | Título                          | Tipo       | Año  | Ediciones                                                                      | Ficha                              | Nota |
| --- | ------------------------------- | ---------- | ---- | ------------------------------------------------------------------------------ | ---------------------------------- | ---- |
| 1   | Dark Ages: Inquisitor           | básico     | 2002 | White Wolf Publishing; La Factoría de Ideas (Inquisidor: Edad Oscura)          | dai-dark-ages-inquisitor           |      |
| 2   | Dark Ages: Inquisitor Companion | suplemento | 2004 | White Wolf Publishing; La Factoría de Ideas (Edad Oscura: guía del inquisidor) | dai-dark-ages-inquisitor-companion |      |

### Momia: La Resurrección

Oleada 4 (2026-12-24), con los mismos criterios que el resto del Mundo de Tinieblas (wiki de White Wolf y DriveThruRPG; castellano de La Factoría de Ideas según la lista de ediciones internacionales del wiki, con los ISBN de Casa del Libro). Los dos libros de la línea (2001-2002), con el básico de La Factoría. Fuera: Laws of the Resurrection (Mind's Eye Theatre), la trilogía del Año del Escarabajo (ficción) y los dos libros de momias de Mundo de Tinieblas (1992 y 1997), que están en la primera y la segunda edición de Vampiro con el resto de libros generales.

#### Sistemas de Momia: La Resurrección

| #   | Sistema                | Editoriales                                 | Año  | Deriva de                      | Ficha                  | Nota                                       |
| --- | ---------------------- | ------------------------------------------- | ---- | ------------------------------ | ---------------------- | ------------------------------------------ |
| 1   | Momia: La Resurrección | White Wolf Publishing, La Factoría de Ideas | 2001 | vampire-the-masquerade-revised | mummy-the-resurrection | La Factoría de Ideas en castellano (2002). |

#### Libros de Momia: La Resurrección

| #   | Título                  | Tipo       | Año  | Ediciones                                                            | Ficha                      | Nota |
| --- | ----------------------- | ---------- | ---- | -------------------------------------------------------------------- | -------------------------- | ---- |
| 1   | Mummy: The Resurrection | básico     | 2001 | White Wolf Publishing; La Factoría de Ideas (Momia: La Resurrección) | mtr-mummy-the-resurrection |      |
| 2   | Mummy Players Guide     | suplemento | 2002 | White Wolf Publishing                                                | mtr-mummy-players-guide    |      |

### Demonio: La Caída

Oleada 4 (2026-12-24), con los mismos criterios que el resto del Mundo de Tinieblas (wiki de White Wolf y DriveThruRPG; castellano de La Factoría de Ideas según la lista de ediciones internacionales del wiki, con los ISBN de Casa del Libro). Los diez libros de la línea (2002-2003), seis con edición de La Factoría; la pantalla no sale en ninguna tienda y va sin ISBN, con el wiki como fuente. Fuera: las novelas y la antología (La sombra de Lucifer, La huida del paraíso), la guía de conversión a Demon: The Descent, los dados y las camisetas.

#### Sistemas de Demonio: La Caída

| #   | Sistema           | Editoriales                                 | Año  | Deriva de                      | Ficha            | Nota                                            |
| --- | ----------------- | ------------------------------------------- | ---- | ------------------------------ | ---------------- | ----------------------------------------------- |
| 1   | Demonio: La Caída | White Wolf Publishing, La Factoría de Ideas | 2002 | vampire-the-masquerade-revised | demon-the-fallen | La Factoría de Ideas en castellano (2003-2005). |

#### Libros de Demonio: La Caída

| #   | Título                       | Tipo         | Año  | Ediciones                                                                 | Ficha                      | Nota |
| --- | ---------------------------- | ------------ | ---- | ------------------------------------------------------------------------- | -------------------------- | ---- |
| 1   | Demon Storytellers Companion | suplemento   | 2002 | White Wolf Publishing; La Factoría de Ideas (Demonio: La Caída: pantalla) | dtf-storytellers-companion |      |
| 2   | Demon: The Fallen            | básico       | 2002 | White Wolf Publishing; La Factoría de Ideas (Demonio: La Caída)           | dtf-demon-the-fallen       |      |
| 3   | City of Angels               | ambientación | 2003 | White Wolf Publishing; La Factoría de Ideas (Ciudad de ángeles)           | dtf-city-of-angels         |      |
| 4   | Damned and Deceived          | suplemento   | 2003 | White Wolf Publishing                                                     | dtf-damned-and-deceived    |      |
| 5   | Days of Fire                 | aventura     | 2003 | White Wolf Publishing                                                     | dtf-days-of-fire           |      |
| 6   | Demon Players Guide          | suplemento   | 2003 | White Wolf Publishing                                                     | dtf-demon-players-guide    |      |
| 7   | Earthbound                   | suplemento   | 2003 | White Wolf Publishing; La Factoría de Ideas (Encadenados)                 | dtf-earthbound             |      |
| 8   | Fear to Tread                | aventura     | 2003 | White Wolf Publishing; La Factoría de Ideas (Miedo a vivir)               | dtf-fear-to-tread          |      |
| 9   | Houses of the Fallen         | suplemento   | 2003 | White Wolf Publishing                                                     | dtf-houses-of-the-fallen   |      |
| 10  | Saviors and Destroyers       | suplemento   | 2003 | White Wolf Publishing; La Factoría de Ideas (Salvadores destructores)     | dtf-saviors-and-destroyers |      |

### Orpheus

Oleada 4 (2026-12-24), con los mismos criterios que el resto del Mundo de Tinieblas (wiki de White Wolf y DriveThruRPG; castellano de La Factoría de Ideas según la lista de ediciones internacionales del wiki, con los ISBN de Casa del Libro). Los seis libros de la línea (2003-2004), cuatro con edición de La Factoría. El wiki fecha en 2004 las traducciones, pero Casa del Libro da 2005 y 2007 para los suplementos, así que solo el básico lleva fecha. Fuera: la antología Caza de muertos y el material promocional.

#### Sistemas de Orpheus

| #   | Sistema | Editoriales                                 | Año  | Deriva de              | Ficha   | Nota                                |
| --- | ------- | ------------------------------------------- | ---- | ---------------------- | ------- | ----------------------------------- |
| 1   | Orpheus | White Wolf Publishing, La Factoría de Ideas | 2003 | wraith-the-oblivion-2e | orpheus | La Factoría de Ideas en castellano. |

#### Libros de Orpheus

| #   | Título              | Tipo       | Año  | Ediciones                                                               | Ficha                   | Nota |
| --- | ------------------- | ---------- | ---- | ----------------------------------------------------------------------- | ----------------------- | ---- |
| 1   | Crusade of Ashes    | suplemento | 2003 | White Wolf Publishing; La Factoría de Ideas (La cruzada de las cenizas) | orp-crusade-of-ashes    |      |
| 2   | Orpheus             | básico     | 2003 | White Wolf Publishing; La Factoría de Ideas (Orpheus: No mires atrás)   | orp-orpheus             |      |
| 3   | Shades of Gray      | suplemento | 2003 | White Wolf Publishing; La Factoría de Ideas (Orpheus: Matices de gris)  | orp-shades-of-gray      |      |
| 4   | Shadow Games        | suplemento | 2003 | White Wolf Publishing; La Factoría de Ideas (Sombras chinescas)         | orp-shadow-games        |      |
| 5   | End Game            | suplemento | 2004 | White Wolf Publishing                                                   | orp-end-game            |      |
| 6   | The Orphan-Grinders | suplemento | 2004 | White Wolf Publishing                                                   | orp-the-orphan-grinders |      |

## Ediciones anteriores de D&D

Sección propia en `/ediciones` (no forma parte de «Otros juegos de rol»),
aunque sus fichas se guardan en `data/rol/` con el mismo modelo. Entran los
libros impresos de Wizards of the Coast de cada edición, aunque solo salieran
en inglés, con su edición de Devir si la hubo. No llevan enlaces de compra.
Fuera: miniaturas, Dungeon Tiles, pantallas, hojas de personaje, revistas,
packs que solo reúnen libros ya publicados (el Player's Kit de 2006),
aventuras solo digitales y material con licencia de otras editoriales
(Dragonlance de Sovereign Press).

### Ediciones

| #   | Edición          | Editorial            | Año  | Licencias                           | Deriva de                  | Castellano                                | Fuente                                                                                                                               | Ficha        | Nota                                          |
| --- | ---------------- | -------------------- | ---- | ----------------------------------- | -------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------ | --------------------------------------------- |
| 1   | D&D 3.ª edición  | Wizards of the Coast | 2000 | SRD 3.0 (OGL)                       | —                          | sí (Devir)                                | [SRD 3.0 en wizards.com (copia de 2001)](https://web.archive.org/web/20010429025529/http://www.wizards.com:80/D20/article.asp?x=srd) | dnd-3e       |                                               |
| 2   | D&D 3.5          | Wizards of the Coast | 2003 | SRD 3.5 (OGL 1.0a)                  | D&D 3.ª edición: revisión  | sí (Devir)                                | [SRD 3.5 (copia del original)](https://archive.org/details/dnd35srd)                                                                 | dnd-3-5      | Pasa de «Otros juegos de rol» a esta sección. |
| 3   | D&D 4.ª edición  | Wizards of the Coast | 2008 | — (Game System License, no abierta) | D&D 3.5: cambio mayor      | sí (Devir, básicos y algunos suplementos) | [wizards.com (copia de 2008)](https://web.archive.org/web/2008/http://www.wizards.com/dnd/)                                          | dnd-4e       |                                               |
| 4   | AD&D 2.ª edición | TSR                  | 1989 | —                                   | AD&D 1.ª edición: revisión | sí (Zinco, Martínez Roca)                 | [TSR Archive](https://www.tsrarchive.com/add/add.html)                                                                               | dnd-add2     |                                               |
| 5   | AD&D 1.ª edición | TSR                  | 1977 | D&D original: compatible            | —                          | sí (Timun Mas, dos libros de Dragonlance) | [TSR Archive](https://www.tsrarchive.com/add/add.html)                                                                               | dnd-add1     |                                               |
| 6   | D&D básico       | TSR                  | 1977 | —                                   | D&D original: compatible   | sí (Dalmau Carles Pla, Borrás Plana)      | [TSR Archive](https://www.tsrarchive.com/dd/dd.html)                                                                                 | dnd-basic    |                                               |
| 7   | D&D original     | TSR                  | 1974 | —                                   | —                          | no consta                                 | [TSR Archive](https://www.tsrarchive.com/dd/dd.html)                                                                                 | dnd-original |                                               |

### Libros

Fuentes de la lista: [libros de reglas](https://en.wikipedia.org/wiki/List_of_Dungeons_%26_Dragons_rulebooks#Dungeons_&_Dragons_3rd_edition_and_v3.5),
[Reinos Olvidados](https://en.wikipedia.org/wiki/List_of_Forgotten_Realms_modules_and_sourcebooks),
[Eberron](https://en.wikipedia.org/wiki/List_of_Eberron_modules_and_sourcebooks) y
[aventuras](https://en.wikipedia.org/wiki/List_of_Dungeons_%26_Dragons_adventures) de
Wikipedia en inglés, y el [archivo de TSR Archive](https://tsrarchive.com/3e/3e2.html)
(consultados el 2026-11-19). Ediciones de Devir según las listas de
[ArchiRoleros](https://archiroleros.com/threads/todo-lo-publicado-de-d-d-en-espa%C3%B1a.872/)
y [RolRoyce](https://www.rolroyce.com/rol/DDP/librosDD.php); cada una se
confirma con fuente al hacer su ficha. Las posteriores a mediados de 2004, que ya no están en
el catálogo archivado de Devir, con la ficha de
[todostuslibros.com](https://www.todostuslibros.com/) (base de datos de las
librerías). Fecha e ISBN de la edición en inglés
según Wikipedia, por confirmar con la página archivada de wizards.com.

Libros de 4.ª edición según las listas de Wikipedia; fuera las revistas anuales, Gamma World, los juegos de tablero y las aventuras de D&D Encounters y de la revista Dungeon.

Libros de Devir que no entran: _La Montaña del Penacho Blanco_ y _La Fortaleza
de la Frontera_ (por confirmar qué son), _El templo del mal elemental_ (novela
de Greyhawk) y los de Dragonlance de Sovereign Press. Libros de 3.ª edición
según la [lista de libros de reglas](https://en.wikipedia.org/wiki/List_of_Dungeons_%26_Dragons_rulebooks),
la de [Reinos Olvidados](https://en.wikipedia.org/wiki/List_of_Forgotten_Realms_modules_and_sourcebooks)
y la de [aventuras](https://en.wikipedia.org/wiki/List_of_Dungeons_%26_Dragons_adventures)
de Wikipedia; fuera material con licencia de otras editoriales (Kalamar de
Kenzerco, Ravenloft de Arthaus) y los Map Folio.

### Básicos de 3.ª edición

| #   | Título original        | Título en castellano    | Tipo   | Fecha   | ISBN          | Devir | Ficha                    | Nota |
| --- | ---------------------- | ----------------------- | ------ | ------- | ------------- | ----- | ------------------------ | ---- |
| 1   | Player's Handbook      | Manual del Jugador      | básico | 2000-07 | 0-7869-1550-1 | sí    | players-handbook-3e      |      |
| 2   | Dungeon Master's Guide | Guía del Dungeon Master | básico | 2000-09 | 0-7869-1551-X | sí    | dungeon-masters-guide-3e |      |
| 3   | Monster Manual         | Manual de Monstruos     | básico | 2000-10 | 0-7869-1552-8 | sí    | monster-manual-3e        |      |

### Suplementos de 3.ª edición

| #   | Título original                                       | Título en castellano       | Tipo           | Fecha   | ISBN          | Devir     | Ficha                         | Nota |
| --- | ----------------------------------------------------- | -------------------------- | -------------- | ------- | ------------- | --------- | ----------------------------- | ---- |
| 1   | Hero Builder's Guidebook                              | Guía del Creador de Héroes | suplemento     | 2000-12 | 0-7869-1647-8 | sí        | hero-builders-guidebook       |      |
| 2   | Sword and Fist                                        | Puño y Espada              | suplemento     | 2001-01 | 0-7869-1829-2 | sí        | sword-and-fist                |      |
| 3   | Psionics Handbook                                     | Manual de Psiónica         | suplemento     | 2001-03 | 0-7869-1835-7 | sí        | psionics-handbook             |      |
| 4   | Defenders of the Faith                                | Defensores de la Fe        | suplemento     | 2001-05 | 0-7869-1840-3 | sí        | defenders-of-the-faith        |      |
| 5   | Tome and Blood                                        | Tomo y Sangre              | suplemento     | 2001-07 | 0-7869-1845-4 | sí        | tome-and-blood                |      |
| 6   | Song and Silence                                      | Canción y Silencio         | suplemento     | 2001-12 | 0-7869-1857-8 | sí        | song-and-silence              |      |
| 7   | Masters of the Wild                                   | Señores de lo Salvaje      | suplemento     | 2002-02 | 0-7869-2653-8 | sí        | masters-of-the-wild           |      |
| 8   | Savage Species                                        | Especies Salvajes          | suplemento     | 2003-02 | 0-7869-2648-1 | sí        | savage-species                |      |
| 9   | Enemies and Allies                                    | —                          | suplemento     | 2001-10 | 0-7869-1852-7 | no consta | enemies-and-allies            |      |
| 10  | Deities and Demigods                                  | Dioses y Semidioses        | suplemento     | 2002-04 | 0-7869-2654-6 | sí        | deities-and-demigods-3e       |      |
| 11  | Monster Manual II                                     | Manual de Monstruos II     | suplemento     | 2002-09 | 0-7869-2873-5 | sí        | monster-manual-ii-3e          |      |
| 12  | Fiend Folio                                           | Manuscrito Infernal        | suplemento     | 2003-04 | 0-7869-2780-1 | sí        | fiend-folio-3e                |      |
| 13  | Epic Level Handbook                                   | —                          | suplemento     | 2002-07 | 0-7869-2658-9 | no consta | epic-level-handbook           |      |
| 14  | Book of Vile Darkness                                 | Libro de Oscuridad Vil     | suplemento     | 2002-10 | 0-7869-2650-3 | sí        | book-of-vile-darkness         |      |
| 15  | Oriental Adventures                                   | Aventuras Orientales       | ambientación   | 2001-10 | 0-7869-2015-7 | sí        | oriental-adventures-3e        |      |
| 16  | Ghostwalk                                             | —                          | ambientación   | 2003-06 | 0-7869-2834-4 | no consta | ghostwalk                     |      |
| 17  | Manual of the Planes                                  | Manual de los Planos       | suplemento     | 2001-09 | 0-7869-1850-0 | sí        | manual-of-the-planes-3e       |      |
| 18  | Stronghold Builder's Guidebook                        | —                          | suplemento     | 2002-05 | 0-7869-2655-4 | no consta | stronghold-builders-guidebook |      |
| 19  | Book of Challenges: Dungeon Rooms, Puzzles, and Traps | El Libro de los Desafíos   | suplemento     | 2002-06 | 0-7869-2657-0 | sí        | book-of-challenges            |      |
| 20  | Arms and Equipment Guide                              | Guía de Armas y Equipo     | suplemento     | 2003-03 | 0-7869-2649-X | sí        | arms-and-equipment-guide      |      |
| 21  | Dungeons & Dragons Adventure Game                     | —                          | caja de inicio | 2000-08 | 0-7869-1641-9 | no consta | adventure-game-2000           |      |

### Greyhawk y Reinos Olvidados de 3.ª edición

| #   | Título original                        | Título en castellano                   | Tipo         | Fecha   | ISBN          | Devir     | Ficha                                | Nota |
| --- | -------------------------------------- | -------------------------------------- | ------------ | ------- | ------------- | --------- | ------------------------------------ | ---- |
| 1   | Living Greyhawk Gazetteer              | —                                      | ambientación | 2000-11 | 0-7869-1743-1 | no consta | living-greyhawk-gazetteer            |      |
| 2   | Dungeons & Dragons Gazetteer           | —                                      | ambientación | 2000-09 | 0-7869-1742-3 | no consta | dnd-gazetteer                        |      |
| 3   | Forgotten Realms Campaign Setting      | Reinos Olvidados: Escenario de Campaña | ambientación | 2001-06 | 0-7869-1836-5 | sí        | forgotten-realms-campaign-setting-3e |      |
| 4   | Magic of Faerûn                        | Magia de Faerûn                        | ambientación | 2001-08 | 0-7869-1964-7 | sí        | magic-of-faerun                      |      |
| 5   | Monster Compendium: Monsters of Faerûn | Monstruos de Faerûn                    | ambientación | 2001-02 | 0-7869-1832-2 | sí        | monsters-of-faerun                   |      |
| 6   | Lords of Darkness                      | Señores de la Oscuridad                | ambientación | 2001    | 0-7869-1989-2 | sí        | lords-of-darkness                    |      |
| 7   | Faiths and Pantheons                   | Fes y Panteones                        | ambientación | 2002-05 | 0-7869-2759-3 | sí        | faiths-and-pantheons                 |      |
| 8   | Silver Marches                         | —                                      | ambientación | 2002    | 0-7869-2835-2 | no consta | silver-marches                       |      |
| 9   | Races of Faerûn                        | Razas de Faerûn                        | ambientación | 2003-03 | 0-7869-2875-1 | sí        | races-of-faerun                      |      |
| 10  | Unapproachable East                    | El Este Inaccesible                    | ambientación | 2003-05 | 0-7869-2881-6 | sí        | unapproachable-east                  |      |

### Aventuras de 3.ª edición

| #   | Título original                          | Título en castellano                | Tipo     | Fecha   | ISBN          | Devir     | Ficha                                   | Nota |
| --- | ---------------------------------------- | ----------------------------------- | -------- | ------- | ------------- | --------- | --------------------------------------- | ---- |
| 1   | City of the Spider Queen                 | La Ciudad de la Reina Araña         | aventura | 2002-09 | 0-7869-2874-3 | sí        | city-of-the-spider-queen                |      |
| 2   | Into the Dragon's Lair                   | —                                   | aventura | 2000-10 | 0-7869-1634-6 | no consta | into-the-dragons-lair                   |      |
| 3   | Pool of Radiance: Attack on Myth Drannor | —                                   | aventura | 2001    | 0-7869-1710-5 | no consta | pool-of-radiance-attack-on-myth-drannor |      |
| 4   | The Sunless Citadel                      | —                                   | aventura | 2000-09 | 0-7869-1640-0 | no consta | the-sunless-citadel                     |      |
| 5   | The Forge of Fury                        | —                                   | aventura | 2000-11 | 0-7869-1644-3 | no consta | the-forge-of-fury                       |      |
| 6   | The Speaker in Dreams                    | —                                   | aventura | 2001-01 | 0-7869-1830-6 | no consta | the-speaker-in-dreams                   |      |
| 7   | The Standing Stone                       | —                                   | aventura | 2001-04 | 0-7869-1838-1 | no consta | the-standing-stone                      |      |
| 8   | Heart of Nightfang Spire                 | —                                   | aventura | 2001-08 | 0-7869-1847-0 | no consta | heart-of-nightfang-spire                |      |
| 9   | Deep Horizon                             | —                                   | aventura | 2001-11 | 0-7869-1855-1 | no consta | deep-horizon                            |      |
| 10  | Lord of the Iron Fortress                | —                                   | aventura | 2002-01 | 0-7869-2652-X | no consta | lord-of-the-iron-fortress               |      |
| 11  | Bastion of Broken Souls                  | —                                   | aventura | 2002-03 | 0-7869-2656-2 | no consta | bastion-of-broken-souls                 |      |
| 12  | Return to the Temple of Elemental Evil   | Retorno al Templo del Mal Elemental | aventura | 2001-06 | 0-7869-1843-8 | sí        | return-to-the-temple-of-elemental-evil  |      |

### Básicos y Essentials de 4.ª edición

| #   | Título original                                                     | Título en castellano         | Tipo           | Fecha   | ISBN              | Devir     | Ficha                            | Nota |
| --- | ------------------------------------------------------------------- | ---------------------------- | -------------- | ------- | ----------------- | --------- | -------------------------------- | ---- |
| 1   | Player's Handbook                                                   | Manual del Jugador           | básico         | 2008-06 | 978-0-7869-4867-3 | sí        | players-handbook-4e              |      |
| 2   | Dungeon Master's Guide                                              | Guía del Dungeon Master      | básico         | 2008-06 | 978-0-7869-4880-2 | sí        | dungeon-masters-guide-4e         |      |
| 3   | Monster Manual                                                      | Manual de Monstruos          | básico         | 2008-06 | 978-0-7869-4852-9 | sí        | monster-manual-4e                |      |
| 4   | Player's Handbook 2                                                 | Manual del Jugador II        | básico         | 2009-03 | 978-0-7869-5016-4 | sí        | players-handbook-2-4e            |      |
| 5   | Monster Manual 2                                                    | Manual de Monstruos II       | básico         | 2009-05 | 978-0-7869-5101-7 | sí        | monster-manual-2-4e              |      |
| 6   | Dungeon Master's Guide 2                                            | Guía del Dungeon Master 2    | básico         | 2009-09 | 978-0-7869-5244-1 | sí        | dungeon-masters-guide-2-4e       |      |
| 7   | Player's Handbook 3                                                 | —                            | básico         | 2010-03 | 978-0-7869-5390-5 | no consta | players-handbook-3-4e            |      |
| 8   | Monster Manual 3                                                    | —                            | básico         | 2010-06 | 978-0-7869-5490-2 | no consta | monster-manual-3-4e              |      |
| 9   | Dungeons & Dragons Roleplaying Game Starter Set                     | —                            | caja de inicio | 2008-10 | 978-0-7869-4820-8 | no consta | starter-set-2008                 |      |
| 10  | Dungeons & Dragons Fantasy Roleplaying Game Starter Set (caja roja) | Caja Roja                    | caja de inicio | 2010-09 | 978-0-7869-5629-6 | sí        | red-box-2010                     |      |
| 11  | Rules Compendium                                                    | Compendio de Reglas          | suplemento     | 2010-09 | 978-0-7869-5621-0 | sí        | rules-compendium-4e              |      |
| 12  | Heroes of the Fallen Lands                                          | Héroes de las Tierras Caídas | básico         | 2010-09 | 978-0-7869-5620-3 | sí        | heroes-of-the-fallen-lands       |      |
| 13  | Dungeon Master's Kit                                                | —                            | caja de inicio | 2010-10 | 978-0-7869-5630-2 | no consta | dungeon-masters-kit              |      |
| 14  | Heroes of the Forgotten Kingdoms                                    | —                            | básico         | 2010-11 | 978-0-7869-5619-7 | no consta | heroes-of-the-forgotten-kingdoms |      |
| 15  | Monster Vault                                                       | —                            | caja de inicio | 2010-11 | 978-0-7869-5631-9 | no consta | monster-vault                    |      |

### Opciones, monstruos y objetos de 4.ª edición

| #   | Título original                           | Título en castellano         | Tipo       | Fecha   | ISBN              | Devir     | Ficha                                    | Nota |
| --- | ----------------------------------------- | ---------------------------- | ---------- | ------- | ----------------- | --------- | ---------------------------------------- | ---- |
| 1   | Wizards Presents: Races and Classes       | —                            | otro       | 2007-12 | 978-0-7869-4801-7 | no consta | wizards-presents-races-and-classes       |      |
| 2   | Wizards Presents: Worlds and Monsters     | —                            | otro       | 2008-01 | 978-0-7869-4802-4 | no consta | wizards-presents-worlds-and-monsters     |      |
| 3   | Martial Power                             | Poderes Marciales            | suplemento | 2008-11 | 978-0-7869-4981-6 | sí        | martial-power                            |      |
| 4   | Arcane Power                              | —                            | suplemento | 2009-04 | 978-0-7869-4957-1 | no consta | arcane-power                             |      |
| 5   | Divine Power                              | —                            | suplemento | 2009-07 | 978-0-7869-4982-3 | no consta | divine-power                             |      |
| 6   | Primal Power                              | —                            | suplemento | 2009-10 | 978-0-7869-5023-2 | no consta | primal-power                             |      |
| 7   | Player's Handbook Races: Dragonborn       | —                            | suplemento | 2010-01 | 978-0-7869-5386-8 | no consta | players-handbook-races-dragonborn        |      |
| 8   | Martial Power 2                           | —                            | suplemento | 2010-02 | 978-0-7869-5389-9 | no consta | martial-power-2                          |      |
| 9   | Player's Strategy Guide                   | —                            | suplemento | 2010-05 | 978-0-7869-5488-9 | no consta | players-strategy-guide                   |      |
| 10  | Player's Handbook Races: Tieflings        | —                            | suplemento | 2010-06 | 978-0-7869-5489-6 | no consta | players-handbook-races-tieflings         |      |
| 11  | Psionic Power                             | —                            | suplemento | 2010-08 | 978-0-7869-5560-2 | no consta | psionic-power                            |      |
| 12  | Heroes of Shadow                          | —                            | suplemento | 2011-04 | 978-0-7869-5745-3 | no consta | heroes-of-shadow                         |      |
| 13  | Heroes of the Feywild                     | —                            | suplemento | 2011-11 | 978-0-7869-5836-8 | no consta | heroes-of-the-feywild                    |      |
| 14  | Heroes of the Elemental Chaos             | —                            | suplemento | 2012-02 | 978-0-7869-5981-5 | no consta | heroes-of-the-elemental-chaos            |      |
| 15  | Draconomicon: Chromatic Dragons           | —                            | suplemento | 2008-11 | 978-0-7869-4980-9 | no consta | draconomicon-chromatic-dragons           |      |
| 16  | Open Grave: Secrets of the Undead         | —                            | suplemento | 2009-01 | 978-0-7869-5069-0 | no consta | open-grave                               |      |
| 17  | Draconomicon: Metallic Dragons            | —                            | suplemento | 2009-11 | 978-0-7869-5248-9 | no consta | draconomicon-metallic-dragons            |      |
| 18  | Demonomicon                               | —                            | suplemento | 2010-07 | 978-0-7869-5492-6 | no consta | demonomicon                              |      |
| 19  | Monster Vault: Threats to the Nentir Vale | —                            | suplemento | 2011-06 | 978-0-7869-5838-2 | no consta | monster-vault-threats-to-the-nentir-vale |      |
| 20  | Book of Vile Darkness                     | —                            | suplemento | 2011-12 | 978-0-7869-5868-9 | no consta | book-of-vile-darkness-4e                 |      |
| 21  | Adventurer's Vault                        | La Bóveda de los Aventureros | suplemento | 2008-09 | 978-0-7869-4978-6 | sí        | adventurers-vault                        |      |
| 22  | Adventurer's Vault 2                      | —                            | suplemento | 2009-08 | 978-0-7869-5204-5 | no consta | adventurers-vault-2                      |      |
| 23  | Mordenkainen's Magnificent Emporium       | —                            | suplemento | 2011-09 | 978-0-7869-5744-6 | no consta | mordenkainens-magnificent-emporium       |      |

### Ambientaciones de 4.ª edición

| #   | Título original                                    | Título en castellano                   | Tipo         | Fecha   | ISBN              | Devir     | Ficha                                  | Nota |
| --- | -------------------------------------------------- | -------------------------------------- | ------------ | ------- | ----------------- | --------- | -------------------------------------- | ---- |
| 1   | Manual of the Planes                               | Manual de los Planos                   | suplemento   | 2008-12 | 978-0-7869-5002-7 | sí        | manual-of-the-planes-4e                |      |
| 2   | The Plane Below: Secrets of the Elemental Chaos    | —                                      | suplemento   | 2009-12 | 978-0-7869-5249-6 | no consta | the-plane-below                        |      |
| 3   | The Plane Above: Secrets of the Astral Sea         | —                                      | suplemento   | 2010-04 | 978-0-7869-5392-9 | no consta | the-plane-above                        |      |
| 4   | The Shadowfell: Gloomwrought and Beyond            | —                                      | ambientación | 2011-05 | 978-0-7869-5848-1 | no consta | the-shadowfell-gloomwrought-and-beyond |      |
| 5   | Into the Unknown: The Dungeon Survival Handbook    | —                                      | suplemento   | 2012-05 | 978-0-7869-6032-3 | no consta | into-the-unknown                       |      |
| 6   | Forgotten Realms Campaign Guide                    | Reinos Olvidados: Escenario de Campaña | ambientación | 2008-08 | 978-0-7869-4924-3 | sí        | forgotten-realms-campaign-guide        |      |
| 7   | Forgotten Realms Player's Guide                    | Reinos Olvidados: Guía del Jugador     | ambientación | 2008-09 | 978-0-7869-4929-8 | sí        | forgotten-realms-players-guide         |      |
| 8   | Underdark                                          | —                                      | ambientación | 2010-01 | 978-0-7869-5387-5 | no consta | underdark-4e                           |      |
| 9   | Neverwinter Campaign Setting                       | —                                      | ambientación | 2011-08 | 978-0-7869-5814-6 | no consta | neverwinter-campaign-setting           |      |
| 10  | Halls of Undermountain                             | —                                      | ambientación | 2012-04 | 978-0-7869-5994-5 | no consta | halls-of-undermountain                 |      |
| 11  | Menzoberranzan: City of Intrigue                   | —                                      | ambientación | 2012-08 | 978-0-7869-6036-1 | no consta | menzoberranzan-city-of-intrigue        |      |
| 12  | Ed Greenwood Presents Elminster's Forgotten Realms | —                                      | ambientación | 2012-10 | 978-0-7869-6034-7 | no consta | elminsters-forgotten-realms            |      |
| 13  | Eberron Player's Guide                             | —                                      | ambientación | 2009-06 | 978-0-7869-5100-0 | no consta | eberron-players-guide                  |      |
| 14  | Eberron Campaign Guide                             | —                                      | ambientación | 2009-07 | 978-0-7869-5099-7 | no consta | eberron-campaign-guide                 |      |
| 15  | Dark Sun Campaign Setting                          | Escenario de Campaña de Sol Oscuro     | ambientación | 2010-08 | 978-0-7869-5493-3 | sí        | dark-sun-campaign-setting              |      |
| 16  | Dark Sun Creature Catalog                          | Catálogo de Criaturas de Sol Oscuro    | ambientación | 2010-08 | 978-0-7869-5494-0 | sí        | dark-sun-creature-catalog              |      |

### Aventuras de 4.ª edición

| #   | Título original                              | Título en castellano                          | Tipo     | Fecha   | ISBN              | Devir     | Ficha                          | Nota |
| --- | -------------------------------------------- | --------------------------------------------- | -------- | ------- | ----------------- | --------- | ------------------------------ | ---- |
| 1   | H1 Keep on the Shadowfell                    | La Fortaleza del Páramo Sombrío               | aventura | 2008-05 | 978-0-7869-4850-5 | sí        | keep-on-the-shadowfell         |      |
| 2   | H2 Thunderspire Labyrinth                    | El Laberinto de la Espira del Trueno          | aventura | 2008-07 | 978-0-7869-4872-7 | sí        | thunderspire-labyrinth         |      |
| 3   | H3 Pyramid of Shadows                        | La Pirámide de la Sombra                      | aventura | 2008-08 | 978-0-7869-4935-9 | sí        | pyramid-of-shadows             |      |
| 4   | P1 King of the Trollhaunt Warrens            | El Rey de las Madrigueras de la Guardia Troll | aventura | 2008-10 | 978-0-7869-4928-1 | sí        | king-of-the-trollhaunt-warrens |      |
| 5   | P2 Demon Queen's Enclave                     | El Enclave de la Reina Demoníaca              | aventura | 2008-12 | 978-0-7869-4977-9 | sí        | demon-queens-enclave           |      |
| 6   | P3 Assault on Nightwyrm Fortress             | —                                             | aventura | 2009-03 | 978-0-7869-5000-3 | no consta | assault-on-nightwyrm-fortress  |      |
| 7   | E1 Death's Reach                             | —                                             | aventura | 2009-04 | 978-0-7869-5102-4 | no consta | deaths-reach                   |      |
| 8   | E2 Kingdom of the Ghouls                     | —                                             | aventura | 2009-06 | 978-0-7869-5231-1 | no consta | kingdom-of-the-ghouls          |      |
| 9   | E3 Prince of Undeath                         | —                                             | aventura | 2009-10 | 978-0-7869-5247-2 | no consta | prince-of-undeath              |      |
| 10  | HS1 The Slaying Stone                        | —                                             | aventura | 2010-05 | 978-0-7869-5388-2 | no consta | the-slaying-stone              |      |
| 11  | HS2 Orcs of Stonefang Pass                   | —                                             | aventura | 2010-07 | 978-0-7869-5391-2 | no consta | orcs-of-stonefang-pass         |      |
| 12  | Scepter Tower of Spellgard                   | La Torre del Cetro de la Guardia Sortílega    | aventura | 2008-09 | 978-0-7869-4954-0 | sí        | scepter-tower-of-spellgard     |      |
| 13  | Dungeon Delve                                | —                                             | aventura | 2009-03 | 978-0-7869-5139-0 | no consta | dungeon-delve                  |      |
| 14  | Revenge of the Giants                        | —                                             | aventura | 2009-08 | 978-0-7869-5205-2 | no consta | revenge-of-the-giants          |      |
| 15  | Seekers of the Ashen Crown                   | —                                             | aventura | 2009-07 | 978-0-7869-5017-1 | no consta | seekers-of-the-ashen-crown     |      |
| 16  | Hammerfast: A Dwarven Outpost Adventure Site | —                                             | aventura | 2010-03 | 978-0-7869-5534-3 | no consta | hammerfast                     |      |
| 17  | Tomb of Horrors                              | —                                             | aventura | 2010-07 | 978-0-7869-5491-9 | no consta | tomb-of-horrors-4e             |      |
| 18  | Vor Rukoth: An Ancient Ruins Adventure Site  | —                                             | aventura | 2010-07 | 978-0-7869-5549-7 | no consta | vor-rukoth                     |      |
| 19  | Marauders of the Dune Sea                    | —                                             | aventura | 2010-08 | 978-0-7869-5495-7 | no consta | marauders-of-the-dune-sea      |      |
| 20  | Madness at Gardmore Abbey                    | —                                             | aventura | 2011-09 | 978-0-7869-5872-6 | no consta | madness-at-gardmore-abbey      |      |

### Básicos y cajas de inicio de 3.5

| #   | Título original                      | Título en castellano        | Tipo           | Fecha   | ISBN          | Devir     | Ficha                     | Nota |
| --- | ------------------------------------ | --------------------------- | -------------- | ------- | ------------- | --------- | ------------------------- | ---- |
| 1   | Player's Handbook v.3.5              | Manual del Jugador 3.5      | básico         | 2003-07 | 0-7869-2886-7 | sí        | players-handbook-3-5      |      |
| 2   | Dungeon Master's Guide v.3.5         | Guía del Dungeon Master 3.5 | básico         | 2003-07 | 0-7869-2889-1 | sí        | dungeon-masters-guide-3-5 |      |
| 3   | Monster Manual v.3.5                 | Manual de Monstruos 3.5     | básico         | 2003-07 | 0-7869-2893-X | sí        | monster-manual-3-5        |      |
| 4   | Dungeons & Dragons Basic Game (2004) | —                           | caja de inicio | 2004-09 | 0-7869-3409-3 | no consta | basic-game-2004           |      |
| 5   | Dungeons & Dragons Basic Game (2006) | —                           | caja de inicio | 2006    | 0-7869-3944-3 | no consta | basic-game-2006           |      |

### Suplementos de reglas de 3.5

| #   | Título original                              | Título en castellano          | Tipo       | Fecha   | ISBN              | Devir     | Ficha                      | Nota                                                                                     |
| --- | -------------------------------------------- | ----------------------------- | ---------- | ------- | ----------------- | --------- | -------------------------- | ---------------------------------------------------------------------------------------- |
| 1   | Complete Warrior                             | El Combatiente Completo       | suplemento | 2003    | 0-7869-2880-8     | sí        | complete-warrior           | Wikipedia da noviembre y wizards.com, diciembre.                                         |
| 2   | Expanded Psionics Handbook                   | Manual de Psiónica Expandido  | suplemento | 2004-04 | 0-7869-3301-1     | sí        | expanded-psionics-handbook |                                                                                          |
| 3   | Complete Divine                              | El Divino Completo            | suplemento | 2004-05 | 0-7869-3272-4     | sí        | complete-divine            |                                                                                          |
| 4   | Planar Handbook                              | Manual Planario               | suplemento | 2004-07 | 0-7869-3429-8     | sí        | planar-handbook            |                                                                                          |
| 5   | Races of Stone                               | —                             | suplemento | 2004-08 | 0-7869-3278-3     | no consta | races-of-stone             |                                                                                          |
| 6   | Complete Arcane                              | El Arcano Completo            | suplemento | 2004-11 | 0-7869-3435-2     | sí        | complete-arcane            |                                                                                          |
| 7   | Races of Destiny                             | —                             | suplemento | 2004-12 | 0-7869-3653-3     | no consta | races-of-destiny           |                                                                                          |
| 8   | Complete Adventurer                          | El Aventurero Completo        | suplemento | 2005    | 0-7869-3651-7     | sí        | complete-adventurer        | Wikipedia da enero y febrero.                                                            |
| 9   | Races of the Wild                            | —                             | suplemento | 2005-02 | 0-7869-3438-7     | no consta | races-of-the-wild          |                                                                                          |
| 10  | Magic of Incarnum                            | —                             | suplemento | 2005-09 | 0-7869-3701-7     | no consta | magic-of-incarnum          |                                                                                          |
| 11  | Races of the Dragon                          | —                             | suplemento | 2006-01 | 0-7869-3913-3     | no consta | races-of-the-dragon        |                                                                                          |
| 12  | Tome of Magic                                | —                             | suplemento | 2006-03 | 0-7869-3909-5     | no consta | tome-of-magic              |                                                                                          |
| 13  | Complete Psionic                             | —                             | suplemento | 2006-04 | 0-7869-3911-7     | no consta | complete-psionic           |                                                                                          |
| 14  | Player's Handbook II                         | Manual del Jugador II         | suplemento | 2006-05 | 0-7869-3918-4     | sí        | players-handbook-ii        |                                                                                          |
| 15  | Dragon Magic                                 | Magia de Dragón               | suplemento | 2006-09 | 0-7869-3936-2     | no consta | dragon-magic               | No aparece en castellano en todostuslibros.com.                                          |
| 16  | Complete Mage                                | —                             | suplemento | 2006-10 | 0-7869-3937-0     | no consta | complete-mage              | No aparece en castellano en todostuslibros.com.                                          |
| 17  | Complete Scoundrel                           | —                             | suplemento | 2007-01 | 978-0-7869-4152-0 | no consta | complete-scoundrel         |                                                                                          |
| 18  | Complete Champion                            | —                             | suplemento | 2007    | 978-0-7869-4034-9 | no consta | complete-champion          | Wikipedia da mayo y junio.                                                               |
| 19  | Rules Compendium                             | —                             | suplemento | 2007-10 | 978-0-7869-4725-6 | no consta | rules-compendium           |                                                                                          |
| 20  | Draconomicon                                 | Draconomicón                  | suplemento | 2003-11 | 0-7869-2884-0     | sí        | draconomicon               |                                                                                          |
| 21  | Monster Manual III                           | Manual de Monstruos III       | suplemento | 2004-09 | 0-7869-3430-1     | sí        | monster-manual-iii         |                                                                                          |
| 22  | Libris Mortis                                | Libris Mortis                 | suplemento | 2004-10 | 0-7869-3433-6     | sí        | libris-mortis              |                                                                                          |
| 23  | Lords of Madness                             | —                             | suplemento | 2005-05 | 0-7869-3657-6     | no consta | lords-of-madness           | Anunciado como Codex Anathema.                                                           |
| 24  | Fiendish Codex I: Hordes of the Abyss        | —                             | suplemento | 2006-06 | 0-7869-3919-2     | no consta | fiendish-codex-i           | El «Manuscrito Infernal» de Devir es el Fiend Folio de 3.0.                              |
| 25  | Monster Manual IV                            | Manual de Monstruos IV        | suplemento | 2006-07 | 0-7869-3920-6     | sí        | monster-manual-iv          |                                                                                          |
| 26  | Fiendish Codex II: Tyrants of the Nine Hells | —                             | suplemento | 2006-12 | 0-7869-3940-0     | no consta | fiendish-codex-ii          | El «Manuscrito Infernal» de Devir es el Fiend Folio de 3.0.                              |
| 27  | Drow of the Underdark                        | —                             | suplemento | 2007-05 | 978-0-7869-4151-3 | no consta | drow-of-the-underdark      |                                                                                          |
| 28  | Monster Manual V                             | Manual de Monstruos V         | suplemento | 2007-07 | 978-0-7869-4115-5 | sí        | monster-manual-v           |                                                                                          |
| 29  | Exemplars of Evil                            | —                             | suplemento | 2007-09 | 978-0-7869-4361-6 | no consta | exemplars-of-evil          |                                                                                          |
| 30  | Elder Evils                                  | —                             | suplemento | 2007-12 | 978-0-7869-4733-1 | no consta | elder-evils                |                                                                                          |
| 31  | Book of Exalted Deeds                        | Libro de Obras Elevadas       | suplemento | 2003-10 | 0-7869-3136-1     | sí        | book-of-exalted-deeds      |                                                                                          |
| 32  | Miniatures Handbook                          | Manual de Miniaturas          | suplemento | 2003-10 | 0-7869-3281-3     | sí        | miniatures-handbook        |                                                                                          |
| 33  | Unearthed Arcana                             | Arcanos Desenterrados         | suplemento | 2004-02 | 0-7869-3131-0     | sí        | unearthed-arcana           |                                                                                          |
| 34  | Heroes of Battle                             | Héroes de Guerra              | suplemento | 2005-05 | 0-7869-3686-X     | sí        | heroes-of-battle           | Anunciado como Battlefield Adventures.                                                   |
| 35  | Dungeon Master's Guide II                    | Guía del Dungeon Master II    | suplemento | 2005-06 | 0-7869-3687-8     | sí        | dungeon-masters-guide-ii   |                                                                                          |
| 36  | Heroes of Horror                             | —                             | suplemento | 2005-10 | 0-7869-3699-1     | no consta | heroes-of-horror           |                                                                                          |
| 37  | Tome of Battle: The Book of Nine Swords      | El Libro de las Nueve Espadas | suplemento | 2006-08 | 0-7869-3922-2     | sí        | tome-of-battle             |                                                                                          |
| 38  | Frostburn                                    | —                             | suplemento | 2004-09 | 0-7869-2896-4     | no consta | frostburn                  |                                                                                          |
| 39  | Sandstorm                                    | —                             | suplemento | 2005-03 | 0-7869-3655-X     | no consta | sandstorm                  |                                                                                          |
| 40  | Stormwrack                                   | —                             | suplemento | 2005-08 | 0-7869-3689-4     | no consta | stormwrack                 | Anunciado como Maelstrom.                                                                |
| 41  | Cityscape                                    | Entornos Urbanos              | suplemento | 2006-11 | 0-7869-3939-7     | sí        | cityscape                  |                                                                                          |
| 42  | Dungeonscape                                 | —                             | suplemento | 2007-02 | 978-0-7869-4118-6 | no consta | dungeonscape               |                                                                                          |
| 43  | Dungeon Survival Guide                       | —                             | suplemento | 2007-10 | 978-0-7869-4730-0 | no consta | dungeon-survival-guide     |                                                                                          |
| 44  | Weapons of Legacy                            | Armas de Leyenda              | suplemento | 2005-07 | 0-7869-3688-6     | sí        | weapons-of-legacy          |                                                                                          |
| 45  | Spell Compendium                             | Compendio de Conjuros         | suplemento | 2005-12 | 0-7869-3702-5     | sí        | spell-compendium           |                                                                                          |
| 46  | Magic Item Compendium                        | Compendio de Objetos Mágicos  | suplemento | 2007-03 | 978-0-7869-4345-6 | sí        | magic-item-compendium      | ISBN según Open Library; la ficha de wizards.com trae por error el del Spell Compendium. |

### Reinos Olvidados para 3.5

| #   | Título original                      | Título en castellano            | Tipo         | Fecha   | ISBN              | Devir     | Ficha                               | Nota |
| --- | ------------------------------------ | ------------------------------- | ------------ | ------- | ----------------- | --------- | ----------------------------------- | ---- |
| 1   | Underdark                            | La Infraoscuridad               | ambientación | 2003-10 | 0-7869-3053-5     | sí        | underdark                           |      |
| 2   | Player's Guide to Faerûn             | Faerûn: Guía del Jugador        | ambientación | 2004-03 | 0-7869-3134-5     | sí        | players-guide-to-faerun             |      |
| 3   | Serpent Kingdoms                     | Los Reinos Serpentinos          | ambientación | 2004-07 | 0-7869-3277-5     | sí        | serpent-kingdoms                    |      |
| 4   | Shining South                        | El Sur Radiante                 | ambientación | 2004-10 | 0-7869-3492-1     | sí        | shining-south                       |      |
| 5   | Champions of Ruin                    | —                               | ambientación | 2005-05 | 0-7869-3692-4     | no consta | champions-of-ruin                   |      |
| 6   | City of Splendors: Waterdeep         | —                               | ambientación | 2005-07 | 0-7869-3693-2     | no consta | city-of-splendors-waterdeep         |      |
| 7   | Lost Empires of Faerûn               | Los Imperios Perdidos de Faerûn | ambientación | 2005    | 0-7869-3654-1     | sí        | lost-empires-of-faerun              |      |
| 8   | Champions of Valor                   | —                               | ambientación | 2005-11 | 0-7869-3697-5     | no consta | champions-of-valor                  |      |
| 9   | Power of Faerûn                      | Los Poderes de Faerûn           | ambientación | 2006-03 | 0-7869-3910-9     | sí        | power-of-faerun                     |      |
| 10  | Mysteries of the Moonsea             | Misterios del Mar de la Luna    | ambientación | 2006-06 | 0-7869-3915-X     | sí        | mysteries-of-the-moonsea            |      |
| 11  | Dragons of Faerûn                    | —                               | ambientación | 2006-08 | 0-7869-3923-0     | no consta | dragons-of-faerun                   |      |
| 12  | The Grand History of the Realms      | La Gran Historia de los Reinos  | ambientación | 2007-09 | 978-0-7869-4731-7 | sí        | grand-history-of-the-realms         |      |
| 13  | Sons of Gruumsh                      | Hijos de Gruumsh                | aventura     | 2005-09 | 978-0-7869-3698-4 | sí        | sons-of-gruumsh                     |      |
| 14  | The Twilight Tomb                    | La Tumba del Ocaso              | aventura     | 2006-09 | 978-0-7869-3947-3 | sí        | the-twilight-tomb                   |      |
| 15  | Cormyr: The Tearing of the Weave     | Cormyr                          | aventura     | 2007    | 978-0-7869-4119-3 | sí        | cormyr-the-tearing-of-the-weave     |      |
| 16  | Shadowdale: The Scouring of the Land | —                               | aventura     | 2007-07 | 978-0-7869-4039-4 | no consta | shadowdale-the-scouring-of-the-land |      |
| 17  | Anauroch: The Empire of Shade        | —                               | aventura     | 2007-11 | 0-7869-4362-9     | no consta | anauroch-the-empire-of-shade        |      |
| 18  | Expedition to Undermountain          | —                               | aventura     | 2007-06 | 978-0-7869-4157-5 | no consta | expedition-to-undermountain         |      |

### Eberron

| #   | Título original                  | Título en castellano            | Tipo         | Fecha   | ISBN              | Devir     | Ficha                           | Nota                                                                                                   |
| --- | -------------------------------- | ------------------------------- | ------------ | ------- | ----------------- | --------- | ------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 1   | Eberron Campaign Setting         | Eberron: Escenario de Campaña   | ambientación | 2004-06 | 0-7869-3274-0     | sí        | eberron-campaign-setting        | Sin fecha en castellano: la de todostuslibros.com (2007-04) no encaja con su ISBN, de finales de 2004. |
| 2   | Sharn: City of Towers            | Sharn, la Ciudad de las Torres  | ambientación | 2004-11 | 0-7869-3434-4     | sí        | sharn-city-of-towers            |                                                                                                        |
| 3   | Races of Eberron                 | Razas de Eberron                | ambientación | 2005-04 | 0-7869-3658-4     | sí        | races-of-eberron                |                                                                                                        |
| 4   | Five Nations                     | Las Cinco Naciones              | ambientación | 2005-07 | 0-7869-3690-8     | sí        | five-nations                    |                                                                                                        |
| 5   | Explorer's Handbook              | —                               | ambientación | 2005-08 | 0-7869-3691-6     | no consta | explorers-handbook              |                                                                                                        |
| 6   | Magic of Eberron                 | —                               | ambientación | 2005-10 | 0-7869-3696-7     | no consta | magic-of-eberron                |                                                                                                        |
| 7   | Player's Guide to Eberron        | Eberron: Guía del Jugador       | ambientación | 2006-01 | 0-7869-3912-5     | sí        | players-guide-to-eberron        |                                                                                                        |
| 8   | Secrets of Xen'drik              | —                               | ambientación | 2006-07 | 0-7869-3916-8     | no consta | secrets-of-xendrik              |                                                                                                        |
| 9   | Faiths of Eberron                | —                               | ambientación | 2006-09 | 0-7869-3934-6     | no consta | faiths-of-eberron               |                                                                                                        |
| 10  | Dragonmarked                     | —                               | ambientación | 2006-11 | 0-7869-3933-8     | no consta | dragonmarked                    |                                                                                                        |
| 11  | Secrets of Sarlona               | —                               | ambientación | 2007-02 | 0-7869-4037-9     | no consta | secrets-of-sarlona              |                                                                                                        |
| 12  | The Forge of War                 | —                               | ambientación | 2007-06 | 0-7869-4153-7     | no consta | the-forge-of-war                |                                                                                                        |
| 13  | Dragons of Eberron               | —                               | ambientación | 2007-10 | 978-0-7869-4154-4 | no consta | dragons-of-eberron              |                                                                                                        |
| 14  | City of Stormreach               | —                               | ambientación | 2008-02 | 978-0-7869-4803-1 | no consta | city-of-stormreach              |                                                                                                        |
| 15  | An Adventurer's Guide to Eberron | —                               | ambientación | 2008-03 | 978-0-7869-4855-0 | no consta | an-adventurers-guide-to-eberron |                                                                                                        |
| 16  | Shadows of the Last War          | Sombras de la Última Guerra     | aventura     | 2004-07 | 0-7869-3276-7     | sí        | shadows-of-the-last-war         |                                                                                                        |
| 17  | Whispers of the Vampire's Blade  | Susurros de la Hoja del Vampiro | aventura     | 2004-09 | 0-7869-3510-3     | sí        | whispers-of-the-vampires-blade  |                                                                                                        |
| 18  | Grasp of the Emerald Claw        | En Manos de la Garra Esmeralda  | aventura     | 2005-01 | 0-7869-3652-5     | sí        | grasp-of-the-emerald-claw       |                                                                                                        |
| 19  | Voyage of the Golden Dragon      | El Viaje del Dragón Dorado      | aventura     | 2006-04 | 0-7869-3907-9     | sí        | voyage-of-the-golden-dragon     |                                                                                                        |
| 20  | Eyes of the Lich Queen           | —                               | aventura     | 2007-04 | 978-0-7869-4319-7 | no consta | eyes-of-the-lich-queen          |                                                                                                        |

### Otras ambientaciones y aventuras

| #   | Título original                         | Título en castellano                        | Tipo         | Fecha   | ISBN              | Devir     | Ficha                                  | Nota                                                                       |
| --- | --------------------------------------- | ------------------------------------------- | ------------ | ------- | ----------------- | --------- | -------------------------------------- | -------------------------------------------------------------------------- |
| 1   | Dragonlance Campaign Setting            | Escenario de Campaña de Dragonlance         | ambientación | 2003-08 | 0-7869-3086-1     | sí        | dragonlance-campaign-setting           | Los demás libros de Dragonlance 3.5 son de Sovereign Press y quedan fuera. |
| 2   | Scourge of the Howling Horde            | El Azote de la Horda Aullante               | aventura     | 2006-11 | 0-7869-3935-4     | sí        | scourge-of-the-howling-horde           |                                                                            |
| 3   | Red Hand of Doom                        | La Horda de la Mano Roja                    | aventura     | 2006    | 0-7869-3938-9     | sí        | red-hand-of-doom                       |                                                                            |
| 4   | Expedition to Castle Ravenloft          | Ravenloft: Expedición al Castillo de Strahd | aventura     | 2006-10 | 0-7869-3946-X     | sí        | expedition-to-castle-ravenloft         |                                                                            |
| 5   | The Shattered Gates of Slaughtergarde   | —                                           | aventura     | 2006    | 0-7869-4196-0     | no consta | the-shattered-gates-of-slaughtergarde  |                                                                            |
| 6   | Barrow of the Forgotten King            | —                                           | aventura     | 2007-02 | 978-0-7869-4318-0 | no consta | barrow-of-the-forgotten-king           |                                                                            |
| 7   | The Sinister Spire                      | —                                           | aventura     | 2007    | 978-0-7869-4357-9 | no consta | the-sinister-spire                     |                                                                            |
| 8   | Fortress of the Yuan-Ti                 | —                                           | aventura     | 2007-09 | 978-0-7869-4360-9 | no consta | fortress-of-the-yuan-ti                |                                                                            |
| 9   | Expedition to the Ruins of Greyhawk     | —                                           | aventura     | 2007-08 | 978-0-7869-4358-6 | no consta | expedition-to-the-ruins-of-greyhawk    |                                                                            |
| 10  | Expedition to the Demonweb Pits         | —                                           | aventura     | 2007-04 | 978-0-7869-4038-7 | no consta | expedition-to-the-demonweb-pits        |                                                                            |
| 11  | Fantastic Locations: Fane of the Drow   | —                                           | aventura     | 2005    | 0-7869-3847-1     | no consta | fantastic-locations-fane-of-the-drow   | Cuadernillo de 16 páginas con mapas para miniaturas.                       |
| 12  | Fantastic Locations: Hellspike Prison   | —                                           | aventura     | 2005    | 0-7869-3848-X     | no consta | fantastic-locations-hellspike-prison   | Cuadernillo de 16 páginas con mapas para miniaturas.                       |
| 13  | Fantastic Locations: Dragondown Grotto  | —                                           | aventura     | 2006    | 0-7869-3921-4     | no consta | fantastic-locations-dragondown-grotto  | Cuadernillo de 16 páginas con mapas para miniaturas.                       |
| 14  | Fantastic Locations: Fields of Ruin     | —                                           | aventura     | 2006    | 0-7869-3908-7     | no consta | fantastic-locations-fields-of-ruin     | Cuadernillo de 16 páginas con mapas para miniaturas.                       |
| 15  | Fantastic Locations: The Frostfell Rift | —                                           | aventura     | 2006    | 0-7869-4169-3     | no consta | fantastic-locations-the-frostfell-rift | Cuadernillo de 16 páginas con mapas para miniaturas.                       |
| 16  | Fantastic Locations: City of Peril      | —                                           | aventura     | 2007    | 978-0-7869-4320-3 | no consta | fantastic-locations-city-of-peril      | Cuadernillo de 16 páginas con mapas para miniaturas.                       |

### AD&D 2.ª edición

Libros de TSR para AD&D 2.ª edición (1989-2000) según el [catálogo de TSR Archive](https://www.tsrarchive.com/add/add.html), con sus ediciones en castellano de su [archivo español](https://www.tsrarchive.com/in/sp/sp.html) (Zinco, Martínez Roca y Timun Mas). Fuera: pantallas, hojas de personaje, mapas, mazos de cartas, CD-ROM, promociones, reediciones de 2012-2013, Dragonlance Fifth Age (sistema SAGA) y los productos de la RPGA. Los de 1989 que aún eran de 1.ª edición van con ella.

#### AD&D 2.ª: Reglas, suplementos y aventuras genéricas

| #   | Título original                                                        | Título en castellano                                       | Tipo           | Año  | Castellano | Ficha                                                                 | Nota             |
| --- | ---------------------------------------------------------------------- | ---------------------------------------------------------- | -------------- | ---- | ---------- | --------------------------------------------------------------------- | ---------------- |
| 1   | Dungeon Master's Guide                                                 | Guía del Dungeon Master / Guía del Dungeon Master          | básico         | 1989 | sí         | dungeon-masters-guide-2e                                              | código TSR 2100  |
| 2   | MC1 Monstrous Compendium Volume One                                    | Compendio de Monstruos Volumen Uno                         | básico         | 1989 | sí         | mc1-monstrous-compendium-volume-one                                   | código TSR 2102  |
| 3   | MC2 Monstrous Compendium Volume Two                                    | Compendio de Monstruos Apéndice I                          | básico         | 1989 | sí         | mc2-monstrous-compendium-volume-two                                   | código TSR 2103  |
| 4   | MC3 Monstrous Compendium Volume Three: Forgotten Realms Appendix       | —                                                          | suplemento     | 1989 | no consta  | mc3-monstrous-compendium-volume-three-forgotten-realms-appendix       | código TSR 2104  |
| 5   | PHBR1 The Complete Fighter's Handbook                                  | Manual del Buen Guerrero                                   | suplemento     | 1989 | sí         | phbr1-the-complete-fighters-handbook                                  | código TSR 2110  |
| 6   | PHBR2 The Complete Thief's Handbook                                    | Manual del Buen Ladrón                                     | suplemento     | 1989 | sí         | phbr2-the-complete-thiefs-handbook                                    | código TSR 2111  |
| 7   | Player's Handbook                                                      | Manual del Jugador / Manual del Jugador                    | básico         | 1989 | sí         | players-handbook-2e                                                   | código TSR 2101  |
| 8   | Castles                                                                | —                                                          | suplemento     | 1990 | no consta  | castles                                                               | código TSR 1056  |
| 9   | DMGR1 Campaign Sourcebook and Catacomb Guide                           | —                                                          | suplemento     | 1990 | no consta  | dmgr1-campaign-sourcebook-and-catacomb-guide                          | código TSR 2112  |
| 10  | DMGR2 The Castle Guide                                                 | —                                                          | suplemento     | 1990 | no consta  | dmgr2-the-castle-guide                                                | código TSR 2114  |
| 11  | Legends & Lore                                                         | —                                                          | suplemento     | 1990 | no consta  | legends-and-lore-2e                                                   | código TSR 2108  |
| 12  | MC4 Monstrous Compendium Dragonlance Appendix                          | Compendio de Monstruos Volumen Dos                         | suplemento     | 1990 | sí         | mc4-monstrous-compendium-dragonlance-appendix                         | código TSR 2105  |
| 13  | MC5 Monstrous Compendium Greyhawk Adventures Appendix                  | —                                                          | suplemento     | 1990 | no consta  | mc5-monstrous-compendium-greyhawk-adventures-appendix                 | código TSR 2107  |
| 14  | MC6 Monstrous Compendium Kara-Tur Appendix                             | —                                                          | suplemento     | 1990 | no consta  | mc6-monstrous-compendium-kara-tur-appendix                            | código TSR 2116  |
| 15  | MC7 Monstrous Compendium Spelljammer Appendix                          | —                                                          | suplemento     | 1990 | no consta  | mc7-monstrous-compendium-spelljammer-appendix                         | código TSR 2109  |
| 16  | PHBR3 The Complete Priest's Handbook                                   | Manual del Buen Sacerdote                                  | suplemento     | 1990 | sí         | phbr3-the-complete-priests-handbook                                   | código TSR 2113  |
| 17  | PHBR4 The Complete Wizard's Handbook                                   | Manual del Buen Hechicero                                  | suplemento     | 1990 | sí         | phbr4-the-complete-wizards-handbook                                   | código TSR 2115  |
| 18  | REF7 Complete Thief Manual                                             | —                                                          | suplemento     | 1990 | no consta  | ref7-complete-thief-manual                                            | código TSR 9268  |
| 19  | Battlesystem: Skirmishes Miniatures Rules                              | —                                                          | suplemento     | 1991 | no consta  | battlesystem-skirmishes-miniatures-rules                              | código TSR 9335  |
| 20  | DMGR3 Arms and Equipment Guide                                         | Guía de Armas y Equipos                                    | suplemento     | 1991 | sí         | dmgr3-arms-and-equipment-guide                                        | código TSR 2123  |
| 21  | HR1 Vikings Campaign Sourcebook                                        | —                                                          | suplemento     | 1991 | no consta  | hr1-vikings-campaign-sourcebook                                       | código TSR 9322  |
| 22  | MC10 Monstrous Compendium Ravenloft Appendix                           | Compendio de Monstruos Volumen V                           | suplemento     | 1991 | sí         | mc10-monstrous-compendium-ravenloft-appendix                          | código TSR 2122  |
| 23  | MC8 Monstrous Compendium The Outer Planes Appendix                     | —                                                          | suplemento     | 1991 | no consta  | mc8-monstrous-compendium-the-outer-planes-appendix                    | código TSR 2118  |
| 24  | MC9 Monstrous Compendium Spelljammer Appendix                          | —                                                          | suplemento     | 1991 | no consta  | mc9-monstrous-compendium-spelljammer-appendix                         | código TSR 2119  |
| 25  | PHBR5 The Complete Psionics Handbook                                   | Manual de los Poderes Psiónicos                            | suplemento     | 1991 | sí         | phbr5-the-complete-psionics-handbook                                  | código TSR 2117  |
| 26  | PHBR6 The Complete Book of Dwarves                                     | —                                                          | suplemento     | 1991 | no consta  | phbr6-the-complete-book-of-dwarves                                    | código TSR 2124  |
| 27  | Tome of Magic                                                          | Tomo de Magia                                              | suplemento     | 1991 | sí         | tome-of-magic-2e                                                      | código TSR 2121  |
| 28  | CGR1 The Complete Spacefarer's Handbook                                | —                                                          | suplemento     | 1992 | no consta  | cgr1-the-complete-spacefarers-handbook                                | código TSR 2130  |
| 29  | DMGR4 Monster Mythology                                                | —                                                          | suplemento     | 1992 | no consta  | dmgr4-monster-mythology                                               | código TSR 2128  |
| 30  | GR1 Strongholds                                                        | —                                                          | suplemento     | 1992 | no consta  | gr1-strongholds                                                       | código TSR 9353  |
| 31  | GR2 Dungeons of Mystery                                                | —                                                          | suplemento     | 1992 | no consta  | gr2-dungeons-of-mystery                                               | código TSR 9365  |
| 32  | GR3 Treasure Maps                                                      | —                                                          | suplemento     | 1992 | no consta  | gr3-treasure-maps                                                     | código TSR 9377  |
| 33  | HHQ1 Fighter's Challenge                                               | El Desafio del Guerrero                                    | aventura       | 1992 | sí         | hhq1-fighters-challenge                                               | código TSR 9330  |
| 34  | HHQ2 Wizard's Challenge                                                | —                                                          | aventura       | 1992 | no consta  | hhq2-wizards-challenge                                                | código TSR 9359  |
| 35  | HR2 Charlemagne's Paladins Campaign Sourcebook                         | —                                                          | suplemento     | 1992 | no consta  | hr2-charlemagnes-paladins-campaign-sourcebook                         | código TSR 9323  |
| 36  | HR3 Celts Campaign Sourcebook                                          | —                                                          | suplemento     | 1992 | no consta  | hr3-celts-campaign-sourcebook                                         | código TSR 9376  |
| 37  | HR4 A Mighty Fortress Campaign Sourcebook                              | —                                                          | suplemento     | 1992 | no consta  | hr4-a-mighty-fortress-campaign-sourcebook                             | código TSR 9370  |
| 38  | MC11 Monstrous Compendium Forgotten Realms Appendix                    | Compendio de Monstruos Volumen Cuatro                      | suplemento     | 1992 | sí         | mc11-monstrous-compendium-forgotten-realms-appendix                   | código TSR 2125  |
| 39  | MC12 Monstrous Compendium Dark Sun Appendix: Terrors of the Desert     | Compendio de Monstruos Volumen Tres: Terrores del Desierto | suplemento     | 1992 | sí         | mc12-monstrous-compendium-dark-sun-appendix-terrors-of-the-desert     | código TSR 2405  |
| 40  | MC13 Monstrous Compendium Al-Qadim Appendix                            | —                                                          | suplemento     | 1992 | no consta  | mc13-monstrous-compendium-al-qadim-appendix                           | código TSR 2129  |
| 41  | MC14 Monstrous Compendium Fiend Folio Appendix                         | —                                                          | suplemento     | 1992 | no consta  | mc14-monstrous-compendium-fiend-folio-appendix                        | código TSR 2132  |
| 42  | PHBR8 The Complete Bard's Handbook                                     | —                                                          | suplemento     | 1992 | no consta  | phbr8-the-complete-bards-handbook                                     | código TSR 2127  |
| 43  | PHBR8 The Complete Book of Elves                                       | El Libro de los Elfos                                      | suplemento     | 1992 | sí         | phbr8-the-complete-book-of-elves                                      | código TSR 2131  |
| 44  | REF6 Rogues' Gallery                                                   | —                                                          | suplemento     | 1992 | no consta  | ref6-rogues-gallery                                                   | código TSR 9380  |
| 45  | The Magic Encyclopedia: Volume One                                     | Enciclopedia de la Magia                                   | suplemento     | 1992 | sí         | the-magic-encyclopedia-volume-one                                     | código TSR 9293  |
| 46  | Book of Artifacts                                                      | —                                                          | suplemento     | 1993 | no consta  | book-of-artifacts                                                     | código TSR 2138  |
| 47  | CGR2 The Complete Gladiator's Handbook                                 | Manual del Buen Gladiador                                  | suplemento     | 1993 | sí         | cgr2-the-complete-gladiators-handbook                                 | código TSR 2419  |
| 48  | DMGR5 Creative Campaigning                                             | —                                                          | suplemento     | 1993 | no consta  | dmgr5-creative-campaigning                                            | código TSR 2133  |
| 49  | Dragon Mountain                                                        | —                                                          | aventura       | 1993 | no consta  | dragon-mountain                                                       | código TSR 1089  |
| 50  | GA1 The Murky Deep                                                     | Tenebrosas Profundidades                                   | aventura       | 1993 | sí         | ga1-the-murky-deep                                                    | código TSR 9422  |
| 51  | GA2 Swamplight                                                         | Peligro en el Pantano                                      | aventura       | 1993 | sí         | ga2-swamplight                                                        | código TSR 9424  |
| 52  | GA3 Tales of Enchantment                                               | El Bosque Mágico                                           | aventura       | 1993 | sí         | ga3-tales-of-enchantment                                              | código TSR 9428  |
| 53  | HHQ3 Thief's Challenge                                                 | —                                                          | aventura       | 1993 | no consta  | hhq3-thiefs-challenge                                                 | código TSR 9420  |
| 54  | HHQ4 Cleric's Challenge                                                | El Desafío del Clérigo                                     | aventura       | 1993 | sí         | hhq4-clerics-challenge                                                | código TSR 9429  |
| 55  | HR5 The Glory of Rome Campaign Sourcebook                              | —                                                          | suplemento     | 1993 | no consta  | hr5-the-glory-of-rome-campaign-sourcebook                             | código TSR 9425  |
| 56  | MC15 Monstrous Compendium Ravenloft Appendix II: Children of the Night | —                                                          | suplemento     | 1993 | no consta  | mc15-monstrous-compendium-ravenloft-appendix-ii-children-of-the-night | código TSR 2139  |
| 57  | Monstrous Manual                                                       | Manual Monstruoso Volumen I / Manual Monstruoso Volumen II | básico         | 1993 | sí         | monstrous-manual-2e                                                   | código TSR 2140  |
| 58  | PG1 Player's Guide to the Dragonlance Campaign                         | —                                                          | suplemento     | 1993 | no consta  | pg1-players-guide-to-the-dragonlance-campaign                         | código TSR 2143  |
| 59  | PG2 Player's Guide to the Forgotten Realms Campaign                    | —                                                          | suplemento     | 1993 | no consta  | pg2-players-guide-to-the-forgotten-realms-campaign                    | código TSR 2142  |
| 60  | PHBR10 The Complete Book of Humanoids                                  | —                                                          | suplemento     | 1993 | no consta  | phbr10-the-complete-book-of-humanoids                                 | código TSR 2135  |
| 61  | PHBR11 The Complete Ranger's Handbook                                  | —                                                          | suplemento     | 1993 | no consta  | phbr11-the-complete-rangers-handbook                                  | código TSR 2136  |
| 62  | PHBR9 The Complete Book of Gnomes & Halflings                          | —                                                          | suplemento     | 1993 | no consta  | phbr9-the-complete-book-of-gnomes-and-halflings                       | código TSR 2134  |
| 63  | The Magic Encyclopedia: Volume Two                                     | —                                                          | suplemento     | 1993 | no consta  | the-magic-encyclopedia-volume-two                                     | código TSR 9421  |
| 64  | Age of Heroes Campaign Sourcebook                                      | —                                                          | suplemento     | 1994 | no consta  | age-of-heroes-campaign-sourcebook                                     | código TSR 9408  |
| 65  | CGR3 The Complete Sha'ir's Handbook                                    | —                                                          | suplemento     | 1994 | no consta  | cgr3-the-complete-shairs-handbook                                     | código TSR 2146  |
| 66  | City Sites                                                             | —                                                          | suplemento     | 1994 | no consta  | city-sites                                                            | código TSR 9464  |
| 67  | Council of Wyrms                                                       | —                                                          | aventura       | 1994 | no consta  | council-of-wyrms                                                      | código TSR 1107  |
| 68  | First Quest                                                            | —                                                          | caja de inicio | 1994 | no consta  | first-quest                                                           | código TSR 1105  |
| 69  | GR4 Treasure Chest                                                     | —                                                          | suplemento     | 1994 | no consta  | gr4-treasure-chest                                                    | código TSR 9426  |
| 70  | HHQ5 Fighter's Challenge II                                            | —                                                          | aventura       | 1994 | no consta  | hhq5-fighters-challenge-ii                                            | código TSR 9427  |
| 71  | HHQ6 Wizard's Challenge II                                             | —                                                          | aventura       | 1994 | no consta  | hhq6-wizards-challenge-ii                                             | código TSR 9454  |
| 72  | Monstrous Compendium Annual Volume One                                 | —                                                          | suplemento     | 1994 | no consta  | monstrous-compendium-annual-volume-one                                | código TSR 2145  |
| 73  | Mystara Monstrous Compendium Appendix                                  | —                                                          | suplemento     | 1994 | no consta  | mystara-monstrous-compendium-appendix                                 | código TSR 2501  |
| 74  | Ravenloft Monstrous Compendium Appendix III: Creatures of Darkness     | —                                                          | suplemento     | 1994 | no consta  | ravenloft-monstrous-compendium-appendix-iii-creatures-of-darkness     | código TSR 2153  |
| 75  | Red Steel                                                              | —                                                          | suplemento     | 1994 | no consta  | red-steel                                                             | código TSR 2504  |
| 76  | Temple, Tower, and Tomb                                                | —                                                          | aventura       | 1994 | no consta  | temple-tower-and-tomb                                                 | código TSR 9448  |
| 77  | The Complete Book of Villains                                          | —                                                          | suplemento     | 1994 | no consta  | the-complete-book-of-villains                                         | código TSR 2144  |
| 78  | The Complete Druid's Handbook                                          | —                                                          | suplemento     | 1994 | no consta  | the-complete-druids-handbook                                          | código TSR 2150  |
| 79  | The Complete Paladin's Handbook                                        | —                                                          | suplemento     | 1994 | no consta  | the-complete-paladins-handbook                                        | código TSR 2147  |
| 80  | The Crusades Campaign Sourcebook                                       | —                                                          | suplemento     | 1994 | no consta  | the-crusades-campaign-sourcebook                                      | código TSR 9469  |
| 81  | Castle Sites                                                           | —                                                          | suplemento     | 1995 | no consta  | castle-sites                                                          | código TSR 9479  |
| 82  | Chronomancer                                                           | —                                                          | suplemento     | 1995 | no consta  | chronomancer                                                          | código TSR 9506  |
| 83  | Country Sites                                                          | —                                                          | suplemento     | 1995 | no consta  | country-sites                                                         | código TSR 9482  |
| 84  | Dark Sun Monstrous Compendium Appendix II: Terrors Beyond Tyr          | —                                                          | suplemento     | 1995 | no consta  | dark-sun-monstrous-compendium-appendix-ii-terrors-beyond-tyr          | código TSR 2433  |
| 85  | Dungeon Master Option: High-Level Campaigns                            | —                                                          | suplemento     | 1995 | no consta  | dungeon-master-option-high-level-campaigns                            | código TSR 2156  |
| 86  | Encyclopedia Magica Volume One                                         | —                                                          | suplemento     | 1995 | no consta  | encyclopedia-magica-volume-one                                        | código TSR 2141  |
| 87  | Encyclopedia Magica Volume Three                                       | —                                                          | suplemento     | 1995 | no consta  | encyclopedia-magica-volume-three                                      | código TSR 2157  |
| 88  | Encyclopedia Magica Volume Two                                         | —                                                          | suplemento     | 1995 | no consta  | encyclopedia-magica-volume-two                                        | código TSR 2152  |
| 89  | HHQ7 Thief's Challenge II: Beacon Point                                | —                                                          | aventura       | 1995 | no consta  | hhq7-thiefs-challenge-ii-beacon-point                                 | código TSR 9478  |
| 90  | HHQ8 Cleric's Challenge II                                             | —                                                          | aventura       | 1995 | no consta  | hhq8-clerics-challenge-ii                                             | código TSR 9483  |
| 91  | Introduction to Advanced Dungeons & Dragons Game                       | Iniciación al Juego de Rol                                 | caja de inicio | 1995 | sí         | introduction-to-advanced-dungeons-and-dragons-game                    | código TSR 1134  |
| 92  | Night Below: An Underdark Campaign                                     | —                                                          | aventura       | 1995 | no consta  | night-below-an-underdark-campaign                                     | código TSR 1125  |
| 93  | Player's Option: Combat & Tactics                                      | —                                                          | suplemento     | 1995 | no consta  | players-option-combat-and-tactics                                     | código TSR 2149  |
| 94  | S5 The Dancing Hut of Baba Yaga                                        | —                                                          | aventura       | 1995 | no consta  | s5-the-dancing-hut-of-baba-yaga                                       | código TSR 9471  |
| 95  | S6 Labyrinth of Madness                                                | —                                                          | aventura       | 1995 | no consta  | s6-labyrinth-of-madness                                               | código TSR 9503  |
| 96  | Savage Baronies                                                        | —                                                          | suplemento     | 1995 | no consta  | savage-baronies                                                       | código TSR 9500  |
| 97  | Shaman                                                                 | —                                                          | suplemento     | 1995 | no consta  | shaman                                                                | código TSR 9507  |
| 98  | The Complete Barbarian's Handbook                                      | —                                                          | suplemento     | 1995 | no consta  | the-complete-barbarians-handbook                                      | código TSR 2148  |
| 99  | The Complete Book of Necromancers                                      | —                                                          | suplemento     | 1995 | no consta  | the-complete-book-of-necromancers                                     | código TSR 2151  |
| 100 | The Complete Ninja's Handbook                                          | —                                                          | suplemento     | 1995 | no consta  | the-complete-ninjas-handbook                                          | código TSR 2155  |
| 101 | A Hero's Tale                                                          | —                                                          | aventura       | 1996 | no consta  | a-heros-tale                                                          | código TSR 9534  |
| 102 | DMGR8 Sages & Specialists                                              | —                                                          | suplemento     | 1996 | no consta  | dmgr8-sages-and-specialists                                           | código TSR 2146b |
| 103 | Den of Thieves                                                         | —                                                          | suplemento     | 1996 | no consta  | den-of-thieves                                                        | código TSR 9515  |
| 104 | Eye of Doom                                                            | —                                                          | aventura       | 1996 | no consta  | eye-of-doom                                                           | código TSR 9530  |
| 105 | Eye of Pain                                                            | —                                                          | aventura       | 1996 | no consta  | eye-of-pain                                                           | código TSR 9522  |
| 106 | Eye to Eye                                                             | —                                                          | aventura       | 1996 | no consta  | eye-to-eye                                                            | código TSR 9536  |
| 107 | I, Tyrant                                                              | —                                                          | suplemento     | 1996 | no consta  | i-tyrant                                                              | código TSR 9521  |
| 108 | Monstrous Compendium Annual Volume Three                               | —                                                          | suplemento     | 1996 | no consta  | monstrous-compendium-annual-volume-three                              | código TSR 2166  |
| 109 | Player's Option: Skills & Powers                                       | —                                                          | suplemento     | 1996 | no consta  | players-option-skills-and-powers                                      | código TSR 2154  |
| 110 | Player's Option: Spells & Magic                                        | —                                                          | suplemento     | 1996 | no consta  | players-option-spells-and-magic                                       | código TSR 2163  |
| 111 | Ravenloft Monstrous Compendium Appendices I & II                       | —                                                          | suplemento     | 1996 | no consta  | ravenloft-monstrous-compendium-appendices-i-and-ii                    | código TSR 2162  |
| 112 | The Complete Starter Set                                               | —                                                          | caja de inicio | 1996 | no consta  | the-complete-starter-set                                              | código TSR 1167  |
| 113 | The Gates of Firestorm Peak                                            | —                                                          | aventura       | 1996 | no consta  | the-gates-of-firestorm-peak                                           | código TSR 9533  |
| 114 | The Rod of Seven Parts                                                 | —                                                          | aventura       | 1996 | no consta  | the-rod-of-seven-parts                                                | código TSR 1145  |
| 115 | The Silver Key                                                         | —                                                          | aventura       | 1996 | no consta  | the-silver-key                                                        | código TSR 9508  |
| 116 | Treasure Tales                                                         | —                                                          | suplemento     | 1996 | no consta  | treasure-tales                                                        | código TSR 9518  |
| 117 | Wizard's Spell Compendium Volume One                                   | —                                                          | suplemento     | 1996 | no consta  | wizards-spell-compendium-volume-one                                   | código TSR 2165  |
| 118 | World Builder's Guidebook                                              | —                                                          | suplemento     | 1996 | no consta  | world-builders-guidebook                                              | código TSR 9532  |
| 119 | Encyclopedia Magica Volume Four                                        | —                                                          | suplemento     | 1997 | no consta  | encyclopedia-magica-volume-four                                       | código TSR 2161  |
| 120 | Evil Tide                                                              | —                                                          | aventura       | 1997 | no consta  | evil-tide                                                             | código TSR 9542  |
| 121 | Jakandor, Island of War                                                | —                                                          | suplemento     | 1997 | no consta  | jakandor-island-of-war                                                | código TSR 9511  |
| 122 | Night of the Shark                                                     | —                                                          | aventura       | 1997 | no consta  | night-of-the-shark                                                    | código TSR 9550  |
| 123 | Of Ships and the Sea                                                   | —                                                          | suplemento     | 1997 | no consta  | of-ships-and-the-sea                                                  | código TSR 2170  |
| 124 | Sea of Blood                                                           | —                                                          | aventura       | 1997 | no consta  | sea-of-blood                                                          | código TSR 9560  |
| 125 | Tale of the Comet                                                      | —                                                          | suplemento     | 1997 | no consta  | tale-of-the-comet                                                     | código TSR 1143  |
| 126 | The Sea Devils                                                         | —                                                          | suplemento     | 1997 | no consta  | the-sea-devils                                                        | código TSR 9539  |
| 127 | Wizard's Spell Compendium Volume Two                                   | —                                                          | suplemento     | 1997 | no consta  | wizards-spell-compendium-volume-two                                   | código TSR 2168  |
| 128 | A Darkness Gathering                                                   | —                                                          | aventura       | 1998 | no consta  | a-darkness-gathering                                                  | código TSR 9570  |
| 129 | A Paladin in Hell                                                      | —                                                          | aventura       | 1998 | no consta  | a-paladin-in-hell                                                     | código TSR 9586  |
| 130 | College of Wizardry                                                    | —                                                          | suplemento     | 1998 | no consta  | college-of-wizardry                                                   | código TSR 9549  |
| 131 | Dawn of the Overmind                                                   | —                                                          | aventura       | 1998 | no consta  | dawn-of-the-overmind                                                  | código TSR 9572  |
| 132 | Destiny of Kings                                                       | —                                                          | aventura       | 1998 | no consta  | destiny-of-kings                                                      | código TSR 11377 |
| 133 | Dungeon Builder's Guidebook                                            | —                                                          | suplemento     | 1998 | no consta  | dungeon-builders-guidebook                                            | código TSR 9556  |
| 134 | Jakandor, Isle of Destiny                                              | —                                                          | suplemento     | 1998 | no consta  | jakandor-isle-of-destiny                                              | código TSR 9512  |
| 135 | Jakandor, Land of Legend                                               | —                                                          | aventura       | 1998 | no consta  | jakandor-land-of-legend                                               | código TSR 9472  |
| 136 | Masters of Eternal Night                                               | —                                                          | aventura       | 1998 | no consta  | masters-of-eternal-night                                              | código TSR 9571  |
| 137 | Monstrous Compendium Annual Volume Four                                | —                                                          | suplemento     | 1998 | no consta  | monstrous-compendium-annual-volume-four                               | código TSR 2173  |
| 138 | Monstrous Compendium Annual Volume Two                                 | —                                                          | suplemento     | 1998 | no consta  | monstrous-compendium-annual-volume-two                                | código TSR 2158  |
| 139 | Moonlight Madness                                                      | —                                                          | aventura       | 1998 | no consta  | moonlight-madness                                                     | código TSR 9568  |
| 140 | Return to the Tomb of Horrors                                          | Retorno a la Tumba de los Horrores                         | aventura       | 1998 | sí         | return-to-the-tomb-of-horrors                                         | código TSR 1162  |
| 141 | Road to Danger                                                         | —                                                          | aventura       | 1998 | no consta  | road-to-danger                                                        | código TSR 11376 |
| 142 | The Illithiad                                                          | —                                                          | suplemento     | 1998 | no consta  | the-illithiad                                                         | código TSR 9569  |
| 143 | Wizard's Spell Compendium Volume Four                                  | —                                                          | suplemento     | 1998 | no consta  | wizards-spell-compendium-volume-four                                  | código TSR 2177  |
| 144 | Wizard's Spell Compendium Volume Three                                 | —                                                          | suplemento     | 1998 | no consta  | wizards-spell-compendium-volume-three                                 | código TSR 2175  |
| 145 | Adventure Game                                                         | —                                                          | caja de inicio | 1999 | no consta  | adventure-game                                                        | código TSR 11450 |
| 146 | Against the Giants: The Liberation of Geoff                            | Contra los Gigantes                                        | aventura       | 1999 | sí         | against-the-giants-the-liberation-of-geoff                            | código TSR 11413 |
| 147 | Axe of the Dwarvish Lords                                              | —                                                          | aventura       | 1999 | no consta  | axe-of-the-dwarvish-lords                                             | código TSR 11347 |
| 148 | Bastion of Faith                                                       | —                                                          | suplemento     | 1999 | no consta  | bastion-of-faith                                                      | código TSR 11442 |
| 149 | Campaign Option: Council of Wyrms Setting                              | —                                                          | suplemento     | 1999 | no consta  | campaign-option-council-of-wyrms-setting                              | código TSR 11383 |
| 150 | Diablo II Adventure Game                                               | —                                                          | caja de inicio | 1999 | no consta  | diablo-ii-adventure-game                                              | código TSR 11548 |
| 151 | Dragonlance Classics 15th Anniversary Edition                          | —                                                          | aventura       | 1999 | no consta  | dragonlance-classics-15th-anniversary-edition                         | código TSR 11350 |
| 152 | Dungeons of Despair                                                    | —                                                          | aventura       | 1999 | no consta  | dungeons-of-despair                                                   | código TSR 11444 |
| 153 | Guide to Hell                                                          | —                                                          | suplemento     | 1999 | no consta  | guide-to-hell                                                         | código TSR 11431 |
| 154 | L3 Deep Dwarven Delve                                                  | —                                                          | aventura       | 1999 | no consta  | l3-deep-dwarven-delve                                                 | código TSR 9844  |
| 155 | Priest's Spell Compendium Volume One                                   | —                                                          | suplemento     | 1999 | no consta  | priests-spell-compendium-volume-one                                   | código TSR 11359 |
| 156 | Priest's Spell Compendium Volume Two                                   | —                                                          | suplemento     | 1999 | no consta  | priests-spell-compendium-volume-two                                   | código TSR 11421 |
| 157 | Ravenloft                                                              | —                                                          | aventura       | 1999 | no consta  | ravenloft-2e                                                          | código TSR 11397 |
| 158 | Return to White Plume Mountain                                         | Retorno a la Montaña del Penacho Blanco                    | aventura       | 1999 | sí         | return-to-white-plume-mountain                                        | código TSR 11434 |
| 159 | Return to the Keep on the Borderlands                                  | Retorno a la Fortaleza de la Frontera                      | aventura       | 1999 | sí         | return-to-the-keep-on-the-borderlands                                 | código TSR 11327 |
| 160 | TSR Jam 1999                                                           | —                                                          | aventura       | 1999 | no consta  | tsr-jam-1999                                                          | código TSR 11445 |
| 161 | The Shattered Circle                                                   | —                                                          | aventura       | 1999 | no consta  | the-shattered-circle                                                  | código TSR 11325 |
| 162 | Warriors of Heaven                                                     | —                                                          | suplemento     | 1999 | no consta  | warriors-of-heaven                                                    | código TSR 11361 |
| 163 | Diablo II: The Awakening                                               | —                                                          | aventura       | 2000 | no consta  | diablo-ii-the-awakening                                               | código TSR 11612 |
| 164 | Die Vecna Die!                                                         | —                                                          | aventura       | 2000 | no consta  | die-vecna-die                                                         | código TSR 11662 |
| 165 | Priest's Spell Compendium Volume Three                                 | —                                                          | suplemento     | 2000 | no consta  | priests-spell-compendium-volume-three                                 | código TSR 11611 |
| 166 | Reverse Dungeon                                                        | —                                                          | aventura       | 2000 | no consta  | reverse-dungeon                                                       | código TSR 11392 |
| 167 | The Apocalypse Stone                                                   | —                                                          | aventura       | 2000 | no consta  | the-apocalypse-stone                                                  | código TSR 11614 |
| 168 | Vortex of Madness                                                      | —                                                          | suplemento     | 2000 | no consta  | vortex-of-madness                                                     | código TSR 11326 |

#### AD&D 2.ª: Al-Qadim

| #   | Título original                 | Título en castellano | Tipo         | Año  | Castellano | Ficha                           | Nota            |
| --- | ------------------------------- | -------------------- | ------------ | ---- | ---------- | ------------------------------- | --------------- |
| 1   | ALQ1 Golden Voyages             | —                    | aventura     | 1992 | no consta  | alq1-golden-voyages             | código TSR 9366 |
| 2   | Arabian Adventures              | —                    | ambientación | 1992 | no consta  | arabian-adventures              | código TSR 2126 |
| 3   | Land of Fate                    | —                    | ambientación | 1992 | no consta  | land-of-fate                    | código TSR 1077 |
| 4   | ALQ2 Assassin Mountain          | —                    | aventura     | 1993 | no consta  | alq2-assassin-mountain          | código TSR 9431 |
| 5   | ALQ3 A Dozen and One Adventures | —                    | aventura     | 1993 | no consta  | alq3-a-dozen-and-one-adventures | código TSR 9432 |
| 6   | ALQ4 Secrets of the Lamp        | —                    | aventura     | 1993 | no consta  | alq4-secrets-of-the-lamp        | código TSR 9433 |
| 7   | City of Delights                | —                    | ambientación | 1993 | no consta  | city-of-delights                | código TSR 1091 |
| 8   | ALQ5 Ruined Kingdoms            | —                    | aventura     | 1994 | no consta  | alq5-ruined-kingdoms            | código TSR 9440 |
| 9   | ALQ6 Cities of Bone             | —                    | aventura     | 1994 | no consta  | alq6-cities-of-bone             | código TSR 9467 |
| 10  | ALQ7 Corsairs of the Great Sea  | —                    | aventura     | 1994 | no consta  | alq7-corsairs-of-the-great-sea  | código TSR 9449 |
| 11  | ALQ8 Caravans                   | —                    | aventura     | 1994 | no consta  | alq8-caravans                   | código TSR 9459 |
| 12  | Reunion                         | —                    | aventura     | 1998 | no consta  | reunion                         | código TSR 9584 |

#### AD&D 2.ª: Birthright

| #   | Título original                         | Título en castellano | Tipo         | Año  | Castellano | Ficha                                  | Nota            |
| --- | --------------------------------------- | -------------------- | ------------ | ---- | ---------- | -------------------------------------- | --------------- |
| 1   | Birthright Campaign Setting             | —                    | ambientación | 1995 | no consta  | birthright-campaign-setting            | código TSR 3100 |
| 2   | Blood Enemies: Abominations of Cerilia  | —                    | ambientación | 1995 | no consta  | blood-enemies-abominations-of-cerilia  | código TSR 3101 |
| 3   | Cities of the Sun                       | —                    | ambientación | 1995 | no consta  | cities-of-the-sun                      | código TSR 3103 |
| 4   | Player's Secrets of Ariya               | —                    | ambientación | 1995 | no consta  | players-secrets-of-ariya               | código TSR 3111 |
| 5   | Player's Secrets of Endier              | —                    | ambientación | 1995 | no consta  | players-secrets-of-endier              | código TSR 3105 |
| 6   | Player's Secrets of Ilien               | —                    | ambientación | 1995 | no consta  | players-secrets-of-ilien               | código TSR 3108 |
| 7   | Player's Secrets of Medoere             | —                    | ambientación | 1995 | no consta  | players-secrets-of-medoere             | código TSR 3106 |
| 8   | Player's Secrets of Roesone             | —                    | ambientación | 1995 | no consta  | players-secrets-of-roesone             | código TSR 3104 |
| 9   | Player's Secrets of Talinie             | —                    | ambientación | 1995 | no consta  | players-secrets-of-talinie             | código TSR 3109 |
| 10  | Player's Secrets of Tuornen             | —                    | ambientación | 1995 | no consta  | players-secrets-of-tuornen             | código TSR 3107 |
| 11  | Sword and Crown                         | —                    | aventura     | 1995 | no consta  | sword-and-crown                        | código TSR 3102 |
| 12  | Warlock of the Stonecrowns              | —                    | aventura     | 1995 | no consta  | warlock-of-the-stonecrowns             | código TSR 3110 |
| 13  | Havens of the Great Bay                 | —                    | ambientación | 1996 | no consta  | havens-of-the-great-bay                | código TSR 3129 |
| 14  | Legends of the Hero-Kings               | —                    | aventura     | 1996 | no consta  | legends-of-the-hero-kings              | código TSR 3125 |
| 15  | Naval Battle Rules: The Seas of Cerilia | —                    | ambientación | 1996 | no consta  | naval-battle-rules-the-seas-of-cerilia | código TSR 3134 |
| 16  | Player's Secrets of Baruk-Azhik         | —                    | ambientación | 1996 | no consta  | players-secrets-of-baruk-azhik         | código TSR 3120 |
| 17  | Player's Secrets of Binsada             | —                    | ambientación | 1996 | no consta  | players-secrets-of-binsada             | código TSR 3119 |
| 18  | Player's Secrets of Halskapa            | —                    | ambientación | 1996 | no consta  | players-secrets-of-halskapa            | código TSR 3122 |
| 19  | Player's Secrets of Khourane            | —                    | ambientación | 1996 | no consta  | players-secrets-of-khourane            | código TSR 3123 |
| 20  | Player's Secrets of Stjordvik           | —                    | ambientación | 1996 | no consta  | players-secrets-of-stjordvik           | código TSR 3127 |
| 21  | Player's Secrets of Tuarhievel          | —                    | ambientación | 1996 | no consta  | players-secrets-of-tuarhievel          | código TSR 3124 |
| 22  | The Book of Magecraft                   | —                    | ambientación | 1996 | no consta  | the-book-of-magecraft                  | código TSR 3117 |
| 23  | The Rjurik Highlands                    | —                    | ambientación | 1996 | no consta  | the-rjurik-highlands                   | código TSR 3121 |
| 24  | The Sword of Roele                      | —                    | aventura     | 1996 | no consta  | the-sword-of-roele                     | código TSR 3118 |
| 25  | King of the Giantdowns                  | —                    | aventura     | 1997 | no consta  | king-of-the-giantdowns                 | código TSR 3142 |
| 26  | The Book of Priestcraft                 | —                    | ambientación | 1997 | no consta  | the-book-of-priestcraft                | código TSR 3126 |
| 27  | Tribes of the Heartless Waste           | —                    | ambientación | 1997 | no consta  | tribes-of-the-heartless-waste          | código TSR 3147 |
| 28  | Player's Secrets of Hogunmark           | —                    | ambientación | 1998 | no consta  | players-secrets-of-hogunmark           | código TSR 3135 |

#### AD&D 2.ª: Dark Sun

| #   | Título original                               | Título en castellano     | Tipo         | Año  | Castellano | Ficha                                        | Nota            |
| --- | --------------------------------------------- | ------------------------ | ------------ | ---- | ---------- | -------------------------------------------- | --------------- |
| 1   | DS1 Freedom                                   | Libertad                 | aventura     | 1991 | sí         | ds1-freedom                                  | código TSR 2401 |
| 2   | Dark Sun                                      | Dark Sun: Caja Básica    | ambientación | 1991 | sí         | dark-sun                                     | código TSR 2400 |
| 3   | DSQ1 Road to Urik                             | —                        | aventura     | 1992 | no consta  | dsq1-road-to-urik                            | código TSR 2406 |
| 4   | DSQ2 Arcane Shadows                           | —                        | aventura     | 1992 | no consta  | dsq2-arcane-shadows                          | código TSR 2410 |
| 5   | DSQ3 Asticlian Gambit                         | —                        | aventura     | 1992 | no consta  | dsq3-asticlian-gambit                        | código TSR 2412 |
| 6   | DSR1 Slave Tribes                             | Tribus de Esclavos       | ambientación | 1992 | sí         | dsr1-slave-tribes                            | código TSR 2404 |
| 7   | DSR2 Dune Trader                              | El Mercader de las Dunas | ambientación | 1992 | sí         | dsr2-dune-trader                             | código TSR 2407 |
| 8   | DSR3 Veiled Alliance                          | —                        | ambientación | 1992 | no consta  | dsr3-veiled-alliance                         | código TSR 2411 |
| 9   | DSR4 Valley of Dust and Fire                  | Valle de Polvo y Fuego   | ambientación | 1992 | sí         | dsr4-valley-of-dust-and-fire                 | código TSR 2413 |
| 10  | Dragon Kings                                  | Los Reyes Dragón         | ambientación | 1992 | sí         | dragon-kings                                 | código TSR 2408 |
| 11  | DSE1 Dragon's Crown                           | —                        | aventura     | 1993 | no consta  | dse1-dragons-crown                           | código TSR 2416 |
| 12  | DSM1 Black Flames                             | —                        | aventura     | 1993 | no consta  | dsm1-black-flames                            | código TSR 2417 |
| 13  | DSM1 Merchant House of Amketch                | —                        | aventura     | 1993 | no consta  | dsm1-merchant-house-of-amketch               | código TSR 2421 |
| 14  | DSM3 Marauders of Nibenay                     | —                        | aventura     | 1993 | no consta  | dsm3-marauders-of-nibenay                    | código TSR 2424 |
| 15  | DSS1 City-State of Tyr                        | —                        | ambientación | 1993 | no consta  | dss1-city-state-of-tyr                       | código TSR 2420 |
| 16  | DSS2 Earth, Air, Fire, and Water              | —                        | ambientación | 1993 | no consta  | dss2-earth-air-fire-and-water                | código TSR 2422 |
| 17  | DSS3 Elves of Athas                           | —                        | ambientación | 1993 | no consta  | dss3-elves-of-athas                          | código TSR 2423 |
| 18  | The Ivory Triangle                            | —                        | ambientación | 1993 | no consta  | the-ivory-triangle                           | código TSR 2418 |
| 19  | City by the Silt Sea                          | —                        | ambientación | 1994 | no consta  | city-by-the-silt-sea                         | código TSR 2432 |
| 20  | DSE2 Black Spine                              | —                        | aventura     | 1994 | no consta  | dse2-black-spine                             | código TSR 2428 |
| 21  | Forest Maker                                  | —                        | aventura     | 1994 | no consta  | forest-maker                                 | código TSR 2430 |
| 22  | The Will and the Way                          | —                        | ambientación | 1994 | no consta  | the-will-and-the-way                         | código TSR 2431 |
| 23  | Beyond the Prism Pentad                       | —                        | ambientación | 1995 | no consta  | beyond-the-prism-pentad                      | código TSR 2441 |
| 24  | Dark Sun: Expanded & Revised                  | —                        | ambientación | 1995 | no consta  | dark-sun-expanded-and-revised                | código TSR 2438 |
| 25  | Thri-Kreen of Athas                           | —                        | ambientación | 1995 | no consta  | thri-kreen-of-athas                          | código TSR 2437 |
| 26  | Windriders of the Jagged Cliffs               | —                        | ambientación | 1995 | no consta  | windriders-of-the-jagged-cliffs              | código TSR 2439 |
| 27  | Defilers and Preservers: The Wizards of Athas | —                        | ambientación | 1996 | no consta  | defilers-and-preservers-the-wizards-of-athas | código TSR 2445 |
| 28  | Mind Lords of the Last Sea                    | —                        | ambientación | 1996 | no consta  | mind-lords-of-the-last-sea                   | código TSR 2444 |
| 29  | Psionic Artifacts of Athas                    | —                        | ambientación | 1996 | no consta  | psionic-artifacts-of-athas                   | código TSR 2446 |

#### AD&D 2.ª: Dragonlance

| #   | Título original                 | Título en castellano       | Tipo         | Año  | Castellano | Ficha                          | Nota             |
| --- | ------------------------------- | -------------------------- | ------------ | ---- | ---------- | ------------------------------ | ---------------- |
| 1   | DLE1 In Search of Dragons       | En Busca de los Dragones   | aventura     | 1989 | sí         | dle1-in-search-of-dragons      | código TSR 9243  |
| 2   | DLE2 Dragon Magic               | Magia de Dragón            | aventura     | 1989 | sí         | dle2-dragon-magic              | código TSR 9244  |
| 3   | DLE3 Dragon Keep                | La Ciudadela del Dragón    | aventura     | 1989 | sí         | dle3-dragon-keep               | código TSR 9245  |
| 4   | Time of the Dragon              | Tiempo del Dragón          | ambientación | 1989 | sí         | time-of-the-dragon             | código TSR 1050  |
| 5   | DLA1 Dragon Dawn                | —                          | aventura     | 1990 | no consta  | dla1-dragon-dawn               | código TSR 9275  |
| 6   | DLA2 Dragon Knight              | —                          | aventura     | 1990 | no consta  | dla2-dragon-knight             | código TSR 9285  |
| 7   | DLA3 Dragon's Rest              | —                          | aventura     | 1990 | no consta  | dla3-dragons-rest              | código TSR 9294  |
| 8   | DLR1 Otherlands                 | Otras Tierras              | ambientación | 1990 | sí         | dlr1-otherlands                | código TSR 9278  |
| 9   | DLC1 Classics Volume I          | Clásicos Volumen I         | aventura     | 1991 | sí         | dlc1-classics-volume-i         | código TSR 9291  |
| 10  | DLR2 Taladas: The Minotaurs     | Taladas: Los Minotauros    | ambientación | 1991 | sí         | dlr2-taladas-the-minotaurs     | código TSR 9344  |
| 11  | DLS1 New Beginnings             | Nuevos Comienzos           | aventura     | 1991 | sí         | dls1-new-beginnings            | código TSR 9314  |
| 12  | DLS2 Tree Lords                 | Los Señores de los Árboles | aventura     | 1991 | sí         | dls2-tree-lords                | código TSR 9319  |
| 13  | DLS3 Oak Lords                  | Los Señores del Roble      | aventura     | 1991 | sí         | dls3-oak-lords                 | código TSR 9327  |
| 14  | DLS4 Wild Elves                 | Elfos Salvajes             | aventura     | 1991 | sí         | dls4-wild-elves                | código TSR 9334  |
| 15  | DLQ1 Knight's Sword             | —                          | aventura     | 1992 | no consta  | dlq1-knights-sword             | código TSR 9381  |
| 16  | DLQ2 Flint's Axe                | —                          | aventura     | 1992 | no consta  | dlq2-flints-axe                | código TSR 9382  |
| 17  | DLR3 Unsung Heroes              | —                          | ambientación | 1992 | no consta  | dlr3-unsung-heroes             | código TSR 9383  |
| 18  | Tales of the Lance              | Relatos de la Lanza        | ambientación | 1992 | sí         | tales-of-the-lance             | código TSR 1074  |
| 19  | DLC2 Classics Volume II         | Clasicos Volumen II        | aventura     | 1993 | sí         | dlc2-classics-volume-ii        | código TSR 9394  |
| 20  | DLT1 New Tales: The Land Reborn | —                          | aventura     | 1993 | no consta  | dlt1-new-tales-the-land-reborn | código TSR 9314b |
| 21  | DLT2 Dragonlance Book of Lairs  | El Libro de las Guaridas   | aventura     | 1993 | sí         | dlt2-dragonlance-book-of-lairs | código TSR 9396  |
| 22  | Dwarven Kingdoms of Krynn       | —                          | ambientación | 1993 | no consta  | dwarven-kingdoms-of-krynn      | código TSR 1086  |
| 23  | DLC3 Classics Volume III        | Clásicos Volumen III       | aventura     | 1994 | sí         | dlc3-classics-volume-iii       | código TSR 9453  |
| 24  | The History of Dragonlance      | —                          | ambientación | 1995 | no consta  | the-history-of-dragonlance     | código TSR 8372  |

#### AD&D 2.ª: Reinos Olvidados

| #   | Título original                                                            | Título en castellano                                                           | Tipo         | Año  | Castellano | Ficha                                                                  | Nota             |
| --- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------ | ---- | ---------- | ---------------------------------------------------------------------- | ---------------- |
| 1   | FR9 The Bloodstone Lands                                                   | —                                                                              | ambientación | 1989 | no consta  | fr9-the-bloodstone-lands                                               | código TSR 9267  |
| 2   | LC1 Gateway to Ravens Bluff, The Living City                               | —                                                                              | ambientación | 1989 | no consta  | lc1-gateway-to-ravens-bluff-the-living-city                            | código TSR 9283  |
| 3   | FA1 Halls of the High King                                                 | —                                                                              | aventura     | 1990 | no consta  | fa1-halls-of-the-high-king                                             | código TSR 9301  |
| 4   | FOR1 Draconomicon                                                          | Draconomicón                                                                   | ambientación | 1990 | sí         | for1-draconomicon                                                      | código TSR 9297  |
| 5   | FR10 Old Empires                                                           | —                                                                              | ambientación | 1990 | no consta  | fr10-old-empires                                                       | código TSR 9274  |
| 6   | FR11 Dwarves Deep                                                          | —                                                                              | ambientación | 1990 | no consta  | fr11-dwarves-deep                                                      | código TSR 9300  |
| 7   | FRA1 Storm Riders                                                          | —                                                                              | aventura     | 1990 | no consta  | fra1-storm-riders                                                      | código TSR 9281  |
| 8   | FRA2 Black Courser                                                         | —                                                                              | aventura     | 1990 | no consta  | fra2-black-courser                                                     | código TSR 9290  |
| 9   | FRA3 Blood Charge                                                          | —                                                                              | aventura     | 1990 | no consta  | fra3-blood-charge                                                      | código TSR 9304  |
| 10  | Forgotten Realms Adventures                                                | Forgotten Realms Aventuras                                                     | ambientación | 1990 | sí         | forgotten-realms-adventures                                            | código TSR 2106  |
| 11  | LC2 Inside Ravens Bluff, The Living City                                   | —                                                                              | ambientación | 1990 | no consta  | lc2-inside-ravens-bluff-the-living-city                                | código TSR 9282  |
| 12  | The Forgotten Realms Atlas                                                 | Atlas de los Reinos Olvidados                                                  | ambientación | 1990 | sí         | the-forgotten-realms-atlas                                             | código TSR 8442  |
| 13  | The Horde                                                                  | —                                                                              | ambientación | 1990 | no consta  | the-horde                                                              | código TSR 1055  |
| 14  | FA2 Nightmare Keep                                                         | —                                                                              | aventura     | 1991 | no consta  | fa2-nightmare-keep                                                     | código TSR 9341  |
| 15  | FMA1 Fires of Zatal                                                        | —                                                                              | aventura     | 1991 | no consta  | fma1-fires-of-zatal                                                    | código TSR 9333  |
| 16  | FMA2 Endless Armies                                                        | —                                                                              | aventura     | 1991 | no consta  | fma2-endless-armies                                                    | código TSR 9340  |
| 17  | FOR2 The Drow of the Underdark                                             | Los Drow de la Suboscuridad                                                    | ambientación | 1991 | sí         | for2-the-drow-of-the-underdark                                         | código TSR 9326  |
| 18  | FR12 Horde Campaign                                                        | —                                                                              | ambientación | 1991 | no consta  | fr12-horde-campaign                                                    | código TSR 9324  |
| 19  | FR13 Anauroch                                                              | —                                                                              | ambientación | 1991 | no consta  | fr13-anauroch                                                          | código TSR 9320  |
| 20  | LC3 Nightwatch in the Living City                                          | —                                                                              | ambientación | 1991 | no consta  | lc3-nightwatch-in-the-living-city                                      | código TSR 9316  |
| 21  | LC4 Port of Ravens Bluff                                                   | —                                                                              | ambientación | 1991 | no consta  | lc4-port-of-ravens-bluff                                               | código TSR 9315  |
| 22  | Maztica                                                                    | —                                                                              | ambientación | 1991 | no consta  | maztica                                                                | código TSR 1066  |
| 23  | The Ruins of Undermountain                                                 | Las Ruinas de Bajomontaña                                                      | ambientación | 1991 | sí         | the-ruins-of-undermountain                                             | código TSR 1060  |
| 24  | Aurora's Whole Realms Catalogue                                            | —                                                                              | ambientación | 1992 | no consta  | auroras-whole-realms-catalogue                                         | código TSR 9358  |
| 25  | FMQ1 City of Gold                                                          | —                                                                              | aventura     | 1992 | no consta  | fmq1-city-of-gold                                                      | código TSR 9349  |
| 26  | FOR3 Pirates of the Fallen Stars                                           | —                                                                              | ambientación | 1992 | no consta  | for3-pirates-of-the-fallen-stars                                       | código TSR 9346  |
| 27  | FR14 The Great Glacier                                                     | —                                                                              | ambientación | 1992 | no consta  | fr14-the-great-glacier                                                 | código TSR 9351  |
| 28  | FR15 Gold & Glory                                                          | —                                                                              | ambientación | 1992 | no consta  | fr15-gold-and-glory                                                    | código TSR 9373  |
| 29  | FRQ1 Haunted Halls of Eveningstar                                          | —                                                                              | aventura     | 1992 | no consta  | frq1-haunted-halls-of-eveningstar                                      | código TSR 9354  |
| 30  | FRQ2 Hordes of Dragonspear                                                 | —                                                                              | aventura     | 1992 | no consta  | frq2-hordes-of-dragonspear                                             | código TSR 9369  |
| 31  | Menzoberranzan                                                             | Menzoberranzan                                                                 | ambientación | 1992 | sí         | menzoberranzan                                                         | código TSR 1083  |
| 32  | Volo's Guide to Waterdeep                                                  | Guía de Volo para Aguas Profundas                                              | ambientación | 1992 | sí         | volos-guide-to-waterdeep                                               | código TSR 9379  |
| 33  | FOR4 The Code of the Harpers                                               | —                                                                              | ambientación | 1993 | no consta  | for4-the-code-of-the-harpers                                           | código TSR 9390  |
| 34  | FR16 The Shining South                                                     | —                                                                              | ambientación | 1993 | no consta  | fr16-the-shining-south                                                 | código TSR 9388  |
| 35  | FRM1 The Jungles of Chult                                                  | —                                                                              | aventura     | 1993 | no consta  | frm1-the-jungles-of-chult                                              | código TSR 9389  |
| 36  | FRQ3 Doom of Daggerdale                                                    | —                                                                              | aventura     | 1993 | no consta  | frq3-doom-of-daggerdale                                                | código TSR 9391  |
| 37  | FRS1 The Dalelands                                                         | —                                                                              | ambientación | 1993 | no consta  | frs1-the-dalelands                                                     | código TSR 9392  |
| 38  | Forgotten Realms Campaign Setting                                          | Forgotten Realms Vandemécum de Campaña / Reinos Olvidados Escenario de Campaña | ambientación | 1993 | sí         | forgotten-realms-campaign-setting                                      | código TSR 1085  |
| 39  | The Ruins of Myth Drannor                                                  | —                                                                              | ambientación | 1993 | no consta  | the-ruins-of-myth-drannor                                              | código TSR 1084  |
| 40  | Volo's Guide to the North                                                  | —                                                                              | ambientación | 1993 | no consta  | volos-guide-to-the-north                                               | código TSR 9393  |
| 41  | City of Splendors                                                          | —                                                                              | ambientación | 1994 | no consta  | city-of-splendors                                                      | código TSR 1109  |
| 42  | Cormyr                                                                     | —                                                                              | ambientación | 1994 | no consta  | cormyr                                                                 | código TSR 9410  |
| 43  | Elminster's Ecologies                                                      | —                                                                              | ambientación | 1994 | no consta  | elminsters-ecologies                                                   | código TSR 1111  |
| 44  | FOR5 Elves of Evermeet                                                     | Los Elfos de Siempreunidos                                                     | ambientación | 1994 | sí         | for5-elves-of-evermeet                                                 | código TSR 9430  |
| 45  | Forgotten Realms Book of Lairs                                             | —                                                                              | ambientación | 1994 | no consta  | forgotten-realms-book-of-lairs                                         | código TSR 9465  |
| 46  | Marco Volo: Arrival                                                        | —                                                                              | aventura     | 1994 | no consta  | marco-volo-arrival                                                     | código TSR 9455  |
| 47  | Marco Volo: Departure                                                      | —                                                                              | aventura     | 1994 | no consta  | marco-volo-departure                                                   | código TSR 9444  |
| 48  | Marco Volo: Journey                                                        | —                                                                              | aventura     | 1994 | no consta  | marco-volo-journey                                                     | código TSR 9450  |
| 49  | The Ruins of Undermountain II: The Deep Levels                             | —                                                                              | ambientación | 1994 | no consta  | the-ruins-of-undermountain-ii-the-deep-levels                          | código TSR 1104  |
| 50  | Volo's Guide to the Sword Coast                                            | Guía de Volo para la Costa de la Espada                                        | ambientación | 1994 | sí         | volos-guide-to-the-sword-coast                                         | código TSR 9460  |
| 51  | Elminster's Ecologies Appendix I: The Battle of Bones / Hill of Lost Souls | —                                                                              | ambientación | 1995 | no consta  | elminsters-ecologies-appendix-i-the-battle-of-bones-hill-of-lost-souls | código TSR 9489  |
| 52  | Elminster's Ecologies Appendix II: The High Moor / The Serpent Hills       | —                                                                              | ambientación | 1995 | no consta  | elminsters-ecologies-appendix-ii-the-high-moor-the-serpent-hills       | código TSR 9490  |
| 53  | FOR6 The Seven Sisters                                                     | —                                                                              | ambientación | 1995 | no consta  | for6-the-seven-sisters                                                 | código TSR 9475  |
| 54  | FOR7 Giantcraft                                                            | —                                                                              | ambientación | 1995 | no consta  | for7-giantcraft                                                        | código TSR 9487  |
| 55  | FOR8 Pages From the Mages                                                  | —                                                                              | ambientación | 1995 | no consta  | for8-pages-from-the-mages                                              | código TSR 9491  |
| 56  | FOR9 Wizards and Rogues of the Realms                                      | —                                                                              | ambientación | 1995 | no consta  | for9-wizards-and-rogues-of-the-realms                                  | código TSR 9492  |
| 57  | Ruins of Zhentil Keep                                                      | —                                                                              | ambientación | 1995 | no consta  | ruins-of-zhentil-keep                                                  | código TSR 1120  |
| 58  | Spellbound                                                                 | —                                                                              | ambientación | 1995 | no consta  | spellbound                                                             | código TSR 1121  |
| 59  | The Moonsea                                                                | —                                                                              | ambientación | 1995 | no consta  | the-moonsea                                                            | código TSR 9474  |
| 60  | The Return of Randal Morn                                                  | —                                                                              | aventura     | 1995 | no consta  | the-return-of-randal-morn                                              | código TSR 9488  |
| 61  | The Secret of Spiderhaunt                                                  | —                                                                              | aventura     | 1995 | no consta  | the-secret-of-spiderhaunt                                              | código TSR 9485  |
| 62  | The Sword of the Dales                                                     | —                                                                              | aventura     | 1995 | no consta  | the-sword-of-the-dales                                                 | código TSR 9484  |
| 63  | Volo's Guide to Cormyr                                                     | Guía de Volo para Cormyr                                                       | ambientación | 1995 | sí         | volos-guide-to-cormyr                                                  | código TSR 9486  |
| 64  | FOR10 Warriors and Priests of the Realms                                   | —                                                                              | ambientación | 1996 | no consta  | for10-warriors-and-priests-of-the-realms                               | código TSR 9509  |
| 65  | Faiths & Avatars                                                           | —                                                                              | ambientación | 1996 | no consta  | faiths-and-avatars                                                     | código TSR 9516  |
| 66  | Heroes' Loredbook                                                          | —                                                                              | ambientación | 1996 | no consta  | heroes-loredbook                                                       | código TSR 9525  |
| 67  | How the Mighty Are Fallen                                                  | —                                                                              | aventura     | 1996 | no consta  | how-the-mighty-are-fallen                                              | código TSR 9540  |
| 68  | Netheril: Empire of Magic                                                  | —                                                                              | ambientación | 1996 | no consta  | netheril-empire-of-magic                                               | código TSR 1147  |
| 69  | The North: Guide to the Savage Frontier                                    | —                                                                              | ambientación | 1996 | no consta  | the-north-guide-to-the-savage-frontier                                 | código TSR 1142  |
| 70  | The Vilhon Reach                                                           | —                                                                              | ambientación | 1996 | no consta  | the-vilhon-reach                                                       | código TSR 9520  |
| 71  | Undermountain: Maddgoth's Castle                                           | —                                                                              | aventura     | 1996 | no consta  | undermountain-maddgoths-castle                                         | código TSR 9528  |
| 72  | Undermountain: Stardock                                                    | —                                                                              | aventura     | 1996 | no consta  | undermountain-stardock                                                 | código TSR 9538  |
| 73  | Undermountain: The Lost Level                                              | —                                                                              | aventura     | 1996 | no consta  | undermountain-the-lost-level                                           | código TSR 9519  |
| 74  | Volo's Guide to All Things Magical                                         | —                                                                              | ambientación | 1996 | no consta  | volos-guide-to-all-things-magical                                      | código TSR 9535  |
| 75  | Volo's Guide to the Dalelands                                              | Guía de Volo para Los Valles                                                   | ambientación | 1996 | sí         | volos-guide-to-the-dalelands                                           | código TSR 9524  |
| 76  | Castle Spulzeer                                                            | —                                                                              | aventura     | 1997 | no consta  | castle-spulzeer                                                        | código TSR 9544  |
| 77  | Four From Cormyr                                                           | —                                                                              | aventura     | 1997 | no consta  | four-from-cormyr                                                       | código TSR 9531  |
| 78  | Lands of Intrigue                                                          | —                                                                              | ambientación | 1997 | no consta  | lands-of-intrigue                                                      | código TSR 1159  |
| 79  | Powers & Pantheons                                                         | —                                                                              | ambientación | 1997 | no consta  | powers-and-pantheons                                                   | código TSR 9563  |
| 80  | Prayers From the Faithful                                                  | —                                                                              | ambientación | 1997 | no consta  | prayers-from-the-faithful                                              | código TSR 9545  |
| 81  | Calimport                                                                  | —                                                                              | ambientación | 1998 | no consta  | calimport                                                              | código TSR 9589  |
| 82  | Cormanthyr: Empire of the Elves                                            | —                                                                              | ambientación | 1998 | no consta  | cormanthyr-empire-of-the-elves                                         | código TSR 1165  |
| 83  | Demihuman Deities                                                          | —                                                                              | ambientación | 1998 | no consta  | demihuman-deities                                                      | código TSR 9585  |
| 84  | Empires of the Shining Sea                                                 | —                                                                              | ambientación | 1998 | no consta  | empires-of-the-shining-sea                                             | código TSR 9561  |
| 85  | FOR11 Cult of the Dragon                                                   | —                                                                              | ambientación | 1998 | no consta  | for11-cult-of-the-dragon                                               | código TSR 9547  |
| 86  | For Duty & Deity                                                           | —                                                                              | aventura     | 1998 | no consta  | for-duty-and-deity                                                     | código TSR 9574  |
| 87  | Hellgate Keep                                                              | —                                                                              | aventura     | 1998 | no consta  | hellgate-keep                                                          | código TSR 9562  |
| 88  | Kidnapped                                                                  | —                                                                              | aventura     | 1998 | no consta  | kidnapped                                                              | código TSR 9590  |
| 89  | The City of Ravens Bluff                                                   | —                                                                              | ambientación | 1998 | no consta  | the-city-of-ravens-bluff                                               | código TSR 9575  |
| 90  | The Fall of Myth Drannor                                                   | —                                                                              | aventura     | 1998 | no consta  | the-fall-of-myth-drannor                                               | código TSR 9558  |
| 91  | The Lost Shrine of Bundushatur                                             | —                                                                              | aventura     | 1998 | no consta  | the-lost-shrine-of-bundushatur                                         | código TSR 9573  |
| 92  | Villains' Lorebook                                                         | —                                                                              | ambientación | 1998 | no consta  | villains-lorebook                                                      | código TSR 9552  |
| 93  | Drizzt Do'Urden's Guide to the Underdark                                   | —                                                                              | ambientación | 1999 | no consta  | drizzt-dourdens-guide-to-the-underdark                                 | código TSR 11509 |
| 94  | FOR12 Demihumans of the Realms                                             | —                                                                              | ambientación | 1999 | no consta  | for12-demihumans-of-the-realms                                         | código TSR 11316 |
| 95  | Sea of Fallen Stars                                                        | —                                                                              | ambientación | 1999 | no consta  | sea-of-fallen-stars                                                    | código TSR 11393 |
| 96  | Skullport                                                                  | —                                                                              | ambientación | 1999 | no consta  | skullport                                                              | código TSR 11348 |
| 97  | The Accursed Tower                                                         | La Torre Maldita                                                               | aventura     | 1999 | sí         | the-accursed-tower                                                     | código TSR 11337 |
| 98  | Wyrmskull Throne                                                           | —                                                                              | aventura     | 1999 | no consta  | wyrmskull-throne                                                       | código TSR 11405 |
| 99  | Cloak & Dagger                                                             | —                                                                              | ambientación | 2000 | no consta  | cloak-and-dagger                                                       | código TSR 11627 |
| 100 | FOR13 Secrets of the Magister                                              | —                                                                              | ambientación | 2000 | no consta  | for13-secrets-of-the-magister                                          | código TSR 11430 |
| 101 | The Dungeon of Death                                                       | —                                                                              | aventura     | 2000 | no consta  | the-dungeon-of-death                                                   | código TSR 11622 |
| 102 | Volo's Guide to Baldur's Gate II                                           | —                                                                              | ambientación | 2000 | no consta  | volos-guide-to-baldurs-gate-ii                                         | código TSR 11626 |

#### AD&D 2.ª: Greyhawk

| #   | Título original                                       | Título en castellano                                   | Tipo         | Año  | Castellano | Ficha                                              | Nota             |
| --- | ----------------------------------------------------- | ------------------------------------------------------ | ------------ | ---- | ---------- | -------------------------------------------------- | ---------------- |
| 1   | The City of Greyhawk                                  | —                                                      | ambientación | 1989 | no consta  | the-city-of-greyhawk                               | código TSR 1043  |
| 2   | WG10 Child's Play                                     | —                                                      | aventura     | 1989 | no consta  | wg10-childs-play                                   | código TSR 9265  |
| 3   | WG11 Puppets                                          | —                                                      | aventura     | 1989 | no consta  | wg11-puppets                                       | código TSR 9269  |
| 4   | WG12 Vale of the Mage                                 | —                                                      | aventura     | 1990 | no consta  | wg12-vale-of-the-mage                              | código TSR 9270  |
| 5   | WGA1 Falcon's Revenge                                 | —                                                      | aventura     | 1990 | no consta  | wga1-falcons-revenge                               | código TSR 9279  |
| 6   | WGA2 Falconmaster                                     | —                                                      | aventura     | 1990 | no consta  | wga2-falconmaster                                  | código TSR 9289  |
| 7   | WGA3 Flames of the Falcon                             | —                                                      | aventura     | 1990 | no consta  | wga3-flames-of-the-falcon                          | código TSR 9302  |
| 8   | WGA4 Vecna Lives!                                     | —                                                      | aventura     | 1990 | no consta  | wga4-vecna-lives                                   | código TSR 9309  |
| 9   | WGR1 Greyhawk Ruins                                   | —                                                      | ambientación | 1990 | no consta  | wgr1-greyhawk-ruins                                | código TSR 9292  |
| 10  | WGS1 Five Shall Be One                                | —                                                      | aventura     | 1991 | no consta  | wgs1-five-shall-be-one                             | código TSR 9317  |
| 11  | WGS2 Howl From the North                              | —                                                      | aventura     | 1991 | no consta  | wgs2-howl-from-the-north                           | código TSR 9337  |
| 12  | Wars                                                  | —                                                      | ambientación | 1991 | no consta  | wars                                               | código TSR 1068  |
| 13  | From the Ashes                                        | —                                                      | ambientación | 1992 | no consta  | from-the-ashes                                     | código TSR 1064  |
| 14  | WGQ1 Patriots of Ulek                                 | —                                                      | aventura     | 1992 | no consta  | wgq1-patriots-of-ulek                              | código TSR 9385  |
| 15  | WGR2 Treasures of Greyhawk                            | —                                                      | ambientación | 1992 | no consta  | wgr2-treasures-of-greyhawk                         | código TSR 9360  |
| 16  | WGR3 Rary the Traitor                                 | —                                                      | ambientación | 1992 | no consta  | wgr3-rary-the-traitor                              | código TSR 9386  |
| 17  | WGM1 Border Watch                                     | —                                                      | aventura     | 1993 | no consta  | wgm1-border-watch                                  | código TSR 9406  |
| 18  | WGR4 The Marklands                                    | —                                                      | ambientación | 1993 | no consta  | wgr4-the-marklands                                 | código TSR 9398  |
| 19  | WGR5 Iuz the Evil                                     | —                                                      | ambientación | 1993 | no consta  | wgr5-iuz-the-evil                                  | código TSR 9399  |
| 20  | WGR6 The City of Skulls                               | —                                                      | ambientación | 1993 | no consta  | wgr6-the-city-of-skulls                            | código TSR 9405  |
| 21  | Crypt of Lyzandred the Mad (The Lost Tombs, Volume 2) | Las Tumbas Perdidas II: La Cripta de Lyzandred el Loco | aventura     | 1998 | sí         | crypt-of-lyzandred-the-mad-the-lost-tombs-volume-2 | código TSR 9580  |
| 22  | Player's Guide                                        | Guía del Jugador                                       | ambientación | 1998 | sí         | players-guide                                      | código TSR 9578  |
| 23  | Return of the Eight                                   | El Regreso de los Ocho                                 | aventura     | 1998 | sí         | return-of-the-eight                                | código TSR 9576  |
| 24  | The Adventure Begins                                  | Empieza la Aventura                                    | ambientación | 1998 | sí         | the-adventure-begins                               | código TSR 9577  |
| 25  | The Doomgrinder (The Lost Tombs, Volume 3)            | Las Tumbas Perdidas III: El Molino del Destino         | aventura     | 1998 | sí         | the-doomgrinder-the-lost-tombs-volume-3            | código TSR 9581  |
| 26  | The Star Cairns (The Lost Tombs, Volume 1)            | Las Tumbas Perdidas I: Los Túmulos de la Estrella      | aventura     | 1998 | sí         | the-star-cairns-the-lost-tombs-volume-1            | código TSR 9579  |
| 27  | The Scarlet Brotherhood                               | La Hermandad Escarlata                                 | ambientación | 1999 | sí         | the-scarlet-brotherhood                            | código TSR 11374 |
| 28  | Slavers                                               | —                                                      | aventura     | 2000 | no consta  | slavers                                            | código TSR 11621 |

#### AD&D 2.ª: Lankhmar

| #   | Título original                                        | Título en castellano | Tipo         | Año  | Castellano | Ficha                                                 | Nota            |
| --- | ------------------------------------------------------ | -------------------- | ------------ | ---- | ---------- | ----------------------------------------------------- | --------------- |
| 1   | LNA1 Thieves of Lankhmar                               | —                    | aventura     | 1990 | no consta  | lna1-thieves-of-lankhmar                              | código TSR 9276 |
| 2   | LNA2 Nehwon                                            | —                    | aventura     | 1990 | no consta  | lna2-nehwon                                           | código TSR 9305 |
| 3   | LNA3 Prince of Lankhmar                                | —                    | aventura     | 1990 | no consta  | lna3-prince-of-lankhmar                               | código TSR 9318 |
| 4   | LNR1 Wonders of Lankhmar                               | —                    | ambientación | 1990 | no consta  | lnr1-wonders-of-lankhmar                              | código TSR 9295 |
| 5   | LNR2 Tales of Lankhmar                                 | —                    | ambientación | 1991 | no consta  | lnr2-tales-of-lankhmar                                | código TSR 9329 |
| 6   | LNQ1 Slayers of Lankhmar                               | —                    | aventura     | 1992 | no consta  | lnq1-slayers-of-lankhmar                              | código TSR 9371 |
| 7   | Lankhmar: City of Adventure                            | —                    | ambientación | 1993 | no consta  | lankhmar-city-of-adventure                            | código TSR 2137 |
| 8   | Rogues in Lankhmar                                     | —                    | ambientación | 1994 | no consta  | rogues-in-lankhmar                                    | código TSR 9461 |
| 9   | Avengers in Lankhmar                                   | —                    | aventura     | 1995 | no consta  | avengers-in-lankhmar                                  | código TSR 9481 |
| 10  | Cutthroats of Lankhmar                                 | —                    | ambientación | 1995 | no consta  | cutthroats-of-lankhmar                                | código TSR 9470 |
| 11  | Lankhmar: The New Adventures of Fafhrd and Gray Mouser | —                    | ambientación | 1996 | no consta  | lankhmar-the-new-adventures-of-fafhrd-and-gray-mouser | código TSR 1144 |

#### AD&D 2.ª: Mystara

| #   | Título original                   | Título en castellano | Tipo         | Año  | Castellano | Ficha                              | Nota            |
| --- | --------------------------------- | -------------------- | ------------ | ---- | ---------- | ---------------------------------- | --------------- |
| 1   | Hail the Heroes                   | —                    | aventura     | 1994 | no consta  | hail-the-heroes                    | código TSR 2502 |
| 2   | Karameikos: Kingdom of Adventure  | —                    | ambientación | 1994 | no consta  | karameikos-kingdom-of-adventure    | código TSR 2500 |
| 3   | Night of the Vampire              | —                    | aventura     | 1994 | no consta  | night-of-the-vampire               | código TSR 2509 |
| 4   | Dungeon Master Survival Kit       | —                    | ambientación | 1995 | no consta  | dungeon-master-survival-kit        | código TSR 2512 |
| 5   | Glantri: Kingdom of Magic         | —                    | ambientación | 1995 | no consta  | glantri-kingdom-of-magic           | código TSR 2511 |
| 6   | Mark of Amber                     | —                    | aventura     | 1995 | no consta  | mark-of-amber                      | código TSR 2513 |
| 7   | Player's Survival Kit             | —                    | ambientación | 1995 | no consta  | players-survival-kit               | código TSR 2510 |
| 8   | Joshuan's Almanac & Book of Facts | —                    | ambientación | 1995 | no consta  | joshuans-almanac-and-book-of-facts | código TSR 2517 |

#### AD&D 2.ª: Oriental Adventures

| #   | Título original     | Título en castellano | Tipo     | Año  | Castellano | Ficha               | Nota            |
| --- | ------------------- | -------------------- | -------- | ---- | ---------- | ------------------- | --------------- |
| 1   | FROA1 Ninja Wars    | —                    | aventura | 1990 | no consta  | froa1-ninja-wars    | código TSR 9307 |
| 2   | OA6 Ronin Challenge | —                    | aventura | 1990 | no consta  | oa6-ronin-challenge | código TSR 9257 |

#### AD&D 2.ª: Planescape

| #   | Título original                               | Título en castellano              | Tipo         | Año  | Castellano | Ficha                                        | Nota            |
| --- | --------------------------------------------- | --------------------------------- | ------------ | ---- | ---------- | -------------------------------------------- | --------------- |
| 1   | In the Abyss                                  | —                                 | aventura     | 1994 | no consta  | in-the-abyss                                 | código TSR 2605 |
| 2   | Planes of Chaos                               | —                                 | ambientación | 1994 | no consta  | planes-of-chaos                              | código TSR 2603 |
| 3   | Planescape Campaign Setting                   | Planescape: Epítome de Campaña    | ambientación | 1994 | sí         | planescape-campaign-setting                  | código TSR 2600 |
| 4   | Planescape: Monstrous Compendium Appendix     | Compendio de Monstruos Volumen VI | ambientación | 1994 | sí         | planescape-monstrous-compendium-appendix     | código TSR 2602 |
| 5   | The Deva Spark                                | —                                 | aventura     | 1994 | no consta  | the-deva-spark                               | código TSR 2606 |
| 6   | The Eternal Boundary                          | La Frontera Eterna                | aventura     | 1994 | sí         | the-eternal-boundary                         | código TSR 2601 |
| 7   | Well of Worlds                                | —                                 | aventura     | 1994 | no consta  | well-of-worlds                               | código TSR 2604 |
| 8   | A Player's Primer to the Outlands             | —                                 | ambientación | 1995 | no consta  | a-players-primer-to-the-outlands             | código TSR 2610 |
| 9   | Fires of Dis                                  | —                                 | aventura     | 1995 | no consta  | fires-of-dis                                 | código TSR 2608 |
| 10  | Harbinger House                               | —                                 | aventura     | 1995 | no consta  | harbinger-house                              | código TSR 2614 |
| 11  | In the Cage: A Guide to Sigil                 | En la Jaula: Una Guía de Sigil    | ambientación | 1995 | sí         | in-the-cage-a-guide-to-sigil                 | código TSR 2609 |
| 12  | Planes of Conflict                            | —                                 | ambientación | 1995 | no consta  | planes-of-conflict                           | código TSR 2615 |
| 13  | Planes of Law                                 | —                                 | ambientación | 1995 | no consta  | planes-of-law                                | código TSR 2607 |
| 14  | Planescape: Monstrous Compendium Appendix II  | —                                 | ambientación | 1995 | no consta  | planescape-monstrous-compendium-appendix-ii  | código TSR 2613 |
| 15  | The Factol's Manifesto                        | —                                 | ambientación | 1995 | no consta  | the-factols-manifesto                        | código TSR 2611 |
| 16  | A Guide to the Astral Plane                   | —                                 | ambientación | 1996 | no consta  | a-guide-to-the-astral-plane                  | código TSR 2625 |
| 17  | Doors to the Unknown                          | —                                 | aventura     | 1996 | no consta  | doors-to-the-unknown                         | código TSR 2626 |
| 18  | Hellbound: The Blood War                      | —                                 | aventura     | 1996 | no consta  | hellbound-the-blood-war                      | código TSR 2621 |
| 19  | On Hallowed Ground                            | —                                 | ambientación | 1996 | no consta  | on-hallowed-ground                           | código TSR 2623 |
| 20  | Something Wild                                | —                                 | aventura     | 1996 | no consta  | something-wild                               | código TSR 2619 |
| 21  | The Planewalker's Handbook                    | —                                 | ambientación | 1996 | no consta  | the-planewalkers-handbook                    | código TSR 2620 |
| 22  | Uncaged: Faces of Sigil                       | —                                 | ambientación | 1996 | no consta  | uncaged-faces-of-sigil                       | código TSR 2624 |
| 23  | Dead Gods                                     | —                                 | aventura     | 1997 | no consta  | dead-gods                                    | código TSR 2631 |
| 24  | Faces of Evil: The Fiends                     | —                                 | ambientación | 1997 | no consta  | faces-of-evil-the-fiends                     | código TSR 2630 |
| 25  | The Great Modron March                        | —                                 | aventura     | 1997 | no consta  | the-great-modron-march                       | código TSR 2628 |
| 26  | A Guide to the Ethereal Plane                 | —                                 | ambientación | 1998 | no consta  | a-guide-to-the-ethereal-plane                | código TSR 2633 |
| 27  | Faction War                                   | —                                 | aventura     | 1998 | no consta  | faction-war                                  | código TSR 2629 |
| 28  | Planescape: Monstrous Compendium Appendix III | —                                 | ambientación | 1998 | no consta  | planescape-monstrous-compendium-appendix-iii | código TSR 2635 |
| 29  | Tales From the Infinite Staircase             | —                                 | aventura     | 1998 | no consta  | tales-from-the-infinite-staircase            | código TSR 2632 |
| 30  | The Inner Planes                              | —                                 | ambientación | 1998 | no consta  | the-inner-planes                             | código TSR 2634 |

#### AD&D 2.ª: Ravenloft

| #   | Título original                                        | Título en castellano             | Tipo         | Año  | Castellano | Ficha                                                | Nota             |
| --- | ------------------------------------------------------ | -------------------------------- | ------------ | ---- | ---------- | ---------------------------------------------------- | ---------------- |
| 1   | RA1 Feast of Goblyns                                   | Fiesta de Goblyns                | aventura     | 1990 | sí         | ra1-feast-of-goblyns                                 | código TSR 9298  |
| 2   | Realm of Terror                                        | —                                | ambientación | 1990 | no consta  | realm-of-terror                                      | código TSR 1053  |
| 3   | RA2 Ship of Horror                                     | La Nave del Horror               | aventura     | 1991 | sí         | ra2-ship-of-horror                                   | código TSR 9321  |
| 4   | RA3 Touch of Death                                     | —                                | aventura     | 1991 | no consta  | ra3-touch-of-death                                   | código TSR 9338  |
| 5   | RR1 Darklords                                          | —                                | ambientación | 1991 | no consta  | rr1-darklords                                        | código TSR 9331  |
| 6   | RR2 Book of Crypts                                     | —                                | ambientación | 1991 | no consta  | rr2-book-of-crypts                                   | código TSR 9336  |
| 7   | RR3 Van Richten's Guide to Vampires                    | Guía Van Richten de los Vampiros | ambientación | 1991 | sí         | rr3-van-richtens-guide-to-vampires                   | código TSR 9345  |
| 8   | Forbidden Lore                                         | —                                | ambientación | 1992 | no consta  | forbidden-lore                                       | código TSR 1079  |
| 9   | RQ1 Night of the Walking Dead                          | —                                | aventura     | 1992 | no consta  | rq1-night-of-the-walking-dead                        | código TSR 9352  |
| 10  | RQ2 Thoughts of Darkness                               | —                                | aventura     | 1992 | no consta  | rq2-thoughts-of-darkness                             | código TSR 9364  |
| 11  | RQ3 From the Shadows                                   | —                                | aventura     | 1992 | no consta  | rq3-from-the-shadows                                 | código TSR 9375  |
| 12  | RR4 Islands of Terror                                  | —                                | ambientación | 1992 | no consta  | rr4-islands-of-terror                                | código TSR 9348  |
| 13  | RR5 Van Richten's Guide to Ghosts                      | —                                | ambientación | 1992 | no consta  | rr5-van-richtens-guide-to-ghosts                     | código TSR 9355  |
| 14  | Castles Forlorn                                        | —                                | aventura     | 1993 | no consta  | castles-forlorn                                      | código TSR 1088  |
| 15  | Dark of the Moon                                       | —                                | aventura     | 1993 | no consta  | dark-of-the-moon                                     | código TSR 9419  |
| 16  | RM1 Roots of Evil                                      | —                                | aventura     | 1993 | no consta  | rm1-roots-of-evil                                    | código TSR 9413  |
| 17  | RM2 The Created                                        | —                                | aventura     | 1993 | no consta  | rm2-the-created                                      | código TSR 9414  |
| 18  | RM3 Web of Illusion                                    | —                                | aventura     | 1993 | no consta  | rm3-web-of-illusion                                  | código TSR 9415  |
| 19  | RM4 House of Strahd                                    | —                                | aventura     | 1993 | no consta  | rm4-house-of-strahd                                  | código TSR 9418  |
| 20  | RR6 Van Richten's Guide to the Lich                    | —                                | ambientación | 1993 | no consta  | rr6-van-richtens-guide-to-the-lich                   | código TSR 9412  |
| 21  | RR7 Van Richten's Guide to Werebeasts                  | —                                | ambientación | 1993 | no consta  | rr7-van-richtens-guide-to-werebeasts                 | código TSR 9416  |
| 22  | Adam's Wrath                                           | —                                | aventura     | 1994 | no consta  | adams-wrath                                          | código TSR 9439  |
| 23  | Hour of the Knife                                      | —                                | aventura     | 1994 | no consta  | hour-of-the-knife                                    | código TSR 9456  |
| 24  | Howls in the Night                                     | —                                | aventura     | 1994 | no consta  | howls-in-the-night                                   | código TSR 9466  |
| 25  | Masque of the Red Death and Other Tales                | —                                | ambientación | 1994 | no consta  | masque-of-the-red-death-and-other-tales              | código TSR 1103  |
| 26  | RR8 Van Richten's Guide to the Created                 | —                                | ambientación | 1994 | no consta  | rr8-van-richtens-guide-to-the-created                | código TSR 9417  |
| 27  | RR9 Van Richten's Guide to the Ancient Dead            | —                                | ambientación | 1994 | no consta  | rr9-van-richtens-guide-to-the-ancient-dead           | código TSR 9451  |
| 28  | Ravenloft Campaign Setting                             | Ravenloft: Vandemécum de Campaña | ambientación | 1994 | sí         | ravenloft-campaign-setting                           | código TSR 1108  |
| 29  | The Awakening                                          | —                                | aventura     | 1994 | no consta  | the-awakening                                        | código TSR 9452  |
| 30  | Circle of Darkness                                     | —                                | aventura     | 1995 | no consta  | circle-of-darkness                                   | código TSR 9493  |
| 31  | Gothic Earth Gazetteer                                 | —                                | ambientación | 1995 | no consta  | gothic-earth-gazetteer                               | código TSR 9498  |
| 32  | Neither Man Nor Beast                                  | —                                | aventura     | 1995 | no consta  | neither-man-nor-beast                                | código TSR 9499  |
| 33  | RR10 Van Richten's Guide to Fiends                     | —                                | ambientación | 1995 | no consta  | rr10-van-richtens-guide-to-fiends                    | código TSR 9477  |
| 34  | RR11 Chilling Tales                                    | —                                | ambientación | 1995 | no consta  | rr11-chilling-tales                                  | código TSR 9495  |
| 35  | RR12 Van Richten's Guide to the Vistani                | —                                | ambientación | 1995 | no consta  | rr12-van-richtens-guide-to-the-vistani               | código TSR 9496  |
| 36  | The Evil Eye                                           | —                                | aventura     | 1995 | no consta  | the-evil-eye                                         | código TSR 9497  |
| 37  | The Nightmare Lands                                    | —                                | ambientación | 1995 | no consta  | the-nightmare-lands                                  | código TSR 1124  |
| 38  | When Black Roses Bloom                                 | —                                | aventura     | 1995 | no consta  | when-black-roses-bloom                               | código TSR 9476  |
| 39  | A Guide to Transylvania                                | —                                | ambientación | 1996 | no consta  | a-guide-to-transylvania                              | código TSR 9529  |
| 40  | A Light in the Belfry                                  | —                                | aventura     | 1996 | no consta  | a-light-in-the-belfry                                | código TSR 9494  |
| 41  | Bleak House: The Death of Rudolph van Richten          | —                                | aventura     | 1996 | no consta  | bleak-house-the-death-of-rudolph-van-richten         | código TSR 1141  |
| 42  | Children of the Night: Vampires                        | —                                | ambientación | 1996 | no consta  | children-of-the-night-vampires                       | código TSR 9513  |
| 43  | Death Ascendant                                        | —                                | aventura     | 1996 | no consta  | death-ascendant                                      | código TSR 9526  |
| 44  | Death Unchained                                        | —                                | aventura     | 1996 | no consta  | death-unchained                                      | código TSR 9523  |
| 45  | Forged of Darkness                                     | —                                | ambientación | 1996 | no consta  | forged-of-darkness                                   | código TSR 9510  |
| 46  | Requiem: The Grim Harvest                              | —                                | ambientación | 1996 | no consta  | requiem-the-grim-harvest                             | código TSR 1146  |
| 47  | Children of the Night: Ghosts                          | —                                | ambientación | 1997 | no consta  | children-of-the-night-ghosts                         | código TSR 9555  |
| 48  | Domains of Dread                                       | —                                | ambientación | 1997 | no consta  | domains-of-dread                                     | código TSR 2174  |
| 49  | The Forgotten Terror                                   | —                                | aventura     | 1997 | no consta  | the-forgotten-terror                                 | código TSR 9537  |
| 50  | Champions of the Mists                                 | —                                | ambientación | 1998 | no consta  | champions-of-the-mists                               | código TSR 9559  |
| 51  | Children of the Night: Werebeasts                      | —                                | ambientación | 1998 | no consta  | children-of-the-night-werebeasts                     | código TSR 9583  |
| 52  | Introduction to the Land of the Mists                  | —                                | ambientación | 1998 | no consta  | introduction-to-the-land-of-the-mists                | código TSR 91271 |
| 53  | Servants of Darkness                                   | —                                | aventura     | 1998 | no consta  | servants-of-darkness                                 | código TSR 9541  |
| 54  | The Shadow Rift                                        | —                                | aventura     | 1998 | no consta  | the-shadow-rift                                      | código TSR 1163  |
| 55  | Vecna Reborn                                           | —                                | aventura     | 1998 | no consta  | vecna-reborn                                         | código TSR 9582  |
| 56  | Carnival                                               | —                                | ambientación | 1999 | no consta  | carnival                                             | código TSR 11382 |
| 57  | Children of the Night: The Created                     | —                                | ambientación | 1999 | no consta  | children-of-the-night-the-created                    | código TSR 11360 |
| 58  | Van Richten's Monster Hunter's Compendium Volume One   | —                                | ambientación | 1999 | no consta  | van-richtens-monster-hunters-compendium-volume-one   | código TSR 11447 |
| 59  | Van Richten's Monster Hunter's Compendium Volume Two   | —                                | ambientación | 1999 | no consta  | van-richtens-monster-hunters-compendium-volume-two   | código TSR 11507 |
| 60  | Van Richten's Monster Hunter's Compendium Volume Three | —                                | ambientación | 2000 | no consta  | van-richtens-monster-hunters-compendium-volume-three | código TSR 11613 |

#### AD&D 2.ª: Spelljammer

| #   | Título original                       | Título en castellano | Tipo         | Año  | Castellano | Ficha                                  | Nota            |
| --- | ------------------------------------- | -------------------- | ------------ | ---- | ---------- | -------------------------------------- | --------------- |
| 1   | Spelljammer: AD&D Adventures in Space | —                    | ambientación | 1989 | no consta  | spelljammer-adandd-adventures-in-space | código TSR 1049 |
| 2   | SJA1 Wildspace                        | —                    | aventura     | 1990 | no consta  | sja1-wildspace                         | código TSR 9273 |
| 3   | SJA2 Skull & Crossbows                | —                    | aventura     | 1990 | no consta  | sja2-skull-and-crossbows               | código TSR 9286 |
| 4   | SJA3 Crystal Spheres                  | —                    | aventura     | 1990 | no consta  | sja3-crystal-spheres                   | código TSR 9299 |
| 5   | SJR1 Lost Ships                       | —                    | ambientación | 1990 | no consta  | sjr1-lost-ships                        | código TSR 9280 |
| 6   | SJA4 Under the Dark Fist              | —                    | aventura     | 1991 | no consta  | sja4-under-the-dark-fist               | código TSR 9325 |
| 7   | SJR2 Realmspace                       | —                    | ambientación | 1991 | no consta  | sjr2-realmspace                        | código TSR 9312 |
| 8   | SJR4 Practical Planetology            | —                    | ambientación | 1991 | no consta  | sjr4-practical-planetology             | código TSR 9328 |
| 9   | SJS1 Goblins' Return                  | —                    | aventura     | 1991 | no consta  | sjs1-goblins-return                    | código TSR 9343 |
| 10  | The Legend of Spelljammer             | —                    | ambientación | 1991 | no consta  | the-legend-of-spelljammer              | código TSR 1065 |
| 11  | SJQ1 Heart of the Enemy               | —                    | aventura     | 1992 | no consta  | sjq1-heart-of-the-enemy                | código TSR 9347 |
| 12  | SJR5 Rock of Bral                     | —                    | ambientación | 1992 | no consta  | sjr5-rock-of-bral                      | código TSR 9361 |
| 13  | SJR6 Greyspace                        | —                    | ambientación | 1992 | no consta  | sjr6-greyspace                         | código TSR 9374 |
| 14  | War Captain's Companion               | —                    | ambientación | 1992 | no consta  | war-captains-companion                 | código TSR 1072 |
| 15  | SJR7 Krynnspace                       | —                    | ambientación | 1993 | no consta  | sjr7-krynnspace                        | código TSR 9409 |
| 16  | SJR8 Space Lairs                      | —                    | ambientación | 1993 | no consta  | sjr8-space-lairs                       | código TSR 9411 |
| 17  | The Astromundi Cluster                | —                    | ambientación | 1993 | no consta  | the-astromundi-cluster                 | código TSR 1087 |

### AD&D 1.ª edición

Libros de TSR para AD&D 1.ª edición (1977-1989) según el [catálogo de TSR Archive](https://www.tsrarchive.com/add/add.html). En castellano solo salieron dos libros de Dragonlance de Timun Mas. Fuera: pantallas, hojas de personaje, cartas de monstruos, registros de aventuras, reediciones de 2012-2013, los módulos de torneo y de la RPGA sin venta al público.

#### AD&D 1.ª: Reglas, suplementos y aventuras genéricas

| #   | Título original                             | Título en castellano | Tipo       | Año  | Castellano | Ficha                                      | Nota             |
| --- | ------------------------------------------- | -------------------- | ---------- | ---- | ---------- | ------------------------------------------ | ---------------- |
| 1   | Monster Manual                              | —                    | básico     | 1977 | no consta  | monster-manual-1e                          | código TSR 2009  |
| 2   | D1 Descent Into the Depths of the Earth     | —                    | aventura   | 1978 | no consta  | d1-descent-into-the-depths-of-the-earth    | código TSR 9019  |
| 3   | D3 Vault of the Drow                        | —                    | aventura   | 1978 | no consta  | d3-vault-of-the-drow                       | código TSR 9021  |
| 4   | Players Handbook                            | —                    | básico     | 1978 | no consta  | players-handbook-1e                        | código TSR 2010  |
| 5   | S1 Tomb of Horrors                          | —                    | aventura   | 1978 | no consta  | s1-tomb-of-horrors                         | código TSR 9022  |
| 6   | C6 The Official RPGA Tournament Handbook    | —                    | aventura   | 1979 | no consta  | c6-the-official-rpga-tournament-handbook   | código TSR 9026  |
| 7   | D2 Shrine of the Kuo-Toa                    | —                    | aventura   | 1979 | no consta  | d2-shrine-of-the-kuo-toa                   | código TSR 9020  |
| 8   | Dungeon Masters Guide                       | —                    | básico     | 1979 | no consta  | dungeon-masters-guide-1e                   | código TSR 2011  |
| 9   | G1 Steading of the Hill Giant Chief         | —                    | aventura   | 1979 | no consta  | g1-steading-of-the-hill-giant-chief        | código TSR 9016  |
| 10  | G2 Glacial Rift of the Frost Giant Jarl     | —                    | aventura   | 1979 | no consta  | g2-glacial-rift-of-the-frost-giant-jarl    | código TSR 9017  |
| 11  | G3 Hall of the Fire Giant King              | —                    | aventura   | 1979 | no consta  | g3-hall-of-the-fire-giant-king             | código TSR 9018  |
| 12  | S2 White Plume Mountain                     | —                    | aventura   | 1979 | no consta  | s2-white-plume-mountain                    | código TSR 9027  |
| 13  | T1 The Village of Hommlet                   | —                    | aventura   | 1979 | no consta  | t1-the-village-of-hommlet                  | código TSR 9026b |
| 14  | A1 Slave Pits of the Undercity              | —                    | aventura   | 1980 | no consta  | a1-slave-pits-of-the-undercity             | código TSR 9039  |
| 15  | C1 The Hidden Shrine of Tamoachan           | —                    | aventura   | 1980 | no consta  | c1-the-hidden-shrine-of-tamoachan          | código TSR 9032  |
| 16  | C2 The Ghost Tower of Inverness             | —                    | aventura   | 1980 | no consta  | c2-the-ghost-tower-of-inverness            | código TSR 9038  |
| 17  | Deities & Demigods                          | —                    | suplemento | 1980 | no consta  | deities-and-demigods-1e                    | código TSR 2013  |
| 18  | Q1 Queen of the Demonweb Pits               | —                    | aventura   | 1980 | no consta  | q1-queen-of-the-demonweb-pits              | código TSR 9035  |
| 19  | S3 Expedition to the Barrier Peaks          | —                    | aventura   | 1980 | no consta  | s3-expedition-to-the-barrier-peaks         | código TSR 9033  |
| 20  | The Rogues Gallery                          | —                    | suplemento | 1980 | no consta  | the-rogues-gallery                         | código TSR 9031  |
| 21  | A2 Secret of the Slavers Stockade           | —                    | aventura   | 1981 | no consta  | a2-secret-of-the-slavers-stockade          | código TSR 9040  |
| 22  | A3 Assault on the Aerie of the Slave Lords  | —                    | aventura   | 1981 | no consta  | a3-assault-on-the-aerie-of-the-slave-lords | código TSR 9041  |
| 23  | A4 In the Dungeons of the Slave Lords       | —                    | aventura   | 1981 | no consta  | a4-in-the-dungeons-of-the-slave-lords      | código TSR 9042  |
| 24  | D1-2 Descent Into the Depths of the Earth   | —                    | aventura   | 1981 | no consta  | d1-2-descent-into-the-depths-of-the-earth  | código TSR 9059  |
| 25  | Fiend Folio                                 | —                    | suplemento | 1981 | no consta  | fiend-folio-1e                             | código TSR 2012  |
| 26  | G1-2-3 Against the Giants                   | —                    | aventura   | 1981 | no consta  | g1-2-3-against-the-giants                  | código TSR 9058  |
| 27  | I1 Dwellers of the Forbidden City           | —                    | aventura   | 1981 | no consta  | i1-dwellers-of-the-forbidden-city          | código TSR 9046  |
| 28  | L1 The Secret of Bone Hill                  | —                    | aventura   | 1981 | no consta  | l1-the-secret-of-bone-hill                 | código TSR 9045  |
| 29  | U1 The Sinister Secret of Saltmarsh         | —                    | aventura   | 1981 | no consta  | u1-the-sinister-secret-of-saltmarsh        | código TSR 9062  |
| 30  | I2 Tomb of the Lizard King                  | —                    | aventura   | 1982 | no consta  | i2-tomb-of-the-lizard-king                 | código TSR 9055  |
| 31  | I3 Pharaoh                                  | —                    | aventura   | 1982 | no consta  | i3-pharaoh                                 | código TSR 9052  |
| 32  | N1 Against the Cult of the Reptile God      | —                    | aventura   | 1982 | no consta  | n1-against-the-cult-of-the-reptile-god     | código TSR 9063  |
| 33  | R1 To the Aid of Falx                       | —                    | aventura   | 1982 | no consta  | r1-to-the-aid-of-falx                      | código TSR 6060  |
| 34  | R2 The Investigation of Hydell              | —                    | aventura   | 1982 | no consta  | r2-the-investigation-of-hydell             | código TSR 6061  |
| 35  | R3 The Egg of the Phoenix                   | —                    | aventura   | 1982 | no consta  | r3-the-egg-of-the-phoenix                  | código TSR 6062  |
| 36  | R4 Doc's Island                             | —                    | aventura   | 1982 | no consta  | r4-docs-island                             | código TSR 6063  |
| 37  | S4 Lost Caverns of Tsojcanth                | —                    | aventura   | 1982 | no consta  | s4-lost-caverns-of-tsojcanth               | código TSR 9061  |
| 38  | U2 Danger at Dunwater                       | —                    | aventura   | 1982 | no consta  | u2-danger-at-dunwater                      | código TSR 9064  |
| 39  | EX1 Dungeonland                             | —                    | aventura   | 1983 | no consta  | ex1-dungeonland                            | código TSR 9072  |
| 40  | EX2 The Land Beyond the Magic Mirror        | —                    | aventura   | 1983 | no consta  | ex2-the-land-beyond-the-magic-mirror       | código TSR 9073  |
| 41  | I4 Oasis of the White Palm                  | —                    | aventura   | 1983 | no consta  | i4-oasis-of-the-white-palm                 | código TSR 9053  |
| 42  | I5 Lost Tomb of Martek                      | —                    | aventura   | 1983 | no consta  | i5-lost-tomb-of-martek                     | código TSR 9054  |
| 43  | I6 Ravenloft                                | —                    | aventura   | 1983 | no consta  | i6-ravenloft                               | código TSR 9075  |
| 44  | L2 The Assassin's Knot                      | —                    | aventura   | 1983 | no consta  | l2-the-assassins-knot                      | código TSR 9057  |
| 45  | Monster Manual II                           | —                    | suplemento | 1983 | no consta  | monster-manual-ii-1e                       | código TSR 2016  |
| 46  | U3 The Final Enemy                          | —                    | aventura   | 1983 | no consta  | u3-the-final-enemy                         | código TSR 9076  |
| 47  | UK1 Beyond the Crystal Cave                 | —                    | aventura   | 1983 | no consta  | uk1-beyond-the-crystal-cave                | código TSR 9066  |
| 48  | UK2 The Sentinel                            | —                    | aventura   | 1983 | no consta  | uk2-the-sentinel                           | código TSR 9101  |
| 49  | C3 The Lost Island of Castanamir            | —                    | aventura   | 1984 | no consta  | c3-the-lost-island-of-castanamir           | código TSR 9110  |
| 50  | C4 To Find a King                           | —                    | aventura   | 1984 | no consta  | c4-to-find-a-king                          | código TSR 9107  |
| 51  | CB1 Conan Unchained!                        | —                    | aventura   | 1984 | no consta  | cb1-conan-unchained                        | código TSR 9123  |
| 52  | CB2 Conan Against Darkness!                 | —                    | aventura   | 1984 | no consta  | cb2-conan-against-darkness                 | código TSR 9124  |
| 53  | MV1 Midnight on Dagger Alley                | —                    | aventura   | 1984 | no consta  | mv1-midnight-on-dagger-alley               | código TSR 9104  |
| 54  | N2 The Forest Oracle                        | —                    | aventura   | 1984 | no consta  | n2-the-forest-oracle                       | código TSR 9084  |
| 55  | UK3 The Gauntlet                            | —                    | aventura   | 1984 | no consta  | uk3-the-gauntlet                           | código TSR 9111  |
| 56  | UK4 When a Star Falls                       | —                    | aventura   | 1984 | no consta  | uk4-when-a-star-falls                      | código TSR 9120  |
| 57  | UK5 Eye of the Serpent                      | —                    | aventura   | 1984 | no consta  | uk5-eye-of-the-serpent                     | código TSR 9125  |
| 58  | UK6 All That Glitters...                    | —                    | aventura   | 1984 | no consta  | uk6-all-that-glitters                      | código TSR 9126  |
| 59  | Battlesystem: Fantasy Combat Supplement     | —                    | suplemento | 1985 | no consta  | battlesystem-fantasy-combat-supplement     | código TSR 1019  |
| 60  | C5 The Bane of Llywelyn                     | —                    | aventura   | 1985 | no consta  | c5-the-bane-of-llywelyn                    | código TSR 9109  |
| 61  | H1 Bloodstone Pass                          | —                    | aventura   | 1985 | no consta  | h1-bloodstone-pass                         | código TSR 9122  |
| 62  | I7 Baltron's Beacon                         | —                    | aventura   | 1985 | no consta  | i7-baltrons-beacon                         | código TSR 9152  |
| 63  | Legends & Lore                              | —                    | suplemento | 1985 | no consta  | legends-and-lore-1e                        | código TSR 2013b |
| 64  | Oriental Adventures                         | —                    | suplemento | 1985 | no consta  | oriental-adventures-1e                     | código TSR 2018  |
| 65  | T1-4 The Temple of Elemental Evil           | —                    | aventura   | 1985 | no consta  | t1-4-the-temple-of-elemental-evil          | código TSR 9026c |
| 66  | UK7 Dark Clouds Gather                      | —                    | aventura   | 1985 | no consta  | uk7-dark-clouds-gather                     | código TSR 9151  |
| 67  | Unearthed Arcana                            | —                    | suplemento | 1985 | no consta  | unearthed-arcana-1e                        | código TSR 2017  |
| 68  | A1-4 Scourge of the Slavelords              | —                    | aventura   | 1986 | no consta  | a1-4-scourge-of-the-slavelords             | código TSR 9167  |
| 69  | Dungeoneer's Survival Guide                 | —                    | suplemento | 1986 | no consta  | dungeoneers-survival-guide-1e              | código TSR 2019  |
| 70  | GDQ1-7 Queen of the Spiders                 | —                    | aventura   | 1986 | no consta  | gdq1-7-queen-of-the-spiders                | código TSR 9179  |
| 71  | H2 The Mines of Bloodstone                  | —                    | aventura   | 1986 | no consta  | h2-the-mines-of-bloodstone                 | código TSR 9168  |
| 72  | I10 Ravenloft II: The House on Gryphon Hill | —                    | aventura   | 1986 | no consta  | i10-ravenloft-ii-the-house-on-gryphon-hill | código TSR 9181  |
| 73  | I8 Ravager of Time                          | —                    | aventura   | 1986 | no consta  | i8-ravager-of-time                         | código TSR 9169  |
| 74  | I9 Day of Al'Akbar                          | —                    | aventura   | 1986 | no consta  | i9-day-of-alakbar                          | código TSR 9178  |
| 75  | N3 Destiny of Kings                         | —                    | aventura   | 1986 | no consta  | n3-destiny-of-kings                        | código TSR 9163  |
| 76  | N4 Treasure Hunt                            | —                    | aventura   | 1986 | no consta  | n4-treasure-hunt                           | código TSR 9185  |
| 77  | REF3 The Book of Lairs                      | —                    | suplemento | 1986 | no consta  | ref3-the-book-of-lairs                     | código TSR 9177  |
| 78  | RS1 Red Sonja Unconquered                   | —                    | aventura   | 1986 | no consta  | rs1-red-sonja-unconquered                  | código TSR 9183  |
| 79  | Wilderness Survival Guide                   | —                    | suplemento | 1986 | no consta  | wilderness-survival-guide-1e               | código TSR 2020  |
| 80  | H3 The Bloodstone Wars                      | —                    | aventura   | 1987 | no consta  | h3-the-bloodstone-wars                     | código TSR 9200  |
| 81  | I11 Needle                                  | —                    | aventura   | 1987 | no consta  | i11-needle                                 | código TSR 9187  |
| 82  | I12 Egg of the Phoenix                      | —                    | aventura   | 1987 | no consta  | i12-egg-of-the-phoenix                     | código TSR 9201  |
| 83  | I13 Adventure Pack I                        | —                    | suplemento | 1987 | no consta  | i13-adventure-pack-i                       | código TSR 9202  |
| 84  | I3-5 Desert of Desolation                   | —                    | aventura   | 1987 | no consta  | i3-5-desert-of-desolation                  | código TSR 9199  |
| 85  | Manual of the Planes                        | —                    | suplemento | 1987 | no consta  | manual-of-the-planes-1e                    | código TSR 2022  |
| 86  | N5 Under Illefarn                           | —                    | aventura   | 1987 | no consta  | n5-under-illefarn                          | código TSR 9212  |
| 87  | REF4 The Book of Lairs II                   | —                    | suplemento | 1987 | no consta  | ref4-the-book-of-lairs-ii                  | código TSR 9198  |
| 88  | S1-4 Realms of Horror                       | —                    | aventura   | 1987 | no consta  | s1-4-realms-of-horror                      | código TSR 9209  |
| 89  | The Shattered Statue                        | —                    | aventura   | 1987 | no consta  | the-shattered-statue                       | código TSR 9221  |
| 90  | Battlesystem: Miniatures Rules              | —                    | suplemento | 1988 | no consta  | battlesystem-miniatures-rules              | código TSR 9266  |
| 91  | Dungeon Master's Design Kit                 | —                    | suplemento | 1988 | no consta  | dungeon-masters-design-kit                 | código TSR 9234  |
| 92  | H4 The Throne of Bloodstone                 | —                    | aventura   | 1988 | no consta  | h4-the-throne-of-bloodstone                | código TSR 9228  |
| 93  | I14 Swords of the Iron Legion               | —                    | aventura   | 1988 | no consta  | i14-swords-of-the-iron-legion              | código TSR 9266b |
| 94  | OP1 Tales of the Outer Planes               | —                    | aventura   | 1988 | no consta  | op1-tales-of-the-outer-planes              | código TSR 9225  |
| 95  | REF5 Lords of Darkness                      | —                    | suplemento | 1988 | no consta  | ref5-lords-of-darkness                     | código TSR 9240  |

#### AD&D 1.ª: Dragonlance

| #   | Título original                      | Título en castellano            | Tipo         | Año  | Castellano | Ficha                                | Nota            |
| --- | ------------------------------------ | ------------------------------- | ------------ | ---- | ---------- | ------------------------------------ | --------------- |
| 1   | DL1 Dragons of Despair               | —                               | aventura     | 1984 | no consta  | dl1-dragons-of-despair               | código TSR 9130 |
| 2   | DL2 Dragons of Flame                 | —                               | aventura     | 1984 | no consta  | dl2-dragons-of-flame                 | código TSR 9132 |
| 3   | DL3 Dragons of Hope                  | —                               | aventura     | 1984 | no consta  | dl3-dragons-of-hope                  | código TSR 9131 |
| 4   | DL4 Dragons of Desolation            | —                               | aventura     | 1984 | no consta  | dl4-dragons-of-desolation            | código TSR 9139 |
| 5   | DL5 Dragons of Mystery               | —                               | ambientación | 1984 | no consta  | dl5-dragons-of-mystery               | código TSR 9135 |
| 6   | DL10 Dragons of Dreams               | —                               | aventura     | 1985 | no consta  | dl10-dragons-of-dreams               | código TSR 9142 |
| 7   | DL11 Dragons of Glory                | —                               | ambientación | 1985 | no consta  | dl11-dragons-of-glory                | código TSR 9144 |
| 8   | DL6 Dragons of Ice                   | —                               | aventura     | 1985 | no consta  | dl6-dragons-of-ice                   | código TSR 9140 |
| 9   | DL7 Dragons of Light                 | —                               | aventura     | 1985 | no consta  | dl7-dragons-of-light                 | código TSR 9136 |
| 10  | DL8 Dragons of War                   | —                               | aventura     | 1985 | no consta  | dl8-dragons-of-war                   | código TSR 9141 |
| 11  | DL9 Dragons of Deceit                | —                               | aventura     | 1985 | no consta  | dl9-dragons-of-deceit                | código TSR 9137 |
| 12  | DL12 Dragons of Faith                | —                               | aventura     | 1986 | no consta  | dl12-dragons-of-faith                | código TSR 9133 |
| 13  | DL13 Dragons of Truth                | —                               | aventura     | 1986 | no consta  | dl13-dragons-of-truth                | código TSR 9176 |
| 14  | DL14 Dragons of Triumph              | —                               | aventura     | 1986 | no consta  | dl14-dragons-of-triumph              | código TSR 9180 |
| 15  | Dragonlance Adventures               | —                               | ambientación | 1987 | no consta  | dragonlance-adventures               | código TSR 2021 |
| 16  | Leaves From the Inn of the Last Home | —                               | ambientación | 1987 | no consta  | leaves-from-the-inn-of-the-last-home | código TSR 8446 |
| 17  | The Art of the Dragonlance Saga      | El Gran Libro de la Dragonlance | ambientación | 1987 | sí         | the-art-of-the-dragonlance-saga      | código TSR 8447 |
| 18  | The Atlas of the Dragonlance World   | Atlas de la Dragonlance         | ambientación | 1987 | sí         | the-atlas-of-the-dragonlance-world   | código TSR 8448 |
| 19  | DL15 Mists of Krynn                  | —                               | aventura     | 1988 | no consta  | dl15-mists-of-krynn                  | código TSR 9231 |
| 20  | DL16 World of Krynn                  | —                               | aventura     | 1988 | no consta  | dl16-world-of-krynn                  | código TSR 9237 |

#### AD&D 1.ª: Reinos Olvidados

| #   | Título original               | Título en castellano | Tipo         | Año  | Castellano | Ficha                         | Nota            |
| --- | ----------------------------- | -------------------- | ------------ | ---- | ---------- | ----------------------------- | --------------- |
| 1   | FR1 Waterdeep and the North   | —                    | ambientación | 1987 | no consta  | fr1-waterdeep-and-the-north   | código TSR 9213 |
| 2   | FR2 Moonshae                  | —                    | ambientación | 1987 | no consta  | fr2-moonshae                  | código TSR 9217 |
| 3   | Forgotten Realms Campaign Set | —                    | ambientación | 1987 | no consta  | forgotten-realms-campaign-set | código TSR 1031 |
| 4   | City System                   | —                    | ambientación | 1988 | no consta  | city-system                   | código TSR 1040 |
| 5   | FR3 Empires of the Sands      | —                    | ambientación | 1988 | no consta  | fr3-empires-of-the-sands      | código TSR 9224 |
| 6   | FR4 The Magister              | —                    | ambientación | 1988 | no consta  | fr4-the-magister              | código TSR 9229 |
| 7   | FR5 The Savage Frontier       | —                    | ambientación | 1988 | no consta  | fr5-the-savage-frontier       | código TSR 9233 |
| 8   | FR6 Dreams of the Red Wizards | —                    | ambientación | 1988 | no consta  | fr6-dreams-of-the-red-wizards | código TSR 9235 |
| 9   | FRC1 Ruins of Adventure       | —                    | aventura     | 1988 | no consta  | frc1-ruins-of-adventure       | código TSR 9238 |
| 10  | Kara-Tur: The Eastern Realms  | —                    | ambientación | 1988 | no consta  | kara-tur-the-eastern-realms   | código TSR 1032 |
| 11  | FR7 Hall of Heroes            | —                    | ambientación | 1989 | no consta  | fr7-hall-of-heroes            | código TSR 9252 |
| 12  | FR8 Cities of Mystery         | —                    | ambientación | 1989 | no consta  | fr8-cities-of-mystery         | código TSR 9262 |
| 13  | FRC2 Curse of the Azure Bonds | —                    | aventura     | 1989 | no consta  | frc2-curse-of-the-azure-bonds | código TSR 9239 |
| 14  | FRE1 Shadowdale               | —                    | aventura     | 1989 | no consta  | fre1-shadowdale               | código TSR 9247 |
| 15  | FRE2 Tantras                  | —                    | aventura     | 1989 | no consta  | fre2-tantras                  | código TSR 9248 |
| 16  | FRE3 Waterdeep                | —                    | aventura     | 1989 | no consta  | fre3-waterdeep                | código TSR 9249 |

#### AD&D 1.ª: Greyhawk

| #   | Título original                             | Título en castellano | Tipo         | Año  | Castellano | Ficha                                       | Nota            |
| --- | ------------------------------------------- | -------------------- | ------------ | ---- | ---------- | ------------------------------------------- | --------------- |
| 1   | The World of Greyhawk Fantasy World Setting | —                    | ambientación | 1980 | no consta  | the-world-of-greyhawk-fantasy-world-setting | código TSR 9025 |
| 2   | WG4 The Forgotten Temple of Tharizdun       | —                    | aventura     | 1982 | no consta  | wg4-the-forgotten-temple-of-tharizdun       | código TSR 9065 |
| 3   | World of Greyhawk Fantasy Game Setting      | —                    | ambientación | 1983 | no consta  | world-of-greyhawk-fantasy-game-setting      | código TSR 1015 |
| 4   | WG5 Mordenkainen's Fantastic Adventure      | —                    | aventura     | 1984 | no consta  | wg5-mordenkainens-fantastic-adventure       | código TSR 9112 |
| 5   | WG6 Isle of the Ape                         | —                    | aventura     | 1985 | no consta  | wg6-isle-of-the-ape                         | código TSR 9153 |
| 6   | Greyhawk Adventures                         | —                    | ambientación | 1988 | no consta  | greyhawk-adventures                         | código TSR 2023 |
| 7   | WG7 Castle Greyhawk                         | —                    | aventura     | 1988 | no consta  | wg7-castle-greyhawk                         | código TSR 9222 |
| 8   | WG8 Fate of Istus                           | —                    | aventura     | 1989 | no consta  | wg8-fate-of-istus                           | código TSR 9253 |
| 9   | WG9 Gargoyle                                | —                    | aventura     | 1989 | no consta  | wg9-gargoyle                                | código TSR 9251 |

#### AD&D 1.ª: Lankhmar

| #   | Título original             | Título en castellano | Tipo         | Año  | Castellano | Ficha                         | Nota            |
| --- | --------------------------- | -------------------- | ------------ | ---- | ---------- | ----------------------------- | --------------- |
| 1   | CA1 Swords of the Undercity | —                    | aventura     | 1985 | no consta  | ca1-swords-of-the-undercity   | código TSR 9150 |
| 2   | Lankhmar: City of Adventure | —                    | ambientación | 1985 | no consta  | lankhmar-city-of-adventure-1e | código TSR 9162 |
| 3   | CA2 Swords of Deceit        | —                    | aventura     | 1986 | no consta  | ca2-swords-of-deceit          | código TSR 9170 |

#### AD&D 1.ª: Oriental Adventures

| #   | Título original                   | Título en castellano | Tipo     | Año  | Castellano | Ficha                             | Nota            |
| --- | --------------------------------- | -------------------- | -------- | ---- | ---------- | --------------------------------- | --------------- |
| 1   | OA1 Swords of the Daimyo          | —                    | aventura | 1986 | no consta  | oa1-swords-of-the-daimyo          | código TSR 9164 |
| 2   | OA2 Night of the Seven Swords     | —                    | aventura | 1986 | no consta  | oa2-night-of-the-seven-swords     | código TSR 9186 |
| 3   | OA3 Ochimo: The Spirit Warrior    | —                    | aventura | 1987 | no consta  | oa3-ochimo-the-spirit-warrior     | código TSR 9195 |
| 4   | OA4 Blood of the Yakuza           | —                    | aventura | 1987 | no consta  | oa4-blood-of-the-yakuza           | código TSR 9203 |
| 5   | OA5 Mad Monkey vs the Dragon Claw | —                    | aventura | 1988 | no consta  | oa5-mad-monkey-vs-the-dragon-claw | código TSR 9242 |
| 6   | OA7 Test of the Samurai           | —                    | aventura | 1989 | no consta  | oa7-test-of-the-samurai           | código TSR 9258 |

### D&D original

La caja de tres cuadernillos de 1974 y sus suplementos, según el [catálogo de TSR Archive](https://www.tsrarchive.com/dd/dd.html). Fuera: geomorfos, hojas y la reedición de 2013.

#### D&D original: libros

| #   | Título original                         | Título en castellano | Tipo       | Año  | Castellano | Ficha                                   | Nota            |
| --- | --------------------------------------- | -------------------- | ---------- | ---- | ---------- | --------------------------------------- | --------------- |
| 1   | Dungeons & Dragons 3-Volume Set         | —                    | básico     | 1974 | no consta  | dungeons-and-dragons-3-volume-set       | código TSR 2002 |
| 2   | Supplement I: Greyhawk                  | —                    | suplemento | 1975 | no consta  | supplement-i-greyhawk                   | código TSR 2003 |
| 3   | Supplement II: Blackmoor                | —                    | suplemento | 1975 | no consta  | supplement-ii-blackmoor                 | código TSR 2004 |
| 4   | Supplement III: Eldritch Wizardry       | —                    | suplemento | 1976 | no consta  | supplement-iii-eldritch-wizardry        | código TSR 2005 |
| 5   | Supplement IV: Gods, Demi-Gods & Heroes | —                    | suplemento | 1976 | no consta  | supplement-iv-gods-demi-gods-and-heroes | código TSR 2006 |
| 6   | Swords & Spells                         | —                    | suplemento | 1976 | no consta  | swords-and-spells                       | código TSR 2007 |

### D&D básico

Libros de TSR para la línea básica de D&D (1977-1994): cajas de Holmes, Moldvay y Mentzer, Rules Cyclopedia, cajas de iniciación de los noventa, sus aventuras y Mystara, según el [catálogo de TSR Archive](https://www.tsrarchive.com/dd/dd.html). Las ediciones en castellano salen del [índice español de TSR Archive](https://www.tsrarchive.com/in/sp/sp.html) y del [listado de Archiroleros](https://archiroleros.com/threads/todo-lo-publicado-de-d-d-en-espa%C3%B1a.872/). Fuera: pantallas, hojas de personaje, geomorfos, surtidos de monstruos y tesoros en cartulina, losetas 3-D, el juego de tablero Dragon Quest, productos anunciados que no salieron y los de la RPGA sin venta al público.

#### D&D básico: Reglas, suplementos y aventuras

| #   | Título original                                               | Título en castellano               | Tipo           | Año  | Castellano | Ficha                                                          | Nota            |
| --- | ------------------------------------------------------------- | ---------------------------------- | -------------- | ---- | ---------- | -------------------------------------------------------------- | --------------- |
| 1   | Basic Set (Holmes)                                            | —                                  | básico         | 1977 | no consta  | basic-set-holmes                                               | código TSR 1001 |
| 2   | B1 In Search of the Unknown                                   | —                                  | aventura       | 1978 | no consta  | b1-in-search-of-the-unknown                                    | código TSR 9023 |
| 3   | B2 The Keep on the Borderlands                                | La Fortaleza en la Frontera        | aventura       | 1979 | sí         | b2-the-keep-on-the-borderlands                                 | código TSR 9034 |
| 4   | Monster & Treasure Assortment Sets One-Three: Levels One-Nine | —                                  | suplemento     | 1980 | no consta  | monster-and-treasure-assortment-sets-one-three-levels-one-nine | código TSR 9047 |
| 5   | B3 Palace of the Silver Princess                              | El Palacio de la Princesa de Plata | aventura       | 1981 | sí         | b3-palace-of-the-silver-princess                               | código TSR 9044 |
| 6   | Basic Set (Moldvay)                                           | —                                  | básico         | 1981 | no consta  | basic-set-moldvay                                              | código TSR 1011 |
| 7   | Expert Set (Cook y Marsh)                                     | —                                  | básico         | 1981 | no consta  | expert-set-cook-marsh                                          | código TSR 1012 |
| 8   | X1 The Isle of Dread                                          | —                                  | aventura       | 1981 | no consta  | x1-the-isle-of-dread                                           | código TSR 9043 |
| 9   | X2 Castle Amber                                               | —                                  | aventura       | 1981 | no consta  | x2-castle-amber                                                | código TSR 9051 |
| 10  | B4 The Lost City                                              | La Ciudad Perdida                  | aventura       | 1982 | sí         | b4-the-lost-city                                               | código TSR 9048 |
| 11  | X3 Curse of Xanathon                                          | —                                  | aventura       | 1982 | no consta  | x3-curse-of-xanathon                                           | código TSR 9056 |
| 12  | AC1 The Shady Dragon Inn                                      | —                                  | suplemento     | 1983 | no consta  | ac1-the-shady-dragon-inn                                       | código TSR 9100 |
| 13  | B5 Horror on the Hill                                         | —                                  | aventura       | 1983 | no consta  | b5-horror-on-the-hill                                          | código TSR 9078 |
| 14  | M1 Blizzard Pass                                              | —                                  | aventura       | 1983 | no consta  | m1-blizzard-pass                                               | código TSR 9067 |
| 15  | M2 Maze of the Riddling Minotaur                              | —                                  | aventura       | 1983 | no consta  | m2-maze-of-the-riddling-minotaur                               | código TSR 9060 |
| 16  | O1 The Gem and the Staff                                      | —                                  | aventura       | 1983 | no consta  | o1-the-gem-and-the-staff                                       | código TSR 9050 |
| 17  | Set 1: Basic Rules                                            | Reglas Nivel Básico 1              | básico         | 1983 | sí         | set-1-basic-rules                                              | código TSR 1011 |
| 18  | Set 2: Expert Rules                                           | —                                  | básico         | 1983 | no consta  | set-2-expert-rules                                             | código TSR 1012 |
| 19  | X4 Master of the Desert Nomads                                | —                                  | aventura       | 1983 | no consta  | x4-master-of-the-desert-nomads                                 | código TSR 9068 |
| 20  | X5 Temple of Death                                            | —                                  | aventura       | 1983 | no consta  | x5-temple-of-death                                             | código TSR 9069 |
| 21  | AC4 The Book of Marvelous Magic                               | —                                  | suplemento     | 1984 | no consta  | ac4-the-book-of-marvelous-magic                                | código TSR 9116 |
| 22  | B6 The Veiled Society                                         | —                                  | aventura       | 1984 | no consta  | b6-the-veiled-society                                          | código TSR 9086 |
| 23  | B7 Rahasia                                                    | —                                  | aventura       | 1984 | no consta  | b7-rahasia                                                     | código TSR 9115 |
| 24  | B8 Journey to The Rock                                        | —                                  | aventura       | 1984 | no consta  | b8-journey-to-the-rock                                         | código TSR 9106 |
| 25  | BSOLO Ghost of Lion Castle                                    | —                                  | aventura       | 1984 | no consta  | bsolo-ghost-of-lion-castle                                     | código TSR 9097 |
| 26  | CM1 Test of the Warlords                                      | —                                  | aventura       | 1984 | no consta  | cm1-test-of-the-warlords                                       | código TSR 9117 |
| 27  | CM2 Death's Ride                                              | —                                  | aventura       | 1984 | no consta  | cm2-deaths-ride                                                | código TSR 9118 |
| 28  | CM3 Sabre River                                               | —                                  | aventura       | 1984 | no consta  | cm3-sabre-river                                                | código TSR 9119 |
| 29  | O2 Blade of Vengeance                                         | —                                  | aventura       | 1984 | no consta  | o2-blade-of-vengeance                                          | código TSR 9108 |
| 30  | Set 3: Companion Rules                                        | —                                  | básico         | 1984 | no consta  | set-3-companion-rules                                          | código TSR 1013 |
| 31  | X6 Quagmire!                                                  | —                                  | aventura       | 1984 | no consta  | x6-quagmire                                                    | código TSR 9081 |
| 32  | X7 The War Rafts of Kron                                      | —                                  | aventura       | 1984 | no consta  | x7-the-war-rafts-of-kron                                       | código TSR 9079 |
| 33  | X8 Drums on Fire Mountain                                     | —                                  | aventura       | 1984 | no consta  | x8-drums-on-fire-mountain                                      | código TSR 9127 |
| 34  | XL1 Quest for the Heartstone                                  | —                                  | aventura       | 1984 | no consta  | xl1-quest-for-the-heartstone                                   | código TSR 9114 |
| 35  | XSOLO Lathan's Gold                                           | —                                  | aventura       | 1984 | no consta  | xsolo-lathans-gold                                             | código TSR 9082 |
| 36  | B9 Castle Caldwell and Beyond                                 | —                                  | aventura       | 1985 | no consta  | b9-castle-caldwell-and-beyond                                  | código TSR 9143 |
| 37  | CM4 Earthshaker!                                              | —                                  | aventura       | 1985 | no consta  | cm4-earthshaker                                                | código TSR 9128 |
| 38  | CM5 Mystery of the Snow Pearls                                | —                                  | aventura       | 1985 | no consta  | cm5-mystery-of-the-snow-pearls                                 | código TSR 9154 |
| 39  | CM6 Where Chaos Reigns                                        | —                                  | aventura       | 1985 | no consta  | cm6-where-chaos-reigns                                         | código TSR 9158 |
| 40  | M1 Into the Maelstrom                                         | —                                  | aventura       | 1985 | no consta  | m1-into-the-maelstrom                                          | código TSR 9159 |
| 41  | Set 4: Master Rules                                           | —                                  | básico         | 1985 | no consta  | set-4-master-rules                                             | código TSR 1021 |
| 42  | X10 Red Arrow, Black Shield                                   | —                                  | aventura       | 1985 | no consta  | x10-red-arrow-black-shield                                     | código TSR 9160 |
| 43  | X9 The Savage Coast                                           | —                                  | aventura       | 1985 | no consta  | x9-the-savage-coast                                            | código TSR 9129 |
| 44  | XS2 Thunderdelve Mountain                                     | —                                  | aventura       | 1985 | no consta  | xs2-thunderdelve-mountain                                      | código TSR 9157 |
| 45  | AC9 Creature Catalogue                                        | —                                  | suplemento     | 1986 | no consta  | ac9-creature-catalogue                                         | código TSR 9173 |
| 46  | B10 Night's Dark Terror                                       | —                                  | aventura       | 1986 | no consta  | b10-nights-dark-terror                                         | código TSR 9149 |
| 47  | CM7 The Tree of Life                                          | —                                  | aventura       | 1986 | no consta  | cm7-the-tree-of-life                                           | código TSR 9166 |
| 48  | DA1 Adventures in Blackmoor                                   | —                                  | aventura       | 1986 | no consta  | da1-adventures-in-blackmoor                                    | código TSR 9172 |
| 49  | DA2 Temple of the Frog                                        | —                                  | aventura       | 1986 | no consta  | da2-temple-of-the-frog                                         | código TSR 9175 |
| 50  | IM1 The Immortal Storm                                        | —                                  | aventura       | 1986 | no consta  | im1-the-immortal-storm                                         | código TSR 9171 |
| 51  | M2 Vengeance of Alphaks                                       | —                                  | aventura       | 1986 | no consta  | m2-vengeance-of-alphaks                                        | código TSR 9148 |
| 52  | M3 Twilight Calling                                           | —                                  | aventura       | 1986 | no consta  | m3-twilight-calling                                            | código TSR 9174 |
| 53  | Set 5: Immortal Rules                                         | —                                  | básico         | 1986 | no consta  | set-5-immortal-rules                                           | código TSR 1017 |
| 54  | X11 Saga of the Shadow Lord                                   | —                                  | aventura       | 1986 | no consta  | x11-saga-of-the-shadow-lord                                    | código TSR 9165 |
| 55  | AC10 Bestiary of Dragons and Giants                           | —                                  | suplemento     | 1987 | no consta  | ac10-bestiary-of-dragons-and-giants                            | código TSR 9211 |
| 56  | AC11 The Book of Wondrous Inventions                          | —                                  | suplemento     | 1987 | no consta  | ac11-the-book-of-wondrous-inventions                           | código TSR 9220 |
| 57  | B1-9 In Search of Adventure                                   | —                                  | aventura       | 1987 | no consta  | b1-9-in-search-of-adventure                                    | código TSR 9190 |
| 58  | CM8 The Endless Stair                                         | —                                  | aventura       | 1987 | no consta  | cm8-the-endless-stair                                          | código TSR 9192 |
| 59  | CM9 Legacy of Blood                                           | —                                  | aventura       | 1987 | no consta  | cm9-legacy-of-blood                                            | código TSR 9210 |
| 60  | DA3 City of the Gods                                          | —                                  | aventura       | 1987 | no consta  | da3-city-of-the-gods                                           | código TSR 9191 |
| 61  | DA4 The Duchy of Ten                                          | —                                  | aventura       | 1987 | no consta  | da4-the-duchy-of-ten                                           | código TSR 9205 |
| 62  | IM2 The Wrath of Olympus                                      | —                                  | aventura       | 1987 | no consta  | im2-the-wrath-of-olympus                                       | código TSR 9189 |
| 63  | IM3 The Best of Intentions                                    | —                                  | aventura       | 1987 | no consta  | im3-the-best-of-intentions                                     | código TSR 9207 |
| 64  | M4 Five Coins For a Kingdom                                   | —                                  | aventura       | 1987 | no consta  | m4-five-coins-for-a-kingdom                                    | código TSR 9204 |
| 65  | M5 Talons of Night                                            | —                                  | aventura       | 1987 | no consta  | m5-talons-of-night                                             | código TSR 9214 |
| 66  | X12 Skarda's Mirror                                           | —                                  | aventura       | 1987 | no consta  | x12-skardas-mirror                                             | código TSR 9188 |
| 67  | X13 Crown of Ancient Glory                                    | —                                  | aventura       | 1987 | no consta  | x13-crown-of-ancient-glory                                     | código TSR 9218 |
| 68  | B11 King's Festival                                           | —                                  | aventura       | 1989 | no consta  | b11-kings-festival                                             | código TSR 9260 |
| 69  | B12 Queen's Harvest                                           | —                                  | aventura       | 1989 | no consta  | b12-queens-harvest                                             | código TSR 9261 |
| 70  | Rules Cyclopedia                                              | —                                  | básico         | 1991 | no consta  | rules-cyclopedia                                               | código TSR 1071 |
| 71  | The New Easy to Master Dungeons & Dragons Game                | El Nuevo Dungeons & Dragons        | caja de inicio | 1991 | sí         | the-new-easy-to-master-dungeons-and-dragons-game               | código TSR 1070 |
| 72  | Assault on Raven's Ruin                                       | —                                  | aventura       | 1992 | no consta  | assault-on-ravens-ruin                                         | código TSR 9350 |
| 73  | Quest for the Silver Sword                                    | El Misterio de la Espada de Plata  | aventura       | 1992 | sí         | quest-for-the-silver-sword                                     | código TSR 9342 |
| 74  | Sword and Shield                                              | —                                  | aventura       | 1992 | no consta  | sword-and-shield                                               | código TSR 9387 |
| 75  | The Dragon's Den                                              | El Cubil del Dragón                | aventura       | 1992 | sí         | the-dragons-den                                                | código TSR 1073 |
| 76  | The Goblin's Lair                                             | La Guarida del Goblin              | aventura       | 1992 | sí         | the-goblins-lair                                               | código TSR 1076 |
| 77  | The Haunted Tower                                             | —                                  | aventura       | 1992 | no consta  | the-haunted-tower                                              | código TSR 1081 |
| 78  | Thunder Rift                                                  | La Grieta del Trueno               | suplemento     | 1992 | sí         | thunder-rift                                                   | código TSR 9357 |
| 79  | DMR2 Creature Catalog                                         | —                                  | suplemento     | 1993 | no consta  | dmr2-creature-catalog                                          | código TSR 9438 |
| 80  | In the Phantom's Wake                                         | —                                  | aventura       | 1993 | no consta  | in-the-phantoms-wake                                           | código TSR 9436 |
| 81  | Rage of the Rakasta                                           | —                                  | aventura       | 1993 | no consta  | rage-of-the-rakasta                                            | código TSR 9435 |
| 82  | The Knight of Newts                                           | —                                  | aventura       | 1993 | no consta  | the-knight-of-newts                                            | código TSR 9434 |
| 83  | The Classic Dungeons & Dragons Game                           | —                                  | caja de inicio | 1994 | no consta  | the-classic-dungeons-and-dragons-game                          | código TSR 1106 |

#### D&D básico: Mystara

| #   | Título original                                  | Título en castellano | Tipo         | Año  | Castellano | Ficha                                            | Nota            |
| --- | ------------------------------------------------ | -------------------- | ------------ | ---- | ---------- | ------------------------------------------------ | --------------- |
| 1   | GAZ1 The Grand Duchy of Karameikos               | —                    | ambientación | 1987 | no consta  | gaz1-the-grand-duchy-of-karameikos               | código TSR 9193 |
| 2   | GAZ2 The Emirates of Ylaruam                     | —                    | ambientación | 1987 | no consta  | gaz2-the-emirates-of-ylaruam                     | código TSR 9194 |
| 3   | GAZ3 The Principalities of Glantri               | —                    | ambientación | 1987 | no consta  | gaz3-the-principalities-of-glantri               | código TSR 9208 |
| 4   | GAZ4 The Kingdom of Ierendi                      | —                    | ambientación | 1987 | no consta  | gaz4-the-kingdom-of-ierendi                      | código TSR 9215 |
| 5   | GAZ10 The Orcs of Thar                           | —                    | ambientación | 1988 | no consta  | gaz10-the-orcs-of-thar                           | código TSR 9241 |
| 6   | GAZ5 The Elves of Alfheim                        | —                    | ambientación | 1988 | no consta  | gaz5-the-elves-of-alfheim                        | código TSR 9223 |
| 7   | GAZ6 The Dwarves of Rockhome                     | —                    | ambientación | 1988 | no consta  | gaz6-the-dwarves-of-rockhome                     | código TSR 9227 |
| 8   | GAZ7 The Northern Reaches                        | —                    | ambientación | 1988 | no consta  | gaz7-the-northern-reaches                        | código TSR 9230 |
| 9   | GAZ8 The Five Shires                             | —                    | ambientación | 1988 | no consta  | gaz8-the-five-shires                             | código TSR 9232 |
| 10  | GAZ9 The Minrothad Guilds                        | —                    | ambientación | 1988 | no consta  | gaz9-the-minrothad-guilds                        | código TSR 9236 |
| 11  | Dawn of the Emperors: Thyatis and Alphatia       | —                    | ambientación | 1989 | no consta  | dawn-of-the-emperors-thyatis-and-alphatia        | código TSR 1037 |
| 12  | GAZ11 The Republic of Darokin                    | —                    | ambientación | 1989 | no consta  | gaz11-the-republic-of-darokin                    | código TSR 9250 |
| 13  | GAZ12 The Golden Khan of Ethengar                | —                    | ambientación | 1989 | no consta  | gaz12-the-golden-khan-of-ethengar                | código TSR 9246 |
| 14  | PC1 Tall Tales of the Wee Folk                   | —                    | ambientación | 1989 | no consta  | pc1-tall-tales-of-the-wee-folk                   | código TSR 9254 |
| 15  | PC2 Top Ballista                                 | —                    | ambientación | 1989 | no consta  | pc2-top-ballista                                 | código TSR 9255 |
| 16  | DDA1 Arena of Thyatis                            | —                    | aventura     | 1990 | no consta  | dda1-arena-of-thyatis                            | código TSR 9284 |
| 17  | DDA2 Legions of Thyatis                          | —                    | aventura     | 1990 | no consta  | dda2-legions-of-thyatis                          | código TSR 9296 |
| 18  | GAZ13 The Shadow Elves                           | —                    | ambientación | 1990 | no consta  | gaz13-the-shadow-elves                           | código TSR 9287 |
| 19  | HWA1 Nightwail                                   | —                    | aventura     | 1990 | no consta  | hwa1-nightwail                                   | código TSR 9303 |
| 20  | HWA2 Nightrage                                   | —                    | aventura     | 1990 | no consta  | hwa2-nightrage                                   | código TSR 9310 |
| 21  | Hollow World Campaign Set                        | —                    | ambientación | 1990 | no consta  | hollow-world-campaign-set                        | código TSR 1054 |
| 22  | PC3 The Sea People                               | —                    | ambientación | 1990 | no consta  | pc3-the-sea-people                               | código TSR 9277 |
| 23  | DDA3 Eye of Traldar                              | —                    | aventura     | 1991 | no consta  | dda3-eye-of-traldar                              | código TSR 9271 |
| 24  | DDA4 The Dymrak Dread                            | —                    | aventura     | 1991 | no consta  | dda4-the-dymrak-dread                            | código TSR 9272 |
| 25  | GAZ14 The Atruaghin Clans                        | —                    | ambientación | 1991 | no consta  | gaz14-the-atruaghin-clans                        | código TSR 9306 |
| 26  | HWA3 Nightstorm                                  | —                    | aventura     | 1991 | no consta  | hwa3-nightstorm                                  | código TSR 9311 |
| 27  | HWR1 Sons of Azca                                | —                    | ambientación | 1991 | no consta  | hwr1-sons-of-azca                                | código TSR 9332 |
| 28  | HWR2 Kingdom of Nithia                           | —                    | ambientación | 1991 | no consta  | hwr2-kingdom-of-nithia                           | código TSR 9339 |
| 29  | AC1010 Poor Wizard's Almanac & Book of Facts     | —                    | ambientación | 1992 | no consta  | ac1010-poor-wizards-almanac-and-book-of-facts    | código TSR 9372 |
| 30  | HWQ1 The Milenian Scepter                        | —                    | aventura     | 1992 | no consta  | hwq1-the-milenian-scepter                        | código TSR 9378 |
| 31  | HWR3 The Milenian Empire                         | —                    | ambientación | 1992 | no consta  | hwr3-the-milenian-empire                         | código TSR 9384 |
| 32  | PC4 Night Howlers                                | —                    | ambientación | 1992 | no consta  | pc4-night-howlers                                | código TSR 9368 |
| 33  | Wrath of the Immortals                           | —                    | suplemento   | 1992 | no consta  | wrath-of-the-immortals                           | código TSR 1082 |
| 34  | AC1011 Poor Wizard's Almanac II & Book of Facts  | —                    | ambientación | 1993 | no consta  | ac1011-poor-wizards-almanac-ii-and-book-of-facts | código TSR 9441 |
| 35  | Champions of Mystara: Heroes of the Princess Ark | —                    | ambientación | 1993 | no consta  | champions-of-mystara-heroes-of-the-princess-ark  | código TSR 1094 |
| 36  | Poor Wizard's Almanac III & Book of Facts        | —                    | ambientación | 1994 | no consta  | poor-wizards-almanac-iii-and-book-of-facts       | código TSR 2506 |

### Aventuras en castellano de Juegos de la Mesa Redonda (2026-12-02)

Libros para 5E de editoriales españolas que la vigilancia de novedades encontró en Juegos de la Mesa Redonda y faltaban.

| #   | Título                         | Sistema     | Tipo         | Ficha                         | Nota                                 |
| --- | ------------------------------ | ----------- | ------------ | ----------------------------- | ------------------------------------ |
| 1   | La costa de la bruma           | dnd-5e-2014 | aventura     | la-costa-de-la-bruma          | Sugaar Editorial.                    |
| 2   | Beowulf: La edad de los héroes | dnd-5e-2014 | ambientación | beowulf-la-edad-de-los-heroes | Cursed Ink; para un DJ y un jugador. |
