// Chips/KeywordChip — 리뷰의 장점(good)·단점(bad) 키워드
import cn from '@/utils/cn';

export type KeywordChipType = 'good' | 'bad';

interface KeywordChipProps {
  label: string;
  type: KeywordChipType;
}

export const KeywordChip = ({ label, type }: KeywordChipProps) => (
  <span
    className={cn(
      'body2-sb text-grey08 inline-flex items-center rounded-sm px-2 py-1 whitespace-nowrap',
      type === 'good' ? 'bg-green-100' : 'bg-red-100'
    )}
  >
    {label}
  </span>
);
