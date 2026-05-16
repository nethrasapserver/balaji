import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import CtaSection from '@/components/sections/CtaSection';
import HeroSection from '@/components/sections/HeroSection';
import ProjectDetailSection from '@/components/sections/ProjectDetailSection';
import ResourcesSection from '@/components/sections/ResourcesSection';
import { getProjectBySlug,PROJECTS } from '@/lib/projects';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.overview,
    openGraph: {
      images: [{ url: project.image }],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <HeroSection
        heading={project.title}
        subtitle={`${project.category} — ${project.date}`}
        showCta={false}
        bgSrc={project.image}
        compact
      />
      <ProjectDetailSection project={project} />
      <ResourcesSection limit={3} excludeSlug={slug} showViewAll={false} />
      <CtaSection />
    </>
  );
}
