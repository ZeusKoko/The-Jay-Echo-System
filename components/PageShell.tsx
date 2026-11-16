import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import type { ThemeId } from '@/content/site-content';

export interface PageShellProps {
  theme?: ThemeId;
  children: ReactNode;
}

export function PageShell({ theme = 'umbrella', children }: PageShellProps) {
  return (
    <div
      data-theme={theme}
      className="flex min-h-screen flex-col bg-[var(--surface-page)] text-[var(--text-primary)]"
    >
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
