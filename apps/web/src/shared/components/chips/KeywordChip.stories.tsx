import type { Meta, StoryObj } from '@storybook/react-vite';

import { KeywordChip } from './KeywordChip';

const meta: Meta<typeof KeywordChip> = {
  title: 'Shared/Chips/KeywordChip',
  component: KeywordChip,
  tags: ['autodocs'],
  args: { label: '촉촉한 제형', type: 'good' },
  argTypes: { type: { control: 'radio', options: ['good', 'bad'] } },
};

export default meta;
type Story = StoryObj<typeof KeywordChip>;

export const Good: Story = {};

export const Bad: Story = { args: { label: '속건조 있음', type: 'bad' } };
