import { Business, CategoryInfo, DashboardItem, Order } from '@/types';

export const categories: CategoryInfo[] = [
  { id: 'spaza', name: 'Spaza Shops', icon: 'Store', color: 'primary' },
  { id: 'food', name: 'Food & Dining', icon: 'UtensilsCrossed', color: 'accent' },
  { id: 'services', name: 'Services', icon: 'Wrench', color: 'teal' },
  { id: 'retail', name: 'Retail', icon: 'ShoppingBag', color: 'primary' },
  { id: 'health', name: 'Health', icon: 'Heart', color: 'destructive' },
  { id: 'transport', name: 'Transport', icon: 'Car', color: 'teal' },
];

export const mockBusinesses: Business[] = [
  {
    id: '1',
    name: "Mama's Spaza Shop",
    category: 'spaza',
    status: 'open',
    description: 'Your local neighborhood store with everything you need',
    address: '123 Main Street, Khayelitsha',
    phone: '+27 82 123 4567',
    rating: 4.5,
    distance: '0.3 km',
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400',
  },
  {
    id: '2',
    name: 'Township Fresh Foods',
    category: 'spaza',
    status: 'open',
    description: 'Fresh groceries and daily essentials',
    address: '45 Freedom Ave, Soweto',
    rating: 4.2,
    distance: '0.5 km',
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=400',
  },
  {
    id: '3',
    name: 'Baba Kota Stand',
    category: 'food',
    status: 'open',
    description: 'Best kota in town with fresh ingredients',
    address: '78 Mandela Drive, Alexandra',
    rating: 4.8,
    distance: '0.8 km',
    image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400',
  },
  {
    id: '4',
    name: 'Sisi Braai Corner',
    category: 'food',
    status: 'closed',
    description: 'Traditional braai and pap',
    address: '12 Ubuntu Street, Langa',
    rating: 4.6,
    distance: '1.2 km',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400',
  },
  {
    id: '5',
    name: 'Quick Fix Electronics',
    category: 'services',
    status: 'open',
    description: 'Phone repairs and electronics services',
    address: '90 Tech Lane, Gugulethu',
    rating: 4.3,
    distance: '1.5 km',
    image: 'https://images.unsplash.com/photo-1588508065123-287b28e013da?w=400',
  },
  {
    id: '6',
    name: 'Community Hair Salon',
    category: 'services',
    status: 'open',
    description: 'All styles - braids, cuts, and treatments',
    address: '34 Style Street, Nyanga',
    rating: 4.7,
    distance: '0.9 km',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400',
  },
  {
    id: '7',
    name: 'Fashion Corner',
    category: 'retail',
    status: 'open',
    description: 'Trendy clothes at affordable prices',
    address: '56 Fashion Ave, Mitchells Plain',
    rating: 4.1,
    distance: '2.1 km',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400',
  },
  {
    id: '8',
    name: 'Community Pharmacy',
    category: 'health',
    status: 'open',
    description: 'Medicines and health consultations',
    address: '23 Health Road, Philippi',
    rating: 4.4,
    distance: '1.8 km',
    image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?w=400',
  },
];

export const mockOrders: Order[] = [
  {
    id: 'KL-2024-001',
    businessId: '1',
    businessName: "Mama's Spaza Shop",
    items: [
      { id: '1', name: 'Bread', quantity: 2, price: 18.99 },
      { id: '2', name: 'Milk 2L', quantity: 1, price: 32.50 },
      { id: '3', name: 'Eggs (6 pack)', quantity: 1, price: 29.99 },
    ],
    status: 'delivering',
    total: 100.47,
    createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 mins ago
    deliveryAddress: '15 Hope Street, Khayelitsha',
  },
  {
    id: 'KL-2024-002',
    businessId: '3',
    businessName: 'Baba Kota Stand',
    items: [
      { id: '1', name: 'Full House Kota', quantity: 2, price: 65.00 },
      { id: '2', name: 'Coke 500ml', quantity: 2, price: 18.00 },
    ],
    status: 'preparing',
    total: 166.00,
    createdAt: new Date(Date.now() - 1000 * 60 * 15), // 15 mins ago
    deliveryAddress: '15 Hope Street, Khayelitsha',
  },
  {
    id: 'KL-2024-003',
    businessId: '2',
    businessName: 'Township Fresh Foods',
    items: [
      { id: '1', name: 'Fresh Veggies Bundle', quantity: 1, price: 89.99 },
    ],
    status: 'delivered',
    total: 89.99,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    deliveryAddress: '15 Hope Street, Khayelitsha',
  },
  {
    id: 'KL-2024-004',
    businessId: '6',
    businessName: 'Community Hair Salon',
    items: [
      { id: '1', name: 'Braiding Service', quantity: 1, price: 350.00 },
    ],
    status: 'delivered',
    total: 350.00,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
  },
];

export const featuredBusinesses = mockBusinesses.filter(b => b.rating && b.rating >= 4.5);

export const trendingBusinesses = mockBusinesses
  .filter(b => b.status === 'open')
  .slice(0, 4);

export const dashboardItems: DashboardItem[] = [
  {
    id: 'browse',
    title: 'Browse Spazas',
    description: 'Find local businesses near you',
    icon: 'Store',
    route: '/browse',
    gradient: 'gradient-primary',
  },
  {
    id: 'orders',
    title: 'My Orders',
    description: 'View your order history',
    icon: 'ShoppingBag',
    route: '/orders',
    gradient: 'gradient-accent',
  },
  {
    id: 'tracking',
    title: 'Track Delivery',
    description: 'Real-time delivery updates',
    icon: 'MapPin',
    route: '/tracking',
    gradient: 'gradient-teal',
  },
  {
    id: 'hub',
    title: 'Empowerment Hub',
    description: 'Resources for entrepreneurs',
    icon: 'Lightbulb',
    route: '/hub',
    gradient: 'gradient-hub',
  },
];
