import { SearchResultsProductCard } from '@/shared/components';
import { useFadeInAfterPending } from '@/shared/hooks/useFadeInAfterPending';
import cn from '@/utils/cn';

import { WishProductListSkeleton } from './WishProductListSkeleton';

import type { ProductCard } from '@somesay/shared';

interface WishProductListProps {
  products: ProductCard[];
  onHeartToggle: (productId: number) => void;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}

export const WishProductList = ({
  products,
  onHeartToggle,
  isLoading,
  isError,
  onRetry,
}: WishProductListProps) => {
  const fadeIn = useFadeInAfterPending(isLoading);

  if (isLoading) {
    return (
      <div role="status" aria-busy="true" aria-label="찜한 상품을 불러오는 중">
        <WishProductListSkeleton />
      </div>
    );
  }

  // 다음 페이지 실패는 WishLoadMore가 안내하므로, 목록이 비었을 때만 여기서 막습니다.
  if (isError && products.length === 0) {
    return (
      <div
        role="alert"
        className="flex flex-col items-center gap-3 px-4 py-16 text-center"
      >
        <p className="body2-m text-grey06">
          상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.
        </p>
        <button
          type="button"
          className="body2-sb border-grey03 border px-4 py-2 text-black"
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
        찜한 상품이 없어요.
      </p>
    );
  }

  return (
    <ul aria-label="상품 목록" className={cn('flex flex-col gap-6', fadeIn)}>
      {products.map((product) => (
        <li key={product.productId}>
          <SearchResultsProductCard
            product={product}
            onHeartToggle={onHeartToggle}
          />
        </li>
      ))}
    </ul>
  );
};
