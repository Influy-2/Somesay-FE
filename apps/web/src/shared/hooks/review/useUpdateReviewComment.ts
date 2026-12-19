import { useMutation, useQueryClient } from '@tanstack/react-query';

import { fetchClient, unwrapApiData } from '@/shared/api';
import { setCommentContentInCache } from './reviewCommentsCache';

interface UpdateReviewCommentParams {
  reviewId: number;
  /** 목록 캐시에서 고칠 코멘트. 요청에는 쓰지 않는다 (리뷰당 내 코멘트는 1개) */
  commentId: number;
  commentContent: string;
}

/**
 * 내 코멘트를 고칩니다. 길이 규칙은 작성과 같습니다.
 *
 * 저장 요청이라 실패를 바로 알려야 해서 자동 재시도하지 않습니다. 실패를 어떻게 보여 줄지는 화면이 정합니다.
 * 성공하면 열려 있는 코멘트 목록에 서버가 돌려준 내용을 바로 반영합니다.
 */
export const useUpdateReviewComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ reviewId, commentContent }: UpdateReviewCommentParams) =>
      unwrapApiData(
        fetchClient.PUT('/api/v1/reviews/{reviewId}/comments', {
          params: { path: { reviewId } },
          body: { commentContent },
        })
      ),
    retry: false,
    onSuccess: (comment, { reviewId, commentId }) => {
      setCommentContentInCache(
        queryClient,
        reviewId,
        commentId,
        comment.commentContent
      );
    },
  });
};
