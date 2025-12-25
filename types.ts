
export enum OrderStatus {
  PENDING = 'Pending',
  CONFIRMED = 'Confirmed',
  SHIPPED = 'Shipped',
  DELIVERED = 'Delivered',
  CANCELLED = 'Cancelled'
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  discountPrice?: number;
  description: string;
  images: string[];
  stock: number;
  rating: number;
  reviews: number;
  brand: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  date: string;
  customer: {
    name: string;
    email: string;
    address: string;
  };
  paymentMethod: 'COD' | 'Online';
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
}
