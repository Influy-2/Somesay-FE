// apps/web/src/features/myReviewEvaluation/components/ReviewEvaluationBottomSheet.tsx
import {
  Agree18Icon,
  Disagree18Icon,
  Delete24Icon,
  Edit24Icon,
} from '@/shared/icons';
import { BottomSheet, BottomSheetActionList } from '@/shared/components';

import type { BottomSheetAction } from '@/shared/components';

type SheetState =
  | { type: 'vote'; reviewId: number; isAgreed: boolean }
  | { type: 'comment'; reviewId: number }
  | null;

interface ReviewEvaluationBottomSheetProps {
  state: SheetState;
  onClose: () => void;
  onChangeVote: (reviewId: number) => void;
  onDeleteVote: (reviewId: number) => void;
  onEditComment: (reviewId: number) => void;
  onDeleteComment: (reviewId: number) => void;
}

export const ReviewEvaluationBottomSheet = ({
  state,
  onClose,
  onChangeVote,
  onDeleteVote,
  onEditComment,
  onDeleteComment,
}: ReviewEvaluationBottomSheetProps) => {
  // 동작을 실행하면 시트는 항상 닫는다.
  const withClose = (action: (reviewId: number) => void, reviewId: number) => {
    return () => {
      action(reviewId);
      onClose();
    };
  };

  const getActions = (): BottomSheetAction[] => {
    if (state?.type === 'vote') {
      return [
        {
          label: `'${state.isAgreed ? '반대해요' : '공감해요'}'로 바꾸기`,
          icon: state.isAgreed ? <Disagree18Icon /> : <Agree18Icon />,
          onClick: withClose(onChangeVote, state.reviewId),
        },
        {
          label: '평가 삭제하기',
          icon: <Delete24Icon />,
          onClick: withClose(onDeleteVote, state.reviewId),
        },
      ];
    }
    if (state?.type === 'comment') {
      return [
        {
          label: '코멘트 수정하기',
          icon: <Edit24Icon />,
          onClick: withClose(onEditComment, state.reviewId),
        },
        {
          label: '코멘트 삭제하기',
          icon: <Delete24Icon />,
          onClick: withClose(onDeleteComment, state.reviewId),
        },
      ];
    }
    return [];
  };

  return (
    <BottomSheet
      isOpen={state !== null}
      onClose={onClose}
      ariaLabel={state?.type === 'vote' ? '평가 옵션' : '코멘트 옵션'}
      size="compact"
    >
      <BottomSheetActionList actions={getActions()} />
    </BottomSheet>
  );
};
