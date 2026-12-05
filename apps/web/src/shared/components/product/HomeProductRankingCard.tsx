// Product/랭킹용/홈 컴포넌트
import {
  formatRating,
  formatCount,
  formatPrice,
  type ProductPreviewCard,
} from '@somesay/shared';
import { Link } from 'react-router';

import { PATH } from '@/routes/path';
import { AvatarStack } from './AvatarStack';
import { HeartButton } from '../buttons/HeartButton';
import { StarScore } from '../rating/StarScore';

type HomeProductRankingCardProps = ProductPreviewCard & {
  ranking: number;
  onHeartToggle: () => void;
};

export const HomeProductRankingCard = ({
  productId,
  productImgUrl,
  brandName,
  productName,
  productPrice,
  productAvgRating,
  productReviewCount,
  ranking,
  isWished,
  creatorProfileImgUrls,
  onHeartToggle,
}: HomeProductRankingCardProps) => {
  const formattedReviewCount = productReviewCount
    ? formatCount(productReviewCount)
    : '0';

  return (
    <article
      className="relative flex flex-1 shrink-0 flex-col items-start"
      aria-label={`${ranking}위 ${brandName} ${productName}, ${formatPrice(productPrice)}, 별점 ${formatRating(productAvgRating)}점, 리뷰 ${formattedReviewCount}개`}
    >
      {/* 이미지 영역 */}
      <div className="border-grey02 relative h-50 w-full overflow-hidden rounded-xl border">
        {/* 상품 이미지 */}
        <div aria-hidden="true" className="size-full">
          {productImgUrl && productImgUrl.length > 0 && (
            <img
              src={productImgUrl}
              alt=""
              className="size-full object-cover"
            />
          )}
        </div>

        {/* 랭킹 배지 */}
        <div
          aria-hidden="true"
          className="border-grey02 absolute top-2 left-2 flex size-8 items-center justify-center rounded-lg border bg-black"
        >
          <span className="body2-m text-white">{ranking}</span>
        </div>

        {/* 찜 버튼 */}
        <div className="absolute right-2 bottom-2 z-1">
          <HeartButton
            isHearted={isWished}
            onHeartToggle={onHeartToggle}
            productName={productName}
          />
        </div>
      </div>

      {/* 텍스트 정보 영역 */}
      <div
        className="flex w-full flex-col gap-1 pt-2 text-black"
        aria-hidden="true"
      >
        {/* 브랜드 */}
        <p className="body2-m truncate text-black">{brandName}</p>

        {/* 상품명 */}
        <p className="body2-m w-full truncate text-black">{productName}</p>

        {/* 가격 */}
        <p className="body2-m truncate text-black">
          {formatPrice(productPrice)}
        </p>

        {/* 별점 + 리뷰수 + 크리에이터 프로필 */}
        <div className="flex items-center gap-1">
          {/* 별점 */}
          <StarScore rating={productAvgRating} />
          {/* 리뷰수 */}
          <span className="body2-m">({formattedReviewCount})</span>
          {/* 크리에이터 프로필 스택 */}
          <AvatarStack creatorProfileImgUrls={creatorProfileImgUrls} />
        </div>
      </div>
      <Link
        to={`${PATH.PRODUCT.BASE}/${productId}`}
        className="absolute inset-0"
      />
    </article>
  );
};
