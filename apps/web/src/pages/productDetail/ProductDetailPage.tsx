import { Link, useNavigate, useParams } from 'react-router';
import { PageHeader, ShareButton } from '@/shared/components';
import { Back24Icon, Home24OffIcon } from '@/shared/icons';
import {
  ProductHero,
  ProductHeroSkeleton,
  ProductReviewCtaBar,
  CreatorReviewSummarySection,
  ReviewRankingList,
  SimilarProductsList,
  useProductDetail,
} from '@/features/productDetail';
import {
  getReviewEvaluationPath,
  type ReviewEvaluationLocationState,
} from '@/features/reviewEvaluation';
import { PATH } from '@/routes/path';
import cn from '@/utils/cn';
import { useFadeInAfterPending } from '@/shared/hooks/useFadeInAfterPending';

export const ProductDetailPage = () => {
  const navigate = useNavigate();

  const { productId: productIdParam } = useParams();
  const parsedProductId = Number(productIdParam);
  const productId =
    productIdParam !== undefined && Number.isFinite(parsedProductId)
      ? parsedProductId
      : undefined;

  const {
    product,
    reviewOverview,
    similarProducts,
    isLoading,
    hasError,
    onHeartToggle,
  } = useProductDetail(productId);
  const fadeIn = useFadeInAfterPending(isLoading);

  const handleGoToReviewEvaluation = () => {
    if (productId === undefined) return;
    const state: ReviewEvaluationLocationState = { fromProductDetail: true };
    navigate(getReviewEvaluationPath(productId), { state });
  };

  const shareTitle = product
    ? `${product.brandName} ${product.productName}`
    : '';

  return (
    <div className="mt-13.5 flex flex-col bg-white pb-30">
      <PageHeader
        title="상품 여론 보기"
        left={
          <button
            data-feature="F-0100"
            onClick={() => navigate(-1)}
            aria-label="뒤로 가기"
            type="button"
          >
            <Back24Icon aria-hidden="true" />
          </button>
        }
        right={[
          <Link
            data-feature="F-0101"
            key="home"
            to={PATH.HOME.BASE}
            aria-label="홈으로 이동"
          >
            <Home24OffIcon aria-hidden="true" />
          </Link>,
          <ShareButton
            key="share"
            title={shareTitle}
            text={`${shareTitle} 상품 여론을 확인해 보세요.`}
            ariaLabel={`${shareTitle} 상품 여론 공유하기`}
          />,
        ]}
      />

      <div className="bg-grey01 flex flex-col gap-2">
        {/* TODO: 임시 에러, 로딩중 처리 */}
        {hasError && (
          <div className="body2-m bg-white px-4 py-10 text-center">
            상품 정보를 불러오지 못했어요.
          </div>
        )}

        {isLoading && <ProductHeroSkeleton />}

        {product && (
          <div className={cn('flex flex-col gap-2', fadeIn)}>
            <ProductHero product={product} onHeartToggle={onHeartToggle} />
            {reviewOverview && (
              <CreatorReviewSummarySection {...reviewOverview} />
            )}
            <ReviewRankingList {...(productId ? { productId } : {})} />
            <SimilarProductsList products={similarProducts} />
          </div>
        )}
      </div>

      <ProductReviewCtaBar
        onReviewEvaluationClick={handleGoToReviewEvaluation}
      />
    </div>
  );
};
