export type CategoryType = 'hand_soap' | 'body_wash' | 'dish_soap' | 'laundry_liquid';

export interface ProductVariant {
  id: string;
  productId: string;
  volumeMl: number; // e.g. 250, 500, 1000, 5000, 10000
  priceTzs: number;
  stockQuantity: number;
  sku: string;
  image?: string;
  isBulkRefill?: boolean;
  bulkDiscountPercent?: number; // e.g. 35 for 35% savings
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: CategoryType;
  scent: string;
  ingredients: string[];
  mainImage: string;
  galleryImages: string[];
  isActive: boolean;
  rating: number;
  reviewCount: number;
  featured?: boolean;
  variants: ProductVariant[];
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  location: string; // e.g., "Mbezi Beach, Dar es Salaam"
  rating: number; // 1 to 5
  comment: string;
  date: string;
  verifiedPurchase: boolean;
}

export interface Customer {
  id?: string;
  fullName: string;
  phoneNumber: string; // 07XXXXXXXX or 06XXXXXXXX or +255...
  email?: string;
  deliveryAddress: string;
  region: string; // e.g. "Dar es Salaam", "Arusha", "Mwanza"
  district?: string;
}

export type PaymentProvider = 'mpesa' | 'tigopesa' | 'airtelmoney' | 'halopesa' | 'selcom_card';

export type PaymentStatus = 'PENDING' | 'SUCCESS' | 'FAILED';

export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productName: string;
  volumeMl: number;
  unitPriceTzs: number;
  quantity: number;
  totalPriceTzs: number;
  productImage: string;
}

export interface Order {
  id: string;
  orderNumber: string; // AFR-2026-XXXX
  customer: Customer;
  items: OrderItem[];
  subtotalTzs: number;
  deliveryFeeTzs: number;
  discountTzs: number;
  totalTzs: number;
  paymentMethod: PaymentProvider;
  paymentStatus: PaymentStatus;
  paymentReference?: string;
  orderStatus: OrderStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentTransaction {
  id: string;
  orderId: string;
  provider: PaymentProvider;
  amountTzs: number;
  phoneNumber: string;
  transactionReference: string;
  status: PaymentStatus;
  rawResponse?: string;
  createdAt: string;
}

export interface TanzaniaRegionDelivery {
  region: string;
  feeTzs: number;
  estimatedDays: string;
}

export interface AdminAnalytics {
  totalRevenueTzs: number;
  totalOrdersCount: number;
  paidOrdersCount: number;
  pendingOrdersCount: number;
  topProducts: { name: string; category: string; unitsSold: number; revenueTzs: number }[];
  salesByRegion: { region: string; orderCount: number; revenueTzs: number }[];
}
