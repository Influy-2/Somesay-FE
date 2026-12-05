import type { Meta, StoryObj } from '@storybook/react-vite';

import { AGE_TYPES } from '@somesay/shared';

import { CreatorRankingProfile } from './CreatorRankingProfile';

const meta: Meta<typeof CreatorRankingProfile> = {
  title: 'Shared/Profile/CreatorRankingProfile',
  component: CreatorRankingProfile,
  tags: ['autodocs'],
  argTypes: {
    rankChangeDiff: { control: 'select', options: ['up', 'down', 'same'] },
    creatorAge: { control: 'select', options: AGE_TYPES },
  },
  args: {
    creatorRanking: 2,
    rankChange: 1,
    rankChangeDiff: 'up',
    creatorId: 1,
    creatorName: '김점례',
    creatorProfileImgUrl: 'https://placehold.co/100',
    creatorYoutubeLink: 'https://www.youtube.com',
    creatorSubscriberNum: 300000,
    creatorTrustScore: 90,
    creatorAge: 'TWENTIES',
    creatorSkinTypes: [
      { skinTypeId: 1, skinTypeName: '건성' },
      { skinTypeId: 6, skinTypeName: '민감성' },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof CreatorRankingProfile>;

/** 피그마 Profile/CreatorRanking (Up) */
export const Up: Story = {};

/** 피그마 Profile/CreatorRanking (Down) */
export const Down: Story = {
  args: { rankChangeDiff: 'down', rankChange: 3 },
};

/** 피그마 Profile/CreatorRanking (NoChange) */
export const NoChange: Story = {
  args: { rankChangeDiff: 'same', rankChange: 0 },
};

/** 피그마에 없는 상태: 홈에서 내 조건(20대·건성)과 같은 칩만 강조 */
export const MyConditionHighlighted: Story = {
  args: {
    isMyAge: (age) => age === 'TWENTIES',
    isMySkinTypeId: (id) => id === 1,
  },
};
