import { type LucideIcon } from 'lucide-react';

export type OrderType = 'mesa' | 'domicilio';
export type Category =
  | 'Todos'
  | 'Hamburguesas'
  | 'Perros'
  | 'Patacones'
  | 'Sandwiches'
  | 'Papas'
  | 'Carnes'
  | 'Ensaladas'
  | 'Porciones'
  | 'Helados'
  | 'Bebidas Calientes'
  | 'Limonadas'
  | 'Sodas'
  | 'Granizados'
  | 'Gaseosas'
  | 'Vinos de Verano'
  | 'Cervezas';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Exclude<Category, 'Todos'>;
  label: string;
  icon: LucideIcon;
  tone: string;
  image?: string;
  featured?: boolean;
};

export type CartItem = MenuItem & { quantity: number; note?: string };

export type OrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export type Order = {
  id: string;
  order_kind: OrderType;
  table_number: number | null;
  customer_name: string;
  customer_phone: string | null;
  address: string | null;
  notes: string | null;
  items: OrderItem[];
  total: number;
  created_at: string;
};

export type PendingOrder = Omit<Order, 'id' | 'created_at'>;

export type SavedOrder = {
  whatsappUrl: string;
  order: PendingOrder;
};
