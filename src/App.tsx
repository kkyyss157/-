import { useCallback, useEffect, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { LocationAndCommunity } from './components/LocationAndCommunity.tsx';
import { PostsSection } from './components/PostsSection.tsx';
import { SmsLeadSection } from './components/SmsLeadSection.tsx';
import { StudioDrawer } from './components/StudioDrawer.tsx';
import type { StudioTab } from './components/StudioDrawer.tsx';
import { DEFAULT_SITE_BUNDLE, DEFAULT_SMS_LEADS } from './data/defaultSiteData.ts';
import type { PostItem, SiteBundle, SmsLead } from './types.ts';
import { applySeoToDocument, applyThemeToDocument } from './utils/themeUtils.ts';

const LOCAL_STORAGE_KEY = 'dongmun_east_chuncheon_bundle_v1';

function mergeBundleWithDefaults(raw: Partial<SiteBundle> | null | undefined): SiteBundle {
  if (!raw || typeof raw !== 'object') return DEFAULT_SITE_BUNDLE;
  return {
    theme: {
      ...DEFAULT_SITE_BUNDLE.theme,
      ...(raw.theme ?? {}),
    },
    content: {
      ...DEFAULT_SITE_BUNDLE.content,
      ...(raw.content ?? {}),
      socialLinks: {
        ...DEFAULT_SITE_BUNDLE.content.socialLinks,
        ...(raw.content?.socialLinks ?? {}),
      },
    },
    seo: {
      ...DEFAULT_SITE_BUNDLE.seo,
      ...(raw.seo ?? {}),
    },
    posts: Array.isArray(raw.posts) ? raw.posts : DEFAULT_SITE_BUNDLE.posts,
  };
}

export default function App() {
  const [bundle, setBundle] = useState<SiteBundle>(DEFAULT_SITE_BUNDLE);
  const [leads, setLeads] = useState<SmsLead[]>(DEFAULT_SMS_LEADS);
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioTab, setStudioTab] = useState<StudioTab>('posts');
  const [editingPost, setEditingPost] = useState<PostItem | null>(null);
  const [preselectedUnit, setPreselectedUnit] = useState<string | undefined>(undefined);

  // Hydrate initial bundle + leads from Express API (falling back to localStorage)
  useEffect(() => {
    let active = true;
    async function loadInitial() {
      try {
        const [siteRes, leadsRes] = await Promise.all([
          fetch('/api/site'),
          fetch('/api/leads'),
        ]);
        if (siteRes.ok && active) {
          const siteData = await siteRes.json();
          if (siteData.bundle) {
            setBundle(mergeBundleWithDefaults(siteData.bundle));
          }
        }
        if (leadsRes.ok && active) {
          const leadsData = await leadsRes.json();
          if (Array.isArray(leadsData.leads)) {
            setLeads(leadsData.leads);
          }
        }
      } catch {
        try {
          const cached = localStorage.getItem(LOCAL_STORAGE_KEY);
          if (cached && active) {
            setBundle(mergeBundleWithDefaults(JSON.parse(cached) as Partial<SiteBundle>));
          }
        } catch {
          // Use default bundle
        }
      }
    }
    loadInitial();
    return () => {
      active = false;
    };
  }, []);

  // Apply theme CSS variables and SEO metadata in real time
  useEffect(() => {
    applyThemeToDocument(bundle.theme);
  }, [bundle.theme]);

  useEffect(() => {
    applySeoToDocument(bundle.seo, bundle.content.brandName, bundle.content.phoneMain);
  }, [bundle.seo, bundle.content.brandName, bundle.content.phoneMain]);

  const handleUpdateBundle = useCallback((next: SiteBundle) => {
    setBundle(next);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }, []);

  const handleSaveBundle = useCallback(async (next: SiteBundle) => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
      const res = await fetch('/api/site', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.bundle) setBundle(data.bundle);
      }
    } catch {
      // LocalStorage persistence already applied
    }
  }, []);

  const handleResetBundle = useCallback(async () => {
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      const res = await fetch('/api/site/reset', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        if (data.bundle) {
          setBundle(data.bundle);
          return;
        }
      }
    } catch {
      // Fallback
    }
    setBundle(structuredClone(DEFAULT_SITE_BUNDLE));
  }, []);

  const handleSavePost = useCallback(
    async (postInput: Partial<PostItem> & { id?: string }) => {
      if (postInput.id) {
        // Update existing post
        const updatedPosts = bundle.posts.map((p) =>
          p.id === postInput.id ? { ...p, ...postInput, id: p.id } : p,
        );
        const next = { ...bundle, posts: updatedPosts };
        setBundle(next);
        try {
          await fetch(`/api/posts/${postInput.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(postInput),
          });
        } catch {
          // keep local state
        }
      } else {
        // Create new post
        const localNew: PostItem = {
          id: `post-${Date.now()}`,
          title: postInput.title || '새 공지사항',
          category: postInput.category ?? '분양공고',
          summary: postInput.summary || '',
          content: postInput.content || '',
          imageUrl:
            postInput.imageUrl || '/src/assets/images/news_modelhouse_1796530028413.jpg',
          author: postInput.author || '분양홍보팀',
          publishedAt: new Date().toISOString().slice(0, 10),
          views: 1,
          pinned: Boolean(postInput.pinned),
        };
        try {
          const res = await fetch('/api/posts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(postInput),
          });
          if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data.posts)) {
              setBundle((prev) => ({ ...prev, posts: data.posts }));
              return;
            }
          }
        } catch {
          // fallback below
        }
        setBundle((prev) => ({ ...prev, posts: [localNew, ...prev.posts] }));
      }
    },
    [bundle],
  );

  const handleDeletePost = useCallback(async (id: string) => {
    setBundle((prev) => ({
      ...prev,
      posts: prev.posts.filter((p) => p.id !== id),
    }));
    try {
      await fetch(`/api/posts/${id}`, { method: 'DELETE' });
    } catch {
      // keep local deletion
    }
  }, []);

  const handleIncrementView = useCallback((id: string) => {
    setBundle((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p.id === id ? { ...p, views: p.views + 1 } : p)),
    }));
  }, []);

  const handleSelectUnitForSms = (unitCode: string) => {
    setPreselectedUnit(unitCode);
    const el = document.getElementById('sms-register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openStudioWithTab = (tab: StudioTab, postToEdit: PostItem | null = null) => {
    setStudioTab(tab);
    setEditingPost(postToEdit);
    setStudioOpen(true);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] font-body">
      <Header
        brandName={bundle.content.brandName}
        onOpenStudio={() => openStudioWithTab('design')}
      />

      <main>
        <HeroSection
          content={bundle.content}
          onOpenStudio={() => openStudioWithTab('design')}
        />

        <LocationAndCommunity
          content={bundle.content}
          onSelectUnitForSms={handleSelectUnitForSms}
        />

        <PostsSection
          posts={bundle.posts}
          onCreateNewPost={() => openStudioWithTab('posts', null)}
          onEditPost={(post) => openStudioWithTab('posts', post)}
          onDeletePost={handleDeletePost}
          onIncrementView={handleIncrementView}
        />

        <SmsLeadSection
          content={bundle.content}
          preselectedUnit={preselectedUnit}
          onLeadRegistered={(lead) => setLeads((prev) => [lead, ...prev])}
        />
      </main>

      <Footer
        content={bundle.content}
        onOpenStudio={() => openStudioWithTab('seo-sms')}
      />

      {/* Compact Desktop Floating Studio Trigger (stays well below 15% mobile sticky cap) */}
      <button
        type="button"
        onClick={() => openStudioWithTab('design')}
        style={{
          backgroundColor: 'var(--bg-surface-elevated)',
          borderRadius: 'var(--radius-btn)',
        }}
        className="hidden md:inline-flex fixed bottom-6 right-6 z-30 min-h-[44px] items-center gap-2 border border-[var(--border-strong)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] shadow-xl backdrop-blur-md transition-all duration-150 hover:border-[var(--accent-primary)] cursor-pointer"
      >
        <SlidersHorizontal
          className="w-4 h-4"
          style={{ color: 'var(--accent-primary)' }}
          aria-hidden="true"
        />
        <span>사이트 · 디자인 스튜디오</span>
      </button>

      <StudioDrawer
        isOpen={studioOpen}
        activeTab={studioTab}
        onChangeTab={setStudioTab}
        onClose={() => setStudioOpen(false)}
        bundle={bundle}
        onUpdateBundle={handleUpdateBundle}
        onSaveBundle={handleSaveBundle}
        onResetBundle={handleResetBundle}
        editingPost={editingPost}
        onSelectEditPost={setEditingPost}
        onSavePost={handleSavePost}
        onDeletePost={handleDeletePost}
        leads={leads}
      />
    </div>
  );
}
