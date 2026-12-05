import type { Meta, StoryObj } from '@storybook/react-vite';

import { ProductCardThumbnailSkeleton } from './ProductCardThumbnailSkeleton';

const meta: Meta<typeof ProductCardThumbnailSkeleton> = {
  title: 'Shared/Product/ProductCardThumbnailSkeleton',
  component: ProductCardThumbnailSkeleton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ProductCardThumbnailSkeleton>;

export const Default: Story = {};
