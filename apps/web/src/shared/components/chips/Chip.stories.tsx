import type { Meta, StoryObj } from '@storybook/react-vite';

import { Chip } from './Chip';

const meta: Meta<typeof Chip> = {
  title: 'Shared/Chips/Chip',
  component: Chip,
  tags: ['autodocs'],
  args: {
    label: '20대',
    size: 'medium',
    highlighted: false,
  },
  argTypes: {
    label: { control: 'text' },
    size: {
      control: 'radio',
      options: ['large', 'medium'],
    },
    highlighted: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Chip>;

export const Medium: Story = {};

export const MediumHighlighted: Story = {
  args: {
    highlighted: true,
  },
};

export const Large: Story = {
  args: {
    size: 'large',
  },
};

export const LargeHighlighted: Story = {
  args: {
    size: 'large',
    highlighted: true,
  },
};
