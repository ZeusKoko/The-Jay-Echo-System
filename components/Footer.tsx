'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { RotateCcw } from 'lucide-react';
import { REPLAY_INTRO_EVENT } from '@/components/EcosystemHero';
import { siteContent } from '@/content/site-content';

export function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  function handleReplayIntro() {
    if (pathname === '/') {
      window.dispatchEvent(new CustomEvent(REPLAY_INTRO_EVENT));
    } else {
      router.push('/?replay=1');
    }
  }

  return (
    <footer className="border-t border-[var(--border-contrast)] bg-[var(--surface-contrast)] text-[var(--text-on-contrast)]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Umbrella Wordmark */}
          <div className="space-y-3">
            <Link
              href="/"
              className="font-display text-lg font-bold tracking-tight text-[var(--text-on-contrast)]"
            >
              {siteContent.brand.name}
            </Link>
            <p className="text-xs font-medium text-[var(--text-muted-on-contrast)]">
              {siteContent.brand.logoPlaceholderLabel}
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-muted-on-contrast)]">
              {siteContent.brand.tagline}
            </p>
          </div>

          {/* Column 2: All 7 Pages */}
          <div className="space-y-3">
            <h2 className="font-display text-sm font-semibold text-[var(--text-on-contrast)]">
              Pages
            </h2>
            <ul className="space-y-2 text-sm">
              {siteContent.navigation.allPagesForFooter.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-0.5 text-[var(--text-muted-on-contrast)] transition-colors hover:text-[var(--text-on-contrast)] hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Central Contact Details */}
          <div className="space-y-3">
            <h2 className="font-display text-sm font-semibold text-[var(--text-on-contrast)]">
              Contact
            </h2>
            <ul className="space-y-2 text-sm text-[var(--text-muted-on-contrast)]">
              <li>
                <a
                  href={`mailto:${siteContent.contactInfo.email}`}
                  className="inline-block py-0.5 transition-colors hover:text-[var(--text-on-contrast)] hover:underline"
                >
                  {siteContent.contactInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={siteContent.contactInfo.phoneHref}
                  className="inline-block py-0.5 transition-colors hover:text-[var(--text-on-contrast)] hover:underline"
                >
                  {siteContent.contactInfo.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteContent.contactInfo.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-0.5 transition-colors hover:text-[var(--text-on-contrast)] hover:underline"
                >
                  {siteContent.contactInfo.whatsappLabel}
                </a>
              </li>
              <li className="pt-1 text-xs leading-relaxed">
                {siteContent.contactInfo.location}
              </li>
            </ul>
          </div>

          {/* Column 4: Social Links */}
          <div className="space-y-3">
            <h2 className="font-display text-sm font-semibold text-[var(--text-on-contrast)]">
              Social
            </h2>
            <ul className="space-y-2 text-sm">
              {siteContent.contactInfo.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="inline-block py-0.5 text-[var(--text-muted-on-contrast)] transition-colors hover:text-[var(--text-on-contrast)] hover:underline"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-8 text-xs text-[var(--text-muted-on-contrast)] sm:flex-row sm:items-center sm:justify-between">
          <p>{siteContent.brand.copyright}</p>
          <div className="flex flex-wrap items-center gap-6">
            <span>{siteContent.contactInfo.hours}</span>
            <button
              type="button"
              onClick={handleReplayIntro}
              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[var(--text-on-contrast)] transition-opacity hover:opacity-80 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{siteContent.introSequence.replayLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
