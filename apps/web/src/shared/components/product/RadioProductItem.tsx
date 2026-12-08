//Product/RadioProductItem

import { memo } from 'react';
import { RadioOnIcon, RadioOffIcon } from '@/shared/icons';

type RadioProductItemProps = {
  productId: number;
  productImgUrl: string | null;
  brandName: string;
  productName: string;
  isSelected: boolean;
  isAlreadyAdded?: boolean;
  onClick: (productId: number) => void;
  onAlreadyAdded?: () => void;
};

export const RadioProductItem = memo(
  ({
    productId,
    productImgUrl,
    brandName,
    productName,
    isSelected,
    isAlreadyAdded = false,
    onClick,
    onAlreadyAdded,
  }: RadioProductItemProps) => {
    const handleClick = () => {
      if (isAlreadyAdded) {
        onAlreadyAdded?.();
        return;
      }
      onClick(productId);
    };

    return (
      // 구분선은 피그마처럼 아이템이 그린다. 목록 마지막(position=Last)은 선 없음
      <li className="group px-4">
        <button
          type="button"
          onClick={handleClick}
          className="border-grey03 flex w-full items-center justify-between gap-5 py-3.5 group-not-last:border-b"
        >
          <div className="flex min-w-0 flex-1 items-start gap-3">
            <div className="bg-grey02 border-grey02 aspect-39/44 w-18 shrink-0 overflow-hidden rounded-lg border">
              {productImgUrl && (
                <img
                  src={productImgUrl}
                  alt={productName}
                  className="size-full object-cover"
                  // 무한 스크롤 목록이라 화면 밖 이미지까지 한 번에 받지 않고, 디코딩이 스크롤을 막지 않게 합니다.
                  loading="lazy"
                  decoding="async"
                />
              )}
            </div>
            <div className="body2-m flex min-w-0 flex-col gap-1 text-left text-black">
              <p className="truncate">{brandName}</p>
              <p className="line-clamp-2">{productName}</p>
            </div>
          </div>

          {isAlreadyAdded ? (
            <RadioOnIcon className="shrink-0 opacity-15" />
          ) : isSelected ? (
            <RadioOnIcon className="shrink-0" />
          ) : (
            <RadioOffIcon className="shrink-0" />
          )}
        </button>
      </li>
    );
  }
);
