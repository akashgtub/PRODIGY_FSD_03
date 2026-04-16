export interface DashboardStats {
  total_users: number;
  total_products: number;
  total_vendors: number;
  total_orders: number;
  total_revenue: number;
}

export interface Attribute {
  name: string;
  value: string;
}

export interface Variant {
  id: string;
  name: string; // e.g., "Size", "Color"
  options: string[]; // e.g., ["S", "M", "L"] or ["Red", "Blue"]
}

export interface Product {
  _id?: string;
  name: string;
  category: string;
  subcategory?: string;
  brand?: string;
  price: number;
  discount_price?: number;
  stock: number;
  low_stock_threshold: number;
  vendor_id: string;
  vendor_name?: string;
  description: string;
  status: 'active' | 'inactive' | 'draft' | 'pending_approval';
  attributes: Attribute[];
  variants: Variant[];
  is_featured: boolean;
  is_sponsored: boolean;
  tags: string[];
  search_keywords: string[];
  meta_title?: string;
  meta_description?: string;
  popularity_score: number;
  rating: number;
  created_at: string;
}

export interface User {
  _id?: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  status: 'active' | 'blocked';
  role: 'customer' | 'admin';
  order_count: number;
  total_spent: number;
  created_at: string;
}

export interface Vendor {
  _id?: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  logo?: string;
  is_verified: boolean;
  kyc_status: 'pending' | 'verified' | 'rejected';
  rating: number;
  commission_rate: number;
  total_products: number;
  performance_score: number;
  total_sales: number;
  balance: number;
  created_at: string;
}

export interface OrderItem {
  product_id: string;
  product_name: string;
  quantity: number;
  price: number;
  image?: string;
}

export interface OrderStatusHistory {
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled' | 'returned' | 'refunded';
  timestamp: string;
  comment?: string;
}

export interface Order {
  _id?: string;
  user_id: string;
  user_name: string;
  items: OrderItem[];
  total_amount: number;
  order_status: 'pending' | 'shipped' | 'delivered' | 'cancelled' | 'returned' | 'refunded';
  status_history: OrderStatusHistory[];
  payment_method: string;
  payment_status: 'pending' | 'completed' | 'failed' | 'refunded';
  shipping_address: string;
  phone_number?: string;
  tracking_id?: string;
  invoice_url?: string;
  created_at: string;
}

export interface Transaction {
  _id: string;
  order_id: string;
  user_id: string;
  user_name: string;
  amount: number;
  currency: string;
  method: string;
  status: 'success' | 'failed' | 'processing' | 'refunded';
  gateway: string;
  timestamp: string;
}

