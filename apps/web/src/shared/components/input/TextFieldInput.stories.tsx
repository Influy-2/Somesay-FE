import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { TextFieldInput } from './TextFieldInput';

const meta: Meta<typeof TextFieldInput> = {
  title: 'Shared/Input/TextFieldInput',
  component: TextFieldInput,
  tags: ['autodocs'],
  args: {
    maxLength: 200,
    placeholder: '이 리뷰에 대한 의견을 남겨주세요',
  },
};

export default meta;
type Story = StoryObj<typeof TextFieldInput>;

/** 피그마 Input/TextField Default · Filled */
export const Default: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('');

    return (
      <TextFieldInput
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    );
  },
};

/** 피그마 Input/TextField Error — 현재 글자 수가 빨갛다 */
export const Error: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('작성중작성중');

    return (
      <TextFieldInput
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        errorMessage="20자 이상 작성해 주세요."
        isCountError
      />
    );
  },
};
