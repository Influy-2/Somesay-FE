// 컴포넌트 Divider — Big은 화면 폭을 가로지르는 굵은 구간 구분선, Variant2(thin)는 1px 선
// 목록 안 반복되는 얇은 선은 이 컴포넌트 대신 divide-y로 그린다
import cn from '@/utils/cn';

export type DividerVariant = 'big' | 'thin';

interface DividerProps {
  /** big = 피그마 Property 1=Big, thin = Property 1=Variant2 */
  variant?: DividerVariant;
  /** 위아래 여백 등 바깥 배치만 넘긴다 */
  className?: string;
}

const VARIANT_CLASS: Record<DividerVariant, string> = {
  big: 'bg-grey01 h-1.75',
  thin: 'bg-grey02 h-px',
};

export const Divider = ({ variant = 'big', className }: DividerProps) => (
  <hr className={cn('w-full border-0', VARIANT_CLASS[variant], className)} />
);
