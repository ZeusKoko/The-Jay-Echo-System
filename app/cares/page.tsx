import type { Metadata } from 'next';
import { Button } from '@/components/Button';
import { Hero } from '@/components/Hero';
import { PageShell } from '@/components/PageShell';
import { PortfolioGrid } from '@/components/PortfolioGrid';
import { SectionHeading } from '@/components/SectionHeading';
import { siteContent } from '@/content/site-content';

export const metadata: Metadata = {
  title: siteContent.caresPage.pageTitle,
  description: siteContent.caresPage.metaDescription,
};

export default function CaresPage() {
  const {
    hero,
    overviewSection,
    programmesSection,
    outreachGridSection,
    volunteerSection,
  } = siteContent.caresPage;

  return (
    <PageShell theme="cares">
      <Hero
        kicker={hero.kicker}
        headline={hero.headline}
        intro={hero.intro}
        primaryCta={{
          label: hero.ctaLabel,
          href: hero.ctaHref,
        }}
        image={{
          label: hero.imageLabel,
          alt: hero.imageAlt,
          src: hero.imageSrc,
        }}
      />

      {/* Foundation Overview */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-8 sm:p-10">
            <SectionHeading
              kicker={overviewSection.kicker}
              title={overviewSection.heading}
              description={overviewSection.description}
            />
          </div>
        </div>
      </section>

      {/* Causes & Programmes */}
      <section className="pb-16 sm:pb-20 lg:pb-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={programmesSection.kicker}
            title={programmesSection.heading}
            description={programmesSection.description}
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {programmesSection.programmes.map((programme) => (
              <article
                key={programme.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:p-7"
              >
                <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  {programme.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {programme.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Outreach Photo Grid */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--surface-subtle)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={outreachGridSection.kicker}
            title={outreachGridSection.heading}
            description={outreachGridSection.description}
          />

          <PortfolioGrid items={outreachGridSection.items} columns={2} />
        </div>
      </section>

      {/* Volunteer & Partner Section */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              kicker={volunteerSection.kicker}
              title={volunteerSection.heading}
              description={volunteerSection.description}
            />
            <Button href={volunteerSection.ctaHref} variant="primary" size="lg">
              {volunteerSection.ctaLabel}
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {volunteerSection.waysToHelp.map((way) => (
              <article
                key={way.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:p-8"
              >
                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {way.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {way.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
