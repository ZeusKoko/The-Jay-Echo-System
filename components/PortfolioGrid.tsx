import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import type { MediaProjectItem } from '@/content/site-content';

export interface PortfolioGridProps {
  items: readonly MediaProjectItem[];
  columns?: 2 | 3 | 4;
}

const columnClasses: Record<2 | 3 | 4, string> = {
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
};

export function PortfolioGrid({ items, columns = 3 }: PortfolioGridProps) {
  return (
    <div className={`grid gap-6 sm:gap-8 ${columnClasses[columns]}`}>
      {items.map((item) => (
        <article
          key={item.title}
          className="flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)]"
        >
          <div className="p-4 pb-0">
            <ImagePlaceholder
              label={item.imageLabel}
              alt={item.imageAlt}
              src={item.imageSrc}
              aspectRatio="4/3"
            />
          </div>
          <div className="space-y-2 p-5">
            <p className="text-xs font-medium text-[var(--accent-text)]">
              {item.category}
            </p>
            <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {item.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
