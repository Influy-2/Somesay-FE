import type { Meta, StoryObj } from '@storybook/react-vite';

import { YouTubeChannelButton } from './YouTubeChannelButton';

const meta: Meta<typeof YouTubeChannelButton> = {
  title: 'Shared/Buttons/YouTubeChannelButton',
  component: YouTubeChannelButton,
  tags: ['autodocs'],
  argTypes: {
    subscriberCount: { control: 'text' },
  },
  args: {
    href: 'https://www.youtube.com',
    subscriberCount: '30만',
  },
};

export default meta;
type Story = StoryObj<typeof YouTubeChannelButton>;

export const Default: Story = {};

/** 피그마에 없는 상태 — 채널 링크가 없으면 화살표 없이 구독자 수만 */
export const WithoutLink: Story = {
  args: { href: undefined },
};
