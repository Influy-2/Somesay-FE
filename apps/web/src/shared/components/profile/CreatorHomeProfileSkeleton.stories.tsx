import type { Meta, StoryObj } from '@storybook/react-vite';

import { CreatorHomeProfileSkeleton } from './CreatorHomeProfileSkeleton';

const meta: Meta<typeof CreatorHomeProfileSkeleton> = {
  title: 'Shared/Profile/CreatorHomeProfileSkeleton',
  component: CreatorHomeProfileSkeleton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CreatorHomeProfileSkeleton>;

export const Default: Story = {};
