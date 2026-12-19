import { useParams } from 'react-router';

import {
  KeywordSelectStep,
  ReviewEvaluationBackground,
  ReviewEvaluationDoneStep,
  ReviewEvaluationExitDialog,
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
    votes,
    doneState,
    isDone,
    completeEvaluation,
    evaluatedReviews,
    exitGuard,
  } = useReviewEvaluation(productId);

  // 완료 화면은 흰 배경에 헤더가 없어 평가 화면 틀을 쓰지 않는다
  if (isDone) {
    return (
      <ReviewEvaluationDoneStep
        product={product}
        evaluatedReviews={evaluatedReviews}
        onBackToProduct={exitReviewEvaluation}
      />
    );
  }

  return (
    <div className="relative flex min-h-full flex-col pt-11">
      <ReviewEvaluationBackground
        productImgUrl={product?.productImgUrl ?? null}
      />
      <ReviewEvaluationHeader
        doneState={doneState}
        onClose={exitReviewEvaluation}
        onDone={completeEvaluation}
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
          votes={votes}
        />
      )}
      <ReviewEvaluationExitDialog
        isOpen={exitGuard.isExitDialogOpen}
        onContinue={exitGuard.continueEvaluation}
        onSaveAndExit={exitGuard.saveAndExit}
      />
    </div>
  );
};
