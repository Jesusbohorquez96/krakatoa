import { ArrowRight, Check, X } from 'lucide-react';
import { type CartItem as CartItemType } from '@/types';
import { formatPrice } from '@/utils/currency';
import { CartItem } from './CartItem';
import { EmptyCart } from './EmptyCart';

type CartPanelProps = {
  cart: CartItemType[];
  cartTotal: number;
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (id: string, change: number) => void;
  onAddNote: (id: string) => void;
  onCheckout: () => void;
  onExploreMenu: () => void;
};

export function CartPanel({
  cart,
  cartTotal,
  isOpen,
  onClose,
  onUpdateQuantity,
  onAddNote,
  onCheckout,
  onExploreMenu,
}: CartPanelProps) {
  if (!isOpen) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <aside className="side-panel" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <div>
            <h2>Tu pedido</h2>
            {cart.length > 0 && (
              <span className="panel-subtitle">{cart.length} {cart.length === 1 ? 'producto' : 'productos'}</span>
            )}
          </div>
          <button
            className="close-button"
            onClick={onClose}
            aria-label="Cerrar carrito"
          >
            <X size={20} />
          </button>
        </div>
        {cart.length === 0 ? (
          <EmptyCart onExploreMenu={onExploreMenu} />
        ) : (
          <>
            <div className="cart-items-wrapper">
              <h3 className="cart-items-title">Pedidos</h3>
              <div className="cart-items">
                {cart.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={onUpdateQuantity}
                    onAddNote={onAddNote}
                  />
                ))}
              </div>
            </div>
            <div className="cart-footer">
              <div className="total-row">
                <span>Total</span>
                <strong>{formatPrice(cartTotal)}</strong>
              </div>
              <p>
                <Check size={14} /> Preparado al momento
              </p>
              <button
                className="button button-primary full-width"
                onClick={onCheckout}
              >
                Continuar pedido <ArrowRight size={17} />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
