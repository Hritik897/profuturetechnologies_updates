import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { StatsCounter } from '@/components/StatsCounter';

export const metadata: Metadata = {
  title: 'About Us | Global Software & AI Engineering Partner — Profuture Technologies',
  description:
    'Discover how Profuture Technologies engineers mission-critical software, enterprise ERP/CRM suites, AI agents, and cloud platforms for global enterprises across India, USA, UK, UAE, Europe, and APAC.',
  alternates: {
    canonical: '/about',
    languages: {
      'en-US': '/about',
      'en-GB': '/about',
      'en-IN': '/about',
      'en-AE': '/about',
      'x-default': '/about',
    },
  },
  openGraph: {
    images: [{ url: '/images/about_hero.jpg', width: 1200, height: 675, alt: 'About Profuture Technologies' }],
  },
};

const stats = [
  { target: 250, suffix: '+', label: 'Projects Shipped' },
  { target: 98, suffix: '%', label: 'Client Satisfaction' },
  { target: 4, suffix: '', label: 'Indian Regional Hubs' },
  { target: 6, suffix: '+', label: 'Global Markets' },
];

export default function AboutPage() {
  return (
    <main className="bg-white dark:bg-[#070d1b]">
      {/* Exact Destiny About Profile Hero Banner with Floating Service Circles & Wave */}
      <section className="relative pt-14 pb-16 lg:pt-20 lg:pb-24 overflow-hidden border-b border-[#eaecf0] dark:border-white/10">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-no-repeat bg-bottom bg-contain opacity-90 dark:opacity-20"
          style={{ backgroundImage: "url('/images/destiny/about-hero-wave.png')" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-5 mb-12">
            <span className="destiny-pill">About Profuture Technologies</span>
            <h1 className="font-sans text-4xl sm:text-5xl font-normal text-[#212529] dark:text-white leading-tight">
              Engineering <span className="text-destiny-gradient">Future-Ready Software</span> for Global Enterprises
            </h1>
            <p className="text-base sm:text-lg text-[#706d6e] dark:text-slate-300 leading-relaxed">
              Headquartered in India with hubs in Noida, Hisar, Patna, and Indore, Profuture
              Technologies combines deep domain architecture with modern cloud, AI, and full-stack
              engineering to deliver mission-critical digital products.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5 pt-2">
              <Link href="/leadership" className="destiny-btn-primary px-7 py-3 text-sm">
                Meet Our Leadership
              </Link>
              <Link href="/process" className="destiny-btn-outline px-7 py-3 text-sm">
                Our 7-Step Process
              </Link>
              <Link href="/trust-signals" className="destiny-btn-outline px-7 py-3 text-sm">
                Compliance &amp; SLAs
              </Link>
            </div>
          </div>

          {/* Floating Circle Badges Row (Matching Destiny /about hero aesthetic) + Studio Photo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mt-8">
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[460px]">
                <img
                  src="/images/destiny/about-work-exp.svg"
                  alt="Profuture Engineering Experience"
                  className="w-full h-auto"
                />
                <div className="hidden sm:flex items-center gap-2 bg-white dark:bg-[#0d1629] border border-[#eaecf0] dark:border-white/15 rounded-full shadow-md px-3.5 py-2 absolute top-4 left-2">
                  <img src="/images/destiny/svc-web-dev.svg" alt="" className="w-6 h-6" />
                  <span className="text-xs font-semibold text-[#023098] dark:text-white">SaaS &amp; Cloud</span>
                </div>
                <div className="hidden sm:flex items-center gap-2 bg-white dark:bg-[#0d1629] border border-[#eaecf0] dark:border-white/15 rounded-full shadow-md px-3.5 py-2 absolute bottom-6 right-2">
                  <img src="/images/destiny/svc-product.svg" alt="" className="w-6 h-6" />
                  <span className="text-xs font-semibold text-[#5842bc] dark:text-[#c4b5fd]">AI &amp; ERP</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="destiny-card overflow-hidden p-3">
                <img
                  src="/images/about_hero.jpg"
                  alt="About Profuture Technologies"
                  className="w-full h-auto rounded-[18px] object-cover aspect-video"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destiny Concentric Dashed Stats Counter */}
      <StatsCounter stats={stats} />

      {/* Mission / Vision / Values Section with Destiny Solution Artwork */}
      <section className="py-16 lg:py-20 destiny-lavender-band border-t border-[#eaecf0] dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-5 flex justify-center">
              <img
                src="/images/destiny/about-solutions.svg"
                alt="Enterprise Solutions Architecture"
                className="w-full max-w-[380px] h-auto"
              />
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 gap-6">
              <div className="destiny-card p-7 flex items-start gap-4">
                <img src="/images/destiny/about-light-box.svg" alt="" className="w-10 h-10 shrink-0 mt-1" />
                <div>
                  <span className="destiny-pill mb-2">{`01 · Our Mission`}</span>
                  <h2 className="font-sans text-xl font-bold text-[#023098] dark:text-white mb-2">
                    Scalable Innovation
                  </h2>
                  <p className="text-sm text-[#706d6e] dark:text-slate-300 leading-relaxed">
                    Empower businesses of every size with resilient, secure, and high-velocity software
                    tailored to their exact operational workflows.
                  </p>
                </div>
              </div>

              <div className="destiny-card p-7 flex items-start gap-4">
                <img src="/images/destiny/why-expertise.svg" alt="" className="w-10 h-10 shrink-0 mt-1" />
                <div>
                  <span className="destiny-pill-blue mb-2">{`02 · Our Vision`}</span>
                  <h2 className="font-sans text-xl font-bold text-[#023098] dark:text-white mb-2">
                    Global Engineering Partner
                  </h2>
                  <p className="text-sm text-[#706d6e] dark:text-slate-300 leading-relaxed">
                    Bridge the gap between complex enterprise requirements and intuitive, sub-second
                    digital experiences across web, mobile, and AI.
                  </p>
                </div>
              </div>

              <div className="destiny-card p-7 flex items-start gap-4">
                <img src="/images/destiny/why-reliability.svg" alt="" className="w-10 h-10 shrink-0 mt-1" />
                <div>
                  <span className="destiny-pill mb-2">{`03 · Our Values`}</span>
                  <h2 className="font-sans text-xl font-bold text-[#023098] dark:text-white mb-2">
                    Transparency &amp; Craft
                  </h2>
                  <p className="text-sm text-[#706d6e] dark:text-slate-300 leading-relaxed">
                    Clean codebases, predictable sprint cadences, zero hidden costs, and long-term
                    architectural ownership.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
