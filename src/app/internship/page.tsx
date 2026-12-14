import React from 'react';
import type { Metadata } from 'next';
import { InternshipClient } from '@/components/InternshipClient';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Industrial Training & Software Engineering Internships | Profuture Technologies',
  description:
    'Join Profuture Technologies structured 45, 60, 90, and 180-day industrial training and online internship programs with live production Next.js, AI/ML, and Cloud projects worldwide.',
  alternates: {
    canonical: '/internship',
    languages: {
      'en-US': '/internship',
      'en-GB': '/internship',
      'en-IN': '/internship',
      'x-default': '/internship',
    },
  },
  openGraph: {
    images: [{ url: '/images/internship-hero.jpg', width: 1200, height: 675, alt: 'Profuture Internship Program' }],
  },
};

export default function InternshipPage() {
  const programSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalProgram',
    name: 'Industrial Training & Software Engineering Internship Program',
    description:
      'Hands-on 45, 60, 90, and 180-day engineering tracks covering Next.js, AI/ML, Cloud, and Mobile development with senior architecture mentorship.',
    provider: {
      '@type': 'Organization',
      name: 'Profuture Technologies',
      url: 'https://profuturetechnologies.in',
    },
    educationalProgramMode: 'Online & Hybrid',
    timeToComplete: 'P45D',
    occupationalCategory: 'Software Developers',
  };

  return (
    <main className="bg-[#f8fafc] font-sans text-slate-800 antialiased overflow-x-hidden">
      <JsonLd data={programSchema} />
      <InternshipClient />
    </main>
  );
}
