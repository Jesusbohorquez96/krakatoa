import { useEffect, useRef } from 'react';
import { type Category } from '@/types';

type CategoryListProps = {
  categories: Category[];
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
};

export function CategoryList({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (selectedRef.current && listRef.current) {
      const button = selectedRef.current;
      const container = listRef.current;
      
      const buttonLeft = button.offsetLeft;
      const buttonWidth = button.offsetWidth;
      const containerWidth = container.offsetWidth;
      
      const scrollPosition = buttonLeft - (containerWidth / 2) + (buttonWidth / 2);
      
      container.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
      });
    }
  }, [selectedCategory]);

  return (
    <div ref={listRef} className="category-list" role="tablist" aria-label="Categorías del menú">
      {categories.map((category) => (
        <button
          key={category}
          ref={category === selectedCategory ? selectedRef : null}
          className={selectedCategory === category ? 'category active' : 'category'}
          onClick={() => onSelectCategory(category)}
          role="tab"
          aria-selected={selectedCategory === category}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
