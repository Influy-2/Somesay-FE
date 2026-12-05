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
