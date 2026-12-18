import { useEffect, useState } from 'react';

import { pickDensity } from '../utils/evaluationDensity';

// 화면 높이로 간격 단계를 고르고, 너비가 바뀔 때(회전 등)만 다시 고른다
// 키보드나 사파리 주소창은 높이만 바꾸므로, 높이 변화로 다시 고르면 입력·스크롤 중에 카드 간격이 바뀐다
export const useEvaluationDensity = () => {
  const [viewportHeight, setViewportHeight] = useState(
    () => window.innerHeight
  );

  useEffect(() => {
    let lastWidth = window.innerWidth;

    const handleResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      setViewportHeight(window.innerHeight);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return pickDensity(viewportHeight);
};
