import type { Meta, StoryObj } from '@storybook/react-vite';

import { CommentCountButton } from './CommentCountButton';

const meta: Meta<typeof CommentCountButton> = {
  title: 'Shared/Buttons/CommentCountButton',
  component: CommentCountButton,
  tags: ['autodocs'],
  argTypes: {
    count: { control: 'number' },
  },
  args: {
    count: 110,
    onClick: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof CommentCountButton>;

export const Default: Story = {};

export const Zero: Story = {
  args: { count: 0 },
};
