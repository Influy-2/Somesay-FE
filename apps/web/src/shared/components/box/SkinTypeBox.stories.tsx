import type { Meta, StoryObj } from '@storybook/react-vite';

import { SkinTypeBox } from './SkinTypeBox';

const meta: Meta<typeof SkinTypeBox> = {
  title: 'Shared/Box/SkinTypeBox',
  component: SkinTypeBox,
  tags: ['autodocs'],
  args: {
    reviewMostAgreedSkinTypes: [{ skinTypeId: 1, skinTypeName: '건성' }],
  },
  // 홈 공감 리뷰에서 AgreeRatioBox와 나란히 놓일 때의 폭(약 175px)으로 봅니다.
  decorators: [
    (Story) => (
      <div className="w-44">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SkinTypeBox>;

export const Default: Story = {};

/** 피부타입이 여러 개면 줄이 늘어납니다. 고정 높이가 없어 넘치지 않습니다. */
export const MultipleSkinTypes: Story = {
  args: {
    reviewMostAgreedSkinTypes: [
      { skinTypeId: 1, skinTypeName: '건성' },
      { skinTypeId: 2, skinTypeName: '지성' },
      { skinTypeId: 3, skinTypeName: '복합성' },
    ],
  },
};
