// 컴포넌트 BottomSheet/CommentBottomSheet — 리뷰에 달린 코멘트 전체보기
// 피그마의 하단 입력창(CommentInput)은 시트 안에서 코멘트를 쓰는 화면이 생길 때 footer로 붙인다
import type { ReactNode } from 'react';
import { BottomSheet } from './BottomSheet';

interface CommentBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  commentCount: number;
  /** 코멘트 목록. 무한 스크롤 감지 요소도 함께 넘긴다 */
  children: ReactNode;
}

export const CommentBottomSheet = ({
  isOpen,
  onClose,
  commentCount,
  children,
}: CommentBottomSheetProps) => (
  <BottomSheet
    isOpen={isOpen}
    onClose={onClose}
    ariaLabel="코멘트 전체보기"
    size="large"
    header={
      <h2 className="body1-sb px-4 text-left">
        이 리뷰에 대한 코멘트 ({commentCount})
      </h2>
    }
  >
    {children}
  </BottomSheet>
);
