'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './ThemeToggle';

const serviceLinks = [
  { href: '/services/website-design-development', label: 'Website Design & Dev', icon: 'web' },
  { href: '/services/mobile-app-development', label: 'Mobile App Development', icon: 'mobile' },
  { href: '/services/erp-crm-solutions', label: 'ERP & CRM Solutions', icon: 'erp' },
  { href: '/services/saas-products', label: 'SaaS Products', icon: 'saas' },
  { href: '/services/ai-machine-learning-solutions', label: 'AI & Machine Learning', icon: 'ai' },
  { href: '/services/digital-marketing-services', label: 'Digital Marketing Services', icon: 'marketing' },
  { href: '/services/graphic-creative-services', label: 'Graphic & Creative Services', icon: 'design' },
  { href: '/services/cloud-devops-services', label: 'Cloud & DevOps Services', icon: 'cloud' },
  { href: '/services/cyber-security-services', label: 'Cyber Security Services', icon: 'security' },
  { href: '/services/web-hosting-services', label: 'Web Hosting Services', icon: 'hosting' },
] as const;

const solutionLinks = [
  { href: '/portfolio/institute-management', label: 'Institute Management System', icon: 'institute' },
  { href: '/portfolio/hospital-management', label: 'Hospital Management System', icon: 'hospital' },
  { href: '/portfolio/hotel-management', label: 'Hotel Management System', icon: 'hotel' },
  { href: '/portfolio/inventory-accounting', label: 'Inventory & Accounting Software', icon: 'inventory' },
  { href: '/portfolio/payroll-management', label: 'Payroll Management Software', icon: 'payroll' },
  { href: '/portfolio/mlm-solutions', label: 'MLM Software Solutions', icon: 'mlm' },
] as const;

const iconPaths: Record<string, React.ReactNode> = {
  web: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 000 18M12 3a14.5 14.5 0 010 18" />
    </>
  ),
  mobile: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2" />
      <path d="M11 18.5h2" />
    </>
  ),
  erp: (
    <>
      <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" />
      <path d="M4 12l8 4.5 8-4.5" />
      <path d="M4 16.5L12 21l8-4.5" />
    </>
  ),
  saas: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M8 21h8M12 18v3M8 10h8M8 13h5" />
    </>
  ),
  ai: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <path d="M10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" />
    </>
  ),
  marketing: (
    <>
      <path d="M3 17l6-6 4 4 7-7" />
      <path d="M15 8h5v5" />
    </>
  ),
  design: (
    <>
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="M2 2l7.586 7.586" />
    </>
  ),
  cloud: (
    <path d="M6.5 19h11a4.5 4.5 0 00.9-8.9A5.5 5.5 0 007.8 8.3 4 4 0 006.5 19z" />
  ),
  security: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
      <path d="M9.5 12l1.8 1.8 3.7-3.8" />
    </>
  ),
  hosting: (
    <>
      <rect x="3" y="4" width="18" height="6" rx="1.5" />
      <rect x="3" y="14" width="18" height="6" rx="1.5" />
      <path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" />
    </>
  ),
  institute: (
    <>
      <path d="M2 10l10-5 10 5-10 5-10-5z" />
      <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
      <path d="M22 10v6" />
    </>
  ),
  hospital: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  hotel: (
    <>
      <path d="M4 21V5a2 2 0 012-2h12a2 2 0 012 2v16" />
      <path d="M9 21v-4h6v4M8 7h2M14 7h2M8 11h2M14 11h2M2 21h20" />
    </>
  ),
  inventory: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 7h6M9 11h6M9 15h4" />
    </>
  ),
  payroll: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M7 12h.01M17 12h.01" />
    </>
  ),
  mlm: (
    <>
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M12 7.5V12m0 0l-5 4m5-4l5 4" />
    </>
  ),
};

