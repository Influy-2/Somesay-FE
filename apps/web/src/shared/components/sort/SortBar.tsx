import { useState } from 'react';
import { Toggle16Icon } from '@/shared/icons';
import { SkeletonText } from '../loading/SkeletonText';
import {
  SelectListBottomSheet,
  type SelectListOption,
} from '../bottomSheet/SelectListBottomSheet';
import { formatCount } from '@somesay/shared';
//이 수 넘기면 9999+로 표현
const COUNT_OVERFLOW_THRESHOLD = 9999;

interface SortBarProps<T extends string> {
  count: number;
  sortOptions: readonly SelectListOption<T>[];
  currentSortValue: T;
  /** 고른 값을 쓰는 쪽의 정렬 타입 그대로 돌려준다 (as 변환 불필요) */
  onSelectSort: (value: T) => void;
  /** 개수를 받기 전이면 개수만 스켈레톤으로 둔다. 정렬 버튼은 로딩 중에도 눌러야 해 그대로 둔다 */
  isCountLoading?: boolean;
}

export const SortBar = <T extends string>({
  count,
  sortOptions,
  currentSortValue,
  onSelectSort,
  isCountLoading = false,
}: SortBarProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);

  const currentSortLabel =
    sortOptions.find((opt) => opt.value === currentSortValue)?.label ??
    sortOptions[0]?.label;

  const handleSelect = (value: T) => {
    onSelectSort(value);
    setIsOpen(false);
  };

  return (
    <>
      <div className="flex items-center justify-between bg-white px-4 py-3.5">
        {/* 좌측 개수 */}
        <span className="body2-m text-grey08" aria-live="polite">
          {isCountLoading ? (
            <SkeletonText typo="body2-m" className="w-10" />
          ) : count >= COUNT_OVERFLOW_THRESHOLD ? (
            `${COUNT_OVERFLOW_THRESHOLD.toLocaleString()}+개`
          ) : (
            `${formatCount(count)}개`
          )}
        </span>

        {/* 우측 정렬 드롭다운 */}
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-label={`정렬 옵션 열기, 현재 ${currentSortLabel}`}
          className="flex cursor-pointer items-center justify-center gap-1"
        >
          <span className="body2-m" aria-hidden="true">
            {currentSortLabel}
          </span>
          <Toggle16Icon aria-hidden="true" />
        </button>
      </div>
      <SelectListBottomSheet
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        ariaLabel="정렬 선택"
        options={sortOptions}
        selectedValue={currentSortValue}
        onSelect={handleSelect}
      />
    </>
  );
};
