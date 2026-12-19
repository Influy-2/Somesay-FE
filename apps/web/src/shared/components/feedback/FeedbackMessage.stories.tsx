import type { Meta, StoryObj } from '@storybook/react-vite';

import { FeedbackMessage } from './FeedbackMessage';

const meta: Meta<typeof FeedbackMessage> = {
  title: 'Shared/Feedback/FeedbackMessage',
  component: FeedbackMessage,
  tags: ['autodocs'],
  args: {
    message: '상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.',
    isError: true,
    className: 'py-16',
  },
};

export default meta;
type Story = StoryObj<typeof FeedbackMessage>;

// 버튼은 onAction 이 있을 때만 그려져 스토리마다 넣는다
export const Default: Story = { args: { onAction: () => {} } };

export const MessageOnly: Story = {
  args: {
    message: '해당 카테고리의 상품 랭킹이 없어요.',
    isError: false,
  },
};

export const CustomAction: Story = {
  args: {
    message: '상품 정보를 찾을 수 없어요.',
    actionLabel: '상품으로 돌아가기',
    onAction: () => {},
  },
};

export const OnDark: Story = {
  args: {
    message: '키워드를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.',
    tone: 'onDark',
    onAction: () => {},
  },
  decorators: [
    (Story) => (
      <div className="bg-grey09">
        <Story />
      </div>
    ),
  ],
};
