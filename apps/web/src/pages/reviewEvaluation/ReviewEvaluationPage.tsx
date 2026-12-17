import { useState } from 'react';
import { useParams } from 'react-router';

import {
  KeywordSelectStep,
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

  // null 이면 키워드 선택 단계, 배열이면 그 칩으로 평가하는 단계 (0개도 평가 단계다)
  const [chipIds, setChipIds] = useState<number[] | null>(null);

  return (
    <div className="relative flex min-h-full flex-col pt-11">
      <ReviewEvaluationBackground
        productImgUrl={product?.productImgUrl ?? null}
      />
      <ReviewEvaluationHeader
        doneState="hidden"
        onClose={exitReviewEvaluation}
      />
      {chipIds === null && (
        <KeywordSelectStep
          productId={productId}
          productName={product?.productName}
          onStart={setChipIds}
          onLoadError={exitReviewEvaluation}
        />
      )}
      {/* TODO: 4단계에서 chipIds 로 평가 단계를 그린다 */}
    </div>
  );
};
