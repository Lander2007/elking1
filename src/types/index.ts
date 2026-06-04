export interface Product {
  id: string;
  name: string;
  nameAr: string;
  brand: 'samsung' | 'iphone';
  model: string;
  category: string;
  price: number;
  originalPrice?: number;
  images: string[];
  colors: string[];
  material: string;
  weight: string;
  warranty: string;
  rating: number;
  reviewCount: number;
  stock: number;
  isNew?: boolean;
  isFeatured?: boolean;
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface ShippingInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
  country: string;
}

export interface PaymentInfo {
  method: 'credit_card' | 'paypal' | 'cod';
  cardLastFour?: string;
  transactionId?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  shipping: ShippingInfo;
  payment: PaymentInfo;
  createdAt: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  lowStockCount: number;
  revenueByDate: { date: string; amount: number }[];
  ordersByStatus: { status: OrderStatus; count: number }[];
  topProducts: { name: string; sales: number }[];
}

export interface Admin {
  stats: DashboardStats;
}
