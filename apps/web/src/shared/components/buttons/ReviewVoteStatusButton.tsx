// 컴포넌트 Buttons/ReviewVoteStatusButton — 평가 후 'N명 공감/반대'
import { Agree18Icon, Disagree18Icon } from '@/shared/icons';

import type { ReviewVoteType } from './ReviewVoteButton';

interface ReviewVoteStatusButtonProps {
  type: ReviewVoteType;
  count: number;
  onClick?: () => void;
}

export const ReviewVoteStatusButton = ({
  type,
  count,
  onClick,
}: ReviewVoteStatusButtonProps) => {
  const isAgree = type === 'agree';
  const label = `${count.toLocaleString('ko-KR')}명 ${isAgree ? '공감' : '반대'}`;

  return (
    <button
      type="button"
      onClick={onClick}
      className="body2-m flex h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-black bg-black px-4 py-3 whitespace-nowrap text-white"
    >
      {isAgree ? (
        <Agree18Icon className="size-5" aria-hidden="true" />
      ) : (
        <Disagree18Icon className="size-5" aria-hidden="true" />
      )}
      {label}
    </button>
  );
};
