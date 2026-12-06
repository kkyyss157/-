import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  brandName: string;
  onOpenStudio: () => void;
}

const NAV_ITEMS = [
  { href: '#overview', label: '단지소개' },
  { href: '#location', label: '입지프리미엄' },
  { href: '#units', label: '타입안내' },
  { href: '#news', label: '분양소식' },
  { href: '#sms-register', label: '관심고객' },
];

export function Header({ brandName, onOpenStudio }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-[Verdana] text-lg font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm"
        >
          {brandName}
        </a>

        {/* Zone 2: 5 single-line text nav links */}
        <nav
          aria-label="주 메뉴"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[var(--text-primary)] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[var(--accent-primary)] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('#sms-register')}
            style={{
              backgroundColor: 'var(--accent-primary)',
              borderRadius: 'var(--radius-btn)',
            }}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center px-5 py-2 text-xs font-semibold tracking-wide text-white transition-transform duration-150 hover:brightness-110 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            관심고객 등록
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--border-hairline)] text-[var(--text-primary)] cursor-pointer"
            style={{ borderRadius: 'var(--radius-btn)' }}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-5">
          <nav className="flex flex-col gap-3" aria-label="모바일 메뉴">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] border-b border-[var(--border-hairline)]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleNavClick('#sms-register')}
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  borderRadius: 'var(--radius-btn)',
                }}
                className="min-h-[44px] w-full px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                관심고객 문자 알림 신청
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenStudio();
                }}
                className="min-h-[44px] w-full border border-[var(--border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] cursor-pointer"
                style={{ borderRadius: 'var(--radius-btn)' }}
              >
                사이트 · 게시글 · 디자인 관리
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
