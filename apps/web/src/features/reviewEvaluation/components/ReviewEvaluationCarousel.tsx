import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import type { ReactionReviewResponse } from '@somesay/shared';

import { apiKey } from '@/shared/api';
import { EvaluationReviewCard } from '@/shared/components';
import { useCarousel } from '@/shared/hooks/useCarousel';
import cn from '@/utils/cn';
import { useReviewCommentDrafts } from '../hooks/useReviewCommentDrafts';
import { ReviewCommentBar } from './ReviewCommentBar';
import { ReviewEvaluationCommentSheet } from './ReviewEvaluationCommentSheet';

import type { ReviewEvaluationVotes } from '../hooks/useReviewEvaluationVotes';

interface ReviewEvaluationCarouselProps {
  /** 서버가 준 순서 그대로 보여 준다 */
  reviews: ReactionReviewResponse[];
  /** 완료 화면(10.2.3)에서도 평가 결과를 써야 해 페이지가 들고 내려 준다 */
  votes: ReviewEvaluationVotes;
  /** 스켈레톤 다음에 나타나는 페이드인 */
  className?: string;
}

// 10.1.4 리뷰를 좌우로 넘기며 평가하는 캐러셀. 첫 카드에서 왼쪽, 마지막 카드에서 오른쪽으로는 넘어가지 않는다 (loop 없음)
export const ReviewEvaluationCarousel = ({
  reviews,
  votes,
  className,
}: ReviewEvaluationCarouselProps) => {
  const { emblaRef, emblaApi, selectedIndex } = useCarousel({
    options: { align: 'center', containScroll: false },
  });

  const { submitVote, getVoteState, addComment, removeComment } = votes;
  const {
    getDraft,
    changeDraft,
    submitDraft,
    isPosting,
    hasPosted,
    clearPosted,
  } = useReviewCommentDrafts();
  const queryClient = useQueryClient();

  // 닫히는 동안에도 제목의 코멘트 수가 0 으로 바뀌지 않게, 연 리뷰는 닫아도 남겨 둔다
  const [sheetReviewId, setSheetReviewId] = useState<number | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  // 시트는 닫혀도 마운트돼 있어 같은 리뷰를 다시 열면 목록을 다시 받지 않는다.
  // 새로 쓴 코멘트가 보이도록 그 리뷰 목록만 낡은 것으로 표시해 다시 받게 한다
  const refetchComments = (reviewId: number) => {
    void queryClient.invalidateQueries({
      queryKey: apiKey('/api/v1/reviews/{reviewId}/comments', {
        path: { reviewId },
      }),
    });
  };
  const openCommentSheet = (reviewId: number) => {
    refetchComments(reviewId);
    setSheetReviewId(reviewId);
    setIsSheetOpen(true);
  };
  const sheetCommentCount =
    sheetReviewId === null
      ? 0
      : (getVoteState(sheetReviewId).commentCount ?? 0);

  // 평가 전 카드는 크리에이터를 가려 프로필 사진을 그리지 않아서, 공개되는 순간에야 사진을 받기 시작해 늦게 뜬다.
  // 받은 리뷰의 사진을 미리 받아 두어 공개 전환과 함께 바로 보이게 한다
  useEffect(() => {
    reviews.forEach(({ creatorProfileImgUrl }) => {
      if (!creatorProfileImgUrl) return;
      const image = new Image();
      image.src = creatorProfileImgUrl;
    });
  }, [reviews]);

  const isFirst = selectedIndex === 0;
  const isLast = selectedIndex === reviews.length - 1;

  const selectedReview = reviews[selectedIndex];
  // 공감·반대 응답을 받아 크리에이터가 공개된 카드에만, 리뷰마다 1개까지 코멘트를 쓸 수 있다
  const canComment =
    selectedReview !== undefined &&
    getVoteState(selectedReview.reviewId).commentCount !== null &&
    !hasPosted(selectedReview.reviewId);

  // 게시 응답을 기다리는 사이 카드를 넘겼을 수 있어, 누른 카드 기준으로 다음 카드를 정한다. 마지막 카드면 머문다
  const goNextFrom = (index: number) => {
    if (index < reviews.length - 1) emblaApi?.scrollTo(index + 1);
  };

  return (
    <section
      data-feature="F-0141"
      aria-label="평가할 리뷰"
      aria-roledescription="carousel"
      className={cn('flex min-h-0 flex-1 flex-col', className)}
    >
      {/* 스크린 리더용: 스와이프만으로는 키보드·낭독기 사용자가 넘길 수 없어 보이지 않는 이동 버튼을 둔다 */}
      <div className="sr-only">
        <button
          type="button"
          onClick={() => emblaApi?.scrollPrev()}
          disabled={isFirst}
        >
          이전 리뷰
        </button>
        <button
          type="button"
          onClick={() => emblaApi?.scrollNext()}
          disabled={isLast}
        >
          다음 리뷰
        </button>
        <p aria-live="polite">
          {reviews.length}개 중 {selectedIndex + 1}번째 리뷰
        </p>
      </div>

      {/* Carousel component */}
      <div ref={emblaRef} className="min-h-0 flex-1 overflow-hidden">
        <ul className="flex h-full">
          {reviews.map((review, index) => {
            const isSelected = index === selectedIndex;
            return (
              <li
                key={review.reviewId}
                data-feature={['F-0138', 'F-0139']}
                aria-roledescription="slide"
                // 보고 있는 카드만 누를 수 있게 하고, 옆 카드는 흐리게 보여 준다 (피그마 opacity 30)
                inert={!isSelected}
                className={cn(
                  // 카드 양옆 0.4375rem씩 = 카드 사이 0.875rem, 화면 양끝에 옆 카드가 조금 보인다
                  'h-full min-w-0 shrink-0 grow-0 basis-[calc(100%-1.75rem)] px-1.75 transition-opacity',
                  !isSelected && 'opacity-30'
                )}
              >
                <EvaluationReviewCard
                  creatorId={review.creatorId}
                  creatorName={review.creatorName}
                  creatorProfileImgUrl={review.creatorProfileImgUrl}
                  creatorAge={review.creatorAge}
                  creatorSkinTypes={review.creatorSkinTypes}
                  reviewContent={review.reviewContent}
                  reviewRating={review.reviewRating}
                  reviewChips={review.reviewChips}
                  {...getVoteState(review.reviewId)}
                  onVote={(vote) => submitVote(review.reviewId, vote)}
                  onCommentClick={() => openCommentSheet(review.reviewId)}
                  showRating={true}
                />
              </li>
            );
          })}
        </ul>
      </div>

      {canComment && (
        <ReviewCommentBar
          {...getDraft(selectedReview.reviewId)}
          isPosting={isPosting(selectedReview.reviewId)}
          onChange={(value) => changeDraft(selectedReview.reviewId, value)}
          onSubmit={() =>
            submitDraft(selectedReview.reviewId, () =>
              addComment(selectedReview.reviewId)
            )
          }
          onSubmitAndNext={() => {
            const index = selectedIndex;
            return submitDraft(selectedReview.reviewId, () => {
              addComment(selectedReview.reviewId);
              goNextFrom(index);
            });
          }}
          onNext={() => goNextFrom(selectedIndex)}
        />
      )}

      <ReviewEvaluationCommentSheet
        reviewId={sheetReviewId}
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        commentCount={sheetCommentCount}
        onCommentDeleted={(reviewId) => {
          removeComment(reviewId);
          clearPosted(reviewId);
        }}
        newComment={{
          ...(sheetReviewId === null
            ? { value: '', error: null }
            : getDraft(sheetReviewId)),
          hasPosted: sheetReviewId !== null && hasPosted(sheetReviewId),
          onChange: (value) => {
            if (sheetReviewId !== null) changeDraft(sheetReviewId, value);
          },
          onSubmit: () => {
            if (sheetReviewId === null) return null;
            const reviewId = sheetReviewId;
            return submitDraft(reviewId, () => {
              addComment(reviewId);
              // 시트에서 쓴 코멘트가 바로 목록 맨 위(내댓글)에 오도록 다시 받는다
              refetchComments(reviewId);
            });
          },
        }}
      />
    </section>
  );
};
