import {
  Flame,
  Salad,
  Beef,
  IceCreamBowl,
  Coffee,
  GlassWater,
  Martini,
  Beer,
  Sandwich,
  Dog,
  UtensilsCrossed,
  Soup,
} from 'lucide-react';
import { type Category, type MenuItem } from '@/types';

export const categories: Category[] = [
  'Hamburguesas',
  'Perros',
  'Patacones',
  'Sandwiches',
  'Papas',
  'Carnes',
  'Ensaladas',
  'Porciones',
  'Helados',
  'Bebidas Calientes',
  'Limonadas',
  'Sodas',
  'Granizados',
  'Gaseosas',
  'Vinos de Verano',
  'Cervezas',
];

export const menuItems: MenuItem[] = [
  // =========================
  // PAPAS
  // =========================

  {
    id: 'salchipapa',
    name: 'Salchipapa',
    description:
      'Papas a la francesa, salchicha americana, queso, papa ripio y salsas de la casa.',
    price: 18000,
    category: 'Papas',
    label: 'Clásica',
    icon: Flame,
    tone: 'ember',
    featured: true,
  },

  {
    id: 'choripapa',
    name: 'Choripapa',
    description:
      'Papas a la francesa, chorizo artesanal, queso, papa ripio y salsas de la casa.',
    price: 20000,
    category: 'Papas',
    label: 'Con chorizo',
    icon: Flame,
    tone: 'ember',
  },

  {
    id: 'papas-krakatoa',
    name: 'Papas Krakatoa',
    description:
      'Papas a la francesa, salchicha americana, chorizo artesanal, maíz, mermelada de tocineta, queso o pollo según tu elección.',
    price: 30000,
    category: 'Papas',
    label: 'Especialidad',
    icon: Flame,
    tone: 'ember',
    featured: true,
  },

  // =========================
  // ENSALADAS
  // =========================

  {
    id: 'ensalada-krakatoa',
    name: 'Ensalada Krakatoa',
    description:
      'Lechuga, tomate, pepino, jamón, queso, maíz, crotones de pan asado, pollo a la parrilla y vinagreta de la casa.',
    price: 28000,
    category: 'Ensaladas',
    label: 'Completa',
    icon: Salad,
    tone: 'leaf',
  },

  // =========================
  // PORCIONES
  // =========================

  {
    id: 'porcion-papa',
    name: 'Porción de papa',
    description: 'Porción de papa.',
    price: 5000,
    category: 'Porciones',
    label: 'Acompañamiento',
    icon: UtensilsCrossed,
    tone: 'ember',
  },

  {
    id: 'porcion-salchicha',
    name: 'Porción de salchicha',
    description: 'Porción de salchicha.',
    price: 2500,
    category: 'Porciones',
    label: 'Acompañamiento',
    icon: UtensilsCrossed,
    tone: 'ember',
  },

  {
    id: 'porcion-chorizo',
    name: 'Porción de chorizo',
    description: 'Porción de chorizo.',
    price: 4000,
    category: 'Porciones',
    label: 'Acompañamiento',
    icon: UtensilsCrossed,
    tone: 'ember',
  },

  {
    id: 'porcion-tungo',
    name: 'Porción de tungo',
    description: 'Porción de tungo.',
    price: 2500,
    category: 'Porciones',
    label: 'Acompañamiento',
    icon: UtensilsCrossed,
    tone: 'ember',
  },

  // =========================
  // BEBIDAS CALIENTES
  // =========================

  {
    id: 'americano',
    name: 'Americano',
    description: 'Café americano.',
    price: 4000,
    category: 'Bebidas Calientes',
    label: 'Café',
    icon: Coffee,
    tone: 'coffee',
  },

  {
    id: 'capuchino',
    name: 'Capuchino',
    description: 'Capuchino.',
    price: 8000,
    category: 'Bebidas Calientes',
    label: 'Café',
    icon: Coffee,
    tone: 'coffee',
  },

  {
    id: 'mocachino',
    name: 'Mocachino',
    description: 'Mocachino.',
    price: 9000,
    category: 'Bebidas Calientes',
    label: 'Café',
    icon: Coffee,
    tone: 'coffee',
  },

  // =========================
  // GASEOSAS
  // =========================

  {
    id: 'gaseosa-personal',
    name: 'Gaseosa Personal',
    description: 'Gaseosa personal.',
    price: 4000,
    category: 'Gaseosas',
    label: 'Refrescante',
    icon: GlassWater,
    tone: 'sky',
  },

  {
    id: 'agua-natural-gas',
    name: 'Agua Natural / Gas',
    description: 'Agua natural o con gas.',
    price: 3000,
    category: 'Gaseosas',
    label: 'Refrescante',
    icon: GlassWater,
    tone: 'sky',
  },

  {
    id: 'gaseosa-medio-litro',
    name: 'Gaseosa 1/2 L',
    description: 'Gaseosa de medio litro.',
    price: 10000,
    category: 'Gaseosas',
    label: 'Refrescante',
    icon: GlassWater,
    tone: 'sky',
  },

  // =========================
  // HELADOS
  // =========================

  {
    id: 'el-volcan',
    name: 'El Volcán',
    description: 'Brownie con helado y salsa de la casa.',
    price: 12000,
    category: 'Helados',
    label: 'Postre',
    icon: IceCreamBowl,
    tone: 'berry',
    featured: true,
  },

  {
    id: 'croohelado',
    name: 'Croohelado',
    description: 'Croissant con helado y salsa de la casa.',
    price: 16000,
    category: 'Helados',
    label: 'Postre',
    icon: IceCreamBowl,
    tone: 'berry',
  },

  {
    id: 'affogato',
    name: 'Affogato',
    description: 'Helado, espresso, chocolate y maní.',
    price: 15000,
    category: 'Helados',
    label: 'Postre',
    icon: IceCreamBowl,
    tone: 'coffee',
  },

  {
    id: 'tentacion',
    name: 'Tentación',
    description: 'Frapuchino con helado suave y gotas de whisky.',
    price: 18000,
    category: 'Helados',
    label: 'Especial',
    icon: IceCreamBowl,
    tone: 'berry',
    featured: true,
  },

  {
    id: 'infantil',
    name: 'Infantil',
    description: 'Vaso de helado suave con un topping y salsa.',
    price: 6000,
    category: 'Helados',
    label: 'Infantil',
    icon: IceCreamBowl,
    tone: 'berry',
  },

  // =========================
  // CARNES
  // =========================

  {
    id: 'ojo-de-bife',
    name: 'Ojo de Bife',
    description:
      'Medallones de res a la pimienta asados en sartén en mantequilla de ajo y romero, acompañado de papas a la francesa, tungo y ensalada de la casa.',
    price: 38000,
    category: 'Carnes',
    label: 'Especialidad',
    icon: Beef,
    tone: 'ember',
    image: '/images/menu/carnes/ojo-de-bife/image.jpg',
    featured: true,
  },

  {
    id: 'pollo-al-sarten',
    name: 'Pollo al Sartén',
    description:
      'Pierna pernil deshuesada asada al sartén en mantequilla de ajo, especies y peperoncini, acompañado de papa, tungo y ensalada de la casa.',
    price: 30000,
    category: 'Carnes',
    label: 'Pollo',
    icon: Beef,
    tone: 'ember',
  },

  {
    id: 'costillas-de-cerdo',
    name: 'Costillas de Cerdo',
    description:
      'Costillas de cerdo asadas y glaseadas en salsa agridulce de la casa acompañadas de papa a la francesa, tungo y ensalada de la casa.',
    price: 32000,
    category: 'Carnes',
    label: 'Cerdo',
    icon: Beef,
    tone: 'ember',
  },

  {
    id: 'picada-krakatoa',
    name: 'Picada Krakatoa',
    description:
      'Selección de nuestras tres carnes de la casa (res, pollo, costillas de cerdo), chorizo salteado en cebolla y pimentón, acompañado de papa, monedas de plátano y ensalada de la casa.',
    price: 35000,
    category: 'Carnes',
    label: 'Para compartir',
    icon: Beef,
    tone: 'ember',
    featured: true,
  },

  // =========================
  // SODAS
  // =========================

  {
    id: 'soda-patilla',
    name: 'Patilla',
    description: 'Soda de patilla.',
    price: 15000,
    category: 'Sodas',
    label: 'Refrescante',
    icon: GlassWater,
    tone: 'berry',
  },

  {
    id: 'soda-frutos-amarillos',
    name: 'Frutos Amarillos',
    description: 'Soda de frutos amarillos.',
    price: 16000,
    category: 'Sodas',
    label: 'Refrescante',
    icon: GlassWater,
    tone: 'citrus',
  },

  {
    id: 'soda-frutos-rojos',
    name: 'Frutos Rojos',
    description: 'Soda de frutos rojos.',
    price: 16000,
    category: 'Sodas',
    label: 'Refrescante',
    icon: GlassWater,
    tone: 'berry',
  },

  {
    id: 'soda-cafe',
    name: 'Café',
    description: 'Soda de café.',
    price: 12000,
    category: 'Sodas',
    label: 'Especial',
    icon: Coffee,
    tone: 'coffee',
  },

  // =========================
  // GRANIZADOS
  // =========================

  {
    id: 'granizados',
    name: 'Granizados',
    description:
      'Sabores disponibles: maracuyá, lulo, mango, mora, piña y guanábana.',
    price: 7000,
    category: 'Granizados',
    label: 'Varios sabores',
    icon: GlassWater,
    tone: 'citrus',
  },

  // =========================
  // LIMONADAS
  // =========================

  {
    id: 'limon-soda',
    name: 'LimónSoda',
    description: 'Limonada de limón con soda.',
    price: 12000,
    category: 'Limonadas',
    label: 'Refrescante',
    icon: GlassWater,
    tone: 'citrus',
  },

  {
    id: 'cerezada',
    name: 'Cerezada',
    description: 'Limonada cerezada.',
    price: 12000,
    category: 'Limonadas',
    label: 'Refrescante',
    icon: GlassWater,
    tone: 'berry',
  },

  {
    id: 'limonada-de-coco',
    name: 'De Coco',
    description: 'Limonada de coco.',
    price: 14000,
    category: 'Limonadas',
    label: 'Especial',
    icon: GlassWater,
    tone: 'coconut',
  },

  {
    id: 'limonada-brasilena',
    name: 'Brasileña',
    description: 'Limonada brasileña.',
    price: 14000,
    category: 'Limonadas',
    label: 'Especial',
    icon: GlassWater,
    tone: 'citrus',
  },

  // =========================
  // VINOS DE VERANO
  // =========================

  {
    id: 'tinto-de-verano',
    name: 'Tinto de Verano (Quatro)',
    description: 'Base de vino tinto.',
    price: 15000,
    category: 'Vinos de Verano',
    label: 'Cóctel',
    icon: Martini,
    tone: 'wine',
  },

  {
    id: 'calimocho',
    name: 'Calimocho (Cocacola)',
    description: 'Base de vino tinto.',
    price: 15000,
    category: 'Vinos de Verano',
    label: 'Cóctel',
    icon: Martini,
    tone: 'wine',
  },

  {
    id: 'tincho',
    name: 'Tincho (Ginger)',
    description: 'Base de vino tinto.',
    price: 15000,
    category: 'Vinos de Verano',
    label: 'Cóctel',
    icon: Martini,
    tone: 'wine',
  },

  {
    id: 'beer-spritz',
    name: 'Beer Spritz',
    description: 'Base de tequila y cerveza.',
    price: 20000,
    category: 'Vinos de Verano',
    label: 'Cóctel',
    icon: Martini,
    tone: 'wine',
  },

  {
    id: 'arquitecto',
    name: 'Arquitecto',
    description: 'Daiquiri granizado en base de tequila o ron.',
    price: 22000,
    category: 'Vinos de Verano',
    label: 'Especial',
    icon: Martini,
    tone: 'wine',
    featured: true,
  },

  // =========================
  // CERVEZAS
  // =========================

  {
    id: 'cola-y-pola-romana',
    name: 'Cola y Pola Romana',
    description: 'Cerveza.',
    price: 4000,
    category: 'Cervezas',
    label: 'Cerveza',
    icon: Beer,
    tone: 'gold',
  },

  {
    id: 'corona',
    name: 'Corona',
    description: 'Cerveza Corona.',
    price: 5500,
    category: 'Cervezas',
    label: 'Cerveza',
    icon: Beer,
    tone: 'gold',
  },

  {
    id: 'stella',
    name: 'Stella',
    description: 'Cerveza Stella.',
    price: 6000,
    category: 'Cervezas',
    label: 'Cerveza',
    icon: Beer,
    tone: 'gold',
  },

  {
    id: 'aguila-light',
    name: 'Águila Light',
    description: 'Cerveza Águila Light.',
    price: 5000,
    category: 'Cervezas',
    label: 'Cerveza',
    icon: Beer,
    tone: 'gold',
  },

  {
    id: 'club-colombia-trigo',
    name: 'Club Colombia Trigo',
    description: 'Cerveza Club Colombia Trigo.',
    price: 6500,
    category: 'Cervezas',
    label: 'Cerveza',
    icon: Beer,
    tone: 'gold',
  },

  {
    id: 'michelob',
    name: 'Michelob',
    description: 'Cerveza Michelob.',
    price: 4500,
    category: 'Cervezas',
    label: 'Cerveza',
    icon: Beer,
    tone: 'gold',
  },

  // =========================
  // HAMBURGUESAS
  // =========================

  {
    id: 'hamburguesa-sencilla',
    name: 'Hamburguesa Sencilla',
    description:
      '200 g de carne de res, lechuga, tomate, queso doble crema, piña caramelizada, cebolla grille, ripio de papa, pan Brioche y salsa de la casa. Acompañada con papas a la francesa.',
    price: 22000,
    category: 'Hamburguesas',
    label: 'Clásica',
    icon: Sandwich,
    tone: 'ember',
    image: '/images/menu/hamburguesas/hamburguesa-sencilla/image.jpg',
    featured: true,
  },

  {
    id: 'hamburguesa-gaucha',
    name: 'Hamburguesa Gaucha',
    description:
      '200 g de carne de res, lechuga, queso campesino, chorizo artesanal, chimichurri, papa ripio y salsa de la casa. Acompañada con papas a la francesa.',
    price: 26000,
    category: 'Hamburguesas',
    label: 'Especial',
    icon: Sandwich,
    tone: 'ember',
    image: '/images/menu/hamburguesas/hamburguesa-gaucha/image.jpg',
  },

  {
    id: 'hamburguesa-krakatoa',
    name: 'Hamburguesa Krakatoa',
    description:
      '200 g de carne de res, lechuga, mermelada de tocineta, queso campesino apanado, ripio de papa, pan Brioche y salsa de la casa. Acompañada con papas a la francesa.',
    price: 28000,
    category: 'Hamburguesas',
    label: 'Especialidad',
    icon: Sandwich,
    tone: 'ember',
    image: '/images/menu/hamburguesas/hamburguesa-krakatoa/image.jpg',
    featured: true,
  },

  {
    id: 'champi-queso',
    name: 'Champi Queso',
    description:
      '200 g de carne de res, cebolla grille, queso doble crema, tocineta, ripio de papa, servida sobre una cama de dip de queso y champiñones. Acompañada con papas a la francesa.',
    price: 30000,
    category: 'Hamburguesas',
    label: 'Especialidad',
    icon: Sandwich,
    tone: 'ember',
    image: '/images/menu/hamburguesas/champi-queso/image.jpg',
  },

  {
    id: 'hot-chicken',
    name: 'Hot Chicken',
    description:
      'Pan Brioche, lechuga, muslo de pollo apanado, miel de tamarindo picante, queso campesino y coleslaw.',
    price: 22000,
    category: 'Hamburguesas',
    label: 'Pollo Fest',
    icon: Sandwich,
    tone: 'ember',
    image: '/images/menu/hamburguesas/hot-chicken/image.jpg',
    featured: true,
  },

  // =========================
  // SANDWICHES
  // =========================

  {
    id: 'sandwich-philadelphia-steak',
    name: 'Sandwich Philadelphia Steak',
    description:
      'Pan baguette, trozos de ojo de bife (res), cebolla grille, champiñones y queso. Acompañado con papas a la francesa.',
    price: 28000,
    category: 'Sandwiches',
    image: '/images/menu/sandwiches/sandwich-philadelphia-steak/image.jpg',
    label: 'Especialidad',
    icon: Sandwich,
    tone: 'ember',
  },

  {
    id: 'sandwich-krakatoa',
    name: 'Sandwich Krakatoa',
    description:
      'Pan baguette, pollo, champiñón, queso y salsa de la casa. Acompañado con papas a la francesa.',
    price: 22000,
    category: 'Sandwiches',
    image: '/images/menu/sandwiches/sandwich-krakatoa/image.jpg',
    label: 'Pollo',
    icon: Sandwich,
    tone: 'ember',
  },

  {
    id: 'sandwich-colombia',
    name: 'Sandwich Colombia',
    description:
      'Pan baguette, pollo, champiñón, carne de hamburguesa, cebolla grille, queso y salsa de la casa. Acompañado con papas a la francesa.',
    price: 26000,
    category: 'Sandwiches',
    image: '/images/menu/sandwiches/sandwich-colombia/image.jpg',
    label: 'Especial',
    icon: Sandwich,
    tone: 'ember',
  },

  // =========================
  // PERROS
  // =========================

  {
    id: 'choriperro-gaucho',
    name: 'Choriperro Gaucho',
    description:
      'Pan, chorizo artesanal, queso campesino, lechuga, chimichurri y ripio de papa. Acompañado con papas a la francesa.',
    price: 22000,
    category: 'Perros',
    label: 'Con chorizo',
    icon: Dog,
    tone: 'ember',
    image: '/images/menu/perros/choriperro-gaucho/image.jpg',
  },

  {
    id: 'perro-krakatoa',
    name: 'Perro Krakatoa',
    description:
      'Pan, salchicha americana, mermelada de tocineta, queso campesino y doble crema, ripio de papa y salsa de la casa. Acompañado con papas a la francesa.',
    price: 20000,
    category: 'Perros',
    image: '/images/menu/perros/perro-krakatoa/image.jpg',
    label: 'Especial',
    icon: Dog,
    tone: 'ember',
    featured: true,
  },

  // =========================
  // PATACONES
  // =========================

  {
    id: 'patacon-de-carne',
    name: 'Patacón de Carne',
    description:
      'Patacón pintón, carne desmechada en salsa y queso gratinado.',
    price: 22000,
    category: 'Patacones',
    label: 'Carne',
    icon: Soup,
    tone: 'ember',
  },

  {
    id: 'patacon-de-pollo',
    name: 'Patacón de Pollo',
    description:
      'Patacón pintón, pollo desmechado en salsa y queso gratinado.',
    price: 22000,
    category: 'Patacones',
    label: 'Pollo',
    icon: Soup,
    tone: 'ember',
  },

  {
    id: 'patacon-mixto',
    name: 'Patacón Mixto',
    description:
      'Patacón pintón, carne y pollo desmechado en su salsa, chorizo artesanal y queso gratinado.',
    price: 24000,
    category: 'Patacones',
    label: 'Mixto',
    icon: Soup,
    tone: 'ember',
    featured: true,
  },
];
