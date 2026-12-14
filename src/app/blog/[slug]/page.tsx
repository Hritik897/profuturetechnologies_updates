import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogs } from '@/data/blogs';
import { JsonLd } from '@/components/JsonLd';

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);
  if (!blog) return {};

  return {
    title: blog.metaTitle,
    description: blog.metaDescription,
    keywords: blog.metaKeywords,
    alternates: { canonical: `/blog/${blog.slug}` },
    openGraph: { type: 'article' },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);
  if (!blog) notFound();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description: blog.metaDescription,
    author: {
      '@type': 'Person',
      name: blog.author.name,
      jobTitle: blog.author.role,
    },
    datePublished: blog.date,
  };

  return (
    <main>
      <JsonLd data={articleSchema} />

      <article className="py-14 lg:py-20 bg-tech-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/blog" className="destiny-pill hover:text-[#023098]">
                &larr; All Articles
              </Link>
              <span className="destiny-pill-blue">
                {blog.category}
              </span>
              <span className="font-poppins text-xs text-[#8e94a7] dark:text-slate-400">
                {blog.readTime}
              </span>
            </div>
            <h1 className="font-sans text-3xl sm:text-5xl font-extrabold text-[#212529] dark:text-white leading-tight">
              {blog.title}
            </h1>
            <div className="flex items-center gap-3 pt-2">
              <img
                src={blog.author.avatar}
                alt={blog.author.name}
                className="w-11 h-11 rounded-full object-cover border-2 border-[#e6ecf8]"
              />
              <div>
                <p className="font-sans text-sm font-bold text-[#023098] dark:text-white">
                  {blog.author.name}
                </p>
                <p className="font-poppins text-xs text-[#706d6e] dark:text-slate-400">
                  {blog.author.role} &bull; {blog.date}
                </p>
              </div>
            </div>
          </div>

          <div
            className="destiny-card p-6 sm:p-12 prose prose-slate dark:prose-invert max-w-none prose-headings:font-sans prose-headings:text-[#023098] dark:prose-headings:text-white prose-headings:font-extrabold prose-a:text-[#0940bd] prose-strong:text-[#212529] dark:prose-strong:text-white"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </div>
      </article>
    </main>
  );
}
