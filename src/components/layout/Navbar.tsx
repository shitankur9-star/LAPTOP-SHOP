import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Search,
  Heart,
  ShoppingCart,
  ChevronDown,
  Laptop,
} from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { NAV_LINKS, COMPANY_INFO } from '@/utils/constants';
import { classNames } from '@/utils/formatters';

const productCategories = [
  { label: 'Gaming Laptops', href: '/products?category=gaming', icon: '🎮' },
  { label: 'Business Laptops', href: '/products?category=business', icon: '💼' },
  { label: 'Student Laptops', href: '/products?category=student', icon: '🎓' },
  { label: 'Creator Laptops', href: '/products?category=creator', icon: '🎨' },
  { label: 'Ultrabooks', href: '/products?category=ultrabook', icon: '✨' },
  { label: 'MacBooks', href: '/products?category=macbook', icon: '🍎' },
  { label: 'Accessories', href: '/products?category=accessories', icon: '🎧' },
];

export function Navbar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { getTotalItems } = useCart();
  const { items: wishlistItems } = useWishlist();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const handleDropdownMouseEnter = (category: string) => setActiveDropdown(category);
  const handleDropdownMouseLeave = () => setActiveDropdown(null);

  const cartCount = getTotalItems();
  const wishlistCount = wishlistItems.length;

  return (
    <>
      <nav
        className={classNames(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-background-secondary/95 backdrop-blur-xl border-b border-border/50 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)]'
            : 'bg-transparent'
        )}
        onMouseLeave={handleDropdownMouseLeave}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link to="/" className="flex items-center gap-2" aria-label="Go to homepage">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                  <Laptop className="w-6 h-6 text-white" />
                </div>
                <motion.div
                  className="absolute -bottom-1 -right-1 w-3 h-3 bg-secondary-400 rounded-full"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                />
              </div>
              <span className="font-display text-heading-md font-bold text-text-primary">
                {COMPANY_INFO.name.split(' ')[0]}
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  isActive={location.pathname === link.href || (link.href !== '/' && location.pathname.startsWith(link.href))}
                />
              ))}

              <div className="relative group" onMouseEnter={() => handleDropdownMouseEnter('products')} onMouseLeave={handleDropdownMouseLeave}>
                <button
                  className="flex items-center gap-1 px-4 py-2 text-body text-text-secondary hover:text-text-primary transition-colors rounded-xl hover:bg-background-tertiary"
                  aria-haspopup="true"
                  aria-expanded={activeDropdown === 'products'}
                >
                  <span>All Laptops</span>
                  <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                </button>
                <AnimatePresence>
                  {activeDropdown === 'products' && (
                    <motion.div
                      ref={dropdownRef}
                      className="absolute left-0 top-full mt-2 w-64 bg-background-card border border-border rounded-2xl shadow-card overflow-hidden py-2"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {productCategories.map((cat) => (
                        <Link
                          key={cat.label}
                          to={cat.href}
                          className="flex items-center gap-3 px-4 py-3 text-body text-text-secondary hover:text-text-primary hover:bg-background-tertiary transition-colors"
                        >
                          <span className="text-lg">{cat.icon}</span>
                          {cat.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex items-center gap-2 lg:gap-4">
              <div className="hidden md:block relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="search"
                  placeholder="Search laptops..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && searchQuery.trim() && (window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`)}
                  className="w-64 pl-10 pr-4 py-2 bg-background-tertiary border border-border rounded-xl text-text-primary placeholder-text-muted text-body-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                  aria-label="Search products"
                />
              </div>

              <div className="flex items-center gap-1">
                <IconButton
                  icon={<Heart className="w-5 h-5" />}
                  count={wishlistCount}
                  href="/wishlist"
                  ariaLabel={`Wishlist, ${wishlistCount} items`}
                />
                <IconButton
                  icon={<ShoppingCart className="w-5 h-5" />}
                  count={cartCount}
                  href="/cart"
                  ariaLabel={`Shopping cart, ${cartCount} items`}
                />
              </div>

              <button
                className="lg:hidden p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-background-tertiary transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
            <motion.div
              className="absolute right-0 top-0 h-full w-full max-w-sm bg-background-card border-l border-border shadow-card flex flex-col"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 border-b border-border flex items-center justify-between">
                <span className="font-display text-heading-md font-bold">Menu</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-background-tertiary"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto p-4 space-y-2">
                {NAV_LINKS.map((link) => (
                  <MobileNavLink
                    key={link.href}
                    href={link.href}
                    label={link.label}
                    isActive={location.pathname === link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                  />
                ))}

                <div className="pt-4 border-t border-border">
                  <p className="text-caption text-text-muted uppercase tracking-wider mb-3">Categories</p>
                  {productCategories.map((cat) => (
                    <Link
                      key={cat.label}
                      to={cat.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 text-body text-text-secondary hover:text-text-primary hover:bg-background-tertiary rounded-xl transition-colors"
                    >
                      <span className="text-lg">{cat.icon}</span>
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </nav>

              <div className="p-4 border-t border-border space-y-3">
                <div className="flex items-center gap-3 p-3 bg-background-tertiary rounded-xl">
                  <Search className="w-5 h-5 text-text-muted" />
                  <input
                    type="search"
                    placeholder="Search products..."
                    className="flex-1 bg-transparent text-text-primary placeholder-text-muted focus:outline-none"
                  />
                </div>
                <div className="flex gap-3">
                  <IconButton
                    icon={<Heart className="w-5 h-5" />}
                    count={wishlistCount}
                    href="/wishlist"
                    fullWidth
                    ariaLabel={`Wishlist, ${wishlistCount} items`}
                  />
                  <IconButton
                    icon={<ShoppingCart className="w-5 h-5" />}
                    count={cartCount}
                    href="/cart"
                    fullWidth
                    ariaLabel={`Shopping cart, ${cartCount} items`}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ href, label, isActive }: { href: string; label: string; isActive: boolean }) {
  return (
    <Link
      to={href}
      className={classNames(
        'px-4 py-2 text-body font-medium rounded-xl transition-all duration-200 relative',
        isActive
          ? 'text-primary-400 bg-primary-500/10'
          : 'text-text-secondary hover:text-text-primary hover:bg-background-tertiary'
      )}
      aria-current={isActive ? 'page' : undefined}
    >
      {label}
      {isActive && (
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary-500 rounded-full"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        />
      )}
    </Link>
  );
}

function MobileNavLink({ href, label, isActive, onClick }: { href: string; label: string; isActive: boolean; onClick: () => void }) {
  return (
    <Link
      to={href}
      onClick={onClick}
      className={classNames(
        'flex items-center px-3 py-2.5 text-body font-medium rounded-xl transition-colors',
        isActive
          ? 'text-primary-400 bg-primary-500/10'
          : 'text-text-secondary hover:text-text-primary hover:bg-background-tertiary'
      )}
      aria-current={isActive ? 'page' : undefined}
    >
      {label}
    </Link>
  );
}

function IconButton({
  icon,
  count,
  href,
  fullWidth = false,
  ariaLabel,
}: {
  icon: React.ReactNode;
  count: number;
  href: string;
  fullWidth?: boolean;
  ariaLabel: string;
}) {
  return (
    <Link
      to={href}
      className={classNames(
        'relative flex items-center justify-center p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-background-tertiary transition-colors',
        fullWidth ? 'flex-1 py-3' : ''
      )}
      aria-label={ariaLabel}
    >
      {icon}
      {count > 0 && (
        <motion.span
          className="absolute -top-1 -right-1 min-w-5 h-5 bg-primary-500 text-white text-caption font-medium rounded-full flex items-center justify-center px-1.5"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          {count > 99 ? '99+' : count}
        </motion.span>
      )}
    </Link>
  );
}