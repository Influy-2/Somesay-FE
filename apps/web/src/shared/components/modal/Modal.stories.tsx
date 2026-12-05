import type { Meta, StoryObj } from '@storybook/react-vite';

import { Modal } from './Modal';

const meta: Meta<typeof Modal> = {
  title: 'Shared/Modal/Modal',
  component: Modal,
  tags: ['autodocs'],
  argTypes: {
    isOpen: { control: 'boolean' },
    title: { control: 'text' },
    description: { control: 'object' },
    leftButton: { control: 'object' },
    rightButton: { control: 'object' },
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  args: {
    isOpen: true,
    onClose: () => {},
    title: '샘플 텍스트',
    description: '내용을 입력하세요',
    leftButton: { label: '취소', onClick: () => {} },
    rightButton: { label: '확인', onClick: () => {} },
  },
};

/** 확인 처리 중 — 버튼 안 스피너 + 비활성화 (가이드 7) */
export const Loading: Story = {
  args: {
    ...Default.args,
    leftButton: { label: '취소', onClick: () => {}, disabled: true },
    rightButton: { label: '확인', onClick: () => {}, isLoading: true },
  },
};
