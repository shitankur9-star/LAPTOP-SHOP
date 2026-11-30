
import React from 'react';
import { Link } from 'react-router-dom';
import {
  Laptop,
  Headphones,
  Truck,
  Shield,
  CreditCard,
  ArrowRight,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  MessageCircle,
} from 'lucide-react';
import { COMPANY_INFO, FOOTER_LINKS, SOCIAL_LINKS } from '@/utils/constants';

const socialIcons = {
  twitter: Twitter,
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  linkedin: Linkedin,
  discord: MessageCircle,
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background-secondary border-t border-border relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-background-default via-background-secondary/50 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-3xl" />
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-secondary-500/10 rounded-full blur-3xl" />

      <div className="section-container relative py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">

          {/* Brand and Social Links */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-2" aria-label="Go to homepage">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                <Laptop className="w-7 h-7 text-white" />
              </div>
              <span className="font-display text-heading-lg font-bold text-text-primary">
                {COMPANY_INFO.name.split(' ')[0]}
              </span>
            </Link>

            <p className="text-body text-text-secondary max-w-xs leading-relaxed">
              {COMPANY_INFO.description}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${COMPANY_INFO.phone.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-green-600/20 text-green-400 border border-green-500/30 rounded-xl text-body-sm font-medium hover:bg-green-600/30 transition-colors"
              >
                <Headphones className="w-4 h-4" />
                WhatsApp Support
              </a>

              <Link
                to="/contact"
                className="flex items-center gap-2 px-4 py-2 bg-primary-500/20 text-primary-400 border border-primary-500/30 rounded-xl text-body-sm font-medium hover:bg-primary-500/30 transition-colors"
              >
                Contact Us
              </Link>
            </div>

            <div className="flex items-center gap-6 pt-4 border-t border-border">
              {SOCIAL_LINKS.map((social) => {
                const SocialIcon =
                  socialIcons[social.icon as keyof typeof socialIcons];

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-background-tertiary border border-border flex items-center justify-center text-text-secondary hover:text-primary-400 hover:border-primary-500/50 hover:bg-primary-500/10 transition-all duration-300"
                    aria-label={social.name}
                  >
                    {SocialIcon && <SocialIcon className="w-5 h-5" />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-heading-sm font-semibold text-text-primary mb-4">
              Quick Links
            </h3>
            <nav className="space-y-3">
              {FOOTER_LINKS.quickLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="flex items-center gap-2 text-body text-text-secondary hover:text-text-primary hover:translate-x-1 transition-all duration-200"
                >
                  {link.label}
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-display text-heading-sm font-semibold text-text-primary mb-4">
              Support
            </h3>
            <nav className="space-y-3">
              {FOOTER_LINKS.support.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="flex items-center gap-2 text-body text-text-secondary hover:text-text-primary hover:translate-x-1 transition-all duration-200"
                >
                  {link.label}
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-display text-heading-sm font-semibold text-text-primary mb-4">
              Company
            </h3>
            <nav className="space-y-3">
              {FOOTER_LINKS.company.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="flex items-center gap-2 text-body text-text-secondary hover:text-text-primary hover:translate-x-1 transition-all duration-200"
                >
                  {link.label}
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Store Features */}
        <div className="pt-8 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <FeatureColumn
              icon={Truck}
              title="Free Shipping"
              description="On orders above ₹25,000. Fast delivery across India."
            />
            <FeatureColumn
              icon={Shield}
              title="Official Warranty"
              description="Manufacturer warranty on all products. Extended options available."
            />
            <FeatureColumn
              icon={Headphones}
              title="Expert Support"
              description="Technical assistance 7 days a week. Call or chat with our experts."
            />
            <FeatureColumn
              icon={CreditCard}
              title="Easy EMI"
              description="No-cost EMI on major credit cards. Starting at ₹2,499/month."
            />
          </div>

          {/* Copyright and Policies */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
            <p className="text-body-sm text-text-muted text-center md:text-left">
              © {currentYear} {COMPANY_INFO.name}. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 md:justify-end text-body-sm text-text-muted">
              <Link to="/privacy" className="hover:text-text-primary transition-colors">
                Privacy Policy
              </Link>
              <span className="text-border">•</span>
              <Link to="/terms" className="hover:text-text-primary transition-colors">
                Terms of Service
              </Link>
              <span className="text-border">•</span>
              <Link to="/refund" className="hover:text-text-primary transition-colors">
                Refund Policy
              </Link>
              <span className="text-border">•</span>
              <span>GST: {COMPANY_INFO.gstNumber}</span>
            </div>
          </div>
        </div>

        <NewsletterSection />
      </div>
    </footer>
  );
}

function FeatureColumn({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4 p-4 bg-background-tertiary/50 border border-border/50 rounded-2xl hover:border-primary-500/30 transition-colors">
      <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
        <Icon className="w-6 h-6 text-primary-400" />
      </div>
      <div>
        <h4 className="font-medium text-text-primary mb-1">{title}</h4>
        <p className="text-body-sm text-text-secondary">{description}</p>
      </div>
    </div>
  );
}

function NewsletterSection() {
  const [email, setEmail] = React.useState('');
  const [status, setStatus] = React.useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      return;
    }

    setStatus('loading');

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setStatus('success');
    setEmail('');

    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <div className="mt-12 p-6 lg:p-8 bg-background-card border border-border rounded-2xl relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-secondary-500/5" />

      <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <h3 className="font-display text-heading-md font-bold text-text-primary mb-2">
            Stay Updated
          </h3>
          <p className="text-body text-text-secondary max-w-md">
            Get the latest deals, new arrivals, and tech insights delivered to your inbox.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full lg:w-96 flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 bg-background-tertiary border border-border rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
            disabled={status === 'loading' || status === 'success'}
            aria-label="Email address"
          />

          <button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className="btn btn-primary px-6 py-3 whitespace-nowrap"
          >
            {status === 'loading'
              ? 'Loading...'
              : status === 'success'
                ? 'Subscribed!'
                : 'Subscribe'}
          </button>
        </form>

        {status === 'error' && (
          <p className="text-body-sm text-red-500 w-full lg:w-96" role="alert">
            Please enter a valid email address
          </p>
        )}
      </div>
    </div>
  );
}
