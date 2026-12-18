import { useId } from 'react';
import { useNavigate } from 'react-router';

import type {
  ProductDetailResponse,
  ReactionReviewResponse,
} from '@somesay/shared';

import { CTAButton, LoadingImage, ProfileImage } from '@/shared/components';
import { PATH } from '@/routes/path';

interface ReviewEvaluationDoneStepProps {
  /** 상품을 받기 전에는 undefined (상품 영역을 그리지 않는다) */
  product:
    | Pick<ProductDetailResponse, 'brandName' | 'productName' | 'productImgUrl'>
    | undefined;
  /** 이번에 평가한 리뷰. 개수와 크리에이터 사진 줄에 쓴다 */
  evaluatedReviews: Pick<
    ReactionReviewResponse,
    'reviewId' | 'creatorId' | 'creatorProfileImgUrl'
  >[];
  onBackToProduct: () => void;
}

// 10.2.3 평가 완료 — 이번에 평가한 리뷰 수와 크리에이터를 보여 주는 성취감 화면
export const ReviewEvaluationDoneStep = ({
  product,
  evaluatedReviews,
  onBackToProduct,
}: ReviewEvaluationDoneStepProps) => {
  const navigate = useNavigate();
  const titleId = useId();

  // 평가 화면 기록을 바꿔 두어, 마이페이지에서 뒤로가면 평가 화면이 아니라 상품 상세로 간다
  const goToMyEvaluations = () =>
    navigate(`${PATH.MY_PAGE.BASE}/${PATH.MY_PAGE.REVIEW_EVALUATION.BASE}`, {
      replace: true,
    });

  return (
    <section
      data-feature="F-0147"
      aria-labelledby={titleId}
      className="flex min-h-full flex-col bg-white"
    >
      {/* 아래 여백은 하단 고정 바 높이(버튼 둘 + 여백)만큼 둔다 */}
      <div className="flex flex-1 flex-col items-center justify-center gap-9 px-4 pb-36.5">
        {product && (
          <div className="flex flex-col items-center gap-2">
            <LoadingImage
              src={product.productImgUrl}
              alt=""
              loading="eager"
              wrapperClassName="size-25 rounded-full"
              className="size-full object-cover"
            />
            <p className="body2-m text-grey06 text-center">
              [{product.brandName}] {product.productName}
            </p>
          </div>
        )}

        <div className="flex w-full flex-col items-center gap-3">
          {/* 개수는 제목이 말해 주어 사진 줄은 낭독하지 않는다 */}
          <ul
            aria-hidden="true"
            className="flex flex-wrap justify-center opacity-80"
          >
            {evaluatedReviews.map((review) => (
              <li key={review.reviewId} className="-ml-1 first:ml-0">
                <ProfileImage
                  src={review.creatorProfileImgUrl}
                  size={28}
                  seed={review.creatorId}
                />
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-center gap-2 text-center">
            <h2 id={titleId} className="subhead-sb text-black">
              리뷰 {evaluatedReviews.length}개에 대한 평가를 완료했어요!
            </h2>
            <p className="body2-m text-grey08">
              평가한 내용은 나에게 맞는 리뷰 추천에 반영돼요
            </p>
          </div>
        </div>
      </div>

      <div className="border-grey02 fixed bottom-0 left-1/2 flex w-full max-w-110 -translate-x-1/2 flex-col gap-3 border-t bg-white px-4 pt-2 pb-7.5">
        <CTAButton
          label="내 평가 내역 보러가기"
          variant="secondary"
          onClick={goToMyEvaluations}
        />
        <CTAButton label="상품 페이지로 돌아가기" onClick={onBackToProduct} />
      </div>
    </section>
  );
};
