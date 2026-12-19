import { useState } from 'react';

import { usePostReviewComment } from '@/shared/hooks';
import { validateComment } from '@/shared/schemas';
import { useSnackbarStore } from '@/shared/stores';

interface ReviewCommentDraft {
  value: string;
  /** 전송했을 때 검사에 걸린 문구. 글을 고치면 지운다 */
  error: string | null;
}

const EMPTY_DRAFT: ReviewCommentDraft = { value: '', error: null };

/**
 * 리뷰 평가 카드마다 쓰던 코멘트와 에러를 모읍니다.
 *
 * - 카드를 넘겨도 쓰던 글·에러가 카드별로 남습니다.
 * - 검사는 전송할 때만 합니다. 걸리면 에러를 남기고 커서를 옮길 위치를 돌려줍니다.
 * - 게시에 성공하면 그 카드의 글을 비우고, 실패하면 글을 남긴 채 알립니다.
 * - 리뷰 하나에 코멘트는 1개만 쓸 수 있어(서버 409), 게시한 리뷰를 기억해 입력창을 숨기게 합니다.
 */
export const useReviewCommentDrafts = () => {
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);
  const { mutateAsync, isPending, variables } = usePostReviewComment();
  const [drafts, setDrafts] = useState<Record<number, ReviewCommentDraft>>({});
  const [postedReviewIds, setPostedReviewIds] = useState<Record<number, true>>(
    {}
  );

  const getDraft = (reviewId: number) => drafts[reviewId] ?? EMPTY_DRAFT;

  const changeDraft = (reviewId: number, value: string) => {
    setDrafts((prev) => ({ ...prev, [reviewId]: { value, error: null } }));
  };

  /**
   * 검사에 걸리면 커서를 옮길 위치를, 통과해 게시를 시작했으면 null 을 돌려준다.
   * onPosted 는 게시에 성공한 뒤에 부른다
   */
  const submitDraft = (reviewId: number, onPosted: () => void) => {
    // 응답 전에 다시 누르면 같은 코멘트가 두 번 올라간다
    if (isPending) return null;

    const { value } = getDraft(reviewId);
    const invalid = validateComment(value);
    if (invalid) {
      setDrafts((prev) => ({
        ...prev,
        [reviewId]: { value, error: invalid.message },
      }));
      return invalid.caretIndex;
    }

    mutateAsync({ reviewId, commentContent: value })
      .then(() => {
        setDrafts((prev) => {
          // 응답을 기다리는 동안 이어 쓴 글은 지우지 않는다
          if (prev[reviewId]?.value !== value) return prev;
          const next = { ...prev };
          delete next[reviewId];
          return next;
        });
        setPostedReviewIds((prev) => ({ ...prev, [reviewId]: true }));
        onPosted();
      })
      .catch(() => {
        showSnackbar('코멘트를 남기지 못했어요. 잠시 후 다시 시도해 주세요.');
      });
    return null;
  };

  /** 이 카드의 코멘트를 올리는 중인지 (게시 버튼 스피너) */
  const isPosting = (reviewId: number) =>
    isPending && variables?.reviewId === reviewId;

  /** 이 카드에 코멘트를 남겼는지. 남겼으면 더 쓸 수 없다 */
  const hasPosted = (reviewId: number) => reviewId in postedReviewIds;

  /** 코멘트를 지운 뒤 — 서버가 평가는 남겨 두므로 다시 쓸 수 있게 한다 */
  const clearPosted = (reviewId: number) => {
    setPostedReviewIds((prev) => {
      if (!(reviewId in prev)) return prev;
      const next = { ...prev };
      delete next[reviewId];
      return next;
    });
  };

  return {
    getDraft,
    changeDraft,
    submitDraft,
    isPosting,
    hasPosted,
    clearPosted,
  };
};
