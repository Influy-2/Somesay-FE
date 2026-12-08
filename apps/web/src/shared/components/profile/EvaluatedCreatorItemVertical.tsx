//Profile/내리뷰평가화면/세로형

import cn from '@/utils/cn';
import { ProfileImage } from './ProfileImage';

interface EvaluatedCreatorItemVerticalProps {
  creatorId: number;
  creatorProfileImgUrl: string | null;
  name: string;
  isSelected: boolean;
  onClick: (creatorId: number) => void;
}

export const EvaluatedCreatorItemVertical = ({
  creatorId,
  creatorProfileImgUrl,
  name,
  isSelected,
  onClick,
}: EvaluatedCreatorItemVerticalProps) => {
  return (
    <button
      type="button"
      onClick={() => onClick(creatorId)}
      className="flex flex-col items-center gap-2"
    >
      <ProfileImage
        src={creatorProfileImgUrl}
        size={60}
        seed={creatorId}
        alt={name}
        className={cn(
          isSelected ? 'border-[1.8px] border-black' : 'opacity-50'
        )}
      />
      <span className="caption1-m line-clamp-1 w-15 text-center">{name}</span>
    </button>
  );
};
