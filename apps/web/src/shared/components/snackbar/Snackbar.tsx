// 컴포넌트 Snackbar — 기본 / 이동유도(오른쪽 밑줄 링크)
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import {
  FLOATING_PLACEMENT_CLASS,
  type SnackbarPlacement,
} from '@/shared/constants';
import type { SnackbarAction } from '@/shared/stores';
import cn from '@/utils/cn';

const FADE_OUT_DURATION = 300;
const SNACKBAR_DURATION = 3000;

interface SnackbarProps {
  message: string;
  placement?: SnackbarPlacement;
  action?: SnackbarAction;
  onClose: () => void;
  className?: string;
}

export const Snackbar = ({
  message,
  placement = 'default',
  action,
  onClose,
  className,
}: SnackbarProps) => {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(
      () => setIsClosing(true),
      SNACKBAR_DURATION - FADE_OUT_DURATION
    );
    return () => clearTimeout(timer);
  }, []);

  return createPortal(
    <div
      role="status"
      aria-live="polite"
      className={cn(
        // 피그마 모서리 10px은 Tailwind 단계에 없어 임의값으로 둔다
        'z-toast fixed left-1/2 flex w-[22.375rem] -translate-x-1/2 rounded-[0.625rem] bg-[rgba(22,22,22,0.74)] p-3.5 backdrop-blur-[.1875rem]',
        FLOATING_PLACEMENT_CLASS[placement],
        // 두 줄 문구일 때 링크가 마지막 줄에 붙도록 아래로 맞춘다 (피그마 '평가 완료' 변형)
        action ? 'items-end justify-between' : 'items-center',
        isClosing && 'animate-snackbar-out',
        className
      )}
      onAnimationEnd={() => isClosing && onClose()}
    >
      <p className="body2-m whitespace-pre-line text-white">{message}</p>
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="body2-m ml-4 shrink-0 text-white underline underline-offset-2"
        >
          {action.label}
        </button>
      )}
    </div>,
    document.body
  );
};
