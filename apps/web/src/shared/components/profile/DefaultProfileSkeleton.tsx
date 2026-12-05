import { Skeleton } from '../loading/Skeleton';
import { SkeletonText } from '../loading/SkeletonText';

/** `DefaultProfile` 조회 중 골격입니다. status는 쓰는 쪽(카드·목록)이 답니다. */
export const DefaultProfileSkeleton = () => (
  <div aria-hidden="true" className="flex w-full items-center gap-2.5">
    <Skeleton className="size-11 shrink-0 rounded-full" />
    <div className="flex min-w-0 flex-1 flex-col">
      {/* 이름 + 유튜브 구독자 수는 한 줄 바 (가이드 6-3) */}
      <SkeletonText typo="body1-sb" kind="metaRow" className="w-28" />
      <div className="flex items-center justify-between">
        <SkeletonText typo="caption1-m" className="w-20" />
        <div className="flex gap-1">
          <Skeleton className="h-5.75 w-12 rounded-full" />
          <Skeleton className="h-5.75 w-12 rounded-full" />
        </div>
      </div>
    </div>
  </div>
);
