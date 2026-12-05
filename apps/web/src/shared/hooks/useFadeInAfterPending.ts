import { useState } from 'react';

/**
 * 스켈레톤에서 실제 콘텐츠로 넘어올 때만 fade-in 클래스를 돌려준다 (가이드 3).
 * 캐시 덕에 처음부터 데이터가 있던 화면까지 fade-in 하면 이동할 때마다 깜빡이기 때문이다.
 *
 * @example
 * const fadeIn = useFadeInAfterPending(isPending);
 * return isPending ? <XSkeleton /> : <ul className={cn('grid', fadeIn)}>…</ul>;
 */
export const useFadeInAfterPending = (isPending: boolean) => {
  const [hasBeenPending, setHasBeenPending] = useState(isPending);

  // effect를 쓰면 콘텐츠가 한 프레임 불투명하게 그려진 뒤 fade가 걸려서 렌더 중에 갱신한다
  if (isPending && !hasBeenPending) {
    setHasBeenPending(true);
  }

  return !isPending && hasBeenPending ? 'animate-fade-in' : '';
};
