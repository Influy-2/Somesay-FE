import type { Meta, StoryObj } from '@storybook/react-vite';

import { Delete24Icon, Edit24Icon } from '@/shared/icons';

import { BottomSheetActionList } from './BottomSheetActionList';

const meta: Meta<typeof BottomSheetActionList> = {
  title: 'Shared/BottomSheet/BottomSheetActionList',
  component: BottomSheetActionList,
  tags: ['autodocs'],
  args: {
    actions: [
      { label: '코멘트 수정하기', icon: <Edit24Icon />, onClick: () => {} },
      { label: '코멘트 삭제하기', icon: <Delete24Icon />, onClick: () => {} },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof BottomSheetActionList>;

export const Default: Story = {};
