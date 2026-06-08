export const cookieCategories = ['All', 'Chocolate', 'Vanilla', 'Nutty', 'Fruit', 'Premium', 'Eggless'];

export const cookiesData = [
  {
    id: 1,
    name: 'Velvet Chip',
    flavor: 'Chocolate',
    category: 'Chocolate',
    description: 'Deep cocoa dough with molten chips and a warm finish.',
    price: 12,
    rating: 4.9,
    badge: 'Best Seller',
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    name: 'Vanilla Cloud',
    flavor: 'Vanilla',
    category: 'Vanilla',
    description: 'Soft vanilla bean cookie with caramelized edges.',
    price: 10,
    rating: 4.8,
    badge: 'Signature',
    image:
      'https://images.unsplash.com/photo-1561088411-d6fbd5cab600?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
  },
  {
    id: 3,
    name: 'Pistachio Lace',
    flavor: 'Nutty',
    category: 'Nutty',
    description: 'Buttery pistachio cookie with delicate crunch and gold dust.',
    price: 14,
    rating: 5.0,
    badge: 'Premium',
    image:
      'https://images.pexels.com/photos/32099670/pexels-photo-32099670.jpeg?cs=srgb&dl=pexels-sofia-lonshakova-449341911-32099670.jpg&fm=jpg',
  },
  {
    id: 4,
    name: 'Berry Kiss',
    flavor: 'Fruit',
    category: 'Fruit',
    description: 'Strawberry and white chocolate with a creamy sweet center.',
    price: 11,
    rating: 4.7,
    badge: 'Fresh',
    image:
      'https://images.pexels.com/photos/20228226/pexels-photo-20228226.jpeg?cs=srgb&dl=pexels-teresa-jang-6930116-20228226.jpg&fm=jpg',
  },
  {
    id: 5,
    name: 'Midnight Gold',
    flavor: 'Chocolate',
    category: 'Premium',
    description: 'Extra dark chocolate cookie glazed with caramel shards.',
    price: 16,
    rating: 5.0,
    badge: 'Limited',
    image: '/images/midnight-gold.jpg',
  },
  {
    id: 6,
    name: 'Eggless Butter Bloom',
    flavor: 'Vanilla',
    category: 'Eggless',
    description: 'Eggless buttery bloom with smooth vanilla cream notes.',
    price: 9,
    rating: 4.6,
    badge: 'Eggless',
    image:
      'https://images.pexels.com/photos/35065605/pexels-photo-35065605.jpeg?cs=srgb&dl=pexels-hiven-35065605.jpg&fm=jpg',
  },
];

export const featuredCookies = cookiesData.slice(0, 6);
