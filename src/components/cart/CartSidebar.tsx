import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';
import { formatPrice } from '@/utils/formatters';
import { X, Trash2, Plus, Minus, ShoppingCart, ArrowRight } from 'lucide-react';

export function CartSidebar() {
  const { state, removeItem, updateQuantity, getSubtotal, closeCart } = useCart();
  const [promoCode, setPromoCode] = React.useState('');
  const items = state.items;
  const tax = getSubtotal() * 0.18;
  const total = getSubtotal() + tax;

  return (
    <AnimatePresence>
      {state.isOpen && (
        <>
          <motion.div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeCart} role="presentation" />
          <motion.div className="fixed right-0 top-0 h-full w-full max-w-md bg-background-card border-l border-border shadow-card flex flex-col z-50" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 400 }} onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}>
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="font-display text-heading-lg font-bold text-text-primary flex items-center gap-2"><ShoppingCart className="w-6 h-6 text-primary-400" />Shopping Cart</h2>
              <button onClick={closeCart} className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-background-tertiary" aria-label="Close cart"><X className="w-6 h-6" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? <div className="text-center py-12"><ShoppingCart className="w-16 h-16 text-text-muted mx-auto mb-6" /><h3 className="text-heading-md font-bold text-text-primary mb-2">Your Cart is Empty</h3><p className="text-body text-text-secondary">Add some amazing laptops to your cart</p></div> :
                <div className="space-y-4">{items.map((item) => <motion.div key={item.id} className="glass p-4 rounded-2xl border border-border flex gap-4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <div className="w-24 h-18 rounded-xl overflow-hidden flex-shrink-0"><img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" /></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start"><div><span className="text-caption text-text-muted">{item.product.brand}</span><h3 className="font-medium text-text-primary line-clamp-1">{item.product.name}</h3></div><button onClick={() => removeItem(item.id)} className="p-1.5 text-text-muted hover:text-red-400" aria-label={`Remove ${item.product.name}`}><Trash2 className="w-4 h-4" /></button></div>
                    <p className="text-body-sm text-text-secondary mt-1">Color: {item.selectedColor || 'Default'}</p>
                    <div className="flex items-center justify-between mt-3"><div className="flex items-center border border-border rounded-xl"><button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1.5" aria-label="Decrease quantity"><Minus className="w-3.5 h-3.5" /></button><span className="px-3 py-1.5">{item.quantity}</span><button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1.5" aria-label="Increase quantity"><Plus className="w-3.5 h-3.5" /></button></div><span className="font-bold text-text-primary">{formatPrice(item.product.discountedPrice * item.quantity)}</span></div>
                  </div>
                </motion.div>)}</div>}
            </div>
            <div className="p-6 border-t border-border">
              <input value={promoCode} onChange={(e) => setPromoCode(e.target.value)} placeholder="Promo Code (not active yet)" className="w-full px-4 py-2 bg-background-tertiary border border-border rounded-xl text-text-primary" aria-label="Promo code" />
              <div className="space-y-2 my-5"><div className="flex justify-between text-text-secondary"><span>Subtotal</span><span>{formatPrice(getSubtotal())}</span></div><div className="flex justify-between text-text-secondary"><span>Shipping</span><span className="text-green-400">FREE</span></div><div className="flex justify-between text-text-secondary"><span>Tax (18%)</span><span>{formatPrice(tax)}</span></div><div className="flex justify-between font-bold pt-3 border-t border-border"><span>Total</span><span>{formatPrice(total)}</span></div></div>
              <button onClick={() => { window.location.href = '/checkout'; }} disabled={!items.length} className="w-full btn btn-primary mb-4 disabled:opacity-50">Proceed to Checkout <ArrowRight className="w-4 h-4 ml-2" /></button>
              <button onClick={closeCart} className="w-full btn btn-secondary">Continue Shopping</button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
