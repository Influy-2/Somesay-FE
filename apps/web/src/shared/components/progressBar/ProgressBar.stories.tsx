import type { Meta, StoryObj } from '@storybook/react-vite';

import { ProgressBar } from './ProgressBar';

const meta: Meta<typeof ProgressBar> = {
  title: 'Shared/ProgressBar/ProgressBar',
  component: ProgressBar,
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 5 } },
  },
  args: {
    label: '진행률',
    value: 50,
  },
};

export default meta;
type Story = StoryObj<typeof ProgressBar>;

/** 피그마 ProgressBar value=50 */
export const Default: Story = {};

export const Empty: Story = {
  args: { value: 0 },
};

export const Full: Story = {
  args: { value: 100 },
};

/** 온보딩 — 피그마 인스턴스가 높이를 4px로 덮어쓴다 */
export const Onboarding: Story = {
  args: {
    label: '회원가입 진행률',
    value: 40,
    valueText: '2/5단계',
    className: 'h-1',
  },
};
