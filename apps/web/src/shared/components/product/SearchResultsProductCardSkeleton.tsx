import cn from '@/utils/cn';

import { Skeleton } from '../loading/Skeleton';
import { SkeletonText } from '../loading/SkeletonText';

// 기대 효과 칩 너비 — Figma 브랜드 홈 스켈레톤 기준
const EFFECT_CHIP_WIDTHS = ['w-14.5', 'w-14.5', 'w-18', 'w-25', 'w-18'];

/**
 * 검색 결과형 상품 카드(`SearchResultsProductCard`) 1개의 골격입니다.
 * 찜 버튼은 데이터가 있어야 동작해 그리지 않습니다 (가이드 6-7).
 */
export const SearchResultsProductCardSkeleton = () => (
  <div className="border-grey03 mx-4 flex flex-col gap-5 border-b pb-6">
    <div className="flex gap-3">
      <Skeleton className="aspect-39/44 w-26 shrink-0 rounded-lg" />
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
        <SkeletonText typo="body2-m" className="w-12" />
        <SkeletonText typo="body2-m" lines={2} />
        <SkeletonText typo="body2-m" className="w-14" />
        <SkeletonText typo="body2-m" kind="metaRow" className="w-27.5" />
      </div>
    </div>

    <SkeletonText typo="body2-sb" lines={2} />

    {/* 라벨은 앱 고정 문구라 그대로 둡니다 (가이드 6-1) */}
    <div className="grid grid-cols-[auto_1fr] items-start gap-3">
      <span className="caption1-m text-grey06 self-center">잘 맞는 타입</span>
      <div className="flex gap-1">
        <Skeleton className="h-5.75 w-9 rounded-full" />
        <Skeleton className="h-5.75 w-12 rounded-full" />
      </div>
      <span className="caption1-m text-grey06">기대 효과</span>
      <div className="flex flex-wrap gap-x-1 gap-y-2">
        {EFFECT_CHIP_WIDTHS.map((width, index) => (
          <Skeleton
            key={`search-result-effect-skeleton-${index}`}
            className={cn('h-5.75 rounded-full', width)}
          />
        ))}
      </div>
    </div>
  </div>
);
