import { Plus } from 'lucide-react';
import { type MenuItem as MenuItemType, type CartItem } from '@/types';
import { formatPrice } from '@/utils/currency';

type MenuItemProps = {
  item: MenuItemType;
  itemInCart?: CartItem;
  onAddToCart: (item: MenuItemType) => void;
};

export function MenuItem({ item, itemInCart, onAddToCart }: MenuItemProps) {
  return (
    <article
      className={item.image ? 'menu-card has-image' : 'menu-card'}
    >
      {item.image && (
        <div className="menu-art">
          <img src={item.image} alt={item.name} />
          <span className="menu-label">{item.label}</span>
        </div>
      )}
      <div className="menu-card-content">
        <div className="menu-card-topline">
          <h3>{item.name}</h3>
        </div>
        <p>{item.description}</p>
        <div className="menu-card-footer">
          <strong className="menu-item-price">{formatPrice(item.price)}</strong>
          <button
            className="add-button"
            onClick={() => onAddToCart(item)}
            aria-label={`Agregar ${item.name} al pedido`}
          >
            <span>{itemInCart ? 'Agregar otro' : 'Agregar'}</span>
            <span className="add-icon" aria-hidden="true">
              <Plus size={17} />
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
