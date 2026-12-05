// Filter/Default — 바텀시트·설정 화면에서 값을 고르는 선택 칩
import cn from '@/utils/cn';

interface FilterChipProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export const FilterChip = ({
  label,
  isSelected,
  onClick,
  disabled = false,
}: FilterChipProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'body2-m flex shrink-0 cursor-pointer items-center justify-center rounded-full border px-3 py-1.5 whitespace-nowrap',
        isSelected
          ? 'border-black bg-black text-white'
          : 'border-grey02 text-grey08',
        'disabled:border-grey02 disabled:text-grey04 disabled:cursor-default disabled:bg-transparent'
      )}
      aria-pressed={isSelected}
    >
      {label}
    </button>
  );
};
