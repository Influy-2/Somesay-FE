import type { Meta, StoryObj } from '@storybook/react-vite';

import mockCreator from '@/assets/mock_creator.png';

import { ProfileImage, type ProfileImageSize } from './ProfileImage';

const SIZES: ProfileImageSize[] = [20, 24, 28, 32, 36, 40, 44, 48, 54, 56, 60];

const meta: Meta<typeof ProfileImage> = {
  title: 'Shared/Profile/ProfileImage',
  component: ProfileImage,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: SIZES },
    seed: { control: 'text' },
    src: { control: 'text' },
  },
  args: {
    src: mockCreator,
    size: 44,
  },
};

export default meta;
type Story = StoryObj<typeof ProfileImage>;

export const Default: Story = {};

export const Placeholder: Story = {
  args: { src: null },
  render: (args) => (
    <div className="flex gap-2">
      {[0, 1, 2].map((seed) => (
        <ProfileImage key={seed} {...args} seed={seed} />
      ))}
    </div>
  ),
};

/** 이미지 로드에 실패하면 placeholder로 대체됩니다. */
export const BrokenImage: Story = {
  args: { src: 'https://invalid.example/broken.png', seed: 1 },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {[mockCreator, null].map((src) => (
        <div key={src ?? 'placeholder'} className="flex items-end gap-2">
          {SIZES.map((size) => (
            <ProfileImage key={size} src={src} size={size} seed={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};
