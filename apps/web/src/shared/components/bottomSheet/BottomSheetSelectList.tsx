// BottomSheet/SelectList — 정렬처럼 하나를 고르는 바텀시트 목록. BottomSheet의 children으로 넣는다.
import cn from '@/utils/cn';

export interface BottomSheetSelectOption {
  value: string;
  label: string;
}

interface BottomSheetSelectListProps {
  options: readonly BottomSheetSelectOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
}

export const BottomSheetSelectList = ({
  options,
  selectedValue,
  onSelect,
}: BottomSheetSelectListProps) => {
  return (
    <ul className="flex flex-col gap-5 px-4 pb-6">
      {options.map((option) => {
        const isSelected = option.value === selectedValue;

        return (
          <li
            key={option.value}
            className="border-grey03 border-b last:border-b-0"
          >
            <button
              type="button"
              aria-current={isSelected ? 'true' : undefined}
              onClick={() => onSelect(option.value)}
              className={cn(
                'body1-sb w-full cursor-pointer pb-5 text-left',
                isSelected ? 'text-black' : 'text-grey05'
              )}
            >
              {option.label}
            </button>
          </li>
        );
      })}
    </ul>
  );
};
