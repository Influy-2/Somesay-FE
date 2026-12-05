// Product/RemovableProdctItem

import { useState } from 'react';
import { CircleMinus24Icon } from '@/shared/icons';
import { Modal } from '../modal/Modal';
type RemovableProductItemProps = {
  productId: number;
  productImgUrl: string | null;
  brandName: string;
  productName: string;
  onDelete: (productId: number) => void;
  type: 'good' | 'bad';
};

export const RemovableProductItem = ({
  productId,
  productImgUrl,
  brandName,
  productName,
  onDelete,
  type,
}: RemovableProductItemProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const description =
    type === 'good'
      ? '잘 맞는 상품에서 삭제하시겠어요?'
      : '안 맞는 상품에서 삭제하시겠어요?';

  return (
    <>
      {/* 구분선은 피그마처럼 아이템이 그린다. 목록 마지막(position=Last)은 선 없음 */}
      <li className="group px-4">
        <div className="border-grey03 flex items-center gap-5 py-5 group-not-last:border-b">
          <div className="flex min-w-0 flex-1 items-start gap-3">
            <div className="bg-grey02 border-grey02 aspect-39/44 w-18 shrink-0 overflow-hidden rounded-lg border">
              {productImgUrl && (
                <img
                  src={productImgUrl}
                  alt={productName}
                  className="size-full object-cover"
                />
              )}
            </div>
            <div className="body2-m flex min-w-0 flex-col gap-1 text-black">
              <p className="truncate">{brandName}</p>
              <p className="line-clamp-2">{productName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            aria-label="제품 삭제"
          >
            <CircleMinus24Icon />
          </button>
        </div>
      </li>
      {/*TODO : modal 컴포넌트 줄바꿈 가능하게 수정 */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`해당 제품을\n${description}`}
        description=""
        leftButton={{
          label: '취소',
          onClick: () => setIsModalOpen(false),
        }}
        rightButton={{
          label: '삭제',
          onClick: () => {
            onDelete(productId);
            setIsModalOpen(false);
          },
        }}
      />
    </>
  );
};
