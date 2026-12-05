//Product/SelectedItem

import { CircleX20Icon } from '@/shared/icons';

type SelectedItemProps = {
  productId: number;
  productImgUrl: string | null;
  brandName: string;
  productName: string;
  onRemove: (productId: number) => void;
};

export const SelectedItem = ({
  productId,
  productImgUrl,
  brandName,
  productName,
  onRemove,
}: SelectedItemProps) => {
  return (
    <div className="flex shrink-0 flex-col items-center">
      <div className="relative w-20">
        <div className="bg-grey02 border-grey02 aspect-39/44 w-full overflow-hidden rounded-lg border">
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
        <button
          type="button"
          onClick={() => onRemove(productId)}
          className="absolute top-1 right-1"
          aria-label="선택 취소"
        >
          <CircleX20Icon />
        </button>
      </div>
      <p className="caption1-m text-grey09 mt-2 line-clamp-2 w-20">
        {`[${brandName}] ${productName}`}
      </p>
    </div>
  );
};
