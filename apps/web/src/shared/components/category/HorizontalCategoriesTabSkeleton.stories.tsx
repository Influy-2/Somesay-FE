import type { Meta, StoryObj } from '@storybook/react-vite';

import { HorizontalCategoriesTabSkeleton } from './HorizontalCategoriesTabSkeleton';

const meta: Meta<typeof HorizontalCategoriesTabSkeleton> = {
  title: 'Shared/Category/HorizontalCategoriesTabSkeleton',
  component: HorizontalCategoriesTabSkeleton,
  tags: ['autodocs'],
  argTypes: {
    ariaLabel: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof HorizontalCategoriesTabSkeleton>;

export const Default: Story = {
  args: {
    ariaLabel: '카테고리를 불러오는 중',
  },
};

// 화면 전체 골격 안에 넣는 경우 — status 없이 숨김
export const InsidePageSkeleton: Story = {};
