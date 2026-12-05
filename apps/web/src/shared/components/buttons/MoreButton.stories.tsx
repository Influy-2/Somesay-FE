import type { Meta, StoryObj } from '@storybook/react-vite';

import { MoreButton } from './MoreButton';

const meta: Meta<typeof MoreButton> = {
  title: 'Shared/Buttons/MoreButton',
  component: MoreButton,
  tags: ['autodocs'],
  argTypes: {
    to: { control: 'text' },
    text: { control: 'text' },
    icon: { control: 'radio', options: ['none', 'arrowRight', 'arrowDown'] },
    variant: { control: 'radio', options: ['stroke', 'fill'] },
  },
  args: {
    to: '/ranking',
    text: '랭킹 더보기',
  },
};

export default meta;
type Story = StoryObj<typeof MoreButton>;

export const Default: Story = {};

export const ArrowRight: Story = {
  args: { icon: 'arrowRight' },
};

export const ArrowDown: Story = {
  args: { icon: 'arrowDown' },
};

export const Fill: Story = {
  args: { variant: 'fill' },
};

export const FillArrowRight: Story = {
  args: { variant: 'fill', icon: 'arrowRight' },
};

export const FillArrowDown: Story = {
  args: { variant: 'fill', icon: 'arrowDown' },
};
