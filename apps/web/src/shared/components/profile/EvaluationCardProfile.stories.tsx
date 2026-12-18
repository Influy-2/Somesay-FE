import type { Meta, StoryObj } from '@storybook/react-vite';

import { AGE_TYPES } from '@somesay/shared';

import mockProfile from '@/assets/mock_profile_img.svg';

import { EvaluationCardProfile } from './EvaluationCardProfile';

const meta: Meta<typeof EvaluationCardProfile> = {
  title: 'Shared/Profile/EvaluationCardProfile',
  component: EvaluationCardProfile,
  tags: ['autodocs'],
  argTypes: {
    evaluated: { control: 'boolean' },
    creatorAge: { control: 'select', options: AGE_TYPES },
  },
  args: {
    evaluated: true,
    creatorName: '디렉터파이',
    creatorProfileImgUrl: mockProfile,
    creatorSubscriberNum: 300000,
    creatorRanking: 1,
    creatorAge: 'TWENTIES',
    creatorSkinTypes: [
      { skinTypeId: 1, skinTypeName: '건성' },
      { skinTypeId: 4, skinTypeName: '중성' },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof EvaluationCardProfile>;

/** 피그마 evaluated=True */
export const Evaluated: Story = {};

export const EvaluatedWithYouTubeLink: Story = {
  args: { creatorYoutubeLink: 'https://www.youtube.com' },
};

/** 30위 밖이면 순위 문구를 숨긴다 */
export const EvaluatedNoRank: Story = {
  args: { creatorRanking: 31 },
};

/** 피그마 evaluated=False — 크리에이터 정보 없이 '익명의 크리에이터'만 보인다 */
export const NotEvaluated: Story = {
  render: () => <EvaluationCardProfile evaluated={false} />,
};
