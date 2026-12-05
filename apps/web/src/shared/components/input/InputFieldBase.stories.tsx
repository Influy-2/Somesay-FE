import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { InputFieldBase } from './InputFieldBase';

const meta: Meta<typeof InputFieldBase> = {
  title: 'Shared/Input/InputFieldBase',
  component: InputFieldBase,
  tags: ['autodocs'],
  args: {
    placeholder: '이메일을 입력해 주세요',
  },
};

export default meta;
type Story = StoryObj<typeof InputFieldBase>;

export const Default: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('');

    return (
      <InputFieldBase
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    );
  },
};

/** 안내 문구 (회색) */
export const WithHelperText: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('somesay@naver.com');

    return (
      <InputFieldBase
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        helperText="유효한 이메일 주소입니다."
      />
    );
  },
};

/** 오류 — 빨간 테두리와 문구 */
export const Error: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('somesay');

    return (
      <InputFieldBase
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        errorMessage="유효한 이메일 주소를 입력해 주세요."
      />
    );
  },
};
