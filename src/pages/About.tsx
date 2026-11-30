import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Target, Eye, Users, Shield, Award } from 'lucide-react';
import { SectionContainer } from '@/components/common/Layout';
import { SectionTitle } from '@/components/common/Layout';
import { SectionSubtitle } from '@/components/common/Layout';

export function About() {
  return (
    <SectionContainer>
      {/* Hero */}
      <div className="py-20 text-center max-w-4xl mx-auto">
        <motion.h1
          className="font-display text-display-lg font-bold mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          YOUR TRUSTED TECHNOLOGY DESTINATION
        </motion.h1>
        <motion.p
          className="text-body-lg text-text-secondary"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          From the moment we opened our doors, ANKUR'S LAPTOP SHOWROOM has been passionate about
          connecting people with the perfect technology to power their dreams.
        </motion.p>
      </div>

      {/* Brand Story */}
      <div className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="relative rounded-3xl overflow-hidden aspect-[4/3]"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
              alt="Our showroom"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div>
            <h2 className="text-heading-lg font-bold mb-6 text-text-primary">
              Our Brand Story
            </h2>
            <p className="text-body text-text-secondary leading-relaxed mb-6">
              Founded in 2015, ANKUR'S LAPTOP SHOWROOM began with a simple mission: to make premium
              technology accessible to everyone. What started as a small store with two laptops has
              grown into a destination where technology enthusiasts, professionals, and families come
              to discover the latest innovations.
            </p>
            <p className="text-body text-text-secondary leading-relaxed">
              Today, we partner with the world's leading laptop manufacturers to bring you the most
              powerful, creative, and productive machines available. Our team of tech experts works
              tirelessly to ensure every customer leaves with the perfect laptop.
            </p>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            className="glass p-8 rounded-3xl border border-border"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-6">
              <Heart className="w-6 h-6 text-primary-400" />
            </div>
            <h3 className="font-display text-heading-lg font-bold mb-3 text-text-primary">
              Our Mission
            </h3>
            <p className="text-body text-text-secondary">
              To make cutting-edge technology accessible, affordable, and enjoyable for every user.
            </p>
          </motion.div>
          <motion.div
            className="glass p-8 rounded-3xl border border-border"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="w-12 h-12 rounded-xl bg-secondary-500/10 flex items-center justify-center mb-6">
              <Eye className="w-6 h-6 text-secondary-400" />
            </div>
            <h3 className="font-display text-heading-lg font-bold mb-3 text-text-primary">
              Our Vision
            </h3>
            <p className="text-body text-text-secondary">
              To be the most trusted destination for technology in India, setting the standard for
              excellence in customer service.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Values */}
      <div className="py-16">
        <h2 className="font-display text-display-md font-bold text-center mb-12 text-text-primary">
          WHAT WE STAND FOR
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Users, title: 'Customer-First Approach', description: 'We put our customers at the center of every decision.' },
            { icon: Shield, title: 'Quality Assurance', description: 'Rigorous testing ensures every laptop meets our standards.' },
            { icon: Award, title: 'Excellence', description: 'We strive for excellence in products, service, and experience.' },
          ].map((value, index) => (
            <motion.div
              key={value.title}
              className="glass p-8 rounded-2xl border border-border text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center mx-auto mb-6">
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-display text-heading-md font-bold mb-2 text-text-primary">
                {value.title}
              </h3>
              <p className="text-body text-text-secondary">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="py-16 text-center">
        <div className="glass p-12 rounded-3xl border border-border">
          <h2 className="font-display text-heading-lg font-bold mb-4 text-text-primary">
            VISIT OUR SHOWROOM
          </h2>
          <p className="text-body text-text-secondary mb-8 max-w-2xl mx-auto">
            Experience the future of computing in person. Our experts are ready to help you find your perfect laptop.
          </p>
          <a href="https://maps.google.com/?q=123+Tech+Park+Sector+18+Gurugram" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Get Directions
          </a>
        </div>
      </div>
    </SectionContainer>
  );
}