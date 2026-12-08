import type { Meta, StoryObj } from '@storybook/react-vite';

import { AgreementTag } from './AgreementTag';

const meta: Meta<typeof AgreementTag> = {
  title: 'Shared/Chips/AgreementTag',
  component: AgreementTag,
  tags: ['autodocs'],
  args: {
    type: 'agree',
  },
  argTypes: {
    type: {
      control: 'radio',
      options: ['agree', 'disagree'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof AgreementTag>;

export const Agree: Story = {};

export const Disagree: Story = {
  args: {
    type: 'disagree',
  },
};
