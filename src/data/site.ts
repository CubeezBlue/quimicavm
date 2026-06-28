import sucVm from "@/assets/suc-villa-maria.jpg";
import sucCba from "@/assets/suc-cordoba.jpg";
import sucVn from "@/assets/suc-villa-nueva.jpg";
import sucOliva from "@/assets/suc-oliva.jpg";
import sucGc from "@/assets/suc-general-cabrera.jpg";

export const site = {
  name: "Química VM",
  tagline: "Insumos químicos de limpieza — mayorista y minorista",
  description:
    "Química VM provee la más amplia gama de productos de limpieza para hogares, comercios e industria en Villa María, Córdoba y región. Mayoristas y minoristas con envíos en 120 km a la redonda.",
  phoneDisplay: "(0353) 4529072",
  phoneHref: "tel:+543534529072",
  whatsappDisplay: "(0353) 15-563-6289",
  whatsappNumber: "5493535636289",
  email: "ventas@quimicavm.com.ar",
  city: "Villa María, Córdoba",
  hours: "Lunes a viernes · 8 a 12 hs y 15 a 19 hs",
  shipping: "Envíos a domicilio en Villa María y una vez al mes a 120 km a la redonda.",
  social: {
    instagram: "https://www.instagram.com/quimicavm_ok",
    facebook: "https://www.facebook.com/quimicavm",
  },
};

export const whatsappLink = (msg?: string) =>
  `https://wa.me/${site.whatsappNumber}${
    msg ? `?text=${encodeURIComponent(msg)}` : ""
  }`;

export type Branch = {
  slug: string;
  name: string;
  city: string;
  address: string;
  hours: string;
  phone: string;
  whatsapp: string;
  mapsQuery: string;
  mapsUrl: string;
  intro: string;
  highlights: string[];
  images: { src: string; alt: string }[];
};

export const branches: Branch[] = [
  {
    slug: "villa-maria",
    name: "Casa Central — Villa María",
    city: "Villa María, Córdoba",
    address: "Porfiro Seppey 485, Villa María, Córdoba",
    hours: "Lun a Vie · 8:00 a 12:00 y 15:00 a 19:00",
    phone: site.phoneDisplay,
    whatsapp: site.whatsappDisplay,
    mapsQuery: "Porfiro Seppey 485, Villa María, Córdoba",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Porfiro+Seppey+485%2C+Villa+Mar%C3%ADa%2C+C%C3%B3rdoba",
    intro:
      "Nuestra casa central nació en Villa María hace más de tres años. Acá funciona la fábrica donde elaboramos cada uno de nuestros productos y el autoservicio mayorista y minorista, con atención personalizada y depósito propio para entregar al instante.",
    highlights: [
      "Fábrica y depósito propio",
      "Autoservicio mayorista y minorista",
      "Atención personalizada en mostrador",
      "Reparto a domicilio en la ciudad",
    ],
    images: [
      { src: sucVm, alt: "Sucursal Química VM en Villa María" },
    ],
  },
  {
    slug: "cordoba",
    name: "Sucursal — Córdoba Capital",
    city: "Córdoba Capital",
    address: "Bv. de los Alemanes 4023, Córdoba Capital",
    hours: "Lun a Vie · 8:00 a 12:00 y 15:00 a 19:00",
    phone: site.phoneDisplay,
    whatsapp: site.whatsappDisplay,
    mapsQuery: "Bv. de los Alemanes 4023, Córdoba Capital",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bv.+de+los+Alemanes+4023%2C+C%C3%B3rdoba+Capital",
    intro:
      "Nuestra sucursal en Córdoba Capital pensada para estar más cerca de los clientes de la ciudad y alrededores. Acá ofrecemos toda la línea Química VM, con el mismo nivel de asesoramiento y atención que nos caracteriza.",
    highlights: [
      "Cobertura para Córdoba Capital y zona",
      "Toda la línea de productos disponible",
      "Asesoramiento técnico al cliente",
      "Atención mayorista y minorista",
    ],
    images: [
      { src: sucCba, alt: "Sucursal Química VM en Córdoba Capital" },
    ],
  },
  {
    slug: "villa-nueva",
    name: "Sucursal — Villa Nueva",
    city: "Villa Nueva, Córdoba",
    address: "Av. Carranza esq. Libertad, Villa Nueva, Córdoba",
    hours: "Lun a Vie · 8:00 a 12:00 y 15:00 a 19:00",
    phone: site.phoneDisplay,
    whatsapp: site.whatsappDisplay,
    mapsQuery: "Av. Carranza esq. Libertad, Villa Nueva, Córdoba",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Av.+Carranza+esq.+Libertad%2C+Villa+Nueva%2C+C%C3%B3rdoba",
    intro:
      "Nuestra sucursal en Villa Nueva nos permite estar más cerca de los clientes de la zona. Atención mayorista y minorista con la misma calidad de productos Química VM.",
    highlights: [
      "Atención en Villa Nueva y zona",
      "Productos de fábrica propia",
      "Asesoramiento personalizado",
      "Mayorista y minorista",
    ],
    images: [{ src: sucVn, alt: "Sucursal Química VM en Villa Nueva" }],
  },
  {
    slug: "oliva",
    name: "Sucursal — Oliva",
    city: "Oliva, Córdoba",
    address: "Leandro N. Alem 263, Oliva, Córdoba",
    hours: "Lun a Vie · 8:00 a 12:00 y 15:00 a 19:00",
    phone: site.phoneDisplay,
    whatsapp: site.whatsappDisplay,
    mapsQuery: "Leandro N. Alem 263, Oliva, Córdoba",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Leandro+N.+Alem+263%2C+Oliva%2C+C%C3%B3rdoba",
    intro:
      "Presentes en Oliva con atención personalizada y stock permanente. Llevamos los productos Química VM a cada rincón de la provincia.",
    highlights: [
      "Cobertura para Oliva y alrededores",
      "Stock permanente",
      "Atención mayorista y minorista",
      "Envíos en la zona",
    ],
    images: [{ src: sucOliva, alt: "Sucursal Química VM en Oliva" }],
  },
  {
    slug: "general-cabrera",
    name: "Sucursal — General Cabrera",
    city: "General Cabrera, Córdoba",
    address: "San Martín 410, Ruta 158, General Cabrera, Córdoba",
    hours: "Lun a Vie · 8:00 a 12:00 y 15:00 a 19:00",
    phone: site.phoneDisplay,
    whatsapp: site.whatsappDisplay,
    mapsQuery: "San Martín 410, General Cabrera, Córdoba",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=San+Mart%C3%ADn+410%2C+General+Cabrera%2C+C%C3%B3rdoba",
    intro:
      "Nuestra sucursal en General Cabrera amplía nuestra red de distribución en el sur de la provincia. Atención directa con productos de fabricación propia.",
    highlights: [
      "Cobertura sur de Córdoba",
      "Productos de fabricación propia",
      "Atención personalizada",
      "Mayorista y minorista",
    ],
    images: [{ src: sucGc, alt: "Sucursal Química VM en General Cabrera" }],
  },
];

