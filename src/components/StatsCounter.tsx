'use client';

import React, { useEffect, useRef, useState } from 'react';

interface StatItem {
  target: number;
  suffix?: string;
  label: string;
}

const statIcons = [
  '/images/destiny/stat-trophy.svg',
  '/images/destiny/stat-happy.svg',
  '/images/destiny/stat-service.svg',
  '/images/destiny/stat-global.svg',
];

export function StatsCounter({ stats }: { stats: StatItem[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<number[]>(stats.map((s) => s.target));
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const steps = 36;
          let currentStep = 0;

          const timer = setInterval(() => {
            currentStep += 1;
            const progress = Math.min(currentStep / steps, 1);
            setCounts(stats.map((s) => Math.round(s.target * progress)));
            if (currentStep >= steps) {
              clearInterval(timer);
            }
          }, 25);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [stats]);

  return (
    <div
      ref={sectionRef}
      id="stats-section"
      className="relative overflow-hidden py-16 sm:py-24 px-4 sm:px-8"
      style={{
        backgroundImage: "url('/images/destiny/total-project-bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="dark:bg-[#070d1b]/90 -my-16 sm:-my-24 -mx-4 sm:-mx-8 py-16 sm:py-24 px-4 sm:px-8 relative">
        {/* Exact Destiny Concentric Dashed Rings + Blue Crosshair Lines */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
          <div className="w-[22rem] h-[22rem] sm:w-[28rem] sm:h-[28rem] destiny-stat-ring absolute animate-orbit-slow" />
          <div className="w-[34rem] h-[34rem] sm:w-[44rem] sm:h-[44rem] destiny-stat-ring-inner absolute animate-orbit-reverse" />
          <div className="w-[46rem] h-[46rem] sm:w-[60rem] sm:h-[60rem] destiny-stat-ring absolute opacity-60" />
          <div className="hidden md:block w-[2px] h-72 destiny-crosshair-v absolute" />
          <div className="hidden md:block h-[2px] w-96 destiny-crosshair-h absolute" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-12 sm:gap-16">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center gap-3.5 mb-2">
                <img
                  src={statIcons[i % statIcons.length]}
                  alt=""
                  className="w-11 h-11 sm:w-12 sm:h-12 object-contain shrink-0"
                />
                <div className="font-sans text-5xl sm:text-[64px] font-semibold text-black dark:text-white tracking-tight leading-none">
                  {counts[i]}
                  <span>{stat.suffix || ''}</span>
                </div>
              </div>
              <p className="font-sans text-base sm:text-[19px] font-medium text-[#9c9494] dark:text-slate-300 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
