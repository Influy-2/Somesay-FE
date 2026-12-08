// Chips/Chip — 나이·피부 타입처럼 조건을 보여 주는 라벨. 내 조건과 맞으면 highlighted로 강조한다.

import cn from '@/utils/cn';

export type ChipSize = 'large' | 'medium';

interface ChipProps {
  label: string;
  size?: ChipSize;
  highlighted?: boolean;
}

const sizeClassNames: Record<ChipSize, string> = {
  large: 'body2-sb px-2.5 py-1',
  medium: 'caption1-sb px-2 py-0.75',
};

// 피그마에서 Medium 강조(Highlight)만 글자색이 black이다.
const highlightedTextClassNames: Record<ChipSize, string> = {
  large: 'text-grey08',
  medium: 'text-black',
};

export const Chip = ({
  label,
  size = 'medium',
  highlighted = false,
}: ChipProps) => {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-full text-center whitespace-nowrap',
        sizeClassNames[size],
        highlighted
          ? ['bg-primary-100', highlightedTextClassNames[size]]
          : 'bg-grey02 text-grey08'
      )}
    >
      {label}
    </span>
  );
};
