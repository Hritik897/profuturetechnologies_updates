import React from 'react';
import type { Metadata } from 'next';
import { EeatView } from '@/components/EeatView';

export const metadata: Metadata = {
  title: 'Compliance, Certifications & SLA Security Trust | Profuture Technologies',
  description: 'Enterprise security, HIPAA/GDPR readiness, and 99.9% uptime SLAs at Profuture Technologies.',
  alternates: { canonical: '/trust-signals' },
};

export default function TrustSignalsPage() {
  return <EeatView type="trust-signals" />;
}
