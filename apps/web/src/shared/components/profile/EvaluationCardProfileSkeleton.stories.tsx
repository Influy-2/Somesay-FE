import type { Meta, StoryObj } from '@storybook/react-vite';

import { EvaluationCardProfileSkeleton } from './EvaluationCardProfileSkeleton';

const meta: Meta<typeof EvaluationCardProfileSkeleton> = {
  title: 'Shared/Profile/EvaluationCardProfileSkeleton',
  component: EvaluationCardProfileSkeleton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof EvaluationCardProfileSkeleton>;

export const Default: Story = {};
