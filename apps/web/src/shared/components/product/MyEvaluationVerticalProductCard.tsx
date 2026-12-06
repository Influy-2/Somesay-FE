//Product/내리뷰평가화면/세로형

import cn from '@/utils/cn';

interface MyEvaluationVerticalProductCardProps {
  productId: number;
  productImgUrl: string | null;
  productName: string;
  isSelected: boolean;
  onClick: (productId: number) => void;
}

export const MyEvaluationVerticalProductCard = ({
  productId,
  productImgUrl,
  productName,
  isSelected,
  onClick,
}: MyEvaluationVerticalProductCardProps) => {
  return (
    <button
      type="button"
      onClick={() => onClick(productId)}
      className={cn(
        'flex flex-col items-center gap-2',
        !isSelected && 'opacity-50'
      )}
    >
      <div
        className={cn(
          'size-15 overflow-hidden rounded-full',
          isSelected && 'border-[1.8px] border-black'
        )}
      >
        {productImgUrl && (
          <img
            src={productImgUrl}
            alt={productName}
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <span className="caption1-m line-clamp-1 w-15 text-center">
        {productName}
      </span>
    </button>
  );
};
