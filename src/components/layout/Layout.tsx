import React from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgress } from './ScrollProgress';
import { CartSidebar } from '@/components/cart/CartSidebar';
import { useCompare } from '@/contexts/CompareContext';

export function Layout() {
  const location = useLocation();
  const { compareIds } = useCompare();

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <Navbar />
      <ScrollProgress />
      <main className="flex-1 pt-[92px] lg:pt-[108px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Bottom-Right Specs Dock & Concierge Widget */}
      <aside className="fixed bottom-6 right-6 z-40 flex flex-col gap-space-xs">
        <Link
          to="/compare"
          className="flex items-center gap-space-xs bg-surface-container-high/90 backdrop-blur-xl px-space-md py-space-xs rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.6)] border border-white/[0.08] hover:bg-surface-container-highest hover:border-primary-container/40 transition-all group"
        >
          <span className="material-symbols-outlined text-primary-container text-[20px]">
            compare_arrows
          </span>
          <span className="font-telemetry-data text-telemetry-data text-on-surface font-medium">
            Specs Dock
          </span>
          <span className="px-1.5 py-0.5 rounded bg-primary-container text-on-primary font-telemetry-badge text-[10px] font-bold">
            {compareIds.length}
          </span>
        </Link>

        <Link
          to="/contact"
          className="flex items-center gap-space-xs bg-surface-container-high/90 backdrop-blur-xl px-space-md py-space-xs rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.6)] border border-white/[0.08] hover:bg-surface-container-highest hover:border-surface-tint/40 transition-all group"
        >
          <span className="material-symbols-outlined text-surface-tint text-[20px]">
            support_agent
          </span>
          <span className="font-telemetry-data text-telemetry-data text-on-surface font-medium">
            Concierge
          </span>
        </Link>
      </aside>

      <Footer />
      <CartSidebar />
    </div>
  );
}
