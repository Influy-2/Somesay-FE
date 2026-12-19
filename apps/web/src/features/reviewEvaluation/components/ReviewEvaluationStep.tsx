import type {
  ProductDetailResponse,
  ReactionReviewResponse,
} from '@somesay/shared';

import { ReviewProductLink } from '@/shared/components';
import { useFadeInAfterPending } from '@/shared/hooks/useFadeInAfterPending';
import { useEvaluationDensity } from '../hooks/useEvaluationDensity';
import { toDensityStyle } from '../utils/evaluationDensity';
import { ReviewEvaluationCarousel } from './ReviewEvaluationCarousel';
import { ReviewEvaluationCarouselSkeleton } from './ReviewEvaluationCarouselSkeleton';

import type { ReviewEvaluationVotes } from '../hooks/useReviewEvaluationVotes';

interface ReviewEvaluationStepProps {
  /** 상단 고정 상품 정보(ReviewProductLink). 상품을 받기 전에는 undefined */
  product:
    | Pick<ProductDetailResponse, 'brandName' | 'productName' | 'productImgUrl'>
    | undefined;
  /** 평가할 리뷰. 서버가 준 순서 그대로 넘긴다 (받기 전에는 undefined) */
  reviews: ReactionReviewResponse[] | undefined;
  isReviewsPending: boolean;
  votes: ReviewEvaluationVotes;
}

// 10.1.1·10.1.2·10.1.4 리뷰를 한 장씩 넘기며 평가하는 단계
// 헤더(2.75rem)를 뺀 화면 높이를 채워, 카드가 남은 높이만큼 늘어나게 한다 (넘치는 글은 카드 안에서 스크롤)
// 화면 높이로 고른 단계의 간격을 CSS 변수로 내려 주고, 하위 요소는 변수만 읽는다
export const ReviewEvaluationStep = ({
  product,
  reviews,
  isReviewsPending,
  votes,
}: ReviewEvaluationStepProps) => {
  const { level, stage } = useEvaluationDensity();
  const fadeIn = useFadeInAfterPending(isReviewsPending);

  return (
    <div
      // QA 때 기기별로 어떤 단계가 골라졌는지 바로 확인하려고 남긴다
      data-density={level}
      style={toDensityStyle(stage)}
      className="relative flex h-[calc(100dvh-2.75rem)] flex-col"
    >
      {product ? (
        <ReviewProductLink
          brandName={product.brandName}
          productName={product.productName}
          productImgUrl={product.productImgUrl}
        />
      ) : (
        // 상품을 받기 전에도 캐러셀 위치가 흔들리지 않게 자리만 잡아 둔다 (상품 영역 2.375rem + 위아래 여백)
        <div
          className="h-[calc(2.375rem+var(--eval-product-py)*2)] shrink-0"
          aria-hidden="true"
        />
      )}

      <div className="flex min-h-0 flex-1 flex-col pt-(--eval-product-to-card) pb-(--eval-card-bottom)">
        {/* 조회 실패·0개는 그리지 않는다. 바로 다른 화면으로 옮긴다 (useReviewEvaluation) */}
        {isReviewsPending && <ReviewEvaluationCarouselSkeleton />}
        {reviews && reviews.length > 0 && (
          <ReviewEvaluationCarousel
            reviews={reviews}
            votes={votes}
            className={fadeIn}
          />
        )}
      </div>
    </div>
  );
};
