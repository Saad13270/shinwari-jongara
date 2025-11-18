const withDescription = (items, description) =>
  items.map((item) => ({
    id: `${item.category_id}-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    ...item,
    description: item.description ?? description,
  }));

export const menuItemsByCategory = {
  'shinwari-karahi': withDescription(
    [
      {
        category_id: 'shinwari-karahi',
        name: 'Lamb Shinwari Karahi',
        price: 'Market Rate',
        description: 'Killed-to-order lamb simmered in animal fat and rock salt.',
      },
      {
        category_id: 'shinwari-karahi',
        name: 'Chicken Shinwari Karahi',
        price: 'Rs 1,200 – 1,800',
        description: 'Signature Shinwari masala with free-range chicken.',
      },
      {
        category_id: 'shinwari-karahi',
        name: 'Dum Pukht',
        price: 'Market Rate',
        description: 'Slow-cooked mutton sealed in dough for deep flavor.',
      },
    ],
    'Authentic Shinwari karahi goodness.',
  ),
  bbq: withDescription(
    [
      {
        category_id: 'bbq',
        name: 'Lamb Tikka',
        price: 'Market Rate',
        description: 'Bone-in lamb grilled over live coals.',
      },
      {
        category_id: 'bbq',
        name: 'Chicken Tikka',
        price: 'Rs 350',
        description: 'Charred chicken tikka marinated in Shinwari spices.',
      },
      {
        category_id: 'bbq',
        name: 'Malai Boti',
        price: 'Rs 450',
        description: 'Creamy boneless chicken cubes with a smoky finish.',
      },
    ],
    'Live BBQ straight from the grill.',
  ),
  rice: withDescription(
    [
      {
        category_id: 'rice',
        name: 'Kabuli Pulao',
        price: 'Market Rate',
        description: 'Afghan rice with lamb chunks, carrots, and raisins.',
      },
    ],
    'Slow-steamed rice specials.',
  ),
  bread: withDescription(
    [
      {
        category_id: 'bread',
        name: 'Roghni Naan',
        price: 'Rs 60',
        description: 'Buttery naan sprinkled with sesame seeds.',
      },
      {
        category_id: 'bread',
        name: 'Tandoori Roti',
        price: 'Rs 20',
        description: 'Classic tandoor-baked roti.',
      },
    ],
    'Baked fresh in clay ovens.',
  ),
  drinks: withDescription(
    [
      {
        category_id: 'drinks',
        name: 'Cold Drinks',
        price: 'Rs 80 – 120',
        description: 'Cola, Sprite, and fizzy selection.',
      },
      {
        category_id: 'drinks',
        name: 'Fresh Lassi',
        price: 'Rs 150',
        description: 'Chilled yogurt-based drink.',
      },
    ],
    'Cool downs & kehwa.',
  ),
};

export const sampleMenuItems = Object.values(menuItemsByCategory).flat();

export const sampleGallery = [
  {
    id: 'hero-video',
    type: 'video',
    url: '/media/hero.mp4',
    caption: 'Live Shinwari Karahi in Saddar kitchen',
  },
];
