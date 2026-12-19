import { EvaluationReviewCardSkeleton } from '@/shared/components';

// 평가할 리뷰를 받는 동안 캐러셀 첫 화면의 골격.
// embla 가 첫 카드를 가운데에 두므로 왼쪽을 (100% - 카드 폭) / 2 = 0.875rem 띄우고, 오른쪽에 다음 카드를 흐리게 보인다
export const ReviewEvaluationCarouselSkeleton = () => (
  <div
    role="status"
    aria-busy="true"
    aria-label="평가할 리뷰를 불러오는 중"
    className="min-h-0 flex-1 overflow-hidden"
  >
    <ul aria-hidden="true" className="flex h-full pl-3.5">
      <li className="h-full min-w-0 shrink-0 grow-0 basis-[calc(100%-1.75rem)] px-1.75">
        <EvaluationReviewCardSkeleton />
      </li>
      <li className="h-full min-w-0 shrink-0 grow-0 basis-[calc(100%-1.75rem)] px-1.75 opacity-30">
        <EvaluationReviewCardSkeleton />
      </li>
    </ul>
  </div>
);
