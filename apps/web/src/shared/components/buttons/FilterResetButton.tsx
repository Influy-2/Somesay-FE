// 컴포넌트 Buttons/FilterReset — 필터 바텀시트 상단 초기화
import { Refresh14Icon } from '@/shared/icons';
import cn from '@/utils/cn';

interface FilterResetButtonProps {
  label?: string;
  onClick: () => void;
  /** 선택값이 없으면 되돌릴 것이 없으므로 off 상태로 둔다 */
  disabled?: boolean;
}

export const FilterResetButton = ({
  label = '초기화',
  onClick,
  disabled = false,
}: FilterResetButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'body2-sb flex shrink-0 items-center gap-0.5 whitespace-nowrap',
        disabled
          ? 'text-grey05 cursor-not-allowed'
          : 'cursor-pointer text-black'
      )}
    >
      <Refresh14Icon aria-hidden="true" />
      {label}
    </button>
  );
};
