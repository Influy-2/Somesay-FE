import { SearchResultsProductCardSkeleton } from '@/shared/components';

// 상품 1개 높이가 약 340px이라 목록 첫 화면은 2개로 채운다 (가이드 6-5)
const BRAND_PRODUCT_SKELETON_COUNT = 2;

interface BrandProductListSkeletonProps {
  /** 무한 스크롤 추가 로딩은 1개만 넘긴다 */
  count?: number;
}

/**
 * 브랜드 상품 목록의 골격입니다.
 * 목록 의미를 지키고 status 중첩을 막으려고 status는 쓰는 쪽이 답니다.
 */
export const BrandProductListSkeleton = ({
  count = BRAND_PRODUCT_SKELETON_COUNT,
}: BrandProductListSkeletonProps) => (
  <ul aria-hidden="true" className="flex flex-col gap-6 pt-2">
    {Array.from({ length: count }).map((_, index) => (
      <li key={`brand-product-skeleton-${index}`}>
        <SearchResultsProductCardSkeleton />
      </li>
    ))}
  </ul>
);
