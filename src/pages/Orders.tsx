import { useState } from 'react';
import { CalendarClock, PackageOpen, Trash2, X } from 'lucide-react';
import { type Order } from '@/types';
import { clearOrders, deleteOrder, getOrders } from '@/data/ordersData';
import { formatPrice } from '@/utils/currency';

type DeleteIntent = { type: 'one'; orderId: string } | { type: 'all' } | null;

const dateFormatter = new Intl.DateTimeFormat('es-CO', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

function getItemCount(order: Order) {
  return order.items.reduce((total, item) => total + item.quantity, 0);
}

function formatOrderDate(date: string) {
  const value = new Date(date);
  return Number.isNaN(value.getTime()) ? 'Fecha no disponible' : dateFormatter.format(value);
}

export function Orders() {
  const [orders, setOrders] = useState<Order[]>(getOrders);
  const [deleteIntent, setDeleteIntent] = useState<DeleteIntent>(null);

  const refreshOrders = () => setOrders(getOrders());

  const confirmDelete = () => {
    if (!deleteIntent) return;

    if (deleteIntent.type === 'all') {
      clearOrders();
    } else {
      deleteOrder(deleteIntent.orderId);
    }

    refreshOrders();
    setDeleteIntent(null);
  };

  const deletingAll = deleteIntent?.type === 'all';

  return (
    <section className="orders-page">
      <div className="orders-page-header">
        <div>
          <span className="eyebrow"><span /> Historial local</span>
          <h1>Mis <em>pedidos.</em></h1>
          <p>Este historial se guarda únicamente en este dispositivo.</p>
        </div>
        {orders.length > 0 && (
          <button
            className="history-clear-button"
            onClick={() => setDeleteIntent({ type: 'all' })}
          >
            <Trash2 size={15} /> Borrar historial
          </button>
        )}
      </div>

      {orders.length === 0 ? (
        <div className="orders-empty">
          <PackageOpen size={34} />
          <h2>Aún no has hecho pedidos.</h2>
          <p>Cuando confirmes uno, aquí podrás ver sus productos, fecha y total.</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="history-order-card" key={order.id}>
              <div className="history-order-top">
                <div>
                  <span className="history-order-kicker">
                    <CalendarClock size={14} /> {formatOrderDate(order.created_at)}
                  </span>
                  <h2>Pedido guardado</h2>
                  <p>
                    {order.order_kind === 'mesa' && order.table_number
                      ? `Mesa ${order.table_number}`
                      : 'Pedido a domicilio'}
                    {' · '}{getItemCount(order)} {getItemCount(order) === 1 ? 'producto' : 'productos'}
                  </p>
                </div>
                <button
                  className="history-delete-button"
                  onClick={() => setDeleteIntent({ type: 'one', orderId: order.id })}
                  aria-label="Eliminar pedido"
                  title="Eliminar pedido"
                >
                  <Trash2 size={17} />
                </button>
              </div>

              <ul className="history-order-items" aria-label="Productos del pedido">
                {order.items.map((item) => (
                  <li key={`${order.id}-${item.id}`}>
                    <span>{item.quantity}× {item.name}</span>
                    <strong>{formatPrice(item.price * item.quantity)}</strong>
                  </li>
                ))}
              </ul>

              <div className="history-order-total">
                <span>Total</span>
                <strong>{formatPrice(order.total)}</strong>
              </div>
            </article>
          ))}
        </div>
      )}

      {deleteIntent && (
        <div className="history-modal-overlay" role="presentation" onClick={() => setDeleteIntent(null)}>
          <section
            className="history-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="history-delete-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setDeleteIntent(null)}
              aria-label="Cerrar confirmación"
            >
              <X size={18} />
            </button>
            <Trash2 className="history-modal-icon" size={24} />
            <h2 id="history-delete-title">
              {deletingAll ? '¿Borrar todo el historial?' : '¿Eliminar este pedido?'}
            </h2>
            <p>
              {deletingAll
                ? 'Se eliminarán todos los pedidos guardados en este dispositivo.'
                : 'El pedido se eliminará de este dispositivo.'}
            </p>
            <div className="history-modal-actions">
              <button className="button button-ghost" onClick={() => setDeleteIntent(null)}>
                Cancelar
              </button>
              <button className="button history-danger-button" onClick={confirmDelete}>
                Eliminar
              </button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
