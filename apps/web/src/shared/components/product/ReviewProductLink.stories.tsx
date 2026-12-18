import type { Meta, StoryObj } from '@storybook/react-vite';

import mockProduct from '@/assets/mock_product_img.png';

import { ReviewProductLink } from './ReviewProductLink';

const meta: Meta<typeof ReviewProductLink> = {
  title: 'Shared/Product/ReviewProductLink',
  component: ReviewProductLink,
  tags: ['autodocs'],
  // 어두운 배경 위에서만 쓰는 컴포넌트라 배경을 깐다
  decorators: [
    (Story) => (
      <div className="bg-grey09">
        <Story />
      </div>
    ),
  ],
  args: {
    brandName: '토리든',
    productName: '[캐롯] 카로패드카로패드 카로패드카로',
    productImgUrl: mockProduct,
  },
};

export default meta;
type Story = StoryObj<typeof ReviewProductLink>;

export const Default: Story = {};

/** 상품명은 두 줄까지 보이고 넘치면 줄인다 */
export const LongName: Story = {
  args: {
    productName:
      '[1+1 기획] 다이브인 저분자 히알루론산 수딩 크림 100ml 대용량 리필 증정 한정 세트',
  },
};

export const NoImage: Story = { args: { productImgUrl: null } };
