/** Una foto del carrusel: su ruta y el nombre con el que se ofrece. */
export type GalleryPhoto = {
  src: string;
  /** Texto del botón bajo el carrusel; también alimenta el alt de la foto. */
  label: string;
};

export type Hotel = {
  id: string;
  slug: string;
  name: string;
  citySlug: string;
  cityName: string;
  countryName: string;
  address?: string;
  summary: string;
  description: string[];
  images: string[];
  /**
   * Fotos extra para el carrusel del final de la ficha. La lista "images"
   * sigue siendo la portada y la tira de miniaturas de arriba; esto es una
   * segunda tanda, opcional, para enseñar la propiedad con calma.
   */
  gallery?: GalleryPhoto[];
};

/**
 * Un bloque de texto con subtítulo dentro de la ficha de un destino
 * ("Cómo llegar", "Cómo moverse", "Historia"…). Sirve para que los destinos
 * con mucha información se lean por partes en vez de como un muro de
 * párrafos seguidos.
 */
export type CitySection = {
  title: string;
  paragraphs: string[];
  /** Carrusel de fotos que va al final del bloque. Opcional. */
  photos?: GalleryPhoto[];
  /**
   * Carruseles intercalados en el texto. La clave es la posición (desde 0)
   * del párrafo tras el que va cada uno: si se añaden o quitan párrafos
   * antes, hay que ajustarla. Vale para los dos idiomas.
   */
  photosAfter?: Record<number, GalleryPhoto[]>;
  /** Texto de un botón al final del bloque que lleva al formulario de Contacto. */
  cta?: string;
};

export type City = {
  id: string;
  slug: string;
  name: string;
  countrySlug: string;
  countryName: string;
  heroText: string;
  body: string[];
  /** Bloques con subtítulo que van después de la galería. Opcional. */
  sections?: CitySection[];
  attractions: string[];
  images: string[];
  /** Nombre de cada foto de `images`, en el mismo orden (botones del carrusel). */
  imageLabels?: string[];
  hotelIds: string[];
  comingSoon?: boolean;
  /**
   * Oculta la sección "Atractivos y lugares" (las tarjetas de rutas) en la
   * ficha del destino, aunque la ciudad tenga rutas cargadas en
   * `src/lib/data/routes.ts`. Los datos y las páginas /rutas/… se conservan.
   */
  hideRoutes?: boolean;
};

export type Country = {
  id: string;
  slug: string;
  name: string;
  citySlugs: string[];
};

/** Una parada de una ruta: un lugar concreto que se visita. */
export type RouteStop = {
  title: string;
  paragraphs: string[];
  /** Listas cortas (consejos, tarifas) que el texto original da en viñetas. */
  bullets?: string[];
  photos?: GalleryPhoto[];
};

/**
 * Una ruta o atractivo de un destino, con su propia pantalla.
 * Contenido traído de keys4travels.com.
 */
export type Route = {
  id: string;
  slug: string;
  citySlug: string;
  /** Rótulo sobre el título ("Ruta 1"); las fichas sueltas no lo llevan. */
  kicker?: string;
  title: string;
  /** Una línea para la tarjeta de la pantalla del destino. */
  teaser: string;
  cover: string;
  /** Párrafos de entrada, antes de las paradas. */
  intro: string[];
  /** Fotos del propio lugar, para las fichas que no tienen paradas. */
  photos?: GalleryPhoto[];
  stops: RouteStop[];
};

/**
 * Traducción de un destino. Solo lleva los textos: fotos, hoteles y slugs
 * salen siempre del original en español (src/lib/data/destinations.ts).
 */
export type CityTranslation = {
  heroText: string;
  body: string[];
  /** `photosAfterLabels`: nombres traducidos de las fotos de `photosAfter`. */
  sections?: (CitySection & { photosAfterLabels?: Record<number, string[]> })[];
  attractions: string[];
  /** Sigue el orden de `imageLabels`. Si falta, se usan los del español. */
  imageLabels?: string[];
};

/** Traducción de un hotel. `galleryLabels` sigue el orden de `gallery`. */
export type HotelTranslation = {
  address?: string;
  summary: string;
  description: string[];
  galleryLabels?: string[];
};

/**
 * Traducción de una ruta o lugar. Los nombres de las fotos y las paradas
 * siguen el mismo orden que en el original.
 *
 * No lleva `title` a propósito: el nombre de un lugar no se traduce nunca
 * (decisión de la clienta), así que siempre sale del original en español.
 */
export type RouteTranslation = {
  kicker?: string;
  teaser: string;
  intro: string[];
  photoLabels?: string[];
  stops?: {
    title: string;
    paragraphs: string[];
    bullets?: string[];
    photoLabels?: string[];
  }[];
};
