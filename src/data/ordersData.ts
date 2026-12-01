import { type Order, type PendingOrder } from '@/types';

const ORDER_HISTORY_STORAGE_KEY = 'krakatoa_orders';

function canUseLocalStorage() {
  return typeof window !== 'undefined' && Boolean(window.localStorage);
}

function isStoredOrder(value: unknown): value is Order {
  if (!value || typeof value !== 'object') return false;

  const order = value as Partial<Order>;
  return (
    typeof order.id === 'string' &&
    typeof order.created_at === 'string' &&
    typeof order.total === 'number' &&
    Array.isArray(order.items)
  );
}

function readOrders(): Order[] {
  if (!canUseLocalStorage()) return [];

  try {
    const stored = window.localStorage.getItem(ORDER_HISTORY_STORAGE_KEY);
    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed.filter(isStoredOrder) : [];
  } catch {
    return [];
  }
}

function writeOrders(orders: Order[]) {
  if (canUseLocalStorage()) {
    window.localStorage.setItem(ORDER_HISTORY_STORAGE_KEY, JSON.stringify(orders));
  }
}

export const saveOrder = (order: PendingOrder): { success: boolean; orderId?: string; error?: string } => {
  try {
    const newOrder: Order = {
      ...order,
      id: `order-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      created_at: new Date().toISOString(),
    };

    writeOrders([newOrder, ...readOrders()]);
    
    return { success: true, orderId: newOrder.id };
  } catch (error) {
    console.error('Error al guardar pedido:', error);
    return { success: false, error: 'No se pudo guardar el pedido' };
  }
};

export const getOrders = (): Order[] => {
  return readOrders();
};

export const deleteOrder = (orderId: string) => {
  const orders = readOrders();
  const updatedOrders = orders.filter((order) => order.id !== orderId);

  if (updatedOrders.length === orders.length) return false;

  writeOrders(updatedOrders);
  return true;
};

export const clearOrders = () => {
  if (canUseLocalStorage()) {
    window.localStorage.removeItem(ORDER_HISTORY_STORAGE_KEY);
  }
};
