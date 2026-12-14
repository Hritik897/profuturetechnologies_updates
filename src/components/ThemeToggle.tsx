'use client';

import React, { useEffect, useState } from 'react';

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains('dark');
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    setIsDark(nextDark);
    try {
      localStorage.setItem('profuture_theme', nextDark ? 'dark' : 'light');
    } catch {}
  };

  return (
    <button
      type="button"
      data-theme-toggle
      onClick={toggleTheme}
      aria-label="Toggle Light and Dark Theme"
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`${
        compact ? 'w-9 h-9' : 'w-9 h-9'
      } rounded-full border border-slate-200/90 dark:border-white/15 bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-[#ffb700] hover:border-[#00a8ff] dark:hover:border-[#00a8ff] flex items-center justify-center transition-all duration-200 focus:outline-none`}
    >
      <svg
        className="hidden dark:block w-4 h-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
      <svg
        className="block dark:hidden w-4 h-4 text-[#0f2d59]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
        />
      </svg>
    </button>
  );
}
