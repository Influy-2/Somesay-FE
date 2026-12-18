// 리뷰 평가 화면의 단계별 간격 (디자인 스펙 표 그대로, 단위 px · 줄 간격은 배수)
// 화면이 짧을수록 높은 단계를 쓴다. 단계 판단과 화면 반영이 이 표 하나를 같이 읽는다
export const EVALUATION_DENSITY_STAGES = [
  {
    productPaddingY: 16,
    productToCard: 34,
    cardBottom: 16,
    cardPadding: 24,
    profileToRating: 24,
    bodyToKeyword: 16,
    keywordToVote: 12,
    lineHeight: 1.7,
    fontSize: 15,
  },
  {
    productPaddingY: 12,
    productToCard: 26,
    cardBottom: 12,
    cardPadding: 22,
    profileToRating: 20,
    bodyToKeyword: 14,
    keywordToVote: 10,
    lineHeight: 1.65,
    fontSize: 15,
  },
  {
    productPaddingY: 10,
    productToCard: 20,
    cardBottom: 10,
    cardPadding: 20,
    profileToRating: 16,
    bodyToKeyword: 12,
    keywordToVote: 8,
    lineHeight: 1.6,
    fontSize: 15,
  },
  {
    productPaddingY: 8,
    productToCard: 14,
    cardBottom: 8,
    cardPadding: 18,
    profileToRating: 14,
    bodyToKeyword: 10,
    keywordToVote: 8,
    lineHeight: 1.55,
    fontSize: 15,
  },
  {
    productPaddingY: 6,
    productToCard: 10,
    cardBottom: 6,
    cardPadding: 16,
    profileToRating: 12,
    bodyToKeyword: 8,
    keywordToVote: 8,
    lineHeight: 1.5,
    fontSize: 15,
  },
  {
    productPaddingY: 6,
    productToCard: 10,
    cardBottom: 6,
    cardPadding: 16,
    profileToRating: 12,
    bodyToKeyword: 8,
    keywordToVote: 8,
    lineHeight: 1.5,
    fontSize: 14,
  },
  {
    productPaddingY: 4,
    productToCard: 6,
    cardBottom: 4,
    cardPadding: 16,
    profileToRating: 10,
    bodyToKeyword: 8,
    keywordToVote: 8,
    lineHeight: 1.45,
    fontSize: 14,
  },
] as const;

// 단계와 상관없이 고정된 높이 (px)
export const EVALUATION_FIXED_HEIGHT = {
  header: 44,
  product: 38,
  profile: 48,
  rating: 21,
  ratingToBody: 6,
  keywordToggle: 22,
  voteButton: 48,
  // 카드 테두리 위아래 1px씩. 스펙 공식엔 없지만, 빼면 고른 단계에서 13번째 줄이 2px 가려진다
  cardBorder: 2,
  bottomInput: 63,
} as const;

// 단계를 고를 때 본문이 차지한다고 보는 줄 수 (300자 리뷰 기준).
// 실제 카드는 남은 높이를 채우고 본문은 그 안에서 스크롤하므로, 이 값은 단계 판단에만 쓴다
export const EVALUATION_BODY_LINES = 13;
