import { useEffect, useState } from 'react';

import { CTAButton, SkeletonText } from '@/shared/components';
import { useFetchReactionChips } from '@/shared/hooks';
import { useSnackbarStore } from '@/shared/stores';
import { useFadeInAfterPending } from '@/shared/hooks/useFadeInAfterPending';
import cn from '@/utils/cn';
import { KeywordSelectGroup } from './KeywordSelectGroup';
import { KeywordSelectStepSkeleton } from './KeywordSelectStepSkeleton';

interface KeywordSelectStepProps {
  productId: number;
  /** 상품 정보를 받기 전에는 undefined (제목을 스켈레톤으로 둔다) */
  productName: string | undefined;
  /** 고른 칩 ID를 화면에 보이는 순서대로 넘긴다. 0개도 허용 (PRD 10.1.5) */
  onStart: (chipIds: number[]) => void;
  /** 칩을 불러오지 못하면 이 화면을 쓸 수 없어 이전 화면으로 돌아간다 */
  onLoadError: () => void;
}

// 10.1.5 키워드(칩) 선택 — 평가를 시작하기 전에 공감하는 점을 고른다
export const KeywordSelectStep = ({
  productId,
  productName,
  onStart,
  onLoadError,
}: KeywordSelectStepProps) => {
  const { data: chips, isPending, isError } = useFetchReactionChips(productId);
  const showSnackbar = useSnackbarStore((state) => state.showSnackbar);
  const fadeIn = useFadeInAfterPending(isPending);

  // TODO: 상세 키워드 탭에서 이미 공감한 칩을 선택된 상태로 시작하고
  // '*이미 공감한 키워드는 선택된 상태예요.'를 보여 준다. 서버에 내 공감 여부가 생기면 반영한다.
  const [selectedChipIds, setSelectedChipIds] = useState<ReadonlySet<number>>(
    () => new Set()
  );

  useEffect(() => {
    if (!isError) return;
    showSnackbar('키워드를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
    onLoadError();
  }, [isError, showSnackbar, onLoadError]);

  const toggleChip = (chipId: number) =>
    setSelectedChipIds((prev) => {
      const next = new Set(prev);
      if (next.has(chipId)) next.delete(chipId);
      else next.add(chipId);
      return next;
    });

  const handleStart = () => {
    const visibleChips = [
      ...(chips?.positive ?? []),
      ...(chips?.negative ?? []),
    ];
    onStart(
      visibleChips
        .filter(({ chipId }) => selectedChipIds.has(chipId))
        .map(({ chipId }) => chipId)
    );
  };

  return (
    <div
      data-feature="F-0142"
      className="relative flex flex-col gap-10 px-4 pt-11 pb-28"
    >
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

      <div className="fixed bottom-0 left-1/2 flex w-full max-w-110 -translate-x-1/2 px-4 pt-2 pb-7.5">
        <CTAButton label="평가 시작하기" onClick={handleStart} />
      </div>
    </div>
  );
};
