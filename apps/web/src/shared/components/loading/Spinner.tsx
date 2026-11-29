import cn from '@/utils/cn';

// 12시 꽃잎부터 시계 방향. Figma(13493:16896) 값 그대로 — 꼬리가 시계 반대 방향으로 옅어진다
const PETAL_OPACITIES = [1, 0.1, 0.35, 0.5, 0.7, 1, 1, 1];

interface SpinnerProps {
  /** 색은 `text-*`로 바꾼다. 기본 `text-primary-300` */
  className?: string;
}

/**
 * 사용자 액션 처리 중 버튼 안에 넣는 스피너 (가이드 7).
 * 진행 상태는 버튼의 `aria-busy`로 알리므로 스피너 자체는 읽히지 않게 한다.
 */
export const Spinner = ({ className }: SpinnerProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    className={cn('animate-spinner text-primary-300 size-4', className)}
  >
    {PETAL_OPACITIES.map((opacity, index) => (
      <rect
        key={`spinner-petal-${index}`}
        x={7}
        y={0.5}
        width={2}
        height={4}
        rx={1}
        fill="currentColor"
        opacity={opacity}
        transform={`rotate(${index * 45} 8 8)`}
      />
    ))}
  </svg>
);
