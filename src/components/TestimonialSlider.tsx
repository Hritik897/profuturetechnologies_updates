'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export function TestimonialSlider({ testimonials }: { testimonials: TestimonialItem[] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || testimonials.length <= 1) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [paused, testimonials.length]);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  if (testimonials.length === 0) return null;

  return (
    <div
      id="testimonial-container"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
    >
      {/* Left 45% Column matching Destiny Loved From Customers */}
      <div className="lg:col-span-5 text-left space-y-6">
        <span className="destiny-pill">Verified Client Reviews</span>
        <h2 className="font-sans text-3xl sm:text-[40px] font-normal leading-tight text-destiny-gradient">
          Trusted by Global Leaders
        </h2>
        <p className="text-[14px] text-[#212529] dark:text-slate-300 leading-relaxed">
          Profuture Technologies partners with global organizations delivering high-reliability
          enterprise software, cloud, and AI platforms.
        </p>

        {/* Two Side-by-Side Metric Columns matching Destiny CustomerRating */}
        <div className="grid grid-cols-2 gap-6 pt-2">
          <div className="space-y-1.5 border-r border-[#d3d3d3] dark:border-white/15 pr-4">
            <img src="/images/destiny/rating-clients.svg" alt="" className="w-10 h-10 mb-2" />
            <div className="font-sans text-[27px] font-semibold text-[#212529] dark:text-white leading-none">
              250+
            </div>
            <div className="text-xs text-[#706d6e] dark:text-slate-400">
              Enterprise Projects Delivered
            </div>
          </div>

          <div className="space-y-1.5">
            <img src="/images/destiny/rating-badge.svg" alt="" className="w-7 h-7 mb-2" />
            <div className="font-sans text-[27px] font-semibold text-[#212529] dark:text-white leading-none">
              4.9/5
            </div>
            <img src="/images/destiny/rating-stars.svg" alt="5 stars" className="h-4 w-auto" />
            <div className="text-xs text-[#706d6e] dark:text-slate-400">
              98% Enterprise Retention
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center rounded-[800px] bg-[#003298] hover:bg-[#0940bd] text-white font-poppins text-[12px] font-medium px-6 py-3 transition-colors shadow-sm"
          >
            Explore Case Studies
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-9 h-9 rounded-full border border-[#d3d3d3] bg-white dark:bg-[#0d1629] hover:border-[#023098] text-[#023098] dark:text-[#93c5fd] flex items-center justify-center transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-9 h-9 rounded-full border border-[#d3d3d3] bg-white dark:bg-[#0d1629] hover:border-[#023098] text-[#023098] dark:text-[#93c5fd] flex items-center justify-center transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Right 55% Column: Destiny Stacked White Review Cards Grid */}
      <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-5">
        {testimonials.map((item, idx) => {
          const isActive = idx === current;
          return (
            <div
              key={item.author}
              onClick={() => setCurrent(idx)}
              className={`destiny-review-card p-6 cursor-pointer flex flex-col justify-between text-left ${
                idx === 2 ? 'md:col-span-2' : ''
              } ${
                isActive ? 'ring-2 ring-[#0940bd]/30 shadow-destiny-review' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.avatar}
                      alt={item.author}
                      className="w-11 h-11 rounded-full object-cover border border-[#eaecf0] shrink-0"
                    />
                    <div>
                      <h4 className="font-sans text-[15px] font-semibold text-[#212529] dark:text-white leading-tight">
                        {item.author}
                      </h4>
                      <p className="text-xs text-[#8e94a7] dark:text-slate-400 mt-0.5">
                        {item.role}
                      </p>
                    </div>
                  </div>
                  <img src="/images/destiny/gmb-badge.svg" alt="" className="w-5 h-5 shrink-0" />
                </div>

                <p className="text-[14px] text-[#706d6e] dark:text-slate-300 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
