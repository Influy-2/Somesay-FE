import type { Meta, StoryObj } from '@storybook/react-vite';

import { ProductRankingCardSkeleton } from './ProductRankingCardSkeleton';

const meta: Meta<typeof ProductRankingCardSkeleton> = {
  title: 'Shared/Product/ProductRankingCardSkeleton',
  component: ProductRankingCardSkeleton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ProductRankingCardSkeleton>;

export const Default: Story = {
  render: () => (
    <div className="w-49">
      <ProductRankingCardSkeleton ranking={1} />
    </div>
  ),
};

export const List: Story = {
  render: () => (
    <div className="grid max-w-sm grid-cols-2 gap-y-6">
      {Array.from({ length: 4 }).map((_, index) => (
        <ProductRankingCardSkeleton
          key={`product-ranking-card-skeleton-story-${index}`}
          ranking={index + 1}
        />
      ))}
    </div>
  ),
};
