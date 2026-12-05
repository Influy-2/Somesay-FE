import { Skeleton } from '../loading/Skeleton';
import { SkeletonText } from '../loading/SkeletonText';

/** `EvaluationCardProfile` 조회 중 골격입니다. status는 쓰는 쪽(카드)이 답니다. */
export const EvaluationCardProfileSkeleton = () => (
  <div aria-hidden="true" className="flex w-full items-center gap-3">
    <Skeleton className="size-12 shrink-0 rounded-full" />
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      {/* 이름 + 유튜브 구독자 수는 한 줄 바 (가이드 6-3) */}
      <SkeletonText typo="body1-sb" kind="metaRow" className="w-28" />
      <div className="flex gap-1">
        <Skeleton className="h-5.75 w-12 rounded-full" />
        <Skeleton className="h-5.75 w-12 rounded-full" />
      </div>
    </div>
  </div>
);
