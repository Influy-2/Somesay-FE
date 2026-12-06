import { Skeleton } from '../loading/Skeleton';
import { SkeletonText } from '../loading/SkeletonText';

interface RankingListProductCardSkeletonProps {
  /** 순위는 목록 순서로 정해져 로딩 중에도 보여 줍니다 (가이드 6-6) */
  ranking: number;
}

/**
 * 랭킹 페이지 상품 랭킹 카드(`RankingListProductCard`) 1개의 골격입니다.
 * 찜 버튼은 데이터가 있어야 동작해 그리지 않습니다 (가이드 6-7).
 */
export const RankingListProductCardSkeleton = ({
  ranking,
}: RankingListProductCardSkeletonProps) => (
  <div className="flex min-w-0 flex-col gap-2">
    <div className="relative aspect-39/44 w-full">
      <Skeleton className="size-full rounded-xl" />
      <span className="body2-m border-grey02 absolute top-2 left-2 flex size-8 items-center justify-center rounded-lg border bg-black text-white">
        {ranking}
      </span>
    </div>
    <div className="flex flex-col gap-1 px-3">
      <SkeletonText typo="body2-m" className="w-9" />
      <SkeletonText typo="body2-m" />
      <SkeletonText typo="body2-m" className="w-16" />
      <SkeletonText typo="body2-m" kind="metaRow" className="w-27.5" />
    </div>
  </div>
);
