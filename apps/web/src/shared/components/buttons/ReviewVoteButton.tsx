// Button/공감해요 컴포넌트
import { Agree18Icon, Disagree18Icon } from '@/shared/icons';
import cn from '@/utils/cn';

export type ReviewVoteType = 'agree' | 'disagree';

interface ReviewVoteButtonProps {
  type: ReviewVoteType;
  isActive: boolean; // 현재 유저가 선택한 상태
  onClick: (type: ReviewVoteType) => void;
  disabled?: boolean; // 버튼 비활성화 여부 (선택적으로 추가)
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
      type="button"
      onClick={() => onClick(type)}
      className={cn(
        'body2-m flex w-full cursor-pointer items-center justify-center gap-1 px-2.5 py-3',
        {
          'bg-grey02 text-black': !isActive,
          'bg-black text-white': isActive,
          // 투표 후 선택하지 않은 쪽 버튼은 글자를 흐리게 둔다
          'text-grey04': disabled && !isActive,
        }
      )}
    >
      {type === 'agree' ? '공감해요' : '반대해요'}
      <IconComponent />
    </button>
  );
};
