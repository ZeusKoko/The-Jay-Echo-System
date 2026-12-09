import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import type { ThemeId } from '@/content/site-content';

export interface PageShellProps {
  theme?: ThemeId;
  showSwissGrid?: boolean;
  children: ReactNode;
}

export function PageShell({
  theme = 'umbrella',
  showSwissGrid = theme === 'umbrella',
  children,
}: PageShellProps) {
  return (
    <div
      data-theme={theme}
      className="relative flex min-h-screen flex-col bg-[var(--surface-page)] text-[var(--text-primary)]"
    >
      {showSwissGrid ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
        >
          <div className="grid h-full grid-cols-2 md:grid-cols-4">
            <div className="border-l border-[var(--grid-hairline)]" />
            <div className="border-l border-[var(--grid-hairline)]" />
            <div className="hidden border-l border-[var(--grid-hairline)] md:block" />
            <div className="hidden border-x border-[var(--grid-hairline)] md:block" />
          </div>
        </div>
      ) : null}

      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}
