import type { City, Country } from "@/lib/types";

/**
 * Static destinations content, adapted from https://keys4travels.com/.
 * Edit copy directly here — no CMS o base de datos.
 *
 * Fotos: cada array `images` apunta a archivos que YA existen en
 * `public/images/<carpeta>/`. La primera foto del array es la que se usa
 * como banner/portada. Para agregar más fotos después, basta con soltar el
 * archivo en esa carpeta y añadir su ruta al array.
 */
export const cities: City[] = [
  {
    id: "madrid",
    slug: "madrid",
    name: "Madrid",
    countrySlug: "espana",
    countryName: "España",
    heroText:
      "Madrid: donde un puesto de vigilancia árabe se convirtió en la capital de un imperio.",
    // Texto del documento "Madrid y su Historia" de la clienta. El bloque de
    // experiencias con nombres de negocios (Ruta de los Mercados, talleres,
    // flamenco…) NO va en la app: el documento lo marca como solo informativo.
    body: [
      "Para quienes cruzan el Atlántico desde América, Madrid es la puerta de entrada perfecta al Viejo Mundo: sofisticada, vibrante y con una oferta hotelera que respira historia en cada esquina. Pero antes de caminar por la icónica Gran Vía, vale la pena descubrir cómo esta ciudad pasó de ser un pequeño fortín fronterizo a conquistar el mundo.",
    ],
    sections: [
      {
        title: "De fortaleza musulmana a corte real",
        paragraphs: [
          "A diferencia de otras capitales europeas de origen romano, Madrid nació en el siglo IX como una atalaya militar árabe. El emir Mohamed I ordenó levantar una fortaleza junto al río para proteger Toledo. La llamó **Mayrit** («tierra de aguas abundantes») por sus ricos acuíferos subterráneos.",
          "En 1083, el rey Alfonso VI la incorporó a la Corona de Castilla, transformándola en un cruce de caminos y culturas. Su peso político despertó en 1329, cuando Alfonso XI de Castilla convocó aquí las primeras Cortes, impulsando el comercio y transformando la antigua fortaleza en un verdadero palacio real: el desaparecido Real Alcázar.",
        ],
      },
      {
        title: "1561: el año que lo cambió todo",
        paragraphs: [
          "Si hay una fecha que debes marcar en tu mapa es 1561. Felipe II trasladó la Corte desde Toledo a Madrid por su ubicación estratégica en el centro de la península. De la noche a la mañana, una villa de apenas 10.000 habitantes se convirtió en el epicentro del imperio más poderoso del planeta.",
          "Con la corte llegaron nobles, escribanos y artistas. Entre los siglos XVI y XVII, Madrid se llenó de palacios, conventos majestuosos —como las Descalzas Reales— y callejuelas de capa y espada donde Cervantes y Lope de Vega escribían el Siglo de Oro entre duelos y leyendas que aún susurran la Calle del Codo y la Plaza de la Villa.",
        ],
      },
      {
        title: "Dormir en 400 años de historia",
        paragraphs: [
          "Esa avalancha de viajeros dio origen a la hospitalidad madrileña. A pocos pasos de la Plaza Mayor sigue abierta la **Posada del Peine (1610)**, el hotel más antiguo de España. Debe su nombre a una excentricidad de la época: ofrecer un peine atado con una cuerda en cada habitación para garantizar el aseo de sus huéspedes. Hoy, completamente renovado, es una buena recomendación si buscas dormir literalmente dentro de la historia.",
        ],
      },
      {
        title: "El secreto para vivir Madrid: Turismo Lento",
        paragraphs: [
          "Madrid tienes que vivirla. Tras algún tiempo viviendo aquí, te aseguro que 3 días apenas alcanzan para rozar su superficie, pero si quieres descubrir sus hoteles boutique con alma y perderte sin prisas, necesitas dedicarle entre 5 y 7 noches, así que prepárate para caminar entre sus barrios icónicos como Chueca o La Latina y disfrutar de una cañita en el día o la noche madrileña.",
        ],
      },
      {
        title: "Escapadas cercanas",
        paragraphs: [
          "**1. San Lorenzo de El Escorial: un monasterio que impresiona al mundo**",
          "A los pies de la sierra, en un pueblo tranquilo, se levanta una mole de granito que fue monasterio, palacio, basílica, biblioteca y panteón de reyes, todo a la vez.",
          "El Real Monasterio de San Lorenzo de El Escorial lo mandó construir Felipe II entre 1563 y 1584 (siglo XVI), poco después de llevar la corte a Madrid y para conmemorar la victoria de San Quintín. Dentro te esperan la basílica, la biblioteca, los aposentos de Felipe II y el Panteón de los Reyes, donde descansan monarcas españoles. En julio de 2026 se abrió por primera vez al público el Patio de los Evangelistas, tras un año de restauración. Muchos llaman a este gigante la «octava maravilla del mundo».",
          "El monasterio que Felipe II levantó como símbolo de su poder sigue cumpliendo hoy su función de panteón: es el lugar de entierro de los reyes de España.",
          "**Tip fotográfico:** sube a los miradores de la carretera hacia la sierra para ver el monasterio completo con el pueblo y la llanura detrás. Ve al atardecer, cuando el granito toma un tono dorado.",
          "**2. Segovia: un acueducto romano, un alcázar de cuento y un cochinillo al mediodía**",
          "A poco más de una hora en transporte público desde Madrid se encuentra una de esas localidades que vale la pena escaparse a conocer.",
          "Segovia es historia, es arquitectura y es, sobre todo, buen cochinillo. Es Ciudad Patrimonio de la Humanidad. Su acueducto romano atraviesa la Plaza del Azoguejo y su tamaño es simplemente impresionante, con historias y leyendas alrededor de su construcción.",
          "También está el Alcázar de Segovia, que sirvió de inspiración para el castillo de la reina malvada de la película de Disney de 1937, Blancanieves y los siete enanitos. Más allá de ser inspiración para Disney, su construcción data de casi mil años atrás. En marzo de 1862 el castillo sufrió un gravísimo incendio que dañó gran parte de su estructura, techos y estancias, y lo que ves ahora es una reconstrucción del siglo XIX, que no deja de impresionar.",
          "No te vayas de la ciudad sin probar el cochinillo. Yo almorcé en el restaurante Mesón de Cándido, pero no es la única opción.",
          "**Tip fotográfico:** para capturar la famosa toma del Alcázar desde abajo deberás ir al valle del Eresma, enmarcando el castillo con los arbustos de los alrededores.",
          "**3. Toledo: tres culturas y una catedral que te deja sin palabras**",
          "Toledo se recorre perdiéndose. Sus callejones que suben y bajan y su impresionante Catedral hacen que visitar la capital de la comunidad autónoma de Castilla-La Mancha sea casi un deber en tu paso por Madrid.",
          "Se ubica a una hora aproximadamente en transporte público desde Madrid y es otra escapada que puedes hacer en un día, aunque yo te pediría que te quedes a dormir una noche para que la disfrutes con calma.",
          "Su catedral no es como cualquier otra: es la Catedral Primada de España, lo que le da un puesto de honor dentro de España y en el mundo. Con 8 siglos de historia desde el inicio de su construcción, es y ha sido un referente importante del estilo gótico dentro y fuera del país.",
          "Como dato curioso, en la girola de la Catedral está El Transparente, diseñado en el siglo XVIII para que la luz natural cayera sobre el altar a través de un hueco en la bóveda. Llega a mediodía en primavera u otoño y verás algo impresionante.",
          "**4. Talavera de la Reina: la ciudad de la cerámica con fama mundial**",
          "Si en tu país has visto azulejos azules y blancos en iglesias o cocinas, es probable que tengan algo que ver con esta ciudad. En lo personal siento una gran admiración por Talavera, ya que fue la primera ciudad española en la que viví después de haber migrado desde LATAM.",
          "Talavera de la Reina, en la provincia de Toledo, lleva unos cinco siglos fabricando cerámica. En 2019 la UNESCO inscribió la fabricación artesanal de cerámica de estilo talaverano como Patrimonio Cultural Inmaterial de la Humanidad, en una candidatura conjunta de España y México (Puebla y Tlaxcala).",
          "Esta ciudad tiene un ritmo de vida mucho más tranquilo, pero no te dejes engañar: también tiene una vida nocturna bastante movida y una propuesta gastronómica excelente.",
          "En su basílica, Nuestra Señora del Prado, podrás ver los famosos azules propios de la ciudad, que también verás en distintos puntos de Talavera. La iglesia de Santa María la Mayor, la Antigua Central Hidroeléctrica, los Jardines del Prado, el Museo Ruiz de Luna y el Museo Etnográfico son algunos de los lugares de interés que te recomiendo no saltarte.",
          "**5. Alcalá de Henares: la ciudad donde nació Cervantes**",
          "Muy cerquita está la ciudad natal de uno de los más grandes poetas, novelistas y dramaturgos de España y del mundo. Si bien gran parte de las visitas a esta ciudad son por Cervantes y todo lo referente a él, no te dejes engañar, pues también hay otras opciones que hacen que merezca un día dentro de tu itinerario por Madrid.",
          "Puedes caminar por una calle porticada llena de bares y heladerías y, en medio, está la recreación de la casa donde nació el autor del Quijote, que muestra de cerca cómo conviven la historia y la vida diaria en Alcalá.",
          "Su cercanía, a solo 30 km del centro de Madrid, hace que incorporarla como escapada de un día sea una opción a considerar, en especial si eres un apasionado y admirador de la literatura y de Cervantes.",
          "**6. Ávila: camina sobre la muralla medieval mejor conservada de España**",
          "No es lo mismo ver una muralla que caminar sobre ella. En Ávila puedes hacerlo, sí, por el mismo lugar donde los centinelas caminaban para custodiar la ciudad hace unos 900 años.",
          "La muralla mide más de 2.000 metros y, aunque solo se puede recorrer una gran parte por su adarve (la parte superior), es una sensación distinta: te sientes parte de la historia cuando caminas los casi 1.800 metros que podrás recorrer.",
          "Lo que se conserva es sobre todo de la segunda mitad del siglo XII, aunque la tradición la sitúa a finales del XI. En 1985 la UNESCO declaró Patrimonio de la Humanidad la ciudad vieja y sus iglesias extramuros. Dentro tienes la catedral-fortaleza y los lugares ligados a Santa Teresa de Jesús.",
        ],
        // Fotos de la carpeta "Escapadas" del Drive de la clienta: cada carrusel va
        // tras el último párrafo de su escapada. Alcalá y Ávila aún no tienen fotos.
        photosAfter: {
          // San Lorenzo de El Escorial
          4: [
            { src: "/images/madrid/escapadas/real-monasterio-de-san-lorenzo-de-el-escorial.webp", label: "Real Monasterio de San Lorenzo de El Escorial" },
            { src: "/images/madrid/escapadas/el-monasterio.webp", label: "El Monasterio" },
            { src: "/images/madrid/escapadas/la-real-biblioteca.webp", label: "La Real Biblioteca" },
            { src: "/images/madrid/escapadas/sala-de-las-batallas.webp", label: "Sala de las Batallas" },
          ],
          // Segovia
          10: [
            { src: "/images/madrid/escapadas/segovia.webp", label: "Segovia" },
            { src: "/images/madrid/escapadas/el-acueducto.webp", label: "El Acueducto" },
            { src: "/images/madrid/escapadas/alcazar-de-segovia.webp", label: "Alcázar de Segovia" },
            { src: "/images/madrid/escapadas/entrada-alcazar-de-segovia.webp", label: "Entrada Alcázar de Segovia" },
            { src: "/images/madrid/escapadas/organo-del-evangelio-catedral-de-segovia.webp", label: "Órgano del Evangelio, Catedral de Segovia" },
          ],
          // Toledo
          15: [
            { src: "/images/madrid/escapadas/calles-de-toledo.webp", label: "Calles de Toledo" },
            { src: "/images/madrid/escapadas/el-transparente.webp", label: "El Transparente" },
            { src: "/images/madrid/escapadas/el-aguila-de-toledo.webp", label: "El Águila de Toledo" },
            { src: "/images/madrid/escapadas/toledo-de-noche.webp", label: "Toledo de noche" },
          ],
          // Talavera de la Reina
          20: [
            { src: "/images/madrid/escapadas/basilica-de-nuestra-senora-del-prado.webp", label: "Basílica de Nuestra Señora del Prado" },
            { src: "/images/madrid/escapadas/la-colegial-plaza-del-pan.webp", label: "La Colegial, Plaza del Pan" },
            { src: "/images/madrid/escapadas/antigua-hidroelectrica-de-talavera.webp", label: "Antigua Hidroeléctrica de Talavera" },
            { src: "/images/madrid/escapadas/virgen-de-guadalupe.webp", label: "Virgen de Guadalupe" },
          ],
        },
      },
      {
        title: "Experiencias y desconexión",
        paragraphs: [
          "Madrid es una ciudad que tiene mil lugares para visitar y conocer, por lo que repetir un itinerario para todo el mundo sería una pérdida de tiempo, y te lo explico a continuación: para muchos, visitar la capital española durante 3 días estaría perfecto, pero un viajero experimentado o alguien que busca conocer a profundidad una ciudad como Madrid sabe que se le pueden ir de 5 a 7 días fácilmente y aun así le faltaría tiempo.",
          "Por eso te propongo que trabajemos únicamente en lo que quieras vivir y experimentar tú como viajero. Olvídate de correr de un lugar a otro: son tus vacaciones y recuerda que nadie te está persiguiendo. Como impulsor del Turismo Lento siempre te recomendaré que vayas con calma; además, puedo sugerirte hoteles con encanto, pasión y donde te vas a sentir mejor que en tu casa. De esta manera, tu paso por Madrid será recordado una y mil veces.",
          "Te invito a que vivas Madrid de una manera diferente. ¿Listo para diseñar un viaje a medida donde cada momento y cada ruta impacten en ti?",
        ],
        cta: "Quiero mis experiencias",
      },
    ],
    attractions: [
      "Parque del Buen Retiro",
      "Catedral de la Almudena",
      "Palacio Real de Madrid",
      "Galerías de las Colecciones Reales",
      "Jardín Botánico de Madrid",
      "Andén 0: Estación de Chamberí",
      "Museo Arqueológico Nacional",
      "Parque de El Capricho",
      "Templo de Debod",
      "Museo Casa de la Moneda",
      "Trenes Históricos de Metro (Chamartín)",
      "Teatro Real",
      "Museo Reina Sofía",
      "Museo de Historia de Madrid",
      "Museo del Romanticismo",
    ],
    // Fotos de la carpeta "Fotos Pag. Inicio" del Drive de la clienta.
    // La primera es el banner de la ciudad (horizontal, por eso no va la Gran Vía).
    images: [
      "/images/madrid/plaza-mayor.webp",
      "/images/madrid/gran-via.webp",
      "/images/madrid/museo-del-prado.webp",
      "/images/madrid/teatro-real.webp",
      "/images/madrid/puente-de-toledo.webp",
      "/images/madrid/eurico-y-ataulfo.webp",
    ],
    imageLabels: [
      "Plaza Mayor",
      "Gran Vía",
      "Museo del Prado",
      "Teatro Real",
      "Puente de Toledo",
      "Eurico y Ataúlfo, Jardines de Lepanto",
    ],
    hotelIds: [],
  },
  {
    id: "buenos-aires",
    slug: "buenos-aires",
    name: "Buenos Aires",
    countrySlug: "argentina",
    countryName: "Argentina",
    heroText:
      "Buenos Aires, Argentina — la puerta de entrada al país del tango, donde el excelente vino y los cortes de carne más exquisitos son parte esencial de la vida cotidiana.",
    body: [
      "En el sur del continente americano se encuentra una de las ciudades más fascinantes que hemos tenido el privilegio de visitar. Pasear por la emblemática Avenida de Mayo, disfrutar del vibrante ambiente de Corrientes un viernes por la noche o deleitarse con una comida en el sofisticado Puerto Madero son solo algunas de las experiencias inolvidables que ofrece esta metrópolis cosmopolita.",
      "Buenos Aires fue fundada en dos ocasiones: la primera en 1536, como Ciudad de la Santísima Trinidad y Puerto Santa María del Buen Ayre, y de nuevo en 1580, cuando Juan de Garay la refundó bajo el mandato de la Corona española. Fue precisamente en el área que hoy conocemos como Plaza de Mayo donde comenzó a desarrollarse la vida social y comercial de la ciudad. En 1880 se convirtió en Capital Federal y destacó entre las grandes metrópolis del mundo por la elegancia de su arquitectura, inspirada en el estilo parisino.",
      "Es una ciudad extensa y dinámica, con dos aeropuertos internacionales. El más importante es el Aeropuerto Internacional Ministro Pistarini —el de Ezeiza—, a más de 30 km del centro. El Aeroparque Jorge Newbery, en cambio, se especializa en vuelos regionales y domésticos, y está en pleno centro: desde ahí llegas a tu hospedaje en unos 15 minutos.",
      "Toda la ciudad tiene su encanto, pero hay dos zonas favoritas para alojarse. Palermo es el barrio de mayor crecimiento y modernización: excelente propuesta gastronómica (desde lo más pintoresco hasta estrellas Michelin, como la parrilla Don Julio), muy bien conectado con el resto de la ciudad y seguro para caminar. El Casco Histórico es simplemente hermoso, con una arquitectura de fuerte influencia europea —y en particular francesa— donde edificios como el Palacio Barolo evocan construcciones de siglos atrás.",
      "Para el clima: si quieres verano porteño, entre diciembre y febrero, con temperaturas altas y una humedad que puede hacer el calor sofocante. Junio, julio y agosto son los meses más fríos, pero recorrer la ciudad sigue siendo buena opción. Si buscas el equilibrio perfecto, marzo y abril (otoño) u octubre y noviembre (primavera): menos turistas, hoteles más accesibles y caminar resulta mucho más agradable.",
      "Caminar por Buenos Aires es toda una experiencia. Es muy limpia y organizada, con edificios históricos que hoy albergan bancos o sedes de gobierno, y con un obelisco que es quizá la estructura más representativa de la ciudad. La vida nocturna es peculiar: las fiestas recién entran en calor pasada la medianoche, y en muchos locales a las 2 o 3 de la madrugada se considera que la noche es joven.",
    ],
    attractions: [
      "Plaza de Mayo, Casa Rosada y Museo del Cabildo",
      "Avenida de Mayo",
      "Palacio Barolo",
      "Plaza del Congreso, Plaza Lorea y Plaza Mariano Moreno",
      "Galería Güemes y Confitería Ideal",
      "Librería El Ateneo Grand Splendid",
      "Teatro Colón",
      "El Obelisco y la Avenida Corrientes",
      "Palermo y Palermo Hollywood",
      "Monumento de los Españoles",
      "Lagunas artificiales de Palermo (Bosques de Palermo)",
      "Mafalda y sus amigos, en San Telmo",
      "Puerto Madero",
      "Barrio de Recoleta",
      "Cafés notables: Tortoni, Las Violetas y El Gato Negro",
      "Parrilla Don Julio (una estrella Michelin; reserva con meses de antelación)",
    ],
    // 8 fotos reales traídas de keys4travels.com/buenos-aires-argentina.
    // La primera es el banner de la ciudad.
    images: [
      "/images/buenos-aires/avenida-de-mayo.jpg",
      "/images/buenos-aires/casco-historico.jpg",
      "/images/buenos-aires/teatro-colon.jpg",
      "/images/buenos-aires/ateneo-grand-splendid.jpg",
      "/images/buenos-aires/monumento-de-los-espanoles.jpg",
      "/images/buenos-aires/laguna-artificial-de-palermo.jpg",
      "/images/buenos-aires/mafalda-y-sus-amigos.jpg",
      "/images/buenos-aires/aeroparque-jorge-newbery.jpg",
    ],
    imageLabels: [
      "Avenida de Mayo",
      "Casco histórico",
      "Teatro Colón",
      "Ateneo Grand Splendid",
      "Monumento de los Españoles",
      "Laguna de Palermo",
      "Mafalda y sus amigos",
      "Aeroparque Jorge Newbery",
    ],
    hotelIds: ["cassa-lepage", "mine-hotel"],
  },
  {
    id: "santiago",
    slug: "santiago",
    name: "Santiago",
    countrySlug: "chile",
    countryName: "Chile",
    heroText:
      "Santiago de Chile: la puerta perfecta a la aventura sudamericana.",
    // Texto de entrada del documento "Santiago. K4T App" de la clienta.
    body: [
      "Capital cosmopolita de un país multipremiado como Mejor Destino de Turismo de Aventura en los World Travel Awards, Santiago te recibe con transporte público eficiente, una oferta hotelera para todos los gustos, parques al aire libre y una vida nocturna que no se detiene. Aquí conviven la comodidad de una gran metrópolis con la calidez de sus barrios más buscados: Providencia, Las Condes, Ñuñoa y Vitacura, ideales para hospedarte por su conectividad y encanto.",
      "Llegar es fácil: desde el aeropuerto Arturo Merino Benítez puedes tomar un taxi oficial, solicitar el pick-up de tu hotel o moverte de forma económica en bus hasta conectar con el metro, una de las redes más limpias y modernas de Sudamérica. Una sola tarjeta recargable te permite recorrer toda la ciudad sin complicaciones, combinando metro y buses según lo necesites.",
      "La ciudad ofrece experiencias para cada tipo de viajero: el mirador y zoológico del Cerro San Cristóbal, las artesanías del Pueblito Los Dominicos, el ambiente fiestero de Ñuñoa y Barrio Lastarria, y un centro histórico donde el Palacio de La Moneda, el Museo de Bellas Artes y La Chascona narran la historia de Chile. Para quienes buscan aventura y desconexión, el Cajón del Maipo, la costa literaria de Isla Negra y el santuario de Yerba Loca son escapadas imperdibles a menos de 2 horas de la capital.",
      "Y si de sabores se trata, las viñas cercanas como Concha y Toro, Cousiño Macul o Santa Rita revelan los secretos detrás de los mejores vinos del mundo. Santiago no es solo un punto de llegada: es el inicio perfecto de tu próxima gran aventura.",
      "¡Vívelo con Keys4Travels!",
    ],
    sections: [
      {
        title: "Escapadas",
        paragraphs: [
          "Hay momentos que quizás no se repitan en la vida; por eso, si tienes la oportunidad de hacer algo significativo en un destino, no dudes en hacerlo, o quizás te arrepientas más adelante.",
          "Santiago es una ciudad bastante segura para recorrerla por tu cuenta, pero las distancias pueden ser un tanto largas, así que alquilar un auto no es una idea descabellada, y recorrer algunos de los siguientes puntos por tu cuenta puede ser todo un planazo.",
          "Estas opciones también están disponibles contratando uno de los tour operadores que gustosamente contactaré por ti, o incluso en transporte público.",
          "**Pomaire**: imagínate comprar uno de los famosos «chanchitos» de greda como el regalo perfecto para alguien que quieres; entonces debes ir a Pomaire. A tan solo una hora en coche propio o alquilado se encuentra la zona de la greda y de la empanada al horno predilecta de chilenos y viajeros de todo el mundo. Este poblado se mantiene vivo gracias a una tradición alfarera de 300 años, en la que aún hoy se siguen creando vasijas, jarros y hasta alcancías en forma de cochinitos.",
          "Pomaire no solo es conocido por sus típicos jarrones, sino también por sus talleres textiles, que acompañan a las muchas creaciones que salen de sus talleres. Visitarlo es perfecto por su cercanía con Santiago, sus obras en greda (arcilla roja) y su gastronomía típica, y en medio día puedes ir y regresar para seguir disfrutando de una tarde de más aventuras y experiencias.",
          "**Cajón del Maipo**: ¿qué mejor manera de desconectarte y relajarte de la carga del día que pasar una noche rodeado de ríos, cumbres y cielos despejados a tan solo una hora de Santiago? El Cajón, como le dicen los santiaguinos, es el lugar por excelencia para un merecido descanso.",
          "Para disfrutar al máximo de esta experiencia te recomiendo dormir una noche en la zona: así puedes tomarte un delicioso chocolate o un helado en Casa Chocolate, visitar el Embalse El Yeso y recorrer el depósito y reserva de agua potable que surte a toda la ciudad de Santiago, tomarte unas horas para hacer un retiro y recibir los mejores tratamientos wellness, o simplemente contemplar el impresionante cielo nocturno en una cabaña de ensueño o en un tour de astrofotografía.",
          "El Cajón es sin duda la idea predilecta de muchos para conectarse con la naturaleza y desconectarse de la cotidianidad de la semana. Vale cada minuto.",
          "**Embalse El Yeso**: si no te animas a quedarte a dormir una noche en el Cajón del Maipo, puedes planificar una escapada de algunas horas durante el día hacia la principal reserva de agua de toda la Región Metropolitana. La entrada es gratuita, pero es recomendable ir en un vehículo con buena tracción, mejor del tipo rústico; también puedes ver las opciones con un tour operador de la zona. El embalse es inmenso e ideal para sacar fotos de otro planeta y contemplar lo imponente que puede ser la naturaleza y lo diminutos que podemos ser ante ella.",
          "**Valle de Casablanca**: nada como tomar uno de los mejores chardonnay en un ambiente fresco y cercano al mar. El Valle de Casablanca está en una zona muy estratégica si vas a Santiago o a Viña del Mar, ya que queda casi a mitad de la Ruta 68, que conecta ambas ciudades. Se caracteriza por sus exquisitos vinos blancos y pinot noir, gracias al clima frío y templado de la zona, y se puede visitar en una tarde sin problema, degustando una cata de vinos frescos y de aromas excepcionales.",
          "**Viña del Mar y Valparaíso**: aquí sí te recomiendo que te quedes por lo menos una noche, no para vivir experiencias de locura, sino para descansar, porque Viña y Valparaíso son ciudades que tienen mucho para mostrar.",
          "Valparaíso, por una parte, es un lienzo de colores: una ciudad que se mantiene viva, con sus característicos cerros, como el Alegre y el Concepción, atravesados por calles estrechas y empinadas que terminan en algunos de los miradores más hermosos de la Quinta Región. Caminar por Valparaíso es una aventura: cada esquina revela un mural y un callejón con historia, y los cafés bohemios, el arte y una suave brisa marina completan a la perfección la escapada a una de las zonas más visitadas por los viajeros.",
          "Viña del Mar, la ciudad jardín de la Quinta Región, es la ciudad hermana de Valparaíso. Se puede visitar en un día y tiene un urbanismo más moderno, que apuesta por un viajero más joven. Aquí se celebra todos los años el famoso Festival de Viña del Mar, que marca el fin del verano chileno, y su propuesta gastronómica, basada en productos del mar, es muy potente.",
          "También está el Muelle Vergara, con puestas de sol increíbles para fotos dignas de catálogo, y muy cerca de Viña se encuentran Reñaca y Concón, otra franja costera unida por el Pacífico con Viña y Valparaíso. Mucho más al norte está Zapallar, una zona un poco más exclusiva y con un estilo distinto al del resto. La importancia turística de estas localidades sigue creciendo con los años, y muchos viajeros vuelven a ellas temporada tras temporada: la zona es un pilar del turismo en Chile.",
          "**Valle Nevado y Farellones**: Farellones es la puerta de entrada a los centros de esquí por excelencia de la zona central del país, que miles de chilenos y viajeros internacionales visitan cada año durante los meses de julio y agosto.",
          "Las actividades van mucho más allá de esquiar en uno de los mejores centros de Chile: también puedes lanzarte en tirolesa, participar en carreras de trineos o simplemente dejarte fascinar por el paisaje mientras te tomas una taza de chocolate caliente.",
          "Es recomendable ir con un conductor con experiencia en este tipo de carreteras, ya que, además de sus innumerables curvas, conducir sobre un asfalto tan resbaladizo puede ser un reto bastante desafiante para quienes no están acostumbrados. Te recomiendo ir con un tour operador: están 100 % capacitados y tienen toda la experiencia en este terreno.",
        ],
        photos: [
          { src: "/images/santiago/escapadas/pomaire.webp", label: "Pomaire" },
          { src: "/images/santiago/escapadas/embalse-el-yeso.webp", label: "Embalse El Yeso" },
          { src: "/images/santiago/escapadas/farellones.webp", label: "Farellones" },
          { src: "/images/santiago/escapadas/puerto-de-valparaiso.webp", label: "Puerto de Valparaíso" },
          { src: "/images/santiago/escapadas/palacio-vergara.webp", label: "Palacio Vergara" },
        ],
      },
      {
        title: "Experiencias y desconexión",
        paragraphs: [
          "Existen actividades que te conectan con el destino que vas a visitar, y Keys4Travels lo sabe y lo entiende a la perfección. Te pongo un ejemplo: si eres un francés que va a visitar Santiago, ¿prefieres aprender a hacer una empanada chilena o cómo debería hornearse una baguette? Creo que la respuesta obvia es aprender a preparar el pino (relleno) perfecto para la empanada chilena, ¿no?",
          "Por eso esta sección es 100 % personalizada. Las actividades que quieras hacer dependerán de tus gustos, de tus tiempos y de tu curiosidad por saber qué se hace y cómo se hace eso que vuelve tan característica a una ciudad: cómo preparar una empanada de pino, senderismo nocturno, clases de cerámica, meditación profunda, brunch dominicales en hoteles de lujo, entre otras.",
          "Todas las actividades que quieras hacer van incluidas en la asesoría de viajes, así que no tendrás que hacer ningún pago extra aparte del que ya habrás hecho después de nuestra primera llamada. Mi trabajo será conectarte con esas actividades directamente, sin un sinfín de enlaces.",
        ],
        cta: "Quiero mis experiencias",
      },
    ],
    attractions: [
      "Cerro San Cristóbal",
      "Pueblito Los Dominicos",
      "Plaza y Boulevard Ñuñoa",
      "Parque Bicentenario",
      "Parque Araucano",
      "Barrio Bellavista",
      "Cajón del Maipo / Embalse El Yeso",
      "Palacio de La Moneda",
      "Museo Nacional de Bellas Artes",
      "Isla Negra (Casa de Neruda)",
      "Viñas cercanas: Concha y Toro, Errázuriz, Cousiño Macul",
    ],
    // 4 fotos reales. La primera es el banner de la ciudad.
    images: [
      "/images/santiago/atardecer-en-santiago.jpg",
      "/images/santiago/pueblito-de-los-dominicos.jpg",
      "/images/santiago/cerro-san-cristobal-por-bellavista.jpg",
      "/images/santiago/palacio-presidencial-casa-de-la-moneda.jpg",
    ],
    imageLabels: [
      "Atardecer en Santiago",
      "Pueblito Los Dominicos",
      "Cerro San Cristóbal",
      "Palacio de La Moneda",
    ],
    hotelIds: ["castillo-rojo"],
  },
  {
    id: "san-pedro-de-atacama",
    slug: "san-pedro-de-atacama",
    name: "San Pedro de Atacama",
    countrySlug: "chile",
    countryName: "Chile",
    heroText:
      "San Pedro de Atacama: el corazón del desierto más árido del planeta te espera.",
    // Texto de entrada del documento "San Pedro de Atacama" de la clienta.
    body: [
      "Fundado en 1450, este pueblo milenario de calles de tierra y casas de adobe ha sido reconocido repetidamente como el principal destino de aventura de Sudamérica. Sus atardeceres y cielos estrellados, entre los más limpios del mundo, ofrecen un espectáculo celestial inolvidable durante casi todo el año.",
      "Llegar es sencillo: vuela hasta Calama (aeropuerto El Loa), a dos horas desde Santiago, y luego recorre unos 80 minutos por la Ruta 23 en auto de alquiler o transfer privado, muchos con descuento si reservas ida y vuelta. Una vez en el pueblo, la bicicleta es reina: rápida, económica y perfecta para explorar sus calles de tierra, aunque conviene tener experiencia, ya que la altura (2.400 m s. n. m.) y el terreno árido pueden sorprenderte. Y por supuesto, ¡caminar sigue siendo la mejor forma de descubrirlo todo!",
      "Con 1.600 km de extensión, San Pedro guarda paisajes para varios días de exploración; lo ideal es quedarse al menos 4 o 5 días y vivir el Turismo Slow con calma. El propio pueblo es una joya histórica: declarado Zona Típica en 1980, sus raíces se remontan siglos a. C., pasando por civilizaciones nómadas, el auge textil y minero, la llegada del imperio inca en 1450 y la conquista española en 1540. Su iglesia, construida en 1557 y declarada Monumento Histórico en 1951, sigue de pie junto a la plaza principal, testigo silencioso de siglos de historia.",
      "San Pedro de Atacama no es solo un destino: es un viaje en el tiempo bajo el cielo más despejado del mundo. ¡Vamos a descubrirlo juntos!",
    ],
    sections: [
      {
        title: "Cuánto tiempo quedarse",
        paragraphs: [
          "Con 1.600 km de longitud, ya te puedes imaginar la cantidad de zonas que hay para explorar en este desierto único en el mundo. Lo que vas a necesitar aquí es tiempo.",
          'Nuestra recomendación es quedarte al menos 6 días completos, para poder practicar el "turismo lento" y conocer los parajes más impresionantes con calma y detenimiento.',
        ],
      },
      {
        title: "Un poco de historia",
        paragraphs: [
          "Declarado Zona Típica el 28 de marzo de 1980, la historia de este pueblo se remonta miles de años atrás. Hacia el 10.000 a. C. empiezan a registrarse los primeros indicios del paso de civilizaciones nómadas por la región: comunidades que habitaban en cuevas y se dedicaban a la caza de animales característicos de la zona, como llamas y alpacas.",
          "Con los años la región fue acogiendo civilizaciones cada vez más sedentarias, gracias a una flora y fauna abundantes que les daban alimento y refugio. Hacia el segundo milenio ya eran comunidades completamente sedentarias, con la ganadería de llamas y el cultivo del maíz como principales actividades económicas. Más adelante la textilería y la cerámica ganaron relevancia, y la minería del cobre se consolidó como un recurso valioso que enriqueció a los habitantes de la zona.",
          "En 1450 el imperio inca toma posesión de la región de Atacama, lo que trajo consigo el perfeccionamiento de la metalurgia y la arquitectura, además de la adoración a las altas cumbres y al Sol. Todos esos cambios elevaron mucho el grado de desarrollo de la zona.",
          "En 1540 Atacama es conquistada por el imperio español, que trae el cristianismo a estas tierras. En 1557 se construye el templo de San Pedro, en el mismo lugar donde lo vemos hoy, aunque con las reconstrucciones y ampliaciones que fueron necesarias por los sismos e incendios de los siglos siguientes.",
        ],
      },
      {
        title: "La iglesia de San Pedro",
        paragraphs: [
          "Es una edificación que se conserva bastante bien, justo al lado de la Plaza de San Pedro de Atacama y casi frente a la municipalidad. De un blanco muy llamativo, con dos capillas laterales y una única nave de 41 metros de largo, es uno de los lugares que tienes que conocer en el pueblo.",
          "Fue declarada Monumento Histórico en 1951 y su campanario se construyó en 1965. En su interior todavía se puede ver, a través de un cristal, el suelo original de la iglesia.",
        ],
      },
    ],
    attractions: [
      "Géiser del Tatio",
      "Lagunas Escondidas de Baltinache",
      "Museo del Meteorito",
      "Valle de la Luna",
      "Vallecito (Bus Mágico)",
      "Valle del Arcoíris",
      "Laguna Cejar y Laguna Piedra",
      "Laguna Tebinquinche",
      "Ojos del Salar",
      "Garganta del Diablo",
      "Piedras Rojas y Lagunas Altiplánicas",
      "Laguna Chaxa",
      "Termas de Puritama",
    ],
    // 5 fotos reales. La primera es el banner de la ciudad.
    images: [
      "/images/san-pedro-de-atacama/calle-caracoles.jpg",
      "/images/san-pedro-de-atacama/iglesia-san-pedro-de-a.jpg",
      "/images/san-pedro-de-atacama/valle-luna.jpg",
      "/images/san-pedro-de-atacama/laguna-cejar-y-laguna-piedra.jpg",
      "/images/san-pedro-de-atacama/piedras-rojas-y-lagunas-altiplanicas.jpg",
    ],
    imageLabels: [
      "Calle Caracoles",
      "Iglesia de San Pedro",
      "Valle de la Luna",
      "Laguna Cejar y Laguna Piedra",
      "Piedras Rojas",
    ],
    hotelIds: ["casa-solcor"],
  },
  {
    id: "vina-del-mar",
    slug: "vina-del-mar",
    name: "Viña del Mar",
    countrySlug: "chile",
    countryName: "Chile",
    heroText: "Viña del Mar, una de las ciudades costeras más famosas del mundo.",
    body: [
      "Viña del Mar, una de las ciudades costeras más famosas del mundo, con calles estrechas llenas de encanto. Cerca del Casino de Viña del Mar (10 min caminando), el muelle Vergara (15 min) y la Quinta Vergara, sede del Festival de Viña del Mar desde 1960 (20 min).",
    ],
    attractions: [],
    // La web de origen no tiene fotos propias de la ciudad: reutilizamos la
    // galería del Esencia Hotel Boutique como banner/galería de Viña del Mar.
    // La primera es el banner de la ciudad.
    images: [
      "/images/esencia/entrada.jpg",
      "/images/esencia/patio-trasero.jpg",
      "/images/esencia/comedor.jpg",
    ],
    imageLabels: ["Entrada", "Patio", "Comedor"],
    hotelIds: ["esencia"],
  },
];

// El orden de este array es el orden en que aparecen las tarjetas en la
// pantalla Destinos: primero los países publicados, al final los que están
// "Próximamente".
export const countries: Country[] = [
  {
    id: "chile",
    slug: "chile",
    name: "Chile",
    citySlugs: ["santiago", "san-pedro-de-atacama", "vina-del-mar"],
  },
  {
    id: "argentina",
    slug: "argentina",
    name: "Argentina",
    citySlugs: ["buenos-aires"],
  },
  {
    id: "espana",
    slug: "espana",
    name: "España",
    citySlugs: ["madrid"],
  },
];
