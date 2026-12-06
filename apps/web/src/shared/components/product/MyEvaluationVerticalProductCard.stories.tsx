import type { Meta, StoryObj } from '@storybook/react-vite';
import { MyEvaluationVerticalProductCard } from './MyEvaluationVerticalProductCard';

const meta: Meta<typeof MyEvaluationVerticalProductCard> = {
  title: 'Shared/Product/MyEvaluationVerticalProductCard',
  component: MyEvaluationVerticalProductCard,
  tags: ['autodocs'],
  argTypes: {
    isSelected: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof MyEvaluationVerticalProductCard>;

export const Selected: Story = {
  args: {
    productId: 1,
    productImgUrl: '',
    productName: '아토베리어 365 크림아토베리어 365크림',
    isSelected: true,
    onClick: () => {},
  },
};

export const Unselected: Story = {
  args: {
    productId: 1,
    productImgUrl: '',
    productName: '아토베리어 365 크림아토베리어 365크림',
    isSelected: false,
    onClick: () => {},
  },
};
