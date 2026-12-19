import { Skeleton } from '../loading/Skeleton';
import { SkeletonText } from '../loading/SkeletonText';

/** 상품 썸네일 카드(`ThumbnailProductCard`, 브랜드 있는 기본형) 1개의 골격입니다. */
export const ThumbnailProductCardSkeleton = () => (
  <div className="skeleton-static border-grey02 relative flex w-full items-center overflow-hidden rounded-2xl border bg-white p-5">
    <div className="flex w-1/2 shrink-0 flex-col gap-1">
      <SkeletonText typo="body2-m" className="w-9" />
      <SkeletonText typo="body2-m" />
      <SkeletonText typo="body2-m" className="w-16" />
      <SkeletonText typo="body2-m" kind="metaRow" className="w-20" />
    </div>
    <Skeleton className="absolute top-0 right-0 h-full w-1/2 rounded-none" />
  </div>
);
