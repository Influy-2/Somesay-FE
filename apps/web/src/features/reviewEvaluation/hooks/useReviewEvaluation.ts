import { useCallback, useState } from 'react';

import { useFetchProductDetail, useFetchReactionReviews } from '@/shared/hooks';
import { useExitReviewEvaluation } from './useExitReviewEvaluation';
import { useReviewEvaluationExitGuard } from './useReviewEvaluationExitGuard';
import { useReviewEvaluationVotes } from './useReviewEvaluationVotes';

import type { ReviewEvaluationDoneState } from '../components/ReviewEvaluationHeader';

/**
 * 리뷰 평가 화면의 데이터와 단계를 모읍니다.
 *
 * - 단계: 고른 칩(chipIds)이 null 이면 키워드 선택, 배열이면 평가 단계입니다. 0개도 평가 단계입니다.
 *   헤더 '완료'를 누르면 완료 단계(10.2.3)입니다.
 * - 평가 단계에서 나가려 하면 완료 팝업(10.1.3)이 막습니다 (useReviewEvaluationExitGuard 참고).
 * - 평가 결과는 완료 화면에서도 쓰여 캐러셀이 아니라 여기서 듭니다.
 * - 평가할 리뷰는 '평가 시작하기'로 칩이 정해진 뒤에 한 번만 받습니다 (useFetchReactionReviews 참고).
 * - 조회 실패는 화면을 떠나지 않고 그 자리에서 다시 시도로 안내합니다.
 * - 주소의 productId 가 숫자가 아니면 요청을 보낼 수 없어 상품으로 돌아가기만 안내합니다.
 */
export const useReviewEvaluation = (productId: number) => {
  const exitReviewEvaluation = useExitReviewEvaluation(productId);

  // 라우트가 :productId 를 요구해 값은 늘 있지만, 숫자가 아닌 주소는 NaN 이 되어 요청이 꺼진다
  const isInvalidProduct = !Number.isFinite(productId);
  const {
    data: product,
    isError: isProductError,
    refetch: refetchProduct,
  } = useFetchProductDetail(productId, { throwOnError: false });

  const [chipIds, setChipIds] = useState<number[] | null>(null);
  const isKeywordStep = chipIds === null;
  const [isDone, setIsDone] = useState(false);

  const votes = useReviewEvaluationVotes();

  // 블로커 effect 의존성으로 쓰여 참조를 고정한다
  const backToKeywordStep = useCallback(() => setChipIds(null), []);
  const exitGuard = useReviewEvaluationExitGuard({
    isEvaluating: !isKeywordStep && !isDone,
    votedCount: votes.votedCount,
    backToKeywordStep,
    exitReviewEvaluation,
  });

  // TODO: 서버가 지금은 칩 0개 요청에 400(CHIP_REQUIRED)을 준다. 서버가 0개를 허용하면 그대로 동작한다.
  const reviewDeck = useFetchReactionReviews(productId, chipIds ?? [], {
    enabled: !isKeywordStep,
  });

  const doneState: ReviewEvaluationDoneState = isKeywordStep
    ? 'hidden'
    : votes.votedCount > 0
      ? 'enabled'
      : 'disabled';

  // 덱 순서 그대로. 완료 화면의 개수·크리에이터 사진에 쓴다
  const evaluatedReviews =
    reviewDeck.data?.filter((review) => votes.hasVoted(review.reviewId)) ?? [];

  return {
    product,
    isInvalidProduct,
    isProductError,
    retryProduct: () => void refetchProduct(),
    isKeywordStep,
    startEvaluation: setChipIds,
    /** 평가 단계에서 넘길 리뷰. 4단계에서 평가 캐러셀이 쓴다 */
    reviews: reviewDeck.data,
    isReviewsPending: reviewDeck.isPending,
    isReviewsError: reviewDeck.isError,
    // 실패 상태라 받은 덱이 없어, 다시 받아도 넘기던 순서가 밀리지 않는다
    retryReviews: () => void reviewDeck.refetch(),
    exitReviewEvaluation,
    votes,
    doneState,
    isDone,
    completeEvaluation: () => setIsDone(true),
    evaluatedReviews,
    exitGuard,
  };
};
