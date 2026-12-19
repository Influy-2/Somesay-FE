import cn from '@/utils/cn';

import { Skeleton } from '../loading/Skeleton';
import { SkeletonText } from '../loading/SkeletonText';
import { ZERO_WIDTH_SPACE } from '../loading/skeleton.constants';
import { EvaluationCardProfile } from '../profile/EvaluationCardProfile';

// 실제 본문 최대 줄 수는 화면 높이마다 달라 첫 화면에서 흔히 보이는 줄 수로 둔다 (추정)
const BODY_SKELETON_LINES = 6;

/**
 * `EvaluationReviewCard` 조회 중 골격입니다. status 는 쓰는 쪽이 답니다.
 *
 * - 카드 틀과 프로필은 막대가 아니라 바로 보이므로, 루트에 `skeleton-static`을 달아 카드째 지연시킨다.
 * - 평가 전 프로필은 서버 데이터가 아닌 고정 화면이라 그대로 그린다.
 * - 공감·반대 버튼은 카드 모양이 흔들리지 않게 같은 크기의 골격으로 두고, 키워드 보기 토글은 숨긴다.
 * - 안쪽 여백·간격·본문 글자는 실제 카드처럼 화면 높이별 단계 변수를 읽는다.
 */
export const EvaluationReviewCardSkeleton = () => (
  <div
    aria-hidden="true"
    className="skeleton-static border-grey02 flex h-full max-h-144.25 flex-col gap-(--eval-keyword-to-vote,0.75rem) rounded-2xl border bg-white p-(--eval-card-p,1.5rem) shadow-[0_0_4.375rem_rgb(0_0_0/0.05)]"
  >
    <div className="flex min-h-0 flex-1 flex-col gap-(--eval-profile-to-rating,1.5rem)">
      <EvaluationCardProfile evaluated={false} />

      <div className="flex min-h-0 flex-1 flex-col gap-1.5">
        {/* 별점 너비는 추정 */}
        <SkeletonText typo="body2-b" kind="metaRow" className="w-10" />

        {/* 본문 글자는 타이포 토큰이 아닌 단계 변수라 줄 높이를 직접 맞춘다. 바 높이는 글자 크기(1em) */}
        <span className="flex min-h-0 flex-col overflow-hidden text-(length:--eval-body-size,0.9375rem) leading-(--eval-body-leading,1.7)">
          {Array.from({ length: BODY_SKELETON_LINES }).map((_, index) => (
            <span key={`body-line-${index}`} className="relative">
              {ZERO_WIDTH_SPACE}
              <Skeleton
                className={cn(
                  'absolute top-1/2 left-0 h-[1em] -translate-y-1/2',
                  index === BODY_SKELETON_LINES - 1 ? 'w-3/5' : 'w-full'
                )}
              />
            </span>
          ))}
        </span>
      </div>
    </div>

    {/* 공감·반대 버튼 자리 — EvaluationVoteActions 의 평가 전 크기 */}
    <div className="flex items-center justify-end">
      <Skeleton className="h-12 w-13.75 rounded-full" />
      <Skeleton className="ml-3 h-12 w-13.75 rounded-full" />
    </div>
  </div>
);
