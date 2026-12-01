import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/contexts/ToastContext';
import { SectionContainer } from '@/components/common/Layout';
import { Input, Select } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { INDIAN_STATES, PAYMENT_METHODS } from '@/utils/constants';
import { FALLBACK_LAPTOP_IMAGE } from '@/utils/productData';
import { formatPrice } from '@/utils/formatters';

export function Checkout() {
  const { state, getSubtotal, clearCart } = useCart();
  const { showToast } = useToast();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560103',
    country: 'India',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const items = state.items;
  const subtotal = getSubtotal();
  const tax = subtotal * 0.18;
  const total = subtotal + tax;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) nextErrors.email = 'Email is required';
    if (!formData.phone.trim()) nextErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) nextErrors.address = 'Address is required';
    if (!formData.city.trim()) nextErrors.city = 'City is required';
    if (!formData.pincode.trim()) nextErrors.pincode = 'PIN code is required';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    clearCart();
    setOrderPlaced(true);
    showToast('Order Confirmed', 'Your zero-bloatware hardware prep has been queued at Bengaluru Hub.');
  };

  if (orderPlaced) {
    return (
      <SectionContainer>
        <div className="py-24 text-center max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-primary-container/20 text-primary-container flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="font-display text-headline-xl font-bold text-primary mb-3">
            Deployment Order Confirmed
          </h1>
          <p className="font-body-lg text-on-surface-variant mb-8">
            Our Bengaluru showroom technicians are prepping your machine with complimentary thermal
            tuning and zero-bloatware Windows 11 Pro verification.
          </p>
          <Link to="/" className="btn-primary">
            Return to Showroom
          </Link>
        </div>
      </SectionContainer>
    );
  }

  return (
    <SectionContainer>
      <div className="py-10">
        <div className="mb-8 pb-4 border-b border-white/[0.06]">
          <span className="font-telemetry-badge text-[10px] text-primary-container uppercase tracking-widest">
            SECURE CLEARING
          </span>
          <h1 className="font-display text-headline-xl font-bold text-primary">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-surface-container-low/80 border border-white/[0.08] p-6 sm:p-8 rounded-xl">
            <h2 className="font-headline-md font-bold text-primary mb-6">Shipping &amp; Delivery</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Input
                  label="Full Name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  error={errors.fullName}
                  placeholder="Ankur Sharma"
                  required
                />
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  error={errors.email}
                  placeholder="technologist@quantum.io"
                  required
                />
              </div>

              <Input
                label="Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                error={errors.phone}
                placeholder="+91 98450 78210"
                required
              />

              <Input
                label="Delivery Address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                error={errors.address}
                placeholder="Titanium Arcade, Tech Boulevard"
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <Input
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  error={errors.city}
                  required
                />
                <Select
                  label="State"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  error={errors.state}
                  options={INDIAN_STATES.map((s) => ({ value: s, label: s }))}
                  required
                />
                <Input
                  label="PIN Code"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  error={errors.pincode}
                  required
                />
              </div>

              <div>
                <span className="label">Payment Method</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PAYMENT_METHODS.map((pm) => (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`p-3.5 rounded-lg border text-left transition-all ${
                        paymentMethod === pm.id
                          ? 'bg-primary-container/15 border-primary-container'
                          : 'bg-surface-container-lowest border-white/[0.08] hover:border-white/[0.2]'
                      }`}
                    >
                      <div className="font-headline-sm text-[14px] font-bold text-primary">
                        {pm.icon} {pm.name}
                      </div>
                      <div className="font-body-sm text-[12px] text-on-surface-variant">
                        {pm.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <Button type="submit" fullWidth size="lg" disabled={items.length === 0}>
                <Lock className="w-4 h-4" />
                Place Order ({formatPrice(total)})
              </Button>
            </form>
          </div>

          <div className="bg-surface-container-low/85 border border-white/[0.08] p-6 rounded-xl h-fit">
            <h2 className="font-headline-sm text-headline-sm font-bold text-primary mb-5">
              Order Summary
            </h2>
            {items.length === 0 ? (
              <p className="font-body-md text-on-surface-variant">No items in your cart.</p>
            ) : (
              <>
                <div className="space-y-3 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img
                        src={item.product.images[0] || FALLBACK_LAPTOP_IMAGE}
                        alt={item.product.name}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_LAPTOP_IMAGE;
                        }}
                        className="w-16 h-12 object-cover rounded-lg bg-surface-container-lowest"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-headline-sm text-[13px] font-semibold text-primary truncate">
                          {item.product.name}
                        </p>
                        <p className="font-telemetry-data text-[11px] text-outline">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="font-telemetry-data text-[13px] font-bold text-primary-container">
                        {formatPrice(item.product.discountedPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5 border-t border-white/[0.08] pt-4">
                  <div className="flex justify-between font-body-sm text-on-surface-variant">
                    <span>Subtotal</span>
                    <span className="font-telemetry-data">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between font-body-sm text-on-surface-variant">
                    <span>Shipping</span>
                    <span className="font-telemetry-badge text-primary-container">FREE</span>
                  </div>
                  <div className="flex justify-between font-body-sm text-on-surface-variant">
                    <span>GST (18%)</span>
                    <span className="font-telemetry-data">{formatPrice(tax)}</span>
                  </div>
                  <div className="flex justify-between font-headline-md font-bold pt-3 border-t border-white/[0.08]">
                    <span className="text-primary">Total</span>
                    <span className="text-primary-container font-mono">{formatPrice(total)}</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
