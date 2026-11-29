import type { Meta, StoryObj } from '@storybook/react-vite';

import { SearchResultProductCardSkeleton } from './SearchResultProductCardSkeleton';

const meta: Meta<typeof SearchResultProductCardSkeleton> = {
  title: 'Shared/ProductCard/SearchResultProductCardSkeleton',
  component: SearchResultProductCardSkeleton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SearchResultProductCardSkeleton>;

export const Default: Story = {};

export const List: Story = {
  render: () => (
    <ul className="flex flex-col gap-6">
      {Array.from({ length: 2 }).map((_, index) => (
        <li key={`search-result-card-skeleton-story-${index}`}>
          <SearchResultProductCardSkeleton />
        </li>
      ))}
    </ul>
  ),
};
