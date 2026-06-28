import vm1 from "@/assets/vm-1.webp";
import vm2 from "@/assets/vm-2.webp";
import vm3 from "@/assets/vm-3.webp";
import vm4 from "@/assets/vm-4.webp";
import cba1 from "@/assets/cba-1.webp";
import cba2 from "@/assets/cba-2.webp";
import cba3 from "@/assets/cba-3.webp";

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
    address: "Villa María, Córdoba, Argentina",
    hours: "Lun a Vie · 8:00 a 12:00 y 15:00 a 19:00",
    phone: site.phoneDisplay,
    whatsapp: site.whatsappDisplay,
    mapsQuery: "Química VM Villa María",
    mapsUrl: "https://share.google/1GMcxJFzl6K8Aeeps",
    intro:
      "Nuestra casa central nació en Villa María hace más de tres años. Acá funciona la fábrica donde elaboramos cada uno de nuestros productos y el autoservicio mayorista y minorista, con atención personalizada y depósito propio para entregar al instante.",
    highlights: [
      "Fábrica y depósito propio",
      "Autoservicio mayorista y minorista",
      "Atención personalizada en mostrador",
      "Reparto a domicilio en la ciudad",
    ],
    images: [
      { src: vm1, alt: "Frente del local de Química VM en Villa María" },
      { src: vm2, alt: "Sucursal Villa María — entrada y exhibidores" },
      { src: vm3, alt: "Interior del depósito de Química VM con productos" },
      { src: vm4, alt: "Cartel de autoservicio mayorista de Química VM" },
    ],
  },
  {
    slug: "cordoba",
    name: "Sucursal — Córdoba Capital",
    city: "Córdoba Capital",
    address: "Córdoba Capital, Argentina",
    hours: "Lun a Vie · 8:00 a 12:00 y 15:00 a 19:00",
    phone: site.phoneDisplay,
    whatsapp: site.whatsappDisplay,
    mapsQuery: "Química VM Córdoba",
    mapsUrl: "https://share.google/myI8e2MGMRAmX7lJI",
    intro:
      "Nuestra apertura más reciente: una sucursal en Córdoba Capital pensada para estar más cerca de los clientes de la ciudad y alrededores. Acá ofrecemos toda la línea Química VM, con el mismo nivel de asesoramiento y atención que nos caracteriza.",
    highlights: [
      "Cobertura para Córdoba Capital y zona",
      "Toda la línea de productos disponible",
      "Asesoramiento técnico al cliente",
      "Atención mayorista y minorista",
    ],
    images: [
      { src: cba1, alt: "Frente de la sucursal de Química VM en Córdoba" },
      { src: cba2, alt: "Fábrica Química VM — fachada del portón azul" },
      { src: cba3, alt: "Edificio de Química VM en Córdoba Capital" },
    ],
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
