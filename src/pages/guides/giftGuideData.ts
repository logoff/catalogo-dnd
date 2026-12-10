import type { Store } from '@/types'
import type { TrackingSection } from '@/utils/analytics'

// Guía de regalos: solo lo que estaba en stock en la tienda enlazada el día de la revisión.
// Los enlaces son URL limpias que también están en la ficha (lo comprueba guides.test.tsx)
export const GIFT_GUIDE_CHECKED = '2026-12-07'

export type GiftBudget = 'menos-25' | '25-50' | 'mas-50'

export const GIFT_BUDGETS: { value: GiftBudget; label: string }[] = [
  { value: 'menos-25', label: 'Menos de 25 €' },
  { value: '25-50', label: 'De 25 a 50 €' },
  { value: 'mas-50', label: 'Más de 50 €' },
]

export interface GiftItem {
  // Sección y ficha, para el evento de compra y el identificador de clic de afiliado
  section: Extract<TrackingSection, 'libros' | 'merchandising' | 'novelas'>
  item: string
  title: string
  // Título original, cuando el regalo es una edición en castellano
  original?: string
  href: string
  image: string
  budget: GiftBudget
  english?: true
  // Dados, figuras y demás: sin texto, no se indica idioma
  noLanguage?: true
  text: string
  links: { store: Store; url: string }[]
}

export interface GiftGroup {
  id: string
  title: string
  intro: string
  items: GiftItem[]
}

