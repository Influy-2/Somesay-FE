import { Skeleton } from '../loading/Skeleton';
import { SkeletonText } from '../loading/SkeletonText';

interface CreatorRankingUpDownRowSkeletonProps {
  /** 순위는 목록 순서로 정해져 로딩 중에도 보여 줍니다 (가이드 6-6) */
  ranking: number;
}

/** 크리에이터 랭킹 행 1개의 골격입니다. */
export const CreatorRankingUpDownRowSkeleton = ({
  ranking,
}: CreatorRankingUpDownRowSkeletonProps) => (
  <li className="flex w-full items-center justify-between gap-3">
    <div className="flex min-w-0 flex-1 items-center gap-3">
      {/* 순위 + 변동 */}
      <div className="flex w-[1.4375rem] shrink-0 flex-col items-center gap-0.5">
        <span className="subhead-sb text-center text-black">{ranking}</span>
        <SkeletonText typo="caption1-m" className="w-3" />
      </div>
      <Skeleton className="size-[3.375rem] shrink-0 rounded-full" />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        {/* 이름 + 유튜브 구독자 수는 한 줄 바 (가이드 6-3) */}
        <SkeletonText typo="body1-sb" kind="metaRow" className="w-28" />
        <div className="flex gap-1">
          <Skeleton className="h-5.75 w-12 rounded-full" />
          <Skeleton className="h-5.75 w-12 rounded-full" />
        </div>
      </div>
    </div>
    {/* 신뢰도 점수 */}
    <SkeletonText typo="body1-sb" className="w-10 shrink-0" />
  </li>
);
