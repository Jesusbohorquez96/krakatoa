import { type CartItem, type OrderType } from '@/types';
import { formatPrice } from './currency';

type WhatsAppMessageParams = {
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
    `Hola Krakatoa, mi nombre es ${customerName.trim()}.`,
    orderType === 'mesa' ? `Estoy en la mesa ${tableNumber}.` : '',
    orderType === 'domicilio' ? `Mi teléfono es ${customerPhone.trim()}.` : '',
    orderType === 'domicilio' ? `Mi dirección es ${address.trim()}.` : '',
    '',
    'Quiero hacer el siguiente pedido:',
    ...cart.map((item) => `${item.quantity} x ${item.name} — ${formatPrice(item.price * item.quantity)}`),
    '',
    `Total: ${formatPrice(cartTotal)}.`,
    notes.trim() ? `Notas para la cocina: ${notes.trim()}` : '',
    '',
    'Quedo atento(a) a tu confirmación. Muchas gracias.',
  ].filter(Boolean).join('\n');

  return `https://wa.me/573208561344?text=${encodeURIComponent(message)}`;
}
