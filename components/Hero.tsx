import { Button } from '@/components/Button';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';

export interface HeroProps {
  kicker?: string;
  headline: string;
  intro: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  image?: {
    label: string;
    alt: string;
    src?: string;
  };
}

export function Hero({
  kicker,
  headline,
  intro,
  primaryCta,
  secondaryCta,
  image,
}: HeroProps) {
  return (
    <section className="border-b border-[var(--border-subtle)] bg-[var(--hero-bg)] text-[var(--hero-text)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div
          className={
            image
              ? 'grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12'
              : 'max-w-3xl'
          }
        >
          <div className={image ? 'space-y-6 lg:col-span-7' : 'space-y-6'}>
            {kicker ? (
              <p className="text-sm font-medium text-[var(--hero-muted)]">
                {kicker}
              </p>
            ) : null}

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[var(--hero-text)]">
              {headline}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--hero-muted)] sm:text-lg">
              {intro}
            </p>

            {(primaryCta || secondaryCta) && (
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {primaryCta ? (
                  <Button href={primaryCta.href} variant="primary" size="lg">
                    {primaryCta.label}
                  </Button>
                ) : null}
                {secondaryCta ? (
                  <Button
                    href={secondaryCta.href}
                    variant="outline-hero"
                    size="lg"
                  >
                    {secondaryCta.label}
                  </Button>
                ) : null}
              </div>
            )}
          </div>

          {image ? (
            <div className="lg:col-span-5">
              <ImagePlaceholder
                label={image.label}
                alt={image.alt}
                src={image.src}
                aspectRatio="4/3"
                className="border-white/15"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
