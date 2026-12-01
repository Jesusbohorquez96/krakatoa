import { ArrowRight, ShoppingBag } from 'lucide-react';

type EmptyCartProps = {
  onExploreMenu: () => void;
};

export function EmptyCart({ onExploreMenu }: EmptyCartProps) {
  return (
    <div className="empty-cart">
      <ShoppingBag size={38} />
      <h3>Tu pedido está vacío</h3>
      <p>Agrega algo del menú para empezar la erupción.</p>
      <button className="button button-primary" onClick={onExploreMenu}>
        Explorar menú <ArrowRight size={16} />
      </button>
    </div>
  );
}
