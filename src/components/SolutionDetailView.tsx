import React from 'react';
import Link from 'next/link';
import type { Project } from '@/data/types';
import { JsonLd } from '@/components/JsonLd';

export function SolutionDetailView({
  project,
  allProjects,
}: {
  project: Project;
  allProjects: Project[];
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.name,
    applicationCategory: project.category,
    operatingSystem: 'Web, iOS, Android',
    description: project.shortDescription,
    screenshot: `https://profuturetechnologies.in${project.image}`,
  };

  const related = allProjects.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <main>
      <JsonLd data={schema} />

      <section className="py-14 lg:py-20 bg-tech-grid border-b border-[#eaecf0] dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/portfolio"
                  className="destiny-pill hover:text-[#023098]"
                >
                  &larr; Portfolio
                </Link>
                <span className="destiny-pill-blue">
                  {project.category}
                </span>
              </div>
              <h1 className="font-sans text-3xl sm:text-5xl font-extrabold text-[#212529] dark:text-white leading-tight">
                {project.name}
              </h1>
              <p className="text-base sm:text-lg text-[#706d6e] dark:text-slate-300 leading-relaxed">
                {project.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="destiny-card p-4">
                  <p className="font-poppins text-[11px] font-semibold uppercase tracking-wider text-[#8e94a7]">Industry</p>
                  <p className="font-sans text-sm font-bold text-[#023098] dark:text-white mt-1">
                    {project.industry}
                  </p>
                </div>
                <div className="destiny-card p-4">
                  <p className="font-poppins text-[11px] font-semibold uppercase tracking-wider text-[#8e94a7]">Client Type</p>
                  <p className="font-sans text-sm font-bold text-[#023098] dark:text-white mt-1">
                    {project.clientType}
                  </p>
                </div>
                <div className="destiny-card p-4">
                  <p className="font-poppins text-[11px] font-semibold uppercase tracking-wider text-[#8e94a7]">Timeline</p>
                  <p className="font-sans text-sm font-bold text-[#0940bd] dark:text-[#93c5fd] mt-1">{project.duration}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="surface-card overflow-hidden p-2">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-auto rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-14 lg:py-20 bg-white dark:bg-[#070d1b] border-b border-[#eaecf0] dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="destiny-pill mb-3">System Architecture</span>
          <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#023098] dark:text-white mb-8">
            Architecture &amp; Tech Stack
          </h2>
          <div className="bpx-mx-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(project.techStack || {}).map(([layer, items]) =>
              items && items.length > 0 ? (
                <div key={layer} className="bpx-mx-cell">
                  <h3 className="font-poppins text-xs font-bold uppercase tracking-wider text-[#0940bd] dark:text-[#93c5fd] mb-4">
                    {layer}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((tech) => (
                      <span key={tech} className="bpx-chip-tag text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null
            )}
          </div>
        </div>
      </section>

      {/* Features / Impact */}
      {(project.features || project.impact) && (
        <section className="py-14 lg:py-20 destiny-lavender-band border-b border-[#eaecf0] dark:border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.features && (
              <div className="destiny-card p-8">
                <span className="destiny-pill mb-3">Deliverables</span>
                <h2 className="font-sans text-xl font-extrabold text-[#023098] dark:text-white mb-5">
                  Core Features Delivered
                </h2>
                <ul className="space-y-3 text-sm text-[#706d6e] dark:text-slate-300">
                  {project.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="font-poppins text-xs text-[#0940bd] dark:text-[#93c5fd] font-bold mt-0.5">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{typeof feat === 'string' ? feat : JSON.stringify(feat)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {project.impact && (
              <div className="destiny-card p-8">
                <span className="destiny-pill-blue mb-3">Outcomes</span>
                <h2 className="font-sans text-xl font-extrabold text-[#023098] dark:text-white mb-5">
                  Business Impact
                </h2>
                <ul className="space-y-3 text-sm text-[#706d6e] dark:text-slate-300">
                  {project.impact.map((imp, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-[#a44cee] font-bold">&#10003;</span>
                      <span>{typeof imp === 'string' ? imp : JSON.stringify(imp)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Related Projects */}
      <section className="py-14 lg:py-20 bg-white dark:bg-[#070d1b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="destiny-pill mb-3">Related Work</span>
          <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#023098] dark:text-white mb-8">
            More Enterprise Case Studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link key={p.id} href={`/portfolio/${p.id}`} className="destiny-card p-6 group">
                <span className="destiny-pill-blue mb-3">
                  {p.category}
                </span>
                <h3 className="font-sans text-lg font-bold text-[#023098] dark:text-white group-hover:text-[#0940bd] transition-colors mb-2">
                  {p.name}
                </h3>
                <p className="text-sm text-[#706d6e] dark:text-slate-400 line-clamp-2">
                  {p.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
