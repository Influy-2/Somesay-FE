import { useEffect, useState } from 'react';

/**
 * 화면 아래를 가리는 키보드 높이(px). 키보드가 없으면 0.
 *
 * iOS 사파리 등은 키보드가 올라와도 레이아웃 높이(innerHeight)가 그대로라, 아래에 고정한 요소가 키보드 뒤로 숨는다.
 * 보이는 영역(visualViewport)과의 차이만큼 띄워 키보드 바로 위에 붙인다.
 * 레이아웃이 같이 줄어드는 웹뷰에서는 차이가 0 이라 그대로 바닥에 붙는다.
 */
export const useKeyboardInset = () => {
  const [inset, setInset] = useState(0);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;

    const update = () => {
      const hidden = window.innerHeight - viewport.height - viewport.offsetTop;
      setInset(Math.max(0, hidden));
    };

    update();
    viewport.addEventListener('resize', update);
    viewport.addEventListener('scroll', update);
    return () => {
      viewport.removeEventListener('resize', update);
      viewport.removeEventListener('scroll', update);
    };
  }, []);

  return inset;
};
