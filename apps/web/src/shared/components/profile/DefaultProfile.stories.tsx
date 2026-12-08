import type { Meta, StoryObj } from '@storybook/react-vite';

import { AGE_TYPES } from '@somesay/shared';

import { DefaultProfile } from './DefaultProfile';

const meta: Meta<typeof DefaultProfile> = {
  title: 'Shared/Profile/DefaultProfile',
  component: DefaultProfile,
  tags: ['autodocs'],
  argTypes: {
    creatorAge: { control: 'select', options: AGE_TYPES },
  },
  args: {
    creatorId: 1,
    creatorName: '김점례',
    creatorProfileImgUrl: 'https://placehold.co/100',
    creatorSubscriberNum: 300000,
    creatorTrustScore: 100,
    creatorRanking: 1,
    creatorAge: 'TWENTIES',
    creatorSkinTypes: [{ skinTypeId: 1, skinTypeName: '건성' }],
    highlightedLabels: ['20대'],
  },
};

export default meta;
type Story = StoryObj<typeof DefaultProfile>;

/** 피그마 Profile/Default (TrustScore) — 채널 링크가 없는 응답 */
export const Default: Story = {};

export const WithYouTubeLink: Story = {
  args: { creatorYoutubeLink: 'https://www.youtube.com' },
};

/** 10위 밖이면 순위는 숨기고 점수만 */
export const WithoutVisibleTrustRank: Story = {
  args: { creatorRanking: 11 },
};

/** 피그마에 없는 상태 — 신뢰도가 없는 응답(펼친 리뷰 카드 등) */
export const WithoutTrust: Story = {
  args: { creatorTrustScore: undefined, creatorRanking: undefined },
};

// 서버가 연령을 내려주지 않는 크리에이터가 있어 폴백 문구를 스토리로 남깁니다.
export const WithoutAge: Story = {
  args: { creatorAge: null },
};
