'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Button } from '@/components/Button';
import { siteContent } from '@/content/site-content';
import { cn } from '@/lib/utils';

function normalizePath(path: string): string {
  if (path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

export function Header() {
  const pathname = normalizePath(usePathname() || '/');
  const [openDropdownPath, setOpenDropdownPath] = useState<string | null>(null);
  const [openMobilePath, setOpenMobilePath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const dropdownOpen = openDropdownPath === pathname;
  const mobileMenuOpen = openMobilePath === pathname;

  const isBusinessRoute =
    pathname === '/businesses/' ||
    pathname === '/media/' ||
    pathname === '/cares/' ||
    pathname === '/links/';

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdownPath(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenDropdownPath(null);
        setOpenMobilePath(null);
      }
    }

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--surface-page)]/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-on-accent)]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark Placeholder */}
        <Link
          href="/"
          className="font-display text-base font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 sm:text-lg"
        >
          {siteContent.brand.name}{' '}
          <span className="font-normal text-[var(--text-secondary)]">
            · {siteContent.brand.logoPlaceholderLabel}
          </span>
        </Link>

        {/* Zone 2: Desktop Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {siteContent.navigation.primaryLinks.map((item) => {
            const isActive = pathname === normalizePath(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 hover:text-[var(--accent-text)]',
                  isActive
                    ? 'text-[var(--accent-text)] underline decoration-2 underline-offset-8'
                    : 'text-[var(--text-secondary)]'
                )}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Businesses Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              aria-controls="desktop-businesses-menu"
              onClick={() =>
                setOpenDropdownPath((prev) =>
                  prev === pathname ? null : pathname
                )
              }
              className={cn(
                'inline-flex items-center gap-1.5 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer hover:text-[var(--accent-text)]',
                isBusinessRoute
                  ? 'text-[var(--accent-text)] underline decoration-2 underline-offset-8'
                  : 'text-[var(--text-secondary)]'
              )}
            >
              <span>{siteContent.navigation.businessesDropdownLabel}</span>
              <ChevronDown
                className={cn(
                  'h-4 w-4 transition-transform duration-150',
                  dropdownOpen && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen ? (
              <div
                id="desktop-businesses-menu"
                role="menu"
                className="absolute left-0 top-full mt-2 w-72 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2 shadow-lg"
              >
                <Link
                  href={siteContent.navigation.businessesOverviewLink.href}
                  role="menuitem"
                  onClick={() => setOpenDropdownPath(null)}
                  className={cn(
                    'block rounded-lg px-3.5 py-2.5 transition-colors duration-150 hover:bg-[var(--surface-subtle)]',
                    pathname === '/businesses/' && 'bg-[var(--surface-subtle)]'
                  )}
                >
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {siteContent.navigation.businessesOverviewLink.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    {siteContent.navigation.businessesOverviewLink.description}
                  </p>
                </Link>

                <div
                  className="my-1.5 border-t border-[var(--border-subtle)]"
                  aria-hidden="true"
                />

                {siteContent.navigation.businessLinks.map((biz) => {
                  const isCurrent = pathname === normalizePath(biz.href);
                  return (
                    <Link
                      key={biz.href}
                      href={biz.href}
                      role="menuitem"
                      onClick={() => setOpenDropdownPath(null)}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={cn(
                        'block rounded-lg px-3.5 py-2.5 transition-colors duration-150 hover:bg-[var(--surface-subtle)]',
                        isCurrent && 'bg-[var(--surface-subtle)]'
                      )}
                    >
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {biz.label}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {biz.description}
                      </p>
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>
        </nav>

        {/* Zone 3: Primary Contact CTA & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:block">
            <Button
              href={siteContent.navigation.contactButton.href}
              variant="primary"
              size="sm"
            >
              {siteContent.navigation.contactButton.label}
            </Button>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() =>
              setOpenMobilePath((prev) => (prev === pathname ? null : pathname))
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-subtle)] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[var(--border-subtle)] bg-[var(--surface-page)] px-4 py-5 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="space-y-1">
            {siteContent.navigation.primaryLinks.map((item) => {
              const isActive = pathname === normalizePath(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors',
                    isActive
                      ? 'bg-[var(--surface-subtle)] text-[var(--accent-text)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-3 pb-1">
              <p className="px-3 text-xs font-semibold text-[var(--text-secondary)]">
                {siteContent.navigation.businessesDropdownLabel}
              </p>
              <div className="mt-1 space-y-1">
                <Link
                  href={siteContent.navigation.businessesOverviewLink.href}
                  aria-current={pathname === '/businesses/' ? 'page' : undefined}
                  className={cn(
                    'flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors',
                    pathname === '/businesses/'
                      ? 'bg-[var(--surface-subtle)] text-[var(--accent-text)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]'
                  )}
                >
                  {siteContent.navigation.businessesOverviewLink.label}
                </Link>

                {siteContent.navigation.businessLinks.map((biz) => {
                  const isActive = pathname === normalizePath(biz.href);
                  return (
                    <Link
                      key={biz.href}
                      href={biz.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'flex min-h-[44px] items-center rounded-lg px-3 pl-5 text-base font-medium transition-colors',
                        isActive
                          ? 'bg-[var(--surface-subtle)] text-[var(--accent-text)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]'
                      )}
                    >
                      {biz.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="pt-4">
              <Button
                href={siteContent.navigation.contactButton.href}
                variant="primary"
                size="md"
                className="w-full"
              >
                {siteContent.navigation.contactButton.label}
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
