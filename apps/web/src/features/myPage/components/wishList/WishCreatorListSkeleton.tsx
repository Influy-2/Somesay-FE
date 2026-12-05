import {
  ReviewPreviewCardSkeleton,
  Skeleton,
  SkeletonText,
} from '@/shared/components';

// 1명 높이가 약 306px(헤더 54 + 간격 20 + 리뷰 카드 232)이라 첫 화면은 2명으로 채운다 (가이드 6-5)
const WISH_CREATOR_SKELETON_COUNT = 2;
// 첫 카드와 오른쪽에 걸치는 다음 카드까지만 보인다
const REVIEW_CARD_SKELETON_COUNT = 2;

interface WishCreatorListSkeletonProps {
  /** 무한 스크롤 추가 로딩은 1개만 넘긴다 */
  count?: number;
}

/**
 * 찜한 크리에이터 목록의 골격입니다.
 * 찜 버튼은 데이터가 있어야 동작해 그리지 않습니다 (가이드 6-7).
 * 목록 의미를 지키고 status 중첩을 막으려고 status는 쓰는 쪽이 답니다.
 */
export const WishCreatorListSkeleton = ({
  count = WISH_CREATOR_SKELETON_COUNT,
}: WishCreatorListSkeletonProps) => (
  <ul aria-hidden="true" className="flex flex-col gap-12">
    {Array.from({ length: count }).map((_, index) => (
      <li
        key={`wish-creator-skeleton-${index}`}
        className="flex flex-col gap-5"
      >
        {/* 프로필 — WishCreatorItem 헤더 */}
        <div className="flex items-center gap-4 px-4">
          <Skeleton className="size-[3.375rem] shrink-0 rounded-full" />
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <SkeletonText typo="body1-sb" className="w-28" />
            <div className="flex gap-1">
              <Skeleton className="h-5.75 w-12 rounded-full" />
              <Skeleton className="h-5.75 w-12 rounded-full" />
            </div>
          </div>
        </div>

        {/* 리뷰 캐러셀 */}
        <div className="overflow-hidden">
          <ul className="flex gap-2 px-4">
            {Array.from({ length: REVIEW_CARD_SKELETON_COUNT }).map(
              (_, reviewIndex) => (
                <li
                  key={`wish-creator-review-skeleton-${reviewIndex}`}
                  className="shrink-0"
                >
                  <ReviewPreviewCardSkeleton />
                </li>
              )
            )}
          </ul>
        </div>
      </li>
    ))}
  </ul>
);
