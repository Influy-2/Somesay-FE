// Tab/Underline — 탭 하나. TabBar가 묶어 쓴다
import cn from '@/utils/cn';

export interface TabItemProps {
  tabText: string;
  isActive: boolean;
  onClick: () => void;
  id?: string;
  ariaControls?: string;
}

export const TabItem = ({
  tabText,
  isActive,
  onClick,
  id,
  ariaControls,
}: TabItemProps) => {
  return (
    <button
      type="button"
      role="tab"
      id={id}
      aria-controls={ariaControls}
      aria-selected={isActive}
      onClick={onClick}
      className={cn(
        'body2-m -mb-0.5 flex flex-1 items-center justify-center border-b-2 p-3',
        isActive ? 'border-black text-black' : 'border-grey02 text-grey06'
      )}
    >
      {tabText}
    </button>
  );
};
