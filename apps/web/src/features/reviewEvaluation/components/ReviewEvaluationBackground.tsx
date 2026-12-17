import type { ProductDetailResponse } from '@somesay/shared';

type ReviewEvaluationBackgroundProps = Pick<
  ProductDetailResponse,
  'productImgUrl'
>;

// 평가 화면 전체에 상품 이미지를 흐리게 깔아, 어떤 상품을 평가 중인지 분위기로 보여 줍니다.
// fixed 레이어라 위에 올릴 본문은 relative 로 둬야 배경보다 위에 그려집니다.
export const ReviewEvaluationBackground = ({
  productImgUrl,
}: ReviewEvaluationBackgroundProps) => (
  <div
    aria-hidden="true"
    className="bg-grey09 fixed inset-y-0 left-1/2 w-full max-w-110 -translate-x-1/2 overflow-hidden"
  >
    {productImgUrl && (
      <img src={productImgUrl} alt="" className="size-full object-cover" />
    )}
    {/* 흐림·그라데이션 값은 피그마 그대로 둔다 (토큰에 없음, 사용자 결정) */}
    <div className="absolute inset-0 bg-linear-to-b from-[#2a2a2a]/70 to-[#bfbfbf]/70 backdrop-blur-[20.75px]" />
  </div>
);
