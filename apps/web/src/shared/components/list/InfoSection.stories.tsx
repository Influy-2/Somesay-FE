import type { Meta, StoryObj } from '@storybook/react-vite';

import { InfoRow } from './InfoRow';
import { InfoSection } from './InfoSection';

const meta: Meta<typeof InfoSection> = {
  title: 'Shared/List/InfoSection',
  component: InfoSection,
  tags: ['autodocs'],
  args: {
    title: '나의 활동',
  },
};

export default meta;
type Story = StoryObj<typeof InfoSection>;

/** 피그마 List — 이동 메뉴만 있는 목록 */
export const Default: Story = {
  args: {
    children: (
      <>
        <InfoRow label="리뷰 관리" to="#" />
        <InfoRow label="찜한 상품" to="#" />
        <InfoRow label="찜한 크리에이터" to="#" />
      </>
    ),
  },
};

/** 피그마 List — 값이 있는 메뉴(WithValue) 목록 */
export const WithValue: Story = {
  args: {
    title: '기본 정보 수정',
    children: (
      <>
        <InfoRow label="닉네임" value="썸세이" to="#" />
        <InfoRow label="이메일" value="somesay@example.com" to="#" />
      </>
    ),
  },
};

/** 피그마 List Show Divider — 쓰는 쪽 목록의 divide-y가 선을 그린다 */
export const WithDivider: Story = {
  render: (args) => (
    <div className="divide-grey03 flex flex-col divide-y px-4">
      <InfoSection {...args} />
      <InfoSection title="고객센터">
        <InfoRow label="1:1 문의" to="#" />
        <InfoRow label="공지사항" to="#" />
      </InfoSection>
    </div>
  ),
  args: {
    children: (
      <>
        <InfoRow label="리뷰 관리" to="#" />
        <InfoRow label="찜한 상품" to="#" />
      </>
    ),
  },
};
