import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  pickOptions,
  PRODUCT_SORT_LABELS,
  type ProductSortOption,
} from '@somesay/shared';
import {
  HorizontalCategoriesTab,
  PageHeader,
  SortBar,
} from '@/shared/components';
import { Back24Icon, Search24Icon } from '@/shared/icons';
import { useFetchCategories } from '@/shared/hooks';

const SORT_OPTIONS = pickOptions(PRODUCT_SORT_LABELS, [
  'RATING',
  'REVIEW',
  'PRICE',
]);

export const DaisoProductsPage = () => {
  const navigate = useNavigate();
  const { data: categoryGroups = [] } = useFetchCategories();

  const [selectedCategoryId, setSelectedCategoryId] = useState(0);
  const [currentSortValue, setCurrentSortValue] =
    useState<ProductSortOption>('RATING');

  const tabCategories = [
    { id: 0, label: '전체' },
    ...categoryGroups.map((c) => ({
      id: c.mainCategoryId,
      label: c.mainCategoryName,
    })),
  ];

  return (
    <div className="mt-18.5 flex min-h-dvh flex-col bg-white">
      {' '}
      <PageHeader
        left={
          <button
            type="button"
            aria-label="뒤로 가기"
            onClick={() => navigate(-1)}
          >
            <Back24Icon aria-hidden="true" />
          </button>
        }
        title="다이소 제품"
        right={[
          <button key="search" type="button" aria-label="검색">
            <Search24Icon aria-hidden="true" />
          </button>,
        ]}
      />
      <div className="px-4 pb-0.5">
        <HorizontalCategoriesTab
          categories={tabCategories}
          selectedId={selectedCategoryId}
          onSelect={setSelectedCategoryId}
          ariaLabel="다이소 제품 카테고리"
        />
      </div>
      <div className="pb-2.5">
        <SortBar
          count={0}
          sortOptions={SORT_OPTIONS}
          currentSortValue={currentSortValue}
          onSelectSort={setCurrentSortValue}
        />
      </div>
    </div>
  );
};
