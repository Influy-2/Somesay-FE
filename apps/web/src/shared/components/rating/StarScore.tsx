// 컴포넌트 Rating/StarScore — 별 하나 + 평균 점수. 별 5개로 그리는 건 StarRating
import { formatRating } from '@somesay/shared';

import { Star16Icon } from '@/shared/icons';
import cn from '@/utils/cn';

interface StarScoreProps {
  rating: number;
  // 피그마 StarScore에는 없는 값 — 브랜드 홈 히어로(Profile/Brand Dark)가 이미지 위에 12px 흰 글자로 그려서 더했다
  size?: 'md' | 'sm';
  theme?: 'default' | 'dark';
}

export const StarScore = ({
  rating,
  size = 'md',
  theme = 'default',
}: StarScoreProps) => {
  const formattedRating = formatRating(rating);

  return (
    <span className="flex shrink-0 items-center gap-0.5">
      <Star16Icon className="text-primary-300 size-4" aria-hidden="true" />
      <span
        className={cn(
          size === 'md' ? 'body2-b' : 'caption1-b',
          theme === 'default' ? 'text-black' : 'text-white'
        )}
      >
        <span className="sr-only">별점 </span>
        {formattedRating}
      </span>
    </span>
  );
};
