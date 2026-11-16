import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import type { BusinessSummary, ThemeId } from '@/content/site-content';

const themeAccentBar: Record<ThemeId, string> = {
  umbrella: 'bg-[#d14326]',
  media: 'bg-[#f97316]',
  cares: 'bg-[#0f766e]',
  links: 'bg-[#1d4ed8]',
};

const themeAccentLink: Record<ThemeId, string> = {
  umbrella: 'text-[#b8371d]',
  media: 'text-[#c2410c]',
  cares: 'text-[#0f766e]',
  links: 'text-[#1d4ed8]',
};

export interface BusinessCardProps {
  business: BusinessSummary;
  variant?: 'compact' | 'detailed';
}

export function BusinessCard({
  business,
  variant = 'compact',
}: BusinessCardProps) {
  const description =
    variant === 'detailed'
      ? business.overviewDescription
      : business.oneLineDescription;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] transition-shadow duration-150 hover:shadow-sm">
      <div className={`h-1.5 w-full ${themeAccentBar[business.theme]}`} aria-hidden="true" />

      <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
              {business.name}
            </h3>
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              {business.logoLabel}
            </p>
          </div>

          <ImagePlaceholder
            label={business.imageLabel}
            alt={business.imageAlt}
            src={business.imageSrc}
            aspectRatio="16/9"
          />

          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {description}
          </p>
        </div>

        <div className="pt-2">
          <Link
            href={business.href}
            className={`inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold transition-colors duration-150 hover:underline ${themeAccentLink[business.theme]}`}
          >
            <span>{business.exploreLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
