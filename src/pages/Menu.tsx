import { useState } from 'react';
import { MenuSection, ProductImageModal } from '@/features/Menu';
import { type CartItem } from '@/types';
import { type MenuItem } from '@/types';

type MenuProps = {
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
};

export function Menu({ cart, onAddToCart }: MenuProps) {
  const [previewItem, setPreviewItem] = useState<MenuItem | null>(null);

  return (
    <>
      <MenuSection
        cart={cart}
        onAddToCart={onAddToCart}
        onPreviewImage={setPreviewItem}
      />
      <ProductImageModal item={previewItem} onClose={() => setPreviewItem(null)} />
    </>
  );
}
