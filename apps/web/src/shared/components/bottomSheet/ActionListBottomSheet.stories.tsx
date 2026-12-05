import type { Meta, StoryObj } from '@storybook/react-vite';

import { Delete24Icon, Edit24Icon } from '@/shared/icons';

import { ActionListBottomSheet } from './ActionListBottomSheet';

const meta: Meta<typeof ActionListBottomSheet> = {
  title: 'Shared/BottomSheet/ActionListBottomSheet',
  component: ActionListBottomSheet,
  tags: ['autodocs'],
  parameters: {
    docs: {
      story: {
        inline: false,
        height: '300px',
      },
    },
  },
  args: {
    isOpen: true,
    onClose: () => {},
    ariaLabel: '코멘트 옵션',
    actions: [
      { label: '코멘트 수정하기', icon: <Edit24Icon />, onClick: () => {} },
      { label: '코멘트 삭제하기', icon: <Delete24Icon />, onClick: () => {} },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof ActionListBottomSheet>;

export const Default: Story = {};
