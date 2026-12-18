import type {
  ProductDetailResponse,
  ReactionReviewResponse,
} from '@somesay/shared';

import { ReviewProductLink } from '@/shared/components';
import { ReviewEvaluationCarousel } from './ReviewEvaluationCarousel';

interface ReviewEvaluationStepProps {
  /** 상단 고정 상품 정보(ReviewProductLink). 상품을 받기 전에는 undefined */
  product:
    | Pick<ProductDetailResponse, 'brandName' | 'productName' | 'productImgUrl'>
    | undefined;
  /** 평가할 리뷰. 서버가 준 순서 그대로 넘긴다 (받기 전에는 undefined) */
  reviews: ReactionReviewResponse[] | undefined;
  isReviewsPending: boolean;
  isReviewsError: boolean;
}

// 10.1.1·10.1.2·10.1.4 리뷰를 한 장씩 넘기며 평가하는 단계
// 헤더(2.75rem)를 뺀 화면 높이를 채워, 카드가 화면 아래까지 늘어나게 한다
export const ReviewEvaluationStep = ({
  product,
  reviews,
  isReviewsPending,
  isReviewsError,
}: ReviewEvaluationStepProps) => (
  <div className="relative flex h-[calc(100dvh-2.75rem)] flex-col">
    {product ? (
      <ReviewProductLink
        brandName={product.brandName}
        productName={product.productName}
        productImgUrl={product.productImgUrl}
      />
    ) : (
      // 상품을 받기 전에도 캐러셀 위치가 흔들리지 않게 자리만 잡아 둔다 (썸네일 2.25rem + 위아래 1rem)
      <div className="h-17 shrink-0" aria-hidden="true" />
    )}

    <div className="flex min-h-0 flex-1 flex-col pt-8 pb-8">
      {/* TODO: 리뷰 로딩·에러(지금은 칩 0개면 400)·빈 상태 화면 */}
      {!isReviewsPending && !isReviewsError && reviews && (
        <ReviewEvaluationCarousel reviews={reviews} />
      )}
    </div>
  </div>
);
