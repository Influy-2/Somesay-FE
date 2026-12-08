import type { Meta, StoryObj } from '@storybook/react-vite';

import mockProductImg from '@/assets/mock_product_img.png';

import { ReviewItem } from './ReviewItem';

const meta: Meta<typeof ReviewItem> = {
  title: 'Shared/Product/ReviewItem',
  component: ReviewItem,
  tags: ['autodocs'],
  args: {
    product: {
      productId: 1,
      brandName: '이니스프리',
      productName: '그린티 씨드 세럼 80ml',
      productImgUrl: mockProductImg,
      productPrice: 35000,
    },
  },
};

export default meta;
type Story = StoryObj<typeof ReviewItem>;

export const Default: Story = {};

// 긴 상품명 — 말줄임 확인
export const LongProductName: Story = {
  args: {
    product: {
      ...meta.args!.product!,
      productName:
        '설화수 자음 생크림 진설 에센스 집중 보습 안티에이징 세럼 60ml 리미티드 에디션',
    },
  },
};

// 고가 상품 — 가격 포맷 확인
export const HighPrice: Story = {
  args: {
    product: {
      ...meta.args!.product!,
      brandName: '설화수',
      productName: '자음 생크림 진설',
      productPrice: 289000,
    },
  },
};
