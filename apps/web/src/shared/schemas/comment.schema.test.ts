import { describe, expect, it } from 'vitest';

import { validateComment } from './comment.schema';

const LENGTH_MESSAGE = '20자 이상 작성해 주세요.';
const LINK_MESSAGE = '링크 삽입은 불가합니다.';
const FORBIDDEN_MESSAGE = '금칙어가 포함되어 있습니다.';

// 20자를 넘기기 위한 채움 글 (금칙어·링크 없음)
const FILLER = '피부가 한결 편안해져서 계속 쓰고 있어요';

describe('validateComment', () => {
  it('규칙을 모두 지키면 null 을 돌려준다', () => {
    expect(validateComment(FILLER)).toBeNull();
  });

  it('20자 미만이면 길이를 안내하고 커서는 글 끝으로 보낸다', () => {
    expect(validateComment('1234')).toEqual({
      message: LENGTH_MESSAGE,
      caretIndex: 4,
    });
  });

  it('링크가 있으면 첫 번째 링크의 끝으로 커서를 보낸다', () => {
    const value = `${FILLER} https://a.com/x 그리고 www.b.com`;
    const linkEnd = value.indexOf('https://a.com/x') + 'https://a.com/x'.length;

    expect(validateComment(value)).toEqual({
      message: LINK_MESSAGE,
      caretIndex: linkEnd,
    });
  });

  it('금칙어가 여럿이면 글에서 가장 앞에 나온 금칙어의 끝으로 커서를 보낸다', () => {
    // FORBIDDEN_WORDS 순서(바보 → 멍청이)와 반대로 멍청이가 먼저 나온다
    const value = `${FILLER} 멍청이 바보`;
    const firstEnd = value.indexOf('멍청이') + '멍청이'.length;

    expect(validateComment(value)).toEqual({
      message: FORBIDDEN_MESSAGE,
      caretIndex: firstEnd,
    });
  });

  it('여러 규칙에 걸리면 20자 → 링크 → 금칙어 순서로 하나만 안내한다', () => {
    expect(validateComment('바보 www.a.com')?.message).toBe(LENGTH_MESSAGE);
    expect(validateComment(`${FILLER} 바보 www.a.com`)?.message).toBe(
      LINK_MESSAGE
    );
  });
});
