import type { Meta, StoryObj } from '@storybook/react-vite';

import { FilterChip } from './FilterChip';

const meta: Meta<typeof FilterChip> = {
  title: 'Shared/Filter/FilterChip',
  component: FilterChip,
  tags: ['autodocs'],
  args: {
    label: '코 피지',
    isSelected: false,
    disabled: false,
    onClick: () => {},
  },
  argTypes: {
    label: { control: 'text' },
    isSelected: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof FilterChip>;

export const Default: Story = {};

export const Selected: Story = {
  args: {
    isSelected: true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};
