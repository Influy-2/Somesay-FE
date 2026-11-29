import { Skeleton, SkeletonText } from '@/shared/components';

// 배너 아래 첫 화면을 채우는 만큼 (가이드 6-5)
const CATEGORY_LIST_SKELETON_COUNT = 6;

/**
 * 카테고리 목록(`CategoryAccordion`) 조회 중 골격입니다.
 * 펼침 화살표는 소분류 데이터가 있어야 동작해 그리지 않습니다 (가이드 6-7).
 */
export const CategoryListSkeleton = () => (
  <ul
    role="status"
    aria-label="카테고리를 불러오는 중"
    className="flex flex-col"
  >
    {Array.from({ length: CATEGORY_LIST_SKELETON_COUNT }).map((_, index) => (
      <li key={`category-list-skeleton-${index}`} className="list-none">
        <div className="flex items-center gap-3 px-4">
          <Skeleton className="size-9 shrink-0 rounded-full" />
          <SkeletonText typo="subhead-sb" className="w-20" />
        </div>
        <hr className="border-grey02 mx-4 my-7 border-t" aria-hidden="true" />
      </li>
    ))}
  </ul>
);
