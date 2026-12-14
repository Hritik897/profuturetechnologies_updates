import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { services } from '@/data/services';

export const metadata: Metadata = {
  title: 'Enterprise Software, AI & Cloud Services Worldwide | Profuture Technologies',
  description:
    'Explore enterprise software engineering services by Profuture Technologies: Custom Web & SaaS Development, Mobile Apps, ERP/CRM Systems, Autonomous AI Agents, Cloud DevOps, and UI/UX Design globally.',
  alternates: {
    canonical: '/services',
    languages: {
      'en-US': '/services',
      'en-GB': '/services',
      'en-IN': '/services',
      'en-AE': '/services',
      'x-default': '/services',
    },
  },
};

const serviceIconList = [
  '/images/destiny/svc-web-dev.svg',
  '/images/destiny/svc-mobile.svg',
  '/images/destiny/svc-pm.svg',
  '/images/destiny/svc-product.svg',
  '/images/destiny/svc-ui-ux.svg',
  '/images/destiny/svc-web-design.svg',
  '/images/destiny/why-innovation.svg',
  '/images/destiny/why-expertise.svg',
  '/images/destiny/why-reliability.svg',
  '/images/destiny/why-client.svg',
];

export default function ServicesPage() {
  return (
    <main className="bg-white dark:bg-[#070d1b]">
      <section className="py-16 lg:py-20 bg-white dark:bg-[#070d1b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="destiny-pill">Enterprise Capabilities</span>
            <h1 className="font-sans text-4xl sm:text-5xl font-normal text-[#212529] dark:text-white leading-tight">
              Full-Spectrum <span className="text-destiny-gradient">Software &amp; Digital Services</span>
            </h1>
            <p className="text-base sm:text-lg text-[#706d6e] dark:text-slate-300">
              Every engagement is backed by dedicated architects, automated QA pipelines, and
              enterprise cloud SLAs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className="destiny-card overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-[#f0eff5] dark:bg-[#061226]">
                    <img
                      src={service.heroImage}
                      alt={service.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#023098]/70 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 font-poppins text-xs font-semibold text-white">
                      {String(idx + 1).padStart(2, '0')} &middot; SERVICE
                    </span>
                    <div className="absolute -bottom-5 right-5 w-14 h-14 rounded-full bg-white dark:bg-[#0d1629] border border-[#eaecf0] shadow-md flex items-center justify-center">
                      <img
                        src={serviceIconList[idx % serviceIconList.length]}
                        alt=""
                        className="w-8 h-8 object-contain"
                      />
                    </div>
                  </div>
                  <div className="p-6 pt-8">
                    <h2 className="font-sans text-xl font-medium text-black dark:text-white group-hover:text-[#023098] transition-colors mb-2.5">
                      {service.name}
                    </h2>
                    <p className="text-sm text-[#8e94a7] dark:text-slate-400 leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {(Array.isArray(service.techStack)
                        ? service.techStack
                        : Object.values(service.techStack).flat().filter((t): t is string => Boolean(t))
                      )
                        .slice(0, 4)
                        .map((tech) => (
                          <span key={tech} className="destiny-chip text-[11px]">
                            {tech}
                          </span>
                        ))}
                    </div>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-[#eaecf0] dark:border-white/10 font-poppins text-xs font-semibold text-[#0940BD] dark:text-[#93c5fd] flex items-center justify-between">
                  <span>View Service Details</span>
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Destiny Service Illustration Strip */}
      <section className="py-12 destiny-lavender-band border-t border-[#eaecf0] dark:border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-5">
            <img src="/images/destiny/service-container.svg" alt="" className="w-20 h-20 shrink-0" />
            <div>
              <span className="destiny-pill mb-2">Custom Architecture Blueprint</span>
              <h2 className="font-sans text-2xl font-normal text-[#212529] dark:text-white">
                Need a tailored software estimate for your team?
              </h2>
            </div>
          </div>
          <Link href="/contact" className="destiny-btn-primary px-7 py-3 text-sm shrink-0">
            Request Callback
          </Link>
        </div>
      </section>
    </main>
  );
}
