export interface Product {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  price: number; // 599
  mrp: number; // 999
  discountPercent: number; // 40
  rating: number; // e.g. 4.8
  reviewCount: number; // e.g. 124
  category: 'oversized' | 'black' | 'graphic' | 'new-arrivals' | 'bestsellers' | 'premium';
  gsm: number; // 180
  fit: string; // 'Oversized Boxy Fit'
  color: string;
  colorHex: string;
  sizes: Array<'S' | 'M' | 'L' | 'XL' | 'XXL'>;
  inStock: boolean;
  isBestseller: boolean;
  isNewDrop: boolean;
  images: {
    front: string;
    back: string;
    fabric: string;
    model: string;
  };
  description: string;
  fabricDetails: string;
  tags: string[];
}

export interface CartItem {
  id: string; // unique item uuid (product.id + size)
  productId: string;
  product: Product;
  size: 'S' | 'M' | 'L' | 'XL' | 'XXL';
  color: string;
  quantity: number;
  isComboItem?: boolean;
  comboGroupId?: string;
}

export interface ComboItemSelection {
  productId: string;
  size: 'S' | 'M' | 'L' | 'XL' | 'XXL';
}

export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  verified: boolean;
  title: string;
  comment: string;
  fitFeedback: 'True to Size' | 'Oversized Fit' | 'Perfect Drape';
  sizeBought: string;
  userImage?: string;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  pincode: string;
  addressLine: string;
  city: string;
  state: string;
  landmark?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  comboDiscount: number;
  couponDiscount: number;
  total: number;
  paymentMethod: 'cod' | 'upi' | 'card';
  address: ShippingAddress;
  status: 'Order Placed' | 'Dispatched' | 'In Transit' | 'Out for Delivery' | 'Delivered';
  createdAt: string;
  estimatedDelivery: string;
  trackingNumber: string;
  carrier: string;
}
