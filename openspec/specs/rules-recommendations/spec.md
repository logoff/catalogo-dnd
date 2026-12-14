# rules-recommendations Specification

## Purpose

Orientar a quien conoce un sistema hacia otros juegos con un estilo de partida
parecido, preferiblemente de otras familias y linajes de reglas, explicando en
qué se parecen y sin valorar cuál es mejor.

## Requirements

### Requirement: Sistemas parecidos por perfil

Para cada sistema con perfil de estilo, el sitio SHALL proponer hasta tres
sistemas de la sección con el perfil más parecido. El parecido SHALL medirse
con los cinco ejes del perfil: cada eje vale 0 (bajo), 1 (medio) o 2 (alto) y
la distancia entre dos sistemas es la suma de las diferencias eje a eje. Un
sistema SHALL quedar fuera si su distancia es mayor que 2.

#### Scenario: Perfiles iguales

- **WHEN** dos sistemas tienen el mismo nivel en los cinco ejes
- **THEN** su distancia es 0 y cada uno puede aparecer entre los parecidos
  del otro

#### Scenario: Sin parecidos cercanos

- **WHEN** ningún otro sistema está a distancia 2 o menos
- **THEN** el sistema no muestra recomendaciones

### Requirement: Preferencia por otras familias y otros linajes

SHALL ir primero los sistemas no relacionados con el de partida: los que no
son de su misma familia ni de su mismo linaje de reglas ni tienen con él una
derivación directa en ninguno de los dos sentidos. Los relacionados SHALL
aparecer solo si no hay bastantes de los demás. El linaje de un sistema SHALL
obtenerse subiendo sus derivaciones `compatible` y `revision` hasta una edición
oficial de D&D o hasta que no haya más; `inspiration` y `major_rewrite` lo
cortan.

#### Scenario: Cairn

- **WHEN** se calculan los parecidos de Cairn
- **THEN** Cairn 2E, Into the Odd, Mausritter y los demás de su linaje solo
  aparecen si no hay tres sistemas no relacionados a distancia 2 o menos

#### Scenario: Dos retroclones de D&D básico

- **WHEN** se calculan los parecidos de Old-School Essentials
- **THEN** Labyrinth Lord y Aventuras en la Marca del Este, de su mismo
  linaje, cuentan como relacionados aunque sean de otra familia

### Requirement: Variedad y orden estable

Entre las recomendaciones de un sistema SHALL haber como mucho un sistema de
cada familia y de cada linaje. Los empates que queden SHALL resolverse de forma estable: antes
el sistema más reciente y, a igual fecha, por orden alfabético del nombre, de
modo que el resultado no cambie de un build a otro si no cambian los datos.

#### Scenario: Dos juegos de la misma familia empatados

- **WHEN** Cairn y Cairn 2E empatan entre los parecidos de otro sistema
- **THEN** solo aparece Cairn 2E, el más reciente

### Requirement: Explicación del parecido

Cada recomendación SHALL indicar en qué se parece al sistema de partida,
nombrando los ejes en los que coinciden con su nivel (por ejemplo,
«letalidad alta»), y SHALL enlazar a la hoja de reglas del sistema
recomendado. La recomendación SHALL presentarse como orientación, nunca como
valoración de que un juego es mejor que otro.

#### Scenario: Recomendación explicada

- **WHEN** un visitante ve «Si te gusta Old-School Essentials, prueba…»
- **THEN** cada juego propuesto lleva los ejes en los que coincide y un
  enlace a su hoja de reglas

### Requirement: Cálculo en el build

Las recomendaciones SHALL calcularse al construir el sitio a partir de los
perfiles y del árbol de sistemas, sin pedir datos al navegador, y SHALL tener
tests que comprueben la distancia, la preferencia, la variedad y el orden.

#### Scenario: Perfil cambiado

- **WHEN** cambia el perfil de un sistema y se vuelve a construir el sitio
- **THEN** sus recomendaciones y las de los demás se recalculan con el nuevo
  perfil
