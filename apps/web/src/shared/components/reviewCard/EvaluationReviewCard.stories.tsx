import type { Meta, StoryObj } from '@storybook/react-vite';

import { EvaluationReviewCard } from './EvaluationReviewCard';

const shortContent =
  '패드가 얇고 에센스가 흥건해서 얼굴에 올리면 시원하게 진정되는 느낌이에요. 향도 은은하고 남은 에센스는 닦토처럼 써도 부담 없어요.';

const longContent = Array.from({ length: 6 }, () => shortContent).join('\n');

const meta: Meta<typeof EvaluationReviewCard> = {
  title: 'Shared/ReviewCard/EvaluationReviewCard',
  component: EvaluationReviewCard,
  tags: ['autodocs'],
  // 카드는 쓰는 쪽 높이를 채운다. 화면처럼 높이를 정해 둔다
  decorators: [
    (Story) => (
      <div className="bg-grey05 h-[36rem] p-5">
        <Story />
      </div>
    ),
  ],
  args: {
    reviewContent: shortContent,
    reviewRating: 4.5,
    reviewChips: {
      positive: [
        {
          chipId: 1,
          chipName: '촉촉한 제형',
          chipPolarity: 'POSITIVE',
          attributeId: 1,
        },
        {
          chipId: 2,
          chipName: '합리적인 가격',
          chipPolarity: 'POSITIVE',
          attributeId: 2,
        },
      ],
      negative: [
        {
          chipId: 3,
          chipName: '속건조 있음',
          chipPolarity: 'NEGATIVE',
          attributeId: 3,
        },
      ],
    },
    onVote: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof EvaluationReviewCard>;

/** 피그마 state=Before. '키워드 보기'를 누르면 키워드가 펼쳐진다 */
export const BeforeEvaluation: Story = {};

/** 본문이 길면 카드 안에서 스크롤한다 */
export const LongContent: Story = { args: { reviewContent: longContent } };

/** 별점이 없으면 숨긴다 (피그마 rating=Hidden) */
export const NoRating: Story = { args: { reviewRating: null } };

export const NoKeywords: Story = {
  args: { reviewChips: { positive: [], negative: [] } },
};
