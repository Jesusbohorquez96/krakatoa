import { type MenuItem as MenuItemType, type CartItem } from '@/types';
import { MenuItem } from './MenuItem';
import { CategoryList } from './CategoryList';
import { useMenu } from '@/hooks/useMenu';

type MenuSectionProps = {
  cart: CartItem[];
  onAddToCart: (item: MenuItemType) => void;
  onPreviewImage: (item: MenuItemType) => void;
};

export function MenuSection({ cart, onAddToCart, onPreviewImage }: MenuSectionProps) {
  const { selectedCategory, setSelectedCategory, visibleItems, availableCategories } = useMenu();

  return (
    <section className="menu-section" id="menu">
      <CategoryList
        categories={availableCategories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      {selectedCategory === 'Patacones' && (
        <section className="category-cover" aria-label="Imagen de la categoría Patacones">
          <img
            src="/images/menu/patacones/category-cover.jpg"
            alt="Patacón crujiente con carne desmechada y queso gratinado"
          />
        </section>
      )}
      {selectedCategory === 'Helados' && (
        <section className="category-cover" aria-label="Imagen de la categoría Helados">
          <img
            src="/images/menu/helados/category-cover.jpg"
            alt="Postre de brownie con helado, salsa de frutos rojos y chocolate"
          />
        </section>
      )}
      {selectedCategory === 'Papas' && (
        <section className="category-cover" aria-label="Imagen de la categoría Papas">
          <img
            src="/images/menu/papas/category-cover.jpg"
            alt="Papas a la francesa con salchicha, tocineta, maíz y queso"
          />
        </section>
      )}
      <div className="menu-grid">
        {visibleItems.map((item) => {
          const itemInCart = cart.find((cartItem) => cartItem.id === item.id);
          return (
            <MenuItem
              key={item.id}
              item={item}
              itemInCart={itemInCart}
              onAddToCart={onAddToCart}
              onPreviewImage={onPreviewImage}
            />
          );
        })}
      </div>
    </section>
  );
}
