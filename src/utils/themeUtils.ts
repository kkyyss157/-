import type { SeoConfig, SiteThemeConfig } from '../types.ts';

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function darkenHex(hex: string, amount: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return '#7c3aed';
  const r = Math.max(0, Math.round(rgb.r * (1 - amount)));
  const g = Math.max(0, Math.round(rgb.g * (1 - amount)));
  const b = Math.max(0, Math.round(rgb.b * (1 - amount)));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

export function applyThemeToDocument(theme: SiteThemeConfig): void {
  const root = document.documentElement;

  if (theme.themeMode === 'light') {
    root.classList.remove('dark');
    root.style.setProperty('--bg-canvas', '#f7f6fb');
    root.style.setProperty('--bg-surface', '#ffffff');
    root.style.setProperty('--bg-surface-elevated', '#efedf6');
    root.style.setProperty('--text-primary', '#12101a');
    root.style.setProperty('--text-secondary', '#4d4861');
    root.style.setProperty('--text-muted', '#78728c');
    root.style.setProperty('--border-hairline', 'rgba(18, 16, 26, 0.1)');
    root.style.setProperty('--border-strong', 'rgba(18, 16, 26, 0.18)');
  } else if (theme.themeMode === 'amethyst') {
    root.classList.add('dark');
    root.style.setProperty('--bg-canvas', '#090612');
    root.style.setProperty('--bg-surface', '#120d1f');
    root.style.setProperty('--bg-surface-elevated', '#1a132b');
    root.style.setProperty('--text-primary', '#f8f7fc');
    root.style.setProperty('--text-secondary', '#b2acc7');
    root.style.setProperty('--text-muted', '#787194');
    root.style.setProperty('--border-hairline', 'rgba(216, 180, 254, 0.12)');
    root.style.setProperty('--border-strong', 'rgba(216, 180, 254, 0.22)');
  } else {
    // obsidian (default deep black)
    root.classList.add('dark');
    root.style.setProperty('--bg-canvas', '#060609');
    root.style.setProperty('--bg-surface', '#0d0d13');
    root.style.setProperty('--bg-surface-elevated', '#15151f');
    root.style.setProperty('--text-primary', '#f7f6fb');
    root.style.setProperty('--text-secondary', '#a6a3b8');
    root.style.setProperty('--text-muted', '#706d82');
    root.style.setProperty('--border-hairline', 'rgba(255, 255, 255, 0.09)');
    root.style.setProperty('--border-strong', 'rgba(255, 255, 255, 0.17)');
  }

  const rgb = hexToRgb(theme.accentColor) ?? { r: 139, g: 92, b: 246 };
  root.style.setProperty('--accent-primary', theme.accentColor);
  root.style.setProperty('--accent-hover', darkenHex(theme.accentColor, 0.14));
  root.style.setProperty('--accent-soft', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.14)`);
  root.style.setProperty('--accent-glow', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.3)`);

  if (theme.fontPreset === 'pretendard-modern') {
    root.style.setProperty(
      '--font-display',
      "'Pretendard', 'Plus Jakarta Sans', -apple-system, sans-serif",
    );
    root.style.setProperty(
      '--font-body',
      "'Pretendard', 'Plus Jakarta Sans', -apple-system, sans-serif",
    );
  } else if (theme.fontPreset === 'gowun-editorial') {
    root.style.setProperty('--font-display', "'Gowun Batang', 'Noto Serif KR', serif");
    root.style.setProperty('--font-body', "'Pretendard', -apple-system, sans-serif");
  } else {
    root.style.setProperty('--font-display', "'Noto Serif KR', 'Pretendard', serif");
    root.style.setProperty('--font-body', "'Pretendard', -apple-system, sans-serif");
  }

  if (theme.radiusPreset === 'sharp') {
    root.style.setProperty('--radius-card', '2px');
    root.style.setProperty('--radius-btn', '2px');
  } else if (theme.radiusPreset === 'soft') {
    root.style.setProperty('--radius-card', '14px');
    root.style.setProperty('--radius-btn', '10px');
  } else {
    root.style.setProperty('--radius-card', '8px');
    root.style.setProperty('--radius-btn', '6px');
  }
}

export function applySeoToDocument(seo: SeoConfig, brandName: string, phoneMain: string): void {
  if (seo.title) {
    document.title = seo.title;
  }

  const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
    if (!content) return;
    let el = document.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  upsertMeta('name', 'description', seo.description);
  upsertMeta('name', 'keywords', seo.keywords);
  upsertMeta('property', 'og:title', seo.ogTitle || seo.title);
  upsertMeta('property', 'og:description', seo.ogDescription || seo.description);
  upsertMeta('property', 'og:image', seo.ogImage);
  upsertMeta('name', 'twitter:title', seo.ogTitle || seo.title);
  upsertMeta('name', 'twitter:description', seo.ogDescription || seo.description);
  upsertMeta('name', 'twitter:image', seo.ogImage);

  const canonical = seo.canonicalUrl || window.location.origin + window.location.pathname;
  let linkEl = document.querySelector('link[rel="canonical"]');
  if (!linkEl) {
    linkEl = document.createElement('link');
    linkEl.setAttribute('rel', 'canonical');
    document.head.appendChild(linkEl);
  }
  linkEl.setAttribute('href', canonical);

  const schemaEl = document.getElementById('schema-jsonld');
  if (schemaEl) {
    schemaEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ApartmentComplex',
      name: brandName,
      description: seo.description,
      telephone: phoneMain,
      url: canonical,
      address: {
        '@type': 'PostalAddress',
        addressLocality: '춘천시',
        addressRegion: '강원특별자치도',
        addressCountry: 'KR',
      },
    });
  }
}
