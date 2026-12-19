import type { Meta, StoryObj } from '@storybook/react-vite';

import { ReviewCommentSkeleton } from './ReviewCommentSkeleton';

const meta: Meta<typeof ReviewCommentSkeleton> = {
  title: 'Shared/Comment/ReviewCommentSkeleton',
  component: ReviewCommentSkeleton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ReviewCommentSkeleton>;

export const Default: Story = {};
