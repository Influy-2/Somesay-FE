import type { CSSProperties } from 'react';

import {
  EVALUATION_BODY_LINES,
  EVALUATION_DENSITY_STAGES,
  EVALUATION_FIXED_HEIGHT as FIXED,
} from '../constants/evaluationDensity.constants';

export type EvaluationDensityStage = (typeof EVALUATION_DENSITY_STAGES)[number];

// 6단계 — 더 줄일 단계가 없어, 넘치는 만큼은 본문 스크롤로 본다
const LAST_STAGE = EVALUATION_DENSITY_STAGES[6];

const getBodyHeight = ({ fontSize, lineHeight }: EvaluationDensityStage) =>
  EVALUATION_BODY_LINES * fontSize * lineHeight;

export const getCardHeight = (stage: EvaluationDensityStage) =>
  FIXED.cardBorder +
  stage.cardPadding * 2 +
  FIXED.profile +
  stage.profileToRating +
  FIXED.rating +
  FIXED.ratingToBody +
  getBodyHeight(stage) +
  stage.bodyToKeyword +
  FIXED.keywordToggle +
  stage.keywordToVote +
  FIXED.voteButton;

export const getRequiredHeight = (stage: EvaluationDensityStage) =>
  FIXED.header +
  stage.productPaddingY * 2 +
  FIXED.product +
  stage.productToCard +
  getCardHeight(stage) +
  stage.cardBottom +
  FIXED.bottomInput;

// 0단계부터 차례로 보고 화면에 처음 들어가는 단계를 쓴다
export const pickDensity = (viewportHeight: number) => {
  const stage =
    EVALUATION_DENSITY_STAGES.find(
      (candidate) => getRequiredHeight(candidate) <= viewportHeight
    ) ?? LAST_STAGE;

  return { level: EVALUATION_DENSITY_STAGES.indexOf(stage), stage };
};

// 단계 값을 CSS 변수로 내려 준다. 화면(Tailwind 클래스)은 숫자를 모르고 변수 이름만 안다
// 판단 기준인 innerHeight 와 단위를 맞추려고 px 로 내린다
export const toDensityStyle = (stage: EvaluationDensityStage) =>
  ({
    '--eval-product-py': `${stage.productPaddingY}px`,
    '--eval-product-to-card': `${stage.productToCard}px`,
    '--eval-card-bottom': `${stage.cardBottom + FIXED.bottomInput}px`,
    '--eval-card-p': `${stage.cardPadding}px`,
    '--eval-profile-to-rating': `${stage.profileToRating}px`,
    '--eval-body-to-keyword': `${stage.bodyToKeyword}px`,
    '--eval-keyword-to-vote': `${stage.keywordToVote}px`,
    '--eval-body-size': `${stage.fontSize}px`,
    '--eval-body-leading': `${stage.lineHeight}`,
  }) as CSSProperties;
