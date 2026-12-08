import type { Meta, StoryObj } from '@storybook/react-vite';

import { StarScore } from './StarScore';

const meta: Meta<typeof StarScore> = {
  title: 'Shared/Rating/StarScore',
  component: StarScore,
  tags: ['autodocs'],
  args: { rating: 4.5 },
  argTypes: {
    rating: {
      control: { type: 'number', min: 0, max: 5, step: 0.1 },
    },
  },
};

export default meta;
type Story = StoryObj<typeof StarScore>;

export const Default: Story = {};

// 소수점 둘째 자리 이하는 한 자리로 반올림해 보여 준다
export const Rounded: Story = {
  args: { rating: 4.26 },
};

export const Integer: Story = {
  args: { rating: 5 },
};

// 브랜드 홈 히어로처럼 어두운 이미지 위에 작은 글자로 그릴 때
export const SmallOnDark: Story = {
  args: { size: 'sm', theme: 'dark' },
  decorators: [
    (Story) => (
      <div className="bg-black p-4">
        <Story />
      </div>
    ),
  ],
};
