export type ProductCategory = 'gaming' | 'business' | 'student' | 'creator' | 'ultrabook' | 'macbook';

export type ProductBrand =
  | 'ASUS'
  | 'HP'
  | 'Dell'
  | 'Lenovo'
  | 'Acer'
  | 'Apple'
  | 'MSI'
  | 'Razer'
  | 'Samsung'
  | 'LG';

export interface ProductSpecification {
  [key: string]: string;
}

export interface ProductTelemetry {
  badge: string;
  tierLabel: string;
  releaseTag: string;
  chassisLabel: string;
  chassisColorTag: string;
  shortSpecs: string;
  emiText: string;
  accentTheme: 'cyan' | 'violet' | 'tint';
  cinebenchR23: number;
  cinebenchDelta: string;
  cinebenchSub: string;
  timeSpyGpu: number;
  gpuTgpBadge: string;
  timeSpySub: string;
  cpuTitle: string;
  cpuNode: string;
  cpuClock: string;
  thermalsDba: string;
  thermalsBadge: string;
  thermalsCooling: string;
  panelTitle: string;
  panelDetail: string;
  panelSub: string;
  refreshHz: string;
  nitsText: string;
  displaySub: string;
  gamutTitle: string;
  gamutSub: string;
  ramTitle: string;
  ramExpandable: string;
  ramExpandableTone: 'cyan' | 'error' | 'tint';
  ramSub: string;
  storageTitle: string;
  storageRead: string;
  storageBay: string;
  upgradabilityScore: string;
  upgradabilityTier: string;
  upgradabilitySub: string;
  ports: { label: string; highlight?: boolean }[];
  batteryTitle: string;
  batteryCharge: string;
  batteryLife: string;
  weightTitle: string;
  weightSub: string;
  thermalPaste: string;
  bloatwareStatus: string;
  warrantyTitle: string;
  warrantySub: string;
  benchBay: string;
}

export interface Product {
  id: string;
  brand: ProductBrand;
  name: string;
  category: ProductCategory;
  processor: string;
  ram: string;
  storage: string;
  graphics: string;
  display: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  images: string[];
  colors: string[];
  inStock: boolean;
  description: string;
  specifications: ProductSpecification;
  tags: string[];
  isNew?: boolean;
  isFeatured?: boolean;
  telemetry?: ProductTelemetry;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedColor: string;
}

export interface WishlistItem {
  id: string;
  productId: string;
  addedAt: Date;
}

export interface FilterState {
  brands: ProductBrand[];
  priceRange: [number, number];
  processors: string[];
  ramOptions: string[];
  storageOptions: string[];
  graphicsOptions: string[];
  categories: ProductCategory[];
}

export type SortOption = 'price-asc' | 'price-desc' | 'popularity' | 'newest' | 'rating';

export interface ProductFilters {
  searchQuery: string;
  selectedBrands: ProductBrand[];
  priceRange: [number, number];
  selectedProcessors: string[];
  selectedRam: string[];
  selectedStorage: string[];
  selectedGraphics: string[];
  selectedCategories: ProductCategory[];
  sortBy: SortOption;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  date: Date;
  verified: boolean;
  helpful: number;
}

export interface Address {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  shippingAddress: Address;
  paymentMethod: PaymentMethod;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type PaymentMethod = 'cod' | 'upi' | 'card' | 'netbanking';

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface CategoryInfo {
  id: ProductCategory;
  title: string;
  description: string;
  image: string;
  productCount: number;
}

export interface FeatureCard {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  title: string;
  comment: string;
  location: string;
  date: Date;
}

export interface PromotionalOffer {
  id: string;
  title: string;
  description: string;
  image: string;
  discount: string;
  validUntil?: Date;
  products: string[];
  ctaText: string;
  ctaLink: string;
}
