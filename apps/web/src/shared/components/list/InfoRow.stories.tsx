import type { Meta, StoryObj } from '@storybook/react-vite';

import { InfoRow } from './InfoRow';

const meta: Meta<typeof InfoRow> = {
  title: 'Shared/List/InfoRow',
  component: InfoRow,
  tags: ['autodocs'],
  args: {
    label: '리뷰 관리',
  },
};

export default meta;
type Story = StoryObj<typeof InfoRow>;

/** 피그마 List/MenuItem — 페이지 이동 */
export const Default: Story = {
  args: { to: '#' },
};

/** 피그마 List/MenuItem WithValue */
export const WithValue: Story = {
  args: { label: '닉네임', value: '썸세이', to: '#' },
};

/** 버튼 동작 (로그아웃 등) */
export const WithClick: Story = {
  args: { label: '로그아웃', onClick: () => {} },
};

/** 피그마에 없는 상태 — 이동할 곳이 아직 없으면 화살표 없이 라벨만 */
export const WithoutDestination: Story = {
  args: { label: '찜한 상품' },
};
