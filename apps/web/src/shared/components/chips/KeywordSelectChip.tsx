// Chips/KeywordSelect — 어두운 배경 위에서 여러 개 고르는 키워드 칩 (리뷰 평가 키워드 선택)
import cn from '@/utils/cn';

export type KeywordSelectChipType = 'good' | 'bad';

interface KeywordSelectChipProps {
  label: string;
  type: KeywordSelectChipType;
  isSelected: boolean;
  onToggle: () => void;
}

const SELECTED_CLASS: Record<KeywordSelectChipType, string> = {
  good: 'border-keyword-good bg-keyword-good',
  bad: 'border-keyword-bad bg-keyword-bad',
};

export const KeywordSelectChip = ({
  label,
  type,
  isSelected,
  onToggle,
}: KeywordSelectChipProps) => (
  <button
    type="button"
    aria-pressed={isSelected}
    onClick={onToggle}
    className={cn(
      'ease-in-outbody2-m cursor-pointer rounded-full border px-3 py-1.5 whitespace-nowrap transition-[background-color,border-color,color,transform] duration-150',
      isSelected
        ? [SELECTED_CLASS[type], 'text-black']
        : 'border-grey04 text-white'
    )}
  >
    {label}
  </button>
);
