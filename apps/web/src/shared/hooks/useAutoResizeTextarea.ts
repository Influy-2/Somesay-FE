import { useLayoutEffect, RefObject } from 'react';

const TEXTAREA_LINE_HEIGHT_PX = 21;

/**
 * textarea의 높이를 내용에 따라 자동으로 조절해주는 커스텀 훅
 *
 * 최대 높이는 `maxLines` 또는 textarea 의 CSS `max-height` 중 작은 쪽이다.
 * textarea 에 `transition-[height]` 를 주면 줄이 늘고 줄 때 부드럽게 바뀐다.
 *
 * @param ref - textarea 요소의 ref
 * @param value - textarea의 현재 값 (내용이 변경될 때마다 높이 조절)
 */
const useAutoResizeTextArea = (
  ref: RefObject<HTMLTextAreaElement | null>,
  value: string,
  maxLines?: number
) => {
  // 그리기 전에 재야 높이가 한 프레임 튀지 않는다
  useLayoutEffect(() => {
    const textarea = ref.current;
    if (!textarea) return;

    const cssMaxHeight = parseFloat(getComputedStyle(textarea).maxHeight);
    const maxHeight = Math.min(
      maxLines ? TEXTAREA_LINE_HEIGHT_PX * maxLines : Infinity,
      Number.isNaN(cssMaxHeight) ? Infinity : cssMaxHeight
    );

    // 내용 높이를 재려면 잠깐 auto 로 풀어야 한다. 이때 transition 이 걸리지 않게 끄고,
    // 지금 높이로 되돌린 뒤 다시 켜서 "지금 높이 → 새 높이"로 움직이게 한다
    const currentHeight = textarea.style.height;
    const { transition } = textarea.style;
    textarea.style.transition = 'none';
    textarea.style.height = 'auto';
    const nextHeight = Math.min(maxHeight, textarea.scrollHeight);
    textarea.style.height = currentHeight;
    void textarea.offsetHeight; // 되돌린 높이를 확정해야 다음 변경이 transition 으로 이어진다
    textarea.style.transition = transition;
    textarea.style.height = `${nextHeight}px`;
  }, [value, ref, maxLines]);
};

export default useAutoResizeTextArea;
