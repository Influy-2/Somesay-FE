import { useEffect, useRef } from 'react';
import { useBlocker } from 'react-router';

interface ReviewEvaluationExitGuardOptions {
  /** 평가 단계(10.1.1, 10.1.2)에 있는지. 키워드 선택·완료 화면에서는 막지 않는다 */
  isEvaluating: boolean;
  votedCount: number;
  backToKeywordStep: () => void;
  exitReviewEvaluation: () => void;
}

/**
 * 평가 단계에서 화면을 떠나려는 이동을 가로챕니다 (10.1.3).
 *
 * - 헤더 닫기도 exitReviewEvaluation 으로 이동하므로 브라우저·제스처 뒤로가기와 같은 길로 막힌다.
 *   팝업 열림을 blocker 상태 하나로만 판단하려는 것이다.
 * - 평가 0개면 팝업 없이 칩 선택 화면으로 돌아간다.
 * - '저장 후 종료'는 막힌 이동을 이어 가지 않고 상세로 간다. 링크로 바로 들어온 경우
 *   뒤로가기의 목적지가 상세가 아니어서다.
 */
export const useReviewEvaluationExitGuard = ({
  isEvaluating,
  votedCount,
  backToKeywordStep,
  exitReviewEvaluation,
}: ReviewEvaluationExitGuardOptions) => {
  // '저장 후 종료'로 나가는 이동까지 다시 막지 않도록 표시한다
  const isExitingRef = useRef(false);

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isEvaluating &&
      !isExitingRef.current &&
      currentLocation.pathname !== nextLocation.pathname
  );

  const isBlocked = blocker.state === 'blocked';
  const hasVoted = votedCount > 0;

  useEffect(() => {
    if (!isBlocked || hasVoted) return;
    blocker.reset?.();
    backToKeywordStep();
  }, [isBlocked, hasVoted, blocker, backToKeywordStep]);

  const continueEvaluation = () => blocker.reset?.();

  const saveAndExit = () => {
    blocker.reset?.();
    isExitingRef.current = true;
    exitReviewEvaluation();
  };

  return {
    isExitDialogOpen: isBlocked && hasVoted,
    continueEvaluation,
    saveAndExit,
  };
};
