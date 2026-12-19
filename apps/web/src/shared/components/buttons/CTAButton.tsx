// 컴포넌트 Buttons/CTA
import cn from '@/utils/cn';

import { Spinner } from '../loading/Spinner';

export type CTAButtonVariant = 'primary' | 'secondary';
export type CTAButtonSize = 'large' | 'medium';

interface CTAButtonProps {
  label: string;
  onClick: () => void;
  variant?: CTAButtonVariant;
  size?: CTAButtonSize;
  disabled?: boolean;
  /** 사용자 액션 처리 중 — 스피너를 띄우고 다시 누르지 못하게 한다 (가이드 7) */
  isLoading?: boolean;
}

const SIZE_CLASS: Record<CTAButtonSize, string> = {
  large: 'h-12 w-full flex-1 px-6 body1-sb py-3',
  medium: 'h-10 px-4 body2-m py-[9.5px]',
};

const VARIANT_CLASS: Record<CTAButtonVariant, string> = {
  primary: 'bg-black text-white',
  secondary: 'border border-black bg-white text-black',
};

export const CTAButton = ({
  label,
  onClick,
  variant = 'primary',
  size = 'large',
  disabled = false,
  isLoading = false,
}: CTAButtonProps) => {
  // 처리 중에는 원래 색을 유지한다. 회색이면 '누를 수 없는 버튼'과 구분되지 않는다.
  const isInactive = disabled && !isLoading;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || isLoading}
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full',
        SIZE_CLASS[size],
        // 피그마에는 Secondary 비활성만 있어 Primary도 같은 모양으로 맞춘다.
        isInactive
          ? 'border-grey04 text-grey04 cursor-not-allowed border bg-white'
          : cn('cursor-pointer', VARIANT_CLASS[variant]),
        isLoading && 'cursor-progress'
      )}
      aria-label={label}
      aria-disabled={disabled || isLoading}
      aria-busy={isLoading}
    >
      {isLoading ? (
        <Spinner
          className={variant === 'primary' ? 'text-white' : 'text-black'}
        />
      ) : (
        <span className="whitespace-nowrap">{label}</span>
      )}
    </button>
  );
};
