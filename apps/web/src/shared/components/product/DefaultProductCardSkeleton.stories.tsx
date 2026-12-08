import type { Meta, StoryObj } from '@storybook/react-vite';

import { DefaultProductCardSkeleton } from './DefaultProductCardSkeleton';

const meta: Meta<typeof DefaultProductCardSkeleton> = {
  title: 'Shared/Product/DefaultProductCardSkeleton',
  component: DefaultProductCardSkeleton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof DefaultProductCardSkeleton>;

export const Default: Story = {
  render: () => (
    <div className="w-44">
      <DefaultProductCardSkeleton />
    </div>
  ),
};

export const List: Story = {
  render: () => (
    <div className="grid max-w-sm grid-cols-2 gap-x-1 gap-y-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <DefaultProductCardSkeleton
          key={`basic-product-card-skeleton-story-${index}`}
        />
      ))}
    </div>
  ),
};
