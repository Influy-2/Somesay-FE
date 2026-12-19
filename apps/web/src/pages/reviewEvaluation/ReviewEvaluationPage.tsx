import { useParams } from 'react-router';

import {
  KeywordSelectStep,
  ReviewEvaluationBackground,
  ReviewEvaluationDoneStep,
  ReviewEvaluationExitModal,
  ReviewEvaluationHeader,
  useReviewEvaluation,
  ReviewEvaluationStep,
} from '@/features/reviewEvaluation';
import { FeedbackMessage } from '@/shared/components';

export const ReviewEvaluationPage = () => {
  const { productId: productIdParam } = useParams();
  // 라우트가 :productId 를 요구해 값은 늘 있지만, 숫자가 아닌 주소는 NaN 이 된다.
  const productId = Number(productIdParam);

  const {
    product,
    isInvalidProduct,
    isProductError,
    retryProduct,
    isKeywordStep,
    startEvaluation,
    reviews,
    isReviewsPending,
    isReviewsError,
    retryReviews,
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
      {isInvalidProduct && (
        // 요청을 보낼 수 없는 주소라 다시 시도 대신 상품으로 돌려보낸다
        <FeedbackMessage
          message="상품 정보를 찾을 수 없어요."
          onAction={exitReviewEvaluation}
          actionLabel="상품으로 돌아가기"
          isError
          tone="onDark"
          className="relative py-16"
        />
      )}
      {!isInvalidProduct && isKeywordStep && (
        <KeywordSelectStep
          productId={productId}
          productName={product?.productName}
          onStart={startEvaluation}
          isProductError={isProductError}
          onRetryProduct={retryProduct}
        />
      )}
      {!isInvalidProduct && !isKeywordStep && (
        <ReviewEvaluationStep
          product={product}
          reviews={reviews}
          isReviewsPending={isReviewsPending}
          isReviewsError={isReviewsError}
          onRetryReviews={retryReviews}
          votes={votes}
        />
      )}
      <ReviewEvaluationExitModal
        isOpen={exitGuard.isExitDialogOpen}
        onContinue={exitGuard.continueEvaluation}
        onSaveAndExit={exitGuard.saveAndExit}
      />
    </div>
  );
};
