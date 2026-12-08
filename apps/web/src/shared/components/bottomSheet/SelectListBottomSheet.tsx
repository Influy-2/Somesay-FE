// 컴포넌트 BottomSheet/SelectList — 정렬·필터처럼 하나를 고르는 바텀시트
import cn from '@/utils/cn';
import { BottomSheet } from './BottomSheet';

export interface SelectListOption<T extends string = string> {
  value: T;
  label: string;
}

interface SelectListBottomSheetProps<T extends string> {
  isOpen: boolean;
  onClose: () => void;
  ariaLabel: string;
  options: readonly SelectListOption<T>[];
  selectedValue: T;
  /** 고른 값을 쓰는 쪽의 타입(서버 정렬 enum 등) 그대로 돌려준다 */
  onSelect: (value: T) => void;
}

export const SelectListBottomSheet = <T extends string>({
  isOpen,
  onClose,
  ariaLabel,
  options,
  selectedValue,
  onSelect,
}: SelectListBottomSheetProps<T>) => {
  return (
    // 피그마 높이 356 = small
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel={ariaLabel}
      size="small"
    >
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
    </BottomSheet>
  );
};
