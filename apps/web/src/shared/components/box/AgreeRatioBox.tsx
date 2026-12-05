// Box/AgreeRatio
import type { ReviewCardResponse } from '@somesay/shared';

type AgreeRatioBoxProps = Pick<ReviewCardResponse, 'reviewAgreeRatio'>;

export const AgreeRatioBox = ({ reviewAgreeRatio }: AgreeRatioBoxProps) => {
  return (
    <p className="border-grey03 bg-grey01 body2-m text-grey08 w-full rounded-2xl border p-5">
      <strong className="body1-b text-black">
        {reviewAgreeRatio.toFixed(1)}%
      </strong>{' '}
      의 사용자가 공감했어요
    </p>
  );
};
