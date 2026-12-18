import { useMutation } from '@tanstack/react-query';

import { fetchClient, unwrapApiData } from '@/shared/api';

interface PostReviewCommentParams {
  reviewId: number;
  commentContent: string;
}

/**
 * 리뷰에 코멘트를 남깁니다.
 *
 * 저장 요청이라 실패를 바로 알려야 해서 자동 재시도하지 않습니다. 실패를 어떻게 보여 줄지는 화면이 정합니다.
 * 코멘트 목록(무한 스크롤)은 invalidate 하면 페이지 경계가 흔들려 건드리지 않습니다.
 * 목록은 시트를 열 때 새로 마운트되며 다시 받습니다.
 */
export const usePostReviewComment = () =>
  useMutation({
    mutationFn: ({ reviewId, commentContent }: PostReviewCommentParams) =>
      unwrapApiData(
        fetchClient.POST('/api/v1/reviews/{reviewId}/comments', {
          params: { path: { reviewId } },
          body: { commentContent },
        })
      ),
    retry: false,
  });
