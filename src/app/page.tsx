import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { services } from '@/data/services';
import { projects } from '@/data/projects';
import { StatsCounter } from '@/components/StatsCounter';
import { TestimonialSlider } from '@/components/TestimonialSlider';
import { ContactForm } from '@/components/ContactForm';
import { JsonLd } from '@/components/JsonLd';
import { HomeServicesTabs } from '@/components/HomeServicesTabs';

export const metadata: Metadata = {
  title: 'Profuture Technologies | Global Custom Software, AI, SaaS & Cloud Engineering',
  description:
    'Enterprise custom web engineering, SaaS architectures, ERP/CRM systems, and autonomous AI agents engineered cleanly for international enterprises across India, USA, UK, UAE, and APAC.',
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/',
      'en-GB': '/',
      'en-IN': '/',
      'en-AE': '/',
      'en-SG': '/',
      'x-default': '/',
    },
  },
  openGraph: {
    type: 'website',
    images: [{ url: '/images/hero-enterprise.jpg', width: 1200, height: 675, alt: 'Profuture Technologies Engineering' }],
  },
};

const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What enterprise software services does Profuture Technologies offer?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Profuture Technologies provides custom web development, Next.js/SaaS engineering, mobile apps, enterprise ERP/CRM systems, generative AI agents, cloud DevOps, and cyber security globally.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Profuture Technologies offer industrial training and internships?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, we offer structured 45, 60, 90, and 180-day online and hybrid internships working on live Next.js, AI/ML, Cloud, and Mobile engineering tracks.',
      },
    },
  ],
};

const stats = [
  { target: 250, suffix: '+', label: 'Enterprise Projects Delivered' },
  { target: 98, suffix: '%', label: 'Client Retention Rate' },
  { target: 15, suffix: '+', label: 'Countries Served Globally' },
  { target: 50, suffix: '+', label: 'Senior Engineers & Architects' },
];

const testimonials = [
  {
    quote:
      'Profuture Technologies transformed our multi-campus academic and fee reconciliation into a seamless sub-second cloud ERP.',
    author: 'Dr. Ankit Verma',
    role: 'Director, Global EduGroup',
    avatar: '/images/real/avatar-1.jpg',
  },
  {
    quote:
      'Their autonomous AI document verification agents reduced manual claim auditing by 75% within 6 weeks of production rollout.',
    author: 'Emily Carter',
    role: 'VP of Operations, FinScale US',
    avatar: '/images/real/avatar-2.jpg',
  },
  {
    quote:
      'Zero-downtime SaaS architecture, transparent agile sprints, and outstanding technical ownership across our entire logistics suite.',
    author: 'Carlos Mendoza',
    role: 'Founder, LogiTrack EU',
    avatar: '/images/real/avatar-3.jpg',
  },
];

const techLogos = [
  { src: '/images/destiny/tech-bootstrap.svg', name: 'Bootstrap' },
  { src: '/images/destiny/tech-node.svg', name: 'Node.js' },
  { src: '/images/destiny/tech-figma.svg', name: 'Figma' },
  { src: '/images/destiny/tech-flutter.svg', name: 'Flutter' },
  { src: '/images/destiny/tech-scss.svg', name: 'Sass' },
  { src: '/images/destiny/tech-slack.svg', name: 'Slack' },
  { src: '/images/destiny/tech-react.svg', name: 'React' },
];

