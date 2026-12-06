import type { ProductCard } from '@somesay/shared';
import { SearchResultsProductCard } from '@/shared/components';
import { useFadeInAfterPending } from '@/shared/hooks/useFadeInAfterPending';
import cn from '@/utils/cn';
import { BrandProductListSkeleton } from './BrandProductListSkeleton';
import type { Ref } from 'react';

interface BrandProductListProps {
  products: ProductCard[];
  onHeartToggle: (productId: number) => void;
  isLoading: boolean;
  isError: boolean;
  emptyMessage: string;
  isFetchingNextPage: boolean;
  isFetchNextPageError: boolean;
  onRetry: () => void;
  onRetryNextPage: () => void;
  loadMoreRef: Ref<HTMLDivElement>;
}

export const BrandProductList = ({
  products,
  onHeartToggle,
  isLoading,
  isError,
  emptyMessage,
  isFetchingNextPage,
  isFetchNextPageError,
  onRetry,
  onRetryNextPage,
  loadMoreRef,
}: BrandProductListProps) => {
  const fadeIn = useFadeInAfterPending(isLoading);

  if (isLoading) {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label="브랜드 상품을 불러오는 중"
      >
        <BrandProductListSkeleton />
      </div>
    );
  }

  if (isError && products.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 px-4 py-16 text-center">
        <p className="body2-m text-grey06">상품을 불러오지 못했어요.</p>
        <button
          type="button"
          className="body2-sb border-grey03 text-grey-black border px-4 py-2"
          onClick={onRetry}
        >
          다시 시도
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <p className="body2-m text-grey06 px-4 py-16 text-center">
        {emptyMessage}
      </p>
    );
  }

  return (
    <>
      <ul
        data-feature="F-0153"
        className={cn('flex flex-col gap-6 pt-2', fadeIn)}
        aria-label="브랜드 상품 목록"
      >
        {products.map((product) => (
          <li key={product.productId}>
            <SearchResultsProductCard
              product={product}
              onHeartToggle={onHeartToggle}
            />
          </li>
        ))}
      </ul>
      <div data-feature="F-0153" ref={loadMoreRef} className="min-h-10 pb-10">
        {/* 무한 스크롤 추가 로딩은 하단에 1개만 (가이드 6-5) */}
        {isFetchingNextPage && (
          <div
            role="status"
            aria-busy="true"
            aria-label="브랜드 상품을 더 불러오는 중"
          >
            <BrandProductListSkeleton count={1} />
          </div>
        )}
        {isFetchNextPageError && !isFetchingNextPage && (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <p className="body2-m text-grey06">상품을 더 불러오지 못했어요.</p>
            <button
              type="button"
              className="body2-sb border-grey03 text-grey-black border px-4 py-2"
              onClick={onRetryNextPage}
            >
              다시 시도
            </button>
          </div>
        )}
      </div>
    </>
  );
};
