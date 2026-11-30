import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Globe, MessageCircle } from 'lucide-react';
import { classNames } from '@/utils/formatters';
import { SectionContainer } from '@/components/common/Layout';
import { SectionTitle } from '@/components/common/Layout';
import { SectionSubtitle } from '@/components/common/Layout';
import { Input, Textarea } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { motion } from 'framer-motion';
import { COMPANY_INFO } from '@/utils/constants';

export function Contact() {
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
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email';
    if (!formData.subject?.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message?.trim()) newErrors.message = 'Message is required';
    else if (formData.message.length < 10) newErrors.message = 'Message must be at least 10 characters';

    setFormErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <SectionContainer>
      <div className="py-24">
        <div className="text-center mb-12">
          <motion.h1
            className="font-display text-display-lg font-bold mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            CONTACT US
          </motion.h1>
          <motion.p
            className="text-body-lg text-text-secondary"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Have questions? Get in touch with our expert team.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div>
            <h2 className="text-heading-lg font-bold mb-6 text-text-primary">Send us a message</h2>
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
                placeholder="you@example.com"
                required
              />
              <Input
                label="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                error={formErrors.subject}
                placeholder="Sales inquiry, Media, Support..."
                required
              />
              <Textarea
                label="Message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                error={formErrors.message}
                placeholder="Tell us about your requirements..."
                required
              />
              <Button type="submit" className="w-full">
                <Mail className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>

            {submitted && (
              <div className="mt-8 p-6 bg-background-card rounded-xl">
                <p className="text-body text-text-secondary text-sm mb-2">
                  Thank you! We've received your message and will get back to you within 24 hours.
                </p>
              </div>
            )}
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-heading-lg font-bold mb-6 text-text-primary">
              Showroom Information
            </h2>

            <div className="space-y-6">
              {/* Address */}
              <div className="glass p-6 rounded-2xl border border-border">
                <h3 className="text-body-sm font-medium text-text-secondary mb-4">
                  <Mail className="w-4 h-4 mr-3" /> Showroom Address
                </h3>
                <p className="text-body text-text-secondary">
                  {COMPANY_INFO.address}
                </p>
              </div>

              {/* Phone */}
              <div className="glass p-6 rounded-2xl border border-border">
                <h3 className="text-body-sm font-medium text-text-secondary mb-4">
                  <Phone className="w-4 h-4 mr-3" /> Contact Number
                </h3>
                <p className="text-body text-text-secondary font-medium">
                  {COMPANY_INFO.phone}
                </p>
                <p className="text-body-sm text-text-secondary">
                  Business Hours: {COMPANY_INFO.hours}
                </p>
              </div>

              {/* Email */}
              <div className="glass p-6 rounded-2xl border border-border">
                <h3 className="text-body-sm font-medium text-text-secondary mb-4">
                  <Globe className="w-4 h-4 mr-3" /> Email
                </h3>
                <p className="text-body text-text-secondary">
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-primary-400 hover:underline">
                    {COMPANY_INFO.email}
                  </a>
                </p>
              </div>

              {/* WhatsApp */}
              <div className="glass p-6 rounded-2xl border border-border">
                <h3 className="text-body-sm font-medium text-text-secondary mb-4">
                  <MessageCircle className="w-4 h-4 mr-3" /> WhatsApp Support
                </h3>
                <a
                  href={`https://wa.me/${COMPANY_INFO.phone.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 bg-green-600/20 text-green-400 border border-green-500/30 rounded-full font-medium text-caption"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="mt-8 p-6 bg-background-tertiary rounded-xl">
              <h3 className="text-body-sm font-medium text-text-secondary mb-4">Quick Links</h3>
              <nav className="space-y-3">
                {[
                  'Home',
                  'All Laptops',
                  'About Us',
                  'Contact',
                  'FAQ',
                  'Privacy Policy',
                ].map((link) => (
                  <Link key={link} to={`/${link.toLowerCase()}`} className="text-body-sm text-text-secondary hover:text-primary-400 transition-colors">
                    {link}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}