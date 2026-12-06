import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import {
  Check,
  Edit3,
  FileText,
  Globe,
  MessageSquare,
  Palette,
  Pin,
  Plus,
  RotateCcw,
  Save,
  Send,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { DEFAULT_IMAGES } from '../data/defaultSiteData.ts';
import type {
  FontPreset,
  PostCategory,
  PostItem,
  RadiusPreset,
  SeoConfig,
  SiteBundle,
  SmsLead,
  ThemeMode,
} from '../types.ts';
import { ResilientImage } from './ResilientImage.tsx';

export type StudioTab = 'posts' | 'content' | 'design' | 'seo-sms';

interface StudioDrawerProps {
  isOpen: boolean;
  activeTab: StudioTab;
  onChangeTab: (tab: StudioTab) => void;
  onClose: () => void;
  bundle: SiteBundle;
  onUpdateBundle: (next: SiteBundle) => void;
  onSaveBundle: (next: SiteBundle) => Promise<void>;
  onResetBundle: () => Promise<void>;
  editingPost: PostItem | null;
  onSelectEditPost: (post: PostItem | null) => void;
  onSavePost: (postInput: Partial<PostItem> & { id?: string }) => Promise<void>;
  onDeletePost: (id: string) => Promise<void>;
  leads: SmsLead[];
}

const PURPLE_PRESETS = [
  { name: '로얄 바이올렛', hex: '#8b5cf6' },
  { name: '아메시스트 퍼플', hex: '#a855f7' },
  { name: '딥 바이올렛', hex: '#7c3aed' },
  { name: '라벤더 실크', hex: '#c084fc' },
  { name: '플럼 마젠타', hex: '#c026d3' },
];

const POST_CATEGORIES: PostCategory[] = ['분양공고', '청약안내', '단지소식', '언론보도'];

export function StudioDrawer({
  isOpen,
  activeTab,
  onChangeTab,
  onClose,
  bundle,
  onUpdateBundle,
  onSaveBundle,
  onResetBundle,
  editingPost,
  onSelectEditPost,
  onSavePost,
  onDeletePost,
  leads,
}: StudioDrawerProps) {
  const [saving, setSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  // Post form state
  const [postTitle, setPostTitle] = useState('');
  const [postCategory, setPostCategory] = useState<PostCategory>('분양공고');
  const [postSummary, setPostSummary] = useState('');
  const [postContent, setPostContent] = useState('');
  const [postImage, setPostImage] = useState(DEFAULT_IMAGES[4].url);
  const [postAuthor, setPostAuthor] = useState('분양홍보팀');
  const [postPinned, setPostPinned] = useState(false);
  const [postError, setPostError] = useState<string | null>(null);

  // Broadcast SMS state
  const [broadcastMsg, setBroadcastMsg] = useState(
    `[${bundle.content.brandName}] 견본주택 사전 방문 예약이 오픈되었습니다. 대표번호 ${bundle.content.phoneMain}`,
  );
  const [broadcastResult, setBroadcastResult] = useState<string | null>(null);

  useEffect(() => {
    if (editingPost) {
      setPostTitle(editingPost.title);
      setPostCategory(editingPost.category);
      setPostSummary(editingPost.summary);
      setPostContent(editingPost.content);
      setPostImage(editingPost.imageUrl);
      setPostAuthor(editingPost.author);
      setPostPinned(editingPost.pinned);
      setPostError(null);
    } else {
      setPostTitle('');
      setPostCategory('분양공고');
      setPostSummary('');
      setPostContent('');
      setPostImage(DEFAULT_IMAGES[4].url);
      setPostAuthor('분양홍보팀');
      setPostPinned(false);
      setPostError(null);
    }
  }, [editingPost]);

  if (!isOpen) return null;

  const notifySaved = (msg: string) => {
    setSaveFeedback(msg);
    setTimeout(() => setSaveFeedback(null), 2600);
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      await onSaveBundle(bundle);
      notifySaved('모든 변경사항이 저장되었습니다.');
    } finally {
      setSaving(false);
    }
  };

  const handleResetAll = async () => {
    setSaving(true);
    try {
      await onResetBundle();
      notifySaved('기본 샘플 데이터로 초기화되었습니다.');
    } finally {
      setSaving(false);
    }
  };

  const handleImageFileUpload = (
    e: ChangeEvent<HTMLInputElement>,
    onLoadUrl: (dataUrl: string) => void,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoadUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePostSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setPostError(null);
    if (!postTitle.trim() || !postContent.trim()) {
      setPostError('게시글 제목과 본문 내용을 모두 입력해 주세요.');
      return;
    }
    setSaving(true);
    try {
      await onSavePost({
        id: editingPost?.id,
        title: postTitle.trim(),
        category: postCategory,
        summary: postSummary.trim() || postContent.trim().slice(0, 110),
        content: postContent.trim(),
        imageUrl: postImage.trim() || DEFAULT_IMAGES[4].url,
        author: postAuthor.trim() || '분양홍보팀',
        pinned: postPinned,
      });
      onSelectEditPost(null);
      setPostTitle('');
      setPostSummary('');
      setPostContent('');
      notifySaved(editingPost ? '게시글이 수정되었습니다.' : '새 게시글이 등록되었습니다.');
    } finally {
      setSaving(false);
    }
  };

  const handleSendBroadcast = async () => {
    if (!broadcastMsg.trim()) return;
    try {
      const res = await fetch('/api/leads/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: broadcastMsg }),
      });
      const data = await res.json();
      setBroadcastResult(
        `총 ${data.sentCount ?? leads.length}명의 관심고객에게 안내 문자가 발송되었습니다. (${data.sentAt ?? '방금 전'})`,
      );
    } catch {
      setBroadcastResult(
        `총 ${leads.length}명의 관심고객에게 안내 문자 발송 시뮬레이션이 완료되었습니다.`,
      );
    }
  };

  const updateContent = <K extends keyof SiteBundle['content']>(
    key: K,
    val: SiteBundle['content'][K],
  ) => {
    onUpdateBundle({
      ...bundle,
      content: {
        ...bundle.content,
        [key]: val,
      },
    });
  };

  const updateTheme = <K extends keyof SiteBundle['theme']>(
    key: K,
    val: SiteBundle['theme'][K],
  ) => {
    onUpdateBundle({
      ...bundle,
      theme: {
        ...bundle.theme,
        [key]: val,
      },
    });
  };

  const updateSeo = <K extends keyof SeoConfig>(key: K, val: SeoConfig[K]) => {
    onUpdateBundle({
      ...bundle,
      seo: {
        ...bundle.seo,
        [key]: val,
      },
    });
  };

  const TABS: Array<{ id: StudioTab; label: string; icon: typeof FileText }> = [
    { id: 'posts', label: '게시글 관리', icon: FileText },
    { id: 'content', label: '콘텐츠·이미지', icon: Edit3 },
    { id: 'design', label: '테마·색상·폰트', icon: Palette },
    { id: 'seo-sms', label: 'SEO·문자현황', icon: Globe },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="사이트 콘텐츠 및 디자인 스튜디오"
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-2xl flex-col border-l border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Studio Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-6 py-4">
          <div>
            <p
              className="text-xs font-semibold tracking-wider"
              style={{ color: 'var(--accent-primary)' }}
            >
              CUSTOMIZER &amp; CMS STUDIO
            </p>
            <h2 className="mt-0.5 font-display text-lg font-semibold text-[var(--text-primary)]">
              {bundle.content.brandName} 통합 관리 스튜디오
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="스튜디오 닫기"
            style={{ borderRadius: 'var(--radius-btn)' }}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Studio Navigation Tabs */}
        <div
          role="tablist"
          aria-label="관리 메뉴"
          className="grid grid-cols-4 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 pt-2"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeTab(tab.id)}
                className={`flex min-h-[44px] items-center justify-center gap-1.5 border-b-2 px-2 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border-[var(--accent-primary)] text-[var(--text-primary)]'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Studio Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          {/* TAB 1: POSTS CMS */}
          {activeTab === 'posts' && (
            <div className="space-y-8">
              <form
                onSubmit={handlePostSubmit}
                className="space-y-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5"
                style={{ borderRadius: 'var(--radius-card)' }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {editingPost ? '게시글 수정' : '새 게시글 작성'}
                  </h3>
                  {editingPost && (
                    <button
                      type="button"
                      onClick={() => onSelectEditPost(null)}
                      className="text-xs text-[var(--accent-primary)] hover:underline cursor-pointer"
                    >
                      새 글 작성으로 전환
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-[var(--text-muted)]">제목</label>
                    <input
                      type="text"
                      value={postTitle}
                      onChange={(e) => setPostTitle(e.target.value)}
                      placeholder="예: 춘천동문디이스트 1순위 청약 일정 안내"
                      style={{ borderRadius: 'var(--radius-btn)' }}
                      className="mt-1.5 min-h-[40px] w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--text-muted)]">카테고리</label>
                    <select
                      value={postCategory}
                      onChange={(e) => setPostCategory(e.target.value as PostCategory)}
                      style={{ borderRadius: 'var(--radius-btn)' }}
                      className="mt-1.5 min-h-[40px] w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                    >
                      {POST_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[var(--text-muted)]">요약 문구 (목록 노출)</label>
                  <input
                    type="text"
                    value={postSummary}
                    onChange={(e) => setPostSummary(e.target.value)}
                    placeholder="비워두면 본문 앞부분이 자동 요약됩니다."
                    style={{ borderRadius: 'var(--radius-btn)' }}
                    className="mt-1.5 min-h-[40px] w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[var(--text-muted)]">본문 내용</label>
                  <textarea
                    rows={5}
                    value={postContent}
                    onChange={(e) => setPostContent(e.target.value)}
                    placeholder="분양 안내, 청약 일정, 단지 소식 등 상세 내용을 입력하세요."
                    style={{ borderRadius: 'var(--radius-btn)' }}
                    className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-sm leading-relaxed text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs text-[var(--text-muted)]">대표 이미지 선택 또는 URL</label>
                    <select
                      value={
                        DEFAULT_IMAGES.some((img) => img.url === postImage) ? postImage : 'custom'
                      }
                      onChange={(e) => {
                        if (e.target.value !== 'custom') setPostImage(e.target.value);
                      }}
                      style={{ borderRadius: 'var(--radius-btn)' }}
                      className="mt-1.5 min-h-[40px] w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs text-[var(--text-primary)]"
                    >
                      {DEFAULT_IMAGES.map((img) => (
                        <option key={img.url} value={img.url}>
                          {img.label}
                        </option>
                      ))}
                      <option value="custom">직접 입력 / 업로드</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-[var(--text-muted)]">작성자 &amp; 이미지 업로드</label>
                    <div className="mt-1.5 flex items-center gap-2">
                      <input
                        type="text"
                        value={postAuthor}
                        onChange={(e) => setPostAuthor(e.target.value)}
                        style={{ borderRadius: 'var(--radius-btn)' }}
                        className="min-h-[40px] w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)]"
                      />
                      <label
                        style={{ borderRadius: 'var(--radius-btn)' }}
                        className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 border border-[var(--border-strong)] px-3 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>파일</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleImageFileUpload(e, setPostImage)}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={postPinned}
                    onChange={(e) => setPostPinned(e.target.checked)}
                    className="h-4 w-4 accent-[var(--accent-primary)]"
                  />
                  <span>주요 공지로 상단 고정</span>
                </label>

                {postError && <p className="text-xs text-rose-400">{postError}</p>}

                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    borderRadius: 'var(--radius-btn)',
                  }}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{editingPost ? '수정 내용 저장하기' : '새 게시글 등록하기'}</span>
                </button>
              </form>

              {/* Existing Posts List */}
              <div>
                <h3 className="text-xs font-semibold tracking-wider text-[var(--text-muted)]">
                  등록된 게시글 ({bundle.posts.length}건)
                </h3>
                <div className="mt-3 divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]" style={{ borderRadius: 'var(--radius-card)' }}>
                  {bundle.posts.map((post) => (
                    <div key={post.id} className="flex items-center justify-between gap-3 p-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] tabular-nums">
                          <span style={{ color: 'var(--accent-primary)' }}>{post.category}</span>
                          <span>·</span>
                          <span>{post.publishedAt}</span>
                          {post.pinned && (
                            <>
                              <span>·</span>
                              <span className="inline-flex items-center gap-0.5 text-[var(--text-primary)]">
                                <Pin className="w-3 h-3" /> 고정
                              </span>
                            </>
                          )}
                        </div>
                        <p className="mt-1 truncate text-sm font-medium text-[var(--text-primary)]">
                          {post.title}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onSelectEditPost(post)}
                          style={{ borderRadius: 'var(--radius-btn)' }}
                          className="min-h-[34px] border border-[var(--border-hairline)] px-2.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          수정
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeletePost(post.id)}
                          aria-label="삭제"
                          style={{ borderRadius: 'var(--radius-btn)' }}
                          className="min-h-[34px] border border-[var(--border-hairline)] px-2.5 text-xs text-[var(--text-muted)] hover:text-rose-400 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CONTENT & IMAGES */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              <div className="space-y-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5" style={{ borderRadius: 'var(--radius-card)' }}>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  브랜드 및 메인 히어로 텍스트 · 이미지
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs text-[var(--text-muted)]">웹사이트 / 단지명</label>
                    <input
                      type="text"
                      value={bundle.content.brandName}
                      onChange={(e) => updateContent('brandName', e.target.value)}
                      style={{ borderRadius: 'var(--radius-btn)' }}
                      className="mt-1.5 min-h-[40px] w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--text-muted)]">대표 문의 번호</label>
                    <input
                      type="text"
                      value={bundle.content.phoneMain}
                      onChange={(e) => updateContent('phoneMain', e.target.value)}
                      style={{ borderRadius: 'var(--radius-btn)' }}
                      className="mt-1.5 min-h-[40px] w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)] tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[var(--text-muted)]">상단 소개 문구 (Eyebrow)</label>
                  <input
                    type="text"
                    value={bundle.content.heroEyebrow}
                    onChange={(e) => updateContent('heroEyebrow', e.target.value)}
                    style={{ borderRadius: 'var(--radius-btn)' }}
                    className="mt-1.5 min-h-[40px] w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[var(--text-muted)]">메인 헤드라인</label>
                  <textarea
                    rows={2}
                    value={bundle.content.heroTitle}
                    onChange={(e) => updateContent('heroTitle', e.target.value)}
                    style={{ borderRadius: 'var(--radius-btn)' }}
                    className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-sm text-[var(--text-primary)]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[var(--text-muted)]">메인 설명 문구</label>
                  <textarea
                    rows={3}
                    value={bundle.content.heroSubtitle}
                    onChange={(e) => updateContent('heroSubtitle', e.target.value)}
                    style={{ borderRadius: 'var(--radius-btn)' }}
                    className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-sm text-[var(--text-primary)]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[var(--text-muted)]">히어로 메인 이미지 변경</label>
                  <div className="mt-1.5 flex flex-col sm:flex-row gap-2">
                    <select
                      value={
                        DEFAULT_IMAGES.some((i) => i.url === bundle.content.heroImage)
                          ? bundle.content.heroImage
                          : 'custom'
                      }
                      onChange={(e) => {
                        if (e.target.value !== 'custom') updateContent('heroImage', e.target.value);
                      }}
                      style={{ borderRadius: 'var(--radius-btn)' }}
                      className="min-h-[40px] flex-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs text-[var(--text-primary)]"
                    >
                      {DEFAULT_IMAGES.map((img) => (
                        <option key={img.url} value={img.url}>
                          {img.label}
                        </option>
                      ))}
                      <option value="custom">사용자 지정 이미지</option>
                    </select>
                    <label
                      style={{ borderRadius: 'var(--radius-btn)' }}
                      className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 border border-[var(--border-strong)] px-4 text-xs font-medium text-[var(--text-primary)]"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>이미지 업로드</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageFileUpload(e, (url) => updateContent('heroImage', url))
                        }
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5" style={{ borderRadius: 'var(--radius-card)' }}>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  입지 · 커뮤니티 · 견본주택 및 소셜 미디어 링크
                </h3>

                <div>
                  <label className="block text-xs text-[var(--text-muted)]">입지 섹션 헤드라인</label>
                  <textarea
                    rows={2}
                    value={bundle.content.locationTitle}
                    onChange={(e) => updateContent('locationTitle', e.target.value)}
                    style={{ borderRadius: 'var(--radius-btn)' }}
                    className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-sm text-[var(--text-primary)]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[var(--text-muted)]">견본주택 주소 안내</label>
                  <input
                    type="text"
                    value={bundle.content.modelHouseAddress}
                    onChange={(e) => updateContent('modelHouseAddress', e.target.value)}
                    style={{ borderRadius: 'var(--radius-btn)' }}
                    className="mt-1.5 min-h-[40px] w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs text-[var(--text-muted)]">인스타그램 URL</label>
                    <input
                      type="url"
                      value={bundle.content.socialLinks.instagram}
                      onChange={(e) =>
                        updateContent('socialLinks', {
                          ...bundle.content.socialLinks,
                          instagram: e.target.value,
                        })
                      }
                      style={{ borderRadius: 'var(--radius-btn)' }}
                      className="mt-1.5 min-h-[38px] w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs text-[var(--text-primary)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--text-muted)]">유튜브 채널 URL</label>
                    <input
                      type="url"
                      value={bundle.content.socialLinks.youtube}
                      onChange={(e) =>
                        updateContent('socialLinks', {
                          ...bundle.content.socialLinks,
                          youtube: e.target.value,
                        })
                      }
                      style={{ borderRadius: 'var(--radius-btn)' }}
                      className="mt-1.5 min-h-[38px] w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs text-[var(--text-primary)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--text-muted)]">네이버 블로그 URL</label>
                    <input
                      type="url"
                      value={bundle.content.socialLinks.blog}
                      onChange={(e) =>
                        updateContent('socialLinks', {
                          ...bundle.content.socialLinks,
                          blog: e.target.value,
                        })
                      }
                      style={{ borderRadius: 'var(--radius-btn)' }}
                      className="mt-1.5 min-h-[38px] w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs text-[var(--text-primary)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--text-muted)]">카카오톡 채널 URL</label>
                    <input
                      type="url"
                      value={bundle.content.socialLinks.kakaoChannel}
                      onChange={(e) =>
                        updateContent('socialLinks', {
                          ...bundle.content.socialLinks,
                          kakaoChannel: e.target.value,
                        })
                      }
                      style={{ borderRadius: 'var(--radius-btn)' }}
                      className="mt-1.5 min-h-[38px] w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs text-[var(--text-primary)]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: THEME, COLORS, FONTS */}
          {activeTab === 'design' && (
            <div className="space-y-6">
              {/* Theme Mode */}
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5" style={{ borderRadius: 'var(--radius-card)' }}>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">배경 테마 프리셋</h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  기본 검은색(Obsidian) 배경 외에 보라빛 다크 테마 또는 화이트 갤러리 테마로 실시간 전환합니다.
                </p>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {(
                    [
                      { id: 'obsidian', label: '딥 블랙 (기본)', swatch: '#060609' },
                      { id: 'amethyst', label: '미드나잇 퍼플', swatch: '#090612' },
                      { id: 'light', label: '갤러리 화이트', swatch: '#f7f6fb' },
                    ] as Array<{ id: ThemeMode; label: string; swatch: string }>
                  ).map((mode) => {
                    const active = bundle.theme.themeMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => updateTheme('themeMode', mode.id)}
                        style={{
                          borderRadius: 'var(--radius-btn)',
                          borderColor: active ? 'var(--accent-primary)' : 'var(--border-hairline)',
                        }}
                        className="flex flex-col items-start gap-2.5 border bg-[var(--bg-surface)] p-3.5 text-left cursor-pointer"
                      >
                        <span
                          className="h-6 w-full border border-white/15"
                          style={{ backgroundColor: mode.swatch, borderRadius: '4px' }}
                        />
                        <span className="text-xs font-semibold text-[var(--text-primary)]">
                          {mode.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Accent Purple Color */}
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5" style={{ borderRadius: 'var(--radius-card)' }}>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">포인트 컬러 커스터마이징</h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  시그니처 보라색 스펙트럼을 선택하거나 원하는 브랜드 컬러를 직접 지정하세요.
                </p>

                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {PURPLE_PRESETS.map((preset) => {
                    const active = bundle.theme.accentColor.toLowerCase() === preset.hex;
                    return (
                      <button
                        key={preset.hex}
                        type="button"
                        onClick={() => updateTheme('accentColor', preset.hex)}
                        style={{
                          borderRadius: 'var(--radius-btn)',
                          borderColor: active ? preset.hex : 'var(--border-hairline)',
                        }}
                        className="flex items-center gap-2.5 border bg-[var(--bg-surface)] px-3 py-2.5 text-xs font-medium text-[var(--text-primary)] cursor-pointer"
                      >
                        <span
                          className="h-4 w-4 shrink-0 rounded-sm"
                          style={{ backgroundColor: preset.hex }}
                        />
                        <span className="truncate">{preset.name}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center gap-3 border-t border-[var(--border-hairline)] pt-4">
                  <label className="text-xs text-[var(--text-secondary)]">사용자 지정 색상:</label>
                  <input
                    type="color"
                    value={bundle.theme.accentColor}
                    onChange={(e) => updateTheme('accentColor', e.target.value)}
                    aria-label="포인트 컬러 색상 선택"
                    className="h-9 w-12 cursor-pointer border border-[var(--border-hairline)] bg-transparent"
                  />
                  <input
                    type="text"
                    value={bundle.theme.accentColor}
                    onChange={(e) => updateTheme('accentColor', e.target.value)}
                    style={{ borderRadius: 'var(--radius-btn)' }}
                    className="h-9 w-28 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-xs font-mono text-[var(--text-primary)]"
                  />
                </div>
              </div>

              {/* Korean Font Pairing */}
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5" style={{ borderRadius: 'var(--radius-card)' }}>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">한글 타이포그래피 (폰트)</h3>
                <div className="mt-3 space-y-2.5">
                  {(
                    [
                      {
                        id: 'pretendard-serif',
                        title: '하이엔드 명조 + 프리텐다드 (추천)',
                        desc: '제목 Noto Serif KR · 본문 Pretendard 조합의 고급 주거 에디토리얼 스타일',
                      },
                      {
                        id: 'pretendard-modern',
                        title: '모던 네오 고딕 (프리텐다드)',
                        desc: '제목과 본문 모두 깔끔하고 직관적인 현대 건축 감각의 산세리프',
                      },
                      {
                        id: 'gowun-editorial',
                        title: '고운바탕 에디토리얼 세리프',
                        desc: '서정적이고 우아한 한국적 미감이 돋보이는 세리프 헤드라인',
                      },
                    ] as Array<{ id: FontPreset; title: string; desc: string }>
                  ).map((font) => {
                    const active = bundle.theme.fontPreset === font.id;
                    return (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => updateTheme('fontPreset', font.id)}
                        style={{
                          borderRadius: 'var(--radius-btn)',
                          borderColor: active ? 'var(--accent-primary)' : 'var(--border-hairline)',
                          backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                        }}
                        className="w-full border p-3.5 text-left cursor-pointer"
                      >
                        <p className="text-xs font-semibold text-[var(--text-primary)]">{font.title}</p>
                        <p className="mt-1 text-xs text-[var(--text-secondary)]">{font.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Corner Radius */}
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5" style={{ borderRadius: 'var(--radius-card)' }}>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">카드 및 버튼 모서리 곡률</h3>
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: 'sharp', label: '샤프 (2px)' },
                      { id: 'refined', label: '리파인드 (8px)' },
                      { id: 'soft', label: '소프트 (14px)' },
                    ] as Array<{ id: RadiusPreset; label: string }>
                  ).map((rad) => {
                    const active = bundle.theme.radiusPreset === rad.id;
                    return (
                      <button
                        key={rad.id}
                        type="button"
                        onClick={() => updateTheme('radiusPreset', rad.id)}
                        style={{
                          borderRadius: 'var(--radius-btn)',
                          borderColor: active ? 'var(--accent-primary)' : 'var(--border-hairline)',
                        }}
                        className="min-h-[40px] border bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] cursor-pointer"
                      >
                        {rad.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SEO TOOLS & SMS LEADS */}
          {activeTab === 'seo-sms' && (
            <div className="space-y-7">
              {/* SEO Tool */}
              <div className="space-y-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5" style={{ borderRadius: 'var(--radius-card)' }}>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  검색엔진 최적화 (SEO) 및 오픈그래프(OG) 설정
                </h3>

                <div>
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <label>페이지 제목 (Title · 30~60자 권장)</label>
                    <span className="tabular-nums">{bundle.seo.title.length}자</span>
                  </div>
                  <input
                    type="text"
                    value={bundle.seo.title}
                    onChange={(e) => updateSeo('title', e.target.value)}
                    style={{ borderRadius: 'var(--radius-btn)' }}
                    className="mt-1.5 min-h-[40px] w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <label>메타 설명 (Description · 120~160자 권장)</label>
                    <span className="tabular-nums">{bundle.seo.description.length}자</span>
                  </div>
                  <textarea
                    rows={3}
                    value={bundle.seo.description}
                    onChange={(e) => updateSeo('description', e.target.value)}
                    style={{ borderRadius: 'var(--radius-btn)' }}
                    className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-xs leading-relaxed text-[var(--text-primary)]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[var(--text-muted)]">검색 키워드</label>
                  <input
                    type="text"
                    value={bundle.seo.keywords}
                    onChange={(e) => updateSeo('keywords', e.target.value)}
                    style={{ borderRadius: 'var(--radius-btn)' }}
                    className="mt-1.5 min-h-[40px] w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs text-[var(--text-primary)]"
                  />
                </div>

                {/* Live Search Snippet & OG Card Preview */}
                <div className="border-t border-[var(--border-hairline)] pt-4 space-y-3">
                  <p className="text-xs font-semibold text-[var(--text-secondary)]">
                    검색 결과 스니펫 미리보기
                  </p>
                  <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4" style={{ borderRadius: 'var(--radius-btn)' }}>
                    <p className="text-xs text-[var(--text-muted)] truncate">
                      {window.location.origin}
                    </p>
                    <p className="mt-1 text-base font-medium text-[#a78bfa]">
                      {bundle.seo.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-2">
                      {bundle.seo.description}
                    </p>
                  </div>

                  <p className="text-xs font-semibold text-[var(--text-secondary)] pt-1">
                    카카오톡 / 소셜 공유 카드 미리보기
                  </p>
                  <div className="overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]" style={{ borderRadius: 'var(--radius-btn)' }}>
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <ResilientImage
                        src={bundle.seo.ogImage}
                        alt="소셜 공유 카드 썸네일"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-3.5">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {bundle.seo.ogTitle || bundle.seo.title}
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-2">
                        {bundle.seo.ogDescription || bundle.seo.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* SMS Leads & Broadcast */}
              <div className="space-y-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5" style={{ borderRadius: 'var(--radius-card)' }}>
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                    <MessageSquare className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                    <span>관심고객 문자(SMS) 접수 현황 ({leads.length}명)</span>
                  </h3>
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]" style={{ borderRadius: 'var(--radius-btn)' }}>
                  {leads.map((lead) => (
                    <div key={lead.id} className="p-3 text-xs">
                      <div className="flex items-center justify-between text-[var(--text-primary)] font-medium tabular-nums">
                        <span>
                          {lead.name} · {lead.phone} · {lead.preferredType}
                        </span>
                        <span style={{ color: 'var(--accent-primary)' }}>{lead.smsStatus}</span>
                      </div>
                      <p className="mt-1 text-[var(--text-muted)] line-clamp-2">
                        {lead.smsPreviewText}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[var(--border-hairline)] pt-4 space-y-2.5">
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    등록 고객 단체 안내 문자 발송 테스트
                  </label>
                  <textarea
                    rows={2}
                    value={broadcastMsg}
                    onChange={(e) => setBroadcastMsg(e.target.value)}
                    style={{ borderRadius: 'var(--radius-btn)' }}
                    className="w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 text-xs text-[var(--text-primary)]"
                  />
                  <button
                    type="button"
                    onClick={handleSendBroadcast}
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      borderRadius: 'var(--radius-btn)',
                    }}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 px-4 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>관심고객 {leads.length}명에게 안내 문자 발송</span>
                  </button>
                  {broadcastResult && (
                    <p className="text-xs text-[var(--accent-primary)]">{broadcastResult}</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Studio Bottom Bar */}
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-6 py-4">
          {saveFeedback && (
            <div className="mb-3 flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--accent-primary)' }}>
              <Check className="w-4 h-4" />
              <span>{saveFeedback}</span>
            </div>
          )}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleResetAll}
              disabled={saving}
              style={{ borderRadius: 'var(--radius-btn)' }}
              className="inline-flex min-h-[42px] items-center gap-1.5 border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>기본값 복원</span>
            </button>

            <button
              type="button"
              onClick={handleSaveAll}
              disabled={saving}
              style={{
                backgroundColor: 'var(--accent-primary)',
                borderRadius: 'var(--radius-btn)',
              }}
              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 px-5 py-2 text-sm font-semibold text-white hover:brightness-110 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? '저장 중...' : '전체 설정 저장하기'}</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
