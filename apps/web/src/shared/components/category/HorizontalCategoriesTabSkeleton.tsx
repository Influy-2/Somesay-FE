import cn from '@/utils/cn';

import { Skeleton } from '../loading/Skeleton';

// 탭 너비 — Figma 브랜드 홈 스켈레톤 기준. 서버 카테고리 개수와 무관하게 첫 화면 폭을 채우는 만큼 (가이드 6-5)
const TAB_SKELETON_WIDTHS = ['w-19.5', 'w-22.5', 'w-30', 'w-12', 'w-22.5'];

interface HorizontalCategoriesTabSkeletonProps {
  /** 주면 이 골격이 로딩 안내(status)를 맡는다. 화면 전체 골격 안에 넣을 때는 생략해 status가 겹치지 않게 한다 */
  ariaLabel?: string;
  /** 쓰는 곳의 바깥 여백 */
  className?: string;
}

/** `HorizontalCategoriesTab`의 골격. 카테고리 목록 조회 중에 탭 자리를 채운다. */
export const HorizontalCategoriesTabSkeleton = ({
  ariaLabel,
  className,
}: HorizontalCategoriesTabSkeletonProps) => {
  const a11yProps = ariaLabel
    ? { role: 'status', 'aria-busy': true, 'aria-label': ariaLabel }
    : { 'aria-hidden': true };

  return (
    <div
      {...a11yProps}
      className={cn(
        'flex items-center gap-2 self-stretch overflow-hidden',
        className
      )}
    >
      {/* '전체'는 앱 고정 값이라 그대로 보여 줍니다 (가이드 6-1) */}
      <span className="body2-m flex shrink-0 items-center justify-center rounded-full border border-solid border-black px-3 py-1.5 whitespace-nowrap text-black">
        전체
      </span>
      {TAB_SKELETON_WIDTHS.map((width, index) => (
        <Skeleton
          key={`category-tab-skeleton-${index}`}
          className={cn('h-9 shrink-0 rounded-full', width)}
        />
      ))}
    </div>
  );
};
