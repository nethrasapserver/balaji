import Image from 'next/image';
import Link from 'next/link';

import LinkedInIcon from '@/components/icons/LinkedInIcon';
import XIcon from '@/components/icons/XIcon';
import YouTubeIcon from '@/components/icons/YouTubeIcon';
import { NAV_LINKS } from '@/lib/nav';

const CONTACT = {
  email: 'hello@balaji-co.com',
  phone: '+91 9876543210',
  address: '11/17, East Street, Shree Ranganarayanapuram, Therumanal, Tirunelveli, Tamil Nadu, 627106, India',
};

const SOCIALS = [
  { href: 'https://x.com',            label: 'X (formerly Twitter)', Icon: XIcon },
  { href: 'https://www.linkedin.com', label: 'LinkedIn',             Icon: LinkedInIcon },
  { href: 'https://youtube.com',      label: 'YouTube',              Icon: YouTubeIcon },
];

const STRIP_IMAGES = [
  { src: '/images/cta-1.jpg',  alt: 'Wind turbine and solar energy site' },
  { src: '/images/cta-2.jpg',  alt: 'Solar panels on rural landscape' },
  { src: '/images/cta-3.webp', alt: 'Aerial view of solar panel array' },
  { src: '/images/cta-4.jpg',  alt: 'Rooftop solar installation' },
];

export default function Footer() {
  return (
    <footer aria-label="Site footer">

      {/* 4-image strip */}
      <div className="grid h-[220px] grid-cols-2 tablet:h-[280px] tablet:grid-cols-4 desktop:h-[340px]">
        {STRIP_IMAGES.map((img) => (
          <div key={img.src} className="relative overflow-hidden">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover"
              sizes="(max-width: 809px) 50vw, 25vw"
            />
          </div>
        ))}
      </div>

      {/* Main footer body */}
      <div className="bg-bg-soft">
        <div className="mx-auto max-w-container px-6 py-16 desktop:px-8">

          {/* 3-column grid */}
          <div className="grid grid-cols-1 gap-12 tablet:grid-cols-2 desktop:grid-cols-3 desktop:gap-16">

            {/* Col 1 — brand name + description */}
            <div className="flex flex-col gap-5">
              <Link href="/" className="type-h3 font-medium text-text hover:opacity-80 transition-opacity">
                Balaji &amp; Co.
              </Link>
              <p className="type-body text-text-muted leading-relaxed">
                Balaji &amp; Co delivers reliable wind and solar infrastructure with strong
                engineering, multi-state execution experience, and end-to-end project support for
                large renewable developments.
              </p>
            </div>

            {/* Col 2 — nav links */}
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="type-body text-text hover:text-text-muted transition-colors duration-150 w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Col 3 — address + email + phone + socials */}
            <div className="flex flex-col gap-4">
              <p className="type-body text-text-muted leading-relaxed">
                {CONTACT.address}
              </p>
              <a
                href={`mailto:${CONTACT.email}`}
                className="type-body text-text hover:text-text-muted transition-colors duration-150"
              >
                {CONTACT.email}
              </a>
              <a
                href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
                className="type-body text-text hover:text-text-muted transition-colors duration-150"
              >
                {CONTACT.phone}
              </a>

              {/* Social icons */}
              <div className="flex items-center gap-5 pt-1">
                {SOCIALS.map(({ href, label, Icon }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="text-text hover:text-text-muted transition-colors duration-150"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-16 flex flex-col gap-2 tablet:flex-row tablet:items-center tablet:justify-between">
            <p className="type-body-sm text-text-muted">
              Balaji &amp; Co. &copy; All rights reserved 2025
            </p>
            <p className="type-body-sm text-text-muted">
              Made with{' '}
              <span role="img" aria-label="love">❤️</span>
              {' '}by Zerocodes.io
            </p>
          </div>

        </div>
      </div>

    </footer>
  );
}
