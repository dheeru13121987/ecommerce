
import { Product, Category, OrderStatus, Order } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Electronics', slug: 'electronics', image: 'https://picsum.photos/seed/elec/400/400' },
  { id: '2', name: 'Fashion', slug: 'fashion', image: 'https://picsum.photos/seed/fash/400/400' },
  { id: '3', name: 'Home & Living', slug: 'home', image: 'https://picsum.photos/seed/home/400/400' },
  { id: '4', name: 'Beauty', slug: 'beauty', image: 'https://picsum.photos/seed/beauty/400/400' },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'SwiftSound Wireless Headphones',
    category: 'Electronics',
    price: 199,
    discountPrice: 149,
    description: 'Experience premium sound quality with noise cancellation technology.',
    images: ['https://picsum.photos/seed/audio1/600/600', 'https://picsum.photos/seed/audio2/600/600'],
    stock: 50,
    rating: 4.8,
    reviews: 124,
    brand: 'SwiftAudio'
  },
  {
    id: 'p2',
    name: 'Luxe Cotton Tee',
    category: 'Fashion',
    price: 45,
    description: 'Premium Egyptian cotton for ultimate comfort and durability.',
    images: ['https://picsum.photos/seed/tee1/600/600'],
    stock: 120,
    rating: 4.5,
    reviews: 89,
    brand: 'SwiftStyle'
  },
  {
    id: 'p3',
    name: 'Smart Home Hub V2',
    category: 'Electronics',
    price: 299,
    discountPrice: 249,
    description: 'Control your entire home with voice commands and smart automation.',
    images: ['https://picsum.photos/seed/hub/600/600'],
    stock: 15,
    rating: 4.9,
    reviews: 210,
    brand: 'SwiftTech'
  },
  {
    id: 'p4',
    name: 'Mineral Glow Serum',
    category: 'Beauty',
    price: 38,
    description: 'Revitalize your skin with our all-natural nutrient-rich formula.',
    images: ['https://picsum.photos/seed/serum/600/600'],
    stock: 85,
    rating: 4.7,
    reviews: 156,
    brand: 'SwiftGlow'
  },
  {
    id: 'p5',
    name: 'Nordic Ceramic Vase',
    category: 'Home & Living',
    price: 65,
    description: 'Handcrafted ceramic vase with a minimalist matte finish.',
    images: ['https://picsum.photos/seed/vase/600/600'],
    stock: 40,
    rating: 4.6,
    reviews: 45,
    brand: 'SwiftHome'
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    items: [{ ...INITIAL_PRODUCTS[0], quantity: 1 }],
    total: 149,
    status: OrderStatus.DELIVERED,
    date: '2023-10-25',
    customer: { name: 'John Doe', email: 'john@example.com', address: '123 Main St, New York' },
    paymentMethod: 'Online'
  },
  {
    id: 'ORD-002',
    items: [{ ...INITIAL_PRODUCTS[1], quantity: 2 }],
    total: 90,
    status: OrderStatus.SHIPPED,
    date: '2023-11-01',
    customer: { name: 'Jane Smith', email: 'jane@example.com', address: '456 Oak Ave, Los Angeles' },
    paymentMethod: 'COD'
  }
];
