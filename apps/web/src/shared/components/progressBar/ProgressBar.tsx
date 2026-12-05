// 컴포넌트 ProgressBar — value 0~100 (피그마는 5 단위 변형 21개)
import cn from '@/utils/cn';

interface ProgressBarProps {
  /** 채움 비율 0~100. 범위를 벗어나면 잘라 낸다 */
  value: number;
  label: string;
  /** 스크린리더가 읽을 값. 퍼센트가 아닌 단위(단계 등)일 때 넘긴다 */
  valueText?: string;
  /** 높이(온보딩은 피그마에서 4px로 덮어씀)와 바깥 배치만 넘긴다 */
  className?: string;
}

export const ProgressBar = ({
  value,
  label,
  valueText,
  className,
}: ProgressBarProps) => {
  const percent = Math.min(100, Math.max(0, value));

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(percent)}
      aria-valuemin={0}
      aria-valuemax={100}
      {...(valueText ? { 'aria-valuetext': valueText } : {})}
      className={cn(
        'bg-grey02 h-1.5 w-full overflow-hidden rounded-full',
        className
      )}
    >
      {/* 값이 바뀌면 이전 위치에서 늘어나도록 폭에 전환을 건다 */}
      <div
        className="h-full rounded-full bg-black transition-[width] duration-500 ease-out motion-reduce:transition-none"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
};
