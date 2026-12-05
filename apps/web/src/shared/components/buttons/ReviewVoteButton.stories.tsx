import type { Meta, StoryObj } from '@storybook/react-vite';

import { ReviewVoteButton } from './ReviewVoteButton';

const meta: Meta<typeof ReviewVoteButton> = {
  title: 'Shared/Buttons/ReviewVoteButton',
  component: ReviewVoteButton,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['agree', 'disagree'] },
    isActive: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    type: 'agree',
    isActive: false,
    onClick: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof ReviewVoteButton>;

export const Agree: Story = {};

export const Disagree: Story = {
  args: { type: 'disagree' },
};

export const Active: Story = {
  args: { isActive: true, disabled: true },
};
