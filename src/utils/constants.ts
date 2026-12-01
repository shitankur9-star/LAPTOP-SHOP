export const BRANDS = [
  'ASUS',
  'HP',
  'Dell',
  'Lenovo',
  'Acer',
  'Apple',
  'MSI',
  'Razer',
  'Samsung',
  'LG',
] as const;

export const CATEGORIES = [
  { id: 'gaming', title: 'Gaming Laptops', description: 'High-TGP RTX 40-series rigs built for competitive dominance' },
  { id: 'business', title: 'Business Workstations', description: 'Enterprise-grade silicon portables for mission-critical mobility' },
  { id: 'student', title: 'Student Laptops', description: 'Balanced power and battery endurance for engineering & study' },
  { id: 'creator', title: 'Creator Workstations', description: 'Pantone-validated OLED & 100% DCI-P3 calibrated panels' },
  { id: 'ultrabook', title: 'Featherweight Ultrabooks', description: 'CNC aluminum unibody machines under 1.5kg' },
  { id: 'macbook', title: 'MacBook Pro & Air', description: 'Apple Silicon unified memory architectural flagships' },
] as const;

export const PROCESSORS = [
  'Intel Core i3',
  'Intel Core i5',
  'Intel Core i7',
  'Intel Core i9',
  'Intel Core Ultra 5',
  'Intel Core Ultra 7',
  'Intel Core Ultra 9',
  'AMD Ryzen 3',
  'AMD Ryzen 5',
  'AMD Ryzen 7',
  'AMD Ryzen 9',
  'Apple M2',
  'Apple M3',
  'Apple M3 Pro',
  'Apple M3 Max',
] as const;

export const RAM_OPTIONS = [
  '8GB',
  '16GB',
  '24GB',
  '32GB',
  '48GB',
  '64GB',
  '96GB',
  '128GB',
] as const;

export const STORAGE_OPTIONS = [
  '256GB SSD',
  '512GB SSD',
  '1TB SSD',
  '2TB SSD',
  '4TB SSD',
  '8TB SSD',
] as const;

export const GRAPHICS_OPTIONS = [
  'Integrated Graphics',
  'NVIDIA RTX 2050',
  'NVIDIA RTX 3050',
  'NVIDIA RTX 3060',
  'NVIDIA RTX 4050',
  'NVIDIA RTX 4060',
  'NVIDIA RTX 4070',
  'NVIDIA RTX 4080',
  'NVIDIA RTX 4090',
  'AMD Radeon',
  'Apple GPU',
] as const;

export const PRICE_RANGES = [
  { label: 'Under ₹50,000', min: 0, max: 50000 },
  { label: '₹50,000 - ₹80,000', min: 50000, max: 80000 },
  { label: '₹80,000 - ₹1,20,000', min: 80000, max: 120000 },
  { label: '₹1,20,000 - ₹2,00,000', min: 120000, max: 200000 },
  { label: 'Above ₹2,00,000', min: 200000, max: Infinity },
] as const;

export const SORT_OPTIONS = [
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popularity', label: 'Popularity' },
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'rating', label: 'Best Rated' },
] as const;

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
] as const;

export const PAYMENT_METHODS = [
  { id: 'cod', name: 'Cash on Delivery', description: 'Pay when you receive your order', icon: '💵' },
  { id: 'upi', name: 'UPI Auto-Pay', description: 'Scan QR code or enter UPI ID', icon: '📱' },
  { id: 'card', name: 'Visa 3D-Secure / Mastercard', description: 'Secure card payment gateway', icon: '💳' },
  { id: 'netbanking', name: 'Net Banking / Vault', description: 'Pay directly from your bank', icon: '🏦' },
] as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'All Laptops', href: '/products' },
  { label: 'Gaming', href: '/products?category=gaming' },
  { label: 'Business', href: '/products?category=business' },
  { label: 'Ultrabooks', href: '/products?category=ultrabook' },
  { label: 'Compare', href: '/compare' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const FOOTER_LINKS = {
  hardwareMatrix: [
    { label: 'RTX 40-Series Fleet', href: '/products?category=gaming' },
    { label: 'Esports Rigs (240Hz+)', href: '/products?category=gaming' },
    { label: 'Architectural Portables', href: '/products?category=business' },
    { label: 'Featherweight Flagships', href: '/products?category=ultrabook' },
    { label: 'Thermal Comparison Matrix', href: '/compare' },
  ],
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'All Laptops', href: '/products' },
    { label: 'Silicon Arena', href: '/compare' },
    { label: 'Wishlist', href: '/wishlist' },
  ],
  support: [
    { label: 'Contact & Concierge', href: '/contact' },
    { label: 'FAQs', href: '/faq' },
    { label: 'Warranty Status', href: '/contact' },
    { label: 'Tech Insights', href: '/blog' },
  ],
  company: [
    { label: 'About Showroom', href: '/about' },
    { label: 'Privacy Policy', href: '/about' },
    { label: 'Terms of Service', href: '/about' },
  ],
} as const;

export const SOCIAL_LINKS = [
  { name: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
  { name: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  { name: 'YouTube', href: 'https://youtube.com', icon: 'youtube' },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
] as const;

export const COMPANY_INFO = {
  name: "ANKUR'S LAPTOP SHOWROOM",
  tagline: 'Discover Power. Experience Innovation.',
  description:
    'Premier destination for bespoke gaming workstations, enterprise portables, and aerospace-engineered mobile computation systems. Built strictly for the elite enthusiast.',
  address: 'Titanium Arcade, 4th Floor, Tech Boulevard',
  addressSub: 'Silicon Corridor, Bengaluru 560103',
  phone: '+91 98450 78210',
  email: 'concierge@ankurslaptopshowroom.com',
  hours: 'Mon - Sun: 10:00 AM - 09:30 PM IST',
  gstNumber: '29AAAAA0000A1Z5',
  cin: 'U74999KA2025PTC123456',
} as const;

export const ANIMATION_DURATIONS = {
  fast: 150,
  normal: 300,
  slow: 500,
  slower: 800,
} as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

export const LOCAL_STORAGE_KEYS = {
  CART: 'ankur_cart',
  WISHLIST: 'ankur_wishlist',
  COMPARE: 'ankur_compare_slots',
  THEME: 'ankur_theme',
  RECENTLY_VIEWED: 'ankur_recently_viewed',
  USER_PREFERENCES: 'ankur_user_preferences',
} as const;
