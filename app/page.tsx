import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BusinessCard } from '@/components/BusinessCard';
import { Button } from '@/components/Button';
import { Hero } from '@/components/Hero';
import { PageShell } from '@/components/PageShell';
import { SectionHeading } from '@/components/SectionHeading';
import { siteContent } from '@/content/site-content';

export const metadata: Metadata = {
  title: siteContent.homePage.pageTitle,
  description: siteContent.homePage.metaDescription,
};

export default function HomePage() {
  const {
    hero,
    businessesSection,
    aboutStrip,
    highlightsSection,
    contactCta,
  } = siteContent.homePage;

  return (
    <PageShell theme="umbrella">
      {/* 1. Hero Section */}
      <Hero
        kicker={hero.kicker}
        headline={hero.headline}
        intro={hero.intro}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        image={{
          label: hero.imageLabel,
          alt: hero.imageAlt,
          src: hero.imageSrc,
        }}
      />

      {/* 2. Three Business Cards */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={businessesSection.kicker}
            title={businessesSection.heading}
            description={businessesSection.description}
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {siteContent.businesses.map((business) => (
              <BusinessCard
                key={business.id}
                business={business}
                variant="compact"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Strip */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--surface-subtle)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionHeading
                kicker={aboutStrip.kicker}
                title={aboutStrip.heading}
                description={aboutStrip.description}
              />
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Button href={aboutStrip.ctaHref} variant="outline" size="md">
                <span>{aboutStrip.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Selected Highlights */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={highlightsSection.kicker}
            title={highlightsSection.heading}
            description={highlightsSection.description}
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {highlightsSection.groups.map((group) => (
              <article
                key={group.venture}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:p-7"
              >
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[var(--accent-text)]">
                    {group.venture}
                  </p>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {group.summary}
                  </p>
                  <ul className="space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-primary)]">
                    {group.items.map((item) => (
                      <li key={item} className="leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  <Link
                    href={group.href}
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[var(--accent-text)] hover:underline"
                  >
                    <span>View {group.venture}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Contact Call to Action */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-8 sm:p-10 lg:flex-row lg:items-center">
            <SectionHeading
              kicker={contactCta.kicker}
              title={contactCta.heading}
              description={contactCta.description}
            />
            <Button
              href={contactCta.buttonHref}
              variant="primary"
              size="lg"
              className="shrink-0"
            >
              {contactCta.buttonLabel}
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
