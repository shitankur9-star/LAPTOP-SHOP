import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCompare } from '@/contexts/CompareContext';
import { NAV_LINKS } from '@/utils/constants';
import { classNames, formatPrice } from '@/utils/formatters';
import { SearchModal } from './SearchModal';

export function Navbar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { getTotalItems, getSubtotal, openCart } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { compareIds } = useCompare();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const cartCount = getTotalItems();
  const cartSubtotal = getSubtotal();
  const wishlistCount = wishlistItems.length;

  const isLinkActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    if (href.includes('?')) {
      return `${location.pathname}${location.search}` === href;
    }
    return location.pathname === href && !location.search;
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50">
        {/* Top Promotion Banner */}
        <div className="bg-surface-container-lowest/95 backdrop-blur-md px-4 lg:px-margin text-center py-1 flex items-center justify-center gap-2 border-b border-white/[0.04]">
          <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-secondary-container/40 text-secondary font-telemetry-badge text-[10px] uppercase tracking-wider shrink-0">
            Promotion Active
          </span>
          <p className="font-telemetry-data text-[11px] sm:text-[12px] text-primary-fixed tracking-wide truncate">
            <span className="text-primary-container font-semibold">⚡ Mega Tech Fest:</span> Up to 35% OFF on RTX 40-Series Laptops + Free 3-Year Extended Warranty{' '}
            <span className="text-on-surface-variant font-mono">|</span> Code:{' '}
            <span className="text-primary font-bold">ANKURPRO</span>
          </p>
        </div>

        {/* Main Glass Navigation Bar */}
        <div className="h-16 lg:h-20 bg-surface-container-lowest/85 backdrop-blur-2xl shadow-[0_12px_32px_rgba(0,0,0,0.45)] border-b border-white/[0.06] px-4 lg:px-margin">
          <div className="max-w-7xl mx-auto h-full flex items-center justify-between gap-3">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-2.5 group shrink-0" aria-label="Ankur's Laptop Showroom Home">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-container via-surface-tint to-secondary-container p-[1px] flex items-center justify-center shadow-[0_0_20px_rgba(0,242,254,0.3)]">
                <div className="w-full h-full bg-surface-container-lowest rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary-fixed text-[20px]">
                    laptop_chromebook
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-[17px] text-primary tracking-tight font-bold group-hover:text-primary-fixed transition-colors leading-tight">
                  ANKUR&apos;S
                </span>
                <span className="font-telemetry-badge text-[9px] text-on-surface-variant tracking-widest uppercase -mt-0.5">
                  Laptop Showroom
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden xl:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={classNames(
                      'px-3 py-1.5 rounded font-label-action text-[13px] transition-all whitespace-nowrap flex items-center gap-1.5',
                      active
                        ? 'bg-surface-container-high text-primary font-semibold'
                        : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                    )}
                  >
                    <span>{link.label}</span>
                    {link.href === '/compare' && (
                      <span className="px-1.5 py-0.2 rounded bg-primary-container/20 text-primary-container font-telemetry-badge text-[9px]">
                        {compareIds.length}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Tactical Utilities */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="hidden md:flex items-center bg-surface-container-low px-3 py-1.5 rounded-full shadow-[inset_0_1px_3px_rgba(0,0,0,0.6)] gap-2 cursor-pointer hover:bg-surface-container transition-all border border-white/[0.06]"
                aria-label="Open hardware search"
              >
                <span className="material-symbols-outlined text-outline text-[17px]">search</span>
                <span className="font-telemetry-data text-[12px] text-on-surface-variant pr-3 hidden 2xl:inline">
                  Search hardware, GPUs, chassis...
                </span>
                <span className="font-telemetry-data text-[12px] text-on-surface-variant pr-2 2xl:hidden">
                  Search hardware...
                </span>
                <kbd className="bg-surface-container-highest px-1.5 py-0.5 rounded text-outline text-[10px] font-mono font-medium">
                  Ctrl+K
                </kbd>
              </button>

              <div className="hidden sm:flex items-center gap-1 bg-surface-container-low px-2.5 py-1.5 rounded-full text-on-surface-variant border border-white/[0.05]">
                <span className="material-symbols-outlined text-[15px] text-surface-tint">globe</span>
                <span className="font-telemetry-badge text-[10px]">INR / ₹</span>
              </div>

              <Link
                to="/wishlist"
                className="relative p-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-secondary transition-all border border-white/[0.05]"
                aria-label={`Wishlist, ${wishlistCount} items`}
              >
                <span className="material-symbols-outlined text-[20px]">favorite</span>
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-secondary-container text-secondary text-[10px] font-telemetry-badge rounded-full flex items-center justify-center font-bold">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={openCart}
                className="flex items-center gap-2 bg-surface-container-low hover:bg-surface-container px-3 py-1.5 rounded-full transition-all group border border-white/[0.05]"
                aria-label={`Open shopping cart, ${cartCount} items`}
              >
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined text-[20px] text-primary-container">
                    shopping_bag
                  </span>
                  {cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-2 w-4 h-4 bg-primary text-on-primary text-[10px] font-telemetry-badge rounded-full flex items-center justify-center font-bold">
                      {cartCount}
                    </span>
                  )}
                </div>
                <div className="hidden lg:flex flex-col text-left leading-none">
                  <span className="font-telemetry-badge text-[9px] text-on-surface-variant">CART</span>
                  <span className="font-telemetry-data text-[12px] text-on-surface font-semibold group-hover:text-primary-container transition-colors">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>
              </button>

              <Link
                to="/cart"
                className="hidden sm:flex w-8 h-8 rounded-full bg-primary items-center justify-center hover:bg-primary-container transition-colors"
                aria-label="View full cart & orders"
              >
                <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
              </Link>

              <button
                type="button"
                className="xl:hidden p-2 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-primary"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 xl:hidden bg-black/70 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-80 max-w-full bg-surface-container-low border-l border-white/[0.08] p-5 pt-28 flex flex-col gap-2 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsSearchOpen(true);
              }}
              className="flex items-center gap-2 w-full bg-surface-container-lowest px-3 py-2.5 rounded-lg text-on-surface-variant font-telemetry-data text-[12px] mb-3 border border-white/[0.06]"
            >
              <span className="material-symbols-outlined text-[18px] text-primary-container">search</span>
              Search hardware, GPUs...
            </button>

            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={classNames(
                    'px-3 py-2.5 rounded-lg font-label-action text-[14px] flex items-center justify-between',
                    active
                      ? 'bg-surface-container-high text-primary font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                  )}
                >
                  <span>{link.label}</span>
                  {link.href === '/compare' && (
                    <span className="telemetry-chip-cyan">{compareIds.length} Rigs</span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
