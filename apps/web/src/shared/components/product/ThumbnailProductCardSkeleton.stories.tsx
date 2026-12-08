import type { Meta, StoryObj } from '@storybook/react-vite';

import { ThumbnailProductCardSkeleton } from './ThumbnailProductCardSkeleton';

const meta: Meta<typeof ThumbnailProductCardSkeleton> = {
  title: 'Shared/Product/ThumbnailProductCardSkeleton',
  component: ThumbnailProductCardSkeleton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ThumbnailProductCardSkeleton>;

export const Default: Story = {};
