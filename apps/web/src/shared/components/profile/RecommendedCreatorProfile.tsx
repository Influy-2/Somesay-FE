// Profile/내가 좋아할 만한 크리에이터

import { Link } from 'react-router';

import { getAgeLabel, type AgeType } from '@somesay/shared';

import { PATH } from '@/routes/path';
import { Chip } from '../chips/Chip';
import { ProfileImage } from './ProfileImage';
interface RecommendedCreatorProfileProps {
  creatorId: number;
  name: string;
  creatorProfileImgUrl: string | null;
  age: AgeType | null;
  skinType: string;
}

export const RecommendedCreatorProfile = ({
  creatorId,
  name,
  creatorProfileImgUrl,
  age,
  skinType,
}: RecommendedCreatorProfileProps) => {
  return (
    <Link
      to={`${PATH.CREATOR.BASE}/${creatorId}`}
      className="flex w-48.5 items-center gap-2"
      aria-label={`${name} 크리에이터 홈으로 이동`}
    >
      <ProfileImage
        src={creatorProfileImgUrl}
        size={60}
        seed={creatorId}
        alt={name}
      />
      <div className="flex flex-col gap-1">
        <span className="body2-sb line-clamp-1">{name}</span>
        <div className="flex gap-1">
          <Chip label={getAgeLabel(age)} />
          <Chip label={skinType} />
        </div>
      </div>
    </Link>
  );
};
