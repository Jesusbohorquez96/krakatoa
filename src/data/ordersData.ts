import { type Order } from '@/types';

// Simulación de almacenamiento local de pedidos
// En producción, esto podría guardarse en localStorage o enviarse directamente por WhatsApp
const orders: Order[] = [];

export const saveOrder = async (order: Omit<Order, 'id' | 'created_at'>): Promise<{ success: boolean; orderId?: string; error?: string }> => {
  try {
    const newOrder: Order = {
      ...order,
      id: `order-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    
    orders.push(newOrder);
    
    // Opcional: guardar en localStorage para persistencia
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('krakatoa_orders', JSON.stringify(orders));
    }
    
    return { success: true, orderId: newOrder.id };
  } catch (error) {
    console.error('Error al guardar pedido:', error);
    return { success: false, error: 'No se pudo guardar el pedido' };
  }
};

export const getOrders = (): Order[] => {
  // Opcional: cargar desde localStorage
  if (typeof window !== 'undefined' && window.localStorage) {
    const stored = localStorage.getItem('krakatoa_orders');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return orders;
      }
    }
  }
  return orders;
};
