import { cn } from '@/lib/utils';

export interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  headingLevel?: 'h2' | 'h3';
  align?: 'left' | 'center';
  inverted?: boolean;
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  description,
  headingLevel = 'h2',
  align = 'left',
  inverted = false,
  className,
}: SectionHeadingProps) {
  const HeadingTag = headingLevel;

  return (
    <div
      className={cn(
        'max-w-2xl space-y-3',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {kicker ? (
        <p
          className={cn(
            'text-sm font-medium',
            inverted
              ? 'text-[var(--text-muted-on-contrast)]'
              : 'text-[var(--accent-text)]'
          )}
        >
          {kicker}
        </p>
      ) : null}
      <HeadingTag
        className={cn(
          'font-display text-2xl font-semibold tracking-tight sm:text-3xl',
          inverted ? 'text-[var(--text-on-contrast)]' : 'text-[var(--text-primary)]'
        )}
      >
        {title}
      </HeadingTag>
      {description ? (
        <p
          className={cn(
            'text-base leading-relaxed',
            inverted
              ? 'text-[var(--text-muted-on-contrast)]'
              : 'text-[var(--text-secondary)]'
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
