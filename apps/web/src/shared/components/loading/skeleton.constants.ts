/**
 * 텍스트 없이 실제 텍스트와 같은 line-height를 만드는 폭 0 문자.
 * 눈에 보이지 않아 빈 문자열로 오인해 지우기 쉽고, 지워도 에러 없이 높이만 무너져 이름으로 남긴다.
 */
export const ZERO_WIDTH_SPACE = '\u200B';

/** 스켈레톤 색 조건 (가이드 6-6, 6-8) */
export type SkeletonTone = 'default' | 'card' | 'onImage';

export const SKELETON_TONE_CLASS: Record<SkeletonTone, string> = {
  default: 'skeleton-shimmer skeleton-tone-default',
  // 블루 계열 배경 카드 안에서만 쓴다
  card: 'skeleton-shimmer skeleton-tone-card',
  // 이미지 스켈레톤(Base) 위에 겹친 데이터 요소라 Highlight 단색으로 구분한다
  onImage: 'skeleton-static bg-skeleton-highlight',
};

export type TypoToken =
  | 'headline1'
  | 'headline2'
  | 'headline3'
  | 'headline4'
  | 'subhead-b'
  | 'subhead-sb'
  | 'subhead-m'
  | 'body1-b'
  | 'body1-sb'
  | 'body1-m'
  | 'body2-b'
  | 'body2-sb'
  | 'body2-m'
  | 'caption1-b'
  | 'caption1-sb'
  | 'caption1-m'
  | 'caption2-m';

/**
 * 텍스트 바 높이 (가이드 6-2).
 * 14px 이하 폰트는 폰트 크기와 같게, 그보다 크면 폰트 크기 + 2px.
 */
export const SKELETON_TEXT_HEIGHT: Record<TypoToken, string> = {
  headline1: 'h-7.5', // 28 → 30
  headline2: 'h-6.5', // 24 → 26
  headline3: 'h-6', // 22 → 24
  headline4: 'h-5.5', // 20 → 22
  'subhead-b': 'h-5', // 18 → 20
  'subhead-sb': 'h-5',
  'subhead-m': 'h-5',
  'body1-b': 'h-4.5', // 16 → 18
  'body1-sb': 'h-4.5',
  'body1-m': 'h-4.5',
  'body2-b': 'h-3.5', // 14
  'body2-sb': 'h-3.5',
  'body2-m': 'h-3.5',
  'caption1-b': 'h-3', // 12
  'caption1-sb': 'h-3',
  'caption1-m': 'h-3',
  'caption2-m': 'h-2.5', // 10
};
