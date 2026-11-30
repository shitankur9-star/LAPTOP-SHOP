import type { Product, CategoryInfo, Testimonial, PromotionalOffer } from '@/types/product';
import { BRANDS, CATEGORIES } from '@/utils/constants';

const laptopImages = {
  asus: {
    rogStrixG16: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=800&h=600&fit=crop',
    ],
    tufF15: [
      'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&h=600&fit=crop',
    ],
  },
  hp: {
    pavilion15: [
      'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&h=600&fit=crop',
    ],
  },
  dell: {
    xps15: [
      'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&h=600&fit=crop',
    ],
  },
  lenovo: {
    legion5: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=800&h=600&fit=crop',
    ],
  },
  acer: {
    nitroV: [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=800&h=600&fit=crop',
    ],
  },
  apple: {
    macbookAirM3: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&h=600&fit=crop',
    ],
  },
  msi: {
    katana15: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=800&h=600&fit=crop',
    ],
  },
};

const categoryImages = {
  gaming: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop',
  business: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
  student: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop',
  creator: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=600&h=400&fit=crop',
  ultrabook: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop',
  macbook: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop',
};

export const products: Product[] = [
  {
    id: 'asus-rog-strix-g16-2024',
    brand: 'ASUS',
    name: 'ROG Strix G16 (2024)',
    category: 'gaming',
    processor: 'Intel Core i9-14900HX',
    ram: '32GB DDR5-5600',
    storage: '2TB PCIe 4.0 NVMe SSD',
    graphics: 'NVIDIA RTX 4080 12GB',
    display: '16" QHD+ 240Hz Nebula Display',
    originalPrice: 249990,
    discountedPrice: 219990,
    discountPercentage: 12,
    rating: 4.8,
    reviewCount: 234,
    images: laptopImages.asus.rogStrixG16,
    colors: ['Eclipse Gray', 'Volt Green'],
    inStock: true,
    description: 'The ROG Strix G16 is built for victory with an Intel Core i9-14900HX processor and NVIDIA GeForce RTX 4080 Laptop GPU. Featuring a stunning 16" Nebula Display with QHD+ resolution and 240Hz refresh rate, this machine delivers esports-grade performance in a sleek, portable design. Advanced liquid metal cooling and a vapor chamber keep thermals in check during intense gaming sessions.',
    specifications: {
      'Processor': 'Intel Core i9-14900HX (24 cores, up to 5.8 GHz)',
      'Graphics': 'NVIDIA GeForce RTX 4080 12GB GDDR6',
      'Memory': '32GB DDR5-5600 (2x16GB)',
      'Storage': '2TB PCIe 4.0 NVMe M.2 SSD',
      'Display': '16" QHD+ (2560 x 1600) 240Hz, 3ms, 100% DCI-P3',
      'Operating System': 'Windows 11 Home',
      'Battery': '90Wh, 280W AC Adapter',
      'Weight': '2.5 kg',
      'Dimensions': '354 x 264 x 22.6-30.4 mm',
      'Keyboard': 'Per-key RGB, Aura Sync',
      'Ports': '2x USB 3.2 Gen 2 Type-A, 1x USB 3.2 Gen 2 Type-C, 1x USB 4 Type-C, HDMI 2.1, RJ45, 3.5mm Audio',
      'Wireless': 'Wi-Fi 6E, Bluetooth 5.3',
      'Camera': '720p IR Camera with Windows Hello',
      'Audio': '2x Speakers, 2x Woofers, Dolby Atmos, Hi-Res Audio',
    },
    tags: ['gaming', 'high-performance', 'rtx-4080', '240hz', 'intel-core-i9'],
    isNew: true,
    isFeatured: true,
  },
  {
    id: 'asus-tuf-gaming-f15-2024',
    brand: 'ASUS',
    name: 'TUF Gaming F15 (2024)',
    category: 'gaming',
    processor: 'Intel Core i7-13650HX',
    ram: '16GB DDR5-4800',
    storage: '1TB PCIe 4.0 NVMe SSD',
    graphics: 'NVIDIA RTX 4060 8GB',
    display: '15.6" FHD 144Hz',
    originalPrice: 109990,
    discountedPrice: 94990,
    discountPercentage: 13,
    rating: 4.5,
    reviewCount: 567,
    images: laptopImages.asus.tufF15,
    colors: ['Mecha Gray', 'Jaeger Gray'],
    inStock: true,
    description: 'The TUF Gaming F15 combines military-grade durability with serious gaming performance. Powered by an Intel Core i7-13650HX and NVIDIA RTX 4060, it handles modern titles at high settings. The 15.6" FHD 144Hz display ensures smooth visuals, while the 90Wh battery provides extended gaming sessions away from the outlet.',
    specifications: {
      'Processor': 'Intel Core i7-13650HX (14 cores, up to 4.9 GHz)',
      'Graphics': 'NVIDIA GeForce RTX 4060 8GB GDDR6',
      'Memory': '16GB DDR5-4800 (2x8GB), expandable to 32GB',
      'Storage': '1TB PCIe 4.0 NVMe M.2 SSD, 1x empty slot',
      'Display': '15.6" FHD (1920 x 1080) 144Hz, 250 nits, 45% NTSC',
      'Operating System': 'Windows 11 Home',
      'Battery': '90Wh, 200W AC Adapter',
      'Weight': '2.2 kg',
      'Dimensions': '354 x 251 x 22.4-24.9 mm',
      'Keyboard': 'RGB backlit, 1.7mm travel, Overstroke technology',
      'Ports': '1x USB 3.2 Gen 1 Type-A, 2x USB 3.2 Gen 2 Type-A, 1x USB 3.2 Gen 2 Type-C, HDMI 2.1, RJ45, 3.5mm Audio',
      'Wireless': 'Wi-Fi 6, Bluetooth 5.2',
      'Camera': '720p HD Camera',
      'Audio': '2x Speakers, DTS:X Ultra',
    },
    tags: ['gaming', 'value', 'rtx-4060', '144hz', 'military-grade'],
    isFeatured: true,
  },
  {
    id: 'hp-pavilion-15-eg3000',
    brand: 'HP',
    name: 'Pavilion 15-eg3000',
    category: 'student',
    processor: 'Intel Core i5-1335U',
    ram: '16GB DDR4-3200',
    storage: '512GB PCIe NVMe SSD',
    graphics: 'Intel Iris Xe Graphics',
    display: '15.6" FHD IPS 60Hz',
    originalPrice: 67990,
    discountedPrice: 58990,
    discountPercentage: 13,
    rating: 4.3,
    reviewCount: 892,
    images: laptopImages.hp.pavilion15,
    colors: ['Natural Silver', 'Warm Gold', 'Fog Blue'],
    inStock: true,
    description: 'The HP Pavilion 15 is the perfect companion for students and everyday users. With a 13th Gen Intel Core i5 processor, 16GB RAM, and fast 512GB SSD, it handles multitasking, research, and entertainment with ease. The 15.6" FHD IPS display offers vibrant colors and wide viewing angles, while the long-lasting battery keeps you productive all day.',
    specifications: {
      'Processor': 'Intel Core i5-1335U (10 cores, up to 4.6 GHz)',
      'Graphics': 'Intel Iris Xe Graphics',
      'Memory': '16GB DDR4-3200 (2x8GB)',
      'Storage': '512GB PCIe NVMe M.2 SSD',
      'Display': '15.6" FHD (1920 x 1080) IPS, 250 nits, 45% NTSC',
      'Operating System': 'Windows 11 Home',
      'Battery': '41Wh, 65W USB-C Adapter',
      'Weight': '1.74 kg',
      'Dimensions': '357.88 x 235.15 x 17.9 mm',
      'Keyboard': 'Full-size, backlit, numeric keypad',
      'Ports': '1x USB 3.2 Gen 1 Type-C, 2x USB 3.2 Gen 1 Type-A, 1x HDMI 1.4b, 1x RJ45, 3.5mm Audio, SD Card Reader',
      'Wireless': 'Wi-Fi 6E, Bluetooth 5.3',
      'Camera': '720p HD Camera with Privacy Shutter',
      'Audio': 'Dual Speakers, Audio by B&O',
    },
    tags: ['student', 'everyday', 'value', 'portable', 'long-battery'],
    isFeatured: true,
  },
  {
    id: 'dell-xps-15-9530',
    brand: 'Dell',
    name: 'XPS 15 9530',
    category: 'creator',
    processor: 'Intel Core i7-13700H',
    ram: '32GB DDR5-4800',
    storage: '1TB PCIe 4.0 NVMe SSD',
    graphics: 'NVIDIA RTX 4070 8GB',
    display: '15.6" 3.5K OLED Touch 60Hz',
    originalPrice: 279990,
    discountedPrice: 249990,
    discountPercentage: 10,
    rating: 4.7,
    reviewCount: 345,
    images: laptopImages.dell.xps15,
    colors: ['Platinum Silver', 'Graphite'],
    inStock: true,
    description: 'The Dell XPS 15 9530 is a creator\'s dream machine. The stunning 3.5K OLED touch display delivers perfect blacks, infinite contrast, and 100% DCI-P3 color accuracy. Combined with Intel Core i7-13700H and NVIDIA RTX 4070, it powers through video editing, 3D rendering, and graphic design workflows. Precision-engineered with CNC machined aluminum and carbon fiber palm rest.',
    specifications: {
      'Processor': 'Intel Core i7-13700H (14 cores, up to 5.0 GHz)',
      'Graphics': 'NVIDIA GeForce RTX 4070 8GB GDDR6',
      'Memory': '32GB DDR5-4800 (2x16GB)',
      'Storage': '1TB PCIe 4.0 NVMe M.2 SSD',
      'Display': '15.6" 3.5K (3456 x 2160) OLED Touch, 400 nits, 100% DCI-P3',
      'Operating System': 'Windows 11 Pro',
      'Battery': '86Wh, 130W USB-C Adapter',
      'Weight': '1.86 kg',
      'Dimensions': '344.4 x 230.1 x 18.0 mm',
      'Keyboard': 'Backlit, 1.3mm travel, Fingerprint Reader',
      'Ports': '2x Thunderbolt 4, 1x USB 3.2 Gen 2 Type-C, 1x SD Card Reader (UHS-II), 3.5mm Audio',
      'Wireless': 'Wi-Fi 6E, Bluetooth 5.3',
      'Camera': '720p IR Camera with Windows Hello',
      'Audio': 'Quad Speakers, Waves Nx 3D Audio, Dolby Atmos',
    },
    tags: ['creator', 'oled', 'touch', 'color-accurate', 'premium', 'rtx-4070'],
    isNew: true,
    isFeatured: true,
  },
  {
    id: 'lenovo-legion-5-16irh8',
    brand: 'Lenovo',
    name: 'Legion 5 16IRH8',
    category: 'gaming',
    processor: 'Intel Core i7-13700HX',
    ram: '16GB DDR5-5600',
    storage: '1TB PCIe 4.0 NVMe SSD',
    graphics: 'NVIDIA RTX 4070 8GB',
    display: '16" WQXGA 165Hz',
    originalPrice: 159990,
    discountedPrice: 139990,
    discountPercentage: 12,
    rating: 4.6,
    reviewCount: 421,
    images: laptopImages.lenovo.legion5,
    colors: ['Onyx Gray', 'Storm Grey'],
    inStock: true,
    description: 'The Legion 5 16IRH8 strikes the perfect balance between performance and value. Intel Core i7-13700HX and RTX 4070 deliver exceptional 1440p gaming performance. The 16" WQXGA 165Hz display with 100% sRGB provides immersive visuals. Lenovo\'s Coldfront 5.0 cooling keeps temperatures low during marathon gaming sessions.',
    specifications: {
      'Processor': 'Intel Core i7-13700HX (16 cores, up to 5.0 GHz)',
      'Graphics': 'NVIDIA GeForce RTX 4070 8GB GDDR6',
      'Memory': '16GB DDR5-5600 (2x8GB), expandable to 32GB',
      'Storage': '1TB PCIe 4.0 NVMe M.2 SSD, 1x empty slot',
      'Display': '16" WQXGA (2560 x 1600) 165Hz, 350 nits, 100% sRGB',
      'Operating System': 'Windows 11 Home',
      'Battery': '80Wh, 300W AC Adapter',
      'Weight': '2.49 kg',
      'Dimensions': '359.7 x 262.3 x 21.9-25.9 mm',
      'Keyboard': 'Legion TrueStrike RGB, 1.5mm travel',
      'Ports': '1x USB 3.2 Gen 1 Type-A, 2x USB 3.2 Gen 2 Type-A, 1x USB 3.2 Gen 2 Type-C, 1x USB 3.2 Gen 2 Type-C (DP 1.4), HDMI 2.1, RJ45, 3.5mm Audio',
      'Wireless': 'Wi-Fi 6E, Bluetooth 5.2',
      'Camera': '1080p FHD Camera with E-Shutter',
      'Audio': '2x 2W Speakers, Nahimic Audio',
    },
    tags: ['gaming', 'rtx-4070', '165hz', '16-inch', 'value'],
    isFeatured: true,
  },
  {
    id: 'acer-nitro-v-15',
    brand: 'Acer',
    name: 'Nitro V 15 ANV15-51',
    category: 'gaming',
    processor: 'Intel Core i5-13420H',
    ram: '16GB DDR5-5200',
    storage: '512GB PCIe 4.0 NVMe SSD',
    graphics: 'NVIDIA RTX 4050 6GB',
    display: '15.6" FHD 144Hz',
    originalPrice: 79990,
    discountedPrice: 69990,
    discountPercentage: 12,
    rating: 4.4,
    reviewCount: 678,
    images: laptopImages.acer.nitroV,
    colors: ['Obsidian Black'],
    inStock: true,
    description: 'The Acer Nitro V 15 brings RTX 40-series gaming to an accessible price point. Intel Core i5-13420H and RTX 4050 deliver solid 1080p gaming performance. The 144Hz display ensures smooth gameplay, while Acer\'s dual-fan cooling with quad exhaust ports keeps thermals manageable. A great entry point into modern gaming.',
    specifications: {
      'Processor': 'Intel Core i5-13420H (8 cores, up to 4.6 GHz)',
      'Graphics': 'NVIDIA GeForce RTX 4050 6GB GDDR6',
      'Memory': '16GB DDR5-5200 (2x8GB), expandable to 32GB',
      'Storage': '512GB PCIe 4.0 NVMe M.2 SSD, 1x empty slot',
      'Display': '15.6" FHD (1920 x 1080) 144Hz, 250 nits, 45% NTSC',
      'Operating System': 'Windows 11 Home',
      'Battery': '57Wh, 135W AC Adapter',
      'Weight': '2.1 kg',
      'Dimensions': '360.4 x 238.5 x 23.5 mm',
      'Keyboard': '4-Zone RGB, 1.6mm travel',
      'Ports': '1x USB 3.2 Gen 1 Type-A, 2x USB 3.2 Gen 1 Type-A, 1x USB 3.2 Gen 2 Type-C, HDMI 2.1, RJ45, 3.5mm Audio',
      'Wireless': 'Wi-Fi 6, Bluetooth 5.1',
      'Camera': '720p HD Camera',
      'Audio': '2x Speakers, DTS:X Ultra',
    },
    tags: ['gaming', 'budget', 'rtx-4050', '144hz', 'entry-level'],
    isFeatured: true,
  },
  {
    id: 'apple-macbook-air-m3-13',
    brand: 'Apple',
    name: 'MacBook Air 13" M3',
    category: 'macbook',
    processor: 'Apple M3 (8-core CPU, 10-core GPU)',
    ram: '16GB Unified Memory',
    storage: '512GB SSD',
    graphics: 'Apple M3 10-core GPU',
    display: '13.6" Liquid Retina 2560x1664',
    originalPrice: 134900,
    discountedPrice: 124900,
    discountPercentage: 7,
    rating: 4.9,
    reviewCount: 1234,
    images: laptopImages.apple.macbookAirM3,
    colors: ['Midnight', 'Starlight', 'Silver', 'Space Gray'],
    inStock: true,
    description: 'The MacBook Air with M3 chip is impossibly thin, incredibly capable. The 8-core CPU and 10-core GPU deliver remarkable performance for everything from everyday tasks to creative workflows. The 13.6" Liquid Retina display supports 1 billion colors. With up to 18 hours of battery life, silent fanless design, and macOS Sonoma, it\'s the ultimate portable powerhouse.',
    specifications: {
      'Chip': 'Apple M3 (8-core CPU, 10-core GPU, 16-core Neural Engine)',
      'Memory': '16GB Unified Memory',
      'Storage': '512GB SSD',
      'Display': '13.6" Liquid Retina (2560 x 1664), 500 nits, 1 billion colors, P3 wide color',
      'Operating System': 'macOS Sonoma',
      'Battery': '52.6Wh, up to 18 hours, 35W Dual USB-C / 70W USB-C',
      'Weight': '1.24 kg',
      'Dimensions': '304.1 x 215 x 11.3 mm',
      'Keyboard': 'Magic Keyboard with Touch ID, Function Row',
      'Ports': '2x Thunderbolt / USB 4, MagSafe 3, 3.5mm Audio',
      'Wireless': 'Wi-Fi 6E, Bluetooth 5.3',
      'Camera': '1080p FaceTime HD Camera',
      'Audio': '4-speaker system, Spatial Audio, Dolby Atmos',
    },
    tags: ['macbook', 'm3', 'ultraportable', 'fanless', 'long-battery', 'creator'],
    isNew: true,
    isFeatured: true,
  },
  {
    id: 'msi-katana-15-b13v',
    brand: 'MSI',
    name: 'Katana 15 B13V',
    category: 'gaming',
    processor: 'Intel Core i7-13620H',
    ram: '16GB DDR5-5200',
    storage: '1TB PCIe 4.0 NVMe SSD',
    graphics: 'NVIDIA RTX 4060 8GB',
    display: '15.6" FHD 144Hz',
    originalPrice: 114990,
    discountedPrice: 99990,
    discountPercentage: 13,
    rating: 4.4,
    reviewCount: 389,
    images: laptopImages.msi.katana15,
    colors: ['Black'],
    inStock: true,
    description: 'The MSI Katana 15 B13V is forged for gaming dominance. Intel Core i7-13620H and RTX 4060 deliver excellent 1080p gaming performance. The 144Hz IPS display with thin bezels maximizes immersion. Cooler Boost 5 with dual fans and 6 heat pipes ensures sustained performance. A sleek, sword-inspired design that stands out.',
    specifications: {
      'Processor': 'Intel Core i7-13620H (10 cores, up to 4.9 GHz)',
      'Graphics': 'NVIDIA GeForce RTX 4060 8GB GDDR6',
      'Memory': '16GB DDR5-5200 (2x8GB), expandable to 64GB',
      'Storage': '1TB PCIe 4.0 NVMe M.2 SSD, 1x empty slot',
      'Display': '15.6" FHD (1920 x 1080) 144Hz, 250 nits, 45% NTSC',
      'Operating System': 'Windows 11 Home',
      'Battery': '53.5Wh, 200W AC Adapter',
      'Weight': '2.25 kg',
      'Dimensions': '359 x 254 x 24.9 mm',
      'Keyboard': '4-Zone RGB, 1.7mm travel',
      'Ports': '1x USB 3.2 Gen 1 Type-A, 2x USB 3.2 Gen 1 Type-A, 1x USB 3.2 Gen 2 Type-C, HDMI 2.1, RJ45, 3.5mm Audio',
      'Wireless': 'Wi-Fi 6E, Bluetooth 5.2',
      'Camera': '720p HD Camera',
      'Audio': '2x 2W Speakers, Hi-Res Audio, Nahimic 3',
    },
    tags: ['gaming', 'rtx-4060', '144hz', 'cooler-boost', 'value'],
    isFeatured: false,
  },
];

