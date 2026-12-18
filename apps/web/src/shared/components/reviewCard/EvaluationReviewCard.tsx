// 컴포넌트 ReviewCard/EvaluationReviewCard — 리뷰 평가 화면의 카드
import { useId, useState, useEffect, useRef } from 'react';
import cn from '@/utils/cn';
import type { ReactionReviewResponse } from '@somesay/shared';

import { KeywordToggleButton } from '../buttons/KeywordToggleButton';
import { ReviewVoteButton } from '../buttons/ReviewVoteButton';
import type { ReviewVoteType } from '../buttons/ReviewVoteButton';
import { KeywordChip } from '../chips/KeywordChip';
import { EvaluationCardProfile } from '../profile/EvaluationCardProfile';
import { StarScore } from '../rating/StarScore';

const LINE_HEIGHT_PX = 15 * 1.7; // text-[.9375rem] (15px) * leading-[1.7] = 25.5px
// TODO: 10.1.2 평가 후 모양(크리에이터 공개, 공감 비율, 코멘트 수)은 다음 작업에서 더한다
type EvaluationReviewCardProps = Pick<
  ReactionReviewResponse,
  | 'reviewContent'
  | 'reviewChips'
  | 'reviewRating'
  | 'creatorId'
  | 'creatorName'
  | 'creatorProfileImgUrl'
  | 'creatorAge'
  | 'creatorSkinTypes'
> & {
  onVote: (type: ReviewVoteType) => void;
  isVoted: boolean;
  showRating: boolean;
  enableScroll: boolean;
};

export const EvaluationReviewCard = ({
  reviewContent,
  reviewChips,
  reviewRating,
  onVote,
  isVoted,
  showRating,
  enableScroll,
  ...creatorProps
}: EvaluationReviewCardProps) => {
  const keywordsId = useId();
  const [isKeywordOpen, setIsKeywordOpen] = useState(false);
  const hasKeywords =
    reviewChips.positive.length > 0 || reviewChips.negative.length > 0;
  const [maxLines, setMaxLines] = useState<number>(9);

  const contentContainerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (enableScroll || !contentContainerRef.current) return;
    const el = contentContainerRef.current;
    const updateLines = () => {
      // 텍스트 래퍼가 차지할 수 있는 실제 높이 / 한 줄 높이
      const availableHeight = el.clientHeight;
      const calculated = Math.max(
        1,
        Math.floor(availableHeight / LINE_HEIGHT_PX)
      );
      setMaxLines(calculated);
    };

    const observer = new ResizeObserver(updateLines);
    observer.observe(el);
    updateLines();

    return () => observer.disconnect();
  }, [enableScroll, isKeywordOpen]);

  return (
    <article
      aria-label="리뷰 평가 카드"
      className="border-grey02 flex h-full max-h-144.25 flex-col gap-5 rounded-2xl border bg-white p-6 shadow-[0_0_4.375rem_rgb(0_0_0/0.05)]"
    >
      <div className="flex min-h-0 flex-1 flex-col gap-6">
        {/* 상단 크리에이터 프로필 */}
        {isVoted ? (
          // 투표 후
          // TODO: 링크와 구독자수 임시
          <EvaluationCardProfile
            evaluated={true}
            {...creatorProps}
            creatorYoutubeLink={''}
            creatorSubscriberNum={30000}
          />
        ) : (
          // 투표 전 마스킹 상태
          <EvaluationCardProfile evaluated={false} />
        )}

        <div className="flex min-h-0 flex-1 flex-col gap-1.5">
          {showRating && reviewRating !== null && (
            <StarScore rating={reviewRating} />
          )}

          {/* 카드 하단 글 + 키워드*/}
          <div className="flex h-full min-h-0 flex-1 flex-col gap-4">
            {/* 리뷰 글 (남는 높이를 측정하는 래퍼) */}
            {reviewContent && (
              <div
                ref={contentContainerRef}
                className={cn(
                  !enableScroll && 'min-h-0 flex-1 overflow-hidden'
                )}
              >
                <p
                  style={
                    !enableScroll
                      ? {
                          display: '-webkit-box',
                          WebkitLineClamp: maxLines,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }
                      : undefined
                  }
                  className="text-[.9375rem] leading-[1.7] font-medium whitespace-pre-line text-black"
                >
                  {reviewContent}
                </p>
              </div>
            )}

            {/* 키워드 칩 + 토글 버튼 */}
            {hasKeywords && (
              <div className="flex shrink-0 flex-col gap-4">
                {/* 키워드 칩 나열 */}
                {isKeywordOpen && (
                  <div id={keywordsId} className="flex flex-col gap-2">
                    {reviewChips.positive.length > 0 && (
                      <ul
                        aria-label="좋았던 점"
                        className="flex flex-wrap gap-1.5"
                      >
                        {reviewChips.positive.map(({ chipId, chipName }) => (
                          <li key={chipId}>
                            <KeywordChip label={chipName} type="good" />
                          </li>
                        ))}
                      </ul>
                    )}
                    {reviewChips.negative.length > 0 && (
                      <ul
                        aria-label="아쉬운 점"
                        className="flex flex-wrap gap-1.5"
                      >
                        {reviewChips.negative.map(({ chipId, chipName }) => (
                          <li key={chipId}>
                            <KeywordChip label={chipName} type="bad" />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {/* 토글 버튼 */}
                <KeywordToggleButton
                  isOpen={isKeywordOpen}
                  onClick={() => setIsKeywordOpen((prev) => !prev)}
                  controlsId={keywordsId}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 하단 투표 버튼 */}
      <div className="flex justify-end gap-3">
        <ReviewVoteButton type="agree" onClick={onVote} />
        <ReviewVoteButton type="disagree" onClick={onVote} />
      </div>
    </article>
  );
};
