export interface BlogLink {
  label: string
  href: string
}

export interface BlogSection {
  heading?: string
  paragraphs: string[]
  subsections?: { heading: string; paragraphs: string[] }[]
  links?: BlogLink[]
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  heroImage: string
  author: string
  date: string
  updatedDate?: string
  displayDate: string
  readTime: string
  content: BlogSection[]
  metaTitle: string
  metaDescription: string
  keywords: string[]
  source?: {
    title: string
    name: string | null
    url: string
  }
}

export const blogPosts: BlogPost[] = [
  {
    slug: "villa-de-leyva-guia-desde-bogota",
    title: "Villa de Leyva: guía para visitar el pueblo colonial más bonito de Colombia desde Bogotá",
    excerpt:
      "Una de las plazas empedradas más grandes de América, casas coloniales blancas, fósiles y paisajes de Boyacá. Todo lo que necesitas para visitar Villa de Leyva desde Bogotá.",
    category: "Alrededores",
    heroImage: "/images/blog/villa-de-leyva.png",
    author: "Equipo BogotourVIP",
    date: "2026-12-08",
    displayDate: "8 de diciembre de 2026",
    readTime: "8 min",
    content: [
      {
        paragraphs: [
          "Villa de Leyva es uno de los pueblos coloniales mejor conservados de Colombia y una de las escapadas favoritas desde Bogotá. Fundado en 1572 en el departamento de Boyacá, conserva calles empedradas, casas blancas con balcones de madera y una enorme plaza principal rodeada de montañas. Es un destino ideal para pasar un día completo o quedarse una noche y recorrer con calma sus alrededores.",
        ],
      },
      {
        heading: "Cómo llegar a Villa de Leyva desde Bogotá",
        paragraphs: [
          "Villa de Leyva está a unos 170 kilómetros al norte de Bogotá. El trayecto por carretera suele tomar entre tres y cuatro horas, según el tráfico a la salida de la ciudad y la ruta que se elija. En bus normalmente hay que hacer transbordo en Tunja, lo que alarga el viaje.",
          "Con transporte privado sales directamente desde tu hotel o el Aeropuerto El Dorado, sin transbordos, y puedes hacer paradas en el camino. Es la forma más cómoda de aprovechar el día, sobre todo si quieres combinar varios puntos de interés.",
        ],
      },
      {
        heading: "La Plaza Mayor y el centro histórico",
        paragraphs: [
          "La Plaza Mayor es el corazón del pueblo y una de las plazas empedradas más grandes del continente. A su alrededor están la iglesia parroquial y varias casonas coloniales que hoy funcionan como restaurantes, cafés y tiendas. Es el mejor lugar para empezar el recorrido y tomar fotos, especialmente en la mañana o al atardecer.",
          "Desde la plaza puedes caminar por las calles del centro histórico, visitar casas museo, el Convento del Santo Ecce Homo en los alrededores y talleres de artesanías en lana, cerámica y tejidos típicos de Boyacá.",
        ],
      },
      {
        heading: "Qué ver en los alrededores",
        paragraphs: [
          "La región de Villa de Leyva fue un antiguo fondo marino, por eso es famosa por sus fósiles. En el Museo El Fósil se exhibe el fósil de un kronosaurio, un reptil marino prehistórico encontrado en la zona. Cerca también está el Parque Arqueológico de Monquirá, conocido como El Infiernito, con monolitos de origen muisca.",
          "Otros lugares populares son la Casa Terracota, una casa construida casi por completo en barro cocido, los Pozos Azules y los viñedos de la zona. Estos puntos están dispersos, así que tener un vehículo a disposición facilita mucho la visita.",
        ],
      },
      {
        heading: "Paradas en el camino: Puente de Boyacá y Ráquira",
        paragraphs: [
          "En la ruta desde Bogotá se puede parar en el Puente de Boyacá, escenario de la batalla de 1819 que selló la independencia de Colombia. Es una parada corta y cargada de historia.",
          "Muy cerca de Villa de Leyva está Ráquira, el pueblo de las artesanías, con fachadas de colores y tiendas de cerámica y tejidos. Es un buen complemento si te quedas una noche o si quieres llevar recuerdos auténticos de Boyacá.",
        ],
      },
      {
        heading: "¿Un día o pasar la noche?",
        paragraphs: [
          "Es posible visitar Villa de Leyva en un día desde Bogotá, saliendo temprano y regresando en la noche. Sin embargo, por la distancia, muchos viajeros prefieren quedarse una noche para recorrer los alrededores sin afán y disfrutar del ambiente del pueblo al anochecer.",
          "Lleva ropa por capas: los días suelen ser soleados y las noches frescas. Usa zapatos cómodos para el empedrado y bloqueador solar. Los fines de semana y festivos hay más visitantes, así que conviene reservar alojamiento y salir temprano.",
        ],
      },
      {
        heading: "Villa de Leyva con BogotourVIP",
        paragraphs: [
          "En BogotourVIP organizamos el tour a Villa de Leyva con transporte privado desde Bogotá, conductor profesional y guía bilingüe en español e inglés. Te recogemos en tu hotel o en el Aeropuerto El Dorado y armamos la ruta a tu medida, con paradas en el Puente de Boyacá, Ráquira o los sitios que más te interesen.",
          "Podemos planear el viaje en un día o con noche en el pueblo. Escríbenos por WhatsApp y te ayudamos a diseñar tu recorrido por Bogotá y sus alrededores.",
        ],
      },
    ],
    metaTitle: "Villa de Leyva desde Bogotá | Guía y tour privado con guía bilingüe",
    metaDescription:
      "Guía para visitar Villa de Leyva desde Bogotá: cómo llegar, qué ver, Plaza Mayor, fósiles, Ráquira y tour privado con transporte y guía bilingüe.",
    keywords: [
      "villa de leyva",
      "villa de leyva desde bogotá",
      "tour villa de leyva",
      "qué hacer en villa de leyva",
      "cómo llegar a villa de leyva",
      "pueblos cerca de bogotá",
      "turismo alrededores de bogotá",
    ],
  },
  {
    slug: "laguna-de-guatavita-guia-desde-bogota",
    title: "Laguna de Guatavita: guía para visitar la laguna de El Dorado desde Bogotá",
    excerpt:
      "La laguna sagrada de los muiscas, la leyenda de El Dorado y un pueblo blanco junto al embalse de Tominé. Todo lo que necesitas para visitar Guatavita en un día.",
    category: "Alrededores",
    heroImage: "/images/blog/laguna-de-guatavita.png",
    author: "Equipo BogotourVIP",
    date: "2026-12-08",
    displayDate: "8 de diciembre de 2026",
    readTime: "7 min",
    content: [
      {
        paragraphs: [
          "Pocos lugares cerca de Bogotá tienen tanta historia como la Laguna de Guatavita. Este lago casi perfectamente circular, rodeado de montañas y vegetación de páramo, fue un sitio sagrado para el pueblo muisca y es el origen de una de las leyendas más famosas de América: El Dorado. A poco más de una hora de la capital, Guatavita combina naturaleza, cultura y paisajes andinos en una de las mejores excursiones de un día desde Bogotá.",
        ],
      },
      {
        heading: "La leyenda de El Dorado",
        paragraphs: [
          "Según los relatos de la época, cuando un nuevo cacique asumía el poder, era cubierto de polvo de oro y navegaba en una balsa hasta el centro de la laguna. Allí ofrecía oro y esmeraldas a los dioses mientras su pueblo observaba desde las orillas. Esta ceremonia dio origen al mito de El Dorado, que llevó a exploradores europeos a buscar durante siglos una ciudad hecha de oro.",
          "La laguna sufrió varios intentos de desagüe para recuperar los tesoros sumergidos, y en la orilla todavía se aprecia la huella de uno de ellos. Hoy es un área protegida y un símbolo de la cultura muisca. Para completar la historia, te recomendamos visitar también el Museo del Oro en Bogotá, donde se exhiben piezas de orfebrería de esta cultura.",
        ],
      },
      {
        heading: "Cómo llegar a Guatavita desde Bogotá",
        paragraphs: [
          "La laguna está al nororiente de Bogotá, en el municipio de Sesquilé, y el trayecto por carretera toma alrededor de una hora y media según el tráfico. Hay buses intermunicipales hacia Guatavita y Sesquilé, pero desde la vía principal todavía quedan varios kilómetros de camino rural hasta la entrada de la reserva.",
          "Por eso el transporte privado es la opción más práctica: te llevamos directamente hasta la entrada de la laguna, te esperamos durante la caminata y luego seguimos hacia el pueblo de Guatavita o hacia otros destinos de la Sabana.",
        ],
      },
      {
        heading: "La caminata a la laguna",
        paragraphs: [
          "La visita se hace por senderos señalizados, con guías locales que explican la historia muisca y la flora del páramo, como los frailejones y los musgos que regulan el agua de la montaña. El recorrido incluye subidas y escaleras hasta los miradores sobre el cráter, desde donde se ve la laguna completa.",
          "Para proteger el ecosistema no está permitido bañarse ni entrar al agua. La laguna está a unos 3.000 metros de altura, así que conviene caminar a un ritmo tranquilo, hidratarse bien y tomar descansos durante las subidas.",
        ],
      },
      {
        heading: "Guatavita pueblo y el embalse de Tominé",
        paragraphs: [
          "Después de la laguna, vale la pena visitar el pueblo de Guatavita. El pueblo original quedó bajo las aguas del embalse de Tominé y fue reconstruido en la segunda mitad del siglo XX con un estilo colonial de casas blancas, tejas rojas y calles empedradas.",
          "Es un lugar tranquilo para caminar, comprar artesanías, almorzar comida típica y disfrutar de las vistas del embalse rodeado de montañas. En Tominé también se practican deportes náuticos como la vela y el kayak.",
        ],
      },
      {
        heading: "Consejos para tu visita",
        paragraphs: [
          "Lleva ropa por capas, chaqueta impermeable y bloqueador solar: en el páramo el clima cambia rápido y el sol es fuerte aunque haga frío. Usa zapatos cómodos con buen agarre, ya que los senderos pueden estar húmedos.",
          "Llega temprano para evitar la lluvia de la tarde y las filas de los fines de semana. Los horarios, días de apertura y tarifas de la reserva pueden cambiar, así que consulta la información oficial antes de viajar o pregúntanos al reservar.",
        ],
      },
      {
        heading: "Guatavita con BogotourVIP",
        paragraphs: [
          "En BogotourVIP organizamos el tour a la Laguna de Guatavita con transporte privado desde Bogotá, conductor profesional y guía bilingüe en español e inglés. Te recogemos en tu hotel o en el Aeropuerto El Dorado y adaptamos el recorrido a tu ritmo.",
          "Guatavita combina muy bien con la Catedral de Sal de Zipaquirá en un mismo día, o con un almuerzo en el pueblo frente al embalse de Tominé. Escríbenos por WhatsApp y te ayudamos a planear tu ruta por Bogotá y sus alrededores.",
        ],
      },
    ],
    metaTitle: "Laguna de Guatavita desde Bogotá | Guía y tour privado a El Dorado",
    metaDescription:
      "Guía para visitar la Laguna de Guatavita desde Bogotá: la leyenda de El Dorado, cómo llegar, la caminata, el pueblo y tour privado con guía bilingüe.",
    keywords: [
      "laguna de guatavita",
      "guatavita",
      "tour laguna de guatavita desde bogotá",
      "cómo llegar a la laguna de guatavita",
      "leyenda de el dorado",
      "embalse de tominé",
      "turismo alrededores de bogotá",
    ],
  },
  {
    slug: "zipaquira-catedral-de-sal-guia-desde-bogota",
    title: "Zipaquirá y la Catedral de Sal: guía completa para visitarla desde Bogotá",
    excerpt:
      "Un templo tallado bajo tierra, un pueblo colonial y la ruta más clásica de la Sabana de Bogotá. Todo lo que necesitas saber para visitar Zipaquirá en un día.",
    category: "Alrededores",
    heroImage: "/images/blog/catedral-de-sal-zipaquira.png",
    author: "Equipo BogotourVIP",
    date: "2026-12-02",
    displayDate: "2 de diciembre de 2026",
    readTime: "7 min",
    content: [
      {
        paragraphs: [
          "Si hay una excursión que define el turismo en los alrededores de Bogotá, es Zipaquirá. A unos 50 kilómetros al norte de la capital, este municipio de la Sabana guarda una de las obras más sorprendentes de Colombia: la Catedral de Sal, un templo construido dentro de una mina de sal a cerca de 180 metros bajo tierra. Sumado a su centro histórico colonial, Zipaquirá es la escapada perfecta para un día desde Bogotá.",
        ],
      },
      {
        heading: "Cómo llegar a Zipaquirá desde Bogotá",
        paragraphs: [
          "El trayecto por carretera toma entre una y una hora y media, según el tráfico de salida por el norte de la ciudad. Existen buses intermunicipales desde el Portal Norte y, los fines de semana, el Tren Turístico de la Sabana, una opción pintoresca pero con horarios fijos.",
          "La forma más cómoda es el transporte privado: te recogen en tu hotel o apartamento, evitas transbordos y puedes combinar Zipaquirá con otros destinos de la Sabana el mismo día, como el Parque Jaime Duque o la Laguna de Guatavita.",
        ],
      },
      {
        heading: "La Catedral de Sal, la primera maravilla de Colombia",
        paragraphs: [
          "La actual Catedral de Sal fue inaugurada en 1995 en el interior de las antiguas galerías de explotación de la mina. El recorrido empieza con un Vía Crucis de 14 estaciones, cada una con una cruz tallada en la roca salina e iluminada con luces de colores que crean una atmósfera única.",
          "Al final del descenso aparece la nave principal, con una enorme cruz tallada en la pared de sal y un espacio que impresiona por su escala. Además del templo, el complejo incluye un espejo de agua, un museo de la minería, un espectáculo de luces y una galería comercial con artesanías y esculturas en sal.",
        ],
      },
      {
        heading: "Qué ver en el pueblo de Zipaquirá",
        paragraphs: [
          "Después de la mina, vale la pena caminar por el centro histórico. La Plaza de los Comuneros, rodeada de casas coloniales con balcones de madera, está presidida por la Catedral Diocesana, una imponente iglesia de piedra. Las calles cercanas tienen cafés, panaderías y restaurantes de comida típica.",
          "Zipaquirá también es parada obligada para los admiradores de Gabriel García Márquez: el Nobel colombiano estudió el bachillerato en el Liceo Nacional de esta ciudad, una etapa que recordó con cariño en sus memorias.",
        ],
      },
      {
        heading: "Consejos para tu visita",
        paragraphs: [
          "Lleva una chaqueta: dentro de la mina la temperatura es fresca y constante, y en la Sabana el clima cambia rápido. Usa zapatos cómodos, porque el recorrido implica caminar por túneles con algunas pendientes.",
          "Llega temprano, sobre todo los fines de semana y festivos, cuando la afluencia de visitantes es mayor. Reserva al menos tres horas para la Catedral de Sal y una o dos para el pueblo y el almuerzo. Consulta los horarios y tarifas vigentes en el sitio oficial antes de viajar.",
        ],
      },
      {
        heading: "Zipaquirá con BogotourVIP",
        paragraphs: [
          "En BogotourVIP organizamos el tour a la Catedral de Sal de Zipaquirá con transporte privado desde Bogotá, conductor profesional y guía bilingüe en español e inglés. Te recogemos en tu hotel o en el Aeropuerto El Dorado, te esperamos durante la visita y ajustamos el recorrido a tu ritmo.",
          "Si quieres aprovechar el día al máximo, podemos combinar Zipaquirá con Guatavita, el Parque Jaime Duque o un almuerzo típico en la Sabana. Escríbenos por WhatsApp y te ayudamos a planear tu ruta por Bogotá y sus alrededores.",
        ],
      },
    ],
    metaTitle: "Zipaquirá y la Catedral de Sal desde Bogotá | Guía y tour privado",
    metaDescription:
      "Guía para visitar Zipaquirá y la Catedral de Sal desde Bogotá: cómo llegar, qué ver en el pueblo, consejos y tour privado con transporte y guía bilingüe.",
    keywords: [
      "zipaquirá",
      "catedral de sal zipaquirá",
      "tour catedral de sal desde bogotá",
      "cómo llegar a zipaquirá desde bogotá",
      "qué hacer en zipaquirá",
      "turismo alrededores de bogotá",
    ],
  },
  {
    slug: "que-ver-en-bogota-lugares-imprescindibles",
    title: "10 lugares imprescindibles que ver en Bogotá",
    excerpt:
      "Desde el centro histórico de La Candelaria hasta las vistas de Monserrate, esta es la guía definitiva de los lugares que no puedes perderte en la capital colombiana.",
    category: "Destinos",
    heroImage: "/images/blog/lugares-imprescindibles-bogota.png",
    author: "Equipo BogotourVIP",
    date: "2026-01-10",
    displayDate: "10 de enero de 2026",
    readTime: "7 min",
    content: [
      {
        paragraphs: [
          "Bogotá es una ciudad que se disfruta despacio. A 2.640 metros de altura, la capital de Colombia mezcla arquitectura colonial, museos de talla mundial, montañas verdes y una escena gastronómica que sorprende a todo el que la visita. Si es tu primera vez, esta lista te ayudará a organizar tu recorrido por los diez lugares que definen la experiencia bogotana.",
        ],
      },
      {
        heading: "1. La Candelaria, el corazón histórico",
        paragraphs: [
          "El barrio de La Candelaria es el punto de partida obligatorio. Sus calles empedradas, casas coloniales de colores y muros pintados con arte urbano cuentan la historia de la ciudad desde su fundación en 1538. Piérdete por sus callejones, entra a un café tradicional y déjate sorprender por cada esquina.",
        ],
      },
      {
        heading: "2. El Cerro de Monserrate",
        paragraphs: [
          "Ninguna visita a Bogotá está completa sin subir a Monserrate. A 3.152 metros de altura, este santuario ofrece la vista panorámica más impresionante de la ciudad. Puedes subir en teleférico, funicular o caminando, y arriba encontrarás restaurantes típicos y jardines para disfrutar del atardecer.",
        ],
      },
      {
        heading: "3. El Museo del Oro",
        paragraphs: [
          "Con más de 34.000 piezas de orfebrería prehispánica, el Museo del Oro es uno de los más importantes del mundo en su categoría. Es una parada imprescindible para entender las culturas indígenas que habitaron Colombia mucho antes de la llegada de los españoles.",
        ],
      },
      {
        heading: "4. La Plaza de Bolívar",
        paragraphs: [
          "El epicentro político e histórico del país. Rodeada por la Catedral Primada, el Capitolio Nacional y el Palacio de Justicia, esta plaza es perfecta para comprender la historia de Colombia y tomar fotografías memorables.",
        ],
      },
      {
        heading: "5. Usaquén y su mercado de pulgas",
        paragraphs: [
          "Este antiguo pueblo colonial, hoy integrado a la ciudad, es famoso por su ambiente bohemio, sus restaurantes gourmet y su mercado de pulgas de los domingos. Ideal para una tarde tranquila lejos del bullicio del centro.",
        ],
      },
      {
        heading: "6. El Museo Botero",
        paragraphs: [
          "Ubicado en La Candelaria, alberga obras del maestro Fernando Botero y una colección internacional con piezas de Picasso, Dalí y Monet. La entrada es gratuita y es una joya cultural que muchos turistas pasan por alto.",
        ],
      },
      {
        heading: "7. La Zona T y la Zona Rosa",
        paragraphs: [
          "El corazón del entretenimiento bogotano. Aquí encontrarás los mejores restaurantes, bares, discotecas y centros comerciales. Es el lugar para salir de noche y probar la cocina internacional que convive con los sabores locales.",
        ],
      },
      {
        heading: "8. El Jardín Botánico y el Parque Simón Bolívar",
        paragraphs: [
          "El pulmón verde de la ciudad. El Parque Simón Bolívar es más grande que el Central Park de Nueva York y, junto al Jardín Botánico, ofrece un respiro natural perfecto para caminar, montar bicicleta o hacer un picnic.",
        ],
      },
      {
        heading: "9. El barrio La Macarena",
        paragraphs: [
          "Un rincón artístico y gastronómico lleno de galerías, restaurantes de autor y un ambiente relajado. Es el lugar preferido de los bogotanos que buscan buena comida y arte contemporáneo.",
        ],
      },
      {
        heading: "10. El Mercado de Paloquemao",
        paragraphs: [
          "Para una experiencia auténtica, visita este mercado tradicional donde encontrarás las frutas exóticas, flores y sabores que definen a Colombia. Ir con un guía te permitirá probar frutas que no conocías y entender la cultura local.",
        ],
      },
      {
        heading: "Recorre la ciudad con comodidad",
        paragraphs: [
          "Bogotá es una ciudad grande y el tráfico puede ser intenso. Para aprovechar tu tiempo al máximo, contar con transporte privado marca la diferencia: te movilizas con seguridad entre cada punto, sin esperas ni preocupaciones, y con la flexibilidad de armar tu propio itinerario. En BogotourVIP diseñamos recorridos privados con conductores y guías bilingües para que solo te dediques a disfrutar.",
        ],
      },
    ],
    metaTitle: "10 lugares imprescindibles que ver en Bogotá | Guía de viaje",
    metaDescription:
      "Descubre los 10 lugares imprescindibles de Bogotá: La Candelaria, Monserrate, Museo del Oro, Plaza de Bolívar y más. Guía completa para tu viaje a la capital colombiana.",
    keywords: [
      "que ver en bogotá",
      "lugares turísticos bogotá",
      "qué hacer en bogotá",
      "atracciones bogotá",
      "guía de viaje bogotá",
    ],
  },
  {
    slug: "como-moverse-por-bogota-transporte-turistas",
    title: "Cómo moverse por Bogotá: guía de transporte para turistas",
    excerpt:
      "TransMilenio, taxis, apps y transporte privado. Te explicamos las opciones para moverte por Bogotá de forma segura y eficiente durante tu visita.",
    category: "Consejos de viaje",
    heroImage: "/images/blog/transporte-privado-bogota.png",
    author: "Equipo BogotourVIP",
    date: "2026-01-15",
    displayDate: "15 de enero de 2026",
    readTime: "6 min",
    content: [
      {
        paragraphs: [
          "Moverse por una ciudad de más de ocho millones de habitantes puede parecer intimidante, pero con la información correcta es más sencillo de lo que crees. Aquí te explicamos todas las opciones de transporte en Bogotá y cuándo conviene usar cada una.",
        ],
      },
      {
        heading: "TransMilenio y SITP",
        paragraphs: [
          "El sistema de buses articulados TransMilenio es la columna vertebral del transporte público bogotano. Es económico y cubre gran parte de la ciudad, pero en horas pico va muy lleno y conviene cuidar tus pertenencias. El SITP son los buses azules que complementan las rutas. Para un turista, puede ser útil en trayectos puntuales, aunque requiere conocer bien las rutas.",
        ],
      },
      {
        heading: "Taxis y aplicaciones",
        paragraphs: [
          "Los taxis son abundantes, pero se recomienda pedirlos siempre por aplicación en lugar de tomarlos en la calle, por seguridad. Varias apps de movilidad funcionan en la ciudad y permiten pagar con tarjeta. Ten en cuenta que en horas pico las tarifas suben y los tiempos de espera aumentan.",
        ],
      },
      {
        heading: "La bicicleta",
        paragraphs: [
          "Bogotá es una de las ciudades más amigables con la bicicleta en América Latina, con cientos de kilómetros de ciclorrutas. Los domingos, la Ciclovía cierra las principales avenidas para peatones y ciclistas: una experiencia local imperdible.",
        ],
      },
      {
        heading: "Transporte privado: la opción más cómoda para el turista",
        paragraphs: [
          "Si valoras tu tiempo, tu comodidad y tu seguridad, el transporte privado es la mejor alternativa para recorrer Bogotá. A diferencia del transporte público, no dependes de rutas ni horarios, evitas las esperas y viajas con un conductor que conoce la ciudad.",
          "Para traslados desde el aeropuerto, recorridos turísticos o excursiones a los alrededores, un servicio privado te recoge en tu hotel, te espera en cada parada y te lleva directamente a tu destino. Es especialmente recomendable si viajas en familia, con equipaje o con un itinerario ajustado.",
          "En BogotourVIP ofrecemos transporte especial y privado con conductores profesionales, vehículos cómodos y monitoreo de vuelos para los traslados al Aeropuerto El Dorado. Así conviertes cada desplazamiento en parte de la experiencia y no en una preocupación.",
        ],
      },
      {
        heading: "Consejos finales",
        paragraphs: [
          "Ten siempre a mano la dirección de tu hotel escrita, evita mostrar objetos de valor en el transporte público y planifica tus trayectos considerando el tráfico, especialmente entre las 6 y 9 de la mañana y las 5 y 8 de la noche. Con un poco de planificación, moverte por Bogotá será parte del disfrute de tu viaje.",
        ],
      },
    ],
    metaTitle: "Cómo moverse por Bogotá: guía de transporte para turistas",
    metaDescription:
      "Guía completa de transporte en Bogotá: TransMilenio, taxis, apps, bicicleta y transporte privado. Aprende a moverte seguro y cómodo durante tu visita.",
    keywords: [
      "transporte en bogotá",
      "cómo moverse en bogotá",
      "transporte privado bogotá",
      "taxis bogotá",
      "transmilenio turistas",
    ],
  },
  {
    slug: "mejores-excursiones-de-un-dia-desde-bogota",
    title: "Excursiones desde Bogotá: las mejores escapadas de un día",
    excerpt:
      "Catedral de Sal de Zipaquirá, Laguna de Guatavita, Villa de Leyva, Parque Jaime Duque y más: guía de las mejores excursiones desde Bogotá, cuánto duran y cómo organizarlas con transporte privado.",
    category: "Alrededores",
    heroImage: "/images/blog/excursiones-un-dia-bogota.png",
    author: "Equipo BogotourVIP",
    date: "2026-01-20",
    updatedDate: "2026-12-19",
    displayDate: "20 de enero de 2026 · actualizado el 19 de diciembre de 2026",
    readTime: "9 min",
    content: [
      {
        paragraphs: [
          "Una de las grandes ventajas de Bogotá es su ubicación: en pocas horas puedes pasar de la gran ciudad a pueblos coloniales, lagunas sagradas y maravillas subterráneas. En esta guía reunimos las mejores excursiones desde Bogotá, con la duración aproximada de cada una y consejos para elegir la que mejor encaja en tu viaje.",
        ],
      },
      {
        heading: "Catedral de Sal de Zipaquirá: la excursión más popular",
        paragraphs: [
          "A menos de una hora de Bogotá, la Catedral de Sal es considerada la primera maravilla de Colombia. Se trata de un templo tallado a 180 metros bajo tierra dentro de una mina de sal, con un Vía Crucis iluminado y una nave central que deja sin palabras. El pueblo de Zipaquirá, de arquitectura colonial, complementa perfectamente la visita.",
          "Nuestro tour a Zipaquirá es de medio día (5-6 horas), así que encaja bien si solo tienes una mañana o una tarde libre.",
        ],
        links: [
          { label: "Tour Catedral de Sal de Zipaquirá", href: "/tours/catedral-de-sal-zipaquira" },
          { label: "Guía de Zipaquirá", href: "/blog/zipaquira-catedral-de-sal-guia-desde-bogota" },
        ],
      },
      {
        heading: "Laguna de Guatavita: naturaleza y la leyenda de El Dorado",
        paragraphs: [
          "Esta laguna sagrada de los Muiscas es el origen de la leyenda de El Dorado. Rodeada de paisajes andinos, se recorre por un sendero ecológico guiado que te lleva hasta su mirador. Es una escapada ideal para conectar con la naturaleza y la historia ancestral de Colombia.",
          "El tour a la Laguna de Guatavita es de día completo (6-7 horas).",
        ],
        links: [
          { label: "Tour Laguna de Guatavita", href: "/tours/laguna-de-guatavita" },
          { label: "Guía de Guatavita", href: "/blog/laguna-de-guatavita-guia-desde-bogota" },
        ],
      },
      {
        heading: "Villa de Leyva: el pueblo colonial más famoso",
        paragraphs: [
          "Uno de los pueblos más hermosos de Colombia, con una de las plazas empedradas más grandes de América y casas coloniales blancas intactas. Aunque está a unas tres horas de Bogotá, su encanto justifica el viaje. En sus alrededores hay viñedos, fósiles y desiertos que sorprenden a todos.",
          "Por la distancia, es una excursión de día completo: conviene salir temprano para disfrutar el pueblo sin prisa.",
        ],
        links: [
          { label: "Tour Villa de Leyva", href: "/tours/villa-de-leyva" },
          { label: "Guía de Villa de Leyva", href: "/blog/villa-de-leyva-guia-desde-bogota" },
        ],
      },
      {
        heading: "Parque Jaime Duque: un plan en familia",
        paragraphs: [
          "Si viajas con niños o buscas un plan más relajado, el Parque Jaime Duque combina atracciones, zonas verdes y espacios temáticos. Es una excursión de día completo desde Bogotá.",
        ],
        links: [{ label: "Tour Parque Jaime Duque", href: "/tours/parque-jaime-duque" }],
      },
      {
        heading: "Guatavita pueblo y el embalse de Tominé",
        paragraphs: [
          "El pueblo de Guatavita, reconstruido en estilo colonial, se asoma sobre el embalse de Tominé. Es un lugar tranquilo, perfecto para caminar, comprar artesanías y disfrutar de vistas espectaculares del agua rodeada de montañas.",
        ],
      },
      {
        heading: "Suesca y sus rocas",
        paragraphs: [
          "Para los amantes de la aventura, Suesca es la meca de la escalada en roca en Colombia. Además ofrece senderismo, ciclismo y deportes de río en un entorno natural impresionante, a poco más de una hora de la ciudad.",
        ],
      },
      {
        heading: "¿Qué excursión desde Bogotá elegir?",
        paragraphs: ["La mejor opción depende del tiempo que tengas y del tipo de experiencia que buscas."],
        subsections: [
          {
            heading: "Si tienes medio día",
            paragraphs: [
              "Zipaquirá es la excursión más corta fuera de la ciudad. Si prefieres no salir de Bogotá, puedes combinar Monserrate y La Candelaria.",
            ],
          },
          {
            heading: "Si tienes un día completo",
            paragraphs: [
              "Guatavita y Villa de Leyva son excursiones de día completo. Villa de Leyva queda más lejos, así que es ideal si quieres dedicar el día entero a un solo destino.",
            ],
          },
          {
            heading: "Si viajas en familia",
            paragraphs: ["El Parque Jaime Duque es el plan más pensado para niños y grupos familiares."],
          },
        ],
        links: [
          { label: "Tour Monserrate", href: "/tours/monserrate" },
          { label: "Tour La Candelaria", href: "/tours/la-candelaria" },
          { label: "Ver todos los tours", href: "/tours" },
        ],
      },
      {
        heading: "Cómo aprovechar al máximo tu excursión",
        paragraphs: [
          "El principal reto de estas escapadas es el transporte. El transporte público hacia los alrededores es limitado, lento y complica combinar varios destinos en un mismo día. Por eso, la mayoría de viajeros elige un servicio privado.",
          "Con transporte especial y privado partes directamente desde tu hotel, viajas cómodo entre montañas, decides cuánto tiempo pasar en cada lugar y regresas sin depender de horarios. En BogotourVIP organizamos estas excursiones con guías bilingües y conductores expertos en las rutas, para que tu escapada sea segura y sin estrés de principio a fin.",
          "Escríbenos por WhatsApp con la fecha, el número de personas y el destino que te interesa, y te enviamos una cotización.",
        ],
      },
    ],
    metaTitle: "Excursiones desde Bogotá: mejores escapadas de un día",
    metaDescription:
      "Excursiones desde Bogotá de un día: Catedral de Sal de Zipaquirá, Laguna de Guatavita, Villa de Leyva y Parque Jaime Duque. Duración, consejos y transporte privado.",
    keywords: [
      "excursiones desde bogotá",
      "que hacer cerca de bogotá",
      "catedral de sal zipaquirá",
      "villa de leyva desde bogotá",
      "tours de un día bogotá",
    ],
  },
  {
    slug: "guia-la-candelaria-centro-historico-bogota",
    title: "Qué hacer en La Candelaria: guía del centro histórico de Bogotá",
    excerpt:
      "Museos, arte callejero, cafés y leyendas coloniales. Recorre el barrio más emblemático de Bogotá con esta guía detallada.",
    category: "Destinos",
    heroImage: "/images/blog/la-candelaria-bogota.png",
    author: "Equipo BogotourVIP",
    date: "2026-01-25",
    displayDate: "25 de enero de 2026",
    readTime: "6 min",
    content: [
      {
        paragraphs: [
          "La Candelaria es el barrio donde nació Bogotá y sigue siendo su alma cultural. Caminar por sus calles es como recorrer un museo al aire libre donde conviven la historia colonial, el arte urbano contemporáneo y la vida universitaria. Esta guía te ayudará a descubrir lo mejor del centro histórico.",
        ],
      },
      {
        heading: "El Chorro de Quevedo",
        paragraphs: [
          "Según la tradición, aquí se fundó la ciudad en 1538. Hoy es una pequeña plaza rodeada de cafés, artistas y cuenteros que mantienen viva la tradición oral bogotana. Al atardecer se llena de estudiantes y viajeros: el ambiente es único.",
        ],
      },
      {
        heading: "El arte callejero",
        paragraphs: [
          "Bogotá tiene una de las escenas de grafiti más respetadas del mundo, y La Candelaria es su epicentro. Los murales cuentan historias sociales, políticas y culturales del país. Un graffiti tour guiado te permite entender el significado detrás de cada obra y conocer a los artistas que las crearon.",
        ],
      },
      {
        heading: "Museos para todos los gustos",
        paragraphs: [
          "En pocas cuadras encontrarás el Museo del Oro, el Museo Botero, la Casa de la Moneda y el Museo de Arte del Banco de la República. Muchos tienen entrada gratuita y ofrecen un panorama completo del arte y la historia de Colombia.",
        ],
      },
      {
        heading: "Cafés y gastronomía",
        paragraphs: [
          "El barrio está lleno de cafés tradicionales donde probar un buen café colombiano y platos típicos como el ajiaco santafereño. Es el lugar perfecto para hacer una pausa entre museo y museo.",
        ],
      },
      {
        heading: "Consejos para tu visita",
        paragraphs: [
          "La Candelaria se recorre a pie, pero llegar hasta allí desde otras zonas de la ciudad puede tomar tiempo por el tráfico. Un traslado privado hasta el centro histórico te ahorra complicaciones y te permite comenzar el recorrido con energía.",
          "Si quieres aprovechar al máximo el día, en BogotourVIP combinamos el transporte privado con un guía experto que te acompaña por el barrio, te cuenta las historias que no salen en las guías y coordina las entradas a los museos. Así vives La Candelaria con seguridad y sin perderte nada.",
        ],
      },
    ],
    metaTitle: "Qué hacer en La Candelaria: guía del centro histórico de Bogotá",
    metaDescription:
      "Guía completa de La Candelaria en Bogotá: Chorro de Quevedo, arte callejero, museos, cafés y consejos. Descubre el centro histórico con un tour privado.",
    keywords: [
      "que hacer en la candelaria",
      "centro histórico bogotá",
      "graffiti tour bogota",
      "la candelaria bogotá",
      "museos bogotá",
    ],
  },
  {
    slug: "consejos-clima-altura-seguridad-viajar-bogota",
    title: "Clima, altura y seguridad: consejos para viajar a Bogotá",
    excerpt:
      "Todo lo que necesitas saber antes de viajar a Bogotá: cómo vestirte, cómo adaptarte a la altura y cómo moverte con seguridad por la ciudad.",
    category: "Consejos de viaje",
    heroImage: "/images/blog/clima-altura-bogota.png",
    author: "Equipo BogotourVIP",
    date: "2026-02-01",
    displayDate: "1 de febrero de 2026",
    readTime: "5 min",
    content: [
      {
        paragraphs: [
          "Bogotá es una ciudad fascinante, pero su altura y su clima particular pueden tomar por sorpresa a quien no viene preparado. Estos consejos prácticos te ayudarán a disfrutar tu viaje sin contratiempos.",
        ],
      },
      {
        heading: "El clima: prepárate para las cuatro estaciones en un día",
        paragraphs: [
          "A 2.640 metros de altura, Bogotá tiene un clima fresco durante todo el año, con temperaturas que van de los 7 a los 19 grados. Puede amanecer soleado, llover a media tarde y refrescar por la noche. La clave es vestirse en capas: lleva siempre una chaqueta, un paraguas pequeño y zapatos cómodos para caminar.",
        ],
      },
      {
        heading: "La altura: tómatelo con calma",
        paragraphs: [
          "El primer día puedes sentir el efecto de la altitud: cansancio, dolor de cabeza leve o dificultad para respirar al subir escaleras. Es normal. Bebe mucha agua, evita el exceso de alcohol las primeras horas, come ligero y no te exijas demasiado el primer día. El cuerpo se adapta rápido.",
        ],
      },
      {
        heading: "Seguridad: sentido común ante todo",
        paragraphs: [
          "Como en cualquier gran ciudad, conviene tomar precauciones. Evita mostrar objetos de valor, no lleves grandes cantidades de efectivo y prefiere moverte en transporte confiable, sobre todo de noche. Infórmate sobre las zonas recomendadas para turistas y confía en tu instinto.",
        ],
      },
      {
        heading: "Moverte con tranquilidad",
        paragraphs: [
          "Una de las mejores formas de viajar seguro es contar con transporte privado, especialmente al llegar al aeropuerto o al desplazarte de noche. Con un conductor profesional evitas riesgos, no dependes de encontrar transporte en la calle y viajas con la confianza de estar en buenas manos.",
          "En BogotourVIP ofrecemos traslados y recorridos con conductores de confianza y vehículos cómodos, para que tu única preocupación sea disfrutar de la ciudad. Es la manera más tranquila de conocer Bogotá, sobre todo si es tu primera visita.",
        ],
      },
    ],
    metaTitle: "Clima, altura y seguridad: consejos para viajar a Bogotá",
    metaDescription:
      "Consejos esenciales para viajar a Bogotá: cómo enfrentar el clima, adaptarte a la altura y moverte con seguridad. Guía práctica para tu primer viaje.",
    keywords: [
      "consejos viajar a bogotá",
      "clima bogotá",
      "altura bogotá",
      "seguridad bogotá turistas",
      "qué llevar a bogotá",
    ],
  },
  {
    slug: "guia-gastronomica-que-comer-en-bogota",
    title: "Guía gastronómica: qué comer en Bogotá",
    excerpt:
      "Ajiaco, tamal, changua y frutas exóticas. Un recorrido por los sabores tradicionales de Bogotá y los mejores lugares para probarlos.",
    category: "Gastronomía",
    heroImage: "/images/blog/gastronomia-bogota.png",
    author: "Equipo BogotourVIP",
    date: "2026-02-06",
    displayDate: "6 de febrero de 2026",
    readTime: "6 min",
    content: [
      {
        paragraphs: [
          "La gastronomía bogotana es un reflejo de la diversidad de Colombia: platos de raíces indígenas y coloniales, ingredientes de tierra fría y una increíble variedad de frutas que no encontrarás en ningún otro lugar. Esta guía te lleva por los sabores que tienes que probar.",
        ],
      },
      {
        heading: "El ajiaco santafereño",
        paragraphs: [
          "El plato insignia de Bogotá. Una sopa espesa de tres tipos de papa, pollo, mazorca y guascas (una hierba local), servida con crema, alcaparras y aguacate. Reconfortante y perfecta para el clima fresco de la ciudad.",
        ],
      },
      {
        heading: "El tamal y la changua",
        paragraphs: [
          "El tamal tolimense envuelto en hoja de plátano es un clásico del desayuno de fin de semana. La changua, una sopa de leche con huevo y cilantro, es el desayuno tradicional de la sabana que despierta a los bogotanos desde hace generaciones.",
        ],
      },
      {
        heading: "Las frutas exóticas",
        paragraphs: [
          "Colombia es un paraíso de frutas. En los mercados como Paloquemao podrás probar lulo, guanábana, curuba, feijoa, mangostino y granadilla, entre muchas otras. Un recorrido guiado por el mercado es una experiencia sensorial imperdible.",
        ],
      },
      {
        heading: "El café colombiano",
        paragraphs: [
          "No puedes irte sin probar un buen café. Bogotá tiene una escena de cafés de especialidad en pleno auge, donde baristas expertos preparan granos de las mejores regiones del país. Muchos ofrecen catas para entender todo el proceso.",
        ],
      },
      {
        heading: "Un tour gastronómico a tu medida",
        paragraphs: [
          "Los mejores sabores de Bogotá están repartidos por distintos barrios, desde La Candelaria hasta Usaquén y La Macarena. Recorrerlos en transporte público toma tiempo y resta espontaneidad a la experiencia.",
          "Con un recorrido privado puedes diseñar tu propia ruta gastronómica, moverte cómodamente entre mercados, restaurantes y cafés, y aprovechar cada parada sin preocuparte por el traslado. En BogotourVIP creamos experiencias personalizadas con transporte y guía para que descubras la Bogotá más sabrosa a tu ritmo.",
        ],
      },
    ],
    metaTitle: "Guía gastronómica: qué comer en Bogotá | Sabores típicos",
    metaDescription:
      "Descubre qué comer en Bogotá: ajiaco, tamal, changua, frutas exóticas y café de especialidad. Guía gastronómica de los sabores típicos de la capital colombiana.",
    keywords: [
      "que comer en bogotá",
      "comida típica bogotá",
      "gastronomía bogotá",
      "ajiaco santafereño",
      "tour gastronómico bogotá",
    ],
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}
