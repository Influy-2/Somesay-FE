import type { CommentItemResponse } from '@somesay/shared';

import { ReviewComment } from '@/shared/components';
import cn from '@/utils/cn';

interface ReviewEvaluationCommentListProps {
  /** 내 코멘트가 맨 앞에 온 목록 */
  comments: CommentItemResponse[];
  myCommentId: number | undefined;
  onMyCommentMore: () => void;
  className?: string;
}

// 10.2.2 댓글창의 코멘트 목록. 상품 상세 ReviewCommentList 와 여백·내 코멘트 표시가 달라 따로 둔다
export const ReviewEvaluationCommentList = ({
  comments,
  myCommentId,
  onMyCommentMore,
  className,
}: ReviewEvaluationCommentListProps) => (
  // 제목 아래 첫 코멘트까지 28 (피그마) = pt-1 + li 위 여백 24
  <ol
    className={cn('divide-grey03 flex flex-col divide-y px-4 pt-1', className)}
  >
    {comments.map((comment) => {
      const isMine = comment.commentId === myCommentId;
      return (
        <li key={comment.commentId} className="py-6">
          <ReviewComment
            nickname={comment.userNickname}
            isAgree={comment.reactionType === 'AGREE'}
            content={comment.commentContent}
            {...(comment.userProfileImgUrl
              ? { profileImg: comment.userProfileImgUrl }
              : {})}
            skinTypeIds={comment.userSkinTypes.map(
              ({ skinTypeId }) => skinTypeId
            )}
            skinExpectationIds={comment.userSkinConcerns.map(
              ({ skinConcernId }) => skinConcernId
            )}
            userId={comment.userId}
            isMine={isMine}
            {...(isMine ? { onMoreClick: onMyCommentMore } : {})}
          />
        </li>
      );
    })}
  </ol>
);
