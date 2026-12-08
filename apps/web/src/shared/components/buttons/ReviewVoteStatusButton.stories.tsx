import type { Meta, StoryObj } from '@storybook/react-vite';

import { ReviewVoteStatusButton } from './ReviewVoteStatusButton';

const meta: Meta<typeof ReviewVoteStatusButton> = {
  title: 'Shared/Buttons/ReviewVoteStatusButton',
  component: ReviewVoteStatusButton,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'radio', options: ['agree', 'disagree'] },
    count: { control: 'number' },
  },
  args: {
    type: 'agree',
    count: 31243,
  },
};

export default meta;
type Story = StoryObj<typeof ReviewVoteStatusButton>;

export const Agree: Story = {};

export const Disagree: Story = {
  args: { type: 'disagree' },
};
