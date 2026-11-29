import { SearchResultProductCardSkeleton } from '@/shared/components';

// 상품 1개 높이가 약 340px이라 목록 첫 화면은 2개로 채운다 (가이드 6-5)
const SUBCATEGORY_PRODUCT_SKELETON_COUNT = 2;

interface SubcategoryProductListSkeletonProps {
  /** 무한 스크롤 추가 로딩은 1개만 넘긴다 */
  count?: number;
}

/** 소분류 상품 목록의 골격입니다. */
export const SubcategoryProductListSkeleton = ({
  count = SUBCATEGORY_PRODUCT_SKELETON_COUNT,
}: SubcategoryProductListSkeletonProps) => (
  <ul
    role="status"
    aria-label="상품을 불러오는 중"
    className="flex flex-col gap-6"
  >
    {Array.from({ length: count }).map((_, index) => (
      <li key={`subcategory-product-skeleton-${index}`}>
        <SearchResultProductCardSkeleton />
      </li>
    ))}
  </ul>
);
