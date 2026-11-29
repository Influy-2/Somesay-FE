import type { Meta, StoryObj } from '@storybook/react-vite';

import { Skeleton } from './Skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'Shared/Loading/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  args: {
    className: 'h-50 w-full',
    tone: 'default',
  },
  argTypes: {
    tone: { control: 'select', options: ['default', 'card', 'onImage'] },
  },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {};

/** 블루 계열 배경 카드 안 (가이드 6-8) */
export const Card: Story = {
  args: { tone: 'card', className: 'h-20 w-full' },
  decorators: [
    (Story) => (
      <div className="bg-primary-100 rounded-xl p-4">
        <Story />
      </div>
    ),
  ],
};

/** 이미지 스켈레톤 위에 겹친 프로필·이름 (가이드 6-6) */
export const OnImage: Story = {
  render: function Render() {
    return (
      <div className="relative">
        <Skeleton className="h-50 w-full rounded-none" />
        <div className="absolute bottom-4 left-4 flex items-center gap-3">
          <Skeleton tone="onImage" className="size-14 rounded-full" />
          <div className="flex flex-col gap-2">
            <Skeleton tone="onImage" className="h-4.5 w-12" />
            <Skeleton tone="onImage" className="h-3.5 w-44" />
          </div>
        </div>
      </div>
    );
  },
};

/** 칩은 같은 크기·Radius 상자 하나로 (가이드 6-4) */
export const Chips: Story = {
  render: function Render() {
    return (
      <ul className="flex gap-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <li key={`chip-skeleton-story-${index}`}>
            <Skeleton className="h-8 w-16 rounded-full" />
          </li>
        ))}
      </ul>
    );
  },
};

/** 별점·리뷰 수처럼 섞인 메타 줄은 바 하나로 (가이드 6-3) */
export const MetaRow: Story = {
  args: { className: 'h-3.5 w-24' },
};
