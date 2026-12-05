import { type ReactNode, useEffect } from 'react';
import { createPortal } from 'react-dom';

import cn from '@/utils/cn';

import { Spinner } from '../loading/Spinner';

interface ModalButton {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  /** 사용자 액션 처리 중 — 스피너를 띄우고 다시 누르지 못하게 한다 (가이드 7) */
  isLoading?: boolean;
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: ReactNode;
  leftButton: ModalButton;
  rightButton: ModalButton;
}

export const Modal = ({
  isOpen,
  onClose,
  title,
  description,
  leftButton,
  rightButton,
}: ModalProps) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="z-modal fixed inset-y-0 left-1/2 flex w-full max-w-110 min-w-[20rem] -translate-x-1/2 items-center justify-center bg-black/30"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="flex w-[17.9375rem] flex-col items-center gap-5 overflow-hidden bg-white px-4 pt-[1.875rem] pb-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 상단 타이틀 설명 */}
        <div className="flex flex-col gap-2 text-center">
          <p className="body1-b whitespace-pre-line text-black">{title}</p>
          <div className="body2-m text-grey08">{description}</div>
        </div>

        {/* 버튼 */}
        <div className="flex w-full gap-2">
          <button
            type="button"
            onClick={leftButton.onClick}
            disabled={leftButton.disabled || leftButton.isLoading}
            aria-busy={leftButton.isLoading}
            aria-label={leftButton.label}
            className={cn(
              'body2-m flex h-10 flex-1 cursor-pointer items-center justify-center border border-black text-black disabled:cursor-not-allowed disabled:opacity-50',
              leftButton.isLoading &&
                'disabled:cursor-progress disabled:opacity-100'
            )}
          >
            {leftButton.isLoading ? (
              <Spinner className="text-black" />
            ) : (
              leftButton.label
            )}
          </button>
          <button
            type="button"
            onClick={rightButton.onClick}
            disabled={rightButton.disabled || rightButton.isLoading}
            aria-busy={rightButton.isLoading}
            aria-label={rightButton.label}
            // 처리 중에는 흐리게 하지 않는다. 흐리면 '누를 수 없는 버튼'과 구분되지 않는다.
            className={cn(
              'body2-m flex h-10 flex-1 cursor-pointer items-center justify-center bg-black text-white disabled:cursor-not-allowed disabled:opacity-50',
              rightButton.isLoading &&
                'disabled:cursor-progress disabled:opacity-100'
            )}
          >
            {rightButton.isLoading ? (
              <Spinner className="text-white" />
            ) : (
              rightButton.label
            )}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
