import type { Meta, StoryObj } from '@storybook/react-vite';
import { VoteResultButton } from './VoteResultButton';

const meta: Meta<typeof VoteResultButton> = {
  title: 'Shared/Buttons/VoteResultButton',
  component: VoteResultButton,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'radio',
      options: ['agree', 'disagree'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof VoteResultButton>;

export const Agree: Story = {
  args: {
    type: 'agree',
    creatorName: '김크리스탈',
  },
};

export const Disagree: Story = {
  args: {
    type: 'disagree',
    creatorName: '김크리스탈',
  },
};
