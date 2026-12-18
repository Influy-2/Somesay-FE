import { useParams } from 'react-router';

import {
  KeywordSelectStep,
  ReviewEvaluationBackground,
  ReviewEvaluationHeader,
  useReviewEvaluation,
  ReviewEvaluationStep,
} from '@/features/reviewEvaluation';

export const ReviewEvaluationPage = () => {
  const { productId: productIdParam } = useParams();
  // 라우트가 :productId 를 요구해 값은 늘 있지만, 숫자가 아닌 주소는 NaN 이 된다.
  const productId = Number(productIdParam);

  const {
    product,
    isKeywordStep,
    startEvaluation,
    reviews,
    isReviewsPending,
    isReviewsError,
    exitReviewEvaluation,
  } = useReviewEvaluation(productId);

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
      {!isKeywordStep && (
        <ReviewEvaluationStep
          product={product}
          reviews={reviews}
          isReviewsPending={isReviewsPending}
          isReviewsError={isReviewsError}
        />
      )}
    </div>
  );
};
