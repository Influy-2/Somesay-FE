import type { Meta, StoryObj } from '@storybook/react-vite';

import { AGE_TYPES } from '@somesay/shared';
import mockProfile from '@/assets/mock_profile_img.svg';

import { CreatorRankedProfile } from './CreatorRankedProfile';

const meta: Meta<typeof CreatorRankedProfile> = {
  title: 'Shared/Profile/CreatorRankedProfile',
  component: CreatorRankedProfile,
  tags: ['autodocs'],
  argTypes: {
    creatorAge: { control: 'select', options: AGE_TYPES },
  },
  args: {
    creatorId: 1,
    creatorName: '글로우픽',
    creatorProfileImgUrl: mockProfile,
    creatorSubscriberNum: 124000,
    creatorTrustScore: 92,
    creatorRanking: 1,
    creatorAge: 'TWENTIES',
    creatorSkinTypes: [
      { skinTypeId: 1, skinTypeName: '건성' },
      { skinTypeId: 6, skinTypeName: '민감성' },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof CreatorRankedProfile>;

/** 피그마 Profile/CreatorRanked */
export const Default: Story = {};

export const TwoDigitRank: Story = {
  args: { creatorRanking: 24 },
};

/** 30위 밖이면 순위 숫자를 숨긴다 */
export const OutOfRank: Story = {
  args: { creatorRanking: 31 },
};
