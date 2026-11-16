import type { Metadata } from 'next';
import { Button } from '@/components/Button';
import { Hero } from '@/components/Hero';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { PageShell } from '@/components/PageShell';
import { PortfolioGrid } from '@/components/PortfolioGrid';
import { SectionHeading } from '@/components/SectionHeading';
import { siteContent } from '@/content/site-content';

export const metadata: Metadata = {
  title: siteContent.mediaPage.pageTitle,
  description: siteContent.mediaPage.metaDescription,
};

export default function MediaPage() {
  const {
    hero,
    servicesSection,
    portfolioSection,
    selectedProjectsSection,
    ctaBanner,
  } = siteContent.mediaPage;

  return (
    <PageShell theme="media">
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

      {/* Services */}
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

      {/* Photo & Event Portfolio Grid */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--surface-subtle)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={portfolioSection.kicker}
            title={portfolioSection.heading}
            description={portfolioSection.description}
          />

          <PortfolioGrid items={portfolioSection.items} columns={3} />
        </div>
      </section>

      {/* Selected Projects */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={selectedProjectsSection.kicker}
            title={selectedProjectsSection.heading}
            description={selectedProjectsSection.description}
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {selectedProjectsSection.projects.map((project) => (
              <article
                key={project.title}
                className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:p-7"
              >
                <ImagePlaceholder
                  label={project.imageLabel}
                  alt={project.imageAlt}
                  src={project.imageSrc}
                  aspectRatio="16/9"
                />
                <div className="mt-5 space-y-2">
                  <p className="text-xs font-medium text-[var(--accent-text)]">
                    {project.scope}
                  </p>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {project.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Request a Quote CTA */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-8 sm:p-10 lg:flex-row lg:items-center">
            <SectionHeading
              kicker={ctaBanner.kicker}
              title={ctaBanner.heading}
              description={ctaBanner.description}
            />
            <Button href={ctaBanner.buttonHref} variant="primary" size="lg">
              {ctaBanner.buttonLabel}
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
