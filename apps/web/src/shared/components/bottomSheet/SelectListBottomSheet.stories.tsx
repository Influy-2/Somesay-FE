import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { SelectListBottomSheet } from './SelectListBottomSheet';

// 피그마 기본 선택지. 담은순은 서버 정렬 값이 아직 없어 스토리에서만 쓴다
const SORT_OPTIONS = [
  { value: 'wish', label: '담은순' },
  { value: 'rating', label: '평점순' },
  { value: 'review', label: '리뷰 많은 순' },
  { value: 'price', label: '가격 낮은 순' },
];

const meta: Meta<typeof SelectListBottomSheet> = {
  title: 'Shared/BottomSheet/SelectListBottomSheet',
  component: SelectListBottomSheet,
  tags: ['autodocs'],
  parameters: {
    docs: {
      story: {
        inline: false,
        height: '500px',
      },
    },
  },
  args: {
    isOpen: true,
    onClose: () => {},
    ariaLabel: '정렬 선택',
    options: SORT_OPTIONS,
    selectedValue: 'wish',
    onSelect: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof SelectListBottomSheet>;

export const Default: Story = {};

export const Interactive: Story = {
  render: function Render(args) {
    const [selectedValue, setSelectedValue] = useState(args.selectedValue);

    return (
      <SelectListBottomSheet
        {...args}
        selectedValue={selectedValue}
        onSelect={setSelectedValue}
      />
    );
  },
};
