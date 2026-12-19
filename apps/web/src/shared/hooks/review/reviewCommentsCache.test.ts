import { QueryClient } from '@tanstack/react-query';
import { describe, expect, it } from 'vitest';

import { apiKey } from '@/shared/api';
import {
  removeCommentFromCache,
  setCommentContentInCache,
} from './reviewCommentsCache';

const createComment = (commentId: number, commentContent = '좋아요') => ({
  commentId,
  reactionId: commentId,
  reactionType: 'AGREE' as const,
  commentContent,
  commentCreatedAt: '2026-12-19T00:00:00',
  userId: commentId,
  userNickname: `user${commentId}`,
  userProfileImgUrl: null,
  userSkinTypes: [],
  userSkinConcerns: [],
});

// 캐시에는 페이지마다 응답 래퍼째 저장됩니다.
const createCache = (pages: ReturnType<typeof createComment>[][]) => ({
  pages: pages.map((content, pageNumber) => ({
    code: 'OK',
    message: 'OK',
    data: { content, pageNumber, pageSize: 10, hasNext: false },
  })),
  pageParams: pages.map((_, index) => index),
});

// 조회 훅과 같은 키 — ['get', 경로, { params: { path, query } }]
const commentsKey = (reviewId: number) =>
  apiKey('/api/v1/reviews/{reviewId}/comments', {
    path: { reviewId },
    query: { size: 10 },
  });

describe('setCommentContentInCache', () => {
  it('해당 코멘트의 내용만 바꾼다', () => {
    const queryClient = new QueryClient();
    queryClient.setQueryData(
      commentsKey(1),
      createCache([[createComment(10), createComment(11)]])
    );

    setCommentContentInCache(queryClient, 1, 11, '고친 내용');

    expect(queryClient.getQueryData(commentsKey(1))).toEqual(
      createCache([[createComment(10), createComment(11, '고친 내용')]])
    );
  });

  it('다른 리뷰의 목록은 건드리지 않는다', () => {
    const queryClient = new QueryClient();
    const otherCache = createCache([[createComment(11)]]);
    queryClient.setQueryData(commentsKey(2), otherCache);

    setCommentContentInCache(queryClient, 1, 11, '고친 내용');

    expect(queryClient.getQueryData(commentsKey(2))).toBe(otherCache);
  });

  it('바뀐 내용이 없으면 원본 참조를 그대로 둔다', () => {
    const queryClient = new QueryClient();
    const cache = createCache([[createComment(10, '그대로')]]);
    queryClient.setQueryData(commentsKey(1), cache);

    setCommentContentInCache(queryClient, 1, 10, '그대로');

    expect(queryClient.getQueryData(commentsKey(1))).toBe(cache);
  });
});

describe('removeCommentFromCache', () => {
  it('코멘트가 있는 페이지에서만 뺀다', () => {
    const queryClient = new QueryClient();
    queryClient.setQueryData(
      commentsKey(1),
      createCache([[createComment(10)], [createComment(11), createComment(12)]])
    );

    removeCommentFromCache(queryClient, 1, 11);

    expect(queryClient.getQueryData(commentsKey(1))).toEqual(
      createCache([[createComment(10)], [createComment(12)]])
    );
  });
});
