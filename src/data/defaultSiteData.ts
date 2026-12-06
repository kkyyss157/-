import type { PostItem, SiteBundle, SmsLead } from '../types.ts';

export const DEFAULT_IMAGES = [
  {
    label: '단지 야경 투시도 (메인)',
    url: '/src/assets/images/hero_dongmun_east_1796530027395.jpg',
  },
  {
    label: '춘천 호반 전경 (입지)',
    url: '/src/assets/images/location_chuncheon_lake_1796530027561.jpg',
  },
  {
    label: '하이엔드 거실 인테리어 (84㎡)',
    url: '/src/assets/images/interior_living_84_1796530028334.jpg',
  },
  {
    label: '스카이 라운지 커뮤니티',
    url: '/src/assets/images/community_sky_lounge_1796530028700.jpg',
  },
  {
    label: '견본주택 갤러리 외관',
    url: '/src/assets/images/news_modelhouse_1796530028413.jpg',
  },
];

export const DEFAULT_POSTS: PostItem[] = [
  {
    id: 'post-01',
    title: '춘천동문디이스트 견본주택 그랜드 오픈 및 사전예약 안내',
    category: '분양공고',
    summary:
      '호반의 도시 춘천의 새로운 주거 기준을 제시할 춘천동문디이스트 견본주택이 오는 금요일 정식 개관합니다. 쾌적한 관람을 위해 사전 방문 예약 및 문자 알림 서비스를 운영합니다.',
    content:
      '춘천동문디이스트 견본주택이 고객 여러분을 맞이할 준비를 마쳤습니다.\n\n이번 견본주택에서는 수요자들의 선호도가 가장 높은 전용 84㎡ A·B 타입과 하이엔드 펜트하우스 115㎡ 타입의 유니트를 직접 확인하실 수 있습니다.\n\n특히 세대별 고급 마감재와 탁 트인 파노라마 조망 설계, 그리고 춘천 최초로 도입되는 프라이빗 스카이 라운지 모형도가 함께 전시됩니다.\n\n• 운영시간: 매일 10:00 ~ 18:00 (연중무휴)\n• 대표문의: 1800-6679\n• 관심고객 등록 시 1순위 청약 일정 및 분양가 확정 안내 문자를 즉시 발송해 드립니다.',
    imageUrl: '/src/assets/images/news_modelhouse_1796530028413.jpg',
    author: '분양홍보팀',
    publishedAt: '2026-12-01',
    views: 1842,
    pinned: true,
  },
  {
    id: 'post-02',
    title: '특별공급 및 1순위 청약 자격 요건 핵심 체크리스트',
    category: '청약안내',
    summary:
      '강원특별자치도 거주자 및 춘천시 1년 이상 거주자 우선공급 기준부터 생애최초·신혼부부 특별공급 소득 요건까지 한눈에 정리해 드립니다.',
    content:
      '청약 전 반드시 확인해야 할 핵심 기준을 안내드립니다.\n\n1. 1순위 청약 자격: 청약통장 가입기간 6개월 이상 경과 및 지역별·면적별 예치금 충족 시 세대주·세대원 모두 청약 가능합니다.\n2. 비규제지역 프리미엄: 재당첨 제한이 없으며, 계약 후 전매 제한 완화 기준이 적용되어 실수요와 투자 가치 모두를 확보할 수 있습니다.\n3. 중도금 무이자 혜택 및 계약금 1차 정액제 적용 여부는 입주자모집공고를 통해 최종 확인하실 수 있습니다.\n\n보다 상세한 1:1 맞춤형 청약 상담은 대표번호(1800-6679)로 문의해 주시기 바랍니다.',
    imageUrl: '/src/assets/images/interior_living_84_1796530028334.jpg',
    author: '청약상담센터',
    publishedAt: '2026-11-28',
    views: 1419,
    pinned: true,
  },
  {
    id: 'post-03',
    title: '입주민 전용 어메니티, 스카이 아메시스트 라운지 설계 공개',
    category: '단지소식',
    summary:
      '의암호와 봉의산의 사계절을 내려다보며 프라이빗한 휴식을 즐길 수 있는 최상층 스카이 라운지와 피트니스 클럽 구성을 공개합니다.',
    content:
      '춘천동문디이스트는 단순한 주거 공간을 넘어 호텔식 프라이빗 라이프스타일을 제공합니다.\n\n지상 최고층에 마련되는 스카이 아메시스트 라운지는 입주민 전용 티바와 북 라이브러리, 파노라마 전망 테라스로 구성됩니다. 또한 지하 1층 대형 선큰 가든과 연결되는 피트니스 클럽에는 최신 유산소 기구와 전 타석 스크린 골프 연습장이 완비될 예정입니다.',
    imageUrl: '/src/assets/images/community_sky_lounge_1796530028700.jpg',
    author: '건축설계팀',
    publishedAt: '2026-11-22',
    views: 986,
    pinned: false,
  },
  {
    id: 'post-04',
    title: '[언론보도] GTX-B 춘천 연장 기대감 속 춘천동문디이스트 주목',
    category: '언론보도',
    summary:
      '수도권 광역 교통망 확충과 역세권·호수 조망을 모두 갖춘 신규 하이엔드 단지로 실수요자들의 관심이 집중되고 있습니다.',
    content:
      '경춘선 ITX 및 향후 GTX-B 노선 연장 추진으로 서울 접근성이 한층 강화되는 가운데, 춘천 중심 생활권에 들어서는 춘천동문디이스트가 분양 전부터 높은 관심을 얻고 있습니다.\n\n전문가들은 "희소성 높은 중대형 평면 구성과 차별화된 외관 특화 설계가 지역 시세를 선도하는 랜드마크 가치로 이어질 것"이라고 전망했습니다.',
    imageUrl: '/src/assets/images/location_chuncheon_lake_1796530027561.jpg',
    author: '보도자료',
    publishedAt: '2026-11-18',
    views: 754,
    pinned: false,
  },
];

