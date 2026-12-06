import { Skeleton } from '../loading/Skeleton';
import { SkeletonText } from '../loading/SkeletonText';

/**
 * 기본 상품 카드 1개의 골격입니다.
 * 찜 버튼은 데이터가 있어야 동작해 그리지 않습니다 (가이드 6-7).
 */
export const DefaultProductCardSkeleton = () => (
  <div className="flex flex-1 shrink-0 flex-col items-start">
    <Skeleton className="h-50 w-full rounded-xl" />
    <div className="flex w-full flex-col gap-1 pt-2">
      {/* 브랜드 · 상품명 · 가격 · 별점 줄 — 너비는 Figma 상품랭킹 스켈레톤 기준 */}
      <SkeletonText typo="body2-m" className="w-9" />
      <SkeletonText typo="body2-m" />
      <SkeletonText typo="body2-m" className="w-16" />
      <SkeletonText typo="body2-m" kind="metaRow" className="w-27.5" />
    </div>
  </div>
);
