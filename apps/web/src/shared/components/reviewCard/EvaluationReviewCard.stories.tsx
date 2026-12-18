import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EvaluationReviewCard } from './EvaluationReviewCard';

import type { ReviewVoteType } from '../buttons/ReviewVoteButton';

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
    creatorId: 1,
    creatorName: '디렉터파이',
    creatorProfileImgUrl: null,
    creatorAge: 'TWENTIES',
    creatorSkinTypes: [],
    showRating: true,
    vote: null,
    agreeRatio: null,
    commentCount: null,
    onVote: () => {},
    onCommentClick: () => {},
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

/** 피그마 state=After. 공감한 버튼이 비율을 보여 주고 코멘트 버튼이 붙는다 */
export const AfterAgree: Story = {
  args: { vote: 'agree', agreeRatio: 80, commentCount: 110 },
};

export const AfterDisagree: Story = {
  args: { vote: 'disagree', agreeRatio: 80, commentCount: 110 },
};

/** 눌러서 전환 모션을 본다. 응답(비율·코멘트 수)은 0.6초 뒤에 온다고 가정한다 */
export const Interactive: Story = {
  render: function Render(args) {
    const [vote, setVote] = useState<ReviewVoteType | null>(null);
    const [isResponded, setIsResponded] = useState(false);

    const handleVote = (type: ReviewVoteType) => {
      setVote(type);
      setTimeout(() => setIsResponded(true), 600);
    };

    return (
      <div className="flex h-full flex-col gap-3">
        <div className="min-h-0 flex-1">
          <EvaluationReviewCard
            {...args}
            vote={vote}
            agreeRatio={isResponded ? 80 : null}
            commentCount={isResponded ? 110 : null}
            onVote={handleVote}
          />
        </div>
        <button
          type="button"
          onClick={() => {
            setVote(null);
            setIsResponded(false);
          }}
          className="body2-m self-center text-white underline"
        >
          다시 보기
        </button>
      </div>
    );
  },
};
