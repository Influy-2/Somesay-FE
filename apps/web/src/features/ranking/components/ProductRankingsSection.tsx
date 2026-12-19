import { useMemo, useState } from 'react';

import { useAuthGuard } from '@/shared/hooks';
import {
  FeedbackMessage,
  HorizontalCategoriesTab,
  MoreButton,
  RankingListProductCard,
} from '@/shared/components';
import {
  useFetchCategories,
  useFetchProductsRanking,
  useProductWish,
} from '@/shared/hooks';
import { useFadeInAfterPending } from '@/shared/hooks/useFadeInAfterPending';
import cn from '@/utils/cn';
import { ProductRankingSkeleton } from './ProductRankingSkeleton';
import { flattenPages } from '@somesay/shared';

// 전체는 30위, 카테고리 필터 시 10위까지만 노출합니다(기획 2.1.1).
const PAGE_SIZE = 10;
const ALL_CATEGORY_ID = 0;
const ALL_RANKING_LIMIT = 30;
const FILTERED_PRODUCT_RANKING_LIMIT = 10;

export const ProductRankingsSection = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState(ALL_CATEGORY_ID);
  const { data: categoryGroups = [] } = useFetchCategories();
  const isAllCategory = selectedCategoryId === ALL_CATEGORY_ID;
  const productLimit = isAllCategory
    ? ALL_RANKING_LIMIT
    : FILTERED_PRODUCT_RANKING_LIMIT;

  // 서버 카테고리 앞에 '전체' 필터를 합성합니다.
  const categories = useMemo(
    () => [
      { id: ALL_CATEGORY_ID, label: '전체' },
      ...categoryGroups.map(({ mainCategoryId, mainCategoryName }) => ({
        id: mainCategoryId,
        label: mainCategoryName,
      })),
    ],
    [categoryGroups]
  );

  const query = useFetchProductsRanking({
    size: PAGE_SIZE,
    ...(isAllCategory ? {} : { mainCategoryId: selectedCategoryId }),
  });
  const products = flattenPages(query.data).slice(0, productLimit);
  const canLoadMore = products.length < productLimit && query.hasNextPage;

  // 더보기는 로그인 사용자에게만 허용합니다(기획).
  const { toggleWish } = useProductWish();
  const guardAction = useAuthGuard();
  const loadMore = guardAction(() => {
    if (!canLoadMore || query.isFetchingNextPage) return;
    void query.fetchNextPage();
  });

  const fadeIn = useFadeInAfterPending(query.isPending);

  const renderProducts = () => {
    if (query.isPending) {
      return (
        <div
          role="status"
          aria-busy="true"
          aria-label="상품 랭킹을 불러오는 중"
        >
          <ProductRankingSkeleton />
        </div>
      );
    }

    if (query.isError && products.length === 0) {
      return (
        <FeedbackMessage
          message="상품 랭킹을 불러오지 못했어요."
          onAction={() => void query.refetch()}
          isError
          className="py-16"
        />
      );
    }

    if (products.length === 0) {
      return (
        <FeedbackMessage
          message="해당 카테고리의 상품 랭킹이 없어요."
          className="py-16"
        />
      );
    }

    return (
      <div
        data-feature={['F-0017', 'F-0019']}
        className={cn('flex flex-col gap-6', fadeIn)}
      >
        <ol className="grid grid-cols-2 gap-x-1 gap-y-6">
          {products.map((product, index) => (
            <li key={product.productId} className="min-w-0 list-none">
              <RankingListProductCard
                {...product}
                ranking={index + 1}
                onHeartToggle={() =>
                  toggleWish({
                    productId: product.productId,
                    isWished: product.isWished,
                  })
                }
              />
            </li>
          ))}
        </ol>

        {/* 더보기 추가 로딩은 목록 하단에 1행만 (가이드 6-5) */}
        {query.isFetchingNextPage && (
          <div
            role="status"
            aria-busy="true"
            aria-label="상품 랭킹을 더 불러오는 중"
          >
            <ProductRankingSkeleton
              count={2}
              startRanking={products.length + 1}
            />
          </div>
        )}

        {/* 다음 페이지 오류에는 재시도, 정상 상태에는 더보기를 표시합니다. */}
        {query.isFetchNextPageError ? (
          <div className="px-4">
            <FeedbackMessage
              message="상품 랭킹을 더 불러오지 못했어요."
              onAction={loadMore}
              isError
              className="py-16"
            />
          </div>
        ) : (
          canLoadMore && (
            <div className="px-4">
              <MoreButton
                text={
                  query.isFetchingNextPage
                    ? '상품 랭킹을 불러오는 중'
                    : '상품 랭킹 더보기'
                }
                onClick={loadMore}
                disabled={query.isFetchingNextPage}
              />
            </div>
          )
        )}
      </div>
    );
  };

  return (
    <section aria-label="상품 랭킹">
      <div data-feature="F-0018" className="px-4 py-5">
        <HorizontalCategoriesTab
          categories={categories}
          selectedId={selectedCategoryId}
          onSelect={setSelectedCategoryId}
          ariaLabel="상품 랭킹 카테고리"
        />
      </div>

      {renderProducts()}
    </section>
  );
};
