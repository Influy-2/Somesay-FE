import { useRef, useState } from 'react';

import { flattenPages } from '@somesay/shared';

import {
  ActionListBottomSheet,
  CommentBottomSheet,
  CommentInput,
  Modal,
} from '@/shared/components';
import {
  useDeleteReviewComment,
  useFetchReviewComments,
  useFetchUserInfo,
  useUpdateReviewComment,
} from '@/shared/hooks';
import { useFadeInAfterPending } from '@/shared/hooks/useFadeInAfterPending';
import { useInfiniteScroll } from '@/shared/hooks/useInfiniteScroll';
import { Delete24Icon, Edit24Icon } from '@/shared/icons';
import { validateComment } from '@/shared/schemas';
import { useSnackbarStore } from '@/shared/stores';
import { pinMyComment } from '../utils/pinMyComment';
import { ReviewEvaluationCommentList } from './ReviewEvaluationCommentList';
import { ReviewEvaluationCommentListSkeleton } from './ReviewEvaluationCommentListSkeleton';

interface ReviewEvaluationCommentSheetProps {
  /** 닫혀도 제목·목록이 닫히는 동안 남도록 마지막에 연 리뷰를 계속 받는다 */
  reviewId: number | null;
  isOpen: boolean;
  onClose: () => void;
  commentCount: number;
  /** 내 코멘트를 지운 뒤 — 카드 코멘트 수와 입력 바를 되돌린다 */
  onCommentDeleted: (reviewId: number) => void;
}

interface EditDraft {
  value: string;
  /** 전송했을 때 검사에 걸린 문구. 글을 고치면 지운다 */
  error: string | null;
}

// 10.2.2 평가한 리뷰의 코멘트 창. 내 코멘트는 맨 위에 고정하고 더보기로 수정·삭제한다 (10.2.1)
// 조회·무한 스크롤·메뉴·모달 상태를 시트가 가진다. 캐러셀에 두면 페이지가 올 때마다 카드 전부가 리렌더된다
export const ReviewEvaluationCommentSheet = ({
  reviewId,
  isOpen,
  onClose,
  commentCount,
  onCommentDeleted,
}: ReviewEvaluationCommentSheetProps) => {
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);
  const { data: userInfo } = useFetchUserInfo();
  const { data, isPending, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useFetchReviewComments(reviewId ?? undefined);
  const fadeIn = useFadeInAfterPending(isPending);
  const loadMoreRef = useInfiniteScroll({
    hasNextPage: hasNextPage ?? false,
    isFetchingNextPage,
    fetchNextPage,
  });

  const { myComment, comments } = pinMyComment(
    flattenPages(data),
    userInfo?.userId
  );

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  // null 이면 수정 중이 아니다. 수정 중에만 하단 입력창을 보여 준다 (새 코멘트는 카드 아래 바에서 쓴다)
  const [editDraft, setEditDraft] = useState<EditDraft | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const { mutate: updateComment, isPending: isUpdating } =
    useUpdateReviewComment();
  const { mutate: deleteComment, isPending: isDeleting } =
    useDeleteReviewComment();

  const handleClose = () => {
    setEditDraft(null);
    onClose();
  };

  const startEdit = () => {
    if (!myComment) return;
    setIsMenuOpen(false);
    setEditDraft({ value: myComment.commentContent, error: null });
    // 입력창이 그려진 뒤 커서를 글 끝에 둔다
    requestAnimationFrame(() => {
      const textarea = inputRef.current;
      if (!textarea) return;
      textarea.focus();
      textarea.setSelectionRange(textarea.value.length, textarea.value.length);
    });
  };

  const submitEdit = () => {
    // 응답 전에 다시 누르면 같은 요청이 두 번 간다
    if (!editDraft || !myComment || reviewId === null || isUpdating) return;

    const { value } = editDraft;
    const invalid = validateComment(value);
    if (invalid) {
      setEditDraft({ value, error: invalid.message });
      const textarea = inputRef.current;
      textarea?.focus();
      textarea?.setSelectionRange(invalid.caretIndex, invalid.caretIndex);
      return;
    }
    if (value === myComment.commentContent) {
      setEditDraft(null);
      return;
    }

    updateComment(
      { reviewId, commentId: myComment.commentId, commentContent: value },
      {
        onSuccess: () => setEditDraft(null),
        onError: () =>
          showSnackbar(
            '코멘트를 수정하지 못했어요. 잠시 후 다시 시도해 주세요.'
          ),
      }
    );
  };

  const confirmDelete = () => {
    if (!myComment || reviewId === null) return;

    deleteComment(
      { reviewId, commentId: myComment.commentId },
      {
        onSuccess: () => {
          setIsDeleteModalOpen(false);
          setEditDraft(null);
          onCommentDeleted(reviewId);
        },
        onError: () =>
          showSnackbar(
            '코멘트를 삭제하지 못했어요. 잠시 후 다시 시도해 주세요.'
          ),
      }
    );
  };

  return (
    <>
      <CommentBottomSheet
        data-feature="F-0146"
        isOpen={isOpen}
        onClose={handleClose}
        commentCount={commentCount}
        footer={
          editDraft && (
            // 피그마 하단 입력 영역 — 위아래 선, 안쪽 여백 12·16
            <div className="border-grey02 border-y bg-white px-4 py-3">
              <CommentInput
                ref={inputRef}
                value={editDraft.value}
                onChange={(value) => setEditDraft({ value, error: null })}
                onSubmit={submitEdit}
                error={editDraft.error}
                profileImageSrc={userInfo?.userProfileImgUrl ?? null}
              />
            </div>
          )
        }
      >
        {isPending ? (
          <div role="status" aria-busy="true" aria-label="코멘트를 불러오는 중">
            <ReviewEvaluationCommentListSkeleton />
          </div>
        ) : comments.length === 0 ? (
          // 피그마에 없는 상태 (docs/design-sync)
          <p className="body2-m text-grey06 py-10 text-center">
            아직 코멘트가 없어요
          </p>
        ) : (
          <ReviewEvaluationCommentList
            comments={comments}
            myCommentId={myComment?.commentId}
            onMyCommentMore={() => setIsMenuOpen(true)}
            className={fadeIn}
          />
        )}
        {isFetchingNextPage && (
          <div
            role="status"
            aria-busy="true"
            aria-label="코멘트를 더 불러오는 중"
          >
            <ReviewEvaluationCommentListSkeleton count={1} />
          </div>
        )}
        {/* 감지용 요소는 목록 밖에 둔다 — ol 은 li 만 자식으로 받는다 */}
        <div ref={loadMoreRef} />
      </CommentBottomSheet>

      <ActionListBottomSheet
        data-feature="F-0146"
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        ariaLabel="코멘트 옵션"
        actions={[
          {
            label: '코멘트 수정하기',
            icon: <Edit24Icon />,
            onClick: startEdit,
          },
          {
            label: '코멘트 삭제하기',
            icon: <Delete24Icon />,
            onClick: () => {
              setIsMenuOpen(false);
              setIsDeleteModalOpen(true);
            },
          },
        ]}
      />

      <Modal
        data-feature="F-0146"
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="코멘트를 삭제하시겠습니까?"
        leftButton={{
          label: '취소',
          onClick: () => setIsDeleteModalOpen(false),
        }}
        rightButton={{
          label: '삭제',
          onClick: confirmDelete,
          isLoading: isDeleting,
        }}
      />
    </>
  );
};
