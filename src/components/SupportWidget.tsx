'use client';

import React, { useState } from 'react';

export function SupportWidget() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-[9999] max-w-[295px] w-[calc(100vw-2rem)] sm:w-[292px]"
      aria-label="Customer Support Widget"
    >
      <div
        className="relative rounded-2xl shadow-[0_12px_36px_rgba(12,41,104,0.18)] border border-[#eaecf0] dark:border-white/15 overflow-hidden p-4 bg-white dark:bg-[#0d1629]"
        style={{
          backgroundImage: "url('/images/destiny/supporter.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'right center',
        }}
      >
        <div className="dark:bg-[#0d1629]/85 -m-4 p-4">
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Close support widget"
            className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-white/95 dark:bg-[#1a2540] border border-[#eaecf0] dark:border-white/20 text-[#706d6e] dark:text-slate-200 hover:text-[#023098] flex items-center justify-center text-xs font-bold shadow-sm transition-colors"
          >
            &times;
          </button>

          <div className="pr-24 space-y-1">
            <h3 className="font-sans text-[19px] font-bold text-[#414d55] dark:text-white leading-tight">
              Get Support
            </h3>
            <p className="text-xs text-[#696d6e] dark:text-slate-300">
              We will call you back
            </p>
            <a
              href="tel:+916200086078"
              className="block text-[14px] font-bold text-[#414d55] dark:text-white hover:text-[#023098] pt-0.5"
            >
              +91 62000 86078
            </a>
            <div className="pt-2">
              <a
                href="https://api.whatsapp.com/send?phone=916200086078"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-[#0496ff] hover:bg-[#027ad4] text-white font-poppins text-xs font-semibold px-4 py-2 shadow-sm transition-colors"
              >
                Start chat
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
