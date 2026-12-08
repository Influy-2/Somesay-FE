import { useState } from 'react';
import { Link } from 'react-router';
import type { MainCategoryResponse } from '@somesay/shared';
import { ArrowRight16Icon } from '@/shared/icons';
import cn from '@/utils/cn';
import { PATH } from '@/routes/path';

interface CategoryAccordionProps {
  category: MainCategoryResponse;
}

export const CategoryAccordion = ({ category }: CategoryAccordionProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const subListId = `subcategory-list-${category.mainCategoryId}`;

  const toggleAccordion = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <li className="list-none">
      <div className="flex items-center px-4">
        <button
          data-feature="F-0044"
          type="button"
          onClick={toggleAccordion}
          aria-expanded={isOpen}
          aria-controls={subListId}
          className="flex w-full cursor-pointer items-center justify-between"
        >
          <div className="flex items-center gap-3">
            {category.mainCategoryImgUrl ? (
              <img
                src={category.mainCategoryImgUrl}
                alt=""
                className="bg-grey04 size-9 rounded-full object-cover"
              />
            ) : (
              <span
                className="bg-grey04 size-9 shrink-0 rounded-full"
                aria-hidden="true"
              />
            )}
            {/* 피그마 Accordion/Category는 열림·닫힘 모두 Subhead_sb */}
            <span className="subhead-sb">{category.mainCategoryName}</span>
          </div>
        </button>
        <Link
          data-feature="F-0045"
          to={`${PATH.CATEGORIES.BASE}/${category.mainCategoryId}`}
          aria-label={`${category.mainCategoryName} 전체보기 페이지로 이동`}
        >
          <ArrowRight16Icon className="text-black" aria-hidden="true" />
        </Link>
      </div>

      {/* 소분류 목록 렌더링 */}
      <ul
        data-feature="F-0045"
        id={subListId}
        role="region"
        className={cn('flex flex-col gap-6 px-8 pt-6', !isOpen && 'hidden')}
      >
        {category.subCategories.map((sub) => (
          <li key={sub.subCategoryId}>
            <Link
              to={`${PATH.CATEGORIES.BASE}/${category.mainCategoryId}?subcategory=${sub.subCategoryId}`}
              className="body2-m cursor-pointer"
            >
              {sub.subCategoryName}
            </Link>
          </li>
        ))}
      </ul>
      <hr className="border-grey03 mx-4 my-7 border-t" aria-hidden="true" />
    </li>
  );
};
