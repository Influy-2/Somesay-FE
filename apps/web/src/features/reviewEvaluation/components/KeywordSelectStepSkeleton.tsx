import { Skeleton } from '@/shared/components';
import type { KeywordSelectChipType } from '@/shared/components';
import cn from '@/utils/cn';
import { KEYWORD_GROUP_LABEL } from '../constants/keywordSelect.constants';

// 칩 너비는 피그마 예시 칩(촉촉한 제형·뽀송한 마무리·지속력 좋음·끈적임 없음·밀착 잘됨)에서 어림했다 (추정)
const CHIP_SKELETON_WIDTHS = [
  'w-22',
  'w-25',
  'w-22',
  'w-22',
  'w-19',
  'w-22',
  'w-25',
  'w-22',
  'w-22',
  'w-19',
];

const GROUP_TYPES: KeywordSelectChipType[] = ['good', 'bad'];

// 칩 목록을 기다리는 동안의 키워드 묶음 골격. 묶음 라벨은 고정 문구라 그대로 둔다.
export const KeywordSelectStepSkeleton = () => (
  <div
    role="status"
    aria-busy="true"
    aria-label="키워드를 불러오는 중"
    className="flex flex-col gap-10"
  >
    {GROUP_TYPES.map((type) => (
      <div key={type} className="flex flex-col gap-3">
        <p
          className={
            type === 'good'
              ? 'body2-m text-keyword-good'
              : 'body2-m text-keyword-bad'
          }
        >
          {KEYWORD_GROUP_LABEL[type]}
        </p>
        <div className="flex flex-wrap gap-x-2 gap-y-3">
          {CHIP_SKELETON_WIDTHS.map((width, index) => (
            <Skeleton key={index} className={cn('h-9 rounded-full', width)} />
          ))}
        </div>
      </div>
    ))}
  </div>
);
