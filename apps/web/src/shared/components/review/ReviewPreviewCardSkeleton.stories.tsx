import type { Meta, StoryObj } from '@storybook/react-vite';

import { ReviewPreviewCardSkeleton } from './ReviewPreviewCardSkeleton';

const meta: Meta<typeof ReviewPreviewCardSkeleton> = {
  title: 'Shared/Review/ReviewPreviewCardSkeleton',
  component: ReviewPreviewCardSkeleton,
  tags: ['autodocs'],
  args: {
    hasPrice: false,
  },
};

export default meta;
type Story = StoryObj<typeof ReviewPreviewCardSkeleton>;

export const Default: Story = {};

export const WithPrice: Story = {
  args: {
    hasPrice: true,
  },
};
