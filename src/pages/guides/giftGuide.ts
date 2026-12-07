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
        image: '/images/products/2024/hotb/pub1_img0.jpg',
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
        image: '/images/products/2014/dosi/pub1_img0.jpg',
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
        image: '/images/products/2014/dip/pub1_img0.jpg',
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
        image: '/images/products/2024/mm/pub2_img0.jpg',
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
        image: '/images/products/2024/rthw/pub2_img0.jpg',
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
        image: '/images/products/2024/fraif/pub2_img0.jpg',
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
        image: '/images/products/2014/cos/pub2_img0.jpg',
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
        image: '/images/products/2014/kftgv/pub1_img0.jpg',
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
        image: '/images/products/2014/wbtw/pub1_img0.jpg',
        budget: '25-50',
        text: 'Una aventura de hadas que empieza en una feria ambulante y se puede terminar sin combatir. Muy adecuada para grupos jóvenes o que prefieren hablar a luchar.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/14245-dungeons-and-dragons-las-tierras-mas-alla-de-brujaluz-9780786968909.html',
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
        image: '/images/products/2024/frhof/pub2_img0.jpg',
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
        image: '/images/products/2014/ftd/pub1_img0.jpg',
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
        image: '/images/products/2014/ts/pub0_img0.jpg',
        budget: 'menos-25',
        text: 'Fichas de cartón para seguir conjuros, rasgos y estados de una clase concreta. Un detalle barato si sabes qué personaje lleva. Quedan bárbaro, brujo, explorador, hechicero y monje.',
        links: [
          {
            store: 'juegos_mesa_redonda',
            url: 'https://juegosdelamesaredonda.com/11278-dungeons-and-dragons-set-de-marcadores-del-barbaro-8435407633834.html',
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
      'Para jugar a D&D en una tarde, sin preparar nada y sin Dungeon Master. Los de Horrified están en castellano; el resto, en inglés.',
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
