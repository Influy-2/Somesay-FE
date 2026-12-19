import type { InfiniteData, QueryClient } from '@tanstack/react-query';

import type { CommentItemResponse } from '@somesay/shared';

import { apiKey, type ApiData } from '@/shared/api';

type CommentsPage = ApiData<'/api/v1/reviews/{reviewId}/comments'>;
// 캐시에는 응답 래퍼({ code, message, data })째 페이지마다 저장됩니다.
type CommentsCache = InfiniteData<{ data: CommentsPage }>;

const commentsKey = (reviewId: number) =>
  apiKey('/api/v1/reviews/{reviewId}/comments', { path: { reviewId } });

/**
 * 한 리뷰의 코멘트 목록 캐시에서 코멘트 하나를 고치거나(함수가 새 값) 지웁니다(null).
 *
 * 무한 쿼리는 invalidate 하면 페이지 경계가 흔들려 그 항목만 고칩니다.
 * 바뀐 게 없으면 원본 참조를 돌려 리렌더를 막습니다.
 */
const updateCommentInCache = (
  queryClient: QueryClient,
  reviewId: number,
  commentId: number,
  update: (comment: CommentItemResponse) => CommentItemResponse | null
) => {
  queryClient.setQueriesData<CommentsCache>(
    { queryKey: commentsKey(reviewId) },
    (cache) => {
      if (!cache) return cache;

      let changed = false;
      const pages = cache.pages.map((page) => {
        const index = page.data.content.findIndex(
          (comment) => comment.commentId === commentId
        );
        const target = page.data.content[index];
        if (!target) return page;

        changed = true;
        const next = update(target);
        const content =
          next === null
            ? page.data.content.filter((_, i) => i !== index)
            : page.data.content.map((comment, i) =>
                i === index ? next : comment
              );
        return { ...page, data: { ...page.data, content } };
      });

      return changed ? { ...cache, pages } : cache;
    }
  );
};

/** 수정한 코멘트 내용을 목록 캐시에 반영합니다 */
export const setCommentContentInCache = (
  queryClient: QueryClient,
  reviewId: number,
  commentId: number,
  commentContent: string
) =>
  updateCommentInCache(queryClient, reviewId, commentId, (comment) =>
    comment.commentContent === commentContent
      ? comment
      : { ...comment, commentContent }
  );

/**
 * 지운 코멘트를 목록 캐시에서 뺍니다.
 * 뒤 페이지는 서버에서 한 칸씩 당겨져 다음 페이지 첫 항목 하나를 놓칠 수 있지만,
 * 시트를 다시 열면 새로 받으므로 전체를 다시 받는 것보다 낫다고 봅니다.
 */
export const removeCommentFromCache = (
  queryClient: QueryClient,
  reviewId: number,
  commentId: number
) => updateCommentInCache(queryClient, reviewId, commentId, () => null);
