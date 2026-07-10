// ─────────────────────────────────────────────────────────────────────────────
// TruckSpot — Unified TypeScript Interfaces
// ─────────────────────────────────────────────────────────────────────────────

// ── Locations ────────────────────────────────────────────────────────────────
export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Area {
  id: string;
  name: string;
  governorate: string;
  coordinates: Coordinates;
}

// ── Users ─────────────────────────────────────────────────────────────────────
export type UserRole = 'customer' | 'vendor' | 'admin';
export type UserStatus = 'active' | 'banned' | 'pending_approval';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;        // plain text for prototype (would be hashed in prod)
  role: UserRole;
  phone?: string;
  avatar?: string;
  status: UserStatus;
  governorate?: string;
  area?: string;
  address?: string;
  coordinates?: Coordinates;
  createdAt: string;
  truckId?: string;        // vendors only
}

// ── Menu ──────────────────────────────────────────────────────────────────────
export type MenuCategory = 'Mains' | 'Sides' | 'Drinks' | 'Desserts';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: MenuCategory;
  popular?: boolean;
  available?: boolean;
}

// ── Food Trucks ───────────────────────────────────────────────────────────────
export type TruckStatus = 'pending' | 'active' | 'suspended' | 'rejected';

export interface FoodTruck {
  id: string;
  name: string;
  description: string;
  cuisine: string;
  ownerId: string;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  priceRange: '$' | '$$' | '$$$';
  isOpen: boolean;
  hours: string;
  location: string;        // display string e.g. "Nasr City"
  area: string;            // district id
  governorate: string;
  address?: string;
  coordinates: Coordinates;
  distance?: string;       // dynamically calculated
  prepTime: number;        // minutes
  phone?: string;
  menu: MenuItem[];
  status: TruckStatus;
  createdAt: string;
}

// ── Cart ──────────────────────────────────────────────────────────────────────
export interface CartItem extends MenuItem {
  quantity: number;
  truckId: string;
  truckName: string;
  specialInstructions?: string;
}

export interface CartConflict {
  pendingItem: MenuItem;
  pendingTruckId: string;
  pendingTruckName: string;
  currentTruckName: string;
}

// ── Orders ────────────────────────────────────────────────────────────────────
export type OrderStatus =
  | 'pending'
  | 'accepted'
  | 'preparing'
  | 'ready'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone?: string;
  truckId: string;
  truckName: string;
  vendorId: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  total: number;
  status: OrderStatus;
  orderType: 'pickup' | 'delivery';
  deliveryAddress: string;
  paymentMethod: 'card' | 'cash';
  assignedDriverId?: string;
  estimatedTime?: string;
  createdAt: string;
  updatedAt: string;
}

// ── Reviews ───────────────────────────────────────────────────────────────────
export interface Review {
  id: string;
  orderId: string;
  truckId: string;
  customerId: string;
  customerName: string;
  rating: number;
  comment: string;
  vendorReply?: string;
  createdAt: string;
}

// ── Drivers ───────────────────────────────────────────────────────────────────
export type DriverStatus = 'available' | 'on_delivery' | 'offline';

export interface Driver {
  id: string;
  name: string;
  phone: string;
  status: DriverStatus;
  currentOrderId?: string;
  vehicleType?: string;
}

// ── Category (browse UI) ──────────────────────────────────────────────────────
export interface Category {
  id: string;
  name: string;
  icon: string;
}

// ── Notifications ─────────────────────────────────────────────────────────────
export interface Notification {
  id: string;
  userId: string;
  message: string;
  type: 'order' | 'review' | 'approval' | 'system';
  read: boolean;
  createdAt: string;
  orderId?: string;
  link?: string;
}

// ── App Persistence ───────────────────────────────────────────────────────────
export interface AppData {
  users: User[];
  trucks: FoodTruck[];
  orders: Order[];
  reviews: Review[];
  drivers: Driver[];
  notifications: Notification[];
}
