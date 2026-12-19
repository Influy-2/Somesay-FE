// 컴포넌트 BottomSheet/CommentBottomSheet — 리뷰에 달린 코멘트 전체보기
// 피그마의 하단 입력창(CommentInput)은 쓰는 쪽이 footer 로 넘긴다
import type { ReactNode } from 'react';
import { BottomSheet } from './BottomSheet';

interface CommentBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  commentCount: number;
  /** 코멘트 목록. 무한 스크롤 감지 요소도 함께 넘긴다 */
  children: ReactNode;
  /** 목록 아래 고정 영역 (입력창) */
  footer?: ReactNode;
}

export const CommentBottomSheet = ({
  isOpen,
  onClose,
  commentCount,
  children,
  footer,
}: CommentBottomSheetProps) => (
  <BottomSheet
    isOpen={isOpen}
    onClose={onClose}
    ariaLabel="코멘트 전체보기"
    size="large"
    footer={footer}
    header={
      <h2 className="body1-sb px-4 text-left">
        이 리뷰에 대한 코멘트 ({commentCount})
      </h2>
    }
  >
    {children}
  </BottomSheet>
);
