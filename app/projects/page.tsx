import type { Metadata } from 'next';

import BlogSection from '@/components/sections/BlogSection';
import CtaSection from '@/components/sections/CtaSection';
import HeroSection from '@/components/sections/HeroSection';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Browse our portfolio of large-scale wind and solar EPC projects delivered across India, including WEG 4.2 MW, Regen Powertech, Gamesa, and ReNew Power developments.',
};

export default function ProjectsPage() {
  return (
    <>
      <HeroSection
        heading="Key Projects & Achievements"
        subtitle="Delivering large-scale wind and solar projects with engineering precision and reliable execution across India."
        ctaHref="/contact"
        ctaLabel="Work With Us"
        bgSrc="/images/cta-4.jpg"
        compact
      />
      <BlogSection />
      <CtaSection />
    </>
  );
}
