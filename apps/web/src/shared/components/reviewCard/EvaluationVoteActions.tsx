// 리뷰 평가 카드 하단 — 공감·반대 버튼이 평가 후 결과 버튼 + 코멘트 버튼으로 바뀐다
import { Agree18Icon, Disagree18Icon } from '@/shared/icons';
import cn from '@/utils/cn';

import { CommentCountButton } from '../buttons/CommentCountButton';
import type { ReviewVoteType } from '../buttons/ReviewVoteButton';

interface EvaluationVoteActionsProps {
  /** 내가 누른 평가. 평가 전이면 null */
  vote: ReviewVoteType | null;
  /** 공감 비율(%). 서버 응답 전에는 null */
  agreeRatio: number | null;
  /** 코멘트 수. 서버 응답 전에는 null */
  commentCount: number | null;
  onVote: (type: ReviewVoteType) => void;
  onCommentClick: () => void;
}

const VOTE_TYPES: ReviewVoteType[] = ['agree', 'disagree'];

const VOTE_TEXT: Record<ReviewVoteType, string> = {
  agree: '공감',
  disagree: '반대',
};

// 속성마다 길이·지연이 달라 transition 을 통째로 적는다. 곡선은 Tailwind ease-in-out 과 같은 값
// 누른 버튼: 색은 빠르게, 너비(grow)·자리(margin)는 천천히 늘어 옆 버튼을 덮는다
const VOTE_TRANSITION =
  '[transition:background-color_180ms_ease,border-color_180ms_ease,color_180ms_ease,flex-grow_460ms_cubic-bezier(0.4,0,0.2,1),margin_460ms_cubic-bezier(0.4,0,0.2,1),opacity_120ms_ease,scale_120ms_ease,visibility_0s]';
// 덮이는 버튼: 밀려 들어가는 도중(260ms 뒤)에 사라지고, 다 들어간 뒤에 visibility 를 끈다
const HIDDEN_VOTE_TRANSITION =
  '[transition:margin_460ms_cubic-bezier(0.4,0,0.2,1),opacity_140ms_ease_260ms,visibility_0s_linear_460ms]';
// 결과 문구: 폭이 먼저 열리고 글자는 조금 늦게(140ms) 나타난다
const LABEL_OPEN_TRANSITION =
  '[transition:grid-template-columns_460ms_cubic-bezier(0.4,0,0.2,1),opacity_240ms_ease_140ms]';
const LABEL_CLOSED_TRANSITION =
  '[transition:grid-template-columns_460ms_cubic-bezier(0.4,0,0.2,1),opacity_240ms_ease]';
// 코멘트 버튼: 누른 버튼이 늘어날 때 같이 폭을 열고, 폭이 열리는 동안(200ms 뒤) 나타난다
const COMMENT_OPEN_TRANSITION =
  '[transition:max-width_460ms_cubic-bezier(0.4,0,0.2,1),margin_460ms_cubic-bezier(0.4,0,0.2,1),opacity_300ms_ease_200ms]';
const COMMENT_CLOSED_TRANSITION =
  '[transition:max-width_460ms_cubic-bezier(0.4,0,0.2,1),margin_460ms_cubic-bezier(0.4,0,0.2,1),opacity_200ms_ease]';

export const EvaluationVoteActions = ({
  vote,
  agreeRatio,
  commentCount,
  onVote,
  onCommentClick,
}: EvaluationVoteActionsProps) => {
  const isVoted = vote !== null;
  // 모션은 응답(비율·코멘트 수)을 받은 뒤 한 번에 시작한다. 응답 전에는 평가 전 모양 그대로 버튼만 막는다
  // (먼저 늘리면 코멘트 버튼 폭을 몰라 늘었다 줄어들거나 흔들린다)
  const isRevealed = isVoted && agreeRatio !== null && commentCount !== null;
  const shownVote = isRevealed ? vote : null;

  const getRatio = (type: ReviewVoteType) => {
    if (agreeRatio === null) return null;
    return type === 'agree' ? agreeRatio : 100 - agreeRatio;
  };

  return (
    <div
      aria-busy={isVoted && !isRevealed}
      className="flex items-center justify-end"
    >
      {VOTE_TYPES.map((type) => {
        const isMine = shownVote === type;
        const isHidden = shownVote !== null && !isMine;
        const ratio = isMine ? getRatio(type) : null;
        const label = ratio === null ? null : `${ratio}% ${VOTE_TEXT[type]}`;
        const Icon = type === 'agree' ? Agree18Icon : Disagree18Icon;

        return (
          <button
            key={type}
            type="button"
            disabled={isVoted}
            aria-pressed={vote === type}
            aria-label={
              vote === type
                ? `${label ?? VOTE_TEXT[type]}, 내 평가`
                : `${VOTE_TEXT[type]}해요`
            }
            onClick={() => onVote(type)}
            className={cn(
              'body2-m relative flex h-12 min-w-13.75 shrink-0 grow-0 items-center justify-center overflow-hidden rounded-full border-[1.5px] px-4 whitespace-nowrap motion-reduce:transition-none',
              'enabled:cursor-pointer enabled:active:scale-96',
              isHidden ? HIDDEN_VOTE_TRANSITION : VOTE_TRANSITION,
              type === 'disagree' && 'ml-3',
              isMine
                ? 'z-1 grow border-black bg-black text-white'
                : 'border-grey03 bg-white text-black',
              isMine && type === 'disagree' && 'ml-0',
              // 덮이는 버튼은 누른 버튼 쪽으로 자기 폭(55px)만큼 밀려 들어간다
              isHidden && 'invisible opacity-0',
              isHidden && (type === 'agree' ? '-mr-13.75' : '-ml-13.75')
            )}
          >
            <Icon className="size-5 shrink-0" aria-hidden="true" />
            <span
              aria-hidden="true"
              className={cn(
                'grid motion-reduce:transition-none',
                label
                  ? cn('grid-cols-[1fr] opacity-100', LABEL_OPEN_TRANSITION)
                  : cn('grid-cols-[0fr] opacity-0', LABEL_CLOSED_TRANSITION)
              )}
            >
              <span className="min-w-0 overflow-hidden">
                <span className="block pl-2">{label}</span>
              </span>
            </span>
          </button>
        );
      })}

      {/* 결과를 보이기 전에는 폭 0 으로 접어 두고 포커스도 막는다 */}
      <div
        inert={!isRevealed}
        className={cn(
          'flex shrink-0 overflow-hidden motion-reduce:transition-none',
          isRevealed
            ? cn('ml-3 max-w-35 opacity-100', COMMENT_OPEN_TRANSITION)
            : cn('ml-0 max-w-0 opacity-0', COMMENT_CLOSED_TRANSITION)
        )}
      >
        <CommentCountButton
          count={commentCount ?? 0}
          onClick={onCommentClick}
        />
      </div>
    </div>
  );
};
