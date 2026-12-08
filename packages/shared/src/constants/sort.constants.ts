// 정렬 선택지의 한글 표기입니다. 키는 서버 sortType enum 이름 그대로 씁니다.
// 같은 RATING이라도 상품(평점순)과 리뷰(리뷰 평점 높은 순)의 뜻이 달라 대상별로 표를 나눕니다.
// 화면마다 쓸 항목만 pickOptions로 골라 쓴다 — pickOptions(PRODUCT_SORT_LABELS, ['RATING', 'PRICE'])

/** 상품 목록 정렬 (찜·카테고리·브랜드·상품 검색) */
export const PRODUCT_SORT_LABELS = {
  WISHED_AT: '담은순',
  RATING: '평점순',
  REVIEW: '리뷰 많은 순',
  PRICE: '가격 낮은 순',
  PRICE_HIGH: '가격 높은 순',
} as const satisfies Record<string, string>;

/** 리뷰 목록 정렬 (리뷰 검색·크리에이터 홈) */
export const REVIEW_SORT_LABELS = {
  RECENT: '최신순',
  POPULAR: '인기순',
  RATING: '리뷰 평점 높은 순',
  RATING_LOW: '리뷰 평점 낮은 순',
} as const satisfies Record<string, string>;

export type ProductSortOption = keyof typeof PRODUCT_SORT_LABELS;
export type ReviewSortOption = keyof typeof REVIEW_SORT_LABELS;
