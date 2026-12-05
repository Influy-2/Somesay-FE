import type { Meta, StoryObj } from '@storybook/react-vite';

import { FilterResetButton } from './FilterResetButton';

const meta: Meta<typeof FilterResetButton> = {
  title: 'Shared/Buttons/FilterResetButton',
  component: FilterResetButton,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    onClick: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof FilterResetButton>;

export const Default: Story = {};

/** 선택값이 없을 때 */
export const Off: Story = {
  args: { disabled: true },
};
