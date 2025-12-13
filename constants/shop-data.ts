export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  description: string;
  image: string;
  colors: string[];
  tags: string[];
  isFeatured?: boolean;
  isNew?: boolean;
};

export const categories = [
  'All',
  'Sneakers',
  'Headphones',
  'Jackets',
  'Watches',
  'Bags',
] as const;

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Nova Runner X',
    brand: 'Arc Motion',
    category: 'Sneakers',
    price: 129.99,
    rating: 4.7,
    reviews: 418,
    description:
      'A lightweight daily sneaker with adaptive foam and breathable knit upper for all-day comfort.',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    colors: ['Neon Orange', 'Matte Black', 'Pearl White'],
    tags: ['Running', 'Best Seller'],
    isFeatured: true,
    isNew: true,
  },
  {
    id: 'p2',
    name: 'Pulse ANC Pro',
    brand: 'Sonicore',
    category: 'Headphones',
    price: 189.0,
    rating: 4.8,
    reviews: 1220,
    description:
      'Over-ear wireless headphones with hybrid noise canceling, spatial audio, and 40-hour battery life.',
    image:
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80',
    colors: ['Graphite', 'Cream'],
    tags: ['Audio', 'Premium'],
    isFeatured: true,
  },
  {
    id: 'p3',
    name: 'Metro Utility Jacket',
    brand: 'North Yard',
    category: 'Jackets',
    price: 99.5,
    rating: 4.4,
    reviews: 204,
    description:
      'Weather-resistant shell jacket with four utility pockets and a structured urban fit.',
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80',
    colors: ['Olive', 'Stone'],
    tags: ['Outerwear'],
  },
  {
    id: 'p4',
    name: 'Chrono V2',
    brand: 'Aster Time',
    category: 'Watches',
    price: 249.0,
    rating: 4.6,
    reviews: 88,
    description:
      'Minimal stainless steel chronograph with sapphire glass and genuine leather strap.',
    image:
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=900&q=80',
    colors: ['Silver', 'Midnight'],
    tags: ['Classic', 'Limited'],
    isNew: true,
  },
  {
    id: 'p5',
    name: 'Transit Sling',
    brand: 'CarryLab',
    category: 'Bags',
    price: 59.0,
    rating: 4.5,
    reviews: 339,
    description:
      'Compact sling bag with anti-theft zip, hidden pocket, and tablet-friendly main compartment.',
    image:
      'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=900&q=80',
    colors: ['Carbon', 'Sand'],
    tags: ['Travel'],
  },
  {
    id: 'p6',
    name: 'Studio Pods Mini',
    brand: 'Sonicore',
    category: 'Headphones',
    price: 79.99,
    rating: 4.3,
    reviews: 642,
    description:
      'Pocket earbuds with low-latency mode and dual-device switching for phone and laptop.',
    image:
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=900&q=80',
    colors: ['White', 'Black'],
    tags: ['Wireless'],
  },
];

export const cartSample = [
  { productId: 'p1', quantity: 1 },
  { productId: 'p5', quantity: 2 },
];

export const formatCurrency = (value: number) => `$${value.toFixed(2)}`;
