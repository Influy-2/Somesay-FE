import type { ReviewReactionRequest } from '@somesay/shared';

import type { ReviewVoteType } from '@/shared/components';

// 화면(공용 투표 버튼)은 'agree'·'disagree', 서버는 'AGREE'·'DISAGREE' 를 써서 요청 직전에 바꿉니다.
export const REVIEW_VOTE_TO_REQUEST: Record<
  ReviewVoteType,
  ReviewReactionRequest['reactionType']
> = {
  agree: 'AGREE',
  disagree: 'DISAGREE',
};

// 평가할 리뷰를 한 번에 받는 개수(서버 최대값)입니다.
// TODO: 서버에 커서·제외 파라미터가 없어 진입 시 한 번만 받습니다. 생기면 나눠 받기로 바꿉니다.
export const REACTION_REVIEW_DECK_SIZE = 20;
