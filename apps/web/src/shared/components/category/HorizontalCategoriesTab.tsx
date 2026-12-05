// 1.5 상품 목록의 카테고리 탭 컴포넌트 — 탭 하나는 피그마 Chips/Category
import cn from '@/utils/cn';

interface TabCategoryType {
  id: number;
  label: string;
}
interface HorizontalCategoriesTabProps {
  categories: TabCategoryType[];
  selectedId: number;
  onSelect: (id: number) => void;
  ariaLabel: string;
}

export const HorizontalCategoriesTab = ({
  categories,
  selectedId,
  onSelect,
  ariaLabel,
}: HorizontalCategoriesTabProps) => {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="scrollbar-hide flex items-center gap-2 self-stretch overflow-x-auto"
    >
      {categories.map((category) => (
        <button
          key={category.id}
          role="tab"
          type="button"
          aria-selected={selectedId === category.id}
          onClick={() => onSelect(category.id)}
          className={cn(
            'body2-m flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-solid px-3 py-1.5 whitespace-nowrap',
            selectedId === category.id
              ? 'border-black text-black'
              : 'border-grey02 text-grey06'
          )}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
};
