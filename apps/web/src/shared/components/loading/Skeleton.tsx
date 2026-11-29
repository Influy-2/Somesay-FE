import cn from '@/utils/cn';

import { SKELETON_TONE_CLASS } from './skeleton.constants';
import type { SkeletonTone } from './skeleton.constants';

interface SkeletonProps {
  /** 크기·Radius. 기본 Radius는 6px(`rounded-md`) */
  className?: string;
  tone?: SkeletonTone;
}

/**
 * 이미지·칩·아바타·메타 정보 줄을 대신하는 스켈레톤 상자.
 * `<p>`·`<li>` 안에서도 HTML이 깨지지 않도록 `span`으로 그린다.
 */
export const Skeleton = ({ className, tone = 'default' }: SkeletonProps) => (
  <span
    aria-hidden="true"
    className={cn('block rounded-md', SKELETON_TONE_CLASS[tone], className)}
  />
);
