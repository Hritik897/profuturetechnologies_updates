import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { industries } from '@/data/industries';
import {
  servicesData,
  citiesData,
  generateProgrammaticPage,
} from '@/data/programmatic';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';

function parseSeoSlug(slug: string) {
  if (slug.startsWith('software-development-')) {
    const indKey = slug.replace('software-development-', '');
    const industry = industries[indKey];
    if (industry) return { kind: 'industry' as const, industry };
  }

  const marker = '-development-company-';
  const idx = slug.indexOf(marker);
  if (idx !== -1) {
    const serviceKey = slug.slice(0, idx);
    const cityKey = slug.slice(idx + marker.length);
    const pageData = generateProgrammaticPage(serviceKey, cityKey);
    if (pageData) return { kind: 'programmatic' as const, pageData };
  }

  return null;
}

export function generateStaticParams() {
  const params: Array<{ slug: string }> = [];

  for (const indKey of Object.keys(industries)) {
    params.push({ slug: `software-development-${indKey}` });
  }

  for (const serviceKey of Object.keys(servicesData)) {
    for (const cityKey of Object.keys(citiesData)) {
      params.push({ slug: `${serviceKey}-development-company-${cityKey}` });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parseSeoSlug(slug);
  if (!parsed) return {};

  if (parsed.kind === 'industry') {
    const { industry } = parsed;
    return {
      title: industry.metaTitle,
      description: industry.metaDescription,
      keywords: industry.metaKeywords,
      alternates: { canonical: `/${slug}` },
    };
  }

  const { pageData } = parsed;
  return {
    title: pageData.metaTitle,
    description: pageData.metaDescription,
    keywords: pageData.metaKeywords,
    alternates: { canonical: `/${slug}` },
  };
}

export default async function DynamicSeoLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const parsed = parseSeoSlug(slug);
  if (!parsed) notFound();

  if (parsed.kind === 'industry') {
    const { industry } = parsed;
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: industry.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    };

    return (
      <main>
        <JsonLd data={faqSchema} />

        <section className="py-16 lg:py-20 bg-tech-grid border-b border-[#eaecf0] dark:border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl space-y-6">
              <span className="destiny-pill">{`${industry.name} Software Solutions`}</span>
              <h1 className="font-sans text-3xl sm:text-5xl font-extrabold text-[#212529] dark:text-white leading-tight">
                {industry.heroTitle}
              </h1>
              <p className="text-base sm:text-lg text-[#706d6e] dark:text-slate-300 leading-relaxed">
                {industry.introText}
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link href="/contact" className="btn-logo-primary px-7 py-3.5 text-sm">
                  Book {industry.name} Consultation
                </Link>
                <Link href="/portfolio" className="btn-logo-secondary px-7 py-3.5 text-sm">
                  View Case Studies
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 lg:py-20 bg-white dark:bg-[#040b17] border-b border-slate-200/80 dark:border-[#00a8ff]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bpx-mx-grid grid-cols-1 md:grid-cols-3">
              <div className="bpx-mx-cell p-8">
                <div>
                  <span className="tech-eyebrow mb-3">{`01 · Overview`}</span>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{industry.about.what}</p>
                </div>
              </div>
              <div className="bpx-mx-cell p-8">
                <div>
                  <span className="tech-eyebrow mb-3">{`02 · Industry Challenges`}</span>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{industry.about.why}</p>
                </div>
              </div>
              <div className="bpx-mx-cell p-8">
                <div>
                  <span className="tech-eyebrow mb-3">{`03 · Our Architecture`}</span>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{industry.about.how}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 lg:py-20 destiny-lavender-band border-b border-[#eaecf0] dark:border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="destiny-pill mb-3">Capabilities</span>
              <h2 className="font-sans text-3xl font-extrabold text-[#212529] dark:text-white">
                Core {industry.name} Capabilities
              </h2>
            </div>
            <div className="bpx-mx-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
              {industry.features.map((feat, idx) => (
                <div key={feat.title} className="bpx-mx-cell p-6">
                  <div>
                    <span className="destiny-pill-blue mb-3">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-sans text-lg font-bold text-[#023098] dark:text-white mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#706d6e] dark:text-slate-300 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 bg-white dark:bg-[#040b17] border-b border-slate-200/80 dark:border-[#00a8ff]/15 text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="tech-eyebrow mb-2">{`</ · Architecture Stack >`}</span>
            <h2 className="font-display text-2xl font-extrabold text-[#0f2d59] dark:text-white mb-6">
              Recommended Stack
            </h2>
            <div className="flex flex-wrap justify-center gap-2.5">
              {industry.techStack.map((tech) => (
                <span key={tech} className="bpx-chip-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {industry.faqs.length > 0 && (
          <section className="py-14 lg:py-20 bg-slate-50/70 dark:bg-[#050e1e]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-10">
                <span className="tech-eyebrow mb-2">{`</ · FAQ >`}</span>
                <h2 className="font-display text-3xl font-extrabold text-[#0f2d59] dark:text-white">
                  Frequently Asked Questions
                </h2>
              </div>
              <FaqAccordion faqs={industry.faqs} />
            </div>
          </section>
        )}
      </main>
    );
  }

  // Programmatic local SEO page
  const { pageData } = parsed;
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pageData.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main>
      <JsonLd data={faqSchema} />

      <section className="py-16 lg:py-20 bg-tech-grid border-b border-[#eaecf0] dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <span className="destiny-pill">
              {`${pageData.cityName}, ${pageData.stateName} · ${pageData.serviceName}`}
            </span>
            <h1 className="font-sans text-3xl sm:text-5xl font-extrabold text-[#212529] dark:text-white leading-tight">
              Best {pageData.serviceName} Company in{' '}
              <span className="text-destiny-gradient">{pageData.cityName}</span>
            </h1>
            <p className="text-base sm:text-lg text-[#706d6e] dark:text-slate-300 leading-relaxed">
              {pageData.introText}
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link href="/contact" className="btn-logo-primary px-7 py-3.5 text-sm">
                Get Free Quote in {pageData.cityName}
              </Link>
              <Link href="/portfolio" className="btn-logo-secondary px-7 py-3.5 text-sm">
                Explore Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white dark:bg-[#040b17] border-b border-slate-200/80 dark:border-[#00a8ff]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bpx-mx-grid grid-cols-1 md:grid-cols-2">
            <div className="bpx-mx-cell p-8">
              <div>
                <span className="tech-eyebrow mb-3">{`01 · Market Challenge`}</span>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pageData.challengeText}
                </p>
              </div>
            </div>
            <div className="bpx-mx-cell p-8">
              <div>
                <span className="tech-eyebrow mb-3">{`02 · Profuture Solution`}</span>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pageData.solutionText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-slate-50/70 dark:bg-[#050e1e] border-b border-slate-200/80 dark:border-[#00a8ff]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="tech-eyebrow mb-2">{`</ · Deliverables >`}</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f2d59] dark:text-white">
              Key {pageData.serviceName} Deliverables
            </h2>
          </div>
          <div className="bpx-mx-grid grid-cols-1 md:grid-cols-2">
            {pageData.features.map((feat, idx) => (
              <div key={feat} className="bpx-mx-cell p-6 flex-row items-center gap-4">
                <span className="w-8 h-8 rounded-lg border border-[#00a8ff]/35 bg-[#00a8ff]/10 text-[#0f2d59] dark:text-[#00a8ff] flex items-center justify-center font-mono text-xs font-bold shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-display font-semibold text-[#0f2d59] dark:text-white">{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white dark:bg-[#040b17] border-b border-slate-200/80 dark:border-[#00a8ff]/15 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="tech-eyebrow mb-2">{`</ · Regional Desk & Stack >`}</span>
          <h2 className="font-display text-2xl font-extrabold text-[#0f2d59] dark:text-white mb-4">
            Regional Office &amp; Stack
          </h2>
          <p className="font-mono text-xs text-slate-500 dark:text-slate-400 mb-6">
            {pageData.address} &bull; {pageData.phone}
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {pageData.techStack.map((tech) => (
              <span key={tech} className="bpx-chip-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-slate-50/70 dark:bg-[#050e1e]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="tech-eyebrow mb-2">{`</ · FAQ >`}</span>
            <h2 className="font-display text-3xl font-extrabold text-[#0f2d59] dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion faqs={pageData.faqs} />
        </div>
      </section>
    </main>
  );
}
