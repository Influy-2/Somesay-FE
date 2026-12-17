import { PageHeader } from '@/shared/components';
import { Close24Icon } from '@/shared/icons';
import cn from '@/utils/cn';

// hidden = 키워드 선택 단계 / disabled = 아직 하나도 평가하지 않음 / enabled = 1개 이상 평가
export type ReviewEvaluationDoneState = 'hidden' | 'disabled' | 'enabled';

interface ReviewEvaluationHeaderProps {
  doneState: ReviewEvaluationDoneState;
  onClose: () => void;
  onDone?: () => void;
}

export const ReviewEvaluationHeader = ({
  doneState,
  onClose,
  onDone,
}: ReviewEvaluationHeaderProps) => {
  const doneButton =
    doneState === 'hidden'
      ? []
      : [
          <button
            key="done"
            type="button"
            onClick={onDone}
            disabled={doneState === 'disabled'}
            className={cn(
              'body1-sb',
              doneState === 'enabled' ? 'text-primary-100' : 'text-grey06'
            )}
          >
            완료
          </button>,
        ];

  return (
    <PageHeader
      tone="dark"
      title="리뷰 평가하기"
      left={
        <button
          type="button"
          onClick={onClose}
          aria-label="리뷰 평가 닫기"
          className="text-grey04"
        >
          <Close24Icon aria-hidden="true" />
        </button>
      }
      right={doneButton}
    />
  );
};
