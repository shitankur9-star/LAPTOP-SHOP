import React from 'react';
import { motion } from 'framer-motion';

const inclusions = [
  {
    icon: 'thermostat',
    title: 'Thermal Compound Upgrade',
    badge: '4°C - 7°C DROP',
    description:
      'Complimentary Noctua NT-H2 or Thermal Grizzly Conductonaut liquid metal repaste verified in our showroom chamber.',
    accent: 'text-primary-container',
  },
  {
    icon: 'verified_user',
    title: 'Zero-Bloatware Delivery',
    badge: 'CLEAN OS IMAGE',
    description:
      'Every machine ships with a clean, telemetry-stripped Windows 11 Pro or macOS calibration image ready for day-one peak FPS.',
    accent: 'text-secondary',
  },
  {
    icon: 'monitor',
    title: 'X-Rite Color Calibration',
    badge: 'DELTA E < 1',
    description:
      'Spectrophotometer-verified sRGB and DCI-P3 ICC display profiles loaded for creators and competitive players.',
    accent: 'text-surface-tint',
  },
  {
    icon: 'support_agent',
    title: '48-Hr BLR Express Care',
    badge: 'PRIORITY BENCH',
    description:
      'Walk-in showroom warranty, 1 free deep thermal cleaning, and direct engineer support 7 days a week.',
    accent: 'text-primary-container',
  },
];

export function WhyChooseUs() {
  return (
    <div className="section-container py-14 lg:py-20 border-t border-white/[0.06]">
      <div className="text-center mb-12">
        <span className="font-telemetry-badge text-[10px] text-primary-container uppercase tracking-widest">
          ALL INCLUDED FREE
        </span>
        <h2 className="font-display text-headline-xl-mobile md:text-headline-xl font-bold mt-1 mb-3 text-primary">
          Ankur&apos;s Showroom VIP Inclusions
        </h2>
        <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">
          White-glove hardware engineering included with every workstation and gaming rig.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {inclusions.map((item, index) => (
          <motion.div
            key={item.title}
            className="bg-surface-container-low/80 backdrop-blur-xl p-6 rounded-xl border border-white/[0.08] hover:border-primary-container/40 transition-all"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 rounded-lg bg-surface-container flex items-center justify-center border border-white/[0.06]">
                <span className={`material-symbols-outlined text-[24px] ${item.accent}`}>
                  {item.icon}
                </span>
              </div>
              <span className="telemetry-chip">{item.badge}</span>
            </div>
            <h3 className="font-headline-sm text-[17px] font-bold mb-2 text-primary">
              {item.title}
            </h3>
            <p className="font-body-sm text-on-surface-variant leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
