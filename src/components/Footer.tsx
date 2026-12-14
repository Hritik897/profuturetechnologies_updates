import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-[#070d1b] text-[#706d6e] dark:text-slate-300 pt-20 pb-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Community & Social Strip matching Destiny IT Services */}
        <div className="text-center mb-10">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-[6px] bg-[#f7f4ff] dark:bg-[#5842bc]/20 text-[#5842bc] dark:text-[#c4b5fd] font-poppins text-[13px] font-medium px-4 py-2 mb-4"
          >
            Profuture Community
          </Link>
          <h2 className="font-sans text-2xl sm:text-[32px] font-normal leading-snug text-destiny-gradient">
            Join US on social media platform
          </h2>
        </div>

        {/* Exact Destiny Bordered 3-Column Social Box */}
        <div className="rounded-[25px] border border-[#d3d3d3] dark:border-white/15 bg-white dark:bg-[#0d1629] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#d3d3d3] dark:divide-white/15 mb-16">
          <a
            href="https://www.facebook.com/profuturetechnologies"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-4 px-6 py-7 hover:bg-[#f7f4ff]/50 dark:hover:bg-white/5 transition-colors first:rounded-t-[25px] md:first:rounded-l-[25px] md:first:rounded-tr-none"
          >
            <span className="w-10 h-10 rounded-xl bg-[#e6ecf8] text-[#0940bd] flex items-center justify-center shrink-0">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
              </svg>
            </span>
            <div className="text-left">
              <div className="font-sans text-lg font-medium text-[#706d6e] dark:text-white">Facebook</div>
              <div className="text-xs text-[#8e94a7]">Open Source &amp; social media site</div>
            </div>
          </a>

          <a
            href="https://www.instagram.com/profuturetechnologies"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-4 px-6 py-7 hover:bg-[#f7f4ff]/50 dark:hover:bg-white/5 transition-colors"
          >
            <span className="w-10 h-10 rounded-xl bg-[#f7f4ff] text-[#0d6efd] flex items-center justify-center shrink-0">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </span>
            <div className="text-left">
              <div className="font-sans text-lg font-medium text-[#706d6e] dark:text-white">Instagram</div>
              <div className="text-xs text-[#8e94a7]">Latest News &amp; Update</div>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/company/profuturetechnologies"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-4 px-6 py-7 hover:bg-[#f7f4ff]/50 dark:hover:bg-white/5 transition-colors last:rounded-b-[25px] md:last:rounded-r-[25px] md:last:rounded-bl-none"
          >
            <img src="/images/destiny/footer-linkedin.svg" alt="" className="w-10 h-10 shrink-0" />
            <div className="text-left">
              <div className="font-sans text-lg font-medium text-[#706d6e] dark:text-white">LinkedIn</div>
              <div className="text-xs text-[#8e94a7]">Channel for community</div>
            </div>
          </a>
        </div>

        {/* Centered Destiny Pre-Footer CTA */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-sans text-2xl sm:text-[32px] font-normal text-destiny-gradient mb-3">
            Ready to Build Your Next Digital Product?
          </h2>
          <p className="text-sm sm:text-base text-[#706d6e] dark:text-slate-400 mb-7">
            We build innovative digital solutions that help businesses grow and succeed in the digital world.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[25px] bg-[#023098] hover:bg-[#0940bd] text-white font-poppins text-sm font-medium px-8 py-3 transition-colors shadow-sm"
            >
              Get Free Quote
            </Link>
            <a
              href="tel:+916200086078"
              className="inline-flex items-center justify-center rounded-[25px] border border-[#023098] text-[#212529] dark:text-white hover:bg-[#f7f4ff] dark:hover:bg-white/10 font-poppins text-sm font-medium px-8 py-3 transition-colors"
            >
              Call Us: +91 62000 86078
            </a>
          </div>
        </div>

        {/* Full Profuture Link Directory (Preserving all existing footer routes & addresses) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 py-10 border-t border-[#eaecf0] dark:border-white/10 text-sm">
          <div className="lg:col-span-3 space-y-3">
            <Link href="/" className="inline-flex items-center" aria-label="PROFUTURE Technologies Home">
              <span className="inline-flex items-center">
                <img
                  src="/images/logo.png"
                  alt="Profuture Technologies Logo"
                  className="block dark:hidden h-12 w-auto object-contain"
                  style={{ height: "100px", width: "150px" }}
                />
                <img
                  src="/images/logo-dark.png"
                  alt="Profuture Technologies Logo"
                  className="hidden dark:block h-12 w-auto object-contain"
                  style={{ height: "100px", width: "150px" }}
                />
              </span>
            </Link>
            <p className="text-xs text-[#8e94a7] leading-relaxed">
              Rasoolpur Nawada, Industrial Area, Sector 62, Noida, UP - 201301
            </p>
            <p className="text-xs text-[#706d6e] dark:text-slate-300">
              <strong className="text-[#212529] dark:text-white">Offices:</strong> Noida, Hisar, Patna, Indore
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-sans font-semibold text-[#212529] dark:text-white mb-3">Company</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li><Link href="/about" className="hover:text-[#023098]">About Us</Link></li>
              <li><Link href="/internship" className="hover:text-[#023098]">Careers &amp; Internship</Link></li>
              <li><Link href="/leadership" className="hover:text-[#023098]">Leadership</Link></li>
              <li><Link href="/process" className="hover:text-[#023098]">7-Step Process</Link></li>
              <li><Link href="/blog" className="hover:text-[#023098]">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-[#023098]">Contact Us</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="font-sans font-semibold text-[#212529] dark:text-white mb-3">
              <Link href="/services" className="hover:text-[#023098]">Services</Link>
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium">
              <Link href="/services/website-design-development" className="hover:text-[#023098]">Website Design &amp; Dev</Link>
              <Link href="/services/cloud-devops-services" className="hover:text-[#023098]">Cloud &amp; DevOps</Link>
              <Link href="/services/mobile-app-development" className="hover:text-[#023098]">Mobile App Dev</Link>
              <Link href="/services/cyber-security-services" className="hover:text-[#023098]">Cyber Security</Link>
              <Link href="/services/erp-crm-solutions" className="hover:text-[#023098]">ERP &amp; CRM Solutions</Link>
              <Link href="/services/digital-marketing-services" className="hover:text-[#023098]">Digital Marketing</Link>
              <Link href="/services/saas-products" className="hover:text-[#023098]">SaaS Products</Link>
              <Link href="/services/graphic-creative-services" className="hover:text-[#023098]">Graphic &amp; Creative</Link>
              <Link href="/services/ai-machine-learning-solutions" className="hover:text-[#023098]">AI &amp; Machine Learning</Link>
              <Link href="/services/web-hosting-services" className="hover:text-[#023098]">Web Hosting Services</Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-sans font-semibold text-[#212529] dark:text-white mb-3">
              <Link href="/portfolio" className="hover:text-[#023098]">Solutions &amp; Reach</Link>
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li><Link href="/portfolio/institute-management" className="hover:text-[#023098]">Institute Management System</Link></li>
              <li><Link href="/portfolio/hospital-management" className="hover:text-[#023098]">Hospital Management System</Link></li>
              <li><Link href="/portfolio/hotel-management" className="hover:text-[#023098]">Hotel Management System</Link></li>
              <li><Link href="/portfolio/inventory-accounting" className="hover:text-[#023098]">Inventory Software</Link></li>
              <li><Link href="/portfolio/payroll-management" className="hover:text-[#023098]">Payroll Software</Link></li>
              <li><Link href="/portfolio/mlm-solutions" className="hover:text-[#023098]">MLM Software</Link></li>
              <li className="pt-1">
                <a href="mailto:info@profuturetechnologies.in" className="text-[#0940bd] hover:underline break-all">
                  info@profuturetechnologies.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 border-t border-[#eaecf0] dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] font-sans text-[#706d6e] dark:text-slate-400">
          <p>
            &copy; 2026 <Link href="/" className="text-[#0940bd] font-medium">PROFUTURE TECHNOLOGIES</Link>. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link href="/trust-signals" className="hover:text-[#023098]">Privacy &amp; Security</Link>
            <span className="text-[#d3d3d3]">|</span>
            <Link href="/tools/software-cost-calculator" className="hover:text-[#023098]">Cost Estimator</Link>
            <span className="text-[#d3d3d3]">|</span>
            <a href="https://twitter.com/ProfutureTech" target="_blank" rel="noopener noreferrer" className="hover:text-[#023098]">Twitter</a>
            <span className="text-[#d3d3d3]">|</span>
            <a href="#" className="hover:text-[#023098]">Back to top &uarr;</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
