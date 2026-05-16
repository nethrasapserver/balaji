import type { Metadata } from 'next';

import BenefitSection from '@/components/sections/BenefitSection';
import ContactSection from '@/components/sections/ContactSection';
import CtaSection from '@/components/sections/CtaSection';
import FaqSection from '@/components/sections/FaqSection';
import HeroSection from '@/components/sections/HeroSection';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Balaji & Co for wind and solar EPC project enquiries, consultations, and partnerships.',
};

export default function ContactPage() {
  return (
    <>
      <HeroSection
        heading="Get in Touch With Our Team"
        subtitle="Reach out to us for project enquiries, consultations, and partnerships across wind and solar EPC works."
        ctaHref="#contact-section"
        ctaLabel="Send a Message"
        bgSrc="/images/cta-1.jpg"
        compact
      />
      <ContactSection />
      <BenefitSection />
      <FaqSection />
      <CtaSection
        heading="Partner with us for reliable wind and solar execution backed by strong engineering and experience."
        ctaLabel="Start a Conversation"
      />
    </>
  );
}
