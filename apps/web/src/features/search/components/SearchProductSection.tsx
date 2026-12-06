import { SortBar, SearchResultsProductCard } from '@/shared/components';
import {
  pickOptions,
  PRODUCT_SORT_LABELS,
  type ProductCard,
} from '@somesay/shared';

import type { ProductSearchSortOptionType } from '../types/search.types';
import { NoResultMessage } from './NoResultMessage';

const PRODUCT_SORT_OPTIONS = pickOptions(PRODUCT_SORT_LABELS, [
  'RATING',
  'PRICE',
  'PRICE_HIGH',
]);

interface SearchProductSectionProps {
  products: ProductCard[];
  onHeartToggle: (productId: number) => void;
  sortBy: ProductSearchSortOptionType;
  onSortChange: (value: ProductSearchSortOptionType) => void;
}

export const SearchProductSection = ({
  products,
  onHeartToggle,
  sortBy,
  onSortChange,
}: SearchProductSectionProps) => {
  if (products.length === 0) {
    return <NoResultMessage />;
  }

  return (
    <>
      <SortBar
        count={products.length}
        sortOptions={PRODUCT_SORT_OPTIONS}
        currentSortValue={sortBy}
        onSelectSort={(value) =>
          onSortChange(value as ProductSearchSortOptionType)
        }
      />
      <ul
        className="mt-6 flex flex-col gap-6"
        aria-label="일치하는 제품 검색 결과"
      >
        {products.map((product) => (
          <li key={product.productId}>
            <SearchResultsProductCard
              product={product}
              onHeartToggle={onHeartToggle}
            />
          </li>
        ))}
      </ul>
    </>
  );
};