import listaArtRev from "@/assets/lista-articulos-revendedor.pdf";
import listaArtZona from "@/assets/lista-articulos-zona.pdf";
import listaLiqRev from "@/assets/lista-liquidos-revendedor.pdf";
import listaLiqZona from "@/assets/lista-liquidos-zona.pdf";

export const priceLists = [
  {
    title: "Artículos — Revendedor",
    description: "Lista mayorista de artículos para revendedores.",
    url: listaArtRev,
    updated: "20/05/2026",
  },
  {
    title: "Artículos — Revendedor Zona",
    description: "Lista mayorista de artículos para revendedores de zona.",
    url: listaArtZona,
    updated: "20/05/2026",
  },
  {
    title: "Líquidos — Revendedor",
    description: "Lista mayorista de líquidos para revendedores.",
    url: listaLiqRev,
    updated: "01/05/2026",
  },
  {
    title: "Líquidos — Revendedor Zona",
    description: "Lista mayorista de líquidos para revendedores de zona.",
    url: listaLiqZona,
    updated: "01/05/2026",
  },
];

export const values = [
  {
    title: "Responsabilidad",
    body:
      "Los mejores talentos quieren hacer un trabajo que contribuya a la sociedad. En Química VM trabajamos con valores compartidos, donde cada acción cuenta.",
  },
  {
    title: "Compromiso",
    body:
      "Si queremos mejores resultados, el compromiso debe ser total. Cada día trabajamos para entregar a nuestros clientes la gama más amplia del mercado.",
  },
  {
    title: "Calidez",
    body:
      "Hablamos de calidad de productos y procesos, pero también de calidad humana. Cuidar los vínculos con quienes nos eligen es nuestro norte.",
  },
  {
    title: "Experiencia",
    body:
      "Desde nuestros comienzos buscamos las mejores alternativas productivas y comerciales para ofrecer lo que cada cliente desea.",
  },
];

export const companyValuesList = [
  "Alto nivel profesional y ético.",
  "Acercamiento y confidencialidad en la relación con nuestros clientes.",
  "Proactividad en nuestras acciones.",
  "Solvencia financiera como soporte para el crecimiento del mercado y de nuestros clientes.",
  "Creatividad para detectar oportunidades de negocios y crecer.",
  "Solidaridad en todas nuestras acciones.",
];

export const companyStory = [
  "Química VM es una empresa joven dedicada a la producción y comercialización de productos químicos de limpieza. Con solo 3 años en el mercado hemos recibido una gran aceptación, consolidando nuestro futuro.",
  "La empresa surge de una simple idea que hasta el día de hoy sigue creciendo y expandiéndose a nuevas regiones. Abarcamos gran parte del mercado en la provincia de Córdoba cumpliendo la expectativa de nuestros clientes, no solo con nuestros productos y precios, sino también con la atención al público que permite generar un cálido contacto y una eficaz relación empresa/consumidor.",
  "Generar confianza y solidez en nuestro negocio es la base que nos permite lograr mejoras continuas en la atención a nuestros clientes. Contamos con una trayectoria empresarial que nos ha permitido alcanzar nuestros objetivos, y la próxima meta es expandirnos a nuevos horizontes presentando la diversidad de productos y precios que Química VM ofrece.",
];

export const vision =
  "Comercializar productos de manufactura propia que nos posicionen en el mercado como sinónimo de soluciones de calidad, eficiencia y diversidad con un alto compromiso. Crecer sobre elevados valores éticos para transmitir en cada acción beneficios a los clientes, empleados y a nuestra comunidad.";

export const mission =
  "Trabajar para apoyar el desarrollo de la industria química con materiales, servicios y valores profesionales, en la búsqueda permanente de oportunidades de negocios que nos permitan crecer para brindar al mercado una gama completa de productos.";
