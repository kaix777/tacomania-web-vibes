// Tacos
import tacoPollo from "@/assets/taco-pollo.jpg";
import tacoTernera from "@/assets/taco-ternera.jpg";
import tacoMixto from "@/assets/taco-mixto.jpg";
import tacoTenders from "@/assets/taco-tenders.jpg";
import tacoCordon from "@/assets/taco-cordon.jpg";
import tacoNuggets from "@/assets/taco-nuggets.jpg";
import tacoFrankfurt from "@/assets/taco-frankfurt.jpg";
import tacoShawarma from "@/assets/taco-shawarma.jpg";
import tacoAlGusto from "@/assets/taco-al-gusto.jpg";

// Hamburguesas
import burgerSimple from "@/assets/burger-simple.jpg";
import burgerCheese from "@/assets/burger-cheese.jpg";
import burgerCompleta from "@/assets/burger-completa.jpg";

// Perritos
import hotdogSimple from "@/assets/hotdog-simple.jpg";
import hotdogCompleto from "@/assets/hotdog-completo.jpg";
import hotdogLocura from "@/assets/hotdog-locura.jpg";

// Pizzas
import pizzaMargarita from "@/assets/pizza.jpg";
import pizzaProsciutto from "@/assets/pizza-prosciutto.jpg";
import pizzaPepperoni from "@/assets/pizza-pepperoni.jpg";
import pizzaTuna from "@/assets/pizza-tuna.jpg";
import pizzaBbq from "@/assets/pizza-bbq.jpg";
import pizzaCarbonara from "@/assets/pizza-carbonara.jpg";
import pizzaTacomania from "@/assets/pizza-tacomania.jpg";

// Complementos
import tenders from "@/assets/tenders.jpg";
import wings from "@/assets/wings.jpg";
import nuggets from "@/assets/nuggets.jpg";
import cheeseSticks from "@/assets/cheese-sticks.jpg";
import supercombo from "@/assets/supercombo.jpg";

// Patatas
import fries from "@/assets/fries.jpg";
import kebabPlate from "@/assets/kebab-plate.jpg";
import kapsalon from "@/assets/kapsalon.jpg";
import salchipapas from "@/assets/salchipapas.jpg";
import friesS from "@/assets/fries-s.jpg";
import friesM from "@/assets/fries-m.jpg";
import friesL from "@/assets/fries-l.jpg";

// Bebidas
import soda from "@/assets/soda.jpg";
import water from "@/assets/water.jpg";

export const BUSINESS = {
  name: "Tacomanía",
  slogan: "Sabor en cada bocado",
  tagline: "Por la noche y por el día",
  phoneDisplay: "643 55 38 06",
  phoneHref: "tel:+34643553806",
  whatsappBase: "https://wa.me/34643553806",
  addressLine1: "Avda. Isabel Manoja nº21",
  addressLine2: "Torremolinos, Málaga",
  schedule: "Todos los días · 19:00 – 02:00",
  deliveryText: "Hacemos pedidos a domicilio",
  deliveryPrice: "2,00 €",
  deliveryOutsideMin: "25,00 €",
  menuUpgradePrice: "+3,00 €",
  menuUpgradeDesc: "Cualquier plato en Menú: incluye patatas y bebida",
} as const;

export function getWhatsAppOrderUrl(productName?: string) {
  const text = productName
    ? `Hola Tacomanía, me gustaría pedir: ${productName}`
    : "Hola Tacomanía, me gustaría hacer un pedido";
  return `${BUSINESS.whatsappBase}?text=${encodeURIComponent(text)}`;
}

export type MenuItem = {
  name: string;
  desc?: string;
  price: string;
  image: string;
  tag?: string;
  canBeMenu?: boolean;
};

export type MenuGroup = {
  title?: string;
  items: MenuItem[];
};

export type MenuExtra = {
  title: string;
  badge?: string;
  lines: string[];
};

export type MenuCategoryId =
  | "tacos"
  | "hamburguesas"
  | "perritos"
  | "pizzas"
  | "complementos"
  | "patatas"
  | "bebidas";

export type MenuSectionData = {
  id: MenuCategoryId;
  number: string;
  title: string;
  kicker: string;
  intro?: string;
  groups: MenuGroup[];
  extras?: MenuExtra[];
};

