import { Skeleton, SkeletonText } from '@/shared/components';

// Figma 상품랭킹 스켈레톤 기준 2열 × 3행
const PRODUCT_RANKING_LOADING_COUNT = 6;

interface ProductRankingSkeletonProps {
  /** 더보기 추가 로딩은 1행(2개)만 넘긴다 */
  count?: number;
  /** 이어지는 순위 번호의 시작 값 */
  startRanking?: number;
}

/**
 * 랭킹 페이지 상품 랭킹 카드(`ProductRankingCard`)의 골격입니다.
 * 목록 의미를 지키려고 status는 쓰는 쪽이 답니다.
 */
export const ProductRankingSkeleton = ({
  count = PRODUCT_RANKING_LOADING_COUNT,
  startRanking = 1,
}: ProductRankingSkeletonProps) => (
  <ol aria-hidden="true" className="grid grid-cols-2 gap-y-6">
    {Array.from({ length: count }).map((_, index) => (
      <li
        key={`product-ranking-loading-${index}`}
        className="flex min-w-0 flex-col gap-2"
      >
        <div className="relative aspect-39/44 w-full">
          <Skeleton className="size-full rounded-xl" />
          {/* 순위는 목록 순서로 정해져 그대로 보여 줍니다 (가이드 6-6) */}
          <span className="body2-m border-grey02 absolute top-2 left-2 flex size-8 items-center justify-center rounded-lg border bg-black text-white">
            {startRanking + index}
          </span>
        </div>
        <div className="flex flex-col gap-1 px-3">
          <SkeletonText typo="body2-m" className="w-9" />
          <SkeletonText typo="body2-m" />
          <SkeletonText typo="body2-m" className="w-16" />
          <SkeletonText typo="body2-m" kind="metaRow" className="w-27.5" />
        </div>
      </li>
    ))}
  </ol>
);
