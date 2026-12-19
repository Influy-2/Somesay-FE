import { Skeleton, SkeletonText } from '@/shared/components';

/**
 * 상품 본문 조회 중 `ProductHero`의 골격입니다.
 * 찜 버튼과 브랜드 홈 이동 화살표는 데이터가 있어야 동작해 그리지 않습니다 (가이드 6-7).
 */
export const ProductHeroSkeleton = () => (
  <section
    role="status"
    aria-busy="true"
    aria-label="상품 정보를 불러오는 중"
    className="flex flex-col bg-white"
  >
    <Skeleton className="aspect-square w-full rounded-none" />

    {/* 브랜드 — BrandLinkProfile */}
    <div className="skeleton-static border-grey02 flex items-center gap-1.5 border-b px-4 py-5">
      <Skeleton className="size-6 shrink-0 rounded-full" />
      <SkeletonText typo="body1-m" className="w-16" />
    </div>

    <div className="flex flex-col gap-3.5 px-4 py-5">
      <SkeletonText typo="subhead-sb" lines={2} />
      {/* 정가·용량 라벨은 고정 문구라 그대로 둡니다 (가이드 6-1) */}
      <dl className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          <dt className="body2-b">정가</dt>
          <dd>
            <SkeletonText typo="body2-m" className="w-16" />
          </dd>
        </div>
        <div className="flex items-center gap-1">
          <dt className="body2-b">용량</dt>
          <dd>
            <SkeletonText typo="body2-m" className="w-10" />
          </dd>
        </div>
      </dl>
    </div>
  </section>
);
