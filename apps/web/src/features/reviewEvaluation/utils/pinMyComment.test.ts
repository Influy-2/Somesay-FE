import { describe, expect, it } from 'vitest';

import { pinMyComment } from './pinMyComment';

const createComment = (commentId: number, userId: number) => ({
  commentId,
  reactionId: commentId,
  reactionType: 'AGREE' as const,
  commentContent: '좋아요',
  commentCreatedAt: '2026-12-19T00:00:00',
  userId,
  userNickname: `user${userId}`,
  userProfileImgUrl: null,
  userSkinTypes: [],
  userSkinConcerns: [],
});

describe('pinMyComment', () => {
  it('내 코멘트를 맨 위로 올리고 나머지 순서는 그대로 둔다', () => {
    const comments = [
      createComment(1, 10),
      createComment(2, 20),
      createComment(3, 30),
    ];

    const result = pinMyComment(comments, 20);

    expect(result.myComment?.commentId).toBe(2);
    expect(result.comments.map(({ commentId }) => commentId)).toEqual([
      2, 1, 3,
    ]);
  });

  it('내 코멘트가 없으면 목록을 그대로 돌려준다', () => {
    const comments = [createComment(1, 10)];

    const result = pinMyComment(comments, 99);

    expect(result.myComment).toBeUndefined();
    expect(result.comments).toBe(comments);
  });

  it('로그인 정보가 아직 없으면 고정하지 않는다', () => {
    const comments = [createComment(1, 10)];

    expect(pinMyComment(comments, undefined).myComment).toBeUndefined();
  });
});
