import { useMemo, useState } from 'react';
import {
  Copy,
  Check,
  Edit3,
  Plus,
  Search,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import type { PostCategory, PostItem } from '../types.ts';
import { ResilientImage } from './ResilientImage.tsx';

interface PostsSectionProps {
  posts: PostItem[];
  onCreateNewPost: () => void;
  onEditPost: (post: PostItem) => void;
  onDeletePost: (id: string) => void;
  onIncrementView: (id: string) => void;
}

const CATEGORIES: Array<'전체' | PostCategory> = [
  '전체',
  '분양공고',
  '청약안내',
  '단지소식',
  '언론보도',
];

export function PostsSection({
  posts,
  onCreateNewPost,
  onEditPost,
  onDeletePost,
  onIncrementView,
}: PostsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'전체' | PostCategory>('전체');
  const [query, setQuery] = useState('');
  const [activePost, setActivePost] = useState<PostItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...posts]
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return b.publishedAt.localeCompare(a.publishedAt);
      })
      .filter((post) => {
        const matchCat = selectedCategory === '전체' || post.category === selectedCategory;
        const matchQuery =
          !q ||
          post.title.toLowerCase().includes(q) ||
          post.summary.toLowerCase().includes(q) ||
          post.content.toLowerCase().includes(q);
        return matchCat && matchQuery;
      });
  }, [posts, selectedCategory, query]);

  const handleOpenPost = (post: PostItem) => {
    onIncrementView(post.id);
    setActivePost({ ...post, views: post.views + 1 });
  };

  const handleCopyShareUrl = async (post: PostItem) => {
    const url = `${window.location.origin}/#news-${post.id}`;
    try {
      await navigator.clipboard.writeText(`${post.title} - ${url}`);
      setCopiedId(post.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(post.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <section
      id="news"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p
              className="text-xs font-semibold tracking-[0.16em]"
              style={{ color: 'var(--accent-primary)' }}
            >
              NEWS &amp; NOTICES
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
              분양 소식 및 청약 공고
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)]">
              최신 분양 일정과 언론 보도, 단지 설계 소식을 확인하고 새 게시글을 자유롭게 작성·관리할 수 있습니다.
            </p>
          </div>

          <button
            type="button"
            onClick={onCreateNewPost}
            style={{
              backgroundColor: 'var(--accent-primary)',
              borderRadius: 'var(--radius-btn)',
            }}
            className="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:brightness-110 cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>새 게시글 작성</span>
          </button>
        </div>

        {/* Category Filter Tabs & Search */}
        <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
          <div
            role="tablist"
            aria-label="게시글 카테고리"
            className="flex flex-wrap items-center gap-1 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1 self-start"
            style={{ borderRadius: 'var(--radius-btn)' }}
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--accent-primary)',
                          borderRadius: 'calc(var(--radius-btn) - 2px)',
                        }
                      : { borderRadius: 'calc(var(--radius-btn) - 2px)' }
                  }
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="게시글 제목 · 내용 검색"
              aria-label="게시글 검색"
              style={{ borderRadius: 'var(--radius-btn)' }}
              className="min-h-[42px] w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>
        </div>

        {/* Posts Grid */}
        {filteredPosts.length === 0 ? (
          <div
            className="mt-12 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-12 text-center"
            style={{ borderRadius: 'var(--radius-card)' }}
          >
            <p className="text-base font-medium text-[var(--text-primary)]">
              조건에 해당하는 게시글이 없습니다.
            </p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              검색어를 변경하거나 새 게시글을 등록해 보세요.
            </p>
            <button
              type="button"
              onClick={onCreateNewPost}
              style={{
                backgroundColor: 'var(--accent-primary)',
                borderRadius: 'var(--radius-btn)',
              }}
              className="mt-6 inline-flex min-h-[42px] items-center gap-2 px-5 py-2 text-sm font-semibold text-white cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>첫 게시글 작성하기</span>
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-canvas)] transition-colors duration-150 hover:border-[var(--border-strong)]"
                style={{ borderRadius: 'var(--radius-card)' }}
              >
                <button
                  type="button"
                  onClick={() => handleOpenPost(post)}
                  className="relative aspect-[16/9] w-full overflow-hidden text-left cursor-pointer"
                >
                  <ResilientImage
                    src={post.imageUrl}
                    alt={post.title}
                    fallbackTitle={post.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Zero-pill metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)] tabular-nums">
                      <span
                        className="font-semibold"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {post.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{post.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>조회 {post.views.toLocaleString('ko-KR')}</span>
                      {post.pinned && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[var(--text-primary)]">주요 공지</span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenPost(post)}
                      className="mt-2.5 block text-left cursor-pointer"
                    >
                      <h3 className="font-display text-lg sm:text-xl font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {post.title}
                      </h3>
                    </button>

                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {post.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
                    <button
                      type="button"
                      onClick={() => handleOpenPost(post)}
                      className="text-xs font-semibold text-[var(--text-primary)] hover:underline cursor-pointer"
                    >
                      자세히 보기
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleCopyShareUrl(post)}
                        aria-label="게시글 링크 복사"
                        className="inline-flex min-h-[36px] items-center gap-1 px-2.5 py-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        {copiedId === post.id ? (
                          <Check className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                        ) : (
                          <Share2 className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedId === post.id ? '복사됨' : '공유'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onEditPost(post)}
                        aria-label="게시글 수정"
                        className="inline-flex min-h-[36px] items-center gap-1 px-2.5 py-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>수정</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeletePost(post.id)}
                        aria-label="게시글 삭제"
                        className="inline-flex min-h-[36px] items-center gap-1 px-2.5 py-1 text-xs text-[var(--text-muted)] hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Post Detail Modal */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActivePost(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8"
            style={{ borderRadius: 'var(--radius-card)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] tabular-nums">
                  <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    {activePost.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activePost.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activePost.author}</span>
                  <span aria-hidden="true">·</span>
                  <span>조회 {activePost.views.toLocaleString('ko-KR')}</span>
                </div>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                  {activePost.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="닫기"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                style={{ borderRadius: 'var(--radius-btn)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activePost.imageUrl && (
              <div
                className="mt-6 aspect-[16/9] w-full overflow-hidden border border-[var(--border-hairline)]"
                style={{ borderRadius: 'var(--radius-card)' }}
              >
                <ResilientImage
                  src={activePost.imageUrl}
                  alt={activePost.title}
                  fallbackTitle={activePost.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="mt-6 whitespace-pre-line text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {activePost.content}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyShareUrl(activePost)}
                  style={{ borderRadius: 'var(--radius-btn)' }}
                  className="inline-flex min-h-[40px] items-center gap-2 border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  {copiedId === activePost.id ? (
                    <Check className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedId === activePost.id ? '링크 복사 완료' : '소셜 공유 링크 복사'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const target = activePost;
                    setActivePost(null);
                    onEditPost(target);
                  }}
                  style={{ borderRadius: 'var(--radius-btn)' }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>게시글 수정</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
