import { useState } from 'react';
import { Check, ExternalLink, Phone, Share2, SlidersHorizontal } from 'lucide-react';
import type { SiteContentConfig } from '../types.ts';

interface FooterProps {
  content: SiteContentConfig;
  onOpenStudio: () => void;
}

export function Footer({ content, onOpenStudio }: FooterProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const handleCopySiteLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    }
  };

  return (
    <footer className="bg-[var(--bg-canvas)] pt-16 pb-12">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Highlighted Main Representative Number 1800-6679 Bar */}
        <div
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-7 py-8 sm:px-10"
          style={{ borderRadius: 'var(--radius-card)' }}
        >
          <div>
            <p
              className="text-xs font-semibold tracking-[0.16em]"
              style={{ color: 'var(--accent-primary)' }}
            >
              OFFICIAL SALES GALLERY
            </p>
            <h2 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              {content.brandName} 분양 상담 및 방문 예약
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              {content.modelHouseAddress}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={`tel:${content.phoneMain}`}
              className="inline-flex items-center gap-3 text-left group"
            >
              <span
                className="inline-flex h-12 w-12 items-center justify-center border border-[var(--border-strong)] bg-[var(--accent-soft)]"
                style={{ borderRadius: 'var(--radius-btn)', color: 'var(--accent-primary)' }}
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs text-[var(--text-muted)]">대표문의번호</span>
                <span className="block font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] tabular-nums group-hover:text-[var(--accent-primary)] transition-colors">
                  {content.phoneMain}
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Links, Social Media Channels & Business Info */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-b border-[var(--border-hairline)] pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
              {content.brandName}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              {content.businessName}
              <br />
              본 홈페이지의 CG 및 이미지는 소비자의 이해를 돕기 위해 제작된 것으로 실제 시공 시 인·허가 과정에 따라 일부 변경될 수 있습니다.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[var(--text-muted)]">
              소셜 미디어 연동
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
              <a
                href={content.socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between border border-[var(--border-hairline)] px-3.5 py-2.5 text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] transition-colors"
                style={{ borderRadius: 'var(--radius-btn)' }}
              >
                <span>인스타그램</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={content.socialLinks.youtube}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between border border-[var(--border-hairline)] px-3.5 py-2.5 text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] transition-colors"
                style={{ borderRadius: 'var(--radius-btn)' }}
              >
                <span>유튜브 채널</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={content.socialLinks.blog}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between border border-[var(--border-hairline)] px-3.5 py-2.5 text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] transition-colors"
                style={{ borderRadius: 'var(--radius-btn)' }}
              >
                <span>네이버 블로그</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={content.socialLinks.kakaoChannel}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between border border-[var(--border-hairline)] px-3.5 py-2.5 text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] transition-colors"
                style={{ borderRadius: 'var(--radius-btn)' }}
              >
                <span>카카오톡 채널</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[var(--text-muted)]">
                페이지 공유 및 관리
              </p>
              <div className="mt-3 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleCopySiteLink}
                  style={{ borderRadius: 'var(--radius-btn)' }}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  {copiedUrl ? (
                    <Check className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                  ) : (
                    <Share2 className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedUrl ? '홈페이지 주소 복사됨' : '홈페이지 링크 공유'}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenStudio}
                  style={{ borderRadius: 'var(--radius-btn)' }}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>콘텐츠 · 디자인 · SEO 스튜디오</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & 1800-6679 Final Line */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>© 2026 {content.brandName}. All rights reserved.</p>
          <a
            href={`tel:${content.phoneMain}`}
            className="font-semibold text-[var(--text-primary)] tabular-nums hover:underline"
          >
            대표번호 {content.phoneMain}
          </a>
        </div>
      </div>
    </footer>
  );
}
