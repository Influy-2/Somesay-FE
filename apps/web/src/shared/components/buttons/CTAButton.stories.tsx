import type { Meta, StoryObj } from '@storybook/react-vite';

import { CTAButton } from './CTAButton';

const meta: Meta<typeof CTAButton> = {
  title: 'Shared/Buttons/CTAButton',
  component: CTAButton,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    variant: { control: 'radio', options: ['primary', 'secondary'] },
    size: { control: 'radio', options: ['large', 'medium'] },
    disabled: { control: 'boolean' },
    isLoading: { control: 'boolean' },
  },
  args: {
    label: '평가 시작하기',
    onClick: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof CTAButton>;

export const Default: Story = {};

export const Secondary: Story = {
  args: { variant: 'secondary' },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Medium: Story = {
  args: { size: 'medium', label: '버튼' },
};

export const MediumSecondary: Story = {
  args: { size: 'medium', variant: 'secondary', label: '버튼' },
};

/** 처리 중 — 원래 색 유지 + 스피너 (가이드 7) */
export const Loading: Story = {
  args: { isLoading: true },
};
