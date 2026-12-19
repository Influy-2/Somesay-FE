import { useState } from 'react';

import { usePostReviewReaction } from '@/shared/hooks';
import { useSnackbarStore } from '@/shared/stores';
import { getReactionRatio } from '../utils/reactionRatio';

import type { ReviewReactionResponse } from '@somesay/shared';
import type { ReviewVoteType } from '@/shared/components';

interface ReviewVoteEntry {
  vote: ReviewVoteType;
  /** 서버가 돌려준 집계. 응답 전에는 null */
  result: ReviewReactionResponse | null;
}

/**
 * 리뷰 평가 카드들의 공감·반대 상태를 모읍니다.
 *
 * - 누르는 즉시 vote 를 저장해 버튼 모션을 먼저 시작하고, 응답이 오면 집계(비율·코멘트 수)를 채웁니다.
 * - 실패하면(409 포함) 평가 전으로 되돌리고 알립니다.
 * - 응답 전에 다른 카드를 넘겨 또 평가할 수 있어, 호출마다 결과를 받도록 mutateAsync 를 씁니다
 *   (mutate 의 호출별 콜백은 마지막 호출에만 불립니다).
 */
export const useReviewEvaluationVotes = () => {
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);
  const { mutateAsync } = usePostReviewReaction();
  const [votes, setVotes] = useState<Record<number, ReviewVoteEntry>>({});

  const submitVote = (reviewId: number, vote: ReviewVoteType) => {
    if (votes[reviewId]) return;
    setVotes((prev) => ({ ...prev, [reviewId]: { vote, result: null } }));

    mutateAsync({ reviewId, vote })
      .then((result) => {
        setVotes((prev) => ({ ...prev, [reviewId]: { vote, result } }));
      })
      .catch(() => {
        setVotes((prev) => {
          const next = { ...prev };
          delete next[reviewId];
          return next;
        });
        showSnackbar('평가를 남기지 못했어요. 잠시 후 다시 시도해 주세요.');
      });
  };

  /** 카드에 넘길 값. 평가 전이면 모두 null */
  const getVoteState = (reviewId: number) => {
    const entry = votes[reviewId];
    const ratio = entry?.result ? getReactionRatio(entry.result) : null;
    return {
      vote: entry?.vote ?? null,
      agreeRatio: ratio?.agreeRatio ?? null,
      commentCount: entry?.result?.reviewCommentCount ?? null,
    };
  };

  /** 코멘트를 남긴 뒤 카드의 코멘트 버튼 숫자를 1 올린다. 집계를 받은 카드만 코멘트를 쓸 수 있다 */
  const addComment = (reviewId: number) => {
    setVotes((prev) => {
      const entry = prev[reviewId];
      if (!entry?.result) return prev;
      const reviewCommentCount = entry.result.reviewCommentCount + 1;
      return {
        ...prev,
        [reviewId]: {
          ...entry,
          result: { ...entry.result, reviewCommentCount },
        },
      };
    });
  };

  /** 코멘트를 지운 뒤 카드의 코멘트 버튼 숫자를 1 내린다 */
  const removeComment = (reviewId: number) => {
    setVotes((prev) => {
      const entry = prev[reviewId];
      if (!entry?.result || entry.result.reviewCommentCount === 0) return prev;
      const reviewCommentCount = entry.result.reviewCommentCount - 1;
      return {
        ...prev,
        [reviewId]: {
          ...entry,
          result: { ...entry.result, reviewCommentCount },
        },
      };
    });
  };

  /** 응답 대기 중인 평가도 포함한다. 실패하면 표에서 빠지므로 그때 함께 줄어든다 */
  const hasVoted = (reviewId: number) => reviewId in votes;
  const votedCount = Object.keys(votes).length;

  return {
    submitVote,
    getVoteState,
    addComment,
    removeComment,
    hasVoted,
    votedCount,
  };
};

export type ReviewEvaluationVotes = ReturnType<typeof useReviewEvaluationVotes>;
