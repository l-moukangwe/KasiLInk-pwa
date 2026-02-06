import { Store, UtensilsCrossed, Wrench, ShoppingBag, Heart, Car } from 'lucide-react';
import { BusinessCategory, CategoryInfo } from '@/types';

const categoryIcons: Record<BusinessCategory, React.ElementType> = {
  spaza: Store,
  food: UtensilsCrossed,
  services: Wrench,
  retail: ShoppingBag,
  health: Heart,
  transport: Car,
};

interface CategoryFilterProps {
  categories: CategoryInfo[];
  selectedCategory: BusinessCategory | 'all';
  onSelectCategory: (category: BusinessCategory | 'all') => void;
}

const CategoryFilter = ({ 
  categories, 
  selectedCategory, 
  onSelectCategory 
}: CategoryFilterProps) => {
  return (
    <div className="overflow-x-auto scrollbar-hide -mx-4 px-4">
      <div className="flex gap-2 pb-2">
        {/* All category */}
        <button
          onClick={() => onSelectCategory('all')}
          className={`category-chip whitespace-nowrap ${
            selectedCategory === 'all' 
              ? 'category-chip-active' 
              : 'category-chip-inactive'
          }`}
        >
          All
        </button>

        {/* Category buttons */}
        {categories.map((category) => {
          const Icon = categoryIcons[category.id];
          const isActive = selectedCategory === category.id;

          return (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`category-chip whitespace-nowrap flex items-center gap-1.5 ${
                isActive ? 'category-chip-active' : 'category-chip-inactive'
              }`}
            >
              <Icon className="w-4 h-4" />
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryFilter;
