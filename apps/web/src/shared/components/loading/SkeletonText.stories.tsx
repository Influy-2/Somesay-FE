import type { Meta, StoryObj } from '@storybook/react-vite';

import { SkeletonText } from './SkeletonText';

const TYPO_OPTIONS = [
  'headline1',
  'headline2',
  'headline3',
  'headline4',
  'subhead-b',
  'subhead-sb',
  'subhead-m',
  'body1-b',
  'body1-sb',
  'body1-m',
  'body2-b',
  'body2-sb',
  'body2-m',
  'caption1-b',
  'caption1-sb',
  'caption1-m',
  'caption2-m',
] as const;

const meta: Meta<typeof SkeletonText> = {
  title: 'Shared/Loading/SkeletonText',
  component: SkeletonText,
  tags: ['autodocs'],
  args: {
    typo: 'body1-m',
    lines: 1,
  },
  argTypes: {
    typo: { control: 'select', options: TYPO_OPTIONS },
  },
};

export default meta;
type Story = StoryObj<typeof SkeletonText>;

export const Default: Story = {};

/** 마지막 줄만 60% (가이드 6-2) */
export const MultiLine: Story = {
  args: { typo: 'body2-m', lines: 3 },
};

/** 브랜드명·가격처럼 짧은 텍스트는 Figma 바 너비를 준다 */
export const ShortText: Story = {
  args: { typo: 'caption1-m', className: 'w-12' },
};

/** 별점·리뷰 수·아바타가 섞인 줄은 바 하나, 높이 14px (가이드 6-3) */
export const MetaRow: Story = {
  args: { typo: 'body1-sb', kind: 'metaRow', className: 'w-28' },
};

/** 실제 텍스트 옆에 두고 줄 높이·세로 위치가 맞는지 확인한다 */
export const ComparedWithText: Story = {
  render: function Render() {
    return (
      <ul className="flex flex-col gap-3">
        {TYPO_OPTIONS.map((typo) => (
          <li key={typo} className="grid grid-cols-2 items-start gap-4">
            <span className={typo}>섬세 {typo}</span>
            <SkeletonText typo={typo} />
          </li>
        ))}
      </ul>
    );
  },
};
