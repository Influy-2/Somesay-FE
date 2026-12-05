import type { Meta, StoryObj } from '@storybook/react-vite';

import { CTAButton } from './CTAButton';

const meta: Meta<typeof CTAButton> = {
  title: 'Shared/Buttons/CTAButton',
  component: CTAButton,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    isLoading: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof CTAButton>;

export const Default: Story = {
  args: {
    label: '샘플 텍스트',
    onClick: () => {},
  },
};

export const Disabled: Story = {
  args: { ...Default.args, disabled: true },
};

/** 처리 중 — 검정 유지 + 흰 스피너 (가이드 7) */
export const Loading: Story = {
  args: { ...Default.args, isLoading: true },
};
