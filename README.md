# ANKUR'S LAPTOP SHOWROOM

A premium, fully responsive laptop showroom and e-commerce website built with modern web technologies.

## Features

- **Modern Tech Stack**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion + GSAP for smooth interactions
- **State Management**: React Context + useReducer with localStorage persistence
- **Routing**: React Router v6 with code splitting
- **Responsive Design**: Mobile-first approach with breakpoints for all devices

## Pages

- **Home**: Hero section, category cards, featured products, special offers, why choose us, customer reviews
- **All Products**: Product grid with filtering (brand, price, processor, RAM, storage, graphics, category) and sorting
- **Product Detail**: Image gallery, specifications, reviews, related products, add to cart/wishlist
- **Cart**: Cart items with quantity controls, order summary, promo codes
- **Checkout**: Shipping form, payment method selection (demo), order confirmation
- **About**: Brand story, mission & vision, values
- **Contact**: Contact form, showroom info, WhatsApp support
- **Wishlist**: Saved products with add to cart functionality
- **FAQ**: Frequently asked questions
- **Blog**: Tech insights (placeholder)

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd ankur-laptop-showroom

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development Server

The development server will start at `http://localhost:3000` with hot module replacement.

## Project Structure

```
src/
├── components/
│   ├── common/           # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── Layout.tsx
│   ├── layout/           # Layout components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Layout.tsx
│   │   └── ScrollProgress.tsx
│   └── products/         # Product-related components
│       ├── ProductCard.tsx
│       ├── ProductGrid.tsx
│       ├── ProductFilters.tsx
│       ├── ProductSearch.tsx
│       ├── ProductSort.tsx
│       ├── CategoryCards.tsx
│       ├── SpecialOffers.tsx
│       ├── WhyChooseUs.tsx
│       └── CustomerReviews.tsx
├── pages/
│   ├── Home.tsx
│   ├── AllProducts.tsx
│   ├── ProductDetail.tsx
│   ├── Cart.tsx
│   ├── Checkout.tsx
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Wishlist.tsx
│   ├── FAQ.tsx
│   └── Blog.tsx
├── contexts/
│   ├── CartContext.tsx
│   ├── WishlistContext.tsx
│   └── ThemeContext.tsx
├── hooks/
│   ├── useLocalStorage.ts
│   ├── useDebounce.ts
│   └── useReducedMotion.ts
├── utils/
│   ├── constants.ts
│   ├── formatters.ts
│   └── productData.ts
├── types/
│   └── product.ts
├── styles/
│   └── globals.css
├── App.tsx
├── main.tsx
└── vite-env.d.ts
```

## Design System

### Colors

- **Background**: `#080B12` (Primary), `#111827` (Secondary), `#1F2937` (Tertiary)
- **Primary Accent**: `#6366F1`
- **Secondary Accent**: `#06B6D4`
- **Text**: `#FFFFFF` (Primary), `#9CA3AF` (Secondary), `#6B7280` (Muted)

### Typography

- **Display Font**: Space Grotesk
- **Body Font**: Inter
- **Monospace Font**: JetBrains Mono

### Animations

- Smooth page transitions
- Scroll reveal animations
- Micro-interactions (hover, focus, active states)
- Respects `prefers-reduced-motion`

## State Management

### Cart Context

- Add/remove items
- Update quantities
- Persistent localStorage storage
- Subtotal, discount, total calculations

### Wishlist Context

- Toggle products in wishlist
- Persistent localStorage storage

### Theme Context

- Dark/light mode toggle
- Persistent localStorage storage
- System preference detection

## Accessibility

- Semantic HTML5 elements
- ARIA labels and roles
- Focus management
- Keyboard navigation
- Color contrast compliance
- Reduced motion support

## Performance

- Code splitting by route
- Lazy loading images
- Optimized bundle sizes
- Minimal dependencies
- Efficient re-renders with React.memo

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use for personal or commercial projects.

## Credits

- Icons: Lucide React
- Animations: Framer Motion
- Images: Unsplash
- Fonts: Google Fonts (Inter, Space Grotesk, JetBrains Mono)