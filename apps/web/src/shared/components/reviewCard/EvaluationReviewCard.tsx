// 컴포넌트 ReviewCard/EvaluationReviewCard — 리뷰 평가 화면의 카드
import { useId, useState, useEffect, useRef } from 'react';
import type { ReactionReviewResponse } from '@somesay/shared';
import cn from '@/utils/cn';
import { KeywordToggleButton } from '../buttons/KeywordToggleButton';
import type { ReviewVoteType } from '../buttons/ReviewVoteButton';
import { KeywordChip } from '../chips/KeywordChip';
import { EvaluationCardProfile } from '../profile/EvaluationCardProfile';
import { StarScore } from '../rating/StarScore';
import { EvaluationVoteActions } from './EvaluationVoteActions';
import { useMySkinProfile } from '@/shared/hooks';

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
  /** 내가 누른 평가. 평가 전이면 null */
  vote: ReviewVoteType | null;
  /** 공감 비율(%). 평가 응답을 받기 전에는 null */
  agreeRatio: number | null;
  /** 코멘트 수. 평가 응답을 받기 전에는 null */
  commentCount: number | null;
  onCommentClick: () => void;
  showRating: boolean;
};

export const EvaluationReviewCard = ({
  reviewContent,
  reviewChips,
  reviewRating,
  onVote,
  vote,
  agreeRatio,
  commentCount,
  onCommentClick,
  showRating,
  ...creatorProps
}: EvaluationReviewCardProps) => {
  const keywordsId = useId();
  const [isKeywordOpen, setIsKeywordOpen] = useState(false);
  const hasKeywords =
    reviewChips.positive.length > 0 || reviewChips.negative.length > 0;
  // 본문 아래에 더 읽을 내용이 남았을 때만 페이드를 덮는다
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hasMoreBelow, setHasMoreBelow] = useState(false);
  const updateFade = () => {
    const el = scrollRef.current;
    if (!el) return;
    setHasMoreBelow(el.scrollHeight - el.clientHeight - el.scrollTop > 1);
  };
  const { isMyAge, isMySkinTypeId } = useMySkinProfile();

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    // 영역(키워드 펼침)이나 글(글꼴 로드) 높이가 바뀌면 다시 확인한다
    const observer = new ResizeObserver(updateFade);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);

    return () => observer.disconnect();
  }, [reviewContent]);

  return (
    // 안쪽 여백·간격·본문 글자는 리뷰 평가 화면이 화면 높이별 단계로 내려 준다. 변수가 없으면(스토리북) 0단계 값
    <article
      aria-label="리뷰 평가 카드"
      className="border-grey02 flex h-full max-h-144.25 flex-col gap-(--eval-keyword-to-vote,0.75rem) rounded-2xl border bg-white p-(--eval-card-p,1.5rem) shadow-[0_0_4.375rem_rgb(0_0_0/0.05)]"
    >
      <div className="flex min-h-0 flex-1 flex-col gap-(--eval-profile-to-rating,1.5rem)">
        {/* 상단 크리에이터 프로필 */}
        {/* 버튼 모션과 같이 응답을 받은 뒤에 공개한다 (실패하면 다시 가려야 해서) */}
        {vote !== null && commentCount !== null ? (
          // 투표 후
          <EvaluationCardProfile
            evaluated={true}
            {...creatorProps}
            isMyAge={isMyAge}
            isMySkinTypeId={isMySkinTypeId}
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
          <div className="flex h-full min-h-0 flex-1 flex-col gap-(--eval-body-to-keyword,1rem)">
            {/* 리뷰 글 (남는 높이 안에서 스크롤) */}
            {reviewContent && (
              <div className="relative min-h-0">
                <div
                  ref={scrollRef}
                  onScroll={updateFade}
                  className="scrollbar-hide h-full overflow-y-auto"
                >
                  <p className="text-(length:--eval-body-size,0.9375rem) leading-(--eval-body-leading,1.7) font-medium whitespace-pre-line text-black">
                    {reviewContent}
                  </p>
                </div>
                {hasMoreBelow && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-9 bg-linear-to-b from-white/0 to-white"
                  />
                )}
              </div>
            )}

            {/* 키워드 칩 + 토글 버튼 */}
            {hasKeywords && (
              <div className="flex flex-1 shrink-0 flex-col gap-(--eval-body-to-keyword,1rem)">
                {/* 키워드 칩 나열 */}
                <div
                  id={keywordsId}
                  aria-hidden={!isKeywordOpen}
                  className={cn(
                    'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                    isKeywordOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="flex flex-col gap-2 pb-1">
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
                  </div>
                </div>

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
      <EvaluationVoteActions
        vote={vote}
        agreeRatio={agreeRatio}
        commentCount={commentCount}
        onVote={onVote}
        onCommentClick={onCommentClick}
      />
    </article>
  );
};