export const menuSections: MenuSectionData[] = [
  {
    id: "tacos",
    number: "01",
    title: "Tacos",
    kicker: "Estilo French Taco",
    intro:
      "Tortilla prensada en plancha, queso fundido, patatas dentro y nuestras salsas de la casa.",
    groups: [
      {
        items: [
          {
            name: "Taco Pollo",
            price: "6,50 €",
            desc: "Pollo marinado, patatas, queso fundido, salsa andalouse y salsa Tacomanía.",
            image: tacoPollo,
            canBeMenu: true,
          },
          {
            name: "Taco Ternera",
            price: "7,50 €",
            tag: "Top",
            desc: "Ternera, patatas, queso fundido, salsa andalouse y salsa Tacomanía.",
            image: tacoTernera,
            canBeMenu: true,
          },
          {
            name: "Taco Mixto",
            price: "7,00 €",
            desc: "Pollo marinado, ternera, patatas, queso fundido, salsa andalouse y salsa Tacomanía.",
            image: tacoMixto,
            canBeMenu: true,
          },
          {
            name: "Taco Tenders",
            price: "7,00 €",
            desc: "Pollo crispy, patatas, queso fundido, salsa andalouse y salsa Tacomanía.",
            image: tacoTenders,
            canBeMenu: true,
          },
          {
            name: "Taco Cordon Blue",
            price: "6,50 €",
            desc: "Cordon bleu, jamón, patatas, queso fundido, salsa andalouse y salsa Tacomanía.",
            image: tacoCordon,
            canBeMenu: true,
          },
          {
            name: "Taco Nuggets",
            price: "6,00 €",
            desc: "Nuggets crujientes, patatas, queso fundido, salsa andalouse y salsa Tacomanía.",
            image: tacoNuggets,
            canBeMenu: true,
          },
          {
            name: "Taco Frankfurt",
            price: "6,00 €",
            desc: "Salchicha frankfurt, patatas, queso fundido, cebolla crispy y salsas de la casa.",
            image: tacoFrankfurt,
            canBeMenu: true,
          },
          {
            name: "Taco Shawarma",
            price: "6,50 €",
            tag: "Top",
            desc: "Carne shawarma especiada, patatas, queso fundido, salsa de yogur y salsa Tacomanía.",
            image: tacoShawarma,
            canBeMenu: true,
          },
          {
            name: "Taco al Gusto",
            price: "8,00 €",
            tag: "Nuevo",
            desc: "Personalízalo a tu manera con tus carnes, toppings y salsas favoritas.",
            image: tacoAlGusto,
            canBeMenu: true,
          },
        ],
      },
    ],
    extras: [
      {
        title: "Suplementos",
        badge: "Personaliza tu taco",
        lines: [
          "Tamaño L: +2,00 €",
          "Tamaño XL: +4,00 €",
          "Gratinado: +1,00 €",
          "Hazlo Menú (+3,00 €): añade patatas y bebida a cualquier plato.",
        ],
      },
    ],
  },
  {
    id: "hamburguesas",
    number: "02",
    title: "Hamburguesas",
    kicker: "Jugosas a la plancha",
    intro:
      "Carne recién hecha a la plancha en pan tierno tostado. Añade tus extras favoritos o pídela en menú.",
    groups: [
      {
        items: [
          {
            name: "Hamburguesa Simple",
            price: "5,00 €",
            desc: "Medallón de carne jugoso a la plancha en pan tostado con salsa.",
            image: burgerSimple,
            canBeMenu: true,
          },
          {
            name: "Hamburguesa Con Queso",
            price: "5,50 €",
            desc: "Medallón de carne jugoso con queso fundido en pan tostado.",
            image: burgerCheese,
            canBeMenu: true,
          },
          {
            name: "Hamburguesa Completa",
            price: "7,00 €",
            tag: "Top",
            desc: "Carne a la plancha, queso fundido, bacon crujiente, vegetales frescos y salsa especial.",
            image: burgerCompleta,
            canBeMenu: true,
          },
        ],
      },
    ],
    extras: [
      {
        title: "Extras para hamburguesas",
        badge: "Añade más sabor",
        lines: [
          "Medallón de carne extra: +2,00 €",
          "Bacon crujiente: +0,50 €",
          "Queso extra: +0,50 €",
          "Hazlo Menú (+3,00 €): incluye patatas y bebida.",
        ],
      },
    ],
  },
  {
    id: "perritos",
    number: "03",
    title: "Perritos",
    kicker: "Street food caliente",
    intro:
      "Salchicha jugosa en pan suave recién calentado, desde el clásico hasta nuestra versión más loca.",
    groups: [
      {
        items: [
          {
            name: "Perrito Simple",
            price: "3,50 €",
            desc: "Salchicha frankfurt en pan tierno con salsas clásicas.",
            image: hotdogSimple,
            canBeMenu: true,
          },
          {
            name: "Perrito Completo",
            price: "4,50 €",
            desc: "Salchicha frankfurt, queso fundido, cebolla crispy y combinación de salsas.",
            image: hotdogCompleto,
            canBeMenu: true,
          },
          {
            name: "Perrito Locura",
            price: "5,50 €",
            tag: "Top",
            desc: "Con carne de hamburguesa en vez de salchicha, queso fundido, bacon, patatas paja y salsas especiales.",
            image: hotdogLocura,
            canBeMenu: true,
          },
        ],
      },
    ],
  },
  {
    id: "pizzas",
    number: "04",
    title: "Pizzas",
    kicker: "Masa fina y crujiente",
    intro: "Horneadas al momento con queso fundido y los mejores ingredientes.",
    groups: [
      {
        items: [
          {
            name: "Margarita",
            price: "7,00 €",
            desc: "Salsa de tomate, mozzarella fundida y orégano.",
            image: pizzaMargarita,
            canBeMenu: true,
          },
          {
            name: "Prosciutto",
            price: "8,00 €",
            desc: "Tomate, mozzarella y jamón york.",
            image: pizzaProsciutto,
            canBeMenu: true,
          },
          {
            name: "Shawarma",
            price: "8,00 €",
            desc: "Tomate, mozzarella, carne shawarma especiada y toque de salsa.",
            image: pizzaBbq,
            canBeMenu: true,
          },
          {
            name: "Pepperoni",
            price: "8,00 €",
            desc: "Tomate, mozzarella y abundante pepperoni crujiente.",
            image: pizzaPepperoni,
            canBeMenu: true,
          },
          {
            name: "Atún",
            price: "9,00 €",
            desc: "Tomate, mozzarella, atún y cebolla.",
            image: pizzaTuna,
            canBeMenu: true,
          },
          {
            name: "Frankfurt",
            price: "8,00 €",
            desc: "Tomate, mozzarella y rodajas de salchicha frankfurt.",
            image: pizzaPepperoni,
            canBeMenu: true,
          },
          {
            name: "Barbacoa",
            price: "10,00 €",
            desc: "Carne picada, salchicha, jamón, mozzarella y salsa barbacoa.",
            image: pizzaBbq,
            canBeMenu: true,
          },
          {
            name: "Carbonara",
            price: "10,00 €",
            desc: "Salsa carbonara cremosa, bacon y mozzarella fundida.",
            image: pizzaCarbonara,
            canBeMenu: true,
          },
          {
            name: "Tacomanía",
            price: "10,00 €",
            tag: "Top",
            desc: "Pollo marinado, ternera, mozzarella y salsa andalouse de la casa.",
            image: pizzaTacomania,
            canBeMenu: true,
          },
        ],
      },
    ],
  },
  {
    id: "complementos",
    number: "05",
    title: "Complementos",
    kicker: "Crujientes para picar",
    intro: "Ideales para compartir o redondear tu pedido.",
    groups: [
      {
        items: [
          {
            name: "Tenders",
            price: "4,50 €",
            desc: "Tiras de pechuga de pollo rebozadas súper crujientes.",
            image: tenders,
          },
          {
            name: "Alitas",
            price: "4,50 €",
            desc: "Alitas de pollo doradas y jugosas recién hechas.",
            image: wings,
          },
          {
            name: "Nuggets",
            price: "3,50 €",
            desc: "Nuggets de pollo crujientes por fuera y tiernos por dentro.",
            image: nuggets,
          },
          {
            name: "Palos de queso",
            price: "3,50 €",
            desc: "Crujientes fingers de mozzarella fundida al instante.",
            image: cheeseSticks,
          },
          {
            name: "Supercombo",
            price: "10,00 €",
            tag: "Top",
            desc: "Nuggets, tenders, palos de queso, alitas, patatas, carne a elegir y dos salsas.",
            image: supercombo,
          },
        ],
      },
    ],
  },
  {
    id: "patatas",
    number: "06",
    title: "Patatas",
    kicker: "Crujientes y cargadas",
    groups: [
      {
        items: [
          {
            name: "Ración normal",
            price: "2,50 €",
            desc: "Patatas fritas doradas y crujientes, recién hechas.",
            image: fries,
          },
          {
            name: "Plato kebab",
            price: "6,50 €",
            desc: "Base de patatas fritas con carne kebab, verduras y salsas.",
            image: kebabPlate,
          },
          {
            name: "Kapsalon",
            price: "6,50 €",
            tag: "Top",
            desc: "Patatas fritas, carne kebab, queso fundido gratinado y salsas.",
            image: kapsalon,
          },
          {
            name: "Salchipapa",
            price: "5,00 €",
            desc: "Patatas fritas con salchicha troceada, ketchup y mayonesa.",
            image: salchipapas,
          },
        ],
      },
      {
        title: "Crea tus patatas",
        items: [
          {
            name: "Tamaño S",
            price: "4,00 €",
            desc: "1 salsa y 1 topping a elegir.",
            image: friesS,
          },
          {
            name: "Tamaño M",
            price: "6,00 €",
            desc: "2 salsas y 2 toppings a elegir.",
            image: friesM,
          },
          {
            name: "Tamaño L",
            price: "8,00 €",
            desc: "3 salsas y 3 toppings a elegir.",
            image: friesL,
          },
        ],
      },
    ],
  },
  {
    id: "bebidas",
    number: "07",
    title: "Bebidas",
    kicker: "Bien frías",
    groups: [
      {
        items: [
          {
            name: "Refrescos",
            price: "2,00 €",
            desc: "Coca-Cola, Fanta, Sprite y más sabores bien fríos.",
            image: soda,
          },
          {
            name: "Agua",
            price: "1,50 €",
            desc: "Botella de agua mineral fría.",
            image: water,
          },
        ],
      },
    ],
  },
];

