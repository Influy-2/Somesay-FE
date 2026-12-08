import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { NicknameInput } from './NicknameInput';

const meta: Meta<typeof NicknameInput> = {
  title: 'Shared/Input/NicknameInput',
  component: NicknameInput,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NicknameInput>;

/** 피그마 Default */
export const Default: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('');

    return (
      <NicknameInput
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    );
  },
};

/** 피그마 Filled */
export const Filled: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('닉네임123sd');

    return (
      <NicknameInput
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        helperText="사용 가능한 닉네임입니다."
      />
    );
  },
};

/** 피그마 InvalidLength — 길이 오류만 글자 수가 빨갛다 */
export const InvalidLength: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('닉네');

    return (
      <NicknameInput
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        errorMessage="닉네임은 최소 3자, 최대 12자까지 입력할 수 있습니다."
        isCountError
        allowLengthOverflow
      />
    );
  },
};

/** 피그마 InvalidCharacter */
export const InvalidCharacter: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('닉네임123s_');

    return (
      <NicknameInput
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        errorMessage="닉네임은 한글, 영어 소문자, 숫자만 사용할 수 있습니다."
      />
    );
  },
};

/** 피그마 AlreadyTaken */
export const AlreadyTaken: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('닉네임123as');

    return (
      <NicknameInput
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        errorMessage="이미 사용 중인 닉네임입니다."
      />
    );
  },
};
