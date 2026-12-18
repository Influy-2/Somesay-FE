import { useEffect } from 'react';

import type { ReactionReviewResponse } from '@somesay/shared';

import { EvaluationReviewCard } from '@/shared/components';
import { useCarousel } from '@/shared/hooks/useCarousel';
import cn from '@/utils/cn';
import { useReviewEvaluationVotes } from '../hooks/useReviewEvaluationVotes';

interface ReviewEvaluationCarouselProps {
  /** 서버가 준 순서 그대로 보여 준다 */
  reviews: ReactionReviewResponse[];
}

// 10.1.4 리뷰를 좌우로 넘기며 평가하는 캐러셀. 첫 카드에서 왼쪽, 마지막 카드에서 오른쪽으로는 넘어가지 않는다 (loop 없음)
export const ReviewEvaluationCarousel = ({
  reviews,
}: ReviewEvaluationCarouselProps) => {
  const { emblaRef, emblaApi, selectedIndex } = useCarousel({
    options: { align: 'center' },
  });

  const { submitVote, getVoteState } = useReviewEvaluationVotes();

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

  return (
    <section
      data-feature="F-0141"
      aria-label="평가할 리뷰"
      aria-roledescription="carousel"
      className="flex min-h-0 flex-1 flex-col"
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
                  // TODO: 코멘트 바텀시트를 만들면 연다
                  onCommentClick={() => {}}
                  showRating={true}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
