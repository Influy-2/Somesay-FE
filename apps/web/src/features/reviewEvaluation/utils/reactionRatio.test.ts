import { describe, expect, it } from 'vitest';

import { getReactionRatio } from './reactionRatio';

describe('getReactionRatio', () => {
  it('공감 비율을 반올림해 정수 %로 계산한다', () => {
    // 159 / 200 = 79.5%
    expect(
      getReactionRatio({ reviewAgreeCount: 159, reviewDisagreeCount: 41 })
    ).toEqual({ agreeRatio: 80, disagreeRatio: 20 });
  });

  it('공감과 반대 비율의 합은 항상 100이다', () => {
    // 12.5% · 87.5% 를 따로 반올림하면 13 + 88 = 101 이 된다
    expect(
      getReactionRatio({ reviewAgreeCount: 1, reviewDisagreeCount: 7 })
    ).toEqual({ agreeRatio: 13, disagreeRatio: 87 });
  });

  it('모두 공감하면 공감 100%, 반대 0%다', () => {
    expect(
      getReactionRatio({ reviewAgreeCount: 5, reviewDisagreeCount: 0 })
    ).toEqual({ agreeRatio: 100, disagreeRatio: 0 });
  });

  it('모두 반대하면 공감 0%, 반대 100%다', () => {
    expect(
      getReactionRatio({ reviewAgreeCount: 0, reviewDisagreeCount: 3 })
    ).toEqual({ agreeRatio: 0, disagreeRatio: 100 });
  });

  it('표가 없으면 null을 돌려준다', () => {
    expect(
      getReactionRatio({ reviewAgreeCount: 0, reviewDisagreeCount: 0 })
    ).toBeNull();
  });
});
