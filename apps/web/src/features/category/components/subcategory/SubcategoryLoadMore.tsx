import type { Ref } from 'react';

import { FeedbackMessage } from '@/shared/components';

import { SubcategoryProductListSkeleton } from './SubcategoryProductListSkeleton';

interface SubcategoryLoadMoreProps {
  loadMoreRef: Ref<HTMLDivElement>;
  isFetchingNextPage: boolean;
  isFetchNextPageError: boolean;
  onRetryNextPage: () => void;
}

// 목록 끝에 닿으면 다음 페이지를 부르는 감시 영역입니다.
export const SubcategoryLoadMore = ({
  loadMoreRef,
  isFetchingNextPage,
  isFetchNextPageError,
  onRetryNextPage,
}: SubcategoryLoadMoreProps) => {
  return (
    <div ref={loadMoreRef} className="min-h-10 pb-10">
      {/* 무한 스크롤 추가 로딩은 하단에 1개만 (가이드 6-5) */}
      {isFetchingNextPage && (
        <div role="status" aria-busy="true" aria-label="상품을 더 불러오는 중">
          <SubcategoryProductListSkeleton count={1} />
        </div>
      )}
      {isFetchNextPageError && !isFetchingNextPage && (
        <FeedbackMessage
          message="상품을 더 불러오지 못했어요."
          onAction={onRetryNextPage}
          isError
          className="py-4"
        />
      )}
    </div>
  );
};
