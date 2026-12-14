import React from 'react';
import type { Metadata } from 'next';
import { EeatView } from '@/components/EeatView';

export const metadata: Metadata = {
  title: 'Executive Leadership & Technical Architects | Profuture Technologies',
  description: 'Meet the principal systems architects and engineering leaders at Profuture Technologies.',
  alternates: { canonical: '/leadership' },
};

export default function LeadershipPage() {
  return <EeatView type="leadership" />;
}
