import { CommentBottomSheet } from '@/shared/components';

interface ReviewEvaluationCommentSheetProps {
  isOpen: boolean;
  onClose: () => void;
  commentCount: number;
}

// 10.2.2 평가한 리뷰의 코멘트 창. 지금은 열고 닫기와 제목만 있다
export const ReviewEvaluationCommentSheet = ({
  isOpen,
  onClose,
  commentCount,
}: ReviewEvaluationCommentSheetProps) => (
  <CommentBottomSheet
    data-feature="F-0146"
    isOpen={isOpen}
    onClose={onClose}
    commentCount={commentCount}
  >
    {/* TODO: 코멘트 목록(useFetchReviewComments·무한 스크롤), 내 코멘트 더보기(수정·삭제), 시트 안 입력창 */}
    {null}
  </CommentBottomSheet>
);