export const categories: CategoryInfo[] = CATEGORIES.map((cat) => ({
  id: cat.id,
  title: cat.title,
  description: cat.description,
  image: categoryImages[cat.id as keyof typeof categoryImages],
  productCount: products.filter((p) => p.category === cat.id).length,
}));

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    name: 'Rajesh Kumar',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    title: 'Exceptional Service & Quality',
    comment: 'Bought the ASUS ROG Strix G16 from Ankur\'s showroom. The staff was knowledgeable, helped me choose the right config, and the pricing was better than online. Delivery was next day with proper packaging. Highly recommended!',
    location: 'Gurugram, Haryana',
    date: new Date('2024-01-15'),
  },
  {
    id: 'testimonial-2',
    name: 'Priya Sharma',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    title: 'Perfect for My Design Work',
    comment: 'The Dell XPS 15 OLED is a beast for video editing. Color accuracy is spot on, and the touch screen speeds up my workflow. Ankur\'s team set it up with all creative apps pre-installed. Best purchase for my freelance career!',
    location: 'Mumbai, Maharashtra',
    date: new Date('2024-02-20'),
  },
  {
    id: 'testimonial-3',
    name: 'Amit Patel',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    rating: 4,
    title: 'Great Value for Students',
    comment: 'Got the HP Pavilion 15 for my college project work. Lightweight, good battery life, and handles coding and research easily. The student discount made it very affordable. Support team answered all my questions patiently.',
    location: 'Bangalore, Karnataka',
    date: new Date('2024-03-10'),
  },
  {
    id: 'testimonial-4',
    name: 'Sneha Reddy',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    title: 'MacBook Air M3 - Love It!',
    comment: 'Switched from Windows to MacBook Air M3 and I\'m blown away. The performance per watt is insane, battery lasts all day, and it\'s so quiet. Ankur\'s showroom had the best price in the city and helped with data migration.',
    location: 'Hyderabad, Telangana',
    date: new Date('2024-03-25'),
  },
  {
    id: 'testimonial-5',
    name: 'Vikram Singh',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    title: 'Gaming Beast - Legion 5',
    comment: 'The Lenovo Legion 5 with RTX 4070 crushes every game at 1440p. 165Hz screen is buttery smooth. Ankur\'s team gave me a great exchange offer on my old laptop. The 3-year warranty extension was a sweet deal too.',
    location: 'Delhi NCR',
    date: new Date('2024-04-05'),
  },
  {
    id: 'testimonial-6',
    name: 'Kavya Nair',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
    rating: 4,
    title: 'Excellent Business Laptop',
    comment: 'Purchased 10 Dell Latitude laptops for our startup team. Bulk pricing was competitive, deployment service saved us days of work. After-sales support has been responsive. Will definitely order more as we grow.',
    location: 'Pune, Maharashtra',
    date: new Date('2024-04-18'),
  },
];

