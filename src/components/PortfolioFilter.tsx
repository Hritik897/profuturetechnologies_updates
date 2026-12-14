'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { Project } from '@/data/types';

export function PortfolioFilter({ projects }: { projects: Project[] }) {
  const categories = ['all', ...Array.from(new Set(projects.map((p) => p.category)))];
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Clean Destiny Category Tabs matching /portfolio */}
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7 mb-12 border-b border-[#eaecf0] dark:border-white/10 pb-3">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`font-sans text-[15px] font-medium transition-colors pb-1 ${
                isActive
                  ? 'text-[#0940bd] dark:text-[#93c5fd] font-semibold border-b-2 border-[#0940bd]'
                  : 'text-[#212529] dark:text-slate-300 hover:text-[#0940bd]'
              }`}
            >
              {cat === 'all' ? 'All' : cat}
            </button>
          );
        })}
      </div>

      {/* Project Grid matching Destiny Clean Rounded Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project, idx) => (
          <div
            key={project.id}
            className="destiny-card overflow-hidden flex flex-col justify-between group text-left"
          >
            <div>
              <div className="relative h-56 overflow-hidden bg-[#f0eff5] dark:bg-[#061226]">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute bottom-3 left-3.5 px-3 py-1 rounded-full bg-white/90 text-[#023098] font-poppins text-[10px] font-semibold">
                  {String(idx + 1).padStart(2, '0')} &middot; {project.industry}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between font-poppins text-[11px] uppercase tracking-wider text-[#0940bd] dark:text-[#93c5fd] font-semibold mb-2">
                  <span>{project.category}</span>
                  <span className="text-[#8e94a7]">{project.duration}</span>
                </div>
                <h3 className="font-sans text-[19px] font-semibold text-[#212529] dark:text-white group-hover:text-[#023098] transition-colors mb-2">
                  {project.name}
                </h3>
                <p className="text-sm text-[#706d6e] dark:text-slate-400 leading-relaxed line-clamp-3 mb-4">
                  {project.shortDescription}
                </p>
                {project.techStack?.frontend && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.frontend.slice(0, 3).map((tech) => (
                      <span key={tech} className="destiny-chip text-[11px]">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="px-6 py-4 flex items-center justify-between border-t border-[#eaecf0] dark:border-white/10">
              <Link
                href={`/portfolio/${project.id}`}
                className="inline-flex items-center gap-2 font-poppins text-xs font-semibold text-[#023098] dark:text-[#93c5fd] hover:text-[#0940bd] transition-colors"
              >
                <span>View Case Study</span>
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <span className="font-poppins text-[11px] text-[#8e94a7]">
                {project.clientType}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
