import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, FOOTER_LINKS } from '@/utils/constants';
import { useToast } from '@/contexts/ToastContext';

export function Footer() {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleClaimVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Invalid Email Address', 'Enter a valid email to receive your ₹10,000 firmware voucher.');
      return;
    }
    showToast('₹10,000 Voucher Dispatched', `Code ANKURPRO & zero-day hardware alerts sent to ${email}.`);
    setEmail('');
  };

  return (
    <footer className="w-full bg-surface-container-lowest text-on-surface-variant border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-margin py-space-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-space-xl">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 flex flex-col gap-space-sm">
            <Link to="/" className="flex items-center gap-space-xs group w-fit">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-container to-secondary-container p-[1px]">
                <div className="w-full h-full bg-surface-container-lowest rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary-fixed text-[18px]">
                    laptop_chromebook
                  </span>
                </div>
              </div>
              <span className="font-headline-sm text-headline-sm text-primary font-bold tracking-tight group-hover:text-primary-fixed transition-colors">
                {COMPANY_INFO.name}
              </span>
            </Link>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
              {COMPANY_INFO.description}
            </p>
            <div className="flex items-center gap-space-xs mt-space-sm">
              <span className="material-symbols-outlined text-primary-container text-[18px]">verified</span>
              <span className="font-telemetry-badge text-telemetry-badge text-primary-fixed">
                AUTHORIZED LUXURY SILICON RESELLER
              </span>
            </div>
          </div>

          {/* Column 2: Silicon Showroom */}
          <div className="lg:col-span-3 flex flex-col gap-space-sm">
            <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
              Silicon Showroom
            </h4>
            <div className="flex items-start gap-space-xs">
              <span className="material-symbols-outlined text-surface-tint text-[20px] mt-0.5">
                location_on
              </span>
              <div className="flex flex-col">
                <p className="font-body-sm text-body-sm text-on-surface">{COMPANY_INFO.address}</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{COMPANY_INFO.addressSub}</p>
                <a
                  className="inline-flex items-center gap-1 font-telemetry-data text-telemetry-data text-primary-container hover:text-primary mt-space-xs transition-colors"
                  href="https://maps.google.com/?q=Bengaluru+560103"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="material-symbols-outlined text-[14px]">map</span>
                  Open in Google Maps
                </a>
              </div>
            </div>
            <div className="flex items-center gap-space-xs mt-space-xs">
              <span className="material-symbols-outlined text-surface-tint text-[20px]">schedule</span>
              <span className="font-body-sm text-body-sm text-on-surface">{COMPANY_INFO.hours}</span>
            </div>
          </div>

          {/* Column 3: Hardware Matrix */}
          <div className="lg:col-span-2 flex flex-col gap-space-sm">
            <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
              Hardware Matrix
            </h4>
            <div className="flex flex-col gap-space-xs">
              {FOOTER_LINKS.hardwareMatrix.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="font-body-sm text-body-sm hover:text-on-surface transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: The Firmware Newsletter */}
          <div className="lg:col-span-3 flex flex-col gap-space-sm">
            <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
              The Firmware Newsletter
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Subscribe for zero-day hardware arrivals and receive a ₹10,000 upgrade voucher.
            </p>
            <form onSubmit={handleClaimVoucher} className="flex flex-col gap-space-xs">
              <div className="flex items-center bg-surface-container-high rounded px-space-sm py-1.5 focus-within:ring-1 focus-within:ring-primary-container transition-all">
                <span className="material-symbols-outlined text-outline text-[18px] mr-2">mail</span>
                <input
                  className="bg-transparent border-0 outline-none w-full font-telemetry-data text-telemetry-data text-on-surface placeholder:text-outline"
                  placeholder="technologist@quantum.io"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Firmware Newsletter email"
                />
              </div>
              <button
                className="bg-gradient-to-r from-primary-container to-surface-tint text-on-primary-fixed font-label-action text-label-action py-space-xs rounded font-bold hover:shadow-[0_0_20px_rgba(0,242,254,0.35)] transition-all"
                type="submit"
              >
                Claim Voucher
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Secure Clearing Bar */}
        <div className="mt-space-2xl pt-space-md border-t border-outline-variant/30 flex flex-col md:flex-row items-center justify-between gap-space-md">
          <div className="flex flex-wrap items-center gap-space-sm">
            <span className="font-telemetry-badge text-telemetry-badge text-outline">SECURE CLEARING:</span>
            {['VISA 3D-SECURE', 'MASTERCARD', 'UPI AUTO-PAY', 'APPLE PAY', 'PAYPAL VAULT'].map((method) => (
              <span
                key={method}
                className="px-2 py-1 bg-surface-container-high rounded font-telemetry-badge text-[10px] text-on-surface"
              >
                {method}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-space-md">
            <span className="font-body-sm text-body-sm text-outline">
              © 2025 Ankur&apos;s Laptop Showroom Pvt Ltd. Certified OEM Hub.
            </span>
            <Link to="/contact" className="font-body-sm text-body-sm text-surface-tint hover:underline">
              Warranty Status
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
