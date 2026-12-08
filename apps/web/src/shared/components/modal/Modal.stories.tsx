import type { Meta, StoryObj } from '@storybook/react-vite';

import { Modal } from './Modal';

const meta: Meta<typeof Modal> = {
  title: 'Shared/Modal/Modal',
  component: Modal,
  tags: ['autodocs'],
  argTypes: {
    isOpen: { control: 'boolean' },
    title: { control: 'text' },
    description: { control: 'text' },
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
    title: '리뷰 평가를 종료하시겠습니까?',
    description:
      '3개 이상의 리뷰를 평가해 주셔야 반영돼요.\n지금까지 평가한 내용들은 저장되지 않습니다.',
    leftButton: { label: '이어서 평가', onClick: () => {} },
    rightButton: { label: '종료', onClick: () => {} },
  },
};

/** 피그마 showDescription 끔 — 제목만 */
export const TitleOnly: Story = {
  args: {
    ...Default.args,
    title: '해당 제품을\n삭제하시겠습니까?',
    description: undefined,
    leftButton: { label: '취소', onClick: () => {} },
    rightButton: { label: '삭제', onClick: () => {} },
  },
};

/** 확인 처리 중 — 버튼 안 스피너 + 비활성화 (가이드 7) */
export const Loading: Story = {
  args: {
    ...Default.args,
    leftButton: { label: '이어서 평가', onClick: () => {}, disabled: true },
    rightButton: { label: '종료', onClick: () => {}, isLoading: true },
  },
};
