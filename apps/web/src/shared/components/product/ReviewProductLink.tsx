// 컴포넌트 Product/ReviewProductLink — 리뷰 평가 화면 위에 고정되는 상품 정보 (어두운 배경용)
import type { ProductDetailResponse } from '@somesay/shared';

// 피그마는 화살표 없는 버전이다. 누르면 나가기 팝업을 건너뛰게 돼 이동하지 않는 표시로만 둔다 (사용자 결정)
type ReviewProductLinkProps = Pick<
  ProductDetailResponse,
  'brandName' | 'productName' | 'productImgUrl'
>;

export const ReviewProductLink = ({
  brandName,
  productName,
  productImgUrl,
}: ReviewProductLinkProps) => (
  // 위아래 여백은 리뷰 평가 화면이 화면 높이별 단계로 내려 준다 (없으면 1rem)
  <div className="flex items-center gap-3 px-4 py-[var(--eval-product-py,1rem)]">
    {productImgUrl ? (
      <img
        src={productImgUrl}
        alt=""
        className="border-grey02 size-9 shrink-0 rounded-full border object-cover"
      />
    ) : (
      <span
        aria-hidden="true"
        className="bg-grey02 size-9 shrink-0 rounded-full"
      />
    )}
    <div className="caption1-m text-grey02 flex min-w-0 flex-1 flex-col gap-1">
      <p className="truncate">{brandName}</p>
      <p className="line-clamp-2">{productName}</p>
    </div>
  </div>
);
