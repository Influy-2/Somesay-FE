import { SkeletonText } from '@/shared/components';
import { ToggleDownIcon } from '@/shared/icons';

interface SubcategorySortBarSkeletonProps {
  /** 현재 정렬 이름은 앱 값이라 그대로 보여 줍니다 (가이드 6-1) */
  sortLabel: string;
}

/** 카테고리 조회 중 `SortBar`의 골격입니다. 상품 개수만 스켈레톤으로 둡니다. */
export const SubcategorySortBarSkeleton = ({
  sortLabel,
}: SubcategorySortBarSkeletonProps) => (
  <div className="flex items-center justify-between bg-white px-4 py-3.5">
    <SkeletonText typo="body2-m" className="w-10" />
    <span className="flex items-center gap-1">
      <span className="body2-m">{sortLabel}</span>
      <ToggleDownIcon aria-hidden="true" />
    </span>
  </div>
);
