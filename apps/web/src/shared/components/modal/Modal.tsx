// 컴포넌트 Modal — 제목 + 설명(생략 가능) + Secondary·Primary 버튼
import { type ReactNode, useEffect } from 'react';
import { createPortal } from 'react-dom';

import { CTAButton } from '../buttons/CTAButton';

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
  /** 피그마 showDescription — 없으면 제목만 보인다 */
  description?: ReactNode;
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
        // 피그마 모서리 20px은 Tailwind 단계에 없어 임의값으로 둔다
        className="flex w-[17.9375rem] flex-col items-center gap-5 overflow-hidden rounded-[1.25rem] bg-white px-4 pt-[1.875rem] pb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex w-full flex-col gap-2 text-center">
          <p className="body1-b whitespace-pre-line text-black">{title}</p>
          {description && (
            <div className="body2-m text-grey07 whitespace-pre-line">
              {description}
            </div>
          )}
        </div>

        {/* 피그마 Buttons/CTA Medium 두 개를 반씩 나눠 쓴다. grid 칸이 버튼을 칸 폭으로 늘린다. */}
        <div className="grid w-full grid-cols-2 gap-2">
          <CTAButton
            size="medium"
            variant="secondary"
            label={leftButton.label}
            onClick={leftButton.onClick}
            disabled={leftButton.disabled ?? false}
            isLoading={leftButton.isLoading ?? false}
          />
          <CTAButton
            size="medium"
            variant="primary"
            label={rightButton.label}
            onClick={rightButton.onClick}
            disabled={rightButton.disabled ?? false}
            isLoading={rightButton.isLoading ?? false}
          />
        </div>
      </div>
    </div>,
    document.body
  );
};
