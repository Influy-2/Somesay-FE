import { useParams } from 'react-router';

import {
  KeywordSelectStep,
  ReviewEvaluationBackground,
  ReviewEvaluationHeader,
  useReviewEvaluation,
} from '@/features/reviewEvaluation';

export const ReviewEvaluationPage = () => {
  const { productId: productIdParam } = useParams();
  // 라우트가 :productId 를 요구해 값은 늘 있지만, 숫자가 아닌 주소는 NaN 이 된다.
  const productId = Number(productIdParam);

  const { product, isKeywordStep, startEvaluation, exitReviewEvaluation } =
    useReviewEvaluation(productId);

  return (
    <div className="relative flex min-h-full flex-col pt-11">
      <ReviewEvaluationBackground
        productImgUrl={product?.productImgUrl ?? null}
      />
      <ReviewEvaluationHeader
        doneState="hidden"
        onClose={exitReviewEvaluation}
      />
      {isKeywordStep && (
        <KeywordSelectStep
          productId={productId}
          productName={product?.productName}
          onStart={startEvaluation}
          onLoadError={exitReviewEvaluation}
        />
      )}
      {/* TODO: 4단계에서 useReviewEvaluation 의 reviews 로 평가 덱을 그린다 */}
    </div>
  );
};
