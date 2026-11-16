import type { Metadata } from 'next';
import { BusinessCard } from '@/components/BusinessCard';
import { Button } from '@/components/Button';
import { Hero } from '@/components/Hero';
import { PageShell } from '@/components/PageShell';
import { SectionHeading } from '@/components/SectionHeading';
import { siteContent } from '@/content/site-content';

export const metadata: Metadata = {
  title: siteContent.businessesPage.pageTitle,
  description: siteContent.businessesPage.metaDescription,
};

export default function BusinessesPage() {
  const { hero, comparisonHeading, bottomCta } = siteContent.businessesPage;

  return (
    <PageShell theme="umbrella">
      <Hero kicker={hero.kicker} headline={hero.headline} intro={hero.intro} />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={comparisonHeading.kicker}
            title={comparisonHeading.heading}
            description={comparisonHeading.description}
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {siteContent.businesses.map((business) => (
              <BusinessCard
                key={business.id}
                business={business}
                variant="detailed"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-8 sm:p-10 lg:flex-row lg:items-center">
            <SectionHeading
              kicker={bottomCta.kicker}
              title={bottomCta.heading}
              description={bottomCta.description}
            />
            <Button href={bottomCta.buttonHref} variant="primary" size="lg">
              {bottomCta.buttonLabel}
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
