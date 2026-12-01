import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { SectionContainer, SectionTitle, SectionSubtitle } from '@/components/common/Layout';

const FAQData = [
  {
    question: 'What is included in Zero-Bloatware Pre-Delivery?',
    answer:
      'Every Windows laptop is booted in our showroom lab, stripped of trialware and background telemetry, updated to the latest BIOS/GPU drivers, and delivered ready for peak performance.',
  },
  {
    question: 'Do you include the Noctua NT-H2 or Conductonaut repaste for free?',
    answer:
      'Yes! Complimentary thermal compound tuning (dropping load temps by 4°C to 7°C) is included free with eligible showroom purchases.',
  },
  {
    question: 'Can I test laptops in person before purchasing?',
    answer:
      'Yes, visit Titanium Arcade, 4th Floor, Tech Boulevard, Bengaluru 560103 for a free 30-minute hands-on Cinebench, 3DMark, and FLIR thermal imaging session.',
  },
  {
    question: 'What is your shipping and warranty turnaround?',
    answer:
      'Insured express shipping is free pan-India. Walk-in showroom warranty claims in Bengaluru carry a priority 48-hour turnaround.',
  },
  {
    question: 'Can I upgrade RAM and NVMe SSD before delivery?',
    answer:
      'Yes, dual-SODIMM and dual-M.2 machines like the HP Victus 16 and Legion Pro 7i can be upgraded on our showroom bench with full warranty retention.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <SectionContainer>
      <div className="py-12 lg:py-16 max-w-3xl mx-auto">
        <span className="font-telemetry-badge text-[10px] text-primary-container uppercase tracking-widest">
          KNOWLEDGE BASE
        </span>
        <SectionTitle>Frequently Asked Questions</SectionTitle>
        <SectionSubtitle>
          Answers on showroom thermal tuning, TGP testing, warranty coverage, and delivery.
        </SectionSubtitle>

        <div className="space-y-3 mt-8">
          {FAQData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="bg-surface-container-low/80 border border-white/[0.08] rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-5 py-4 flex justify-between items-center text-left gap-4 hover:bg-surface-container/60 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-headline-sm text-[15px] font-semibold text-primary">
                    {item.question}
                  </span>
                  <ChevronRight
                    className={`w-5 h-5 text-primary-container shrink-0 transition-transform ${
                      isOpen ? 'rotate-90' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-4 font-body-md text-on-surface-variant border-t border-white/[0.05] pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
}
