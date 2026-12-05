import { Skeleton } from '../loading/Skeleton';
import { SkeletonText } from '../loading/SkeletonText';

interface HomeProductRankingCardSkeletonProps {
  /** 순위는 목록 순서로 정해져 로딩 중에도 보여 줍니다 (가이드 6-6) */
  ranking: number;
}

/** 홈 상품 랭킹 카드 1개의 골격입니다. */
export const HomeProductRankingCardSkeleton = ({
  ranking,
}: HomeProductRankingCardSkeletonProps) => (
  <div className="flex flex-1 shrink-0 flex-col items-start">
    <div className="relative h-50 w-full">
      <Skeleton className="size-full rounded-xl" />
      <span className="body2-m border-grey02 absolute top-2 left-2 flex size-8 items-center justify-center rounded-lg border bg-black text-white">
        {ranking}
      </span>
    </div>
    <div className="flex w-full flex-col gap-1 pt-2">
      <SkeletonText typo="body2-m" className="w-9" />
      <SkeletonText typo="body2-m" />
      <SkeletonText typo="body2-m" className="w-16" />
      <SkeletonText typo="body2-m" kind="metaRow" className="w-27.5" />
    </div>
  </div>
);
