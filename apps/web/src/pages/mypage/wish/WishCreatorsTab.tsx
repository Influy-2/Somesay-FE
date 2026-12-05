import {
  WishCreatorList,
  WishCreatorListSkeleton,
  WishLoadMore,
  useWishCreators,
} from '@/features/myPage';
import { SkeletonText } from '@/shared/components';

export const WishCreatorsTab = () => {
  const { count, listProps, loadMoreProps } = useWishCreators();

  return (
    <section
      data-feature="F-0061"
      aria-label="찜한 크리에이터"
      className="flex flex-col gap-5 pt-5"
    >
      <p className="body2-m text-grey08 px-4" aria-live="polite">
        {/* 개수는 응답에서 와서 로딩 중엔 문구째 스켈레톤 (가이드 6-1) */}
        {listProps.isLoading ? (
          <SkeletonText typo="body2-m" className="w-10" />
        ) : (
          `${count.toLocaleString()}명`
        )}
      </p>
      <WishCreatorList {...listProps} />
      <WishLoadMore
        {...loadMoreProps}
        skeleton={<WishCreatorListSkeleton count={1} />}
      />
    </section>
  );
};
