import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/Button';
import { IntroCurtain } from '@/components/IntroCurtain';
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
    bentoSection,
    aboutStrip,
    projectsSection,
    contactCta,
  } = siteContent.homePage;

  const mediaBusiness = siteContent.businesses[0];
  const caresBusiness = siteContent.businesses[1];
  const linksBusiness = siteContent.businesses[2];

  return (
    <PageShell theme="umbrella" showSwissGrid>
      <IntroCurtain />

      {/* 1. Large Swiss Editorial Hero */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-wide text-[var(--accent-text)] sm:text-sm">
            {hero.kicker}
          </p>

          <h1 className="mt-5 max-w-5xl font-display text-[clamp(2.65rem,6vw,4.85rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[var(--text-primary)]">
            {hero.headlineLead}{' '}
            <span className="text-[var(--accent-primary)]">
              {hero.headlineAccent}
            </span>
          </h1>

          <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg lg:col-span-6">
              {hero.intro}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-6 lg:justify-end">
              <div className="flex flex-wrap items-center gap-3">
                <Button href={hero.primaryCta.href} variant="primary" size="lg">
                  <span>{hero.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  href={hero.secondaryCta.href}
                  variant="outline"
                  size="lg"
                >
                  {hero.secondaryCta.label}
                </Button>
              </div>

              <a
                href="#ecosystem-bento"
                className="hidden items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] xl:inline-flex"
              >
                <span>{hero.scrollHint}</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] sm:mt-12">
            <div className="relative aspect-[16/9] w-full sm:aspect-[21/10]">
              <Image
                src={hero.imageSrc}
                alt={hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1152px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 01 · Bento-Style Division Showcase */}
      <section
        id="ecosystem-bento"
        className="border-t border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={bentoSection.kicker}
            title={bentoSection.heading}
            description={bentoSection.description}
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Tile 1: Jay Media (Dark Editorial Anchor · 7 columns) */}
            <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-[#0b0b0c] text-white lg:col-span-7">
              <div className="grid h-full grid-cols-1 sm:grid-cols-12">
                <div className="flex flex-col justify-between gap-6 p-7 sm:col-span-6 sm:p-8">
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-[#fb923c]">
                      {mediaBusiness.index} · {mediaBusiness.discipline}
                    </p>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {mediaBusiness.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-300">
                      {mediaBusiness.oneLineDescription}
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={mediaBusiness.href}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#f97316] px-4 py-2 text-sm font-semibold text-[#0b0b0c] transition-colors hover:bg-[#fb923c]"
                    >
                      <span>{mediaBusiness.exploreLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="relative min-h-[240px] overflow-hidden sm:col-span-6 sm:min-h-[320px]">
                  <Image
                    src={mediaBusiness.imageSrc ?? ''}
                    alt={mediaBusiness.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 340px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </article>

            {/* Tile 2: Swiss Modular Ethos Statement Tile (5 columns) */}
            <article className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-7 sm:p-8 lg:col-span-5">
              <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
                <span>{bentoSection.ethosTile.kicker}</span>
                <span>(2026)</span>
              </div>

              <div className="my-8 space-y-4">
                <p className="font-display text-2xl font-bold leading-snug tracking-tight text-[var(--text-primary)] sm:text-[1.7rem]">
                  {bentoSection.ethosTile.statement}
                </p>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {bentoSection.ethosTile.subtext}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-5">
                <Link
                  href={bentoSection.ethosTile.ctaHref}
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[var(--accent-text)] hover:underline"
                >
                  <span>{bentoSection.ethosTile.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href={bentoSection.ethosTile.ctaHref}
                  aria-label={bentoSection.ethosTile.ctaLabel}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-primary)] text-[var(--accent-on-accent)] transition-transform duration-150 hover:scale-105"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Tile 3: JayCares (Warm Human-Centred Tile · 6 columns) */}
            <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#cde6e3] bg-[#edf7f6] p-6 sm:p-8 lg:col-span-6">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#0f766e]">
                      {caresBusiness.index} · {caresBusiness.discipline}
                    </p>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#0f2942]">
                      {caresBusiness.name}
                    </h3>
                  </div>

                  <Link
                    href={caresBusiness.href}
                    aria-label={caresBusiness.exploreLabel}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#d44529] text-white transition-transform duration-150 group-hover:scale-105"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#cde6e3]">
                  <Image
                    src={caresBusiness.imageSrc ?? ''}
                    alt={caresBusiness.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <p className="text-sm leading-relaxed text-[#334155] sm:text-base">
                  {caresBusiness.oneLineDescription}
                </p>
              </div>

              <div className="pt-5">
                <Link
                  href={caresBusiness.href}
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#0f766e] hover:underline"
                >
                  <span>{caresBusiness.exploreLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Tile 4: JayLinks Networks (Structured Technical Tile · 6 columns) */}
            <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#d4e2fc] bg-[#eef4ff] p-6 sm:p-8 lg:col-span-6">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#1d4ed8]">
                      {linksBusiness.index} · {linksBusiness.discipline}
                    </p>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#0a192f]">
                      {linksBusiness.name}
                    </h3>
                  </div>

                  <Link
                    href={linksBusiness.href}
                    aria-label={linksBusiness.exploreLabel}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1d4ed8] text-white transition-transform duration-150 group-hover:scale-105"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#d4e2fc]">
                  <Image
                    src={linksBusiness.imageSrc ?? ''}
                    alt={linksBusiness.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <p className="text-sm leading-relaxed text-[#334155] sm:text-base">
                  {linksBusiness.oneLineDescription}
                </p>
              </div>

              <div className="pt-5">
                <Link
                  href={linksBusiness.href}
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#1d4ed8] hover:underline"
                >
                  <span>{linksBusiness.exploreLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. 02 · Connecting Narrative Strip */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--surface-card)]/80 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] lg:col-span-5">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={aboutStrip.imageSrc}
                  alt={aboutStrip.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <SectionHeading
                kicker={aboutStrip.kicker}
                title={aboutStrip.heading}
                description={aboutStrip.description}
              />
              <div>
                <Button href={aboutStrip.ctaHref} variant="outline" size="md">
                  <span>{aboutStrip.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 03 · Selected Project Photography */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={projectsSection.kicker}
            title={projectsSection.heading}
            description={projectsSection.description}
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {projectsSection.projects.map((project) => (
              <article
                key={project.index}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] transition-shadow duration-150 hover:shadow-sm"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)]">
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-6 sm:p-7">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--accent-text)] tabular-nums">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.venture}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.discipline}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>
                  </div>

                  <div>
                    <Link
                      href={project.href}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[var(--accent-text)] hover:underline"
                    >
                      <span>Explore {project.venture}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 04 · Contact Call to Action */}
      <section className="pb-16 sm:pb-20 lg:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-[var(--surface-contrast)] p-8 text-[var(--text-on-contrast)] sm:p-12 lg:flex-row lg:items-center">
            <SectionHeading
              kicker={contactCta.kicker}
              title={contactCta.heading}
              description={contactCta.description}
              inverted
            />
            <Button
              href={contactCta.buttonHref}
              variant="primary"
              size="lg"
              className="shrink-0"
            >
              <span>{contactCta.buttonLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
