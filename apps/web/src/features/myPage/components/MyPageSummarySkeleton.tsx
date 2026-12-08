import { Link } from 'react-router';

import { PATH } from '@/routes/path';
import { Skeleton, SkeletonText, ZERO_WIDTH_SPACE } from '@/shared/components';
import { ArrowMain20Icon, ArrowMain24Icon } from '@/shared/icons';

const STATISTICS_ROW_LABELS = ['공감한 리뷰', '반대한 리뷰', '코멘트'];
const STATISTICS_CARDS = [
  { label: '평가한 상품', activeTab: 'products' },
  { label: '평가한 크리에이터', activeTab: 'creators' },
] as const;

const REVIEW_EVALUATION_PATH = `${PATH.MY_PAGE.BASE}/${PATH.MY_PAGE.REVIEW_EVALUATION.BASE}`;

/**
 * 프로필과 활동 통계가 같은 쿼리에서 오므로 항상 함께 뜹니다.
 * 고정 라벨과 데이터 없이 동작하는 계정 설정 이동은 그대로 둡니다 (가이드 6-1, 6-7).
 */
export const MyPageSummarySkeleton = () => {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="내 정보를 불러오는 중"
      className="flex flex-col"
    >
      {/* 프로필 — MyProfile */}
      <div className="mb-1 flex items-start py-5">
        <Skeleton className="size-15 shrink-0 rounded-full" />
        <div className="ml-3 flex min-w-0 flex-1 flex-col gap-2">
          {/* 닉네임은 타이포 토큰이 아닌 20px/150%라 줄 높이를 직접 맞춘다 */}
          <span className="relative block text-[1.25rem] leading-[150%]">
            {ZERO_WIDTH_SPACE}
            <Skeleton className="absolute top-1/2 left-0 h-5.5 w-28 -translate-y-1/2" />
          </span>
          <div className="flex gap-1">
            <Skeleton className="h-5.75 w-12 rounded-full" />
            <Skeleton className="h-5.75 w-12 rounded-full" />
          </div>
        </div>
        <Link
          to={`${PATH.MY_PAGE.BASE}/${PATH.MY_PAGE.ACCOUNT.BASE}`}
          aria-label="계정 설정으로 이동"
          className="shrink-0"
        >
          <ArrowMain20Icon className="text-grey06" />
        </Link>
      </div>

      {/* 활동 통계 — MyActivityStatistics */}
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-grey01 col-span-2 flex py-4">
          {STATISTICS_ROW_LABELS.map((label, index) => (
            <div key={label} className="contents">
              {index > 0 && (
                <div className="bg-grey03 w-px" aria-hidden="true" />
              )}
              <div className="flex flex-1 flex-col items-center gap-1">
                <span className="body2-m text-grey08">{label}</span>
                <SkeletonText typo="subhead-m" className="w-6" />
              </div>
            </div>
          ))}
        </div>

        {STATISTICS_CARDS.map(({ label, activeTab }) => (
          <div key={label} className="bg-grey01 flex flex-col gap-3 p-5">
            <span className="body2-m text-grey08">{label}</span>
            <div className="flex items-center justify-between">
              <SkeletonText typo="headline2" className="w-8" />
              <Link
                to={REVIEW_EVALUATION_PATH}
                state={{ activeTab }}
                aria-label={`${label} 목록으로 이동`}
              >
                <ArrowMain24Icon className="text-grey08" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
