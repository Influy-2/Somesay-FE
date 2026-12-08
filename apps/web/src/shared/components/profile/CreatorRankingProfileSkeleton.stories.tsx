import type { Meta, StoryObj } from '@storybook/react-vite';

import { CreatorRankingProfileSkeleton } from './CreatorRankingProfileSkeleton';

const meta: Meta<typeof CreatorRankingProfileSkeleton> = {
  title: 'Shared/Profile/CreatorRankingProfileSkeleton',
  component: CreatorRankingProfileSkeleton,
  tags: ['autodocs'],
  args: { ranking: 1 },
};

export default meta;
type Story = StoryObj<typeof CreatorRankingProfileSkeleton>;

export const Default: Story = {};

export const List: Story = {
  render: () => (
    <ol className="flex max-w-sm flex-col gap-6">
      {Array.from({ length: 5 }).map((_, index) => (
        <li key={`creator-ranking-profile-skeleton-story-${index}`}>
          <CreatorRankingProfileSkeleton ranking={index + 1} />
        </li>
      ))}
    </ol>
  ),
};
