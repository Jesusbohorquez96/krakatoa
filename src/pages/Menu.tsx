import { MenuSection } from '@/features/Menu';
import { type CartItem } from '@/types';
import { type MenuItem } from '@/types';

type MenuProps = {
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
};

export function Menu({ cart, onAddToCart }: MenuProps) {
  return (
    <>
      <MenuSection cart={cart} onAddToCart={onAddToCart} />
    </>
  );
}
