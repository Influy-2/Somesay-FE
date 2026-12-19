import { useApiQuery } from '@/shared/api';

// 리뷰 평가 키워드 선택 화면의 좋았던 점·아쉬운 점 칩을 조회합니다.
// TODO: 상세에서 이미 공감한 칩을 선택된 상태로 보여 주려면 내 공감 여부가 필요합니다. 서버에 필드가 생기면 반영합니다.
export const useFetchReactionChips = (productId?: number) => {
  const isValidProductId =
    typeof productId === 'number' && Number.isFinite(productId);

  return useApiQuery(
    '/api/v1/products/{productId}/reaction/chips',
    { params: { path: { productId: productId ?? 0 } } },
    {
      enabled: isValidProductId,
      // 리뷰 평가 키워드 선택에서만 쓰고, 실패는 그 화면 안에서 다시 시도로 안내한다.
      throwOnError: false,
    }
  );
};
