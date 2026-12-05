import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { BottomSheetSelectList } from './BottomSheetSelectList';

const SORT_OPTIONS = [
  { value: 'wish', label: '담은순' },
  { value: 'rating', label: '평점순' },
  { value: 'review', label: '리뷰 많은 순' },
  { value: 'price', label: '가격 낮은 순' },
];

const meta: Meta<typeof BottomSheetSelectList> = {
  title: 'Shared/BottomSheet/BottomSheetSelectList',
  component: BottomSheetSelectList,
  tags: ['autodocs'],
  args: {
    options: SORT_OPTIONS,
    selectedValue: 'wish',
    onSelect: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof BottomSheetSelectList>;

export const Default: Story = {};

export const Interactive: Story = {
  render: function Render(args) {
    const [selectedValue, setSelectedValue] = useState(args.selectedValue);

    return (
      <BottomSheetSelectList
        {...args}
        selectedValue={selectedValue}
        onSelect={setSelectedValue}
      />
    );
  },
};
