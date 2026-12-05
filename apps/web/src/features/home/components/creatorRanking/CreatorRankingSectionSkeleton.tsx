import { CreatorRankingProfileSkeleton } from '@/shared/components';

const CREATOR_RANKING_SKELETON_COUNT = 5;

/**
 * 홈 크리에이터 랭킹 최초 조회 중 행 골격을 표시합니다.
 * 목록 의미를 지키려고 status는 쓰는 쪽이 답니다.
 */
export const CreatorRankingSectionSkeleton = () => (
  <ol
    aria-hidden="true"
    className="flex flex-col items-start gap-6 self-stretch py-0"
  >
    {Array.from({ length: CREATOR_RANKING_SKELETON_COUNT }).map((_, index) => (
      <li key={`creator-ranking-skeleton-${index}`} className="w-full">
        <CreatorRankingProfileSkeleton ranking={index + 1} />
      </li>
    ))}
  </ol>
);
