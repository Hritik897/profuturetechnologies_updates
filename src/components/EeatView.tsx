import React from 'react';
import Link from 'next/link';

export type EeatType = 'leadership' | 'process' | 'trust-signals';

export function EeatView({ type }: { type: EeatType }) {
  return (
    <main>
      <section className="py-14 lg:py-20 bg-tech-grid border-b border-slate-200/80 dark:border-[#00a8ff]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2.5 mb-10">
            <Link
              href="/leadership"
              className={`bpx-filter-tab ${type === 'leadership' ? 'is-active' : ''}`}
            >
              {type === 'leadership' ? '[X] ' : '[ ] '}Executive Leadership
            </Link>
            <Link
              href="/process"
              className={`bpx-filter-tab ${type === 'process' ? 'is-active' : ''}`}
            >
              {type === 'process' ? '[X] ' : '[ ] '}7-Step Engineering Process
            </Link>
            <Link
              href="/trust-signals"
              className={`bpx-filter-tab ${type === 'trust-signals' ? 'is-active' : ''}`}
            >
              {type === 'trust-signals' ? '[X] ' : '[ ] '}Compliance &amp; SLAs
            </Link>
          </div>

          {type === 'leadership' && (
            <div className="space-y-12">
              <div className="max-w-3xl">
                <span className="destiny-pill mb-3">Executive Leadership</span>
                <h1 className="font-sans text-4xl sm:text-5xl font-extrabold text-[#212529] dark:text-white mb-4 leading-tight">
                  Senior Architects &amp; <span className="text-destiny-gradient">Engineering Leaders</span>
                </h1>
                <p className="text-base sm:text-lg text-[#706d6e] dark:text-slate-300 leading-relaxed">
                  Every enterprise engagement is led directly by principal systems architects with
                  proven track records in distributed cloud, AI, and SaaS.
                </p>
              </div>

              <div className="bpx-mx-grid grid-cols-1 md:grid-cols-3">
                {[
                  {
                    name: 'Ravi Kumar',
                    role: 'Chief Technology Architect',
                    bio: '12+ years designing multi-tenant SaaS, RAG pipelines, and high-throughput AWS/Kubernetes clusters.',
                    avatar: '/images/real/avatar-4.jpg',
                  },
                  {
                    name: 'Sandeep Sharma',
                    role: 'Lead Systems Architect',
                    bio: 'Specialist in distributed ERP, PostGIS logistics engines, and zero-downtime database migrations.',
                    avatar: '/images/real/avatar-6.jpg',
                  },
                  {
                    name: 'Priya Nair',
                    role: 'VP of Product & UX',
                    bio: 'Leads human-centered enterprise UX, accessibility compliance, and conversion-focused design systems.',
                    avatar: '/images/real/avatar-2.jpg',
                  },
                ].map((leader, idx) => (
                  <div key={leader.name} className="bpx-mx-cell items-center text-center p-8">
                    <span className="destiny-pill-blue mb-4">
                      {String(idx + 1).padStart(2, '0')} · PRINCIPAL
                    </span>
                    <img
                      src={leader.avatar}
                      alt={leader.name}
                      className="w-24 h-24 rounded-full object-cover mx-auto mb-5 border-2 border-[#e6ecf8] shadow-lg"
                    />
                    <h2 className="font-sans text-xl font-bold text-[#023098] dark:text-white">
                      {leader.name}
                    </h2>
                    <p className="font-poppins text-xs font-semibold text-[#0940bd] dark:text-[#93c5fd] mt-1 mb-3">
                      {leader.role}
                    </p>
                    <p className="text-sm text-[#706d6e] dark:text-slate-300 leading-relaxed">{leader.bio}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {type === 'process' && (
            <div className="space-y-12">
              <div className="max-w-3xl">
                <span className="destiny-pill mb-3">Engineering Methodology</span>
                <h1 className="font-sans text-4xl sm:text-5xl font-extrabold text-[#212529] dark:text-white mb-4 leading-tight">
                  Our Proven <span className="text-destiny-gradient">7-Step Software Process</span>
                </h1>
                <p className="text-base sm:text-lg text-[#706d6e] dark:text-slate-300 leading-relaxed">
                  Predictable agile execution from discovery blueprints to 24/7 production observability.
                </p>
              </div>

              <div className="bpx-mx-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {[
                  ['01', 'Discovery & Domain Audit', 'Requirement mapping, risk assessment, and ROI modeling.'],
                  ['02', 'System Architecture', 'Database schemas, API contracts, and cloud VPC topology.'],
                  ['03', 'UI/UX Prototyping', 'Interactive Figma design systems with accessibility validation.'],
                  ['04', 'Agile Sprint Engineering', 'Two-week sprints with CI/CD previews and code reviews.'],
                  ['05', 'Automated QA & Security', 'Unit, integration, load testing, and OWASP security gates.'],
                  ['06', 'Zero-Downtime Launch', 'Blue-green deployments on AWS, GCP, or Azure.'],
                  ['07', '24/7 SLA & Scaling', 'Real-time telemetry, backups, and continuous optimization.'],
                ].map(([num, title, desc]) => (
                  <div key={num} className="bpx-mx-cell">
                    <div>
                      <span className="font-sans text-2xl font-extrabold text-destiny-gradient block mb-3">{num}</span>
                      <h2 className="font-sans text-lg font-bold text-[#023098] dark:text-white mb-2">
                        {title}
                      </h2>
                      <p className="text-sm text-[#706d6e] dark:text-slate-300 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
                <div className="rounded-[25px] p-7 flex flex-col justify-center bg-gradient-to-br from-[#023098] via-[#0940bd] to-[#6b48dc] text-white shadow-xl">
                  <span className="font-poppins text-[11px] font-semibold uppercase tracking-wider text-white/85 mb-2">
                    READY TO SHIP
                  </span>
                  <h2 className="font-sans text-lg font-bold text-white mb-4">
                    Start Your Architecture Blueprint
                  </h2>
                  <Link href="/contact" className="bg-white text-[#023098] hover:bg-[#f7f4ff] rounded-full font-poppins font-semibold px-5 py-2.5 text-xs w-fit transition-colors">
                    Schedule Discovery Call
                  </Link>
                </div>
              </div>
            </div>
          )}

          {type === 'trust-signals' && (
            <div className="space-y-12">
              <div className="max-w-3xl">
                <span className="destiny-pill mb-3">Security &amp; Compliance</span>
                <h1 className="font-sans text-4xl sm:text-5xl font-extrabold text-[#212529] dark:text-white mb-4 leading-tight">
                  Enterprise <span className="text-destiny-gradient">Compliance &amp; SLA Trust</span>
                </h1>
                <p className="text-base sm:text-lg text-[#706d6e] dark:text-slate-300 leading-relaxed">
                  Built for regulated healthcare, fintech, and global enterprise workloads.
                </p>
              </div>

              <div className="bpx-mx-grid grid-cols-1 md:grid-cols-3">
                {[
                  ['99.9% Uptime SLA', 'Multi-AZ cloud failover, automated health checks, and 24/7 incident response.'],
                  ['HIPAA & GDPR Ready', 'AES-256 encryption at rest, TLS 1.3 in transit, RBAC, and immutable audit logs.'],
                  ['Full IP Ownership', '100% source code and intellectual property transfer upon milestone completion.'],
                ].map(([title, desc], idx) => (
                  <div key={title} className="bpx-mx-cell p-8">
                    <div>
                      <span className="destiny-pill-blue mb-3">
                        {String(idx + 1).padStart(2, '0')} · GUARANTEE
                      </span>
                      <h2 className="font-sans text-xl font-bold text-[#023098] dark:text-white mb-3">
                        {title}
                      </h2>
                      <p className="text-sm text-[#706d6e] dark:text-slate-300 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
