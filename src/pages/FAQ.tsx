
import React, { useState } from 'react';

import {
  SectionContainer,
  SectionTitle,
  SectionSubtitle,
} from '@/components/common/Layout';

const FAQData = [
  {
    question: 'What is your shipping policy?',
    answer:
      'We offer free shipping across India on all orders above ₹25,000. Orders are shipped within 2-3 business days after payment confirmation. We use reliable courier services and provide tracking numbers.',
  },
  {
    question: 'What is your return policy?',
    answer:
      'You can return products within 7 days of delivery for a full refund or exchange. The product must be in its original condition with all accessories and packaging. Return shipping costs are the customer’s responsibility unless the product is defective.',
  },
  {
    question: 'Do you offer warranty?',
    answer:
      'Yes, all our products come with manufacturer warranty. We also offer extended warranty options for an additional fee. Warranty covers manufacturing defects and hardware failures under normal use.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept various payment methods including Credit/Debit Cards, UPI, Cash on Delivery, Net Banking, and Paytm. All transactions are secure and encrypted.',
  },
  {
    question: 'Can I customize a laptop?',
    answer:
      'Yes! We offer customization options for RAM, storage, and accessories. Contact our team for a quote on customized configurations.',
  },
  {
    question: 'Do you have physical showroom?',
    answer:
      'Yes, we have a physical showroom in Gurugram, Haryana. You can visit us at 123 Tech Park, Sector 18, Gurugram for hands-on experience with our products.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <SectionContainer>
      <SectionTitle>Frequently Asked Questions</SectionTitle>

      <SectionSubtitle className="max-w-3xl mx-auto">
        Find answers to common questions about our products, services, and policies
      </SectionSubtitle>

      <div className="space-y-6 mt-8">
        {FAQData.map((item, index) => (
          <div
            key={item.question}
            className="border-t border-gray-200 border-b pb-4"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-lg font-medium text-primary-600">
                {item.question}
              </span>

              <button
                type="button"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="text-gray-500 hover:text-primary-600 transition-colors"
                aria-expanded={openIndex === index}
                aria-label={`Toggle ${item.question}`}
              >
                <span className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center">
                  <svg
                    className={`w-4 h-4 transition-transform ${
                      openIndex === index ? 'rotate-90' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                  >
                    <path d="M8 7l7 7-7 7" />
                  </svg>
                </span>
              </button>
            </div>

            {openIndex === index && (
              <div className="pl-5 text-gray-700 text-base leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
