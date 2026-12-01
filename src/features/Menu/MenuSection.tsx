import { type MenuItem as MenuItemType, type CartItem } from '@/types';
import { MenuItem } from './MenuItem';
import { CategoryList } from './CategoryList';
import { useMenu } from '@/hooks/useMenu';

type MenuSectionProps = {
  cart: CartItem[];
  onAddToCart: (item: MenuItemType) => void;
};

export function MenuSection({ cart, onAddToCart }: MenuSectionProps) {
  const { selectedCategory, setSelectedCategory, visibleItems, availableCategories } = useMenu();

  return (
    <section className="menu-section" id="menu">
      <CategoryList
        categories={availableCategories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <div className="menu-grid">
        {visibleItems.map((item) => {
          const itemInCart = cart.find((cartItem) => cartItem.id === item.id);
          return (
            <MenuItem
              key={item.id}
              item={item}
              itemInCart={itemInCart}
              onAddToCart={onAddToCart}
            />
          );
        })}
      </div>
    </section>
  );
}
