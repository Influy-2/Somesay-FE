import type { Meta, StoryObj } from '@storybook/react-vite';

import { Tooltip } from './Tooltip';

const meta: Meta<typeof Tooltip> = {
  title: 'Shared/Tooltip/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'radio',
      options: ['default', 'withClose'],
    },
    arrow: {
      control: 'radio',
      options: ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'],
    },
  },
  // 꼬리가 상자 밖으로 나오므로 위아래 여백을 둔다
  decorators: [
    (Story) => (
      <div className="relative h-20">
        <Story />
      </div>
    ),
  ],
  args: {
    isVisible: true,
    className: 'top-4 left-4',
  },
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

/** 피그마 Tooltip/Default (TopLeft) */
export const Default: Story = {
  args: {
    label: '크리에이터 이름',
    variant: 'default',
    arrow: 'topLeft',
  },
};

/** 피그마 Tooltip/WithClose (BottomLeft) */
export const WithClose: Story = {
  args: {
    label: '리뷰를 많이 평가할 수록 추천이 정확해져요!',
    variant: 'withClose',
    arrow: 'bottomLeft',
    onClose: () => {},
  },
};

export const WithCloseBottomRight: Story = {
  args: {
    ...WithClose.args,
    arrow: 'bottomRight',
  },
};

export const WithCloseTopLeft: Story = {
  args: {
    ...WithClose.args,
    arrow: 'topLeft',
  },
};

export const WithCloseTopRight: Story = {
  args: {
    ...WithClose.args,
    arrow: 'topRight',
  },
};

/** 두 줄 문구 */
export const TwoLines: Story = {
  args: {
    label: '프로필을 누르면 크리에이터의\n이름을 확인할 수 있어요.',
    variant: 'withClose',
    arrow: 'bottomLeft',
    onClose: () => {},
  },
};
