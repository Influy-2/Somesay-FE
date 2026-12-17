import { useMutation } from '@tanstack/react-query';

import { fetchClient, unwrapApiData } from '@/shared/api';
import { REVIEW_VOTE_TO_REQUEST } from './reaction.constants';

import type { ReviewVoteType } from '@/shared/components';

interface PostReviewReactionParams {
  reviewId: number;
  vote: ReviewVoteType;
}

/**
 * 리뷰에 공감·반대를 남기고 갱신된 집계(공감 수·반대 수·코멘트 수)를 받습니다.
 *
 * 리뷰당 한 번만 가능해 같은 요청을 다시 보내면 409 가 오므로 자동 재시도하지 않습니다.
 * 실패·409 를 어떻게 보여 줄지는 화면이 mutate 콜백에서 정합니다.
 */
export const usePostReviewReaction = () =>
  useMutation({
    mutationFn: ({ reviewId, vote }: PostReviewReactionParams) =>
      unwrapApiData(
        fetchClient.POST('/api/v1/reviews/{reviewId}/reaction', {
          params: { path: { reviewId } },
          body: { reactionType: REVIEW_VOTE_TO_REQUEST[vote] },
        })
      ),
    retry: false,
  });
