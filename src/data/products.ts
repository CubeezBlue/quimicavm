import catRopa from "@/assets/cat-ropa.jpg";
import catAutomotor from "@/assets/cat-automotor.jpg";
import catPileta from "@/assets/cat-pileta.jpg";
import prodMopas from "@/assets/prod-mopas.jpg";
import prodCepillos from "@/assets/prod-cepillos.jpg";
import prodInsecticida from "@/assets/prod-insecticida.jpg";
import prodDifusores from "@/assets/prod-difusores.jpg";
import prodLimpiavidrios from "@/assets/prod-limpiavidrios.jpg";
import prodBotellas from "@/assets/prod-botellas.jpg";
import prodEnvases from "@/assets/prod-envases.jpg";
import prodSahumerios from "@/assets/prod-sahumerios.jpg";

export type Product = {
  name: string;
  sizes?: string[];
  variants?: string[];
};

export type Category = {
  slug: string;
  name: string;
  short: string;
  description: string;
  image: string;
  products: Product[];
};


export const categories: Category[] = [
  {
    slug: "acondicionadores-ropa",
    name: "Acondicionadores para Ropa",
    short: "Jabones líquidos, suavizantes, lavandinas y quitamanchas para el cuidado de la ropa.",
    description:
      "Línea completa para lavandería: jabones líquidos concentrados, suavizantes en múltiples fragancias, perfumes para ropa y quitamanchas profesionales.",
    image: catRopa,
    products: [
      { name: "Jabón Líquido B/E (Tipo Ariel 8% mat. activa)", sizes: ["5 L", "10 L", "20 L"] },
      { name: "Jabón Líquido con Suavizante B/E (Tipo Ala)", sizes: ["5 L", "10 L", "20 L"] },
      { name: "Jabón Extra (c/ suavizante y desmanchante)", sizes: ["5 L", "10 L", "20 L"] },
      { name: "Jabón Líquido B/E Económico (5% materia activa)", sizes: ["5 L", "10 L", "20 L"] },
      {
        name: "Suavizante para Ropa",
        sizes: ["5 L", "10 L", "20 L"],
        variants: ["Celeste", "Blanco", "Amarillo", "Rosa"],
      },
      { name: "Camellito B/E L.P.U." },
      { name: "Camellito A/E L.P.U." },
      { name: "Lavandina Ropa Blanca L.P.U." },
      { name: "Lavandina Ropa Color (1 L + 9 L de agua)" },
      { name: "Perfume Ropa al Agua L.P.U." },
      {
        name: "Perfume Ropa al Alcohol L.P.U.",
        variants: [
          "Coniglio", "Revivere", "Sedosa Primavera", "Bebé", "Caricias de Bebé",
          "Suavidad de Algodón", "Comfort", "Camila", "Ticket", "Vainilla-Coco",
          "Sueños", "Fresh",
        ],
      },
      { name: "Jabón en Polvo B/E y A/E (Tipo Skip)" },
      { name: "Quitamancha Cremoso y Perfumado L.P.U." },
      { name: "Quitamancha Solvente (1+3)" },
      { name: "Quitamancha Oxi L.P.U." },
      { name: "Apresto Plancha Fácil L.P.U." },
    ],
  },
  {
    slug: "acondicionadores-piso",
    name: "Acondicionadores para Piso",
    short: "Ceras autobrillo, líquidos de lampazo y removedores para todo tipo de pisos.",
    description:
      "Ceras autobrillo en distintas tonalidades, líneas profesionales y soluciones para pisos de madera, mosaico y porcelanato.",
    image: prodMopas,
    products: [
      { name: "Cera Autobrillo Incolora Base (1+3)" },
      { name: "Cera Autobrillo Roja y Negra Base (1+3)" },
      { name: "Cera Autobrillo Incolora L.P.U." },
      { name: "Cera Autobrillo Roja y Negra L.P.U." },
      { name: "Cera \"8 M\" Incolora L.P.U. (Profesional)" },
      { name: "Cera \"8 M\" Roja y Negra L.P.U. (Profesional)" },
      { name: "Cera Tipo Blem Incolora L.P.U." },
      { name: "Cera Tipo Blem Roja y Negra L.P.U." },
      { name: "Brillo al Balde L.P.U." },
      {
        name: "Cera para Pisos de Madera al Solvente",
        variants: ["Roble Claro", "Roble Oscuro", "Neutro"],
      },
      { name: "Removedor de Ceras" },
      { name: "Líquido de Lampazo Siliconado y Perfumado L.P.U." },
      { name: "Líquido de Lampazo Plus L.P.U." },
    ],
  },
  {
    slug: "articulos-limpieza-varios",
    name: "Artículos de Limpieza Varios",
    short: "Escobillones, esponjas, trapos, bolsas, mopas y accesorios para la limpieza diaria.",
    description:
      "Todo lo que necesitás para equipar tu negocio o tu casa: papeles, descartables, mopas, broches, rejillas y mucho más.",
    image: prodCepillos,
    products: [
      { name: "Antorchas para Patios" },
      { name: "Balerinas de Colores (super absorbentes)" },
      { name: "Bolsas de Residuos \"MP\"" },
      { name: "Bolsas Consorcio 60x90 \"MP\"" },
      { name: "Bolsas Consorcio 85x110 \"MP\"" },
      { name: "Broches Plásticos por Docena" },
      { name: "Escobillón Alpha" },
      { name: "Esponja Cuadriculada Lava Platos" },
      { name: "Esponja Acerada" },
      { name: "Goma de Piso Doble (varios colores)" },
      { name: "Mopas para Pisos Gris \"Duramas\"" },
      { name: "Papel Higiénico x 4 un. \"Elegante\"" },
      { name: "Papel Servilleta x 3 un. \"Elegante\"" },
      { name: "Gatillos Universal Profesional" },
      { name: "Gatillos con Envase (1/2 L)" },
      { name: "Rejilla Liviana 100% Algodón" },
      { name: "Rejilla Pabilo Pesado 100% Algodón" },
      { name: "Trapos de Piso Gris \"Duramas\"" },
      { name: "Líquido para Antorchas" },
    ],
  },
  {
    slug: "cloro-insecticidas",
    name: "Cloro e Insecticidas",
    short: "Cloro puro, lavandinas concentradas, creolina y insecticidas profesionales.",
    description:
      "Productos de alta concentración para desinfección y control de plagas, con presentaciones de 5, 10 y 20 litros.",
    image: prodInsecticida,
    products: [
      { name: "Cloro Puro 100% (1 + 1½ de agua)", sizes: ["5 L", "10 L", "20 L"] },
      { name: "Lavandina 50% L.P.U. (Tipo Ayudín)", sizes: ["5 L", "10 L", "20 L"] },
      { name: "Derribante Concentrado 1+140" },
      { name: "Creolina 1+1 de agua (Tipo Fluido)" },
      { name: "Insecticida Tipo Flit L.P.U." },
      { name: "Repelente Perros y Gatos L.P.U." },
      {
        name: "Aditivo Perfumante para Lavandina (1 en 20 L)",
        variants: ["Fragancia Lavanda", "Fragancia Pino"],
      },
    ],
  },
  {
    slug: "desodorantes",
    name: "Desodorantes Líquidos Concentrados",
    short: "Más de 20 fragancias en dilución 1+80 para ambientar y desodorizar.",
    description:
      "Desodorantes concentrados 1+80 listos para diluir y envasar. Aroma persistente y rendimiento profesional.",
    image: prodDifusores,
    products: [
      { name: "Desodorante Pino 1+80" },
      { name: "Desodorante Pino Lux 1+80" },
      { name: "Desodorante Procenex 1+80" },
      { name: "Desodorante Citronella Amarilla 1+80" },
      { name: "Desodorante Limón 1+80" },
      { name: "Desodorante Lavanda 1+80" },
      { name: "Desodorante Lysoform 1+80" },
      { name: "Desodorante Cherry 1+80" },
      { name: "Desodorante Arpeage 1+80" },
      { name: "Desodorante Uva Italiana 1+80" },
      { name: "Desodorante Campos 1+80" },
      { name: "Desodorante Frutilla 1+80" },
      { name: "Desodorante Rouse 1+80" },
      { name: "Desodorante Naranja 1+80" },
      { name: "Desodorante Marina 1+80" },
      { name: "Desodorante Bosque de Bambú 1+80" },
      { name: "Desodorante Floral 1+80" },
      { name: "Desodorante Cítrico 1+80" },
      { name: "Desodorante Citrus 1+80" },
      { name: "Desodorante Espadol 1+80" },
      { name: "Desodorante Primavera 1+80" },
      { name: "Desodorante Brisa del Campo 1+80" },
    ],
  },
  {
    slug: "desengrasantes",
    name: "Desengrasantes y Limpiadores Líquidos",
    short: "Desengrasantes, limpia vidrios, limpia hornos, destapacañerías y lustramuebles.",
    description:
      "Línea profesional para cocinas, baños y mantenimiento general. Concentrados y listos para usar.",
    image: prodLimpiavidrios,
    products: [
      { name: "Desengrasante c/Limón L.P.U." },
      { name: "Desengrasante Concentrado Rojo 1+3" },
      { name: "Desengrasante Rojo L.P.U." },
      { name: "Desengrasante c/Amoníaco 1+1" },
      { name: "Desengrasante Cremoso (Tipo Cif)" },
      { name: "Lavandina en Gel L.P.U." },
      { name: "Limpia Inodoros L.P.U." },
      { name: "Limpia Vidrios Concentrado 1+9" },
      { name: "Limpia Hornos L.P.U." },
      { name: "Quitasarro Líquido L.P.U." },
      { name: "Limpia Alfombras y Tapizados L.P.U." },
      { name: "Destapacañerías L.P.U." },
      { name: "Lustramuebles al Solvente L.P.U." },
      { name: "Lustramuebles Cremoso L.P.U." },
    ],
  },
  {
    slug: "detergentes",
    name: "Detergentes Concentrados",
    short: "Detergentes nacarados, cremosos y cristal para uso doméstico y profesional.",
    description:
      "Detergentes con distintos niveles de concentración y formulación, desde piel sensible hasta uso intensivo.",
    image: prodBotellas,
    products: [
      { name: "Detergente 30% 1+2" },
      { name: "Detergente Nacarado L.P.U. (Piel Sensible)" },
      { name: "Detergente Cremoso L.P.U. (con Ceramidas)" },
      { name: "Detergente Cristal Limón L.P.U." },
      { name: "Detergente Cristal (color a gusto)" },
    ],
  },
  {
    slug: "linea-automotor",
    name: "Línea Automotor",
    short: "Shampoo, siliconas, renovadores, desengrasantes y perfumes para el auto.",
    description:
      "Productos para lavadero, gomería y cuidado integral del vehículo. Calidad profesional.",
    image: catAutomotor,
    products: [
      { name: "Shampoo para Auto Siliconado L.P.U." },
      { name: "Renovador de Caucho L.P.U." },
      { name: "Renovador de Caucho Plus L.P.U." },
      { name: "Silicona para Tableros y Plásticos" },
      { name: "Desengrasante de Motor L.P.U." },
      { name: "Líquido Limpia Parabrisas L.P.U." },
      { name: "Desengrasante Lava Carrocería L.P.U. (Lava Fácil)" },
      { name: "Perfume Auto Concentrado (5 L o más) L.P.U." },
      {
        name: "Perfume Auto Concentrado envasado por litro",
        variants: ["Coco-Vainilla", "Citric", "Cony", "Ommo", "Lavanda", "Stone", "Kenzo"],
      },
    ],
  },
  {
    slug: "productos-pileta",
    name: "Productos para Pileta",
    short: "Cloro en pastillas y granulado, clarificantes, alguicidas y accesorios.",
    description:
      "Línea completa para mantener tu pileta cristalina toda la temporada: químicos, dosificadores y accesorios.",
    image: catPileta,
    products: [
      { name: "Pastilla de Cloro 50 g" },
      { name: "Pastilla de Cloro Triple Acción 200 g" },
      { name: "Cloro Granulado" },
      { name: "Precipitante (decantador) 1 en 100.000 L" },
      { name: "Clarificante 1 en 100.000 L" },
      { name: "Alguicida 1 en 100.000 L" },
      { name: "Regulador de pH 1 en 10.000 (para bajar 1 punto)" },
      { name: "Clarificador envasado por 1 L con etiqueta" },
      { name: "Alguicida envasado por 1 L con etiqueta" },
      { name: "Regulador de pH envasado con etiqueta" },
      { name: "Boya Dosificadora Grande" },
      { name: "Boya Dosificadora Chica" },
      { name: "Saca Bichos Plástico" },
      { name: "Cabo de Aluminio Saca Bichos" },
    ],
  },
  {
    slug: "productos-varios",
    name: "Productos Varios",
    short: "Perfumes ambientales, jabones de tocador, alcohol en gel y envases.",
    description:
      "Una línea diversa para complementar el catálogo: cuidado personal, aromatización de ambientes y envases vacíos.",
    image: prodEnvases,
    products: [
      { name: "Antiespumante Concentrado 1+100" },
      { name: "Alcohol Industrial" },
      { name: "Perfume Ambiental Limón y Lavanda L.P.U." },
      { name: "Perfume Ambiental Vainilla, Coco y Stone L.P.U." },
      { name: "Perfume Ambiental Ommo L.P.U." },
      { name: "Perfume Ambiental Cony L.P.U." },
      { name: "Jabón Tocador Líquido Cereza L.P.U." },
      { name: "Jabón Tocador Líquido Violeta L.P.U." },
      { name: "Jabón Tocador Líquido Vainilla Coco L.P.U." },
      { name: "Jabón Tocador Líquido Durazno L.P.U." },
      { name: "Jabón Tocador Líquido Manzana L.P.U." },
      { name: "Jabón Tocador Líquido Perlado (Tipo Dove) L.P.U." },
      { name: "Jabón Tocador Líquido Tipo Lux L.P.U." },
      { name: "Jabón Tocador Líquido Antibacterial (Tipo Espadol) L.P.U." },
      { name: "Gel de Ducha Corporal L.P.U. (Tipo Pon's)" },
      { name: "Shampoo para Perros L.P.U. (Anti pulgas)" },
      { name: "Alcohol en Gel L.P.U." },
      { name: "Naftalinas por kg (en bolillas)" },
      { name: "Repuestos de Máquina \"Arome Fin\" x 5 un." },
      { name: "Repuestos para Máquinas x 10 un." },
      { name: "Bidones de 5 L Nuevos" },
      { name: "Bidón de 10 L Nuevo" },
      { name: "Bidón de 20 L Nuevo" },
    ],
  },
  {
    slug: "nuevos-productos",
    name: "Nuevos Productos",
    short: "Difusores, aceites esenciales, pasta limpia manos y novedades del catálogo.",
    description:
      "Las últimas incorporaciones a nuestra línea: aceites difusores, hornillos, pasta limpia manos y más.",
    image: prodSahumerios,
    products: [
      {
        name: "Aceite Difusor x ¼",
        variants: [
          "Cereza", "Cítrico", "Incienzo", "Coni", "Lavanda",
          "Limón", "Mirra", "Mistick", "Sándalo", "Uva", "Vaicoco",
        ],
      },
      { name: "Envase Plástico Difusor 0,125 cc" },
      { name: "Varillas de Ratán Difusor (mínimo 5 por difusor)" },
      {
        name: "Aceites Esenciales para Hornillos 20 cc",
        variants: [
          "Cereza", "Cítrico", "Incienzo", "Lavanda", "Limón",
          "Mirra", "Mistick", "Sándalo", "Vaicoco",
        ],
      },
      { name: "Polvo Limpiador T/Odex (mínimo de compra)" },
      { name: "Pote Polvo Limpiador con Rejilla Vertedera x 0,400 g" },
      { name: "Pasta Limpia Manos · Pote x 5 kg" },
      { name: "Pasta Limpia Manos · Suelto x kg" },
      { name: "Pasta Limpia Manos · Pote x ½ kg" },
      { name: "Envase Plástico para Jabón 0,220 cc" },
      { name: "Envase Plástico Atomizador 0,125 cc" },
      { name: "Perfume Ambiental Kenzo x L" },
      { name: "Perfume Ambiental Kenzo x 5 L" },
      { name: "Creolina Envasada x L (1+1)" },
      { name: "Silicona para Auto Envasada x L L.P.U." },
    ],
  },
];

export const getCategory = (slug: string) =>
  categories.find((c) => c.slug === slug);
