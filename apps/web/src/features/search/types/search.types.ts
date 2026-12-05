import {
  SubCategoryItemResponse,
  FilterGroupType,
  type ProductSearchSortType,
  type ProductSortOption,
  type ReviewSearchSortType,
  type ReviewSortOption,
} from '@somesay/shared';

export type SearchTabType = 'product' | 'review';
// 서버 정렬 값 중 라벨이 있는 것만 고른다. 피그마에 관련도순이 없어 기본값 RELEVANCE는 빠진다
export type ProductSearchSortOptionType = Extract<
  ProductSearchSortType,
  ProductSortOption
>;
export type ReviewSearchSortOptionType = Extract<
  ReviewSearchSortType,
  ReviewSortOption
>;
export type SearchFilterGroupType = Exclude<FilterGroupType, 'skinConcern'>;
export interface RecentSearchItemType {
  id: string;
  query: string;
}

export interface SelectedFiltersType {
  skinType: string[];
  effect: string[];
  category: SubCategoryItemResponse[];
}

export type FilterOptionType = string | SubCategoryItemResponse;
