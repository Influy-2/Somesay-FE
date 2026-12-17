import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { KeywordSelectChip } from './KeywordSelectChip';

const meta: Meta<typeof KeywordSelectChip> = {
  title: 'Shared/Chips/KeywordSelectChip',
  component: KeywordSelectChip,
  tags: ['autodocs'],
  // 어두운 배경 위에서만 쓰는 칩이라 배경을 깐다
  decorators: [
    (Story) => (
      <div className="bg-grey09 p-4">
        <Story />
      </div>
    ),
  ],
  args: {
    label: '촉촉한 제형',
    type: 'good',
    isSelected: false,
  },
  argTypes: {
    type: { control: 'radio', options: ['good', 'bad'] },
  },
};

export default meta;
type Story = StoryObj<typeof KeywordSelectChip>;

export const Default: Story = {};

export const SelectedGood: Story = { args: { isSelected: true } };

export const SelectedBad: Story = {
  args: { label: '다크닝 있음', type: 'bad', isSelected: true },
};

export const Toggle: Story = {
  render: function Render(args) {
    const [isSelected, setIsSelected] = useState(false);
    return (
      <KeywordSelectChip
        {...args}
        isSelected={isSelected}
        onToggle={() => setIsSelected((prev) => !prev)}
      />
    );
  },
};
