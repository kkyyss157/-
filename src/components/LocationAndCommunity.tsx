import { useState } from 'react';
import { Check } from 'lucide-react';
import type { SiteContentConfig } from '../types.ts';
import { FloorplanBlueprint } from './FloorplanBlueprint.tsx';
import { ResilientImage } from './ResilientImage.tsx';

interface LocationAndCommunityProps {
  content: SiteContentConfig;
  onSelectUnitForSms: (unitCode: string) => void;
}

export function LocationAndCommunity({
  content,
  onSelectUnitForSms,
}: LocationAndCommunityProps) {
  const [activeUnitIndex, setActiveUnitIndex] = useState(0);
  const [unitVisualMode, setUnitVisualMode] = useState<'interior' | 'floorplan'>('interior');

  const activeUnit = content.unitTypes[activeUnitIndex] ?? content.unitTypes[0];

  return (
    <>
      {/* 1. Location Premium (2-Column Asymmetric Split) */}
      <section
        id="location"
        className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p
                  className="text-xs font-semibold tracking-[0.16em]"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  LOCATION PREMIUM
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-snug tracking-tight text-[var(--text-primary)] whitespace-pre-line text-balance">
                  {content.locationTitle}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
                  {content.locationSubtitle}
                </p>
              </div>

              <div className="mt-10 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                {content.locationHighlights.map((item) => (
                  <div
                    key={item.id}
                    className="py-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2"
                  >
                    <div className="max-w-md">
                      <h3 className="text-base font-semibold text-[var(--text-primary)]">
                        <span
                          className="mr-2 tabular-nums font-normal"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          {item.index}
                        </span>
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.summary}
                      </p>
                    </div>
                    <span className="text-xs font-medium tracking-wide text-[var(--text-muted)] tabular-nums shrink-0">
                      {item.metric}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                className="relative h-full min-h-[340px] lg:min-h-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                style={{ borderRadius: 'var(--radius-card)' }}
              >
                <ResilientImage
                  src={content.locationImage}
                  alt="춘천 호반 전경 및 입지 환경"
                  fallbackTitle="춘천 입지 전경"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-6 sm:p-8">
                  <p className="text-xs text-white/75">의암호 수변 라이프 · 경춘선 역세권</p>
                  <p className="mt-1 font-display text-lg font-medium text-white">
                    호반과 도심이 교차하는 춘천의 새로운 중심
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Unit Types & Floorplans */}
      <section
        id="units"
        className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p
                className="text-xs font-semibold tracking-[0.16em]"
                style={{ color: 'var(--accent-primary)' }}
              >
                SIGNATURE UNIT TYPES
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
                빛과 동선을 세심하게 조율한 혁신 평면
              </h2>
            </div>

            {/* Interactive Type Segmented Tabs */}
            <div
              role="tablist"
              aria-label="평형 타입 선택"
              className="inline-flex items-center gap-1 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1 self-start"
              style={{ borderRadius: 'var(--radius-btn)' }}
            >
              {content.unitTypes.map((unit, idx) => {
                const selected = idx === activeUnitIndex;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveUnitIndex(idx)}
                    style={
                      selected
                        ? {
                            backgroundColor: 'var(--accent-primary)',
                            borderRadius: 'calc(var(--radius-btn) - 2px)',
                          }
                        : { borderRadius: 'calc(var(--radius-btn) - 2px)' }
                    }
                    className={`min-h-[40px] px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {unit.code}
                  </button>
                );
              })}
            </div>
          </div>

          {activeUnit && (
            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[var(--text-muted)]">
                    {unitVisualMode === 'interior' ? '유니트 인테리어 이미지' : '평면 배치 개념도'}
                  </span>
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setUnitVisualMode('interior')}
                      className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        unitVisualMode === 'interior'
                          ? 'border-[var(--accent-primary)] text-[var(--text-primary)] bg-[var(--accent-soft)]'
                          : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                      }`}
                      style={{ borderRadius: 'var(--radius-btn)' }}
                    >
                      인테리어 보기
                    </button>
                    <button
                      type="button"
                      onClick={() => setUnitVisualMode('floorplan')}
                      className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        unitVisualMode === 'floorplan'
                          ? 'border-[var(--accent-primary)] text-[var(--text-primary)] bg-[var(--accent-soft)]'
                          : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                      }`}
                      style={{ borderRadius: 'var(--radius-btn)' }}
                    >
                      평면 구조도 보기
                    </button>
                  </div>
                </div>

                {unitVisualMode === 'interior' ? (
                  <div
                    className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
                    style={{ borderRadius: 'var(--radius-card)' }}
                  >
                    <ResilientImage
                      src={activeUnit.imageUrl}
                      alt={`${activeUnit.code} 인테리어`}
                      fallbackTitle={activeUnit.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <FloorplanBlueprint unitId={activeUnit.id} code={activeUnit.code} />
                )}
              </div>

              <div
                className="lg:col-span-5 flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-7 sm:p-8"
                style={{ borderRadius: 'var(--radius-card)' }}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
                    <div>
                      <p
                        className="text-xs font-semibold tracking-wider"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        UNIT TYPE
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--text-primary)]">
                        {activeUnit.code}
                      </h3>
                    </div>
                    <span className="text-sm font-medium text-[var(--text-secondary)] tabular-nums">
                      공급 {activeUnit.supplyUnits}
                    </span>
                  </div>

                  <p className="mt-5 text-sm font-medium text-[var(--text-primary)]">
                    {activeUnit.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeUnit.description}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-b border-[var(--border-hairline)] py-5 text-sm">
                    <div>
                      <dt className="text-xs text-[var(--text-muted)]">전용면적</dt>
                      <dd className="mt-1 font-semibold text-[var(--text-primary)] tabular-nums">
                        {activeUnit.exclusiveArea}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--text-muted)]">공급면적</dt>
                      <dd className="mt-1 font-semibold text-[var(--text-primary)] tabular-nums">
                        {activeUnit.supplyArea}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-xs text-[var(--text-muted)]">공간 구성</dt>
                      <dd className="mt-1 text-sm text-[var(--text-primary)]">
                        {activeUnit.structure}
                      </dd>
                    </div>
                  </dl>

                  <ul className="mt-6 space-y-2.5">
                    {activeUnit.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]"
                      >
                        <Check
                          className="w-4 h-4 shrink-0"
                          style={{ color: 'var(--accent-primary)' }}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectUnitForSms(activeUnit.code)}
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      borderRadius: 'var(--radius-btn)',
                    }}
                    className="min-h-[46px] w-full px-5 py-3 text-sm font-semibold text-white transition-all duration-150 hover:brightness-110 cursor-pointer"
                  >
                    {activeUnit.code} 분양가·모집공고 문자 받기
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Private Community Club */}
      <section
        id="community"
        className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div
                className="relative h-full min-h-[340px] overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                style={{ borderRadius: 'var(--radius-card)' }}
              >
                <ResilientImage
                  src={content.communityImage}
                  alt="춘천동문디이스트 스카이 라운지 커뮤니티"
                  fallbackTitle="스카이 아메시스트 라운지"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-6 sm:p-8">
                  <p className="text-xs text-white/75">PRIVATE RESIDENTIAL CLUB</p>
                  <p className="mt-1 font-display text-lg font-medium text-white">
                    입주민의 일상을 호텔의 휴식으로 바꾸는 프라이빗 공간
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-between">
              <div>
                <p
                  className="text-xs font-semibold tracking-[0.16em]"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  COMMUNITY AMENITY
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-snug tracking-tight text-[var(--text-primary)] whitespace-pre-line text-balance">
                  {content.communityTitle}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                  {content.communitySubtitle}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {content.communitySpaces.map((space) => (
                  <div
                    key={space.id}
                    className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
                    style={{ borderRadius: 'var(--radius-card)' }}
                  >
                    <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                      <span
                        className="tabular-nums font-semibold"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {space.index}
                      </span>
                      <span>{space.floor}</span>
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold text-[var(--text-primary)]">
                      {space.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {space.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
