// 컴포넌트 Buttons/ReviewVoteButton — 평가 전 원형 공감·반대 버튼
import { Agree18Icon, Disagree18Icon } from '@/shared/icons';

export type ReviewVoteType = 'agree' | 'disagree';

interface ReviewVoteButtonProps {
  type: ReviewVoteType;
  onClick: (type: ReviewVoteType) => void;
  /** 이미 투표했으면 다시 누르지 못하게 막는다 (모양은 바뀌지 않음) */
  disabled?: boolean;
}

export const ReviewVoteButton = ({
  type,
  onClick,
  disabled = false,
}: ReviewVoteButtonProps) => {
  const IconComponent = type === 'agree' ? Agree18Icon : Disagree18Icon;

  return (
    <button
      disabled={disabled}
      aria-label={type === 'agree' ? '공감해요' : '반대해요'}
      type="button"
      onClick={() => onClick(type)}
      className="border-grey03 flex h-12 cursor-pointer items-center justify-center rounded-full border-[1.5px] bg-white px-4 text-black"
    >
      <IconComponent className="size-5" aria-hidden="true" />
    </button>
  );
};
