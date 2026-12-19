import { useAuthGuard } from '@/shared/hooks';
import {
  CreatorRankingProfile,
  FeedbackMessage,
  MoreButton,
} from '@/shared/components';
import { useFetchCreatorRanking } from '@/shared/hooks';
import { useFadeInAfterPending } from '@/shared/hooks/useFadeInAfterPending';
import cn from '@/utils/cn';
import { CreatorRankingSkeleton } from './CreatorRankingSkeleton';
import { flattenPages } from '@somesay/shared';

// 30위까지만 노출합니다(기획 2.2.1).
const PAGE_SIZE = 10;
const CREATOR_RANKING_LIMIT = 30;

export const CreatorRankingsSection = () => {
  const query = useFetchCreatorRanking({ size: PAGE_SIZE });
  const creators = flattenPages(query.data).slice(0, CREATOR_RANKING_LIMIT);
  const canLoadMore =
    creators.length < CREATOR_RANKING_LIMIT && query.hasNextPage;

  // 더보기는 로그인 사용자에게만 허용합니다(기획).
  const guardAction = useAuthGuard();
  const loadMore = guardAction(() => {
    if (!canLoadMore || query.isFetchingNextPage) return;
    void query.fetchNextPage();
  });

  const fadeIn = useFadeInAfterPending(query.isPending);

  const renderCreators = () => {
    if (query.isPending) {
      return (
        <div
          role="status"
          aria-busy="true"
          aria-label="크리에이터 랭킹을 불러오는 중"
        >
          <CreatorRankingSkeleton />
        </div>
      );
    }

    if (query.isError && creators.length === 0) {
      return (
        <FeedbackMessage
          message="크리에이터 랭킹을 불러오지 못했어요."
          onAction={() => void query.refetch()}
          isError
          className="py-16"
        />
      );
    }

    if (creators.length === 0) {
      return (
        <FeedbackMessage
          message="크리에이터 랭킹이 없어요."
          className="py-16"
        />
      );
    }

    return (
      <div className={cn('flex flex-col gap-6 pt-6', fadeIn)}>
        <ol className="flex flex-col gap-8 px-4">
          {creators.map((creator) => (
            <li key={creator.creatorId} className="w-full list-none">
              <CreatorRankingProfile {...creator} />
            </li>
          ))}
        </ol>

        {/* 더보기 추가 로딩은 목록 하단에 1행만 (가이드 6-5) */}
        {query.isFetchingNextPage && (
          <div
            role="status"
            aria-busy="true"
            aria-label="크리에이터 랭킹을 더 불러오는 중"
          >
            <CreatorRankingSkeleton
              count={1}
              startRanking={creators.length + 1}
              className="py-0"
            />
          </div>
        )}

        {/* 다음 페이지 오류에는 재시도, 정상 상태에는 더보기를 표시합니다. */}
        {query.isFetchNextPageError ? (
          <div className="px-4">
            <FeedbackMessage
              message="크리에이터 랭킹을 더 불러오지 못했어요."
              onAction={loadMore}
              isError
              className="py-16"
            />
          </div>
        ) : (
          canLoadMore && (
            <div className="px-4">
              <MoreButton
                text={
                  query.isFetchingNextPage
                    ? '크리에이터 랭킹을 불러오는 중'
                    : '크리에이터 신뢰도 랭킹 더보기'
                }
                onClick={loadMore}
                disabled={query.isFetchingNextPage}
              />
            </div>
          )
        )}
      </div>
    );
  };

  return (
    <section
      data-feature={['F-0021', 'F-0022']}
      aria-label="크리에이터 신뢰도 랭킹"
    >
      {renderCreators()}
    </section>
  );
};
