import { Skeleton, SkeletonText, ZERO_WIDTH_SPACE } from '@/shared/components';
import {
  ArrowBackIcon,
  SearchIcon,
  ShareIcon,
  ToggleDownIcon,
} from '@/shared/icons';
import cn from '@/utils/cn';

import { BrandProductListSkeleton } from './BrandProductListSkeleton';

// 서브카테고리 칩 너비 — Figma 브랜드 홈 스켈레톤 기준
const CATEGORY_CHIP_WIDTHS = ['w-19.5', 'w-22.5', 'w-30', 'w-12', 'w-22.5'];

interface BrandHomeSkeletonProps {
  onBack: () => void;
}

/**
 * 브랜드 정보 최초 조회 중 화면 전체의 골격입니다.
 * 서브카테고리도 브랜드 응답에서 오므로 필터까지 함께 그립니다.
 */
export const BrandHomeSkeleton = ({ onBack }: BrandHomeSkeletonProps) => (
  <div className="relative flex min-h-dvh flex-col bg-white">
    {/* 로딩 중에도 눌러야 해 aria-busy 영역 밖에 두고 히어로 위로 올린다 */}
    {/* 흰 아이콘은 Base 위에서 보이지 않아 검정으로 바꾼다 (가이드 6-6) */}
    <div className="z-header absolute top-0 left-0 flex h-13.5 w-full items-center justify-between px-4 py-2.5 text-black">
      <button
        type="button"
        onClick={onBack}
        aria-label="뒤로 가기"
        className="flex cursor-pointer items-center justify-center"
      >
        <ArrowBackIcon aria-hidden="true" />
      </button>
      {/* 공유 문구에 브랜드명이 필요해 로딩 중에는 표시만 한다 */}
      <ShareIcon aria-hidden="true" />
    </div>

    <div
      role="status"
      aria-busy="true"
      aria-label="브랜드 정보를 불러오는 중"
      className="flex flex-col"
    >
      {/* 히어로 — BrandHomeHero */}
      <div className="relative aspect-[390/260] w-full shrink-0 overflow-hidden">
        <Skeleton className="absolute inset-0 rounded-none" />

        <div className="absolute bottom-5 left-4 flex items-center gap-3">
          <Skeleton tone="onImage" className="size-15 shrink-0 rounded-full" />
          <div className="flex flex-col gap-1.5">
            {/* 브랜드명은 타이포 토큰이 아닌 20px/150%라 줄 높이를 직접 맞춘다 */}
            <span className="relative block text-xl leading-[150%]">
              {ZERO_WIDTH_SPACE}
              <Skeleton
                tone="onImage"
                className="absolute top-1/2 left-0 h-5.5 w-13 -translate-y-1/2"
              />
            </span>
            <SkeletonText
              typo="caption1-m"
              kind="metaRow"
              tone="onImage"
              className="w-50"
            />
          </div>
        </div>
      </div>

      {/* 필터 — BrandProductFilters */}
      <div className="flex flex-col gap-4 pt-4">
        <div className="px-4">
          {/* 검색창 안내 문구에 브랜드명이 섞여 통째로 스켈레톤 (가이드 6-1) */}
          <div className="bg-grey01 flex h-10 w-full items-center justify-between px-2.5 py-2">
            <SkeletonText typo="body2-m" className="w-30" />
            <SearchIcon aria-hidden="true" />
          </div>
        </div>
        <div className="flex items-center gap-2 overflow-hidden px-4">
          <span className="body2-m flex shrink-0 items-center justify-center border border-solid border-black px-3 py-1.5 text-black">
            전체
          </span>
          {CATEGORY_CHIP_WIDTHS.map((width, index) => (
            <Skeleton
              key={`brand-category-skeleton-${index}`}
              className={cn('h-9 shrink-0 rounded-none', width)}
            />
          ))}
        </div>
        <div className="flex items-center justify-between bg-white px-4 py-3.5">
          <SkeletonText typo="body2-m" className="w-10" />
          <span className="flex items-center gap-1">
            <span className="body2-m">평점순</span>
            <ToggleDownIcon aria-hidden="true" />
          </span>
        </div>
      </div>

      <BrandProductListSkeleton />
    </div>
  </div>
);
