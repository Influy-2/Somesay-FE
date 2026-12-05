import cn from '@/utils/cn';

import { Skeleton } from './Skeleton';
import { SKELETON_TEXT_HEIGHT, ZERO_WIDTH_SPACE } from './skeleton.constants';
import type { SkeletonTone, TypoToken } from './skeleton.constants';

interface SkeletonTextProps {
  /** 실제 텍스트의 타이포 토큰. 줄 높이와 바 높이가 여기서 정해진다 */
  typo: TypoToken;
  /** 실제 텍스트의 최대 줄 수 */
  lines?: number;
  /** 줄 영역 너비. 짧은 텍스트(브랜드명·가격)는 Figma 바 너비를 넣는다 */
  className?: string;
  tone?: SkeletonTone;
  /**
   * `metaRow` — 별점·리뷰 수·아바타가 섞인 줄 (가이드 6-3).
   * 줄 높이는 `typo`를 따르고 바 높이는 14px로 고정한다.
   */
  kind?: 'text' | 'metaRow';
}

/**
 * 텍스트 스켈레톤 (가이드 6-2).
 * 줄마다 폭 0 문자로 실제 텍스트와 같은 line-height를 만들고, 그 가운데에 바를 놓는다.
 */
export const SkeletonText = ({
  typo,
  lines = 1,
  className,
  tone = 'default',
  kind = 'text',
}: SkeletonTextProps) => (
  <span aria-hidden="true" className={cn('flex w-full flex-col', className)}>
    {Array.from({ length: lines }).map((_, index) => {
      const isShortLastLine = lines > 1 && index === lines - 1;
      return (
        <span key={`skeleton-line-${index}`} className={cn('relative', typo)}>
          {ZERO_WIDTH_SPACE}
          <Skeleton
            tone={tone}
            className={cn(
              'absolute top-1/2 left-0 -translate-y-1/2',
              kind === 'metaRow' ? 'h-3.5' : SKELETON_TEXT_HEIGHT[typo],
              isShortLastLine ? 'w-3/5' : 'w-full'
            )}
          />
        </span>
      );
    })}
  </span>
);
