// BottomSheet/ActionList — 수정·삭제처럼 아이콘이 붙은 동작 목록. BottomSheet의 children으로 넣는다.
import type { ReactNode } from 'react';

export interface BottomSheetAction {
  label: string;
  icon: ReactNode;
  onClick: () => void;
}

interface BottomSheetActionListProps {
  actions: readonly BottomSheetAction[];
}

export const BottomSheetActionList = ({
  actions,
}: BottomSheetActionListProps) => {
  return (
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
  );
};
