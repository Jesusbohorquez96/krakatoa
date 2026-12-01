import { useState, useMemo } from 'react';
import { type Category } from '@/types';
import { categories, menuItems } from '@/data/menuData';

export function useMenu() {
  const availableCategories = categories;
  const [selectedCategory, setSelectedCategory] = useState<Category>('Hamburguesas');

  const visibleItems = useMemo(
    () => menuItems.filter((item) => item.category === selectedCategory),
    [selectedCategory],
  );

  return {
    selectedCategory,
    setSelectedCategory,
    visibleItems,
    availableCategories,
  };
}