export const promotionalOffers: PromotionalOffer[] = [
  {
    id: 'offer-1',
    title: 'Gaming Festival',
    description: 'Up to 25% off on all gaming laptops. Free gaming accessories worth ₹5,000 with every purchase.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=400&fit=crop',
    discount: 'Up to 25% OFF',
    validUntil: new Date('2024-12-31'),
    products: ['asus-rog-strix-g16-2024', 'asus-tuf-gaming-f15-2024', 'lenovo-legion-5-16irh8', 'acer-nitro-v-15', 'msi-katana-15-b13v'],
    ctaText: 'Shop Gaming Laptops',
    ctaLink: '/products?category=gaming',
  },
  {
    id: 'offer-2',
    title: 'Student Special',
    description: 'Extra 10% off for students with valid ID. Easy EMI options starting at ₹2,499/month.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop',
    discount: 'Extra 10% OFF',
    validUntil: new Date('2024-12-31'),
    products: ['hp-pavilion-15-eg3000'],
    ctaText: 'View Student Laptops',
    ctaLink: '/products?category=student',
  },
  {
    id: 'offer-3',
    title: 'Creator\'s Choice',
    description: 'Free color calibration service worth ₹3,000. 3-year warranty extension at 50% off.',
    image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800&h=400&fit=crop',
    discount: 'Free Calibration',
    validUntil: new Date('2024-11-30'),
    products: ['dell-xps-15-9530', 'apple-macbook-air-m3-13'],
    ctaText: 'Explore Creator Laptops',
    ctaLink: '/products?category=creator',
  },
  {
    id: 'offer-4',
    title: 'Limited Time Bundle',
    description: 'Buy any laptop + Get wireless mouse, laptop bag, and 1-year antivirus FREE.',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=400&fit=crop',
    discount: '₹8,000 Value FREE',
    validUntil: new Date('2024-10-31'),
    products: products.map(p => p.id),
    ctaText: 'Claim Bundle',
    ctaLink: '/products',
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: Product['category']): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function getNewProducts(): Product[] {
  return products.filter((p) => p.isNew);
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.brand.toLowerCase().includes(lowerQuery) ||
      p.processor.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery) ||
      p.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
}

