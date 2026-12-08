import { useEffect, useState } from 'react';

import { getRankingTabPath } from '@/features/ranking';
import {
  CreatorRankingProfile,
  MoreButton,
  Tooltip,
} from '@/shared/components';
import { useFetchHomeCreatorRanking, useMySkinProfile } from '@/shared/hooks';
import { Help16Icon } from '@/shared/icons';
import { useFadeInAfterPending } from '@/shared/hooks/useFadeInAfterPending';
import cn from '@/utils/cn';
import { CreatorRankingSectionSkeleton } from './CreatorRankingSectionSkeleton';

const CREATOR_RANKING_TOOLTIP_ID = 'creator-ranking-guide';
const CREATOR_RANKING_TOOLTIP_DURATION_MS = 5000;

export const CreatorRankingSection = () => {
  const { data: creatorRankingData, isPending } = useFetchHomeCreatorRanking();
  const fadeIn = useFadeInAfterPending(isPending);
  const { isMyAge, isMySkinTypeId } = useMySkinProfile();
  const [isTooltipVisible, setIsTooltipVisible] = useState(true);

  useEffect(() => {
    if (!isTooltipVisible) return;

    const timer = window.setTimeout(() => {
      setIsTooltipVisible(false);
    }, CREATOR_RANKING_TOOLTIP_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [isTooltipVisible]);

  return (
    <section
      data-feature="F-0010"
      aria-labelledby="creator-ranking-title"
      aria-busy={isPending}
      className="flex w-full flex-col items-center justify-center gap-5 px-4"
    >
      <div className="flex w-full items-center gap-1.5">
        <h2 id="creator-ranking-title" className="headline4">
          크리에이터 신뢰도 랭킹
        </h2>
        {/* 툴팁을 도움말 버튼에 붙인다. 꼬리 끝(오른쪽에서 24px)이 버튼 중앙을 가리키도록 그만큼 민다 */}
        <span className="relative flex">
          <button
            type="button"
            className="cursor-pointer"
            aria-label="크리에이터 신뢰도 랭킹 설명 보기"
            aria-expanded={isTooltipVisible}
            aria-controls={CREATOR_RANKING_TOOLTIP_ID}
            aria-describedby={
              isTooltipVisible ? CREATOR_RANKING_TOOLTIP_ID : undefined
            }
            onClick={() => setIsTooltipVisible(true)}
          >
            <Help16Icon className="text-grey05 size-4" aria-hidden="true" />
          </button>
          <Tooltip
            id={CREATOR_RANKING_TOOLTIP_ID}
            // 한 줄이면 화면 폭을 넘어 두 줄로 나눈다
            label={`이 크리에이터의 리뷰에\n사용자들이 많이 공감했어요`}
            isVisible={isTooltipVisible}
            variant="withClose"
            arrow="bottomRight"
            onClose={() => setIsTooltipVisible(false)}
            className="right-1/2 bottom-full mb-1.5 translate-x-6"
          />
        </span>
      </div>
      <div className="flex w-full flex-col items-center justify-center gap-5">
        {isPending ? (
          <div
            role="status"
            aria-busy="true"
            aria-label="크리에이터 랭킹을 불러오는 중"
            className="self-stretch"
          >
            <CreatorRankingSectionSkeleton />
          </div>
        ) : (
          <ol
            className={cn(
              'flex flex-col items-start gap-6 self-stretch py-0',
              fadeIn
            )}
          >
            {creatorRankingData?.map((creator) => (
              <li key={creator.creatorId} className="w-full">
                <CreatorRankingProfile
                  {...creator}
                  isMyAge={isMyAge}
                  isMySkinTypeId={isMySkinTypeId}
                />
              </li>
            ))}
          </ol>
        )}
        <MoreButton to={getRankingTabPath('creators')} text="순위 더보기" />
      </div>
    </section>
  );
};
