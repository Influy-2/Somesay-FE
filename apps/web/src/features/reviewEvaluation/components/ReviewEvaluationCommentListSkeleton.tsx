import { ReviewCommentSkeleton } from '@/shared/components';

// 시트(600) 안 목록 영역이 약 520px, 코멘트 1개가 여백 포함 약 180px이라 첫 화면은 3개 (가이드 6-5)
const COMMENT_SKELETON_COUNT = 3;

interface ReviewEvaluationCommentListSkeletonProps {
  /** 무한 스크롤 추가 로딩은 1개만 넘긴다 */
  count?: number;
}

/**
 * 댓글창 코멘트 목록의 골격입니다. 여백은 ReviewEvaluationCommentList 와 같습니다.
 * 목록 의미를 지키고 status 중첩을 막으려고 status 는 쓰는 쪽이 답니다.
 */
export const ReviewEvaluationCommentListSkeleton = ({
  count = COMMENT_SKELETON_COUNT,
}: ReviewEvaluationCommentListSkeletonProps) => (
  <ol
    aria-hidden="true"
    className="skeleton-static divide-grey03 flex flex-col divide-y px-4 pt-1"
  >
    {Array.from({ length: count }).map((_, index) => (
      <li key={`review-comment-skeleton-${index}`} className="py-6">
        <ReviewCommentSkeleton />
      </li>
    ))}
  </ol>
);