export function filterProducts(filters: {
  brands?: string[];
  priceRange?: [number, number];
  processors?: string[];
  ram?: string[];
  storage?: string[];
  graphics?: string[];
  categories?: string[];
}): Product[] {
  return products.filter((p) => {
    if (filters.brands?.length && !filters.brands.includes(p.brand)) return false;
    if (filters.priceRange && (p.discountedPrice < filters.priceRange[0] || p.discountedPrice > filters.priceRange[1])) return false;
    if (filters.processors?.length && !filters.processors.some(pr => p.processor.includes(pr))) return false;
    if (filters.ram?.length && !filters.ram.includes(p.ram)) return false;
    if (filters.storage?.length && !filters.storage.includes(p.storage)) return false;
    if (filters.graphics?.length && !filters.graphics.some(g => p.graphics.includes(g))) return false;
    if (filters.categories?.length && !filters.categories.includes(p.category)) return false;
    return true;
  });
}

export function sortProducts(products: Product[], sortBy: string): Product[] {
  const sorted = [...products];
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.discountedPrice - b.discountedPrice);
    case 'price-desc':
      return sorted.sort((a, b) => b.discountedPrice - a.discountedPrice);
    case 'popularity':
      return sorted.sort((a, b) => b.reviewCount - a.reviewCount);
    case 'newest':
      return sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted;
  }
}