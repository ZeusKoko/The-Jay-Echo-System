import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { Hero } from '@/components/Hero';
import { PageShell } from '@/components/PageShell';
import { siteContent } from '@/content/site-content';

export const metadata: Metadata = {
  title: siteContent.contactPage.pageTitle,
  description: siteContent.contactPage.metaDescription,
};

export default function ContactPage() {
  const { hero, detailsHeading, formHeading, formDescription } =
    siteContent.contactPage;
  const { contactInfo } = siteContent;

  return (
    <PageShell theme="umbrella">
      <Hero kicker={hero.kicker} headline={hero.headline} intro={hero.intro} />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Central Contact Details & Social Links */}
            <div className="space-y-8 lg:col-span-5">
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {detailsHeading}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {contactInfo.hours}
                </p>
              </div>

              <div className="space-y-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-6 sm:p-7">
                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-text)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-secondary)]">
                      Email
                    </p>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-sm font-medium text-[var(--text-primary)] hover:underline sm:text-base"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-text)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-secondary)]">
                      Phone
                    </p>
                    <a
                      href={contactInfo.phoneHref}
                      className="text-sm font-medium text-[var(--text-primary)] hover:underline sm:text-base"
                    >
                      {contactInfo.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-text)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-secondary)]">
                      WhatsApp
                    </p>
                    <a
                      href={contactInfo.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[var(--text-primary)] hover:underline sm:text-base"
                    >
                      {contactInfo.whatsappLabel}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-text)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-secondary)]">
                      Office
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                      {contactInfo.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  Social Channels
                </h3>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {contactInfo.socialLinks.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        className="inline-flex min-h-[40px] items-center font-medium text-[var(--accent-text)] hover:underline"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:p-8 lg:p-10">
                <div className="mb-6 space-y-2">
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {formHeading}
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {formDescription}
                  </p>
                </div>

                <Suspense
                  fallback={
                    <div className="py-8 text-sm text-[var(--text-secondary)]">
                      Loading enquiry form...
                    </div>
                  }
                >
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
