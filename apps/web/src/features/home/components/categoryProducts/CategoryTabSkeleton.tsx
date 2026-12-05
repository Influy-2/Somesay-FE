import { Skeleton } from '@/shared/components';

// 서버 카테고리 개수와 무관하게 첫 화면 폭을 채우는 만큼만 (가이드 6-5)
const CATEGORY_TAB_SKELETON_COUNT = 4;

/** 홈 카테고리 최초 조회 중 탭 골격을 표시합니다. */
export const CategoryTabSkeleton = () => (
  <div
    role="status"
    aria-label="카테고리를 불러오는 중"
    className="flex items-center gap-2 self-stretch overflow-hidden"
  >
    {/* '전체'는 앱 고정 값이라 그대로 보여 줍니다 (가이드 6-1) */}
    <span className="body2-m flex shrink-0 items-center justify-center border border-solid border-black px-3 py-1.5 text-black">
      전체
    </span>
    {Array.from({ length: CATEGORY_TAB_SKELETON_COUNT }).map((_, index) => (
      <Skeleton
        key={`category-tab-skeleton-${index}`}
        className="h-9 w-18 shrink-0 rounded-none"
      />
    ))}
  </div>
);
