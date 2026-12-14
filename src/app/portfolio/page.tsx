import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { projects } from '@/data/projects';
import { PortfolioFilter } from '@/components/PortfolioFilter';

export const metadata: Metadata = {
  title: 'Enterprise Solutions & Case Studies Portfolio | Profuture Technologies',
  description:
    'Explore Profuture Technologies solutions catalog worldwide. Custom-engineered B2B SaaS, ERP, CRM, HRMS, and autonomous AI systems built for global enterprises.',
  alternates: {
    canonical: '/portfolio',
    languages: {
      'en-US': '/portfolio',
      'en-GB': '/portfolio',
      'en-IN': '/portfolio',
      'x-default': '/portfolio',
    },
  },
};

export default function PortfolioPage() {
  return (
    <main className="bg-white dark:bg-[#070d1b]">
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="destiny-pill">Our Portfolio</span>
            <h1 className="font-sans text-4xl sm:text-5xl font-normal text-[#212529] dark:text-white leading-tight">
              Explore Our <span className="text-destiny-gradient">Digital Masterpieces</span>
            </h1>
            <p className="text-base sm:text-lg text-[#706d6e] dark:text-slate-300">
              Production-hardened ERP suites, AI agents, SaaS platforms, and mobile apps engineered
              for global clients.
            </p>
          </div>

          <PortfolioFilter projects={projects} />
        </div>
      </section>

      {/* Destiny /portfolio Wave CTA Section */}
      <section className="relative py-14 destiny-lavender-band border-t border-[#eaecf0] dark:border-white/10 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div className="space-y-3 text-center md:text-left">
            <span className="destiny-pill-blue">Start Your Project</span>
            <h2 className="font-sans text-2xl sm:text-3xl font-normal text-[#212529] dark:text-white">
              Have an Enterprise Project in Mind?
            </h2>
            <p className="text-sm text-[#706d6e] dark:text-slate-300 max-w-xl">
              Discuss your architecture goals with our senior solutions team.
            </p>
            <div className="pt-2">
              <Link href="/contact" className="destiny-btn-primary px-7 py-3 text-sm">
                Get Free Quote
              </Link>
            </div>
          </div>
          <img
            src="/images/destiny/contact-girl.svg"
            alt="Contact Profuture Solutions Architect"
            className="w-56 sm:w-64 h-auto shrink-0"
          />
        </div>
      </section>
    </main>
  );
}
