import { useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import mockProfile from '@/assets/mock_profile_img.svg';
import { validateComment } from '@/shared/schemas';

import { CommentInput } from './CommentInput';

const meta: Meta<typeof CommentInput> = {
  title: 'Shared/Input/CommentInput',
  component: CommentInput,
  tags: ['autodocs'],
  // 프로필 없는 스토리가 있어 사진은 스토리마다 넣는다
  args: {
    value: '',
    error: null,
    maxLength: 200,
    placeholder: '이 리뷰에 대한 의견을 남겨주세요',
    onChange: () => {},
    onSubmit: () => {},
  },
  argTypes: {
    profileImageSrc: { control: 'text' },
    maxLength: { control: 'number' },
    placeholder: { control: 'text' },
    error: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof CommentInput>;

/** 빈 입력창. 포커스하면 Writing 으로 바뀐다 */
export const Default: Story = {
  args: { profileImageSrc: mockProfile },
};

export const WithoutProfile: Story = {};

export const Writing: Story = {
  args: {
    profileImageSrc: mockProfile,
    value:
      '피부가 한결 편안해져서 계속 쓰고 있어요. 저도 붉은기가 많이 가라앉았어요.',
  },
};

/** 쓰는 쪽이 검사해 넘긴 문구를 입력 아래에 보여 준다 (20자 미만 · 링크 · 금칙어) */
export const WithError: Story = {
  args: {
    profileImageSrc: mockProfile,
    value: '1234',
    error: '20자 이상 작성해 주세요.',
  },
};

/** 실제 쓰임새 — 전송하면 검사하고, 에러가 나면 문제가 된 곳 끝으로 커서를 옮긴다 */
export const Interactive: Story = {
  args: { profileImageSrc: mockProfile },
  render: function Render(args) {
    const [value, setValue] = useState('');
    const [error, setError] = useState<string | null>(null);
    const inputRef = useRef<HTMLTextAreaElement | null>(null);

    return (
      <CommentInput
        {...args}
        ref={inputRef}
        value={value}
        error={error}
        onChange={(next) => {
          setValue(next);
          setError(null);
        }}
        onSubmit={() => {
          const result = validateComment(value);
          if (result) {
            setError(result.message);
            inputRef.current?.focus();
            inputRef.current?.setSelectionRange(
              result.caretIndex,
              result.caretIndex
            );
            return;
          }
          setValue('');
        }}
      />
    );
  },
};