function DropdownIcon({
  name,
  variant = 'service',
}: {
  name: string;
  variant?: 'service' | 'solution';
}) {
  const colorClass =
    variant === 'service'
      ? 'bg-[#e6ecf8] dark:bg-[#0940bd]/25 text-[#0940bd] dark:text-[#93c5fd]'
      : 'bg-[#f7f4ff] dark:bg-[#a44cee]/20 text-[#a44cee] dark:text-[#d8b4fe]';

  return (
    <span
      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/item:scale-105 ${colorClass}`}
      aria-hidden="true"
    >
      <svg
        className="w-4 h-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {iconPaths[name]}
      </svg>
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setSolutionsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min((window.scrollY / total) * 100, 100) : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname?.startsWith(path) ?? false;
  };

  const navLinkClass = (active: boolean) =>
    `relative px-2.5 py-2 text-[15px] font-medium transition-colors duration-200 ${
      active
        ? 'text-[#023098] dark:text-[#93c5fd] font-semibold'
        : 'text-[#4b5563] dark:text-slate-200 hover:text-[#023098] dark:hover:text-[#93c5fd]'
    }`;

  return (
    <>
      {/* <div
        className="w-full py-2.5 px-4 bg-[#023098] bg-cover bg-center text-white text-center"
        style={{ backgroundImage: "url('/images/destiny/header_top.png')" }}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-[13px] sm:text-[14px] font-poppins">
          <span className="inline-flex items-center justify-center bg-white text-black font-normal px-4 py-1 rounded-[10.25px] text-[13px] leading-tight shadow-sm">
            Special
          </span>
          <span className="text-[#c5d6f7]">
            Enterprise <strong className="text-white font-semibold">Custom Software &amp; AI</strong> for Your Business
          </span>
          <Link
            href="/contact"
            className="text-white underline underline-offset-4 hover:text-[#dbeafe] font-medium transition-colors"
          >
            Request Callback
          </Link>
        </div>
      </div> */}

      {/* Main Sticky Navigation matching Destiny IT Services header */}
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#070d1b]/95 backdrop-blur-md border-b-2 border-[#DCDCDC] dark:border-white/10 transition-colors duration-300">
        <div className="h-[2px] w-full bg-transparent">
          <div
            className="h-full bg-gradient-to-r from-[#023098] via-[#a44cee] to-[#ff847f] transition-all duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[74px] sm:h-[82px] gap-4">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex items-center group shrink-0"
              aria-label="PROFUTURE Technologies Home"
            >
              <span className="inline-flex items-center transition-transform duration-200 group-hover:scale-[1.02]">
                <img
                  src="/images/logo.png"
                  alt="Profuture Technologies Logo"
                  className="block dark:hidden h-10 sm:h-12 w-auto object-contain"
                  style={{ height: "100px", width: "150px" }}
                />
                <img
                  src="/images/logo-dark.png"
                  alt="Profuture Technologies Logo"
                  className="hidden dark:block h-10 sm:h-12 w-auto object-contain"
                  style={{ height: "100px", width: "150px" }}
                />
              </span>
            </Link>

            {/* Desktop Center Navigation */}
            <nav className="hidden lg:flex items-center gap-4" aria-label="Primary Navigation">
              <Link href="/" className={navLinkClass(isActive('/'))}>
                Home
              </Link>
              <Link href="/about" className={navLinkClass(isActive('/about'))}>
                About Us
              </Link>

              {/* Services Dropdown */}
              <div className="relative group">
                <Link
                  href="/services"
                  className={`flex items-center gap-1 focus:outline-none ${navLinkClass(isActive('/services'))}`}
                >
                  <span>Services</span>
                  <svg
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>

                <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50">
                  <div className="destiny-dropdown w-[540px] p-5">
                    <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-[#eaecf0] dark:border-white/10">
                      <span className="destiny-pill">All Services</span>
                      <Link
                        href="/services"
                        className="font-poppins text-xs font-semibold text-[#0940bd] dark:text-[#93c5fd] hover:underline"
                      >
                        Explore All &rarr;
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {serviceLinks.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group/item flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-semibold text-[#212529] dark:text-slate-200 hover:bg-[#f7f4ff] dark:hover:bg-[#0940bd]/20 hover:text-[#023098] dark:hover:text-[#93c5fd] transition-colors"
                        >
                          <DropdownIcon name={item.icon} variant="service" />
                          <span>{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Solutions Dropdown */}
              <div className="relative group">
                <Link
                  href="/portfolio"
                  className={`flex items-center gap-1 focus:outline-none ${navLinkClass(isActive('/portfolio'))}`}
                >
                  <span>Solutions</span>
                  <svg
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>

                <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50">
                  <div className="destiny-dropdown w-[480px] p-5">
                    <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-[#eaecf0] dark:border-white/10">
                      <span className="destiny-pill-blue">Enterprise Solutions</span>
                      <Link
                        href="/portfolio"
                        className="font-poppins text-xs font-semibold text-[#0940bd] dark:text-[#93c5fd] hover:underline"
                      >
                        View Solutions &rarr;
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {solutionLinks.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group/item flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-semibold text-[#212529] dark:text-slate-200 hover:bg-[#e6ecf8] dark:hover:bg-[#0940bd]/20 hover:text-[#023098] dark:hover:text-[#93c5fd] transition-colors"
                        >
                          <DropdownIcon name={item.icon} variant="solution" />
                          <span>{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <Link href="/portfolio" className={navLinkClass(isActive('/portfolio'))}>
                Portfolio
              </Link>
              <Link href="/internship" className={navLinkClass(isActive('/internship'))}>
                Internship
              </Link>
              <Link href="/contact" className={navLinkClass(isActive('/contact'))}>
                Contact
              </Link>
            </nav>

            {/* Right Controls */}
            <div className="hidden lg:flex items-center gap-3.5 shrink-0">
              <ThemeToggle compact />
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-[#023098] hover:bg-[#0940bd] text-white font-poppins text-[14px] font-medium rounded-[1.2rem] px-5 py-2.5 transition-colors shadow-sm"
              >
                Get Free Quote
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2.5">
              <ThemeToggle compact />
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle mobile menu"
                className="w-10 h-10 rounded-lg border border-[#DCDCDC] dark:border-white/15 bg-white dark:bg-[#0d1629] text-[#212529] dark:text-white flex items-center justify-center"
              >
                {mobileOpen ? (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#eaecf0] dark:border-white/10 bg-white dark:bg-[#070d1b] px-4 py-5 space-y-2 max-h-[80vh] overflow-y-auto shadow-xl">
            <Link href="/" className={`block rounded-xl px-4 py-2.5 ${navLinkClass(isActive('/'))}`}>
              Home
            </Link>
            <Link href="/about" className={`block rounded-xl px-4 py-2.5 ${navLinkClass(isActive('/about'))}`}>
              About Us
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-[15px] font-medium text-[#212529] dark:text-slate-200 hover:bg-[#f7f4ff] dark:hover:bg-white/5"
              >
                <span>Services</span>
                <svg className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {servicesOpen && (
                <div className="pl-4 pr-2 py-1 space-y-1">
                  <Link href="/services" className="block px-3 py-1.5 text-sm font-semibold text-[#023098] dark:text-[#93c5fd]">
                    All Services
                  </Link>
                  {serviceLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-3 py-1.5 text-sm text-[#706d6e] dark:text-slate-300 hover:text-[#023098]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setSolutionsOpen((v) => !v)}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-[15px] font-medium text-[#212529] dark:text-slate-200 hover:bg-[#f7f4ff] dark:hover:bg-white/5"
              >
                <span>Solutions</span>
                <svg className={`w-4 h-4 transition-transform ${solutionsOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {solutionsOpen && (
                <div className="pl-4 pr-2 py-1 space-y-1">
                  {solutionLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-3 py-1.5 text-sm text-[#706d6e] dark:text-slate-300 hover:text-[#023098]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/portfolio" className={`block rounded-xl px-4 py-2.5 ${navLinkClass(isActive('/portfolio'))}`}>
              Portfolio
            </Link>
            <Link href="/internship" className={`block rounded-xl px-4 py-2.5 ${navLinkClass(isActive('/internship'))}`}>
              Internship
            </Link>
            <Link href="/blog" className={`block rounded-xl px-4 py-2.5 ${navLinkClass(isActive('/blog'))}`}>
              Blog
            </Link>
            <Link href="/contact" className={`block rounded-xl px-4 py-2.5 ${navLinkClass(isActive('/contact'))}`}>
              Contact
            </Link>

            <div className="pt-3">
              <Link href="/contact" className="destiny-btn-primary w-full py-3 text-sm">
                <span>Get Free Quote</span>
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
