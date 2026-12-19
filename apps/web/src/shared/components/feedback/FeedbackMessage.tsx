import cn from '@/utils/cn';

type FeedbackMessageTone = 'default' | 'onDark';

interface FeedbackMessageProps {
  message: string;
  /** 있으면 버튼을 보여 준다. 다시 시도 외에 '상품으로 돌아가기' 같은 이동에도 쓴다 */
  onAction?: () => void;
  actionLabel?: string;
  /** 조회 실패면 스크린 리더가 바로 읽도록 alert 로 둔다. 빈 상태 안내는 false */
  isError?: boolean;
  /** onDark — 리뷰 평가처럼 어두운 배경 위 */
  tone?: FeedbackMessageTone;
  /** 사용처마다 다른 세로 여백 (py-16 / py-10 / py-4) */
  className?: string;
}

const TONE_CLASS: Record<
  FeedbackMessageTone,
  { message: string; button: string }
> = {
  default: { message: 'text-grey06', button: 'border-grey03 text-black' },
  onDark: { message: 'text-white', button: 'border-grey05 text-white' },
};

// 조회 실패·빈 상태를 그 영역 자리에서 안내합니다.
export const FeedbackMessage = ({
  message,
  onAction,
  actionLabel = '다시 시도',
  isError = false,
  tone = 'default',
  className,
}: FeedbackMessageProps) => (
  <div
    role={isError ? 'alert' : undefined}
    className={cn(
      'flex flex-col items-center gap-3 px-4 text-center',
      className
    )}
  >
    <p className={cn('body2-m', TONE_CLASS[tone].message)}>{message}</p>

    {onAction && (
      <button
        type="button"
        className={cn(
          'body2-sb cursor-pointer border px-4 py-2',
          TONE_CLASS[tone].button
        )}
        onClick={onAction}
      >
        {actionLabel}
      </button>
    )}
  </div>
);
