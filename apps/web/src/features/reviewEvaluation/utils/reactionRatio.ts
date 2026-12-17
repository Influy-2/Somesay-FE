import type { ReviewReactionResponse } from '@somesay/shared';

type ReactionCounts = Pick<
  ReviewReactionResponse,
  'reviewAgreeCount' | 'reviewDisagreeCount'
>;

interface ReactionRatio {
  agreeRatio: number;
  disagreeRatio: number;
}

/**
 * 공감·반대 수로 정수 % 비율을 계산합니다.
 * 반대는 100 에서 공감을 빼서, 둘을 따로 반올림할 때 합이 99·101 이 되는 것을 막습니다.
 * 표가 하나도 없으면 비율을 보여 줄 수 없어 null 을 돌려줍니다.
 */
export const getReactionRatio = ({
  reviewAgreeCount,
  reviewDisagreeCount,
}: ReactionCounts): ReactionRatio | null => {
  const total = reviewAgreeCount + reviewDisagreeCount;
  if (total <= 0) return null;

  const agreeRatio = Math.round((reviewAgreeCount / total) * 100);
  return { agreeRatio, disagreeRatio: 100 - agreeRatio };
};
