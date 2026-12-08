// Box/SkinType
import type { ReviewCardResponse } from '@somesay/shared';

type SkinTypeBoxProps = Pick<ReviewCardResponse, 'reviewMostAgreedSkinTypes'>;

export const SkinTypeBox = ({
  reviewMostAgreedSkinTypes,
}: SkinTypeBoxProps) => {
  return (
    <p className="border-grey03 bg-grey01 body2-m text-grey08 w-full rounded-2xl border p-5">
      <strong className="body1-b text-black">
        {reviewMostAgreedSkinTypes
          .map(({ skinTypeName }) => skinTypeName)
          .join(', ')}
      </strong>{' '}
      사용자가 가장 많이 공감했어요
    </p>
  );
};
