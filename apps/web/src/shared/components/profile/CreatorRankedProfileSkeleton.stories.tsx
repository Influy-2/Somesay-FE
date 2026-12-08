import type { Meta, StoryObj } from '@storybook/react-vite';

import { CreatorRankedProfileSkeleton } from './CreatorRankedProfileSkeleton';

const meta: Meta<typeof CreatorRankedProfileSkeleton> = {
  title: 'Shared/Profile/CreatorRankedProfileSkeleton',
  component: CreatorRankedProfileSkeleton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CreatorRankedProfileSkeleton>;

export const Default: Story = {};
