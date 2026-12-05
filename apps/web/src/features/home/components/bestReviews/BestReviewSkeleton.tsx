import { Skeleton, SkeletonText } from '@/shared/components';

/**
 * 홈 공감 리뷰 최초 조회 중 리뷰 섹션의 골격을 표시합니다.
 * 슬라이드 개수에 따라 달라지는 캐러셀 인디케이터는 그리지 않습니다 (가이드 6-7).
 */
export const BestReviewSkeleton = () => (
  <section
    role="status"
    aria-label="공감 리뷰를 불러오는 중"
    aria-busy="true"
    className="flex w-full flex-col items-center justify-center gap-5 px-4"
  >
    {/* 제목에 피부 타입 이름이 섞여 문구 전체를 스켈레톤으로 (가이드 6-1) */}
    <SkeletonText typo="headline4" lines={2} />

    <div className="flex w-full flex-col gap-2">
      {/* 상품 썸네일 — ProductCardThumbnail 컨테이너 유지 */}
      <div className="border-grey02 relative flex w-full items-center overflow-hidden rounded-2xl border bg-white p-5">
        <div className="flex w-1/2 shrink-0 flex-col gap-1">
          <SkeletonText typo="body2-m" className="w-9" />
          <SkeletonText typo="body2-m" />
          <SkeletonText typo="body2-m" className="w-16" />
          <SkeletonText typo="body2-m" kind="metaRow" className="w-20" />
        </div>
        <Skeleton className="absolute top-0 right-0 h-full w-1/2 rounded-none" />
      </div>

      {/* 리뷰 카드 — CreatorReviewCard 컨테이너 유지 */}
      <div className="border-grey03 flex h-[15.25rem] w-full flex-col items-start gap-5 border bg-white p-5 px-4">
        <div className="flex w-full items-center gap-2.5">
          <Skeleton className="size-11 shrink-0 rounded-full" />
          <div className="flex min-w-0 flex-1 flex-col">
            <SkeletonText typo="body1-sb" kind="metaRow" className="w-28" />
            <div className="flex gap-1 pt-1">
              <Skeleton className="h-5.75 w-12 rounded-full" />
              <Skeleton className="h-5.75 w-12 rounded-full" />
            </div>
          </div>
        </div>
        <div className="flex w-full flex-col gap-1">
          <SkeletonText typo="body2-sb" kind="metaRow" className="w-24" />
          {/* 본문 영역 최대 높이(6.875rem)에 들어가는 줄 수 */}
          <SkeletonText typo="body2-m" lines={5} />
        </div>
      </div>

      {/* 공감 요약 — AgreeRatioBox·SkinTypeBox는 내용 높이라 2줄일 때 높이(5.375rem)로 자리를 잡습니다 */}
      <div className="flex items-start gap-2 self-stretch">
        {Array.from({ length: 2 }).map((_, index) => (
          <div
            key={`best-review-summary-skeleton-${index}`}
            className="border-grey03 bg-grey01 flex h-[5.375rem] w-full items-start rounded-2xl border p-5"
          >
            <SkeletonText typo="body2-m" lines={2} />
          </div>
        ))}
      </div>
    </div>
  </section>
);
