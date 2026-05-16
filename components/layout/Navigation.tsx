'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import MobileMenu from '@/components/layout/MobileMenu';
import ScrollSpringIn from '@/components/motion/ScrollSpringIn';
import { NAV_LINKS } from '@/lib/nav';

interface NavigationProps {
  /** 'light' = white logo/links (over dark hero), 'dark' = dark logo/links (over light bg) */
  variant?: 'light' | 'dark';
}

/** A5 — drops in from y:-80 with spring on mount */
export default function Navigation({ variant = 'dark' }: NavigationProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isLight = variant === 'light';
  const logoSrc = isLight ? '/images/logo-light.png' : '/images/logo-dark.png';
  const linkColor = isLight ? 'text-white hover:text-white/70' : 'text-text hover:text-primary';
  const hamburgerColor = isLight ? 'bg-white' : 'bg-text';

  return (
    <>
      <ScrollSpringIn
        yOffset={-80}
        stiffness={160}
        damping={30}
        mass={1}
        delay={0.1}
        triggerOnMount
        className="absolute inset-x-0 top-0 z-30"
      >
        <header className="w-full">
          <nav
            className="mx-auto flex max-w-container items-center justify-between px-6 py-5 desktop:px-8"
            aria-label="Main navigation"
          >
            {/* Logo */}
            <Link href="/" aria-label="Balaji & Co — home">
              <Image
                src={logoSrc}
                alt="Balaji & Co logo"
                width={140}
                height={40}
                className="h-9 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop links */}
            <ul className="hidden items-center gap-8 mobile:hidden tablet:flex desktop:flex">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`type-body-sm font-medium transition-colors duration-150 ${linkColor} ${isActive ? 'opacity-100 underline underline-offset-4' : 'opacity-80'}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Hamburger — mobile only */}
            <button
              className="hidden mobile:flex flex-col gap-[5px] p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              {[0, 1, 2].map((i) => (
                <span key={i} className={`block h-0.5 w-6 ${hamburgerColor}`} />
              ))}
            </button>
          </nav>
        </header>
      </ScrollSpringIn>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} links={NAV_LINKS} />
    </>
  );
}
