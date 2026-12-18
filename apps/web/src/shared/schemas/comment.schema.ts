import { FORBIDDEN_WORDS } from '@somesay/shared';

// 리뷰 평가 화면과 마이페이지 코멘트 수정이 같은 규칙을 검사하므로 한 곳에서만 정의합니다.
// 에러를 띄운 뒤 커서를 문제가 된 곳으로 옮겨야 해서, 문구만 주는 zod 대신 위치까지 돌려주는 함수로 둡니다.
export const COMMENT_MIN_LENGTH = 20;
export const COMMENT_MAX_LENGTH = 200;

const LINK_PATTERN = /(?:https?:\/\/|www\.)\S+/i;

export interface CommentValidationError {
  message: string;
  /** 에러가 난 첫 단어(범위)의 끝. 전송 후 커서를 여기로 옮긴다 */
  caretIndex: number;
}

// 금칙어가 여럿이면 글에서 가장 앞에 나온 것의 끝을 돌려준다
const findFirstForbiddenWordEnd = (value: string) => {
  let first: { index: number; end: number } | null = null;
  for (const word of FORBIDDEN_WORDS) {
    const index = value.indexOf(word);
    if (index !== -1 && (first === null || index < first.index)) {
      first = { index, end: index + word.length };
    }
  }
  return first?.end ?? null;
};

// 검사 순서가 곧 안내 순서입니다: 20자 → 링크 → 금칙어. 통과하면 null
export const validateComment = (
  value: string
): CommentValidationError | null => {
  if (value.length < COMMENT_MIN_LENGTH) {
    return {
      message: `${COMMENT_MIN_LENGTH}자 이상 작성해 주세요.`,
      caretIndex: value.length,
    };
  }

  const link = LINK_PATTERN.exec(value);
  if (link) {
    return {
      message: '링크 삽입은 불가합니다.',
      caretIndex: link.index + link[0].length,
    };
  }

  const forbiddenWordEnd = findFirstForbiddenWordEnd(value);
  if (forbiddenWordEnd !== null) {
    return {
      message: '금칙어가 포함되어 있습니다.',
      caretIndex: forbiddenWordEnd,
    };
  }

  return null;
};
