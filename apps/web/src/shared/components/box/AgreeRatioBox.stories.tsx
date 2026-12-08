import type { Meta, StoryObj } from '@storybook/react-vite';

import { AgreeRatioBox } from './AgreeRatioBox';

const meta: Meta<typeof AgreeRatioBox> = {
  title: 'Shared/Box/AgreeRatioBox',
  component: AgreeRatioBox,
  tags: ['autodocs'],
  args: { reviewAgreeRatio: 93 },
  // 홈 공감 리뷰에서 SkinTypeBox와 나란히 놓일 때의 폭(약 175px)으로 봅니다.
  decorators: [
    (Story) => (
      <div className="w-44">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AgreeRatioBox>;

export const Default: Story = {};
