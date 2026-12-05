// 컴포넌트 Divider (Property 1=Big) — 화면 폭을 가로지르는 굵은 구간 구분선
// Variant2(1px)는 코드 사용처가 없어 만들지 않았다. 목록 안 얇은 선은 divide-y로 그린다
import cn from '@/utils/cn';

interface DividerProps {
  /** 위아래 여백 등 바깥 배치만 넘긴다 */
  className?: string;
}

export const Divider = ({ className }: DividerProps) => (
  <hr className={cn('bg-grey01 h-1.75 w-full border-0', className)} />
);
