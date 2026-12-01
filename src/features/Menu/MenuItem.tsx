import { Maximize2, Plus } from 'lucide-react';
import { type MenuItem as MenuItemType, type CartItem } from '@/types';
import { formatPrice } from '@/utils/currency';

type MenuItemProps = {
  item: MenuItemType;
  itemInCart?: CartItem;
  onAddToCart: (item: MenuItemType) => void;
  onPreviewImage: (item: MenuItemType) => void;
};

export function MenuItem({ item, itemInCart, onAddToCart, onPreviewImage }: MenuItemProps) {
  return (
    <article
      className={item.image ? 'menu-card has-image' : 'menu-card'}
    >
      {item.image && (
        <button
          className="menu-art"
          type="button"
          onClick={() => onPreviewImage(item)}
          aria-label={`Ver foto ampliada de ${item.name}`}
        >
          <img src={item.image} alt={item.name} />
          <span className="menu-label">{item.label}</span>
          <span className="menu-preview-hint"><Maximize2 size={13} /> Ver foto</span>
        </button>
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
