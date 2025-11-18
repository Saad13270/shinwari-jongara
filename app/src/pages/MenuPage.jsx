import { useMemo, useState } from 'react';
import { MenuCategoryList } from '../components/menu/MenuCategoryList';
import { MenuItemCard } from '../components/menu/MenuItemCard';
import { SectionHeading } from '../components/common/SectionHeading';
import { menuCategories } from '../constants/menuCategories';
import { sampleMenuItems } from '../db/seeds';

const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);

  const filteredItems = useMemo(
    () => sampleMenuItems.filter((item) => item.category_id === activeCategory),
    [activeCategory],
  );

  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Menu"
        title="Authentic Shinwari Selection"
        description="Each dish is cooked fresh on open flame and Shinwari karahi."
      />
      <MenuCategoryList activeCategory={activeCategory} onSelect={setActiveCategory} />
      <div className="grid gap-6 md:grid-cols-2">
        {filteredItems.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default MenuPage;
