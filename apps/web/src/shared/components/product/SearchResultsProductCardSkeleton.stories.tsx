import type { Meta, StoryObj } from '@storybook/react-vite';

import { SearchResultsProductCardSkeleton } from './SearchResultsProductCardSkeleton';

const meta: Meta<typeof SearchResultsProductCardSkeleton> = {
  title: 'Shared/Product/SearchResultsProductCardSkeleton',
  component: SearchResultsProductCardSkeleton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SearchResultsProductCardSkeleton>;

export const Default: Story = {};

export const List: Story = {
  render: () => (
    <ul className="flex flex-col gap-6">
      {Array.from({ length: 2 }).map((_, index) => (
        <li key={`search-result-card-skeleton-story-${index}`}>
          <SearchResultsProductCardSkeleton />
        </li>
      ))}
    </ul>
  ),
};
