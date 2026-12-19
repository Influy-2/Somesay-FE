import type { ReactNode, Ref } from 'react';

import { FeedbackMessage } from '@/shared/components';

interface WishLoadMoreProps {
  loadMoreRef: Ref<HTMLDivElement>;
  isFetchingNextPage: boolean;
  isFetchNextPageError: boolean;
  onRetryNextPage: () => void;
  /** 추가 로딩 중 하단에 보일 스켈레톤 1행 — 탭마다 목록 모양이 달라 쓰는 쪽이 넘긴다 */
  skeleton: ReactNode;
}

// 목록 끝에 닿으면 다음 페이지를 부르는 감시 영역입니다.
export const WishLoadMore = ({
  loadMoreRef,
  isFetchingNextPage,
  isFetchNextPageError,
  onRetryNextPage,
  skeleton,
}: WishLoadMoreProps) => {
  return (
    <div ref={loadMoreRef} className="min-h-10 pb-10">
      {isFetchingNextPage && (
        <div role="status" aria-busy="true" aria-label="더 불러오는 중">
          {skeleton}
        </div>
      )}
      {isFetchNextPageError && !isFetchingNextPage && (
        <FeedbackMessage
          message="더 불러오지 못했어요."
          onAction={onRetryNextPage}
          isError
          className="py-4"
        />
      )}
    </div>
  );
};
