import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import { SolutionDetailView } from '@/components/SolutionDetailView';

export function generateStaticParams() {
  return projects.map((p) => ({ projectId: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ projectId: string }>;
}): Promise<Metadata> {
  const { projectId } = await params;
  const project = projects.find((p) => p.id === projectId);
  if (!project) return {};

  return {
    title: `${project.name} Case Study | Profuture Technologies`,
    description: `Review Profuture Technologies' custom-engineered solution for ${project.name}. ${project.shortDescription}`,
    alternates: { canonical: `/portfolio/${project.id}` },
    openGraph: { type: 'article' },
  };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const project = projects.find((p) => p.id === projectId);
  if (!project) notFound();

  return <SolutionDetailView project={project} allProjects={projects} />;
}
