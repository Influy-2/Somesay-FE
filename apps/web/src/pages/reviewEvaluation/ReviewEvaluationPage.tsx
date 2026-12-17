import { useParams } from 'react-router';

import {
  ReviewEvaluationBackground,
  ReviewEvaluationHeader,
  useExitReviewEvaluation,
} from '@/features/reviewEvaluation';
import { useFetchProductDetail } from '@/shared/hooks';

export const ReviewEvaluationPage = () => {
  const { productId: productIdParam } = useParams();
  // 라우트가 :productId 를 요구해 값은 늘 있지만, 숫자가 아닌 주소는 NaN 이 된다.
  const productId = Number(productIdParam);

  const { data: product } = useFetchProductDetail(productId);
  const exitReviewEvaluation = useExitReviewEvaluation(productId);

  return (
    <div className="relative flex min-h-full flex-col pt-11">
      <ReviewEvaluationBackground
        productImgUrl={product?.productImgUrl ?? null}
      />
      {/* TODO: 3단계에서 키워드 선택, 4단계에서 평가 단계를 넣는다 */}
      <ReviewEvaluationHeader
        doneState="hidden"
        onClose={exitReviewEvaluation}
      />
    </div>
  );
};
