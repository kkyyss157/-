interface FloorplanBlueprintProps {
  unitId: string;
  code: string;
}

export function FloorplanBlueprint({ unitId, code }: FloorplanBlueprintProps) {
  const isTower = unitId.includes('84b');
  const isPent = unitId.includes('115');

  return (
    <div
      className="relative w-full aspect-[4/3] overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 flex flex-col justify-between"
      style={{ borderRadius: 'var(--radius-card)' }}
    >
      <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span className="tabular-nums tracking-wide">ARCHITECTURAL PLAN · {code}</span>
        <span>축척 비례 평면 개념도</span>
      </div>

      <svg
        viewBox="0 0 420 260"
        className="w-full h-full max-h-[220px] my-2"
        role="img"
        aria-label={`${code} 평면 배치 개념도`}
      >
        {/* Outer Structural Wall */}
        <rect
          x="20"
          y="22"
          width="380"
          height="214"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-[var(--text-primary)] opacity-80"
        />

        {!isTower && !isPent && (
          <>
            {/* 84A 4Bay Layout */}
            <rect
              x="20"
              y="22"
              width="95"
              height="128"
              fill="var(--accent-soft)"
              stroke="var(--accent-primary)"
              strokeWidth="1.5"
            />
            <rect
              x="115"
              y="22"
              width="115"
              height="128"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text-muted)]"
            />
            <rect
              x="230"
              y="22"
              width="85"
              height="128"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text-muted)]"
            />
            <rect
              x="315"
              y="22"
              width="85"
              height="128"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text-muted)]"
            />
            <rect
              x="115"
              y="150"
              width="135"
              height="86"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text-muted)]"
            />
            <rect
              x="20"
              y="150"
              width="95"
              height="86"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text-muted)]"
            />
            <rect
              x="250"
              y="150"
              width="150"
              height="86"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text-muted)]"
            />
            <text x="67" y="90" textAnchor="middle" fill="var(--text-primary)" fontSize="11">
              안방 (마스터)
            </text>
            <text x="172" y="90" textAnchor="middle" fill="var(--text-primary)" fontSize="11">
              와이드 거실
            </text>
            <text x="272" y="90" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">
              침실 2
            </text>
            <text x="357" y="90" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">
              침실 3
            </text>
            <text x="67" y="196" textAnchor="middle" fill="var(--text-muted)" fontSize="10">
              드레스룸 · 욕실
            </text>
            <text x="182" y="196" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">
              주방 / 다이닝
            </text>
            <text x="325" y="196" textAnchor="middle" fill="var(--text-muted)" fontSize="10">
              알파룸 · 팬트리
            </text>
          </>
        )}

        {isTower && (
          <>
            {/* 84B Tower Panorama Layout */}
            <rect
              x="20"
              y="22"
              width="185"
              height="135"
              fill="var(--accent-soft)"
              stroke="var(--accent-primary)"
              strokeWidth="1.5"
            />
            <rect
              x="205"
              y="22"
              width="195"
              height="110"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text-muted)]"
            />
            <rect
              x="205"
              y="132"
              width="97"
              height="104"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text-muted)]"
            />
            <rect
              x="302"
              y="132"
              width="98"
              height="104"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text-muted)]"
            />
            <rect
              x="20"
              y="157"
              width="185"
              height="79"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text-muted)]"
            />
            <text x="112" y="92" textAnchor="middle" fill="var(--text-primary)" fontSize="11">
              270° 파노라마 거실
            </text>
            <text x="302" y="80" textAnchor="middle" fill="var(--text-primary)" fontSize="11">
              프라이빗 마스터존
            </text>
            <text x="253" y="188" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">
              침실 2
            </text>
            <text x="351" y="188" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">
              침실 3
            </text>
            <text x="112" y="200" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">
              아일랜드 주방 · 다이닝
            </text>
          </>
        )}

        {isPent && (
          <>
            {/* 115P Penthouse + Open Terrace */}
            <rect
              x="20"
              y="22"
              width="380"
              height="44"
              fill="var(--accent-soft)"
              stroke="var(--accent-primary)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <rect
              x="20"
              y="66"
              width="135"
              height="170"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text-muted)]"
            />
            <rect
              x="155"
              y="66"
              width="145"
              height="100"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text-muted)]"
            />
            <rect
              x="300"
              y="66"
              width="100"
              height="85"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text-muted)]"
            />
            <rect
              x="300"
              y="151"
              width="100"
              height="85"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text-muted)]"
            />
            <rect
              x="155"
              y="166"
              width="145"
              height="70"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text-muted)]"
            />
            <text x="210" y="48" textAnchor="middle" fill="var(--accent-primary)" fontSize="11">
              스카이 프라이빗 오픈 테라스
            </text>
            <text x="87" y="152" textAnchor="middle" fill="var(--text-primary)" fontSize="11">
              그랜드 거실 · 가족실
            </text>
            <text x="227" y="118" textAnchor="middle" fill="var(--text-primary)" fontSize="11">
              마스터 스위트
            </text>
            <text x="350" y="112" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">
              침실 2
            </text>
            <text x="350" y="196" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">
              침실 3 · 서재
            </text>
            <text x="227" y="205" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">
              프리미엄 주방 · 세라믹바
            </text>
          </>
        )}
      </svg>

      <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>남향 위주 배치</span>
        <span style={{ color: 'var(--accent-primary)' }}>채광 · 통풍 특화 설계</span>
      </div>
    </div>
  );
}
