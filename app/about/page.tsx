import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { PageShell } from '@/components/PageShell';
import { SectionHeading } from '@/components/SectionHeading';
import { siteContent } from '@/content/site-content';

export const metadata: Metadata = {
  title: siteContent.aboutPage.pageTitle,
  description: siteContent.aboutPage.metaDescription,
};

export default function AboutPage() {
  const { hero, pillars, valuesSection, teamSection } = siteContent.aboutPage;

  return (
    <PageShell theme="umbrella">
      <Hero kicker={hero.kicker} headline={hero.headline} intro={hero.intro} />

      {/* Purpose, Vision, Mission */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:p-8"
              >
                <h2 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--surface-subtle)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={valuesSection.kicker}
            title={valuesSection.heading}
            description={valuesSection.description}
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
            {valuesSection.values.map((value) => (
              <article
                key={value.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:p-7"
              >
                <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Team Image Placeholder */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                kicker={teamSection.kicker}
                title={teamSection.heading}
                description={teamSection.description}
              />
            </div>
            <div className="lg:col-span-7">
              <ImagePlaceholder
                label={teamSection.imageLabel}
                alt={teamSection.imageAlt}
                src={teamSection.imageSrc}
                aspectRatio="16/9"
              />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
