import { Minus, Plus, FileText } from 'lucide-react';
import { type CartItem as CartItemType } from '@/types';
import { formatPrice } from '@/utils/currency';

type CartItemProps = {
  item: CartItemType;
  onUpdateQuantity: (id: string, change: number) => void;
  onAddNote: (id: string) => void;
};

export function CartItem({ item, onUpdateQuantity, onAddNote }: CartItemProps) {
  return (
    <div className="cart-item">
      {item.image && (
        <img className="cart-thumb" src={item.image} alt="" />
      )}
      <div className="cart-item-info">
        <strong>{item.name}</strong>
        {item.note && (
          <p className="item-note">
            {item.note}
          </p>
        )}
        <div className="cart-item-footer">
          <span className="item-price">{formatPrice(item.price * item.quantity)}</span>
          <button
            className="note-button-center"
            onClick={() => onAddNote(item.id)}
            aria-label={`${item.note ? 'Editar' : 'Agregar'} nota para ${item.name}`}
            title={item.note ? 'Editar nota' : 'Agregar nota'}
          >
            <FileText size={15} />
            <span>Nota</span>
          </button>
          <div className="quantity-control">
            <button
              onClick={() => onUpdateQuantity(item.id, -1)}
              aria-label={`Quitar ${item.name}`}
            >
              <Minus size={15} />
            </button>
            <b>{item.quantity}</b>
            <button
              onClick={() => onUpdateQuantity(item.id, 1)}
              aria-label={`Agregar ${item.name}`}
            >
              <Plus size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
