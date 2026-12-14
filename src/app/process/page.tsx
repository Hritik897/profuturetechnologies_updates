import React from 'react';
import type { Metadata } from 'next';
import { EeatView } from '@/components/EeatView';

export const metadata: Metadata = {
  title: 'Proven 7-Step Software Engineering Process | Profuture Technologies',
  description: 'Explore Profuture Technologies 7-step agile software engineering methodology.',
  alternates: { canonical: '/process' },
};

export default function ProcessPage() {
  return <EeatView type="process" />;
}
