import type { Meta, StoryObj } from '@storybook/react-vite';

import { Snackbar } from './Snackbar';

const meta: Meta<typeof Snackbar> = {
  title: 'Shared/Snackbar/Snackbar',
  component: Snackbar,
  tags: ['autodocs'],
  argTypes: {
    message: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Snackbar>;

export const Default: Story = {
  args: {
    message: '건성 피부타입의 리뷰만 보여드릴게요.',
    onClose: () => {},
  },
};

/** 피그마 '이동유도' — 오른쪽 밑줄 링크 */
export const WithAction: Story = {
  args: {
    message: '피부타입을 아직 등록하지 않았어요.',
    action: { label: '등록하러가기', onClick: () => {} },
    onClose: () => {},
  },
};

/** 두 줄 문구 — 링크가 마지막 줄에 맞춰진다 */
export const TwoLinesWithAction: Story = {
  args: {
    message: '평가 완료! 더 정확한\n상품 여론이 만들어지고 있어요.',
    action: { label: '내 평가 내역 보러가기', onClick: () => {} },
    onClose: () => {},
  },
};

export const WithBottomBar: Story = {
  args: {
    message: '건성 피부타입의 리뷰만 보여드릴게요.',
    placement: 'bottomBar',
    onClose: () => {},
  },
};
