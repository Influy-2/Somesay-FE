import type { Meta, StoryObj } from '@storybook/react-vite';

import Back24Icon from '@/shared/icons/Back24Icon.svg?react';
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
