import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';

import { KeywordToggleButton } from './KeywordToggleButton';

const meta: Meta<typeof KeywordToggleButton> = {
  title: 'Shared/Buttons/KeywordToggleButton',
  component: KeywordToggleButton,
  tags: ['autodocs'],
  argTypes: {
    isOpen: { control: 'boolean' },
  },
  args: {
    isOpen: false,
    onClick: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof KeywordToggleButton>;

export const Closed: Story = {};

export const Open: Story = {
  args: { isOpen: true },
};

/** 눌러서 열고 닫기 */
export const Interactive: Story = {
  render: function Render() {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <KeywordToggleButton
        isOpen={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      />
    );
  },
};
