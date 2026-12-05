// 컴포넌트 Buttons/Floating/Plus
import { Plus24Icon } from '@/shared/icons';
import {
  FLOATING_PLACEMENT_CLASS,
  type FloatingPlacement,
} from '@/shared/constants';
import cn from '@/utils/cn';

type FloatingButtonPlusProps = {
  onClick: () => void;
  placement?: FloatingPlacement;
};

export const FloatingButtonPlus = ({
  onClick,
  placement = 'default',
}: FloatingButtonPlusProps) => {
  return (
    <div
      className={cn(
        'fixed left-1/2 w-full max-w-110 -translate-x-1/2 px-4',
        FLOATING_PLACEMENT_CLASS[placement]
      )}
    >
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onClick}
          className="flex size-12 items-center justify-center rounded-full bg-black"
          aria-label="추가"
        >
          <Plus24Icon className="text-white" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
