// 컴포넌트 Rating/StarScore — 별 하나 + 평균 점수. 별 5개로 그리는 건 StarRating
import { formatRating } from '@somesay/shared';

import { Star16Icon } from '@/shared/icons';

interface StarScoreProps {
  rating: number;
}

export const StarScore = ({ rating }: StarScoreProps) => {
  const formattedRating = formatRating(rating);

  return (
    <span className="flex shrink-0 items-center gap-0.5">
      <Star16Icon className="text-primary-300 size-4" aria-hidden="true" />
      <span className="body2-b text-black">
        <span className="sr-only">별점 </span>
        {formattedRating}
      </span>
    </span>
  );
};
