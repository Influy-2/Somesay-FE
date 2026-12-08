import { RankingListProductCardSkeleton } from '@/shared/components';

// Figma 상품랭킹 스켈레톤 기준 2열 × 3행
const PRODUCT_RANKING_LOADING_COUNT = 6;

interface ProductRankingSkeletonProps {
  /** 더보기 추가 로딩은 1행(2개)만 넘긴다 */
  count?: number;
  /** 이어지는 순위 번호의 시작 값 */
  startRanking?: number;
}

/**
 * 랭킹 페이지 상품 랭킹 목록의 골격입니다. 카드 골격은 `RankingListProductCardSkeleton`.
 * 목록 의미를 지키려고 status는 쓰는 쪽이 답니다.
 */
export const ProductRankingSkeleton = ({
  count = PRODUCT_RANKING_LOADING_COUNT,
  startRanking = 1,
}: ProductRankingSkeletonProps) => (
  <ol aria-hidden="true" className="grid grid-cols-2 gap-x-1 gap-y-6">
    {Array.from({ length: count }).map((_, index) => (
      <li key={`product-ranking-loading-${index}`} className="min-w-0">
        <RankingListProductCardSkeleton ranking={startRanking + index} />
      </li>
    ))}
  </ol>
);
