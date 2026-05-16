'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import BlurInWords from '@/components/motion/BlurInWords';
import ScrollFadeUp from '@/components/motion/ScrollFadeUp';
import Button from '@/components/ui/Button';
import PillLabel from '@/components/ui/PillLabel';
import SectionWrapper from '@/components/ui/SectionWrapper';
import { type ContactFormData,contactSchema } from '@/lib/schemas/contact';

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactFormData) => {
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.ok) {
        setStatus('success');
        reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputClass =
    'w-full rounded-lg border border-border bg-white px-4 py-3 type-body text-text placeholder:text-text-subtle focus:outline-none focus:ring-2 focus:ring-primary transition-shadow';
  const labelClass = 'block type-label font-medium text-text mb-1.5';
  const errorClass = 'mt-1 type-label text-state-error';

  return (
    <SectionWrapper id="contact-section" className="py-24 desktop:py-32">
      <div className="flex flex-col gap-16 tablet:flex-row tablet:gap-16 desktop:gap-24">
        {/* Left — heading */}
        <div className="flex flex-col gap-6 tablet:max-w-xs desktop:max-w-sm">
          <ScrollFadeUp>
            <PillLabel>Contact Us</PillLabel>
          </ScrollFadeUp>
          <BlurInWords
            text="Get in touch with our team for project enquiries and consultations."
            as="h2"
            className="type-h2 text-text"
            stagger={0.05}
          />
          <ScrollFadeUp delay={0.2}>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:hello@balaji-co.com"
                className="type-body-sm text-text hover:text-primary transition-colors"
              >
                hello@balaji-co.com
              </a>
              <a
                href="tel:+919876543210"
                className="type-body-sm text-text hover:text-primary transition-colors"
              >
                +91 9876543210
              </a>
            </div>
          </ScrollFadeUp>
        </div>

        {/* Right — form */}
        <div className="flex-1">
          <ScrollFadeUp delay={0.1}>
            {status === 'success' ? (
              <div className="rounded-2xl bg-bg-soft p-10 text-center">
                <p className="type-h3 font-medium text-text mb-3">Message sent!</p>
                <p className="type-body text-text-muted mb-6">
                  Thank you for reaching out. We&apos;ll get back to you shortly.
                </p>
                <Button variant="primary" onClick={() => setStatus('idle')}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="flex flex-col gap-6"
              >
                <div className="grid gap-6 tablet:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Full Name <span aria-hidden="true" className="text-state-error">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Your full name"
                      className={inputClass}
                      {...register('name')}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && (
                      <p id="name-error" className={errorClass} role="alert">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email Address <span aria-hidden="true" className="text-state-error">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className={inputClass}
                      {...register('email')}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" className={errorClass} role="alert">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    className={inputClass}
                    {...register('phone')}
                  />
                </div>

                <div>
                  <label htmlFor="subject" className={labelClass}>
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="How can we help?"
                    className={inputClass}
                    {...register('subject')}
                  />
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>
                    Message <span aria-hidden="true" className="text-state-error">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us about your project..."
                    className={`${inputClass} resize-none`}
                    {...register('message')}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className={errorClass} role="alert">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {status === 'error' && (
                  <p className="type-body-sm text-state-error" role="alert">
                    Something went wrong. Please try again or email us directly.
                  </p>
                )}

                <Button
                  variant="primary"
                  type="submit"
                  disabled={status === 'loading'}
                  className="self-start"
                >
                  {status === 'loading' ? 'Sending…' : 'Send Message'}
                </Button>
              </form>
            )}
          </ScrollFadeUp>
        </div>
      </div>
    </SectionWrapper>
  );
}
