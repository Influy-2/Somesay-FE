import type { Meta, StoryObj } from '@storybook/react-vite';

import { RankingHomeProductCardSkeleton } from './RankingHomeProductCardSkeleton';

const meta: Meta<typeof RankingHomeProductCardSkeleton> = {
  title: 'Shared/Product/RankingHomeProductCardSkeleton',
  component: RankingHomeProductCardSkeleton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof RankingHomeProductCardSkeleton>;

export const Default: Story = {
  render: () => (
    <div className="w-44">
      <RankingHomeProductCardSkeleton ranking={1} />
    </div>
  ),
};

export const List: Story = {
  render: () => (
    <div className="grid max-w-sm grid-cols-2 gap-x-1 gap-y-6">
      {Array.from({ length: 4 }).map((_, index) => (
        <RankingHomeProductCardSkeleton
          key={`home-product-ranking-card-skeleton-story-${index}`}
          ranking={index + 1}
        />
      ))}
    </div>
  ),
};
