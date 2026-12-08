import { Skeleton } from '../loading/Skeleton';
import { DefaultProfileSkeleton } from './DefaultProfileSkeleton';

/** `CreatorRankedProfile` 조회 중 골격입니다. status는 쓰는 쪽(카드·목록)이 답니다. */
export const CreatorRankedProfileSkeleton = () => (
  <div aria-hidden="true" className="flex w-full items-center gap-2">
    <div className="flex w-7 shrink-0 justify-center">
      <Skeleton className="h-6 w-4" />
    </div>
    <DefaultProfileSkeleton />
  </div>
);
