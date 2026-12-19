import type { Meta, StoryObj } from '@storybook/react-vite';

import { EvaluationReviewCardSkeleton } from './EvaluationReviewCardSkeleton';

const meta: Meta<typeof EvaluationReviewCardSkeleton> = {
  title: 'Shared/ReviewCard/EvaluationReviewCardSkeleton',
  component: EvaluationReviewCardSkeleton,
  tags: ['autodocs'],
  // 카드는 쓰는 쪽 높이를 채운다. EvaluationReviewCard 스토리와 같은 높이로 둔다
  decorators: [
    (Story) => (
      <div className="bg-grey05 h-[36rem] p-5">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof EvaluationReviewCardSkeleton>;

export const Default: Story = {};
