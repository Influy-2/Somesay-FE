// Review/KeywordSelectGroup — 좋았던 점·아쉬운 점 한 묶음의 키워드 칩
import { useId } from 'react';

import type { ChipItem } from '@somesay/shared';

import { KeywordSelectChip } from '@/shared/components';
import type { KeywordSelectChipType } from '@/shared/components';
import cn from '@/utils/cn';
import { KEYWORD_GROUP_LABEL } from '../constants/keywordSelect.constants';

interface KeywordSelectGroupProps {
  type: KeywordSelectChipType;
  chips: Pick<ChipItem, 'chipId' | 'chipName'>[];
  selectedChipIds: ReadonlySet<number>;
  onToggle: (chipId: number) => void;
}

export const KeywordSelectGroup = ({
  type,
  chips,
  selectedChipIds,
  onToggle,
}: KeywordSelectGroupProps) => {
  const titleId = useId();

  return (
    <section aria-labelledby={titleId} className="flex flex-col gap-3">
      <h3
        id={titleId}
        className={cn(
          'body2-m',
          type === 'good' ? 'text-keyword-good' : 'text-keyword-bad'
        )}
      >
        {KEYWORD_GROUP_LABEL[type]}
      </h3>
      <ul className="flex flex-wrap gap-x-2 gap-y-3">
        {chips.map(({ chipId, chipName }) => (
          <li key={chipId}>
            <KeywordSelectChip
              label={chipName}
              type={type}
              isSelected={selectedChipIds.has(chipId)}
              onToggle={() => onToggle(chipId)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
};
