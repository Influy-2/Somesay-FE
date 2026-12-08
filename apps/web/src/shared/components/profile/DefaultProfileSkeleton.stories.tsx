import type { Meta, StoryObj } from '@storybook/react-vite';

import { DefaultProfileSkeleton } from './DefaultProfileSkeleton';

const meta: Meta<typeof DefaultProfileSkeleton> = {
  title: 'Shared/Profile/DefaultProfileSkeleton',
  component: DefaultProfileSkeleton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof DefaultProfileSkeleton>;

export const Default: Story = {};
