import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, Users, Shield, Award } from 'lucide-react';
import { SectionContainer } from '@/components/common/Layout';
import { COMPANY_INFO } from '@/utils/constants';

export function About() {
  return (
    <SectionContainer>
      <div className="py-14 text-center max-w-4xl mx-auto">
        <span className="font-telemetry-badge text-[10px] text-primary-container uppercase tracking-widest">
          AUTHORIZED LUXURY SILICON RESELLER
        </span>
        <h1 className="font-display text-headline-xl-mobile md:text-display-hero font-bold mt-2 mb-5 text-primary">
          Engineered for the <span className="gradient-text">Elite Enthusiast</span>
        </h1>
        <p className="font-body-lg text-on-surface-variant">
          {COMPANY_INFO.description}
        </p>
      </div>

      <div className="py-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center border-t border-white/[0.06]">
        <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-white/[0.08] bg-surface-container-lowest">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
            alt="Ankur's Laptop Showroom Bengaluru"
            className="w-full h-full object-cover opacity-85"
          />
        </div>
        <div>
          <span className="font-telemetry-badge text-[10px] text-secondary uppercase tracking-widest">
            SILICON CORRIDOR • BENGALURU
          </span>
          <h2 className="font-display text-headline-lg font-bold mt-1 mb-4 text-primary">
            Our Showroom Philosophy
          </h2>
          <p className="font-body-md text-on-surface-variant leading-relaxed mb-4">
            Every flagship laptop sold at Ankur&apos;s Laptop Showroom undergoes a 24°C chamber
            thermal baseline test, optional Noctua NT-H2 or liquid metal verification, and complete
            bloatware stripping before handover.
          </p>
          <p className="font-body-md text-on-surface-variant leading-relaxed mb-6">
            Whether you are pushing 175W TGP in competitive titles or grading 8K RAW timelines on a
            Pantone-validated OLED panel, our telemetry arena lets you verify real numbers before
            you commit.
          </p>
          <Link to="/compare" className="btn-primary">
            Explore Silicon Comparison Arena
          </Link>
        </div>
      </div>

      <div className="py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface-container-low/80 border border-white/[0.08] p-7 rounded-xl">
          <div className="w-11 h-11 rounded-lg bg-primary-container/15 flex items-center justify-center mb-4">
            <Heart className="w-5 h-5 text-primary-container" />
          </div>
          <h3 className="font-headline-md font-bold mb-2 text-primary">Our Mission</h3>
          <p className="font-body-md text-on-surface-variant">
            Eliminate opaque marketing claims with transparent real-world TGP, acoustic, and color
            telemetry for every buyer.
          </p>
        </div>
        <div className="bg-surface-container-low/80 border border-white/[0.08] p-7 rounded-xl">
          <div className="w-11 h-11 rounded-lg bg-secondary-container/30 flex items-center justify-center mb-4">
            <Eye className="w-5 h-5 text-secondary" />
          </div>
          <h3 className="font-headline-md font-bold mb-2 text-primary">Our Vision</h3>
          <p className="font-body-md text-on-surface-variant">
            India&apos;s benchmark destination for custom-tuned mobile workstations and enthusiast rigs.
          </p>
        </div>
      </div>

      <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Users,
            title: '1-on-1 Hardware Architects',
            description: 'Direct consultation with engineers who stress-test every chassis.',
          },
          {
            icon: Shield,
            title: '48-Hr Priority Warranty',
            description: 'Walk-in Bengaluru showroom bench turnaround and genuine OEM parts.',
          },
          {
            icon: Award,
            title: 'X-Rite & FLIR Certified',
            description: 'Verified spectrophotometer color calibration and thermal imaging.',
          },
        ].map((val) => (
          <div
            key={val.title}
            className="bg-surface-container-low/80 border border-white/[0.08] p-7 rounded-xl text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-container to-secondary-container p-[1px] mx-auto mb-4">
              <div className="w-full h-full bg-surface-container-lowest rounded-xl flex items-center justify-center">
                <val.icon className="w-6 h-6 text-primary-container" />
              </div>
            </div>
            <h3 className="font-headline-sm font-bold mb-2 text-primary">{val.title}</h3>
            <p className="font-body-sm text-on-surface-variant">{val.description}</p>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
