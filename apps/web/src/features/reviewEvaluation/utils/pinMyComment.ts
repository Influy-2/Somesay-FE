import type { CommentItemResponse } from '@somesay/shared';

/**
 * 내 코멘트를 맨 위로 올린다 (10.2.2). 나머지는 서버 순서(최신순) 그대로 둔다.
 *
 * 서버가 내 코멘트 여부를 주지 않아 로그인 사용자 id 로 찾는다. 받아 온 페이지 안에서만 찾으므로
 * 첫 페이지 밖에 있으면 스크롤해 받아 온 뒤에야 올라간다. 방금 쓴 코멘트는 최신이라 거의 첫 페이지에 있다.
 */
export const pinMyComment = (
  comments: CommentItemResponse[],
  myUserId: number | undefined
) => {
  const myComment =
    myUserId === undefined
      ? undefined
      : comments.find(({ userId }) => userId === myUserId);
  if (!myComment) return { myComment: undefined, comments };

  return {
    myComment,
    comments: [myComment, ...comments.filter((c) => c !== myComment)],
  };
};
