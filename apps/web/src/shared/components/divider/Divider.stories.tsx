import type { Meta, StoryObj } from '@storybook/react-vite';

import { Divider } from './Divider';

const meta: Meta<typeof Divider> = {
  title: 'Shared/Divider/Divider',
  component: Divider,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Divider>;

/** 피그마 Divider/Big */
export const Default: Story = {};

/** 피그마 Divider/Variant2 — 1px 선 */
export const Thin: Story = { args: { variant: 'thin' } };