export const DEFAULT_SITE_BUNDLE: SiteBundle = {
  theme: {
    themeMode: 'obsidian',
    accentColor: '#8b5cf6',
    fontPreset: 'pretendard-serif',
    radiusPreset: 'refined',
  },
  content: {
    brandName: '춘천동문디이스트',
    heroEyebrow: '강원특별자치도 춘천시 · 하이엔드 주거의 새로운 정점',
    heroTitle: '호반의 빛과 건축의 미학,\n춘천동문디이스트',
    heroSubtitle:
      '의암호의 수려한 자연 경관과 춘천 도심의 완벽한 인프라를 동시에 소유하는 1,248세대 랜드마크. 깊이 있는 블랙 모노톤 외관과 프라이빗 스카이 라운지로 완성된 하이엔드 라이프스타일을 제안합니다.',
    heroPrimaryCta: '관심고객 문자 알림 신청',
    heroImage: '/src/assets/images/hero_dongmun_east_1796530027395.jpg',
    overviewStats: [
      {
        id: 'stat-1',
        label: '총 세대수',
        value: '1,248세대',
        detail: '지하 2층 ~ 지상 35층 9개동 대단지',
      },
      {
        id: 'stat-2',
        label: '전용면적 구성',
        value: '84㎡ · 115㎡',
        detail: '선호도 높은 중대형 혁신 4Bay 판상형',
      },
      {
        id: 'stat-3',
        label: '주차 대수',
        value: '세대당 1.65대',
        detail: '100% 지하주차장 · 확장형 주차 구획',
      },
      {
        id: 'stat-4',
        label: '분양 문의',
        value: '1800-6679',
        detail: '전문 상담사 1:1 청약 및 분양가 안내',
      },
    ],
    locationTitle: '도시의 속도와 호반의 고요를\n하나로 잇는 프리미엄 입지',
    locationSubtitle:
      '경춘선 역세권과 광역 도로망, 명문 학군, 그리고 의암호 수변공원까지. 일상의 모든 가치가 도보와 차량 10분 거리 안에 집약됩니다.',
    locationImage: '/src/assets/images/location_chuncheon_lake_1796530027561.jpg',
    locationHighlights: [
      {
        id: 'loc-1',
        index: '01.',
        title: '서울을 더 가깝게 잇는 광역 쾌속 교통망',
        summary:
          '경춘선 남춘천역·춘천역 인접 및 중앙고속도로 춘천IC, 향후 GTX-B 춘천 연장 수혜로 수도권 50분대 생활권 실현.',
        metric: '남춘천역 차량 5분',
      },
      {
        id: 'loc-2',
        index: '02.',
        title: '의암호와 봉의산이 선사하는 파노라마 자연',
        summary:
          '단지 바로 앞 수변 산책로와 공지천 유원지가 이어져 사계절 내내 도심 속 힐링 라이프를 누리는 에코 입지.',
        metric: '수변공원 도보 4분',
      },
      {
        id: 'loc-3',
        index: '03.',
        title: '대형마트·병원·행정타운 원스톱 생활권',
        summary:
          '이마트·롯데마트·춘천시청·강원대병원 등 핵심 생활 편의시설과 문화 인프라가 단지 반경 2km 내 밀집.',
        metric: '중심상권 1.5km',
      },
      {
        id: 'loc-4',
        index: '04.',
        title: '초·중·고 안심 도보 통학 및 명문 교육 환경',
        summary:
          '단지 인접 우수 초·중·고등학교와 퇴계동·온의동 학원가가 가까워 자녀를 위한 최상의 교육 여건 완비.',
        metric: '명문학군 도보권',
      },
    ],
    unitTypes: [
      {
        id: 'type-84a',
        code: '84㎡ A',
        title: '전용 84.94㎡ · 4Bay 맞통풍 판상형',
        supplyUnits: '642세대',
        exclusiveArea: '84.94㎡',
        supplyArea: '112.40㎡',
        structure: '방 3 · 욕실 2 · 알파룸 · 대형 드레스룸',
        description:
          '남향 위주의 4Bay 판상형 구조로 채광과 맞통풍을 극대화했습니다. 주방과 연결된 팬트리 및 와이드 다이닝 공간이 여유로운 가족의 일상을 완성합니다.',
        features: ['남향 위주 4Bay 판상형', '대면형 아일랜드 주방', '광폭 드레스룸 & 현관 창고'],
        imageUrl: '/src/assets/images/interior_living_84_1796530028334.jpg',
      },
      {
        id: 'type-84b',
        code: '84㎡ B',
        title: '전용 84.81㎡ · 이면개방 파노라마 타워형',
        supplyUnits: '418세대',
        exclusiveArea: '84.81㎡',
        supplyArea: '113.15㎡',
        structure: '방 3 · 욕실 2 · LDK 파노라마 거실',
        description:
          '거실 이면 개방형 창호 설계를 적용해 의암호와 도심 야경을 입체적으로 담아냅니다. 부부 침실과 자녀 공간의 프라이버시를 존중한 동선 분리가 돋보입니다.',
        features: ['이면개방 270도 조망', '프라이빗 마스터존 분리', '호텔식 파우더룸 설계'],
        imageUrl: '/src/assets/images/community_sky_lounge_1796530028700.jpg',
      },
      {
        id: 'type-115p',
        code: '115㎡ P',
        title: '전용 115.62㎡ · 최상층 시그니처 펜트하우스',
        supplyUnits: '188세대',
        exclusiveArea: '115.62㎡',
        supplyArea: '149.85㎡',
        structure: '방 4 · 욕실 2 · 가족실 · 오픈 테라스',
        description:
          '춘천의 스카이라인을 소유하는 하이엔드 펜트하우스 타입입니다. 2.6m 우물천정고와 프라이빗 테라스, 이탈리아 수입 마감재로 품격을 높였습니다.',
        features: ['프라이빗 오픈 테라스', '2.6m 하이 실링 천정고', '이탈리아산 세라믹 아트월'],
        imageUrl: '/src/assets/images/hero_dongmun_east_1796530027395.jpg',
      },
    ],
    communityTitle: '일상의 품격을 완성하는\n프라이빗 커뮤니티 클럽',
    communitySubtitle:
      '단지 내에서 휴식과 운동, 사교와 사색이 자연스럽게 이어지는 호텔급 어메니티 공간. 입주민만을 위한 격조 높은 시간을 설계했습니다.',
    communityImage: '/src/assets/images/community_sky_lounge_1796530028700.jpg',
    communitySpaces: [
      {
        id: 'comm-1',
        index: '01.',
        name: '스카이 아메시스트 라운지',
        floor: '35층 최상층',
        description: '의암호의 석양과 도심 야경을 감상하며 티타임을 즐기는 입주민 전용 스카이 라운지',
      },
      {
        id: 'comm-2',
        index: '02.',
        name: '프리미엄 피트니스 & 스크린 골프',
        floor: '지하 1층 선큰존',
        description: '자연 채광이 유입되는 선큰 가든 뷰 피트니스, GX룸 및 전 타석 GDR 스크린 골프장',
      },
      {
        id: 'comm-3',
        index: '03.',
        name: '프라이빗 라이브러리 & 스터디',
        floor: '지상 1층 별동',
        description: '1인 집중 열람실과 소규모 미팅룸, 북 큐레이션이 결합된 정숙한 사색 공간',
      },
      {
        id: 'comm-4',
        index: '04.',
        name: '호텔식 게스트하우스',
        floor: '단지 내 2개실',
        description: '소중한 지인과 가족을 품격 있게 맞이할 수 있는 전용 숙박 및 다이닝 스위트',
      },
    ],
    smsSectionTitle: '분양 일정과 모델하우스 소식을\n문자로 가장 먼저 받아보세요',
    smsSectionSubtitle:
      '휴대전화 번호를 입력하시면 입주자모집공고 일정, 분양가 확정 안내, 견본주택 방문 예약 링크를 즉시 문자로 발송해 드립니다.',
    phoneMain: '1800-6679',
    modelHouseAddress: '강원특별자치도 춘천시 온의동 일원 (견본주택 12월 그랜드 오픈)',
    businessName: '동문건설(주) · 춘천동문디이스트 분양사업단',
    socialLinks: {
      instagram: 'https://www.instagram.com/',
      youtube: 'https://www.youtube.com/',
      blog: 'https://blog.naver.com/',
      kakaoChannel: 'https://pf.kakao.com/',
    },
  },
  seo: {
    title: '춘천동문디이스트 – 하이엔드 라이프스타일의 새로운 기준',
    description:
      '호반의 도시 춘천에 들어서는 하이엔드 랜드마크, 춘천동문디이스트 공식 분양 홈페이지. 단지 안내, 평면도, 분양 일정 확인 및 관심고객 문자 알림 신청. 대표번호 1800-6679',
    keywords: '춘천동문디이스트, 춘천 동문 디이스트, 춘천 아파트 분양, 동문건설, 춘천 신축 아파트, 1800-6679',
    ogTitle: '춘천동문디이스트 – 1,248세대 하이엔드 호반 랜드마크',
    ogDescription:
      '의암호 조망과 광역 교통망을 누리는 춘천동문디이스트. 지금 관심고객 등록하고 분양 일정 문자를 받아보세요.',
    ogImage: '/src/assets/images/hero_dongmun_east_1796530027395.jpg',
    canonicalUrl: '',
  },
  posts: DEFAULT_POSTS,
};

export const DEFAULT_SMS_LEADS: SmsLead[] = [
  {
    id: 'lead-init-1',
    name: '김서연',
    phone: '010-4821-****',
    preferredType: '84㎡ A',
    consentSms: true,
    createdAt: '2026-12-05 14:22',
    smsStatus: '발송완료',
    smsPreviewText:
      '[춘천동문디이스트] 김서연님, 관심고객 등록이 완료되었습니다. 견본주택 위치 및 84㎡ A 타입 안내를 확인하세요. 문의 1800-6679',
  },
  {
    id: 'lead-init-2',
    name: '박준혁',
    phone: '010-9103-****',
    preferredType: '115㎡ P',
    consentSms: true,
    createdAt: '2026-12-05 16:08',
    smsStatus: '발송완료',
    smsPreviewText:
      '[춘천동문디이스트] 박준혁님, 관심고객 등록이 완료되었습니다. 최상층 115㎡ P 특별 상담 예약 및 청약 일정을 문자로 안내드립니다. 문의 1800-6679',
  },
];
