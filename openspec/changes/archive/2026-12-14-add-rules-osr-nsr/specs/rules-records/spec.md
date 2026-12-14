# Spec Delta

## MODIFIED Requirements

### Requirement: Cobertura de los sistemas de la sección

Cada sistema de la sección SHALL responder a todos los temas, con una
respuesta propia o heredada, y tener su perfil de estilo. Los sistemas de la
sección son las nueve ediciones oficiales de D&D (original, básico, AD&D 1.ª
y 2.ª, 3.0, 3.5, 4E, 5E y 5.5E), los once juegos de la fase 2 (Pathfinder 1E
y 2E, Starfinder 1E y 2E, 13th Age y 13th Age 2E, Tales of the Valiant, Level
Up: Advanced 5th Edition, Daggerheart, Dungeon Crawl Classics y Shadowdark) y
los juegos OSR y NSR de la sección «Otros juegos de rol» cuyo libro básico
esté disponible para consultarlo. Un juego OSR o NSR sin libro básico
disponible SHALL quedar fuera de la cobertura obligatoria hasta que lo esté.

#### Scenario: Tema sin cubrir

- **WHEN** a un sistema de la sección le falta la respuesta a un tema
- **THEN** los tests fallan y nombran el sistema y el tema

#### Scenario: Sistema de la fase 2 sin perfil

- **WHEN** Daggerheart responde a todos los temas pero no tiene perfil de
  estilo
- **THEN** los tests fallan y nombran Daggerheart

#### Scenario: Juego OSR sin libro disponible

- **WHEN** un juego OSR no tiene su libro básico en la biblioteca y no
  tiene respuestas
- **THEN** los tests no lo exigen y la sección no lo muestra
