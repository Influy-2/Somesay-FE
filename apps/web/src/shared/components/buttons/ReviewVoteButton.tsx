// 컴포넌트 Buttons/ReviewVoteButton — 평가 전 원형 공감·반대 버튼
import { Agree18Icon, Disagree18Icon } from '@/shared/icons';
import cn from '@/utils/cn';

export type ReviewVoteType = 'agree' | 'disagree';

interface ReviewVoteButtonProps {
  type: ReviewVoteType;
  isActive: boolean; // 현재 유저가 선택한 상태
  onClick: (type: ReviewVoteType) => void;
  disabled?: boolean;
}

export const ReviewVoteButton = ({
  type,
  isActive,
  onClick,
  disabled = false,
}: ReviewVoteButtonProps) => {
  const IconComponent = type === 'agree' ? Agree18Icon : Disagree18Icon;

  return (
    <button
      disabled={disabled}
      aria-pressed={isActive}
      aria-label={type === 'agree' ? '공감해요' : '반대해요'}
      type="button"
      onClick={() => onClick(type)}
      className={cn(
        'flex h-12 cursor-pointer items-center justify-center rounded-full border-[1.5px] px-4',
        // 선택·투표 후 상태는 피그마에 없어 기존 동작(선택 검정, 비선택 흐림)을 유지한다.
        isActive
          ? 'border-black bg-black text-white'
          : 'border-grey03 bg-white text-black',
        disabled && !isActive && 'text-grey04'
      )}
    >
      <IconComponent className="size-5" aria-hidden="true" />
    </button>
  );
};
