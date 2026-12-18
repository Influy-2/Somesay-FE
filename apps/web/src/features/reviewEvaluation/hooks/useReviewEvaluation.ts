import { useEffect, useState } from 'react';

import { useFetchProductDetail, useFetchReactionReviews } from '@/shared/hooks';
import { useSnackbarStore } from '@/shared/stores';
import { useExitReviewEvaluation } from './useExitReviewEvaluation';

/**
 * 리뷰 평가 화면의 데이터와 단계를 모읍니다.
 *
 * - 단계: 고른 칩(chipIds)이 null 이면 키워드 선택, 배열이면 평가 단계입니다. 0개도 평가 단계입니다.
 * - 평가할 리뷰는 '평가 시작하기'로 칩이 정해진 뒤에 한 번만 받습니다 (useFetchReactionReviews 참고).
 * - 상품 정보를 받지 못하면 제목·배경을 그릴 수 없어 이전 화면으로 돌아갑니다.
 */
export const useReviewEvaluation = (productId: number) => {
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);
  const exitReviewEvaluation = useExitReviewEvaluation(productId);

  const { data: product, isError: isProductError } =
    useFetchProductDetail(productId);

  const [chipIds, setChipIds] = useState<number[] | null>(null);
  const isKeywordStep = chipIds === null;

  // TODO: 서버가 지금은 칩 0개 요청에 400(CHIP_REQUIRED)을 준다. 서버가 0개를 허용하면 그대로 동작한다.
  const reviewDeck = useFetchReactionReviews(productId, chipIds ?? [], {
    enabled: !isKeywordStep,
  });

  useEffect(() => {
    if (!isProductError) return;
    showSnackbar('상품 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
    exitReviewEvaluation();
  }, [isProductError, showSnackbar, exitReviewEvaluation]);

  return {
    product,
    isKeywordStep,
    startEvaluation: setChipIds,
    /** 평가 단계에서 넘길 리뷰. 4단계에서 평가 캐러셀이 쓴다 */
    reviews: reviewDeck.data,
    isReviewsPending: reviewDeck.isPending,
    isReviewsError: reviewDeck.isError,
    exitReviewEvaluation,
  };
};