export const GIFT_GROUPS: GiftGroup[] = [
  {
    id: 'para-empezar',
    title: 'Para quien quiere empezar a jugar',
    intro:
      'Si la persona nunca ha jugado, lo mejor es una caja: trae reglas resumidas, dados, personajes y una aventura pensada para aprender.',
    items: [
      {
        section: 'libros',
        item: '2024/hotb',
        title: 'Caja de Inicio: Héroes de las Tierras Fronterizas',
        original: 'Heroes of the Borderlands',
        href: '/producto/2024/hotb',
        image: '/images/products/2024/hotb/pub1_img0-thumb.webp',
        budget: '25-50',
        text: 'La caja de inicio actual, con las reglas de 2024. Tableros, cartas y mapas hacen que la primera partida sea muy visual. Para 3 a 5 jugadores y un Dungeon Master.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/18597-dungeons-and-dragons-heroes-de-las-tierras-fronterizas-caja-de-inicio-5010996391728.html',
          },
        ],
      },
      {
        section: 'libros',
        item: '2014/dosi',
        title: 'Caja de Inicio: Los Dragones de la Isla de las Tempestades',
        original: 'Dragons of Stormwreck Isle',
        href: '/producto/2014/dosi',
        image: '/images/products/2014/dosi/pub1_img0-thumb.webp',
        budget: 'menos-25',
        text: 'La forma más barata de probar el juego: una aventura corta para niveles 1 a 3, cinco personajes ya hechos y dados. Usa las reglas de 2014, que siguen siendo compatibles.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/13435-dungeons-and-dragons-caja-de-inicio-los-dragones-de-la-isla-de-las-tempestades-5010994207175.html',
          },
        ],
      },
      {
        section: 'libros',
        item: '2014/dip',
        title: 'Kit Esencial',
        original: 'Essentials Kit',
        href: '/producto/2014/dip',
        image: '/images/products/2014/dip/pub1_img0-thumb.webp',
        budget: 'menos-25',
        text: 'Más completo que una caja de inicio: permite crear personajes desde cero e incluye pantalla del Dungeon Master y reglas para jugar con una sola persona.',
        links: [
          {
            store: 'casa_del_libro',
            url: 'https://www.casadellibro.com/libro-dungeons-amp-dragons-kit-esencial/9780786967421/12618987',
          },
        ],
      },
    ],
  },
  {
    id: 'para-quien-dirige',
    title: 'Para quien dirige las partidas',
    intro:
      'El Dungeon Master es quien más material usa: monstruos, aventuras ya preparadas y ambientaciones. Todo lo de aquí está en castellano.',
    items: [
      {
        section: 'libros',
        item: '2024/mm',
        title: 'Manual de Monstruos',
        original: 'Monster Manual (2024)',
        href: '/producto/2024/mm',
        image: '/images/products/2024/mm/pub2_img0-thumb.webp',
        budget: '25-50',
        text: 'El bestiario de las reglas de 2024, con más de quinientos monstruos. Uno de los tres libros básicos y el que más se abre durante la partida.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/17936-dungeons-and-dragons-monster-manual-nueva-edicion-castellano-9780786969739.html',
          },
          {
            store: 'casa_del_libro',
            url: 'https://www.casadellibro.com/libro-damp-d-manual-de-monstruos-2024/9780786969739/18354425',
          },
        ],
      },
      {
        section: 'libros',
        item: '2024/rthw',
        title: 'Ravenloft: El mal que habita dentro',
        original: 'Ravenloft: The Horrors Within',
        href: '/producto/2024/rthw',
        image: '/images/products/2024/rthw/pub2_img0-thumb.webp',
        budget: 'mas-50',
        text: 'La novedad de otoño: el terror gótico de Ravenloft con las reglas de 2024, con sus dominios, sus señores oscuros y consejos para dirigir partidas de miedo.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/19479-dungeons-and-dragons-ravenloft--el-mal-que-habita-dentro-9780786970353.html',
          },
        ],
      },
      {
        section: 'libros',
        item: '2024/fraif',
        title: 'Reinos Olvidados: Aventuras en Faerûn',
        original: 'Forgotten Realms: Adventures in Faerûn',
        href: '/producto/2024/fraif',
        image: '/images/products/2024/fraif/pub2_img0-thumb.webp',
        budget: 'mas-50',
        text: 'La guía de campaña de los Reinos Olvidados para las reglas de 2024: regiones, facciones y ganchos de aventura del mundo más jugado de D&D.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/19216-dungeons-and-dragons-reinos-olvidados-aventuras-en-faerun--guia-de-campa%C3%B1a-9780786970315.html',
          },
        ],
      },
      {
        section: 'libros',
        item: '2014/cos',
        title: 'La Maldición de Strahd',
        original: 'Curse of Strahd',
        href: '/producto/2014/cos',
        image: '/images/products/2014/cos/pub2_img0-thumb.webp',
        budget: '25-50',
        text: 'La campaña de terror gótico más valorada de la quinta edición, de nivel 1 a 10. Ideal como segunda campaña, cuando el Dungeon Master ya tiene rodaje.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/7711-dungeons-and-dragons-la-maldicion-de-strahd-9780786967919.html',
          },
        ],
      },
      {
        section: 'libros',
        item: '2014/kftgv',
        title: 'Las Llaves de la Cámara de Oro',
        original: 'Keys from the Golden Vault',
        href: '/producto/2014/kftgv',
        image: '/images/products/2014/kftgv/pub1_img0-thumb.webp',
        budget: '25-50',
        text: 'Trece golpes independientes, de robos a museos a asaltos a cámaras acorazadas. Perfecto para grupos que no pueden comprometerse con una campaña larga.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/15814-dungeons-and-dragons-las-llaves-de-la-camara-de-oro-9780786969319.html',
          },
        ],
      },
      {
        section: 'libros',
        item: '2014/wbtw',
        title: 'Las tierras más allá de Brujaluz',
        original: 'The Wild Beyond the Witchlight',
        href: '/producto/2014/wbtw',
        image: '/images/products/2014/wbtw/pub1_img0-thumb.webp',
        budget: '25-50',
        text: 'Una aventura de hadas que empieza en una feria ambulante y se puede terminar sin combatir. Muy adecuada para grupos jóvenes o que prefieren hablar a luchar.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/14245-dungeons-and-dragons-las-tierras-mas-alla-de-brujaluz-9780786968909.html',
          },
        ],
      },
      {
        section: 'libros',
        item: '2014/dmsr',
        title: 'Pantalla del Dungeon Master Reencarnada',
        original: "Dungeon Master's Screen Reincarnated",
        href: '/producto/2014/dmsr',
        image: '/images/products/2014/dmsr/pub0_img0-thumb.webp',
        budget: 'menos-25',
        text: 'Una pantalla para esconder las tiradas y tener a mano las tablas que más se consultan. Regalo seguro para cualquier Dungeon Master que aún no tenga una.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B0B99B297H/',
          },
        ],
      },
      {
        section: 'libros',
        item: '2014/mpmm',
        title: 'Mordenkainen presenta: Monstruos del Multiverso',
        original: 'Mordenkainen Presents: Monsters of the Multiverse',
        href: '/producto/2014/mpmm',
        image: '/images/products/2014/mpmm/pub1_img0-thumb.webp',
        budget: '25-50',
        text: 'Más de doscientos cincuenta monstruos revisados que completan el Manual de Monstruos, y especies para los jugadores. Sirve tal cual con las reglas de 2024.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/13294-dungeons-and-dragons-monstruos-del-multiverso--9780786968145.html',
          },
        ],
      },
      {
        section: 'libros',
        item: '2014/bpgg',
        title: 'Bigby presenta: La Gloria de los Gigantes',
        original: 'Bigby Presents: Glory of the Giants',
        href: '/producto/2014/bpgg',
        image: '/images/products/2014/bpgg/pub1_img0-thumb.webp',
        budget: '25-50',
        text: 'Todo sobre los gigantes: su cultura, sus fortalezas y monstruos nuevos para campañas épicas. Para un Dungeon Master al que le gusten los enemigos grandes.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/16037-dungeons-and-dragons-gloria-de-los-gigantes-9780786969395.html',
          },
        ],
      },
      {
        section: 'libros',
        item: '2014/dsotdq',
        title: 'Dragonlance: La sombra de la Reina de los dragones',
        original: 'Dragonlance: Shadow of the Dragon Queen',
        href: '/producto/2014/dsotdq',
        image: '/images/products/2014/dsotdq/pub1_img0-thumb.webp',
        budget: '25-50',
        text: 'Una campaña de guerra en Krynn, el mundo de las novelas de Dragonlance, de nivel 1 a 11. Ideal si quien dirige ha leído las Crónicas.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/15149-dungeons-and-dragons-la-sombra-de-la-reina-de-los-dragones-9780786968329.html',
          },
        ],
      },
      {
        section: 'libros',
        item: '2014/jttrc',
        title: 'Viajes por la Ciudadela Radiante',
        original: 'Journeys Through the Radiant Citadel',
        href: '/producto/2014/jttrc',
        image: '/images/products/2014/jttrc/pub1_img0-thumb.webp',
        budget: '25-50',
        text: 'Trece aventuras cortas e independientes, cada una en una cultura distinta. Fáciles de encajar en cualquier campaña o de jugar sueltas.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/15139-dungeons-and-dragons-viajes-por-la-ciudadela-radiante-9780786968039.html',
          },
        ],
      },
    ],
  },
  {
    id: 'para-quien-juega',
    title: 'Para quien juega',
    intro:
      'Si ya tiene el Manual del Jugador, un libro con opciones nuevas para su personaje o un detalle para la mesa son apuestas seguras.',
    items: [
      {
        section: 'libros',
        item: '2024/frhof',
        title: 'Reinos Olvidados: Héroes de Faerûn',
        original: 'Forgotten Realms: Heroes of Faerûn',
        href: '/producto/2024/frhof',
        image: '/images/products/2024/frhof/pub2_img0-thumb.webp',
        budget: '25-50',
        text: 'La guía del jugador de los Reinos Olvidados para 2024: subclases, dotes, trasfondos y conjuros nuevos, y lo que un aventurero debe saber de Faerûn.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/19215-dungeons-and-dragons-reinos-olvidados-heroes-de-faerun--guia-del-jugador-9780786970278.html',
          },
        ],
      },
      {
        section: 'libros',
        item: '2014/ftd',
        title: 'El tesoro de los dragones de Fizban',
        original: "Fizban's Treasury of Dragons",
        href: '/producto/2014/ftd',
        image: '/images/products/2014/ftd/pub1_img0-thumb.webp',
        budget: '25-50',
        text: 'Todo sobre dragones: dracónidos y subclases para jugadores, y guaridas, tesoros y decenas de dragones para el Dungeon Master. Sirve a los dos lados de la pantalla.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/14613-dungeons-and-dragons-el-tesoro-de-los-dragones-de-fizban-castellano-9780786968855.html',
          },
          {
            store: 'casa_del_libro',
            url: 'https://www.casadellibro.com/libro-dungeons-amp-dragons-el-tesoro-de-los-gragones-de-fizban/9780786968855/18330382',
          },
        ],
      },
      {
        section: 'libros',
        item: '2014/ts',
        title: 'Sets de marcadores por clase',
        original: 'Token Sets',
        href: '/producto/2014/ts',
        image: '/images/products/2014/ts/pub0_img0-thumb.webp',
        budget: 'menos-25',
        text: 'Fichas de cartón para seguir conjuros, rasgos y estados de una clase concreta. Un detalle barato si sabes qué personaje lleva. Quedan bárbaro, brujo, explorador, hechicero y monje.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/11278-dungeons-and-dragons-set-de-marcadores-del-barbaro-8435407633834.html',
          },
        ],
      },
      {
        section: 'libros',
        item: '2014/xge',
        title: 'Guía del Xanathar para Todo',
        original: "Xanathar's Guide to Everything",
        href: '/producto/2014/xge',
        image: '/images/products/2014/xge/pub1_img0-thumb.webp',
        budget: '25-50',
        text: 'Subclases, conjuros y reglas opcionales para jugadores y Dungeon Masters. Uno de los suplementos más usados de quinta edición.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/9213-dungeons-and-dragons-guia-del-xanathar-para-todo-8435407625648.html',
          },
        ],
      },
      {
        section: 'libros',
        item: '2014/tce',
        title: 'El Caldero de Tasha para Todo',
        original: "Tasha's Cauldron of Everything",
        href: '/producto/2014/tce',
        image: '/images/products/2014/tce/pub1_img0-thumb.webp',
        budget: '25-50',
        text: 'Más subclases, conjuros y la clase artífice, con reglas para personalizar el origen del personaje. Complementa a la Guía del Xanathar.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/Dungeons-Dragons-Caldero-expansi%C3%B3n-reglamento/dp/078696779X',
          },
        ],
      },
    ],
  },
  {
    id: 'en-ingles',
    title: 'En inglés, para quien no quiere esperar',
    intro:
      'Libros de 2024 que no están en castellano o que se han agotado hasta abril. Solo para quien lee inglés con soltura.',
    items: [
      {
        section: 'libros',
        item: '2024/phb',
        title: "Player's Handbook",
        href: '/producto/2024/phb',
        image: '/images/products/2024/phb/pub0_img0-thumb.webp',
        budget: '25-50',
        english: true,
        text: 'El Manual del Jugador de 2024. La edición en castellano está agotada hasta abril: si la persona lee inglés, esta es la forma de tenerlo ya.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/Dungeons-Dragons-Players-Handbook-Rulebook/dp/0786969512',
          },
        ],
      },
      {
        section: 'libros',
        item: '2024/dmg',
        title: "Dungeon Master's Guide",
        href: '/producto/2024/dmg',
        image: '/images/products/2024/dmg/pub0_img0-thumb.webp',
        budget: '25-50',
        english: true,
        text: 'La Guía del Dungeon Master de 2024, también agotada en castellano hasta abril. Consejos para preparar partidas, crear mundos y repartir tesoros.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/Dungeons-Dragons-Dungeon-Masters-Rulebook/dp/0786969520',
          },
        ],
      },
      {
        section: 'libros',
        item: '2024/efota',
        title: 'Eberron: Forge of the Artificer',
        href: '/producto/2024/efota',
        image: '/images/products/2024/efota/pub0_img0-thumb.webp',
        budget: '25-50',
        english: true,
        text: 'Eberron, el mundo de magia industrial y misterio pulp, con la clase artífice para las reglas de 2024. Sin edición en castellano.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/Dungeons-Dragons-Eberron-Artificer-reglamento/dp/0786970006',
          },
        ],
      },
      {
        section: 'libros',
        item: '2024/dd',
        title: 'Dragon Delves',
        href: '/producto/2024/dd',
        image: '/images/products/2024/dd/pub0_img0-thumb.webp',
        budget: '25-50',
        english: true,
        text: 'Diez aventuras protagonizadas por dragones, una por cada dragón cromático y metálico, de nivel 1 a 12. Se juegan sueltas o dentro de una campaña propia.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/Dungeons-Dragons-Dragon-Delves-Adventure/dp/0786969989/',
          },
        ],
      },
      {
        section: 'libros',
        item: '2024/au',
        title: 'Arcana Unleashed',
        href: '/producto/2024/au',
        image: '/images/products/2024/au/pub0_img0-thumb.webp',
        budget: '25-50',
        english: true,
        text: 'Una ambientación de alta magia con facciones arcanas, subclases, conjuros y reliquias que evolucionan. Trae una aventura introductoria.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/Dungeons-Dragons-Arcana-Unleashed-expansi%C3%B3n/dp/0786970065',
          },
        ],
      },
      {
        section: 'libros',
        item: '2024/aud',
        title: 'Arcana Unleashed: Deadfall',
        href: '/producto/2024/aud',
        image: '/images/products/2024/aud/pub0_img0-thumb.webp',
        budget: '25-50',
        english: true,
        text: 'La campaña que acompaña a Arcana Unleashed, para el Dungeon Master que ya tiene el libro de reglas.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/Dungeons-Dragons-Arcana-Unleashed-Deadfall/dp/0786970189/',
          },
        ],
      },
      {
        section: 'libros',
        item: '2024/ddwow',
        title: 'D&D: World of Warcraft',
        href: '/producto/2024/ddwow',
        image: '/images/products/2024/ddwow/pub0_img0-thumb.webp',
        budget: '25-50',
        english: true,
        text: 'Azeroth para las reglas de 2024, con especies como los draenei o los huargen, mazmorras del juego y jefes. El regalo perfecto para quien juega a los dos.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/0786970103/',
          },
        ],
      },
      {
        section: 'libros',
        item: '2024/ddwowdms',
        title: "D&D: World of Warcraft Dungeon Master's Screen",
        href: '/producto/2024/ddwowdms',
        image: '/images/products/2024/ddwowdms/pub0_img0-thumb.webp',
        budget: 'menos-25',
        english: true,
        text: 'La pantalla del Dungeon Master a juego con el libro de World of Warcraft.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/0786970227/',
          },
        ],
      },
      {
        section: 'libros',
        item: '2024/wtthc',
        title: 'Stranger Things: Welcome to the Hellfire Club',
        href: '/producto/2024/wtthc',
        image: '/images/products/2024/wtthc/pub0_img0-thumb.webp',
        budget: '25-50',
        english: true,
        text: 'Una caja con cuatro aventuras del club Hellfire de la serie, con pantalla, dados, mapas y cartas. Para fans de Stranger Things que quieran probar D&D.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/Dungeons-Dragons-Stranger-Things-Aventuras/dp/B0FFKL233T',
          },
        ],
      },
      {
        section: 'libros',
        item: '2024/src01',
        title: 'Spell Reference Cards: Levels 0-1',
        href: '/producto/2024/src01',
        image: '/images/products/2024/src01/pub0_img0-thumb.webp',
        budget: 'menos-25',
        english: true,
        text: 'Cartas con los trucos y conjuros de nivel 1 de 2024: así no hay que buscar en el libro durante la partida.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/Dungeons-Dragons-Reference-Cards-Spells/dp/B0H37P3CJ1',
          },
        ],
      },
    ],
  },
  {
    id: 'libros-ilustrados',
    title: 'Libros ilustrados y de cocina',
    intro:
      'Para fans del juego que no tienen por qué jugar, o para los más pequeños de casa. No hace falta conocer las reglas.',
    items: [
      {
        section: 'merchandising',
        item: 'heroes-feast',
        title: 'Festín de héroes',
        original: "Heroes' Feast",
        href: '/merchandising/heroes-feast',
        image: '/images/merchandising/heroes-feast/0.jpg',
        budget: '25-50',
        text: 'El libro de cocina oficial de D&D: unas ochenta recetas de taberna, élficas o enanas, con ilustraciones. Un clásico para regalar a quien dirige y además cocina para el grupo.',
        links: [
          {
            store: 'casa_del_libro',
            url: 'https://www.casadellibro.com/libro-festin-de-heroes/9788445012000/12515464',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'heroes-feast-flavors-of-the-multiverse',
        title: 'Festín de héroes: Sabores del multiverso',
        original: "Heroes' Feast: Flavors of the Multiverse",
        href: '/merchandising/heroes-feast-flavors-of-the-multiverse',
        image: '/images/merchandising/heroes-feast-flavors-of-the-multiverse/0.jpg',
        budget: '25-50',
        text: 'La continuación, con setenta y seis recetas inspiradas en los planos del multiverso. Para quien ya tiene el primero.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/17393-festin-de-heroes-sabores-del-multiverso-9788445019047.html',
          },
          {
            store: 'casa_del_libro',
            url: 'https://www.casadellibro.com/libro-festin-de-heroes-sabores-del-multiverso/9788445019047/16465948',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'book-of-dragons',
        title: 'El libro de los dragones',
        original: 'The Book of Dragons',
        href: '/merchandising/book-of-dragons',
        image: '/images/merchandising/book-of-dragons/0.jpg',
        budget: '25-50',
        text: 'Libro ilustrado de DK sobre los dragones de D&D, sus tipos y sus guaridas. Se disfruta sin saber nada de reglas.',
        links: [
          {
            store: 'casa_del_libro',
            url: 'https://www.casadellibro.com/libro-dungeons-amp-dragons-el-libro-de-los-dragones/9780241838099/18406855',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'monsters-and-creatures-compendium',
        title: 'Compendio de monstruos & criaturas',
        original: 'The Monsters & Creatures Compendium',
        href: '/merchandising/monsters-and-creatures-compendium',
        image: '/images/merchandising/monsters-and-creatures-compendium/0.jpg',
        budget: 'menos-25',
        text: 'Las guías para jóvenes aventureros de Jim Zub reunidas en un tomo: monstruos con ilustraciones y fichas sencillas, para lectores de ocho a doce años.',
        links: [
          {
            store: 'casa_del_libro',
            url: 'https://www.casadellibro.com/libro-dungeons-amp-dragons-compendio-de-monstruos-amp-criaturas/9788445022696/18275403',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'dragons-and-treasures',
        title: 'Dragones & Tesoros',
        original: "Dragons & Treasures: A Young Adventurer's Guide",
        href: '/merchandising/dragons-and-treasures',
        image: '/images/merchandising/dragons-and-treasures/0.jpg',
        budget: 'menos-25',
        text: 'Guía para jóvenes aventureros sobre dragones y objetos mágicos. Libros cortos y muy ilustrados, buena puerta de entrada al juego para niños.',
        links: [
          {
            store: 'casa_del_libro',
            url: 'https://www.casadellibro.com/libro-dungeons-amp-dragons-dragones-amp-tesoros/9788445019054/16541251',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'beasts-and-behemoths',
        title: 'Bestias & Colosos',
        original: "Beasts & Behemoths: A Young Adventurer's Guide",
        href: '/merchandising/beasts-and-behemoths',
        image: '/images/merchandising/beasts-and-behemoths/0.jpg',
        budget: 'menos-25',
        text: 'De la misma serie, dedicada a bestias mágicas y criaturas gigantescas, con dónde viven y cómo comportarse si te cruzas con ellas.',
        links: [
          {
            store: 'casa_del_libro',
            url: 'https://www.casadellibro.com/libro-dungeons-amp-dragons-bestias-amp-colosos/9788445019061/16541252',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'dungeons-and-tombs',
        title: 'Mazmorras & Tumbas',
        original: "Dungeons & Tombs: A Young Adventurer's Guide",
        href: '/merchandising/dungeons-and-tombs',
        image: '/images/merchandising/dungeons-and-tombs/0.jpg',
        budget: 'menos-25',
        text: 'Otra guía de la serie: las mazmorras más famosas de D&D, con sus trampas, sus habitantes y sus tesoros.',
        links: [
          {
            store: 'casa_del_libro',
            url: 'https://www.casadellibro.com/libro-dungeons-amp-dragons-mazmorras-amp-tumbas/9788445009246/11937886',
          },
        ],
      },
    ],
  },
  {
    id: 'juegos-de-mesa',
    title: 'Juegos de mesa',
    intro:
      'Para jugar a D&D en una tarde, sin preparar nada y sin Dungeon Master. Los de Horrified y Caos en Neverwinter están en castellano; el resto, en inglés.',
    items: [
      {
        section: 'merchandising',
        item: 'horrified-dungeons-and-dragons',
        title: 'Horrified: Dungeons & Dragons',
        href: '/merchandising/horrified-dungeons-and-dragons',
        image: '/images/merchandising/horrified-dungeons-and-dragons/0.jpg',
        budget: '25-50',
        text: 'Cooperativo para 1 a 5 jugadores contra monstruos clásicos de D&D. Se aprende rápido y funciona igual de bien en familia que con jugones.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/17493-horrified-dungeons-and-dragons-edicion-limitada-castellano-4005556248889.html',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'horrified-dungeons-and-dragons-ravenloft',
        title: 'Horrified: Dungeons & Dragons – Ravenloft',
        href: '/merchandising/horrified-dungeons-and-dragons-ravenloft',
        image: '/images/merchandising/horrified-dungeons-and-dragons-ravenloft/0.jpg',
        budget: '25-50',
        text: 'La versión de Ravenloft, independiente, con Strahd y otros tres monstruos nuevos. Se puede combinar con el anterior.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/18961-horrified-dungeons-and-dragons-ravenloft-castellano-4005556251438.html',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'dungeon-scrawlers-heroes-of-waterdeep',
        title: 'Dungeon Scrawlers: Heroes of Waterdeep',
        href: '/merchandising/dungeon-scrawlers-heroes-of-waterdeep',
        image: '/images/merchandising/dungeon-scrawlers-heroes-of-waterdeep/0.jpg',
        budget: 'menos-25',
        english: true,
        text: 'Cada jugador dibuja con rotulador borrable su recorrido por una mazmorra de Aguaprofunda. Corto, familiar y con muy poco texto.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/15686-dungeons-and-dragons-dungeon-scrawlers-heroes-of-waterdeep-634482875704.html',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'trials-of-tempus',
        title: 'Trials of Tempus',
        href: '/merchandising/trials-of-tempus',
        image: '/images/merchandising/trials-of-tempus/0.jpg',
        budget: 'mas-50',
        english: true,
        text: 'Exploración de mazmorras cooperativa para 1 a 4 jugadores, con botín y un guardián final. La edición premium trae figuras pintadas.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/15674-dungeons-and-dragons-trials-of-tempus-standar-edition-634482735909.html',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'onslaught',
        title: 'Onslaught',
        href: '/merchandising/onslaught',
        image: '/images/merchandising/onslaught/0.jpg',
        budget: 'mas-50',
        english: true,
        text: 'Escaramuzas con miniaturas para dos: la caja básica trae veintiuna figuras pintadas y escenografía. Para quien disfruta del combate táctico.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/14542-dungeons-and-dragons-onslaught-core-set-634482897003.html',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'bedlam-in-neverwinter',
        title: 'Caos en Neverwinter',
        href: '/merchandising/bedlam-in-neverwinter',
        image: '/images/merchandising/bedlam-in-neverwinter/0.jpg',
        budget: '25-50',
        original: 'Bedlam in Neverwinter',
        text: 'Un juego de escape cooperativo en tres actos: el grupo investiga desapariciones en Neverwinter resolviendo acertijos. Se juega una sola vez.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B0BZ95M17Z/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'adventure-begins',
        title: 'Adventure Begins',
        href: '/merchandising/adventure-begins',
        image: '/images/merchandising/adventure-begins/0.jpg',
        budget: '25-50',
        english: true,
        text: 'Cooperativo para 2 a 4 jugadores con cuatro miniaturas, pensado como primer contacto con D&D. Bueno para jugar en familia con niños.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B083YL5VCY/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'clue-dungeons-and-dragons',
        title: 'Clue: Dungeons & Dragons',
        href: '/merchandising/clue-dungeons-and-dragons',
        image: '/images/merchandising/clue-dungeons-and-dragons/0.jpg',
        budget: '25-50',
        english: true,
        text: 'El Cluedo de siempre con sospechosos, armas y lugares de D&D. Para quien no juega a rol pero conoce el clásico.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B07WCQQSRJ/',
          },
        ],
      },
    ],
  },
  {
    id: 'dados-y-accesorios',
    title: 'Dados y accesorios',
    intro:
      'Unos dados nunca sobran: cada jugador acaba teniendo los suyos. Si no sabes qué regalar a alguien que ya juega, es la apuesta más segura.',
    items: [
      {
        section: 'merchandising',
        item: 'dungeons-and-dragons-official-dice-set',
        title: 'Dados oficiales de D&D',
        href: '/merchandising/dungeons-and-dragons-official-dice-set',
        image: '/images/merchandising/dungeons-and-dragons-official-dice-set/0.jpg',
        budget: 'menos-25',
        noLanguage: true,
        text: 'Los once dados rojos de Wizards en su caja con el logotipo: lo justo para empezar y un detalle barato.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B0B58GPRVG/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'sirius-dice-adventure-dice',
        title: 'Sirius Dice: dados de aventura',
        href: '/merchandising/sirius-dice-adventure-dice',
        image: '/images/merchandising/sirius-dice-adventure-dice/0.jpg',
        budget: 'menos-25',
        noLanguage: true,
        text: 'Un juego de dados por clase o personaje, con sus colores. Si sabes qué juega la persona, elige el de su clase en la ficha.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B0DJDV6PJC/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'sirius-dice-treasure-packs',
        title: 'Sirius Dice: sobres del tesoro',
        href: '/merchandising/sirius-dice-treasure-packs',
        image: '/images/merchandising/sirius-dice-treasure-packs/0.jpg',
        budget: 'menos-25',
        noLanguage: true,
        text: 'Sobre sorpresa con un juego de dados al azar y otros extras, como monedas o una bolsa.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B0H6H2TYLJ/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'sirius-dice-mini-dice-cups',
        title: 'Sirius Dice: vasos con minidados',
        href: '/merchandising/sirius-dice-mini-dice-cups',
        image: '/images/merchandising/sirius-dice-mini-dice-cups/0.jpg',
        budget: 'menos-25',
        noLanguage: true,
        text: 'Un vaso de cristal con un monstruo esculpido y minidados dentro. Va en caja sorpresa.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B0DW6JQTS2/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'ultra-pro-dice-bags',
        title: 'Bolsas para dados de Ultra Pro',
        href: '/merchandising/ultra-pro-dice-bags',
        image: '/images/merchandising/ultra-pro-dice-bags/0.jpg',
        budget: 'menos-25',
        noLanguage: true,
        text: 'Bolsas de peluche con forma de monstruo, como el azotamentes o el contemplador. Útiles y vistosas en la mesa.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B07YP1MSQD/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'ultra-pro-dice-trays-and-towers',
        title: 'Bandeja para dados de Ultra Pro',
        href: '/merchandising/ultra-pro-dice-trays-and-towers',
        image: '/images/merchandising/ultra-pro-dice-trays-and-towers/0.jpg',
        budget: '25-50',
        noLanguage: true,
        text: 'Una bandeja plegable para tirar sin que los dados acaben en el suelo, con ilustración oficial.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B0CCZJWZGS/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'fanroll-50th-anniversary-holmes-dice',
        title: 'Dados del 50.º aniversario (Holmes)',
        href: '/merchandising/fanroll-50th-anniversary-holmes-dice',
        image: '/images/merchandising/fanroll-50th-anniversary-holmes-dice/0.jpg',
        budget: '25-50',
        noLanguage: true,
        text: 'Homenaje a los dados de la caja básica de los setenta, en un estuche con el dragón rojo. Para veteranos con nostalgia.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B0DDZ22YQM/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'ultra-pro-heavy-metal-dice',
        title: 'Dados de metal de Ultra Pro',
        href: '/merchandising/ultra-pro-heavy-metal-dice',
        image: '/images/merchandising/ultra-pro-heavy-metal-dice/0.jpg',
        budget: '25-50',
        noLanguage: true,
        text: 'Dados metálicos con licencia oficial, pesados y con acabados llamativos. Un capricho para quien ya tiene dados de sobra.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B09F62DDDN/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'nemesis-now-dice-boxes',
        title: 'Cajas para dados de Nemesis Now',
        href: '/merchandising/nemesis-now-dice-boxes',
        image: '/images/merchandising/nemesis-now-dice-boxes/0.jpg',
        budget: '25-50',
        noLanguage: true,
        text: 'Cajas de resina pintadas a mano con forma de mimeto, cubo gelatinoso o contemplador. Decoran la estantería.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B08XMMYS8T/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'dice-and-miscellany',
        title: 'Dice & Miscellany',
        href: '/merchandising/dice-and-miscellany',
        image: '/images/merchandising/dice-and-miscellany/0.jpg',
        budget: '25-50',
        english: true,
        text: 'Dados temáticos, mapa, cartas y una caja que hace de bandeja, a juego con una aventura de quinta edición.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/0786967145/',
          },
        ],
      },
    ],
  },
  {
    id: 'figuras',
    title: 'Figuras y LEGO',
    intro:
      'Para la estantería o para la mesa de juego: muchas de estas figuras sirven como miniatura del personaje.',
    items: [
      {
        section: 'merchandising',
        item: 'lego-minifigures-71047-dungeons-and-dragons',
        title: 'Minifiguras LEGO de D&D',
        href: '/merchandising/lego-minifigures-71047-dungeons-and-dragons',
        image: '/images/merchandising/lego-minifigures-71047-dungeons-and-dragons/0.jpg',
        budget: 'menos-25',
        noLanguage: true,
        text: 'Doce personajes de D&D en sobres sorpresa. Un detalle pequeño que además sirve como miniatura en la mesa.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B0CWH2FGGN/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'nolzurs-marvelous-miniatures',
        title: "Nolzur's Marvelous Miniatures",
        href: '/merchandising/nolzurs-marvelous-miniatures',
        image: '/images/merchandising/nolzurs-marvelous-miniatures/0.jpg',
        budget: 'menos-25',
        noLanguage: true,
        text: 'Miniaturas sin pintar ya imprimadas, de dos en dos: para quien quiere empezar a pintar a su personaje.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B0C6FPR6QP/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'icons-of-the-realms',
        title: 'Icons of the Realms',
        href: '/merchandising/icons-of-the-realms',
        image: '/images/merchandising/icons-of-the-realms/0.jpg',
        budget: 'menos-25',
        noLanguage: true,
        text: 'Miniaturas prepintadas de WizKids, listas para jugar. Muchas van en sobres sorpresa y otras en cajas.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B07ZP84B9R/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'funko-pop-dungeons-and-dragons-2019',
        title: 'Funko Pop! de D&D',
        href: '/merchandising/funko-pop-dungeons-and-dragons-2019',
        image: '/images/merchandising/funko-pop-dungeons-and-dragons-2019/0.jpg',
        budget: 'menos-25',
        noLanguage: true,
        text: 'Asmodeus, un desollador mental o Minsc con Boo, de Baldur’s Gate, en figura Funko.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B07TS8NWT1/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'dicelings',
        title: 'Dicelings',
        href: '/merchandising/dicelings',
        image: '/images/merchandising/dicelings/0.jpg',
        budget: 'menos-25',
        noLanguage: true,
        text: 'Un dado gigante que se transforma en monstruo de D&D, como el contemplador o el mimeto.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B0B5JQCY2Z/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'lego-ideas-21348-red-dragons-tale',
        title: 'LEGO Ideas 21348: Aventura del Dragón Rojo',
        href: '/merchandising/lego-ideas-21348-red-dragons-tale',
        image: '/images/merchandising/lego-ideas-21348-red-dragons-tale/0.jpg',
        budget: 'mas-50',
        noLanguage: true,
        text: 'El gran regalo: 3745 piezas con posada, torre, mazmorra y un dragón rojo articulado, y seis minifiguras.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/B0CPYSLC64/',
          },
        ],
      },
    ],
  },
  {
    id: 'papeleria',
    title: 'Papelería',
    intro: 'Para apuntar las partidas, los personajes y el botín.',
    items: [
      {
        section: 'merchandising',
        item: 'mimic-treasure-chest-notebook-set',
        title: 'Libretas del cofre mímico',
        href: '/merchandising/mimic-treasure-chest-notebook-set',
        image: '/images/merchandising/mimic-treasure-chest-notebook-set/0.jpg',
        budget: 'menos-25',
        noLanguage: true,
        text: 'Cinco libretas guardadas en un cofre que en realidad es un mimeto. Para tomar notas de partida.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/0593580745/',
          },
        ],
      },
      {
        section: 'merchandising',
        item: 'book-of-holding',
        title: 'The Book of Holding',
        href: '/merchandising/book-of-holding',
        image: '/images/merchandising/book-of-holding/0.jpg',
        budget: 'menos-25',
        english: true,
        text: 'Diario de tapa dura con plantillas para personajes, partidas y botín, cierre magnético y bolsillo.',
        links: [
          {
            store: 'amazon',
            url: 'https://www.amazon.es/dp/1984824619/',
          },
        ],
      },
    ],
  },
  {
    id: 'novelas',
    title: 'Novelas en castellano',
    intro:
      'Minotauro sigue reeditando las sagas clásicas y publicando novedades. Un primer tomo es el regalo más seguro para quien lee fantasía.',
    items: [
      {
        section: 'novelas',
        item: 'baldurs-gate-3-astarion',
        title: "Baldur's Gate 3: Astarion",
        href: '/novela/baldurs-gate-3-astarion',
        image: '/images/novels/baldurs-gate-3-astarion/9788445022979.webp',
        budget: 'menos-25',
        text: 'Recién salida: la historia del vampiro más popular del videojuego. Para quien ha jugado a Baldur’s Gate 3.',
        links: [
          {
            store: 'casa_del_libro',
            url: 'https://www.casadellibro.com/libro-baldur-s-gate-3-astarion/9788445022979/18585912',
          },
        ],
      },
      {
        section: 'novelas',
        item: 'dragons-of-autumn-twilight',
        title: 'El retorno de los dragones',
        original: 'Dragons of Autumn Twilight',
        href: '/novela/dragons-of-autumn-twilight',
        image: '/images/novels/dragons-of-autumn-twilight/9788445014585.webp',
        budget: 'menos-25',
        text: 'El primer tomo de las Crónicas de la Dragonlance, de Weis y Hickman: la novela con la que empezó todo para muchos lectores de fantasía.',
        links: [
          {
            store: 'casa_del_libro',
            url: 'https://www.casadellibro.com/libro-cts-cronicas-de-la-dragonlance-n-01-el-retorno-de-los-dragones/9788445014585/13658324',
          },
        ],
      },
      {
        section: 'novelas',
        item: 'homeland',
        title: 'La morada',
        original: 'Homeland',
        href: '/novela/homeland',
        image: '/images/novels/homeland/9788445014592.webp',
        budget: 'menos-25',
        text: 'El origen de Drizzt Do’Urden, de R. A. Salvatore, y la mejor entrada a la saga del elfo oscuro.',
        links: [
          {
            store: 'casa_del_libro',
            url: 'https://www.casadellibro.com/libro-cts-elfo-oscuro-la-morada-n-01/9788445014592/13658325',
          },
        ],
      },
      {
        section: 'novelas',
        item: 'dragons-of-deceit',
        title: 'Hija del Destino',
        original: 'Dragons of Deceit',
        href: '/novela/dragons-of-deceit',
        image: '/images/novels/dragons-of-deceit/9788445014653.webp',
        budget: 'menos-25',
        text: 'Primer tomo de Destinos, la trilogía con la que Weis y Hickman volvieron a la Dragonlance. Para quien ya leyó las Crónicas.',
        links: [
          {
            store: 'casa_del_libro',
            url: 'https://www.casadellibro.com/libro-destinos-n-01-03-hija-del-destino/9788445014653/13525935',
          },
        ],
      },
    ],
  },
]
