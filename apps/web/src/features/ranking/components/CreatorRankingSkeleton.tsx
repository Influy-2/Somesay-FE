import { CreatorRankingProfileSkeleton } from '@/shared/components';
import cn from '@/utils/cn';

// 행 높이 약 54px + 간격 32px — 탭 아래 첫 화면을 채우는 만큼 (가이드 6-5)
const CREATOR_RANKING_LOADING_COUNT = 7;

interface CreatorRankingSkeletonProps {
  /** 더보기 추가 로딩은 1행만 넘긴다 */
  count?: number;
  /** 이어지는 순위 번호의 시작 값 */
  startRanking?: number;
  className?: string;
}

/**
 * 랭킹 페이지 크리에이터 랭킹 목록(`CreatorRankingProfile`)의 골격입니다.
 * 목록 의미를 지키려고 status는 쓰는 쪽이 답니다.
 */
export const CreatorRankingSkeleton = ({
  count = CREATOR_RANKING_LOADING_COUNT,
  startRanking = 1,
  className,
}: CreatorRankingSkeletonProps) => (
  <ol
    aria-hidden="true"
    className={cn('flex flex-col gap-8 px-4 py-6', className)}
  >
    {Array.from({ length: count }).map((_, index) => (
      <li key={`creator-ranking-loading-${index}`} className="w-full">
        {/* 순위는 목록 순서로 정해져 그대로 보여 줍니다 (가이드 6-6) */}
        <CreatorRankingProfileSkeleton ranking={startRanking + index} />
      </li>
    ))}
  </ol>
);
