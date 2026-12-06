export type ThemeMode = 'obsidian' | 'amethyst' | 'light';
export type FontPreset = 'pretendard-serif' | 'pretendard-modern' | 'gowun-editorial';
export type RadiusPreset = 'sharp' | 'refined' | 'soft';
export type PostCategory = '분양공고' | '청약안내' | '단지소식' | '언론보도';

export interface SiteThemeConfig {
  themeMode: ThemeMode;
  accentColor: string;
  fontPreset: FontPreset;
  radiusPreset: RadiusPreset;
}

export interface OverviewStat {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface LocationHighlight {
  id: string;
  index: string;
  title: string;
  summary: string;
  metric: string;
}

export interface UnitTypeSpec {
  id: string;
  code: string;
  title: string;
  supplyUnits: string;
  exclusiveArea: string;
  supplyArea: string;
  structure: string;
  description: string;
  features: string[];
  imageUrl: string;
}

export interface CommunitySpace {
  id: string;
  index: string;
  name: string;
  floor: string;
  description: string;
}

export interface SocialLinks {
  instagram: string;
  youtube: string;
  blog: string;
  kakaoChannel: string;
}

export interface SiteContentConfig {
  brandName: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroImage: string;
  overviewStats: OverviewStat[];
  locationTitle: string;
  locationSubtitle: string;
  locationImage: string;
  locationHighlights: LocationHighlight[];
  unitTypes: UnitTypeSpec[];
  communityTitle: string;
  communitySubtitle: string;
  communityImage: string;
  communitySpaces: CommunitySpace[];
  smsSectionTitle: string;
  smsSectionSubtitle: string;
  phoneMain: string;
  modelHouseAddress: string;
  businessName: string;
  socialLinks: SocialLinks;
}

export interface SeoConfig {
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  canonicalUrl: string;
}

export interface PostItem {
  id: string;
  title: string;
  category: PostCategory;
  summary: string;
  content: string;
  imageUrl: string;
  author: string;
  publishedAt: string;
  views: number;
  pinned: boolean;
}

export interface SmsLead {
  id: string;
  name: string;
  phone: string;
  preferredType: string;
  consentSms: boolean;
  createdAt: string;
  smsStatus: '발송완료' | '예약발송';
  smsPreviewText: string;
}

export interface SiteBundle {
  theme: SiteThemeConfig;
  content: SiteContentConfig;
  seo: SeoConfig;
  posts: PostItem[];
}
