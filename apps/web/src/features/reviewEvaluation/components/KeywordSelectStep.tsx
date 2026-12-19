import { useState } from 'react';

import { CTAButton, FeedbackMessage, SkeletonText } from '@/shared/components';
import { useFetchReactionChips } from '@/shared/hooks';
import { useFadeInAfterPending } from '@/shared/hooks/useFadeInAfterPending';
import cn from '@/utils/cn';
import { KeywordSelectGroup } from './KeywordSelectGroup';
import { KeywordSelectStepSkeleton } from './KeywordSelectStepSkeleton';

interface KeywordSelectStepProps {
  productId: number;
  /** 상품 정보를 받기 전에는 undefined (제목을 스켈레톤으로 둔다) */
  productName: string | undefined;
  /** 고른 칩 ID를 화면에 보이는 순서대로 넘긴다 */
  onStart: (chipIds: number[]) => void;
  /** 상품 조회 실패. 제목을 그릴 수 없어 칩과 함께 다시 시도로 안내한다 */
  isProductError: boolean;
  onRetryProduct: () => void;
}

// 10.1.5 키워드(칩) 선택 — 평가를 시작하기 전에 공감하는 점을 고른다
export const KeywordSelectStep = ({
  productId,
  productName,
  onStart,
  isProductError,
  onRetryProduct,
}: KeywordSelectStepProps) => {
  const {
    data: chips,
    isPending,
    isError: isChipsError,
    refetch: refetchChips,
  } = useFetchReactionChips(productId);
  const fadeIn = useFadeInAfterPending(isPending);

  // TODO: 상세 키워드 탭에서 이미 공감한 칩을 선택된 상태로 시작하고
  // '*이미 공감한 키워드는 선택된 상태예요.'를 보여 준다. 서버에 내 공감 여부가 생기면 반영한다.
  const [selectedChipIds, setSelectedChipIds] = useState<ReadonlySet<number>>(
    () => new Set()
  );

  const isError = isProductError || isChipsError;
  const hasNoChips =
    chips !== undefined &&
    chips.positive.length === 0 &&
    chips.negative.length === 0;
  // PRD(10.1.5)는 0개 시작을 허용하지만 서버가 지금은 400(CHIP_REQUIRED)을 준다.
  // 서버가 0개를 허용하면 selectedChipIds 조건만 뺀다 (useReviewEvaluation 의 TODO 참고)
  const canStart =
    chips !== undefined && !isError && !hasNoChips && selectedChipIds.size > 0;

  // 실패한 조회만 다시 받는다
  const retry = () => {
    if (isProductError) onRetryProduct();
    if (isChipsError) void refetchChips();
  };

  const toggleChip = (chipId: number) =>
    setSelectedChipIds((prev) => {
      const next = new Set(prev);
      if (next.has(chipId)) next.delete(chipId);
      else next.add(chipId);
      return next;
    });

  const handleStart = () => {
    onStart([...selectedChipIds].sort((a, b) => a - b));
  };

  return (
    <div
      data-feature="F-0142"
      className="relative flex flex-col gap-10 px-4 pt-11 pb-28"
    >
      {isError ? (
        <FeedbackMessage
          message="키워드를 불러오지 못했어요. 잠시 후 다시 시도해 주세요."
          onAction={retry}
          isError
          tone="onDark"
          className="py-16"
        />
      ) : (
        <>
          {productName === undefined ? (
            // 로딩 안내(status)는 칩 골격 한 곳에서만 한다
            <div aria-hidden="true">
              <SkeletonText typo="headline4" lines={2} />
            </div>
          ) : (
            <h2 className="headline4 text-white">
              ‘{productName}’ 의
              <br />
              어떤 점에 공감하시나요?
            </h2>
          )}

          {isPending || !chips ? (
            <KeywordSelectStepSkeleton />
          ) : hasNoChips ? (
            <FeedbackMessage
              message="아직 평가할 키워드가 없어요."
              tone="onDark"
              className="py-16"
            />
          ) : (
            <div className={cn('flex flex-col gap-10', fadeIn)}>
              {chips.positive.length > 0 && (
                <KeywordSelectGroup
                  type="good"
                  chips={chips.positive}
                  selectedChipIds={selectedChipIds}
                  onToggle={toggleChip}
                />
              )}
              {chips.negative.length > 0 && (
                <KeywordSelectGroup
                  type="bad"
                  chips={chips.negative}
                  selectedChipIds={selectedChipIds}
                  onToggle={toggleChip}
                />
              )}
            </div>
          )}
        </>
      )}

      <div className="fixed bottom-0 left-1/2 flex w-full max-w-110 -translate-x-1/2 px-4 pt-2 pb-7.5">
        <CTAButton
          label="평가 시작하기"
          onClick={handleStart}
          disabled={!canStart}
        />
      </div>
    </div>
  );
};
