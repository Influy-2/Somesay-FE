import { describe, expect, it } from 'vitest';

import { EVALUATION_DENSITY_STAGES as STAGES } from '../constants/evaluationDensity.constants';
import {
  getCardHeight,
  getRequiredHeight,
  pickDensity,
} from './evaluationDensity';

describe('getCardHeight', () => {
  it('0단계는 스펙 577(576.5)에 테두리 2px를 더한 값이다', () => {
    expect(getCardHeight(STAGES[0])).toBeCloseTo(578.5);
  });
});

describe('pickDensity', () => {
  it('필요한 높이와 화면 높이가 같으면 그 단계를 쓴다', () => {
    expect(pickDensity(getRequiredHeight(STAGES[0])).level).toBe(0);
  });

  it('1px만 모자라도 다음 단계로 넘어간다', () => {
    expect(pickDensity(getRequiredHeight(STAGES[0]) - 1).level).toBe(1);
  });

  it('6단계도 넘치면 6단계를 쓴다', () => {
    expect(pickDensity(400).level).toBe(6);
  });

  it('높은 단계일수록 필요한 높이가 줄어든다', () => {
    const heights = STAGES.map(getRequiredHeight);
    heights.slice(1).forEach((height, index) => {
      expect(height).toBeLessThan(heights[index] ?? Infinity);
    });
  });
});
