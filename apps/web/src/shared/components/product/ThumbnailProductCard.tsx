// 컴포넌트 Product/Thumbnail — brandName이 없으면 SingleLineTitle 변형
import { Link } from 'react-router';

import { formatRating, formatCount, formatPrice } from '@somesay/shared';

import { PATH } from '@/routes/path';

import { LoadingImage } from '../image/LoadingImage';
import { StarScore } from '../rating/StarScore';

interface ThumbnailProductCardProps {
  brandName?: string;
  productName: string;
  price: number | null;
  rating: number | null;
  reviewCount?: number;
  productImgUrl: string | null;
  productId?: number;
}

export const ThumbnailProductCard = ({
  brandName,
  productName,
  price,
  rating,
  reviewCount,
  productImgUrl,
  productId,
}: ThumbnailProductCardProps) => {
  const formattedReviewCount =
    reviewCount === undefined ? undefined : formatCount(reviewCount);
  const ratingLabel = rating == null ? '' : `, 별점 ${formatRating(rating)}점`;
  const reviewCountLabel =
    formattedReviewCount === undefined
      ? ''
      : `, 리뷰 ${formattedReviewCount}개`;
  const title = brandName ? `${brandName} ${productName}` : productName;

  return (
    <div
      className="border-grey02 relative flex w-full items-center overflow-hidden rounded-2xl border bg-white p-5"
      aria-label={`${title}, ${formatPrice(price)}${ratingLabel}${reviewCountLabel}`}
    >
      {/* 좌측 텍스트 */}
      <div
        className="body2-m relative flex w-1/2 shrink-0 flex-col gap-1 text-black"
        aria-hidden="true"
      >
        {brandName && <p className="truncate">{brandName}</p>}
        <p className="truncate">{productName}</p>
        <p className="truncate">{formatPrice(price)}</p>
        <div className="flex items-center gap-1">
          {/* 별점 */}
          {rating != null && <StarScore rating={rating} />}
          {formattedReviewCount !== undefined && (
            <span className="truncate">({formattedReviewCount})</span>
          )}
        </div>
      </div>

      {/* 우측 이미지 + 블러 */}
      <div
        className="absolute top-0 right-0 flex h-full w-1/2 shrink-0"
        aria-hidden="true"
      >
        <LoadingImage
          src={productImgUrl}
          alt=""
          wrapperClassName="h-full w-full"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-y-0 left-0 w-2/5"
          style={{
            background:
              'linear-gradient(268.36deg, rgba(255,255,255,0) 26.148%, rgba(255,255,255,0.7) 68.95%, rgb(255,255,255) 97.484%)',
          }}
        />
      </div>

      {productId !== undefined && (
        <Link
          to={`${PATH.PRODUCT.BASE}/${productId}`}
          className="absolute inset-0 z-10"
          aria-label={`${title} 상세 보기`}
        />
      )}
    </div>
  );
};
