import { Category, Product } from './types';

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 1,
    documentId: 'cat_rings',
    name: 'Rings',
    slug: 'rings',
    image: {
      id: 101,
      url: 'https://images.unsplash.com/photo-1626202489242-4f30c6a5362e?q=80&w=600&auto=format&fit=crop', // Real image from Unsplash
      alternativeText: 'Elegant gold ring'
    }
  },
  {
    id: 2,
    documentId: 'cat_necklaces',
    name: 'Necklaces',
    slug: 'necklaces',
    image: {
      id: 102,
      url: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=600&auto=format&fit=crop', // Real image from Unsplash
      alternativeText: 'Diamond necklace'
    }
  },
  {
      id: 3,
      documentId: 'cat_earrings',
      name: 'Earrings',
      slug: 'earrings',
      image: {
        id: 103,
        url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop', // Real image from Unsplash
        alternativeText: 'Diamond earrings'
      }
    }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    documentId: 'prod_gold_ring',
    name: 'Classic Gold Band',
    slug: 'classic-gold-band',
    description: 'A timeless classic. This 18k gold band is perfect for any occasion. Handcrafted with precision and care.',
    price: 299.99,
    category: MOCK_CATEGORIES[0], // Rings
    images: [
      {
        id: 201,
        url: 'https://images.unsplash.com/photo-1626202489242-4f30c6a5362e?q=80&w=800&auto=format&fit=crop',
        alternativeText: 'Classic Gold Band'
      }
    ]
  },
  {
    id: 2,
    documentId: 'prod_diamond_ring',
    name: 'Solitaire Diamond Ring',
    slug: 'solitaire-diamond-ring',
    description: 'Stunning 1 carat diamond set in platinum. The ultimate symbol of love and commitment.',
    price: 1299.00,
    category: MOCK_CATEGORIES[0], // Rings
    images: [
      {
        id: 202,
        url: 'https://images.unsplash.com/photo-1605100804763-ebea232a937a?q=80&w=800&auto=format&fit=crop',
        alternativeText: 'Solitaire Diamond Ring'
      }
    ]
  },
  {
    id: 3,
    documentId: 'prod_pearl_necklace',
    name: 'Freshwater Pearl Necklace',
    slug: 'freshwater-pearl-necklace',
    description: 'Elegant string of freshwater pearls. A sophisticated addition to any outfit.',
    price: 149.50,
    category: MOCK_CATEGORIES[1], // Necklaces
    images: [
      {
        id: 203,
        url: 'https://images.unsplash.com/photo-1599643477877-507bee2d03cc?q=80&w=800&auto=format&fit=crop',
        alternativeText: 'Freshwater Pearl Necklace'
      }
    ]
  },
  {
      id: 4,
      documentId: 'prod_gold_necklace',
      name: 'Gold Chain Necklace',
      slug: 'gold-chain-necklace',
      description: 'Simple and elegant gold chain. Perfect for layering or wearing alone.',
      price: 350.00,
      category: MOCK_CATEGORIES[1], // Necklaces
      images: [
        {
          id: 204,
          url: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop',
          alternativeText: 'Gold Chain Necklace'
        }
      ]
    },
    {
        id: 5,
        documentId: 'prod_diamond_studs',
        name: 'Diamond Stud Earrings',
        slug: 'diamond-stud-earrings',
        description: 'Classic diamond studs that add sparkle to any look. 0.5 carat total weight.',
        price: 599.00,
        category: MOCK_CATEGORIES[2], // Earrings
        images: [
          {
            id: 205,
            url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop',
            alternativeText: 'Diamond Stud Earrings'
          }
        ]
      }
];
