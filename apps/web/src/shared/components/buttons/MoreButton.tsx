// 컴포넌트 Buttons/More
import { Link } from 'react-router';

import { ArrowRight16Icon, Toggle16Icon } from '@/shared/icons';
import cn from '@/utils/cn';

// 피그마 Property 1의 Arrow·Toggle에 해당한다. Toggle은 열고 닫는 상태가 없는 '아래로 더 불러오기' 표시라 뜻대로 이름 붙였다.
export type MoreButtonIcon = 'none' | 'arrowRight' | 'arrowDown';
export type MoreButtonVariant = 'stroke' | 'fill';

interface MoreButtonProps {
  to?: string;
  text: string;
  onClick?: () => void;
  disabled?: boolean;
  icon?: MoreButtonIcon;
  variant?: MoreButtonVariant;
}

const VARIANT_CLASS: Record<MoreButtonVariant, string> = {
  stroke: 'border border-grey02',
  fill: 'bg-grey01',
};

const MoreButtonContent = ({
  text,
  icon,
}: Pick<MoreButtonProps, 'text' | 'icon'>) => (
  <>
    {text}
    {icon === 'arrowRight' && <ArrowRight16Icon aria-hidden="true" />}
    {icon === 'arrowDown' && <Toggle16Icon aria-hidden="true" />}
  </>
);

export const MoreButton = ({
  to,
  text,
  onClick,
  disabled = false,
  icon = 'none',
  variant = 'stroke',
}: MoreButtonProps) => {
  const className = cn(
    'body2-m flex h-10 w-full items-center justify-center gap-1 rounded-full text-black',
    VARIANT_CLASS[variant]
  );

  // 링크형 더보기에는 로딩/비활성 상태가 없으므로 disabled는 버튼형에만 적용됩니다.
  if (to) {
    return (
      <Link to={to} className={className}>
        <MoreButtonContent text={text} icon={icon} />
      </Link>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        className,
        'disabled:cursor-not-allowed disabled:opacity-60'
      )}
    >
      <MoreButtonContent text={text} icon={icon} />
    </button>
  );
};
