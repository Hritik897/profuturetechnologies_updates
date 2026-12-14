import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services } from '@/data/services';
import { projects } from '@/data/projects';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';

export function generateStaticParams() {
  return services.map((service) => ({ serviceId: service.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ serviceId: string }>;
}): Promise<Metadata> {
  const { serviceId } = await params;
  const service = services.find((s) => s.id === serviceId);
  if (!service) return {};

  return {
    title: `${service.heroTitle} | Profuture Technologies`,
    description: `${service.description} Delivered globally by Profuture Technologies.`,
    alternates: { canonical: `/services/${service.id}` },
    openGraph: {
      images: [{ url: service.heroImage, width: 1200, height: 675, alt: service.heroTitle }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ serviceId: string }>;
}) {
  const { serviceId } = await params;
  const service = services.find((s) => s.id === serviceId);
  if (!service) notFound();

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    areaServed: 'Worldwide',
    provider: {
      '@type': 'Organization',
      name: 'Profuture Technologies',
      url: 'https://profuturetechnologies.in',
    },
  };

  const stackItems = Array.isArray(service.techStack)
    ? service.techStack
    : Object.values(service.techStack).flat().filter((t): t is string => Boolean(t));

  return (
    <main>
      <JsonLd data={faqSchema} />
      <JsonLd data={serviceSchema} />

      {/* Hero */}
      <section className="py-16 lg:py-20 bg-tech-grid border-b border-[#eaecf0] dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Link href="/services" className="destiny-pill hover:text-[#023098]">
                &larr; All Services
              </Link>
              <h1 className="font-sans text-3xl sm:text-5xl font-extrabold text-[#212529] dark:text-white leading-tight">
                {service.heroTitle}
              </h1>
              <p className="text-base sm:text-lg text-[#706d6e] dark:text-slate-300 leading-relaxed">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link href="/contact" className="btn-logo-primary px-7 py-3.5 text-sm">
                  Request Proposal
                </Link>
                <Link href="/tools/software-cost-calculator" className="btn-logo-secondary px-7 py-3.5 text-sm">
                  Estimate Cost
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="surface-card overflow-hidden p-2">
                <img
                  src={service.heroImage}
                  alt={service.heroTitle}
                  className="w-full h-auto rounded-xl object-cover aspect-video"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What / Why / How */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#070d1b] border-b border-[#eaecf0] dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bpx-mx-grid grid-cols-1 md:grid-cols-3">
            <div className="bpx-mx-cell p-8">
              <div>
                <span className="destiny-pill mb-3">{`01 · What We Build`}</span>
                <p className="text-sm text-[#706d6e] dark:text-slate-300 leading-relaxed">{service.about.what}</p>
              </div>
            </div>
            <div className="bpx-mx-cell p-8">
              <div>
                <span className="destiny-pill-blue mb-3">{`02 · Why It Matters`}</span>
                <p className="text-sm text-[#706d6e] dark:text-slate-300 leading-relaxed">{service.about.why}</p>
              </div>
            </div>
            <div className="bpx-mx-cell p-8">
              <div>
                <span className="destiny-pill mb-3">{`03 · How We Deliver`}</span>
                <p className="text-sm text-[#706d6e] dark:text-slate-300 leading-relaxed">{service.about.how}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 lg:py-20 destiny-lavender-band border-b border-[#eaecf0] dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="destiny-pill mb-3">Capabilities</span>
            <h2 className="font-sans text-3xl font-extrabold text-[#212529] dark:text-white">
              Key Capabilities &amp; <span className="text-destiny-gradient">Deliverables</span>
            </h2>
          </div>
          <div className="bpx-mx-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {service.features.map((feat, idx) => (
              <div key={feat.title} className="bpx-mx-cell p-7">
                <div>
                  <span className="destiny-pill-blue mb-3">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-sans text-lg font-bold text-[#023098] dark:text-white mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-[#706d6e] dark:text-slate-300 leading-relaxed">
                    {feat.desc || feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-14 bg-white dark:bg-[#070d1b] border-b border-[#eaecf0] dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="destiny-pill mb-3">Architecture Stack</span>
          <h2 className="font-sans text-2xl font-extrabold text-[#023098] dark:text-white mb-6">
            Technology Stack
          </h2>
          <div className="flex flex-wrap justify-center gap-2.5">
            {stackItems.map((tech) => (
              <span key={tech} className="bpx-chip-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      {service.faqs.length > 0 && (
        <section className="py-16 lg:py-20 destiny-lavender-band border-b border-[#eaecf0] dark:border-white/10">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="destiny-pill mb-3">FAQ</span>
              <h2 className="font-sans text-3xl font-extrabold text-[#212529] dark:text-white">
                Frequently Asked Questions
              </h2>
            </div>
            <FaqAccordion faqs={service.faqs} />
          </div>
        </section>
      )}

      {/* Related Case Studies */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#070d1b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="destiny-pill mb-3">Case Studies</span>
          <h2 className="font-sans text-2xl font-extrabold text-[#023098] dark:text-white mb-8">
            Related Case Studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((p) => (
              <Link key={p.id} href={`/portfolio/${p.id}`} className="destiny-card p-6 group">
                <span className="destiny-pill-blue mb-3">
                  {p.category}
                </span>
                <h3 className="font-sans font-bold text-lg text-[#023098] dark:text-white group-hover:text-[#0940bd] transition-colors mb-2">
                  {p.name}
                </h3>
                <p className="text-sm text-[#706d6e] dark:text-slate-400 line-clamp-2">
                  {p.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
