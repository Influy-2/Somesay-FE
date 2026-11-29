import cn from '@/utils/cn';

import { Spinner } from '../loading/Spinner';

interface CTAButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  /** 사용자 액션 처리 중 — 스피너를 띄우고 다시 누르지 못하게 한다 (가이드 7) */
  isLoading?: boolean;
}

export const CTAButton = ({
  label,
  onClick,
  disabled = false,
  isLoading = false,
}: CTAButtonProps) => {
  // 처리 중에는 검정을 유지한다. 회색이면 '누를 수 없는 버튼'과 구분되지 않는다.
  const isInactive = disabled && !isLoading;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || isLoading}
      className={cn(
        'flex h-12 w-full flex-1 items-center justify-center px-3 py-1',
        isInactive ? 'bg-grey04 cursor-not-allowed' : 'cursor-pointer bg-black',
        isLoading && 'cursor-progress'
      )}
      aria-label={label}
      aria-disabled={disabled || isLoading}
      aria-busy={isLoading}
    >
      {isLoading ? (
        <Spinner className="text-white" />
      ) : (
        <span className="body1-sb whitespace-nowrap text-white">{label}</span>
      )}
    </button>
  );
};
