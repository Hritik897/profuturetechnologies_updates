'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { Project, Service } from '@/data/types';

const serviceIcons = [
  '/images/destiny/svc-web-dev.svg',
  '/images/destiny/svc-mobile.svg',
  '/images/destiny/svc-pm.svg',
  '/images/destiny/svc-product.svg',
  '/images/destiny/svc-ui-ux.svg',
  '/images/destiny/svc-web-design.svg',
];

export function HomeServicesTabs({
  services,
  projects,
}: {
  services: Service[];
  projects: Project[];
}) {
  const [activeTab, setActiveTab] = useState<'services' | 'solutions'>('services');

  return (
    <div>
      {/* Centered Heading matching Destiny Services Section */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <span className="destiny-pill">Our Capabilities</span>
        <h2 className="font-sans text-3xl sm:text-[38px] font-normal text-[#212529] dark:text-white leading-tight">
          End-to-End <span className="text-destiny-gradient">Engineering Services</span>
        </h2>
        <p className="text-[16px] sm:text-[17.5px] text-[#9c9494] dark:text-slate-300 leading-relaxed">
          From rapid MVP validation to multi-region cloud infrastructure, we build software that
          scales with your business.
        </p>
      </div>

      {/* Exact Destiny 2-Tab Underline Switch */}
      <div className="flex items-center justify-center border-b border-[#eaecf0] dark:border-white/10 max-w-lg mx-auto mb-12">
        <button
          type="button"
          onClick={() => setActiveTab('services')}
          className={`flex-1 py-3 px-4 font-sans text-[17px] sm:text-[19px] font-medium transition-all border-b-[3px] -mb-[1.5px] ${
            activeTab === 'services'
              ? 'border-[#1236B9] text-[#023098] dark:text-[#93c5fd] dark:border-[#93c5fd]'
              : 'border-transparent text-[#706d6e] dark:text-slate-400 hover:text-[#023098]'
          }`}
        >
          Core Services
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('solutions')}
          className={`flex-1 py-3 px-4 font-sans text-[17px] sm:text-[19px] font-medium transition-all border-b-[3px] -mb-[1.5px] ${
            activeTab === 'solutions'
              ? 'border-[#1236B9] text-[#023098] dark:text-[#93c5fd] dark:border-[#93c5fd]'
              : 'border-transparent text-[#706d6e] dark:text-slate-400 hover:text-[#023098]'
          }`}
        >
          Enterprise Solutions
        </button>
      </div>

      {activeTab === 'services' ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service, index) => (
              <div
                key={service.id}
                className="destiny-card p-7 flex flex-col items-center text-center justify-between group"
              >
                <div className="w-full flex flex-col items-center">
                  {/* Destiny signature circular icon well */}
                  <div className="w-16 h-16 rounded-full bg-[#f3f5fc] dark:bg-[#0940bd]/20 flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-105">
                    <img
                      src={serviceIcons[index % serviceIcons.length]}
                      alt=""
                      className="w-9 h-9 object-contain"
                    />
                  </div>
                  <h3 className="font-sans text-[18px] font-medium text-black dark:text-white mb-2.5 group-hover:text-[#023098] transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-[15px] text-[#8e94a7] dark:text-slate-400 leading-[1.6] line-clamp-3 mb-5">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap justify-center gap-1.5 mb-5">
                    {(service.services ?? service.features.map((f) => f.title))
                      .slice(0, 3)
                      .map((sub) => (
                        <Link key={sub} href={`/services/${service.id}`} className="destiny-chip text-[11px]">
                          {sub}
                        </Link>
                      ))}
                  </div>
                </div>
                <Link
                  href={`/services/${service.id}`}
                  className="font-poppins text-xs font-semibold text-[#0940BD] dark:text-[#93c5fd] hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore Service</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="font-poppins text-[14px] font-medium text-[#0940BD] dark:text-[#93c5fd] underline underline-offset-4 hover:text-[#023098]"
            >
              View All {services.length} Enterprise Services
            </Link>
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 6).map((project) => (
              <Link
                key={project.id}
                href={`/portfolio/${project.id}`}
                className="destiny-card overflow-hidden flex flex-col justify-between group text-left"
              >
                <div>
                  <div className="h-48 overflow-hidden bg-[#f0eff5] dark:bg-[#08162b]">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <span className="destiny-pill">{project.category}</span>
                    <h3 className="font-sans text-[18px] font-semibold text-[#023098] dark:text-white group-hover:text-[#0940bd] transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-sm text-[#8e94a7] dark:text-slate-400 line-clamp-3">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t border-[#eaecf0] dark:border-white/10 font-poppins text-xs font-semibold text-[#0940BD] dark:text-[#93c5fd]">
                  Read Case Study &rarr;
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/portfolio"
              className="font-poppins text-[14px] font-medium text-[#0940BD] dark:text-[#93c5fd] underline underline-offset-4 hover:text-[#023098]"
            >
              Explore Full Portfolio
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
