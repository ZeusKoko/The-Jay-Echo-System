'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '@/content/site-content';
import { cn } from '@/lib/utils';

type IntroPhase =
  | 'idle'
  | 'blank'
  | 'wordmark'
  | 'mosaic'
  | 'exiting'
  | 'dismissed';

export const REPLAY_INTRO_EVENT = 'jay:replay-intro';

export function IntroCurtain() {
  const [phase, setPhase] = useState<IntroPhase>('blank');
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const dismissNow = useCallback(() => {
    clearTimers();
    setPhase('exiting');
    const exitTimer = window.setTimeout(() => {
      setPhase('dismissed');
    }, 500);
    timersRef.current.push(exitTimer);
  }, [clearTimers]);

  const startSequence = useCallback(() => {
    clearTimers();

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setPhase('dismissed');
      return;
    }

    setPhase('blank');

    const t1 = window.setTimeout(() => setPhase('wordmark'), 320);
    const t2 = window.setTimeout(() => setPhase('mosaic'), 1550);
    const t3 = window.setTimeout(() => setPhase('exiting'), 4150);
    const t4 = window.setTimeout(() => setPhase('dismissed'), 4700);

    timersRef.current = [t1, t2, t3, t4];
  }, [clearTimers]);

  useEffect(() => {
    const startTimer = window.setTimeout(() => {
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.has('replay')) {
          url.searchParams.delete('replay');
          window.history.replaceState({}, '', url.pathname + url.search);
        }
      } catch {
        // Ignore URL cleanup errors
      }
      startSequence();
    }, 0);

    function handleReplay() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      startSequence();
    }

    window.addEventListener(REPLAY_INTRO_EVENT, handleReplay);
    return () => {
      window.clearTimeout(startTimer);
      clearTimers();
      window.removeEventListener(REPLAY_INTRO_EVENT, handleReplay);
    };
  }, [clearTimers, startSequence]);

  useEffect(() => {
    if (
      phase === 'blank' ||
      phase === 'wordmark' ||
      phase === 'mosaic' ||
      phase === 'exiting'
    ) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      function handleKeyDown(event: KeyboardEvent) {
        if (event.key === 'Escape') {
          dismissNow();
        }
      }
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
    return undefined;
  }, [phase, dismissNow]);

  if (phase === 'idle' || phase === 'dismissed') {
    return null;
  }

  const {
    wordmark,
    sublabel,
    kicker,
    skipLabel,
    verticalTrack,
    topHorizontalTrack,
    bottomHorizontalTrack,
  } = siteContent.introSequence;

  const isMosaicVisible = phase === 'mosaic' || phase === 'exiting';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="The Jay Ecosystem introduction"
      className={cn(
        'fixed inset-0 z-50 overflow-hidden bg-[#f9f8f5] text-[#0f1f3d] transition-[opacity,transform] duration-500 ease-out',
        phase === 'exiting'
          ? 'pointer-events-none opacity-0 -translate-y-3'
          : 'opacity-100 translate-y-0'
      )}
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

      {/* Minimal Top Bar with Skip Control */}
      <div className="relative z-30 mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <span className="font-display text-xs font-semibold tracking-wide text-[#475569]">
          {kicker}
        </span>

        <button
          type="button"
          onClick={dismissNow}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#e3e0d8] bg-white/90 px-4 py-2 text-sm font-medium text-[#0f1f3d] transition-colors hover:border-[#0f1f3d] hover:bg-white cursor-pointer"
        >
          <span>{skipLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Beat 1 & 2: Swiss Wordmark Lockup (Fades out as mosaic slides in) */}
      <div
        className={cn(
          'absolute inset-0 z-20 flex items-center justify-center px-6 transition-all duration-500 ease-out',
          phase === 'wordmark'
            ? 'opacity-100 scale-100'
            : 'pointer-events-none opacity-0 scale-[0.98]'
        )}
      >
        {phase !== 'blank' ? (
          <div className="animate-jay-wordmark max-w-4xl text-center">
            <p className="font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#0f1f3d]">
              {wordmark}
            </p>
            <p className="mt-5 text-sm font-medium tracking-wide text-[#d14326] sm:text-base">
              {sublabel}
            </p>
          </div>
        ) : null}
      </div>

      {/* Beat 3: Multi-Directional Slideshow Photo Grid */}
      <div
        aria-hidden={!isMosaicVisible}
        className={cn(
          'absolute inset-0 top-[76px] z-10 mx-auto max-w-7xl px-4 pb-6 transition-opacity duration-500 sm:px-6 lg:px-8',
          isMosaicVisible ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
      >
        <div className="grid h-full grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Left Panel: Persistent Swiss Editorial Lockup (Inspired by Kove split screen) */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#e3e0d8] bg-white p-6 sm:p-8 lg:col-span-5">
            <div className="text-xs font-medium text-[#475569]">
              Jay Media · JayCares · JayLinks Networks
            </div>

            <div className="my-6 space-y-3">
              <p className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-[#0f1f3d] sm:text-5xl">
                {wordmark}
              </p>
              <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                {sublabel}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[#e3e0d8] pt-4 text-xs text-[#475569]">
              <span>Entering homepage</span>
              <span className="font-semibold text-[#d14326]">2026</span>
            </div>
          </div>

          {/* Right Panel: Multi-Directional Photo Tracks (Down + Left + Right) */}
          <div className="grid h-full grid-cols-1 gap-4 overflow-hidden lg:col-span-7 lg:grid-cols-12">
            {/* Track 1: Vertical Column Moving Down */}
            <div className="relative hidden overflow-hidden rounded-2xl border border-[#e3e0d8] bg-[#0f1f3d] lg:col-span-5 lg:block">
              <div className="animate-mosaic-down flex flex-col gap-3 p-3">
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
                      priority={idx < 2}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Tracks 2 & 3: Stacked Horizontal Rows Moving Left & Right */}
            <div className="flex h-full flex-col gap-4 overflow-hidden lg:col-span-7">
              {/* Upper Row: Moving Left */}
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#e3e0d8] bg-white">
                <div className="animate-mosaic-left flex h-full w-max items-stretch gap-3 p-3">
                  {[...topHorizontalTrack, ...topHorizontalTrack].map(
                    (tile, idx) => (
                      <div
                        key={`${tile.src}-top-${idx}`}
                        className="relative h-full min-h-[150px] w-56 shrink-0 overflow-hidden rounded-xl sm:w-64"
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
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#e3e0d8] bg-white">
                <div className="animate-mosaic-right flex h-full w-max items-stretch gap-3 p-3">
                  {[...bottomHorizontalTrack, ...bottomHorizontalTrack].map(
                    (tile, idx) => (
                      <div
                        key={`${tile.src}-bot-${idx}`}
                        className="relative h-full min-h-[150px] w-56 shrink-0 overflow-hidden rounded-xl sm:w-64"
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
