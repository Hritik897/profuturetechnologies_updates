import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { blogs } from '@/data/blogs';

export const metadata: Metadata = {
  title: 'Enterprise Engineering Blog | Profuture Technologies',
  description:
    'Technical deep-dives on LLM fine-tuning, distributed ERP architectures, Next.js Core Web Vitals, and enterprise cloud engineering.',
  alternates: {
    canonical: '/blog',
    languages: {
      'en-US': '/blog',
      'en-GB': '/blog',
      'en-IN': '/blog',
      'x-default': '/blog',
    },
  },
};

export default function BlogListPage() {
  return (
    <main>
      <section className="py-14 lg:py-20 bg-tech-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="destiny-pill mb-3">Engineering Insights</span>
            <h1 className="font-sans text-4xl sm:text-5xl font-extrabold text-[#212529] dark:text-white mb-4 leading-tight">
              Enterprise <span className="text-destiny-gradient">Architecture Blog</span>
            </h1>
            <p className="text-base sm:text-lg text-[#706d6e] dark:text-slate-300">
              Field notes from our lead architects on AI, ERP systems, SaaS scaling, and web
              performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog, idx) => (
              <Link
                key={blog.slug}
                href={`/blog/${blog.slug}`}
                className="surface-card p-7 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="destiny-pill">
                      {blog.category}
                    </span>
                    <span className="font-poppins text-xs text-[#8e94a7] dark:text-slate-400">
                      {String(idx + 1).padStart(2, '0')} · {blog.readTime}
                    </span>
                  </div>
                  <h2 className="font-sans text-xl font-bold text-[#023098] dark:text-white group-hover:text-[#0940bd] transition-colors mb-3">
                    {blog.title}
                  </h2>
                  <p className="text-sm text-[#706d6e] dark:text-slate-400 leading-relaxed mb-6">
                    {blog.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80 dark:border-[#00a8ff]/15 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={blog.author.avatar}
                      alt={blog.author.name}
                      className="w-9 h-9 rounded-full object-cover border border-[#00a8ff]/35"
                    />
                    <div>
                      <p className="font-sans text-xs font-bold text-[#023098] dark:text-white">
                        {blog.author.name}
                      </p>
                      <p className="font-poppins text-[11px] text-[#8e94a7] dark:text-slate-400">{blog.date}</p>
                    </div>
                  </div>
                  <span className="font-poppins text-xs font-bold text-[#023098] dark:text-[#93c5fd] group-hover:text-[#0940bd] transition-colors">
                    Read &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