/**
 * Platos destacados que se muestran en el INICIO.
 * Sincronizados con la nueva carta.
 */
export const favorites = [
  {
    name: "Taco Ternera",
    description:
      "Ternera, patatas, queso fundido, salsa andalouse y salsa Tacomanía.",
    price: "7,50 €",
    image: tacoTernera,
    tag: "Top",
    canBeMenu: true,
  },
  {
    name: "Taco al Gusto",
    description:
      "Personalízalo a tu manera con tus carnes, toppings y salsas favoritas.",
    price: "8,00 €",
    image: tacoAlGusto,
    tag: "Nuevo",
    canBeMenu: true,
  },
  {
    name: "Hamburguesa Completa",
    description:
      "Carne a la plancha, queso fundido, bacon crujiente, vegetales frescos y salsa especial.",
    price: "7,00 €",
    image: burgerCompleta,
    tag: "Top",
    canBeMenu: true,
  },
  {
    name: "Perrito Locura",
    description:
      "Con carne de hamburguesa en vez de salchicha, queso fundido, bacon, patatas paja y salsas especiales.",
    price: "5,50 €",
    image: hotdogLocura,
    tag: "Nuevo",
    canBeMenu: true,
  },
  {
    name: "Pizza Tacomanía",
    description: "Pollo marinado, ternera, mozzarella y salsa andalouse de la casa.",
    price: "10,00 €",
    image: pizzaTacomania,
    tag: "Top",
    canBeMenu: true,
  },
  {
    name: "Supercombo",
    description:
      "Nuggets, tenders, palos de queso, alitas, patatas, carne a elegir y dos salsas.",
    price: "10,00 €",
    image: supercombo,
    tag: "Para compartir",
    canBeMenu: false,
  },
] as const;
