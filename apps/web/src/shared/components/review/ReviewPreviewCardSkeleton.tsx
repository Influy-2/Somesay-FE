import { Skeleton } from '../loading/Skeleton';
import { SkeletonText } from '../loading/SkeletonText';

interface ReviewPreviewCardSkeletonProps {
  /** 실제 카드가 가격을 받을 때만 가격 줄을 그린다 (찜 크리에이터 응답엔 가격이 없다) */
  hasPrice?: boolean;
}

/** 리뷰 미리보기 카드(`ReviewPreviewCard`) 1개의 골격입니다. */
export const ReviewPreviewCardSkeleton = ({
  hasPrice = false,
}: ReviewPreviewCardSkeletonProps) => (
  <div className="skeleton-static border-grey02 flex h-58 w-[calc(100vw_-_44px)] max-w-99 flex-col justify-between gap-5 border p-5">
    <div className="flex flex-1 flex-col gap-1">
      {/* 별점 아이콘 + 점수는 한 줄 바 (가이드 6-3) */}
      <SkeletonText typo="body2-sb" kind="metaRow" className="w-24" />
      {/* 본문은 line-clamp-4 */}
      <SkeletonText typo="body2-m" lines={4} />
    </div>

    <div className="flex w-full items-center gap-3">
      <Skeleton className="h-[3.6875rem] w-[3.25rem] shrink-0 rounded-none" />
      <div className="flex flex-1 flex-col gap-1">
        <SkeletonText typo="caption1-m" className="w-12" />
        <SkeletonText typo="caption1-m" />
        {hasPrice && <SkeletonText typo="caption1-m" className="w-14" />}
      </div>
    </div>
  </div>
);
