# Spec Delta

## ADDED Requirements

### Requirement: Identificador de clic en los enlaces de afiliado

Los enlaces de compra de Adtraction SHALL llevar `epi`, y los de Awin
`clickref2`, con `<seccion>:<ficha>`: los mismos valores que el evento
«comprar». El identificador no SHALL llevar datos del visitante. Los enlaces de
las demás tiendas no SHALL cambiar.

#### Scenario: Libro en Juegos de la Mesa Redonda

- **WHEN** la ficha del Player's Handbook de 2024 muestra el botón de Juegos de
  la Mesa Redonda
- **THEN** su enlace de Adtraction lleva `epi=libros:2024/PHB`

#### Scenario: Novela en Casa del Libro

- **WHEN** la ficha de una novela muestra el botón de Casa del Libro
- **THEN** su enlace de Awin lleva `clickref2=novelas:<slug>`

#### Scenario: Tienda de otra red

- **WHEN** una ficha muestra un botón de Amazon, Instant Gaming, DMsGuild o
  DriveThruRPG
- **THEN** su enlace no lleva identificador de clic

#### Scenario: Build sin variables de afiliado

- **WHEN** el build no tiene los IDs de afiliado
- **THEN** los enlaces se publican limpios, sin identificador de clic
