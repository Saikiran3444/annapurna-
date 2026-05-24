export type Language = 'en' | 'te';

export interface Product {
  id: string;
  nameEn: string;
  nameTe: string;
  category: string;
  price: number; // in Rupees
  unitEn: string; // e.g. "1 kg", "500 ml"
  unitTe: string; // e.g. "1 కేజీ", "500 మి.లీ"
  rating: number;
  image: string;
  descriptionEn: string;
  descriptionTe: string;
  isBestSeller: boolean;
  stock: number;
  farmerId: string;
  arrivalsToday: boolean;
  nutritionalInfoEn: string;
  nutritionalInfoTe: string;
  labTested: boolean;
}

export interface Farmer {
  id: string;
  nameEn: string;
  nameTe: string;
  villageEn: string;
  villageTe: string;
  districtEn: string;
  districtTe: string;
  cropEn: string;
  cropTe: string;
  image: string;
  storyEn: string;
  storyTe: string;
  certifiedOrganic: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  subscriptionFrequency?: 'once' | 'weekly' | 'monthly';
}

export interface TrackingStep {
  status: 'pending' | 'packed' | 'shipping' | 'delivered';
  titleEn: string;
  titleTe: string;
  descriptionEn: string;
  descriptionTe: string;
  time: string;
  active: boolean;
  done: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  discount: number;
  finalAmount: number;
  status: 'pending' | 'packed' | 'shipping' | 'delivered';
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  address: string;
  pinCode: string;
  paymentMethod: 'cod' | 'upi';
  deliveryBoyName?: string;
  deliveryBoyPhone?: string;
  createdAt: string;
  trackingSteps: TrackingStep[];
}

export interface CouponCode {
  code: string;
  discountPercent: number;
  descriptionEn: string;
  descriptionTe: string;
}

export interface Testimonial {
  id: string;
  nameEn: string;
  nameTe: string;
  rating: number;
  commentEn: string;
  commentTe: string;
  date: string;
  verifiedOrder: boolean;
}

export interface DeliveryZone {
  pin: string;
  areaEn: string;
  areaTe: string;
  deliverable: boolean;
  deliveryTimeEn: string;
  deliveryTimeTe: string;
  assignedDeliveryBoy: string;
  deliveryBoyPhone: string;
}

export interface UserSession {
  type: 'customer' | 'admin';
  userId: string;
  mobile: string;
  email?: string;
}
