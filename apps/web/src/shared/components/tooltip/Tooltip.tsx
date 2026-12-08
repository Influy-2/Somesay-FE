// 컴포넌트 Tooltip/Default · Tooltip/WithClose
import cn from '@/utils/cn';
import { Close16Icon } from '@/shared/icons';

/**
 * 피그마 Property 1 — 꼬리가 붙는 모서리.
 * top이면 꼬리가 위를 가리키므로 툴팁은 대상 아래에, bottom이면 대상 위에 놓는다.
 * 꼬리 끝은 해당 가장자리에서 24px(`left-6`·`right-6`) 떨어져 있다. 위치를 잡을 때 이 점을 대상 중앙에 맞춘다.
 */
export type TooltipArrow =
  | 'topLeft'
  | 'topRight'
  | 'bottomLeft'
  | 'bottomRight';

interface TooltipProps {
  id?: string;
  label: string;
  isVisible: boolean;
  variant?: 'default' | 'withClose';
  arrow?: TooltipArrow;
  onClose?: () => void;
  /** 툴팁 상자의 위치(absolute 좌표)만 넘긴다 */
  className?: string;
}

const ARROW_CLASS: Record<TooltipArrow, string> = {
  topLeft: 'bottom-full left-5 border-b-6 border-b-black',
  topRight: 'bottom-full right-5 border-b-6 border-b-black',
  bottomLeft: 'top-full left-5 border-t-6 border-t-black',
  bottomRight: 'top-full right-5 border-t-6 border-t-black',
};

export const Tooltip = ({
  id,
  label,
  isVisible,
  variant = 'default',
  arrow = 'topLeft',
  onClose,
  className,
}: TooltipProps) => {
  if (!isVisible) return null;

  return (
    <div
      id={id}
      role={variant === 'withClose' ? 'dialog' : 'tooltip'}
      {...(variant === 'withClose' ? { 'aria-label': label } : {})}
      className={cn(
        'body2-m absolute z-1 flex w-max items-center gap-1.5 rounded-md bg-black px-2.5 py-2 text-white',
        className
      )}
    >
      {/* 폭 8px · 높이 6px 삼각형. left-5(20px) + 반폭 4px = 가장자리에서 24px */}
      <span
        className={cn(
          'absolute border-x-4 border-x-transparent',
          ARROW_CLASS[arrow]
        )}
        aria-hidden="true"
      />
      <p className="whitespace-pre-line">{label}</p>
      {variant === 'withClose' && onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="툴팁 닫기"
          className="shrink-0"
        >
          <Close16Icon className="text-white" aria-hidden="true" />
        </button>
      )}
    </div>
  );
};
