'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'motion/react';
import { siteContent } from '@/content/site-content';

type HeroStage = 'blank' | 'wordmark' | 'settled';

export const REPLAY_INTRO_EVENT = 'jay:replay-intro';

function snapScrollToTop() {
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export function EcosystemHero() {
  const [stage, setStage] = useState<HeroStage>('blank');
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const settleNow = useCallback(() => {
    clearTimers();
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    snapScrollToTop();
    setStage('settled');
  }, [clearTimers]);

  const startTransition = useCallback(() => {
    clearTimers();
    snapScrollToTop();

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setStage('settled');
      return;
    }

    setStage('blank');
    const t1 = window.setTimeout(() => setStage('wordmark'), 320);
    const t2 = window.setTimeout(() => {
      snapScrollToTop();
      setStage('settled');
    }, 1550);
    timersRef.current = [t1, t2];
  }, [clearTimers]);

  useEffect(() => {
    const initTimer = window.setTimeout(() => {
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.has('replay')) {
          url.searchParams.delete('replay');
          window.history.replaceState({}, '', url.pathname + url.search);
        }
      } catch {
        // Ignore URL cleanup errors
      }
      startTransition();
    }, 0);

    function handleReplay() {
      snapScrollToTop();
      startTransition();
    }

    window.addEventListener(REPLAY_INTRO_EVENT, handleReplay);
    return () => {
      window.clearTimeout(initTimer);
      clearTimers();
      window.removeEventListener(REPLAY_INTRO_EVENT, handleReplay);
    };
  }, [clearTimers, startTransition]);

  useEffect(() => {
    if (stage === 'settled') {
      snapScrollToTop();
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        settleNow();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [stage, settleNow]);

  const {
    wordmark,
    kicker: introKicker,
    skipLabel,
    verticalTrack,
    topHorizontalTrack,
    bottomHorizontalTrack,
  } = siteContent.introSequence;

  const { hero } = siteContent.homePage;

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        {/* Full-Screen Off-White Opening Overlay (Hides Header until Hero Settles) */}
        <AnimatePresence>
          {stage !== 'settled' ? (
            <motion.div
              key="opening-overlay"
              role="dialog"
              aria-modal="true"
              aria-label="The Jay Ecosystem loading introduction"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#f9f8f5] text-[#0f1f3d]"
            >
              {/* Subtle Swiss Architectural Vertical Grid Lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
              >
                <div className="grid h-full grid-cols-2 md:grid-cols-4">
                  <div className="border-l border-[rgba(15,31,61,0.06)]" />
                  <div className="border-l border-[rgba(15,31,61,0.06)]" />
                  <div className="hidden border-l border-[rgba(15,31,61,0.06)] md:block" />
                  <div className="hidden border-x border-[rgba(15,31,61,0.06)] md:block" />
                </div>
              </div>

              {/* Minimal Top Bar inside Opening Screen */}
              <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
                <span className="font-display text-xs font-semibold tracking-wide text-[#475569]">
                  {introKicker}
                </span>

                <button
                  type="button"
                  onClick={settleNow}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#e3e0d8] bg-white px-4 py-2 text-xs font-medium text-[#0f1f3d] transition-colors hover:border-[#0f1f3d] cursor-pointer"
                >
                  <span>{skipLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Center Stage: Blank -> Centered Swiss Wordmark */}
              <div className="relative z-10 flex flex-1 items-center justify-center px-6 text-center">
                {stage === 'wordmark' ? (
                  <motion.div
                    layoutId="ecosystem-hero-wordmark"
                    layout="position"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h1 className="font-display text-[clamp(2.85rem,8.5vw,6.25rem)] font-bold leading-[0.95] tracking-[-0.04em] text-[#0f1f3d]">
                      {wordmark}
                    </h1>
                  </motion.div>
                ) : null}
              </div>

              <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 text-xs text-[#475569] sm:px-6 lg:px-8">
                <span>Jay Media · JayCares · JayLinks Networks</span>
                <span className="font-semibold text-[#d14326]">2026</span>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Permanent Split Hero: Wordmark Alone Left + Multi-Directional Business Grid Right */}
        <section
          aria-label="The Jay Ecosystem hero"
          className="relative overflow-hidden border-b border-[var(--border-subtle)]"
        >
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
            <div className="grid min-h-[540px] grid-cols-1 gap-5 md:h-[calc(100svh-48px)] md:min-h-[520px] md:max-h-[820px] md:grid-cols-12">
              {/* Left Column: Minimal Inline Nav Top + Wordmark Alone Center */}
              <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 sm:p-8 lg:p-10 md:col-span-5">
                <nav
                  aria-label="Primary navigation"
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs font-medium tracking-wide text-[var(--text-secondary)]"
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <Link
                      href="/media/"
                      className="py-1 transition-colors hover:text-[var(--accent-text)] hover:underline whitespace-nowrap"
                    >
                      Jay Media
                    </Link>
                    <span aria-hidden="true">·</span>
                    <Link
                      href="/cares/"
                      className="py-1 transition-colors hover:text-[var(--accent-text)] hover:underline whitespace-nowrap"
                    >
                      JayCares
                    </Link>
                    <span aria-hidden="true">·</span>
                    <Link
                      href="/links/"
                      className="py-1 transition-colors hover:text-[var(--accent-text)] hover:underline whitespace-nowrap"
                    >
                      JayLinks Networks
                    </Link>
                  </div>

                  <div className="flex items-center gap-x-3">
                    <Link
                      href="/about/"
                      className="py-1 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)] hover:underline whitespace-nowrap"
                    >
                      About
                    </Link>
                    <Link
                      href="/contact/"
                      className="py-1 font-semibold text-[var(--accent-text)] transition-colors hover:underline whitespace-nowrap"
                    >
                      Contact
                    </Link>
                  </div>
                </nav>

                <div className="my-10 flex items-center md:my-0">
                  {stage === 'settled' ? (
                    <motion.div
                      layoutId="ecosystem-hero-wordmark"
                      layout="position"
                      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <h1 className="font-display text-[clamp(2.35rem,4.5vw,4.1rem)] font-bold leading-[0.96] tracking-[-0.04em] text-[var(--text-primary)]">
                        {wordmark}
                      </h1>
                    </motion.div>
                  ) : (
                    <div aria-hidden="true" className="h-24" />
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-secondary)]">
                  <a
                    href="#vision-intro"
                    className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--text-primary)]"
                  >
                    <span>{hero.scrollHint}</span>
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <span className="font-semibold text-[var(--accent-text)]">
                    2026
                  </span>
                </div>
              </div>

              {/* Right Column: Permanent Multi-Directional Business Photo Grid */}
              <motion.div
                initial={false}
                animate={
                  stage === 'settled'
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: 32 }
                }
                transition={{
                  duration: 0.75,
                  delay: 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="grid h-full min-h-[360px] grid-cols-1 gap-4 overflow-hidden md:col-span-7 md:grid-cols-12"
              >
                {/* Track 1: Vertical Column Moving Down */}
                <div className="relative hidden overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-contrast)] lg:col-span-5 lg:block">
                  <div className="animate-mosaic-down flex flex-col gap-3 px-3 pt-3 pb-0">
                    {[...verticalTrack, ...verticalTrack].map((tile, idx) => (
                      <div
                        key={`${tile.src}-${idx}`}
                        className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl"
                      >
                        <Image
                          src={tile.src}
                          alt={tile.alt}
                          fill
                          sizes="280px"
                          className="object-cover"
                          priority={idx < 3}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tracks 2 & 3: Stacked Horizontal Rows Moving Left & Right */}
                <div className="flex h-full flex-col gap-4 overflow-hidden md:col-span-12 lg:col-span-7">
                  {/* Upper Row: Moving Left */}
                  <div className="relative flex-1 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)]">
                    <div className="animate-mosaic-left flex h-full w-max items-stretch gap-3 py-3 pl-3 pr-0">
                      {[...topHorizontalTrack, ...topHorizontalTrack].map(
                        (tile, idx) => (
                          <div
                            key={`${tile.src}-top-${idx}`}
                            className="relative h-full min-h-[155px] w-52 shrink-0 overflow-hidden rounded-xl sm:w-64"
                          >
                            <Image
                              src={tile.src}
                              alt={tile.alt}
                              fill
                              sizes="260px"
                              className="object-cover"
                              priority={idx < 2}
                            />
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Lower Row: Moving Right */}
                  <div className="relative flex-1 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)]">
                    <div className="animate-mosaic-right flex h-full w-max items-stretch gap-3 py-3 pl-3 pr-0">
                      {[
                        ...bottomHorizontalTrack,
                        ...bottomHorizontalTrack,
                      ].map((tile, idx) => (
                        <div
                          key={`${tile.src}-bot-${idx}`}
                          className="relative h-full min-h-[155px] w-52 shrink-0 overflow-hidden rounded-xl sm:w-64"
                        >
                          <Image
                            src={tile.src}
                            alt={tile.alt}
                            fill
                            sizes="260px"
                            className="object-cover"
                            priority={idx < 2}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </LayoutGroup>
    </MotionConfig>
  );
}
