import { Skeleton } from '../loading/Skeleton';
import { SkeletonText } from '../loading/SkeletonText';

/** `CreatorHomeProfile` 조회 중 골격입니다. status는 쓰는 쪽(페이지)이 답니다. */
export const CreatorHomeProfileSkeleton = () => (
  <div aria-hidden="true" className="flex w-full items-center gap-2">
    <Skeleton className="size-15 shrink-0 rounded-full" />
    <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
      {/* 이름 + 유튜브 구독자 수는 한 줄 바 (가이드 6-3) */}
      <SkeletonText typo="subhead-sb" kind="metaRow" className="w-36" />
      <div className="flex gap-1">
        <Skeleton className="h-5.75 w-12 rounded-full" />
        <Skeleton className="h-5.75 w-12 rounded-full" />
      </div>
    </div>
    {/* 찜 버튼 자리 (하트 24 + 숫자) */}
    <div className="flex w-8 shrink-0 flex-col items-center gap-0.5">
      <Skeleton className="size-6 rounded-full" />
      <SkeletonText typo="caption1-m" className="w-5" />
    </div>
  </div>
);
