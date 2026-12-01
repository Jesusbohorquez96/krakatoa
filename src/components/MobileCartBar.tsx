import { ArrowRight, ShoppingBag } from 'lucide-react';
import { formatPrice } from '@/utils/currency';

type MobileCartBarProps = {
  cartCount: number;
  cartTotal: number;
  onClick: () => void;
};

export function MobileCartBar({ cartCount, cartTotal, onClick }: MobileCartBarProps) {
  if (cartCount === 0) return null;

  return (
    <button className="mobile-cart-bar" onClick={onClick}>
      <span>
        <ShoppingBag size={17} /> {cartCount}{' '}
        {cartCount === 1 ? 'producto' : 'productos'}
      </span>
      <strong>Ver pedido · {formatPrice(cartTotal)}</strong>
      <ArrowRight size={17} />
    </button>
  );
}
