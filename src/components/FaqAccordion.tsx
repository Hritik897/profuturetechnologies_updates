'use client';

import React, { useState } from 'react';

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="destiny-card overflow-hidden transition-all"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-[#023098] dark:text-white hover:text-[#0940bd] dark:hover:text-[#93c5fd] transition-colors"
              aria-expanded={isOpen}
            >
              <div className="flex items-center gap-4">
                <span className="destiny-pill shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-sans text-[16px] leading-snug">{faq.q}</span>
              </div>
              <span
                className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                  isOpen
                    ? 'border-[#023098] bg-[#023098] text-white rotate-45'
                    : 'border-[#d3d3d3] dark:border-white/20 text-[#023098] dark:text-[#93c5fd]'
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </span>
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <p className="px-6 pb-5 text-[15px] text-[#706d6e] dark:text-slate-300 leading-relaxed border-t border-[#eaecf0] dark:border-white/10 pt-4">
                {faq.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
