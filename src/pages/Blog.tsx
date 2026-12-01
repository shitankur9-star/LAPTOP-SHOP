import React from 'react';
import { Link } from 'react-router-dom';
import { SectionContainer, SectionTitle, SectionSubtitle } from '@/components/common/Layout';

const articles = [
  {
    tag: 'THERMAL LAB',
    title: '175W RTX 4080 vs 105W RTX 4070: Why TGP Wattage Beats Model Number',
    summary:
      'Chamber data from our Bengaluru 24°C test bench showing sustained 3DMark Time Spy scaling and vapor-chamber acoustics.',
  },
  {
    tag: 'DISPLAY TELEMETRY',
    title: '240Hz OLED vs PureSight IPS: Motion Clarity & HDR Calibration',
    summary:
      'Comparing 0.2ms pixel response on the Zephyrus G16 Nebula OLED against 500-nit sustained IPS panels.',
  },
  {
    tag: 'UPGRADABILITY',
    title: 'Dual SODIMM DDR5 vs Soldered LPDDR5X-7467: 5-Year Longevity Guide',
    summary:
      'When unified bandwidth wins and when modular dual-slot RAM saves ₹30,000 over a rig’s lifespan.',
  },
];

export function Blog() {
  return (
    <SectionContainer>
      <div className="py-12 lg:py-16">
        <span className="font-telemetry-badge text-[10px] text-primary-container uppercase tracking-widest">
          SHOWROOM LAB DISPATCHES
        </span>
        <SectionTitle>Hardware Telemetry Insights</SectionTitle>
        <SectionSubtitle>
          Engineering breakdowns, thermal testing logs, and silicon deep-dives from Ankur&apos;s Lab.
        </SectionSubtitle>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {articles.map((post) => (
            <div
              key={post.title}
              className="bg-surface-container-low/80 border border-white/[0.08] rounded-xl p-6 flex flex-col"
            >
              <span className="telemetry-chip-cyan w-fit mb-3">{post.tag}</span>
              <h2 className="font-headline-sm text-[17px] font-bold text-primary mb-2">
                {post.title}
              </h2>
              <p className="font-body-sm text-on-surface-variant mb-5 flex-1">{post.summary}</p>
              <Link
                to="/compare"
                className="font-telemetry-data text-[12px] text-primary-container hover:underline font-semibold"
              >
                Inspect Live Arena Metrics →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
