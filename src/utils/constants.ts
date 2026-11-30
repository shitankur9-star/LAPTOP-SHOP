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
  { id: 'gaming', title: 'Gaming Laptops', description: 'High-performance machines for serious gamers' },
  { id: 'business', title: 'Business Laptops', description: 'Professional laptops for productivity and mobility' },
  { id: 'student', title: 'Student Laptops', description: 'Affordable laptops for education and learning' },
  { id: 'creator', title: 'Creator Laptops', description: 'Color-accurate displays for content creation' },
  { id: 'ultrabook', title: 'Ultrabooks', description: 'Ultra-portable premium laptops' },
  { id: 'macbook', title: 'MacBooks', description: 'Apple\'s premium laptop lineup' },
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
  { id: 'upi', name: 'UPI', description: 'Scan QR code or enter UPI ID', icon: '📱' },
  { id: 'card', name: 'Credit/Debit Card', description: 'Secure card payment gateway', icon: '💳' },
  { id: 'netbanking', name: 'Net Banking', description: 'Pay directly from your bank', icon: '🏦' },
] as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'All Laptops', href: '/products' },
  { label: 'Gaming Laptops', href: '/products?category=gaming' },
  { label: 'Business Laptops', href: '/products?category=business' },
  { label: 'Accessories', href: '/products?category=accessories' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const FOOTER_LINKS = {
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'All Laptops', href: '/products' },
    { label: 'Gaming Laptops', href: '/products?category=gaming' },
    { label: 'Business Laptops', href: '/products?category=business' },
    { label: 'Student Laptops', href: '/products?category=student' },
    { label: 'Creator Laptops', href: '/products?category=creator' },
    { label: 'Ultrabooks', href: '/products?category=ultrabook' },
    { label: 'MacBooks', href: '/products?category=macbook' },
  ],
  categories: [
    { label: 'Gaming Laptops', href: '/products?category=gaming' },
    { label: 'Business Laptops', href: '/products?category=business' },
    { label: 'Student Laptops', href: '/products?category=student' },
    { label: 'Creator Laptops', href: '/products?category=creator' },
    { label: 'Ultrabooks', href: '/products?category=ultrabook' },
    { label: 'MacBooks', href: '/products?category=macbook' },
    { label: 'Accessories', href: '/products?category=accessories' },
    { label: 'Refurbished', href: '/products?category=refurbished' },
  ],
  support: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'FAQs', href: '/faq' },
    { label: 'Warranty Info', href: '/warranty' },
    { label: 'Return Policy', href: '/returns' },
    { label: 'Shipping Info', href: '/shipping' },
    { label: 'Track Order', href: '/track-order' },
    { label: 'Service Centers', href: '/service-centers' },
    { label: 'Financing Options', href: '/financing' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
    { label: 'Blog', href: '/blog' },
    { label: 'Investors', href: '/investors' },
    { label: 'Sustainability', href: '/sustainability' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
} as const;

export const SOCIAL_LINKS = [
  { name: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
  { name: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
  { name: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  { name: 'YouTube', href: 'https://youtube.com', icon: 'youtube' },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  { name: 'Discord', href: 'https://discord.com', icon: 'discord' },
] as const;

export const COMPANY_INFO = {
  name: "ANKUR'S LAPTOP SHOWROOM",
  tagline: 'Discover Power. Experience Innovation.',
  description: 'Your trusted technology destination for premium laptops and electronics. We bring you the latest innovations from top brands with expert guidance and unmatched service.',
  address: '123 Tech Park, Sector 18, Gurugram, Haryana 122015',
  phone: '+91 98765 43210',
  email: 'support@ankurslaptopshowroom.com',
  hours: 'Mon - Sat: 10:00 AM - 8:00 PM | Sun: 11:00 AM - 6:00 PM',
  gstNumber: '06AAAAA0000A1Z5',
  cin: 'U74999HR2024PTC123456',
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
  THEME: 'ankur_theme',
  RECENTLY_VIEWED: 'ankur_recently_viewed',
  USER_PREFERENCES: 'ankur_user_preferences',
} as const;