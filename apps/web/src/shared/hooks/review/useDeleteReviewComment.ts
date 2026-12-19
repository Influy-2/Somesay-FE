import { useMutation, useQueryClient } from '@tanstack/react-query';

import { fetchClient, unwrapApiData } from '@/shared/api';
import { removeCommentFromCache } from './reviewCommentsCache';

interface DeleteReviewCommentParams {
  reviewId: number;
  /** 목록 캐시에서 뺄 코멘트. 요청에는 쓰지 않는다 (리뷰당 내 코멘트는 1개) */
  commentId: number;
}

/**
 * 내 코멘트를 지웁니다. 평가(공감·반대)는 남습니다.
 *
 * 저장 요청이라 실패를 바로 알려야 해서 자동 재시도하지 않습니다. 실패를 어떻게 보여 줄지는 화면이 정합니다.
 * 성공하면 열려 있는 코멘트 목록에서 바로 뺍니다.
 */
export const useDeleteReviewComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ reviewId }: DeleteReviewCommentParams) =>
      unwrapApiData(
        fetchClient.DELETE('/api/v1/reviews/{reviewId}/comments', {
          params: { path: { reviewId } },
        })
      ),
    retry: false,
    onSuccess: (_, { reviewId, commentId }) => {
      removeCommentFromCache(queryClient, reviewId, commentId);
    },
  });
};
