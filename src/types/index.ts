// Business-related types
export interface Business {
  id: string;
  name: string;
  category: BusinessCategory;
  status: 'open' | 'closed';
  description?: string;
  address?: string;
  phone?: string;
  rating?: number;
  image?: string;
  distance?: string;
}

export type BusinessCategory = 
  | 'spaza'
  | 'food'
  | 'services'
  | 'retail'
  | 'health'
  | 'transport';

export interface CategoryInfo {
  id: BusinessCategory;
  name: string;
  icon: string;
  color: string;
}

// Dashboard types
export interface DashboardItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  route: string;
  gradient: string;
}

// Order types
export interface Order {
  id: string;
  businessId: string;
  businessName: string;
  items: OrderItem[];
  status: OrderStatus;
  total: number;
  createdAt: Date;
  deliveryAddress?: string;
}

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'delivering'
  | 'delivered'
  | 'cancelled';

// User types
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  savedBusinesses?: string[];
}

// Auth types
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
}
