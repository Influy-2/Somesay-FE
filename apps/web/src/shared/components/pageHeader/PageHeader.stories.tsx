import type { Meta, StoryObj } from '@storybook/react-vite';

import Back24Icon from '@/shared/icons/Back24Icon.svg?react';
import Close24Icon from '@/shared/icons/Close24Icon.svg?react';
import Search24Icon from '@/shared/icons/Search24Icon.svg?react';

import { PageHeader } from './PageHeader';

const meta: Meta<typeof PageHeader> = {
  title: 'Shared/PageHeader/PageHeader',
  component: PageHeader,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    title: { control: 'text' },
    className: { control: 'text' },
    tone: { control: 'radio', options: ['light', 'dark'] },
  },
};

export default meta;
type Story = StoryObj<typeof PageHeader>;

export const Default: Story = {
  args: {
    title: '예시',
    left: (
      <button type="button" aria-label="뒤로가기">
        <Back24Icon />
      </button>
    ),
    right: [
      <button key="search" type="button" aria-label="검색">
        <Search24Icon />
      </button>,
    ],
  },
};

export const RightTwoButtons: Story = {
  args: {
    title: '예시',
    left: (
      <button type="button" aria-label="뒤로가기">
        <Back24Icon />
      </button>
    ),
    right: [
      <button key="search" type="button" aria-label="검색">
        <Search24Icon />
      </button>,
      <button key="search" type="button" aria-label="검색">
        <Search24Icon />
      </button>,
    ],
  },
};

// 어두운 배경 위 상단 (리뷰 평가). 배경은 화면이 깔아서 스토리에서만 어둡게 둔다.
export const Dark: Story = {
  decorators: [
    (Story) => (
      <div className="bg-grey09 h-20">
        <Story />
      </div>
    ),
  ],
  args: {
    tone: 'dark',
    title: '리뷰 평가하기',
    left: (
      <button type="button" aria-label="닫기" className="text-grey04">
        <Close24Icon />
      </button>
    ),
    right: [
      <button
        key="done"
        type="button"
        className="body1-sb text-grey06"
        disabled
      >
        완료
      </button>,
    ],
  },
};
