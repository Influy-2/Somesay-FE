import type { Meta, StoryObj } from '@storybook/react-vite';

import mockProfile1 from '@/assets/mock_profile_img.svg';
import mockProfile2 from '@/assets/mock_profile2_img.png';
import mockProfile3 from '@/assets/mock_profile3_img.png';
import mockProduct from '@/assets/mock_product_img.png';
import { RankingHomeProductCard } from './RankingHomeProductCard';

const meta: Meta<typeof RankingHomeProductCard> = {
  title: 'Shared/Product/RankingHomeProductCard',
  component: RankingHomeProductCard,
  tags: ['autodocs'],
  argTypes: {
    productId: { control: 'number' },
    productImgUrl: { control: 'text' },
    brandName: { control: 'text' },
    productName: { control: 'text' },
    productPrice: { control: 'number' },
    productAvgRating: { control: 'number' },
    productReviewCount: { control: 'number' },
    ranking: { control: 'number' },
    isWished: { control: 'boolean' },
    creatorProfileImgUrls: { control: 'object' },
  },
};

export default meta;
type Story = StoryObj<typeof RankingHomeProductCard>;

export const Default: Story = {
  args: {
    productId: 1,
    productImgUrl: mockProduct,
    brandName: '토리든',
    productName: '다이브인 저분자 히알루론산 세럼',
    productPrice: 24000,
    productAvgRating: 4.9,
    productReviewCount: 43,
    ranking: 1,
    isWished: false,
    onHeartToggle: () => {},
    creatorProfileImgUrls: [mockProfile1, mockProfile2, mockProfile3],
  },
};
