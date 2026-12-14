import React from 'react';
import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us | Global Software Engineering Consultation — Profuture Technologies',
  description:
    'Connect with Profuture Technologies for a custom enterprise application, ERP, SaaS, AI system, or industrial training consultation across India, USA, UK, UAE, and APAC.',
  alternates: {
    canonical: '/contact',
    languages: {
      'en-US': '/contact',
      'en-GB': '/contact',
      'en-IN': '/contact',
      'en-AE': '/contact',
      'x-default': '/contact',
    },
  },
};

export default function ContactPage() {
  return (
    <main className="bg-white dark:bg-[#070d1b] relative overflow-hidden">
      <section className="py-16 lg:py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Exact Destiny Centered Header matching /contact-us */}
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="destiny-pill">Contact Us</span>
            <h1 className="font-sans text-4xl sm:text-5xl font-normal leading-tight text-destiny-gradient">
              Let&apos;s Build Something Amazing Together
            </h1>
            <p className="text-[#706d6e] dark:text-slate-300 text-base sm:text-lg">
              Share your project goals with our architects. We&apos;ll prepare a custom technical
              roadmap and estimate.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Direct Channels + Destiny Contact Illustration */}
            <div className="lg:col-span-5 space-y-6">
              <div className="destiny-card p-7 sm:p-8 space-y-5">
                <div>
                  <span className="destiny-pill-blue mb-2">Direct Channels</span>
                  <h2 className="font-sans text-xl font-semibold text-[#023098] dark:text-white">
                    Direct Channels
                  </h2>
                </div>
                <div className="space-y-4 text-sm text-[#706d6e] dark:text-slate-300">
                  <div className="pt-3 border-t border-[#eaecf0] dark:border-white/10">
                    <p className="font-poppins text-[11px] font-semibold uppercase tracking-wider text-[#0940bd] dark:text-[#93c5fd] mb-1">
                      Email
                    </p>
                    <a
                      href="mailto:info@profuturetechnologies.in"
                      className="font-semibold text-[#212529] dark:text-white hover:text-[#0940bd] transition-colors"
                    >
                      info@profuturetechnologies.in
                    </a>
                  </div>
                  <div className="pt-3 border-t border-[#eaecf0] dark:border-white/10">
                    <p className="font-poppins text-[11px] font-semibold uppercase tracking-wider text-[#0940bd] dark:text-[#93c5fd] mb-1">
                      Phone / WhatsApp
                    </p>
                    <a
                      href="tel:+916200086078"
                      className="font-semibold text-[#212529] dark:text-white hover:text-[#0940bd] transition-colors"
                    >
                      +91 62000 86078
                    </a>
                  </div>
                  <div className="pt-3 border-t border-[#eaecf0] dark:border-white/10">
                    <p className="font-poppins text-[11px] font-semibold uppercase tracking-wider text-[#0940bd] dark:text-[#93c5fd] mb-1">
                      India Headquarters
                    </p>
                    <p className="text-[#212529] dark:text-slate-200">
                      Rasoolpur Nawada, Industrial Area, Sector 62, Noida, UP - 201301
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#eaecf0] dark:border-white/10">
                    <p className="font-poppins text-[11px] font-semibold uppercase tracking-wider text-[#0940bd] dark:text-[#93c5fd] mb-1">
                      Regional Offices
                    </p>
                    <p className="font-poppins text-xs font-semibold text-[#212529] dark:text-slate-200">
                      Noida &bull; Hisar &bull; Patna &bull; Indore
                    </p>
                  </div>
                </div>
              </div>

              <div className="hidden lg:flex justify-center">
                <img
                  src="/images/destiny/contact-rafiki.svg"
                  alt="Contact Profuture Technologies Team"
                  className="w-64 h-auto"
                />
              </div>
            </div>

            {/* Right Clean Form Card */}
            <div className="lg:col-span-7 destiny-card p-7 sm:p-10">
              <span className="destiny-pill mb-2">Architecture Brief</span>
              <h2 className="font-sans text-2xl font-semibold text-[#023098] dark:text-white mb-6">
                Send Us a Message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <img
        src="/images/destiny/contact-wave.svg"
        alt=""
        className="w-full h-10 object-cover opacity-50 dark:opacity-15 pointer-events-none select-none"
      />
    </main>
  );
}
