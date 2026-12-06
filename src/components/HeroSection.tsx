import { ArrowRight, SlidersHorizontal } from 'lucide-react';
import type { SiteContentConfig } from '../types.ts';
import { ResilientImage } from './ResilientImage.tsx';

interface HeroSectionProps {
  content: SiteContentConfig;
  onOpenStudio: () => void;
}

export function HeroSection({ content, onOpenStudio }: HeroSectionProps) {
  const scrollToSms = () => {
    const el = document.getElementById('sms-register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="top" className="relative">
      {/* Full-bleed Architectural Hero Viewport */}
      <div className="relative min-h-[78vh] lg:min-h-[82vh] flex items-end overflow-hidden border-b border-[var(--border-hairline)]">
        <div className="absolute inset-0">
          <ResilientImage
            src={content.heroImage}
            alt={`${content.brandName} 투시도`}
            fallbackTitle={content.brandName}
            className="h-full w-full object-cover object-center"
          />
          {/* Measured gradient scrim for WCAG AA contrast */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,6,9,0.45) 0%, rgba(6,6,9,0.58) 45%, rgba(6,6,9,0.95) 100%)',
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 80% 20%, var(--accent-soft) 0%, transparent 55%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pb-16 pt-28 lg:pb-20">
          <div className="max-w-3xl">
            <p
              className="mb-4 text-xs sm:text-sm font-medium tracking-[0.14em]"
              style={{ color: 'var(--accent-primary)' }}
            >
              {content.heroEyebrow}
            </p>
            <h1
              className="font-display text-balance font-semibold tracking-tight text-white whitespace-pre-line"
              style={{
                fontSize: 'clamp(2.25rem, 4.3vw, 3.85rem)',
                lineHeight: 1.18,
              }}
            >
              {content.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#d4d2e0]">
              {content.heroSubtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToSms}
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  borderRadius: 'var(--radius-btn)',
                }}
                className="inline-flex min-h-[48px] items-center gap-2.5 px-7 py-3 text-sm font-semibold text-white transition-all duration-150 hover:brightness-110 active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{content.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenStudio}
                style={{ borderRadius: 'var(--radius-btn)' }}
                className="inline-flex min-h-[48px] items-center gap-2 border border-white/20 bg-black/45 px-5 py-3 text-sm font-medium text-white/90 backdrop-blur-sm transition-colors duration-150 hover:border-white/40 hover:bg-black/65 cursor-pointer whitespace-nowrap shrink-0"
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                <span>콘텐츠 · 디자인 편집</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Architectural Overview Strip */}
      <div id="overview" className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 divide-y divide-[var(--border-hairline)] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {content.overviewStats.map((stat) => (
            <div key={stat.id} className="px-6 py-7 lg:py-8">
              <p className="text-xs font-medium tracking-wider text-[var(--text-muted)]">
                {stat.label}
              </p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
