import type { Metadata } from 'next';

import BenefitSection from '@/components/sections/BenefitSection';
import CtaMiddleSection from '@/components/sections/CtaMiddleSection';
import CtaSection from '@/components/sections/CtaSection';
import CustomerSection from '@/components/sections/CustomerSection';
import FaqSection from '@/components/sections/FaqSection';
import HeroSection from '@/components/sections/HeroSection';
import OptionSection from '@/components/sections/OptionSection';

export const metadata: Metadata = {
  title: 'Solutions',
  description:
    'Explore Balaji & Co wind and solar EPC solutions — end-to-end services from site selection and government approvals to civil foundations and commissioning.',
};

export default function SolutionsPage() {
  return (
    <>
      <HeroSection
        heading="Complete Wind & Solar EPC Solutions"
        subtitle="We deliver complete engineering, civil, and electrical execution for utility-scale renewable projects, ensuring safe, reliable, and timely delivery across India."
        ctaHref="/contact"
        ctaLabel="Contact Our Team"
        bgSrc="/images/cta-2.jpg"
      />
      <OptionSection />
      <CtaMiddleSection />
      <CustomerSection />
      <BenefitSection />
      <FaqSection />
      <CtaSection
        heading="Ready to start your renewable energy project with us?"
        ctaLabel="Contact Our Team"
        bgSrc="/images/cta-3.webp"
      />
    </>
  );
}
