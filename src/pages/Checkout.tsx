import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, Banknote, Smartphone, Lock, CheckCircle } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Input, Select, Textarea } from '@/components/common/Input';
import { SectionContainer } from '@/components/common/Layout';
import { Button } from '@/components/common/Button';
import { INDIAN_STATES, PAYMENT_METHODS } from '@/utils/constants';
import { formatPrice } from '@/utils/formatters';

interface Address {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

interface OrderDetails {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export function Checkout() {
  const { state, getSubtotal, clearCart } = useCart();

  const [formData, setFormData] = useState<Address>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India',
  });

  const [paymentMethod, setPaymentMethod] = useState<string>('upi');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [orderDetails] = useState<OrderDetails>({
    subtotal: getSubtotal(),
    shipping: 0,
    tax: getSubtotal() * 0.18,
    total: getSubtotal() * 1.18,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state) newErrors.state = 'State is required';
    if (!formData.pincode.trim()) newErrors.pincode = 'PIN code is required';
    else if (!/^\d{6}$/.test(formData.pincode)) newErrors.pincode = 'Please enter a valid 6-digit PIN code';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }
    // Order would be processed here
    setOrderId(`ANK${Date.now().toString().slice(-8)}`);
    setOrderSuccess(true);
    clearCart();
  };

  if (orderSuccess) {
    return (
      <SectionContainer>
        <div className="py-24 text-center max-w-2xl mx-auto">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-8" />
          <h1 className="font-display text-display-lg font-bold mb-4 text-text-primary">
            Order Placed Successfully!
          </h1>
          <p className="text-body-lg text-text-secondary mb-8">
            Your order ID is <span className="font-medium text-primary-400">{orderId}</span>. We'll send you a confirmation email shortly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="btn btn-primary">
              Continue Shopping
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Contact Support
            </Link>
          </div>
        </div>
      </SectionContainer>
    );
  }

  const items = state.items;

  return (
    <SectionContainer>
      <div className="py-8">
        <h1 className="font-display text-display-lg font-bold mb-8 text-text-primary">
          Checkout
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-body-lg text-text-secondary mb-8">
              Your cart is empty. Please add some products before proceeding to checkout.
            </p>
            <Link to="/products" className="btn btn-primary">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <div className="glass p-8 rounded-2xl border border-border">
                <h2 className="text-heading-md font-bold mb-6 text-text-primary">
                  Shipping Information
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <Input
                    label="Full Name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    error={errors.fullName}
                    placeholder="John Doe"
                    required
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="Email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      error={errors.email}
                      placeholder="john@example.com"
                      required
                    />
                    <Input
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      error={errors.phone}
                      placeholder="9876543210"
                      required
                    />
                  </div>
                  <Input
                    label="Delivery Address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    error={errors.address}
                    placeholder="123 Main Street, Apartment 4B"
                    required
                  />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Input
                      label="City"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      error={errors.city}
                      placeholder="Delhi"
                      required
                    />
                    <Select
                      label="State"
                      name="state"
                      value={formData.state}
                      onChange={(e) => { setFormData((prev) => ({ ...prev, state: e.target.value })); setErrors((prev) => ({ ...prev, state: '' })); }}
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
                      placeholder="110001"
                      required
                    />
                  </div>
                  <Input
                    label="Country"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    placeholder="India"
                    required
                  />

                  <Button type="submit" className="w-full" size="lg">
                    <Lock className="w-4 h-4 mr-2" />
                    Place Order
                  </Button>
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="glass p-6 rounded-2xl border border-border">
                <h2 className="text-heading-md font-bold mb-6 text-text-primary">
                  Order Summary
                </h2>

                {items.length === 0 ? (
                  <p className="text-body text-text-secondary mb-6">
                    No items in your cart.
                  </p>
                ) : (
                  <>
                    <div className="space-y-4 mb-6">
                      {items.map((item) => (
                        <div key={item.id} className="flex items-center gap-3">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-16 h-12 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <p className="text-body-sm text-text-primary">{item.product.name}</p>
                            <p className="text-body-sm text-text-muted">Qty: {item.quantity}</p>
                          </div>
                          <span className="text-body font-medium text-text-primary">
                            {formatPrice(item.product.discountedPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3 border-t border-border pt-6">
                      <div className="flex justify-between text-body text-text-secondary">
                        <span>Subtotal</span>
                        <span>{formatPrice(orderDetails.subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-body text-text-secondary">
                        <span>Shipping</span>
                        <span className="text-green-400">Free</span>
                      </div>
                      <div className="flex justify-between text-body text-text-secondary">
                        <span>Tax (18%)</span>
                        <span>{formatPrice(orderDetails.tax)}</span>
                      </div>
                      <div className="flex justify-between text-heading-md font-bold pt-3 border-t border-border">
                        <span className="text-text-primary">Total</span>
                        <span className="text-text-primary">{formatPrice(orderDetails.total)}</span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Payment Methods */}
              <div className="glass p-6 rounded-2xl border border-border mt-6">
                <h3 className="text-heading-md font-bold mb-4 text-text-primary">
                  Payment Method
                </h3>
                <div className="space-y-3">
                  {PAYMENT_METHODS.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className="w-full flex items-center gap-4 p-4 border-2 rounded-xl transition-all text-left"
                      style={{
                        borderColor: paymentMethod === method.id ? 'var(--color-primary)' : 'var(--color-border)',
                        backgroundColor: paymentMethod === method.id ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                      }}
                    >
                      <div className="text-2xl">{method.icon}</div>
                      <div className="flex-1">
                        <p className="font-medium text-text-primary">{method.name}</p>
                        <p className="text-body-sm text-text-secondary">{method.description}</p>
                      </div>
                      {paymentMethod === method.id && (
                        <CheckCircle className="w-5 h-5 text-primary-500" />
                      )}
                    </button>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-background-tertiary rounded-xl text-body-sm text-text-secondary">
                  <div className="flex items-start gap-3">
                    <Lock className="w-4 h-4 text-primary-400 mt-1" />
                    <p>
                      This is a demo checkout interface. No real payment will be processed. Actual payment
                      integration would be handled through a secure payment gateway.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </SectionContainer>
  );
}