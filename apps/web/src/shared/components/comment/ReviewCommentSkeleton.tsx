import { Skeleton } from '../loading/Skeleton';
import { SkeletonText } from '../loading/SkeletonText';
import { ZERO_WIDTH_SPACE } from '../loading/skeleton.constants';

/**
 * ReviewComment 의 골격입니다. 더보기는 데이터가 있어야 동작해 숨깁니다 (가이드 6-7).
 * 목록 의미를 지키고 status 중첩을 막으려고 status 는 쓰는 쪽이 답니다.
 */
export const ReviewCommentSkeleton = () => (
  <div aria-hidden="true" className="flex flex-col gap-4">
    <div className="flex items-center gap-2.5">
      <Skeleton className="size-8 rounded-full" />
      <span className="flex flex-col gap-0.5">
        {/* 닉네임·피부 정보 너비는 추정 */}
        <SkeletonText typo="body2-sb" className="w-14" />
        {/* caption1.5-m 은 SkeletonText 타이포 표에 없어 같은 구조를 직접 그린다 */}
        <span className="caption1.5-m relative w-32">
          {ZERO_WIDTH_SPACE}
          <Skeleton className="absolute top-1/2 left-0 h-2.75 w-full -translate-y-1/2" />
        </span>
      </span>
    </div>
    <div className="flex flex-col items-start gap-2 pl-9">
      {/* ChipAgreement — 높이 26(위아래 5 + caption1-m), 너비는 '공감해요' 칩 실측 */}
      <Skeleton className="h-6.5 w-18 rounded-full" />
      <SkeletonText typo="body2-m" lines={2} />
    </div>
  </div>
);
