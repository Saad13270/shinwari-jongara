import { menuCategories } from '../../constants/menuCategories';

export const MenuCategoryList = ({ activeCategory, onSelect }) => (
  <div className="flex flex-wrap gap-3">
    {menuCategories.map((category) => (
      <button
        key={category.id}
        onClick={() => onSelect?.(category.id)}
        className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
          activeCategory === category.id
            ? 'border-brand-red bg-brand-red text-white'
            : 'border-brand-black/20 text-brand-black hover:border-brand-red'
        }`}
      >
        {category.name}
      </button>
    ))}
  </div>
);
