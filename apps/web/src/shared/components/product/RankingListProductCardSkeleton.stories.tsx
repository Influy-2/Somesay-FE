import type { Meta, StoryObj } from '@storybook/react-vite';

import { RankingListProductCardSkeleton } from './RankingListProductCardSkeleton';

const meta: Meta<typeof RankingListProductCardSkeleton> = {
  title: 'Shared/Product/RankingListProductCardSkeleton',
  component: RankingListProductCardSkeleton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof RankingListProductCardSkeleton>;

export const Default: Story = {
  render: () => (
    <div className="w-49">
      <RankingListProductCardSkeleton ranking={1} />
    </div>
  ),
};

export const List: Story = {
  render: () => (
    <div className="grid max-w-sm grid-cols-2 gap-y-6">
      {Array.from({ length: 4 }).map((_, index) => (
        <RankingListProductCardSkeleton
          key={`product-ranking-card-skeleton-story-${index}`}
          ranking={index + 1}
        />
      ))}
    </div>
  ),
};
