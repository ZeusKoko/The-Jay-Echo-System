import type { Metadata } from 'next';
import { Button } from '@/components/Button';
import { Hero } from '@/components/Hero';
import { PageShell } from '@/components/PageShell';
import { PortfolioGrid } from '@/components/PortfolioGrid';
import { SectionHeading } from '@/components/SectionHeading';
import { siteContent } from '@/content/site-content';

export const metadata: Metadata = {
  title: siteContent.linksPage.pageTitle,
  description: siteContent.linksPage.metaDescription,
};

export default function LinksPage() {
  const {
    hero,
    servicesSection,
    serviceAreasSection,
    projectsGridSection,
    supportSection,
  } = siteContent.linksPage;

  return (
    <PageShell theme="links">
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

      {/* Network Services */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={servicesSection.kicker}
            title={servicesSection.heading}
            description={servicesSection.description}
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
            {servicesSection.services.map((service) => (
              <article
                key={service.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:p-7"
              >
                <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--surface-subtle)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={serviceAreasSection.kicker}
            title={serviceAreasSection.heading}
            description={serviceAreasSection.description}
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {serviceAreasSection.areas.map((area) => (
              <article
                key={area.name}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6"
              >
                <h3 className="font-display text-base font-semibold tracking-tight text-[var(--text-primary)]">
                  {area.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {area.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Installation & Project Photo Grid */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={projectsGridSection.kicker}
            title={projectsGridSection.heading}
            description={projectsGridSection.description}
          />

          <PortfolioGrid items={projectsGridSection.items} columns={3} />
        </div>
      </section>

      {/* Support Information & CTA */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              kicker={supportSection.kicker}
              title={supportSection.heading}
              description={supportSection.description}
            />
            <Button href={supportSection.ctaHref} variant="primary" size="lg">
              {supportSection.ctaLabel}
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {supportSection.supportItems.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6"
              >
                <h3 className="font-display text-sm font-semibold text-[var(--accent-text)]">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
