import type { MetadataRoute } from 'next';
import { services } from '@/data/services';
import { projects } from '@/data/projects';
import { blogs } from '@/data/blogs';
import { industries } from '@/data/industries';
import { servicesData, citiesData } from '@/data/programmatic';

const baseUrl = 'https://profuturetechnologies.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/about`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/contact`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/services`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/portfolio`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/blog`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/leadership`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/internship`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/process`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/trust-signals`, changeFrequency: 'weekly', priority: 0.7 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${baseUrl}/services/${s.id}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.flatMap((p) => [
    { url: `${baseUrl}/portfolio/${p.id}`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/case-studies/${p.id}`, changeFrequency: 'weekly', priority: 0.8 },
  ]);

  const blogRoutes: MetadataRoute.Sitemap = blogs.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const calculatorRoutes: MetadataRoute.Sitemap = [
    'software-cost-calculator',
    'erp-cost-calculator',
    'ai-cost-calculator',
  ].map((calcId) => ({
    url: `${baseUrl}/tools/${calcId}`,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const industryRoutes: MetadataRoute.Sitemap = Object.keys(industries).map((indKey) => ({
    url: `${baseUrl}/software-development-${indKey}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const programmaticRoutes: MetadataRoute.Sitemap = [];
  for (const serviceKey of Object.keys(servicesData)) {
    for (const cityKey of Object.keys(citiesData)) {
      programmaticRoutes.push({
        url: `${baseUrl}/${serviceKey}-development-company-${cityKey}`,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    }
  }

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...projectRoutes,
    ...blogRoutes,
    ...calculatorRoutes,
    ...industryRoutes,
    ...programmaticRoutes,
  ];
}
