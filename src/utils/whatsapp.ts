import { type CartItem, type OrderType } from '@/types';
import { formatPrice } from './currency';

type WhatsAppMessageParams = {
  reference: string;
  orderType: OrderType;
  tableNumber: string;
  customerName: string;
  customerPhone: string;
  address: string;
  cart: CartItem[];
  cartTotal: number;
  notes: string;
};

export function generateWhatsAppMessage(params: WhatsAppMessageParams): string {
  const {
    reference,
    orderType,
    tableNumber,
    customerName,
    customerPhone,
    address,
    cart,
    cartTotal,
    notes,
  } = params;

  const message = [
    `Hola Krakatoa, quiero hacer el pedido ${reference}.`,
    `Tipo: ${orderType === 'mesa' ? `Mesa ${tableNumber}` : 'Domicilio'}.`,
    `Cliente: ${customerName.trim()}.`,
    orderType === 'domicilio' ? `Teléfono: ${customerPhone.trim()}.` : '',
    orderType === 'domicilio' ? `Dirección: ${address.trim()}.` : '',
    '',
    'Pedido:',
    ...cart.map((item) => `${item.quantity} x ${item.name} — ${formatPrice(item.price * item.quantity)}`),
    '',
    `Total: ${formatPrice(cartTotal)}.`,
    notes.trim() ? `Notas: ${notes.trim()}.` : '',
  ].filter(Boolean).join('\n');

  return `https://wa.me/573208561344?text=${encodeURIComponent(message)}`;
}

export function generateOrderReference(): string {
  return `KRA-${String(Date.now()).slice(-6)}`;
}
