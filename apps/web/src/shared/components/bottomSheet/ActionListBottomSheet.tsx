// 컴포넌트 BottomSheet/ActionList — 수정·삭제처럼 아이콘이 붙은 동작을 고르는 바텀시트
import type { ReactNode } from 'react';
import { BottomSheet } from './BottomSheet';

export interface ActionListItem {
  label: string;
  icon: ReactNode;
  onClick: () => void;
}

interface ActionListBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabel: string;
  actions: readonly ActionListItem[];
}

export const ActionListBottomSheet = ({
  isOpen,
  onClose,
  ariaLabel,
  actions,
}: ActionListBottomSheetProps) => {
  return (
    // 피그마 높이 164 ≈ compact(174)
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel={ariaLabel}
      size="compact"
    >
      <ul className="flex flex-col gap-5 px-4 pb-6">
        {actions.map(({ label, icon, onClick }) => (
          <li key={label} className="border-grey03 border-b last:border-b-0">
            <button
              type="button"
              onClick={onClick}
              className="body1-sb flex w-full cursor-pointer items-center gap-2 pb-5 text-black"
            >
              <span aria-hidden="true" className="flex shrink-0">
                {icon}
              </span>
              {label}
            </button>
          </li>
        ))}
      </ul>
    </BottomSheet>
  );
};
