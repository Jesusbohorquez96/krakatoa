import { useRef, type MouseEvent, type PointerEvent } from 'react';
import { type MenuItem as MenuItemType, type CartItem } from '@/types';
import { MenuItem } from './MenuItem';
import { CategoryList } from './CategoryList';
import { useMenu } from '@/hooks/useMenu';

type MenuSectionProps = {
  cart: CartItem[];
  onAddToCart: (item: MenuItemType) => void;
  onPreviewImage: (item: MenuItemType) => void;
};

const SWIPE_DISTANCE = 64;
const SWIPE_DIRECTION_RATIO = 1.25;

type SwipeStart = {
  pointerId: number;
  x: number;
  y: number;
  shouldPreventClick: boolean;
};

export function MenuSection({ cart, onAddToCart, onPreviewImage }: MenuSectionProps) {
  const { selectedCategory, setSelectedCategory, visibleItems, availableCategories } = useMenu();
  const swipeStartRef = useRef<SwipeStart | null>(null);
  const preventClickRef = useRef(false);

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;

    // La lista mantiene su desplazamiento horizontal propio.
    if (target.closest('.category-list')) return;

    swipeStartRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      shouldPreventClick: Boolean(
        target.closest('button, a, input, select, textarea, label'),
      ),
    };
  };

  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    const swipeStart = swipeStartRef.current;
    swipeStartRef.current = null;

    if (!swipeStart || swipeStart.pointerId !== event.pointerId) return;

    const horizontalDistance = event.clientX - swipeStart.x;
    const verticalDistance = event.clientY - swipeStart.y;
    const isHorizontalSwipe =
      Math.abs(horizontalDistance) >= SWIPE_DISTANCE &&
      Math.abs(horizontalDistance) > Math.abs(verticalDistance) * SWIPE_DIRECTION_RATIO;

    if (!isHorizontalSwipe) return;

    // Evita que un deslizamiento active por accidente la foto o el botón Agregar.
    if (swipeStart.shouldPreventClick) {
      preventClickRef.current = true;
      window.setTimeout(() => {
        preventClickRef.current = false;
      }, 0);
    }

    const currentIndex = availableCategories.indexOf(selectedCategory);
    const nextIndex = horizontalDistance < 0 ? currentIndex + 1 : currentIndex - 1;
    const nextCategory = availableCategories[nextIndex];

    if (nextCategory) {
      setSelectedCategory(nextCategory);
    }
  };

  const handlePointerCancel = () => {
    swipeStartRef.current = null;
  };

  const handleClickCapture = (event: MouseEvent<HTMLElement>) => {
    if (!preventClickRef.current) return;

    event.preventDefault();
    event.stopPropagation();
    preventClickRef.current = false;
  };

  return (
    <section
      className="menu-section"
      id="menu"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onClickCapture={handleClickCapture}
    >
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
