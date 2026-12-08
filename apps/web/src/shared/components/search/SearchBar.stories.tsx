import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';

import { SearchBar } from './SearchBar';

const meta: Meta<typeof SearchBar> = {
  title: 'Shared/Search/SearchBar',
  component: SearchBar,
  tags: ['autodocs'],
  args: {
    placeholder: '내돈내산 후기가 궁금한 상품을 검색해보세요',
    value: '',
    onChange: () => {},
    onSubmit: () => {},
    onClear: () => {},
  },
  argTypes: {
    placeholder: { control: 'text' },
    value: { control: 'text' },
  },
  // 입력·지우기·제출로 Default → Typing → Done 흐름을 직접 확인할 수 있도록 value를 제어한다.
  // 검색 아이콘이 사라지는 Done 상태는 검색 후 포커스를 벗어나야 보인다.
  render: function Render(args) {
    const [value, setValue] = useState(args.value);

    return (
      <SearchBar
        {...args}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onClear={() => setValue('')}
      />
    );
  },
};

export default meta;
type Story = StoryObj<typeof SearchBar>;

export const Default: Story = {};

export const Typing: Story = {
  args: { value: '히알루론산' },
};

export const LongText: Story = {
  args: {
    value:
      '히알루론산히알루론산히알루론산히알루론산히알루론산히알루론산히알루론산히알루론산',
  },
};
