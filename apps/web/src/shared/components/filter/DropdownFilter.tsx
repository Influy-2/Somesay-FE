// Filter/Dropdown — 누르면 필터 바텀시트를 여는 버튼. 고른 값이 있으면 값을 이어 보여 준다.
import { Toggle10Icon } from '@/shared/icons';
import cn from '@/utils/cn';

interface DropdownFilterProps {
  placeholder: string;
  selectedLabel: string[];
  onClick: () => void;
}

export const DropdownFilter = ({
  placeholder,
  selectedLabel,
  onClick,
}: DropdownFilterProps) => {
  const hasSelection = selectedLabel.length > 0;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      className={cn(
        'body2-m inline-flex cursor-pointer items-center justify-center gap-1 rounded-full px-2.5 py-1 whitespace-nowrap',
        hasSelection ? 'bg-black text-white' : 'bg-grey02 text-grey06'
      )}
    >
      {hasSelection ? selectedLabel.join(', ') : placeholder}
      <Toggle10Icon aria-hidden="true" />
    </button>
  );
};
