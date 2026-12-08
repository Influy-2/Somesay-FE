import type { Meta, StoryObj } from '@storybook/react-vite';

import { ThumbnailProductCard } from './ThumbnailProductCard';

const meta: Meta<typeof ThumbnailProductCard> = {
  title: 'Shared/Product/ThumbnailProductCard',
  component: ThumbnailProductCard,
  tags: ['autodocs'],
  argTypes: {
    brandName: { control: 'text' },
    productName: { control: 'text' },
    price: { control: 'number' },
    rating: { control: 'number' },
    reviewCount: { control: 'number' },
    productImgUrl: { control: 'text' },
    productId: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<typeof ThumbnailProductCard>;

export const Default: Story = {
  args: {
    brandName: '브랜드명',
    productName: '이름',
    price: 10000,
    rating: 4.5,
    reviewCount: 0,
    productImgUrl: 'https://placehold.co/100',
  },
};

export const Linked: Story = {
  args: {
    ...Default.args,
    productId: 1,
  },
};

export const ImageError: Story = {
  args: {
    ...Default.args,
    productImgUrl: '/not-found-product-image.png',
  },
};

// 브랜드명이 없으면 브랜드 줄 없이 상품명만 보입니다
export const SingleLineTitle: Story = {
  args: {
    productName: '캐롯 카로팅 카밍 워터 패드 50p',
    price: 10000,
    rating: 4.9,
    reviewCount: 1123,
    productImgUrl: 'https://placehold.co/100',
  },
};