export default function HomePage() {
  return (
    <main className="bg-white dark:bg-[#070d1b]">
      <JsonLd data={homeFaqSchema} />

      {/* =================================================================
           1. 2-COLUMN HERO SECTION (Exact Destiny IT Services Composition)
         ================================================================= */}
      <section className="relative pt-10 sm:pt-16 pb-14 lg:pb-20 overflow-hidden bg-white dark:bg-[#070d1b]">
        {/* Destiny slow rotating ambient bubble overlay */}
        <img
          src="/images/destiny/hero-bubble.png"
          alt=""
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-80 animate-spin-very-slow dark:opacity-20"
        />

        {/* Subtle ambient red/purple/lavender accents matching reference */}
        <span className="pointer-events-none hidden sm:block absolute left-0 top-1/3 w-3 h-6 rounded-r-full bg-[#ff847f]/75" />
        <span className="pointer-events-none hidden sm:block absolute left-[42%] top-[58%] w-2 h-2 rounded-full bg-[#ff847f]" />
        <span className="pointer-events-none hidden sm:block absolute left-[35%] top-[68%] w-16 h-6 rounded-full bg-[#a44cee]/55 blur-md" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 text-left space-y-5">
              <div className="destiny-pill">
                <span className="w-2 h-2 rounded-full bg-[#a44cee] animate-ping" />
                <span>Enterprise AI, SaaS &amp; Custom Software Engineering</span>
              </div>

              <h1 className="font-sans text-4xl sm:text-5xl lg:text-[56px] font-normal tracking-[-0.02em] leading-[1.15] text-destiny-gradient">
                Transforming Ideas Into Scalable Digital Solutions
              </h1>

              <h2 className="font-sans text-2xl sm:text-[32px] font-normal text-[#212529] dark:text-white leading-snug">
                Profuture Technologies
              </h2>

              <p className="text-[15.5px] sm:text-[16px] text-[#9c9494] dark:text-slate-300 leading-relaxed max-w-xl">
                Profuture Technologies partners with ambitious startups and global enterprises to
                architect high-performance web platforms, mobile apps, ERP/CRM suites, and
                production-grade Generative AI systems.
              </p>

              <p className="text-[15px] sm:text-[16px] text-[#212529] dark:text-slate-200 font-normal">
                <span className="text-[#80cc28] font-medium">Trusted</span> 99.9% Uptime SLA &bull;
                ISO-Aligned Security &bull; 24/7 Global Support
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 rounded-[818px] bg-[#023098] hover:bg-[#0940bd] text-white font-poppins text-[13px] font-medium px-7 py-3.5 shadow-sm transition-all"
                >
                  <img src="/images/destiny/whatsapp-icon.svg" alt="" className="w-4 h-4" />
                  <span>| Start Your Project</span>
                </Link>

                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 text-[#0940bd] dark:text-[#93c5fd] hover:text-[#023098] font-poppins text-[14px] font-medium transition-colors"
                >
                  <img src="/images/destiny/phone-icon.svg" alt="" className="w-4 h-4" />
                  <span>| Explore Case Studies</span>
                </Link>
              </div>
            </div>

            {/* Right Illustration Column matching Destiny Hero + Floating Profuture Stat Badges */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div className="relative w-full max-w-[560px]">
                <img
                  src="/images/destiny/hero-image.svg"
                  alt="Profuture Technologies Software Engineering Team"
                  className="w-full h-auto"
                />

                {/* Overlay Top-Right Floating Metric Badge with Profuture's verified stats */}
                <div className="hidden sm:flex flex-col justify-center bg-white dark:bg-[#0d1629] border border-[#eaecf0] dark:border-white/15 rounded-xl shadow-[0_8px_24px_rgba(12,41,104,0.12)] px-4 py-2.5 absolute top-[8%] right-[2%] min-w-[165px]">
                  <span className="font-sans text-xs font-semibold text-[#212529] dark:text-white">
                    Enterprise Projects
                  </span>
                  <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-[#8e94a7]">
                    <span className="text-[#ffb700]">&#9733;</span>
                    <span className="font-semibold text-[#212529] dark:text-slate-200">5.0</span>
                    <span>(250+ Delivered)</span>
                  </div>
                </div>

                {/* Overlay Bottom-Left Floating Metric Badge with Profuture's verified stats */}
                <div className="hidden sm:flex flex-col justify-center bg-white dark:bg-[#0d1629] border border-[#eaecf0] dark:border-white/15 rounded-xl shadow-[0_8px_24px_rgba(12,41,104,0.12)] px-4 py-2.5 absolute bottom-[7%] left-[2%] min-w-[175px]">
                  <span className="font-sans text-xs font-semibold text-[#212529] dark:text-white">
                    98% Client Retention
                  </span>
                  <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-[#8e94a7]">
                    <span className="text-[#ffb700]">&#9733;</span>
                    <span className="font-semibold text-[#212529] dark:text-slate-200">4.9/5</span>
                    <span>(15+ Countries)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
           2. OUR TECHNOLOGY STACK MARQUEE (Exact Destiny Carousel)
         ================================================================= */}
      <section className="py-8 bg-white dark:bg-[#070d1b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-sans text-[16px] font-normal text-[#667085] dark:text-slate-400 mb-6">
            Our Technology Stack
          </p>
          <div className="relative overflow-hidden py-2">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-white dark:from-[#070d1b] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-white dark:from-[#070d1b] to-transparent z-10" />

            <div className="animate-destiny-marquee items-center gap-14 sm:gap-20">
              {[...techLogos, ...techLogos].map((item, idx) => (
                <div key={`${item.name}-${idx}`} className="flex items-center justify-center shrink-0 px-2">
                  <img
                    src={item.src}
                    alt={item.name}
                    className="h-9 sm:h-11 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
           3. TABBED SERVICES & SOLUTIONS GRID (Exact Destiny Tabs & Cards)
         ================================================================= */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#070d1b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <HomeServicesTabs services={services} projects={projects} />
        </div>
      </section>

      {/* =================================================================
           4. STUDIO & INTERNSHIP SHOWCASE (Exact Destiny 2-Col Split + Swirl)
         ================================================================= */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#070d1b] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-5 text-left">
              <span className="destiny-pill-blue">Industrial Training &amp; Internship</span>

              <h2 className="font-sans text-3xl sm:text-[41px] font-normal leading-tight text-destiny-gradient">
                Industrial Training &amp; Live Production Engineering
              </h2>

              <p className="text-[16px] sm:text-[17.5px] text-[#8e94a7] dark:text-slate-300 leading-[1.7]">
                Work alongside our <strong className="text-black dark:text-white font-semibold">50+ Senior Engineers &amp; Architects</strong> on live multi-region client systems across structured <strong className="text-black dark:text-white font-semibold">45 / 60 / 90 / 180-day cohorts</strong>.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {['React', 'Next.js', 'Node.js', 'AWS', 'AI / ML', 'TypeScript'].map((tech) => (
                  <span key={tech} className="destiny-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <h3 className="font-sans text-xl sm:text-[25px] font-normal text-[#706d6e] dark:text-slate-200 leading-snug pt-1">
                Backed by our <span className="text-[#2853e9] dark:text-[#93c5fd] font-medium">Global Delivery Desk</span> &amp; 99.9% production engineering standards.
              </h3>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/internship"
                  className="inline-flex items-center gap-3 rounded-full bg-[#f4f2fb] dark:bg-white/10 hover:bg-[#e6ecf8] pl-2.5 pr-6 py-2 transition-colors group"
                >
                  <img src="/images/destiny/chrome-icon.svg" alt="" className="w-10 h-10" />
                  <span className="font-poppins text-sm font-medium text-[#212529] dark:text-white">
                    Explore Internships &rarr;
                  </span>
                </Link>
                <Link
                  href="/internship"
                  className="font-poppins text-sm font-semibold text-[#0940bd] dark:text-[#93c5fd] hover:underline"
                >
                  Apply Now
                </Link>
              </div>
            </div>

            {/* Right Illustration + Frosted Tilted Cards (Matching Destiny AboutCompany) */}
            <div className="lg:col-span-6 relative flex items-center justify-center py-6">
              <div className="relative w-full max-w-[460px] flex items-center justify-center">
                <img
                  src="/images/destiny/about-bubble.svg"
                  alt=""
                  className="w-full h-auto animate-spin-very-slow pointer-events-none select-none opacity-85 dark:opacity-30"
                />
                <img
                  src="/images/destiny/about-person.svg"
                  alt="Profuture Technologies Delivery Lead"
                  className="absolute inset-0 m-auto h-[84%] w-auto object-contain z-10"
                />

                {/* Top Tilted Frosted Card showing Real Studio Photo */}
                <div className="absolute top-[10%] left-0 sm:-left-4 z-20 rotate-[10deg] bg-white/75 dark:bg-[#0d1629]/85 backdrop-blur-md border border-[#eaecf0] dark:border-white/15 rounded-2xl shadow-lg p-3 flex items-center gap-3 max-w-[260px]">
                  <img
                    src="/images/hero-enterprise.jpg"
                    alt="Profuture Engineering Desk"
                    className="w-14 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <p className="font-sans text-xs font-bold text-[#ff5a4f]">GLOBAL DELIVERY DESK</p>
                    <p className="text-[11px] text-[#706d6e] dark:text-slate-300">
                      99.9% SLA Production Stack
                    </p>
                  </div>
                </div>

                {/* Bottom Tilted Frosted Card */}
                <div className="hidden sm:flex absolute bottom-[8%] right-0 z-20 -rotate-[6deg] bg-white/80 dark:bg-[#0d1629]/85 backdrop-blur-md border border-[#eaecf0] dark:border-white/15 rounded-2xl shadow-lg px-4 py-3 items-center gap-3 max-w-[275px]">
                  <span className="w-9 h-9 rounded-xl bg-[#e6ecf8] text-[#16a34a] flex items-center justify-center font-bold text-sm shrink-0">
                    &#10003;
                  </span>
                  <div>
                    <p className="font-sans text-xs font-bold text-[#16a34a]">45 / 60 / 90 / 180-DAY TRACKS</p>
                    <p className="text-[11px] text-[#706d6e] dark:text-slate-300">
                      Live Next.js, AI &amp; Cloud Internships
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
           5. WAVE DIVIDER + LOVED/TRUSTED BY LEADERS SECTION (#f0eff5)
         ================================================================= */}
      <div>
        <img
          src="/images/destiny/wave-divider.svg"
          alt=""
          className="w-full h-4 sm:h-6 object-cover block -mb-px dark:opacity-20"
        />
        <section className="py-16 lg:py-24 bg-[#f0eff5] dark:bg-[#0a1224]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <TestimonialSlider testimonials={testimonials} />
          </div>
        </section>
      </div>

      {/* =================================================================
           6. WHY CHOOSE US + INTERACTIVE COST ESTIMATORS
         ================================================================= */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#070d1b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <h2 className="font-sans text-3xl sm:text-[37.66px] font-normal text-[#212529] dark:text-white">
              Why Choose Us
            </h2>
            <p className="text-[16px] sm:text-[17.5px] text-[#9c9494] dark:text-slate-400">
              Engineering tools &amp; transparent scoping across Web, ERP, and Generative AI.
            </p>
          </div>

          {/* Destiny 4-Column Line-Art Advantages Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center space-y-3 px-2">
              <img src="/images/destiny/why-innovation.svg" alt="" className="w-16 h-16 mx-auto" />
              <h3 className="font-sans text-[18.47px] font-medium text-[#706d6e] dark:text-white">
                Sub-Second Speed
              </h3>
              <p className="text-[15.5px] text-[#8e94a7] dark:text-slate-400 leading-relaxed">
                Next.js server-rendered architectures engineered for Core Web Vitals and scale.
              </p>
            </div>
            <div className="text-center space-y-3 px-2">
              <img src="/images/destiny/why-expertise.svg" alt="" className="w-16 h-16 mx-auto" />
              <h3 className="font-sans text-[18.47px] font-medium text-[#706d6e] dark:text-white">
                Senior Architects
              </h3>
              <p className="text-[15.5px] text-[#8e94a7] dark:text-slate-400 leading-relaxed">
                50+ domain specialists delivering production ERP, SaaS, and RAG AI systems.
              </p>
            </div>
            <div className="text-center space-y-3 px-2">
              <img src="/images/destiny/why-reliability.svg" alt="" className="w-16 h-16 mx-auto" />
              <h3 className="font-sans text-[18.47px] font-medium text-[#706d6e] dark:text-white">
                99.9% Uptime SLA
              </h3>
              <p className="text-[15.5px] text-[#8e94a7] dark:text-slate-400 leading-relaxed">
                ISO-aligned cloud hardening, CI/CD pipelines, and 24/7 infrastructure telemetry.
              </p>
            </div>
            <div className="text-center space-y-3 px-2">
              <img src="/images/destiny/why-client.svg" alt="" className="w-16 h-16 mx-auto" />
              <h3 className="font-sans text-[18.47px] font-medium text-[#706d6e] dark:text-white">
                Transparent Scoping
              </h3>
              <p className="text-[15.5px] text-[#8e94a7] dark:text-slate-400 leading-relaxed">
                Interactive investment calculators and milestone-driven sprint visibility.
              </p>
            </div>
          </div>

          {/* Preserved 3 Interactive Calculators in Destiny Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/tools/software-cost-calculator" className="destiny-card p-7 group">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="destiny-pill">01 &bull; INTERACTIVE ESTIMATOR</span>
                  <span className="text-[#8e94a7] group-hover:text-[#0940bd] transition-colors">&#8599;</span>
                </div>
                <h3 className="text-lg font-bold text-[#023098] dark:text-white group-hover:text-[#0940bd]">
                  Software Cost Calculator
                </h3>
                <p className="text-sm text-[#706d6e] dark:text-slate-400">
                  Estimate budget &amp; timeline for your custom web or mobile app.
                </p>
              </div>
            </Link>

            <Link href="/tools/erp-cost-calculator" className="destiny-card p-7 group">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="destiny-pill-blue">02 &bull; ENTERPRISE ROI</span>
                  <span className="text-[#8e94a7] group-hover:text-[#0940bd] transition-colors">&#8599;</span>
                </div>
                <h3 className="text-lg font-bold text-[#023098] dark:text-white group-hover:text-[#0940bd]">
                  ERP Cost &amp; ROI Estimator
                </h3>
                <p className="text-sm text-[#706d6e] dark:text-slate-400">
                  Calculate custom ERP implementation scope by team size &amp; modules.
                </p>
              </div>
            </Link>

            <Link href="/tools/ai-cost-calculator" className="destiny-card p-7 group">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="destiny-pill">03 &bull; GENERATIVE AI</span>
                  <span className="text-[#8e94a7] group-hover:text-[#a44cee] transition-colors">&#8599;</span>
                </div>
                <h3 className="text-lg font-bold text-[#023098] dark:text-white group-hover:text-[#0940bd]">
                  AI &amp; Agent Cost Estimator
                </h3>
                <p className="text-sm text-[#706d6e] dark:text-slate-400">
                  Scope RAG pipelines, LLM fine-tuning, and autonomous AI agents.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* =================================================================
           7. TOTAL PROJECT METRICS (Exact Destiny Concentric Dashed Rings)
         ================================================================= */}
      <StatsCounter stats={stats} />
      <img
        src="/images/destiny/wave-divider.svg"
        alt=""
        className="w-full h-4 sm:h-6 object-cover block rotate-180 dark:opacity-20"
      />

      {/* =================================================================
           8. DIRECT CONSULTATION CONTACT CARD
         ================================================================= */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#070d1b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="destiny-card destiny-lavender-band p-7 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
              <div className="lg:col-span-5 space-y-5 text-left">
                <span className="destiny-pill">GET IN TOUCH</span>
                <h2 className="font-sans text-3xl sm:text-4xl font-normal text-[#212529] dark:text-white tracking-tight">
                  Ready to Build Your Next{' '}
                  <span className="text-destiny-gradient font-semibold">Digital Product?</span>
                </h2>
                <p className="text-[#706d6e] dark:text-slate-300 leading-relaxed">
                  Schedule a free 30-minute architecture consultation with our senior technical team.
                  We respond within 4 business hours.
                </p>
                <div className="space-y-2.5 pt-3 text-sm font-medium text-[#212529] dark:text-slate-200 border-t border-[#d3d3d3] dark:border-white/15">
                  <p>Email: info@profuturetechnologies.in</p>
                  <p>Phone: +91 62000 86078</p>
                  <p>HQ: Sector 62, Noida, UP - 201301</p>
                </div>
              </div>
              <div className="lg:col-span-7 destiny-card p-6 sm:p-8 text-left">
                <ContactForm variant="compact" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
