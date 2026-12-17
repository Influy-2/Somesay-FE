import { PATH } from '@/routes/path';

/**
 * 상품 상세에서 평가 화면으로 들어왔다는 표시입니다.
 * 나갈 때 뒤로가기(-1)로 상세에 돌아가면 기록에 상세가 두 번 쌓이지 않습니다.
 * 링크로 바로 들어왔거나 로그인을 거쳐 왔으면 이 표시가 없어 상세로 바꿔 이동합니다.
 */
export interface ReviewEvaluationLocationState {
  fromProductDetail: true;
}

export const getReviewEvaluationPath = (productId: number) =>
  `${PATH.REVIEW_EVALUATION.BASE}/${productId}`;

export const isFromProductDetail = (state: unknown) =>
  typeof state === 'object' &&
  state !== null &&
  'fromProductDetail' in state &&
  state.fromProductDetail === true;
