import type { Meta, StoryObj } from '@storybook/react-vite';
import { MyEvaluationHorizontalProductCard } from './MyEvaluationHorizontalProductCard';

const meta: Meta<typeof MyEvaluationHorizontalProductCard> = {
  title: 'Shared/Product/MyEvaluationHorizontalProductCard',
  component: MyEvaluationHorizontalProductCard,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof MyEvaluationHorizontalProductCard>;

export const Default: Story = {
  args: {
    productId: 1,
    productImgUrl: '',
    productName: '아토베리어 365 크림아토베리어 365크림',
    brandName: '에스트라',
    reviewCount: 3,
  },
};
