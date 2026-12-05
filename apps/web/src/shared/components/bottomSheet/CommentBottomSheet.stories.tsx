import type { Meta, StoryObj } from '@storybook/react-vite';

import { ReviewComment } from '../comment/ReviewComment';
import { CommentBottomSheet } from './CommentBottomSheet';

const meta: Meta<typeof CommentBottomSheet> = {
  title: 'Shared/BottomSheet/CommentBottomSheet',
  component: CommentBottomSheet,
  tags: ['autodocs'],
  parameters: {
    docs: {
      story: {
        inline: false,
        height: '800px',
      },
    },
  },
  args: {
    isOpen: true,
    onClose: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof CommentBottomSheet>;

const MOCK_COMMENTS = [
  {
    userId: 1,
    nickname: '썸세이',
    isAgree: true,
    content: '저도 건성인데 이 리뷰처럼 겨울에 쓰기 좋았어요.',
  },
  {
    userId: 2,
    nickname: '촉촉피부',
    isAgree: false,
    content: '제 피부에는 조금 무거웠어요. 지성이라 그런 것 같아요.',
  },
  {
    userId: 3,
    nickname: '수분충전',
    isAgree: true,
    content: '리뷰 덕분에 구매 결정했어요!',
  },
];

/** 피그마 BottomSheet/CommentBottomSheet (목록) */
export const Default: Story = {
  args: {
    commentCount: MOCK_COMMENTS.length,
    children: (
      <ol className="divide-grey03 flex flex-col divide-y px-4">
        {MOCK_COMMENTS.map((comment) => (
          <li key={comment.userId}>
            <ReviewComment {...comment} />
          </li>
        ))}
      </ol>
    ),
  },
};
