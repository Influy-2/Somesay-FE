import { useApiQuery } from '@/shared/api';

import { REACTION_REVIEW_DECK_SIZE } from './reaction.constants';

/**
 * 고른 칩으로 아직 평가하지 않은 리뷰를 조회합니다. 리뷰는 서버가 준 순서 그대로 씁니다.
 *
 * 서버는 '아직 평가하지 않은' 리뷰만 주므로, 평가 도중 다시 불러오면 방금 평가한 리뷰가 빠져
 * 넘기던 순서가 밀립니다. 그래서 진입할 때 한 번만 받고 다시 불러오지 않습니다.
 */
export const useFetchReactionReviews = (
  productId: number | undefined,
  chipIds: number[],
  { enabled = true }: { enabled?: boolean } = {}
) => {
  const isValidProductId =
    typeof productId === 'number' && Number.isFinite(productId);

  return useApiQuery(
    '/api/v1/products/{productId}/reaction/reviews',
    {
      params: {
        path: { productId: productId ?? 0 },
        query: { chipIds, size: REACTION_REVIEW_DECK_SIZE },
      },
    },
    {
      enabled: enabled && isValidProductId,
      staleTime: Infinity,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      // 리뷰 평가에서만 쓰고, 실패는 카드 자리에서 다시 시도로 안내한다.
      throwOnError: false,
    }
  );
};
