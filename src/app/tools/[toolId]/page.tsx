import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CostCalculator, type CalculatorType } from '@/components/CostCalculator';
import { JsonLd } from '@/components/JsonLd';

const calculators: Record<CalculatorType, { title: string; subtitle: string }> = {
  'software-cost-calculator': {
    title: 'Custom Software Development Cost Estimator',
    subtitle: 'Scope your web, mobile, or cross-platform SaaS application in seconds.',
  },
  'erp-cost-calculator': {
    title: 'Enterprise ERP Cost & ROI Estimator',
    subtitle: 'Calculate custom ERP engineering investment by team size and module complexity.',
  },
  'ai-cost-calculator': {
    title: 'Generative AI & Agent Development Cost Estimator',
    subtitle: 'Estimate budget and timeline for RAG pipelines, AI agents, and LLM fine-tuning.',
  },
};

export function generateStaticParams() {
  return Object.keys(calculators).map((toolId) => ({ toolId }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ toolId: string }>;
}): Promise<Metadata> {
  const { toolId } = await params;
  const calc = calculators[toolId as CalculatorType];
  if (!calc) return {};

  return {
    title: `${calc.title} | Interactive SEO Tools | Profuture Technologies`,
    description: calc.subtitle,
    alternates: { canonical: `/tools/${toolId}` },
  };
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ toolId: string }>;
}) {
  const { toolId } = await params;
  const calc = calculators[toolId as CalculatorType];
  if (!calc) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: calc.title,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'All',
    description: calc.subtitle,
  };

  return (
    <main>
      <JsonLd data={schema} />

      <section className="py-14 lg:py-20 bg-tech-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="destiny-pill mb-3">Interactive Estimator</span>
            <h1 className="font-sans text-3xl sm:text-5xl font-extrabold text-[#212529] dark:text-white mb-4 leading-tight">
              {calc.title}
            </h1>
            <p className="text-base sm:text-lg text-[#706d6e] dark:text-slate-300">{calc.subtitle}</p>
          </div>

          <CostCalculator calculatorId={toolId as CalculatorType} />
        </div>
      </section>
    </main>
  );
}
