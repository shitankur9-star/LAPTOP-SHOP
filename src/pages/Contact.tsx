import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { SectionContainer } from '@/components/common/Layout';
import { Input, Textarea } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { COMPANY_INFO } from '@/utils/constants';
import { useToast } from '@/contexts/ToastContext';

export function Contact() {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.name?.trim()) newErrors.name = 'Name is required';
    if (!formData.email?.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Please enter a valid email';
    if (!formData.subject?.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message?.trim()) newErrors.message = 'Message is required';
    else if (formData.message.length < 10)
      newErrors.message = 'Message must be at least 10 characters';

    setFormErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setLoading(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    showToast('Concierge Request Sent', 'Our Bengaluru showroom engineer will respond within 15 mins.');
  };

  return (
    <SectionContainer>
      <div className="py-12 lg:py-16">
        <div className="text-center mb-12">
          <span className="font-telemetry-badge text-[10px] text-primary-container uppercase tracking-widest">
            SHOWROOM CONCIERGE &amp; BENCH APPOINTMENTS
          </span>
          <motion.h1
            className="font-display text-headline-xl-mobile md:text-headline-xl font-bold mt-2 mb-3 text-primary"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Contact Silicon Showroom
          </motion.h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Schedule a live thermal stress test, check warranty status, or consult with our hardware
            architects.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-surface-container-low/80 border border-white/[0.08] p-6 sm:p-8 rounded-xl">
            <h2 className="font-headline-md font-bold mb-6 text-primary">Direct Concierge Dispatch</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                error={formErrors.name}
                placeholder="Your Name"
                required
              />
              <Input
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                error={formErrors.email}
                placeholder="technologist@quantum.io"
                required
              />
              <Input
                label="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                error={formErrors.subject}
                placeholder="Bench test booking, custom RAM upgrade, warranty..."
                required
              />
              <Textarea
                label="Message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                error={formErrors.message}
                placeholder="Tell us which chassis or GPU tier you want to test..."
                required
              />
              <Button type="submit" fullWidth isLoading={loading}>
                <Mail className="w-4 h-4" />
                Dispatch Inquiry
              </Button>
            </form>

            {submitted && (
              <div className="mt-5 p-4 bg-primary-container/10 border border-primary-container/30 rounded-lg">
                <p className="font-telemetry-data text-[12px] text-primary-container">
                  Ticket logged. A Bengaluru showroom specialist will reach out shortly.
                </p>
              </div>
            )}
          </div>

          <div className="space-y-5">
            <div className="bg-surface-container-low/80 border border-white/[0.08] p-6 rounded-xl">
              <div className="flex items-center gap-2 font-telemetry-badge text-[11px] text-surface-tint uppercase mb-3">
                <MapPin className="w-4 h-4" />
                Bengaluru Flagship Showroom
              </div>
              <p className="font-headline-sm text-primary font-semibold">{COMPANY_INFO.address}</p>
              <p className="font-body-md text-on-surface-variant mt-1">{COMPANY_INFO.addressSub}</p>
            </div>

            <div className="bg-surface-container-low/80 border border-white/[0.08] p-6 rounded-xl">
              <div className="flex items-center gap-2 font-telemetry-badge text-[11px] text-primary-container uppercase mb-3">
                <Phone className="w-4 h-4" />
                Benchmarking Hotline
              </div>
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                className="font-telemetry-data text-[16px] text-primary font-bold hover:text-primary-container transition-colors"
              >
                {COMPANY_INFO.phone}
              </a>
              <p className="font-body-sm text-on-surface-variant mt-2">{COMPANY_INFO.hours}</p>
            </div>

            <div className="bg-surface-container-low/80 border border-white/[0.08] p-6 rounded-xl">
              <div className="flex items-center gap-2 font-telemetry-badge text-[11px] text-secondary uppercase mb-3">
                <MessageSquare className="w-4 h-4" />
                WhatsApp Express Support
              </div>
              <p className="font-body-md text-on-surface-variant mb-4">
                Reserve a 30-minute FLIR thermal and sound-chamber test before visiting.
              </p>
              <a
                href={`https://wa.me/${COMPANY_INFO.phone.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline btn-sm"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
