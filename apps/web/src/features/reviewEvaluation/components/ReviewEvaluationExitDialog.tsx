import { Modal } from '@/shared/components';

interface ReviewEvaluationExitDialogProps {
  isOpen: boolean;
  onContinue: () => void;
  onSaveAndExit: () => void;
}

// 평가는 누를 때마다 이미 반영돼 '저장하지 않고 나가기'는 두지 않는다 (10.1.3)
export const ReviewEvaluationExitDialog = ({
  isOpen,
  onContinue,
  onSaveAndExit,
}: ReviewEvaluationExitDialogProps) => (
  <Modal
    data-feature="F-0140"
    isOpen={isOpen}
    onClose={onContinue}
    title="리뷰 평가를 끝내시겠습니까?"
    description="평가한 내용은 모두 저장됩니다."
    leftButton={{ label: '평가 더 하기', onClick: onContinue }}
    rightButton={{ label: '저장 후 종료', onClick: onSaveAndExit }}
  />
);
