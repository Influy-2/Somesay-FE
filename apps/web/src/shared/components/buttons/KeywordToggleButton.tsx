// 컴포넌트 KeywordToggle — 키워드 보기/닫기
import { Toggle16Icon } from '@/shared/icons';
import cn from '@/utils/cn';

interface KeywordToggleButtonProps {
  isOpen: boolean;
  onClick: () => void;
  /** 펼쳐지는 키워드 영역의 id — aria-controls로 연결한다 */
  controlsId?: string;
}

export const KeywordToggleButton = ({
  isOpen,
  onClick,
  controlsId,
}: KeywordToggleButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-controls={controlsId}
      className="body2-m text-grey06 flex items-center gap-1"
    >
      {isOpen ? '키워드 닫기' : '키워드 보기'}
      <Toggle16Icon
        className={cn(
          'transition-transform duration-300 ease-out',
          isOpen && 'rotate-180'
        )}
        aria-hidden="true"
      />
    </button>
  );
};
